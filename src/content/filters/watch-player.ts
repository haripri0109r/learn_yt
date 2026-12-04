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
 * 9. Wait for real video metadata — NEVER classify placeholder titles like "(110) YouTube".
 * 10. Contain blocker overlay inside #movie_player (z-index: 60) without bleeding over ytd-masthead.
 */

import { UserPrefs } from '../../types';
import { escapeHtml } from '../../lib/escape-html';
import { classify, buildContext, isPlaceholderTitle } from '../../lib/classification';
import { debugLogSync } from '../../lib/debug';

interface WatchDecision {
  videoId: string;
  decision: 'ALLOW' | 'BLOCK';
  title: string;
  channel: string;
}

interface ExtractedWatchMetadata {
  isHydrated: boolean;
  title: string;
  channel: string;
  description: string;
  category?: string;
}

const decisionCache = new Map<string, WatchDecision>();
let activeBlockedVideoId: string | null = null;
let pollTimer: ReturnType<typeof setTimeout> | null = null;
let watchMetadataObserver: MutationObserver | null = null;
let lockedVideoEl: HTMLVideoElement | null = null;
let lockedPlayHandler: (() => void) | null = null;

export function clearWatchPlayerCache(): void {
  decisionCache.clear();
}

export function getUrlVideoId(): string {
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

  if (lockedVideoEl && lockedPlayHandler) {
    try {
      lockedVideoEl.removeEventListener('play', lockedPlayHandler);
      lockedVideoEl.muted = false;
    } catch {}
  }
  lockedVideoEl = null;
  lockedPlayHandler = null;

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

export function extractMetadataFromDOM(currentVideoId: string): ExtractedWatchMetadata {
  // Confirm DOM is bound to the current video
  const flexy = document.querySelector('ytd-watch-flexy');
  const flexyVideoId = flexy?.getAttribute('video-id');
  if (flexyVideoId && flexyVideoId !== currentVideoId) {
    // DOM still holds the prior video's tree
    return { isHydrated: false, title: '', channel: '', description: '', category: undefined };
  }

  // 1. Try DOM elements on watch page
  const titleEl = document.querySelector(
    'ytd-watch-metadata h1.ytd-watch-metadata yt-formatted-string, #title h1 yt-formatted-string, h1.ytd-watch-metadata, #title h1, h1.title'
  );
  let title = titleEl?.textContent?.trim() || '';

  // 2. Try document.title (format: "Title - YouTube") — never accept placeholder titles
  if ((!title || isPlaceholderTitle(title)) && document.title) {
    const raw = document.title.replace(/\s*-\s*YouTube$/i, '').trim();
    if (!isPlaceholderTitle(raw)) {
      title = raw;
    }
  }

  // 3. Try meta tags — only if not a placeholder
  if (!title || isPlaceholderTitle(title)) {
    const metaTitle = document.querySelector('meta[name="title"], meta[property="og:title"]');
    const raw = metaTitle?.getAttribute('content')?.trim() || '';
    if (!isPlaceholderTitle(raw)) {
      title = raw;
    }
  }

  // If title is still missing or a placeholder, metadata has not hydrated yet
  if (!title || isPlaceholderTitle(title)) {
    return { isHydrated: false, title: '', channel: '', description: '', category: undefined };
  }

  // Channel extraction
  const channelEl = document.querySelector(
    'ytd-watch-metadata #channel-name a, ytd-watch-metadata ytd-channel-name a, ytd-video-owner-renderer #channel-name a, #owner #channel-name a, #owner-name a, #channel-name'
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

  // Layer 1 Native YouTube category extraction — strictly verified against currentVideoId
  let category = '';
  const metaVideoId = document.querySelector('meta[itemprop="videoId"]')?.getAttribute('content');
  const metaGenre = document.querySelector('meta[itemprop="genre"]');
  if (metaGenre && (!metaVideoId || metaVideoId === currentVideoId)) {
    category = metaGenre.getAttribute('content')?.trim() || '';
  }

  if (!category) {
    try {
      const jsonLdScripts = document.querySelectorAll('script[type="application/ld+json"]');
      for (const script of Array.from(jsonLdScripts)) {
        const text = script.textContent || '';
        if (text.includes('"genre"') && text.includes(currentVideoId)) {
          const parsed = JSON.parse(text);
          if (parsed && parsed.genre) {
            category = String(parsed.genre).trim();
            break;
          }
        }
      }
    } catch {}
  }

  if (!category) {
    try {
      const win = window as any;
      const playerResp = win.ytInitialPlayerResponse;
      const playerVideoId =
        playerResp?.videoDetails?.videoId ||
        playerResp?.microformat?.playerMicroformatRenderer?.videoId;
      if (playerVideoId === currentVideoId && playerResp?.microformat?.playerMicroformatRenderer?.category) {
        category = String(playerResp.microformat.playerMicroformatRenderer.category).trim();
      }
    } catch {}
  }

  return { isHydrated: true, title, channel, description, category: category || undefined };
}

export function evaluateActiveVideo(
  videoId: string,
  keywords: string[],
  topic: string,
  prefs?: UserPrefs,
  attempt = 0,
): void {
  // Guard against stale navigation
  if (getUrlVideoId() !== videoId) return;

  const meta = extractMetadataFromDOM(videoId);

  // If real metadata is not yet hydrated, NEVER block and NEVER cache!
  if (!meta.isHydrated || isPlaceholderTitle(meta.title)) {
    // Keep player unblocked while waiting for real metadata
    removePlayerBlocker();

    // Retry with backoff: 150ms, 400ms, 800ms, 1500ms, 2000ms
    const delays = [150, 400, 800, 1500, 2000];
    const delay = delays[Math.min(attempt, delays.length - 1)];
    if (attempt < 15) {
      pollTimer = setTimeout(() => {
        evaluateActiveVideo(videoId, keywords, topic, prefs, attempt + 1);
      }, delay);
    }
    return;
  }

  // Metadata is fully hydrated!
  const strictMode = prefs?.strictMode ?? false;
  const kws = keywords ?? [];
  const activeTopic = topic || kws[0] || '';
  const context = buildContext({
    topic: activeTopic,
    keywords: kws,
    profileId: strictMode ? 'strict' : 'balanced',
  });

  const result = classify(
    {
      title: meta.title,
      channel: meta.channel,
      description: meta.description,
      category: meta.category,
    },
    context,
  );

  // STRICT LONG-FORM /watch INVARIANT:
  // 1. Educational content (scores.educational > 0) MUST NEVER BE BLOCKED on watch.
  // 2. On-topic content (scores.topic > 0) MUST NEVER BE BLOCKED on watch.
  // 3. Uncertain content (decision === 'UNCERTAIN') MUST NEVER BE BLOCKED on watch.
  // 4. ONLY block high-confidence entertainment:
  const isHighConfidenceEntertainment =
    result.decision === 'BLOCK' &&
    result.scores.entertainment >= 25 &&
    result.scores.educational === 0 &&
    result.scores.topic === 0;

  const shouldBlock = isHighConfidenceEntertainment;
  const decision = shouldBlock ? 'BLOCK' : 'ALLOW';

  debugLogSync('WATCH_PLAYER', {
    videoId,
    title: meta.title.substring(0, 50),
    decision,
    edu: result.scores.educational,
    ent: result.scores.entertainment,
    topic: result.scores.topic,
  });

  // Cache decision with contextual key
  const cacheKey = `${videoId}:${activeTopic}:${strictMode ? 'strict' : 'balanced'}`;
  decisionCache.set(cacheKey, { videoId, decision, title: meta.title, channel: meta.channel });

  if (shouldBlock) {
    enforceBlock(videoId, meta.title, meta.channel, activeTopic);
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

  // Immediately pause, mute, and lock playback on the blocked entertainment video
  try {
    const videoEl = document.querySelector('video') as HTMLVideoElement | null;
    if (videoEl) {
      videoEl.muted = true;
      if (!videoEl.paused) {
        videoEl.pause();
      }
      if (lockedVideoEl !== videoEl) {
        if (lockedVideoEl && lockedPlayHandler) {
          lockedVideoEl.removeEventListener('play', lockedPlayHandler);
        }
        lockedVideoEl = videoEl;
        lockedPlayHandler = () => {
          if (activeBlockedVideoId === videoId) {
            videoEl.muted = true;
            videoEl.pause();
          }
        };
        videoEl.addEventListener('play', lockedPlayHandler);
      }
    }
  } catch {}

  // Mount player blocker overlay inside the player container if not already present
  let blocker = document.getElementById('learnyt-player-blocker');
  if (blocker) {
    return; // Already mounted and blocking
  }

  // Mount strictly inside #movie_player or #player-container-inner, with safe outer fallbacks
  const container =
    document.querySelector('#movie_player') ||
    document.querySelector('#player-container-inner') ||
    document.querySelector('.html5-video-player') ||
    document.querySelector('#player-container') ||
    document.querySelector('#player') ||
    document.querySelector('#player-container-outer') ||
    document.querySelector('#full-bleed-container') ||
    document.body;

  if (!container) return;

  const containerEl = container as HTMLElement;
  const isDirectPlayerContainer =
    container.id === 'movie_player' ||
    container.id === 'player-container-inner' ||
    container.classList.contains('html5-video-player') ||
    container.id === 'player-container';

  if (isDirectPlayerContainer) {
    containerEl.style.setProperty('position', 'relative', 'important');
    containerEl.style.setProperty('overflow', 'hidden', 'important');
  }

  blocker = document.createElement('div');
  blocker.id = 'learnyt-player-blocker';
  blocker.style.cssText = `
    position: absolute !important;
    inset: 0 !important;
    width: 100% !important;
    height: 100% !important;
    min-height: 360px;
    background: linear-gradient(135deg, rgba(15, 15, 15, 0.98) 0%, rgba(26, 26, 46, 0.98) 100%);
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    z-index: ${isDirectPlayerContainer ? '60' : '2000'} !important;
    color: #fff;
    font-family: Roboto, Arial, sans-serif;
    text-align: center;
    padding: 24px;
    box-sizing: border-box;
    backdrop-filter: blur(8px);
  `;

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
  keywords: string[],
  topic: string,
  prefs?: UserPrefs,
): void {
  if (watchMetadataObserver) {
    watchMetadataObserver.disconnect();
    watchMetadataObserver = null;
  }

  // Observe watch metadata container so when title hydrations complete, we re-evaluate immediately
  const target = document.querySelector('ytd-watch-metadata, #primary #primary-inner, ytd-watch-flexy');
  if (target) {
    watchMetadataObserver = new MutationObserver(() => {
      const currentVideoId = getUrlVideoId();
      if (!currentVideoId) return;

      const cacheKey = `${currentVideoId}:${topic}:${prefs?.strictMode ? 'strict' : 'balanced'}`;
      const cached = decisionCache.get(cacheKey);
      if (!cached) {
        evaluateActiveVideo(currentVideoId, keywords, topic, prefs, 0);
      }
    });
    watchMetadataObserver.observe(target, { childList: true, subtree: true, characterData: true });
  }
}

export function abortPendingEvaluation(): void {
  if (pollTimer) {
    clearTimeout(pollTimer);
    pollTimer = null;
  }
}

export function disconnectPlayerObserver(): void {
  abortPendingEvaluation();
  if (watchMetadataObserver) {
    watchMetadataObserver.disconnect();
    watchMetadataObserver = null;
  }
  removePlayerBlocker();
}
