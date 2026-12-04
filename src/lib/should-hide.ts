/**
 * LearnYT — should-hide adapter (Educational-First architecture)
 *
 * FEED RULE (Homepage, Subscriptions, Search, Sidebar, Channel tabs):
 *   SHOW a card ONLY IF there is affirmative educational/learning evidence:
 *     - decision === 'ALLOW', OR
 *     - scores.educational >= 15, OR
 *     - scores.topic >= 20 (matches the user's active study topic/keywords)
 *   HIDE everything else — BLOCK AND UNCERTAIN — including any video with
 *   scores.educational === 0 and no topic match (celebrity gossip, regional
 *   entertainment, fan animations, Tamil-script titles, commentary, vlogs, etc.)
 *
 * WATCH RULE (/watch page player):
 *   Use shouldHideWatchVideo() — only blocks explicit high-confidence entertainment.
 */

import { classify, buildContext } from './classification';
import { isPlaceholderTitle } from './classification';
import { ChromeMetadataExtractor } from './classification/metadata/chrome-extractor';
import { debugLogSync } from './debug';

const extractor = new ChromeMetadataExtractor();

/**
 * Educational-First feed filter.
 * Returns true (hide) for ANYTHING that is not affirmatively educational.
 * This is the correct architecture for feed surfaces (homepage, subscriptions,
 * search, sidebar) where we cannot whitelist by keyword and an entertainment
 * blocklist will always be incomplete.
 *
 * @param title       - Video title text
 * @param channel     - Channel name text
 * @param ariaLabel   - aria-label attribute (contains title + channel)
 * @param keywords    - Active topic keywords from the current session
 * @param strictMode  - If true, uses the "strict" scoring profile
 * @param description - Optional video description or snippet
 * @param category    - Optional YouTube native category
 * @returns true = hide the video card, false = keep it visible
 */
export function shouldHide(
  title: string,
  channel: string,
  ariaLabel: string,
  keywords: string[],
  strictMode = false,
  description?: string,
  category?: string,
): boolean {
  const combined = `${title}${channel}${ariaLabel}${description ?? ''}${category ?? ''}`.trim();
  if (!combined) {
    debugLogSync('FILTER', { decision: 'hide', reason: 'empty-metadata' });
    return true;
  }

  // Placeholder / unhydrated titles (e.g. "(110) YouTube", "YouTube", "YouTube - Home")
  // must NEVER be hidden — they appear on the watch page while real metadata loads.
  // Only trigger for non-empty titles that match the placeholder pattern.
  // (An empty title passed from subscriptions filter is NOT a placeholder — has channel context.)
  if (title && isPlaceholderTitle(title)) {
    debugLogSync('FILTER', { decision: 'show', reason: 'placeholder-title', title });
    return false;
  }

  const kws = keywords ?? [];
  const topic = kws[0] ?? '';
  const context = buildContext({
    topic,
    keywords: kws,
    profileId: strictMode ? 'strict' : 'balanced',
  });

  const rawMeta = {
    title,
    channel,
    accessibilityLabel: ariaLabel,
    description: description || undefined,
    category: category || undefined,
  };

  const result = classify(rawMeta, context);

  // Educational-First rule: SHOW only affirmatively educational content.
  // Hide UNCERTAIN and BLOCK both — cannot rely on blocklist for regional/non-English titles.
  //
  // Key invariants:
  //   - decision === 'BLOCK' → ALWAYS hide (classifier is confident it's entertainment).
  //     Do NOT let a spurious edu partial-match override a BLOCK decision.
  //   - decision === 'ALLOW' → always show.
  //   - decision === 'UNCERTAIN' → show only if there's strong affirmative edu evidence:
  //       edu score >= 15 OR topic keyword match >= 20.
  //     This prevents zero-signal content and false UNCERTAIN classification from
  //     accidentally showing up (clickbait, regional titles, celebrity gossip, etc.)
  //
  // The edu score threshold (15) only applies to UNCERTAIN; BLOCK is never overridden.
  const { decision, scores } = result;

  let hide: boolean;
  if (decision === 'BLOCK') {
    // Confident entertainment — always hide on feeds.
    hide = true;
  } else if (decision === 'ALLOW') {
    // Confident educational — always show.
    hide = false;
  } else {
    // UNCERTAIN — show only if strong affirmative edu evidence exists.
    const hasEduEvidence = scores.educational >= 15 || scores.topic >= 20;
    hide = !hasEduEvidence;
  }

  debugLogSync('FILTER_V2', {
    title: title.substring(0, 60),
    channel: channel.substring(0, 30),
    decision: result.decision,
    score: scores.final.toFixed(1),
    edu: scores.educational.toFixed(0),
    ent: scores.entertainment.toFixed(0),
    topic: scores.topic.toFixed(0),
    intent: scores.intent.toFixed(0),
    neg: scores.negativePenalty.toFixed(0),
    hide,
  });

  return hide;
}

/**
 * Channel-name-only Educational-First check for subscription sidebar and /feed/channels.
 * Returns true (hide channel) if the channel name has no affirmative educational signals.
 * Educational channels are allowed through; entertainment/vlog/comedy channels are hidden.
 */
export function shouldHideChannel(
  channelName: string,
  keywords: string[],
): boolean {
  if (!channelName.trim()) return false; // Don't hide unknown/empty entries

  const kws = keywords ?? [];
  const topic = kws[0] ?? '';

  // Explicit edu channel signal check: known edu keywords in the channel name
  const eduChannelPatterns = [
    /tech/i, /code/i, /dev/i, /program/i, /engineer/i, /science/i,
    /math/i, /physics/i, /chemistry/i, /biology/i, /academ/i, /educat/i,
    /tutorial/i, /learn/i, /university/i, /college/i, /institute/i, /study/i,
    /course/i, /lecture/i, /school/i, /mit\b/i, /iit\b/i, /khan/i, /wallah/i,
    /freeCodeCamp/i, /freecodecamp/i, /neetcode/i, /striver/i, /take.*forward/i,
    /codewithharry/i, /apna college/i, /gate smashers/i, /love babbar/i,
    /kunal kushwaha/i, /cs dojo/i, /traversy/i, /fireship/i, /web dev/i,
    /the.*org$/i, /org\.$/i,
  ];

  const channelLower = channelName.toLowerCase();

  // If channel name contains edu signals, always keep visible
  if (eduChannelPatterns.some(p => p.test(channelName))) {
    return false;
  }

  // Run classifier with channel name as title for scoring
  const context = buildContext({ topic, keywords: kws, profileId: 'balanced' });
  const result = classify({ title: channelName, channel: channelName }, context);

  const isAffirmativelyEducational =
    result.decision === 'ALLOW' ||
    result.scores.educational >= 15 ||
    result.scores.topic >= 20;

  return !isAffirmativelyEducational;
}
