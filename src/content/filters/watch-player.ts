/**
 * Watch Page Active Video Blocker & Recommendation Isolation Filter
 *
 * Requirements:
 * 1. If currently opened video is classified as entertainment -> BLOCK the active video.
 * 2. Educational / topic-relevant video -> ALLOW to play completely natively.
 * 3. NO repeated video.pause() every 100ms or video.play() loops.
 * 4. NO currentTime, playbackRate, video.src, or video.load() manipulation.
 * 5. NO player mutation observers.
 * 6. NO broad wildcard CSS (#movie_player *).
 * 7. Cleanly unmount blocker on navigation to educational video.
 * 8. Cache classification decisions per videoId so repeated evaluations do not occur.
 */

import { UserPrefs } from '../../types';
import { shouldHide } from '../../lib/should-hide';
import { escapeHtml } from '../../lib/escape-html';

interface WatchDecision {
  videoId: string;
  decision: 'ALLOW' | 'BLOCK';
  title: string;
  channel: string;
}

const decisionCache = new Map<string, WatchDecision>();
let activeBlockedVideoId: string | null = null;
let pollTimer: ReturnType<typeof setTimeout> | null = null;

export function clearWatchPlayerCache(): void {
  decisionCache.clear();
}

function getUrlVideoId(): string {
  try {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('v') || '';
  } catch {
    return '';
  }
}

export function removePlayerBlocker(): void {
  if (pollTimer) {
    clearTimeout(pollTimer);
    pollTimer = null;
  }
  activeBlockedVideoId = null;

  const blocker = document.getElementById('learnyt-player-blocker');
  if (blocker) {
    blocker.remove();
  }
}

export function applyWatchPlayerFilter(
  keywords: string[],
  topic: string,
  prefs?: UserPrefs,
): void {
  const videoId = getUrlVideoId();
  if (!videoId) {
    removePlayerBlocker();
    return;
  }

  // Check cache first with contextual key
  const cacheKey = `${videoId}:${topic}:${prefs?.strictMode ? 'strict' : 'balanced'}`;
  const cached = decisionCache.get(cacheKey);
  if (cached) {
    if (cached.decision === 'BLOCK') {
      enforceBlock(videoId, cached.title, cached.channel, topic);
    } else {
      removePlayerBlocker();
    }
    return;
  }

  // If not cached, extract metadata and evaluate
  evaluateActiveVideo(videoId, keywords, topic, prefs, 0);
}

function extractMetadataFromDOM(): { title: string; channel: string; description: string } {
  // 1. Try DOM elements on watch page
  const titleEl = document.querySelector(
    'h1.ytd-watch-metadata yt-formatted-string, #title h1 yt-formatted-string, h1.ytd-watch-metadata, #title h1, h1.title'
  );
  let title = titleEl?.textContent?.trim() || '';

  // 2. Try document.title (format: "Title - YouTube")
  if (!title && document.title) {
    const raw = document.title.replace(/\s*-\s*YouTube$/, '').trim();
    if (raw && raw !== 'YouTube') {
      title = raw;
    }
  }

  // 3. Try meta tags
  if (!title) {
    const metaTitle = document.querySelector('meta[name="title"], meta[property="og:title"]');
    title = metaTitle?.getAttribute('content')?.trim() || '';
  }

  // Channel extraction
  const channelEl = document.querySelector(
    'ytd-watch-metadata #channel-name a, ytd-video-owner-renderer #channel-name a, #owner #channel-name a, #owner-name a, #channel-name'
  );
  let channel = channelEl?.textContent?.trim() || '';
  if (!channel) {
    const metaAuthor = document.querySelector('link[itemprop="name"]');
    channel = metaAuthor?.getAttribute('content')?.trim() || '';
  }

  // Description extraction
  const descEl = document.querySelector(
    '#description yt-formatted-string, ytd-text-inline-expander#description-inline-expander, #description-inline-expander, ytd-watch-metadata #description'
  );
  let description = descEl?.textContent?.trim() || '';
  if (!description) {
    const metaDesc = document.querySelector('meta[name="description"], meta[property="og:description"]');
    description = metaDesc?.getAttribute('content')?.trim() || '';
  }

  return { title, channel, description };
}

function evaluateActiveVideo(
  videoId: string,
  keywords: string[],
  topic: string,
  prefs?: UserPrefs,
  attempt = 0,
): void {
  // Guard against stale navigation
  if (getUrlVideoId() !== videoId) return;

  const { title, channel, description } = extractMetadataFromDOM();

  // If title is not yet in DOM, retry a few times (max 15 attempts = 1500ms)
  if (!title) {
    if (attempt < 15) {
      pollTimer = setTimeout(() => {
        evaluateActiveVideo(videoId, keywords, topic, prefs, attempt + 1);
      }, 100);
    }
    return;
  }

  const strictMode = prefs?.strictMode ?? false;
  const hide = shouldHide(title, channel, title, keywords, strictMode, description);
  const decision = hide ? 'BLOCK' : 'ALLOW';

  // Cache decision with contextual key
  const cacheKey = `${videoId}:${topic}:${strictMode ? 'strict' : 'balanced'}`;
  decisionCache.set(cacheKey, { videoId, decision, title, channel });

  if (hide) {
    enforceBlock(videoId, title, channel, topic);
  } else {
    removePlayerBlocker();
  }
}

function enforceBlock(
  videoId: string,
  title: string,
  _channel: string,
  topic: string,
): void {
  activeBlockedVideoId = videoId;

  // Mount player blocker overlay outside the player subtree if not already present
  let blocker = document.getElementById('learnyt-player-blocker');
  if (blocker) {
    return; // Already mounted and blocking
  }

  blocker = document.createElement('div');
  blocker.id = 'learnyt-player-blocker';
  blocker.style.cssText = `
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    min-height: 360px;
    background: linear-gradient(135deg, rgba(15, 15, 15, 0.98) 0%, rgba(26, 26, 46, 0.98) 100%);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 2147483647;
    color: #fff;
    font-family: Roboto, Arial, sans-serif;
    text-align: center;
    padding: 24px;
    box-sizing: border-box;
    backdrop-filter: blur(8px);
  `;

  // Mount on player container (isolated from the active video player's internal DOM)
  const container =
    document.querySelector('#player-container-outer') ||
    document.querySelector('#player-container') ||
    document.querySelector('#player') ||
    document.querySelector('#full-bleed-container') ||
    document.body;

  if (container !== document.body) {
    const computedPos = window.getComputedStyle(container).position;
    if (computedPos === 'static') {
      (container as HTMLElement).style.position = 'relative';
    }
  }
  container.appendChild(blocker);

  const safeTitle = escapeHtml(title || 'Entertainment Video');
  const safeTopic = escapeHtml(topic || 'your focus topic');
  const searchUrl = topic ? `/results?search_query=${encodeURIComponent(topic)}` : '/';

  blocker.innerHTML = `
    <div style="font-size: 52px; margin-bottom: 8px;">🎓</div>
    <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; color: #ef4444; margin-bottom: 6px;">
      Entertainment Video Blocked
    </div>
    <h2 style="font-size: 20px; font-weight: 700; margin: 0 0 8px 0; max-width: 650px; line-height: 1.3;">
      ${safeTitle}
    </h2>
    <p style="color: #aaa; font-size: 14px; max-width: 500px; margin: 0 0 20px 0; line-height: 1.4;">
      This video was classified as entertainment. Stay focused on <strong style="color: #3ea6ff;">${safeTopic}</strong>.
    </p>
    <div style="display: flex; gap: 12px; flex-wrap: wrap; justify-content: center;">
      <a href="/" style="
        background: #3ea6ff; color: #0f0f0f; padding: 10px 20px; border-radius: 20px;
        text-decoration: none; font-weight: 700; font-size: 14px; display: inline-flex; align-items: center; gap: 6px;
      ">🏠 Home</a>
      <a href="${escapeHtml(searchUrl)}" style="
        background: transparent; color: #3ea6ff; border: 1px solid #3ea6ff; padding: 10px 20px; border-radius: 20px;
        text-decoration: none; font-weight: 700; font-size: 14px; display: inline-flex; align-items: center; gap: 6px;
      ">🔍 Search ${safeTopic}</a>
    </div>
  `;
}

export function setupWatchPlayerObserver(
  _keywords: string[],
  _topic: string,
  _prefs?: UserPrefs
): void {
  // Single-pass evaluation on navigation; no mutation observers needed on player
}

export function abortPendingEvaluation(): void {
  if (pollTimer) {
    clearTimeout(pollTimer);
    pollTimer = null;
  }
}

export function disconnectPlayerObserver(): void {
  abortPendingEvaluation();
  removePlayerBlocker();
}
