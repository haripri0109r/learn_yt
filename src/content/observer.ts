/**
 * LearnYT MutationObserver
 *
 * Watches the YouTube DOM for newly inserted video cards and applies
 * the appropriate filter. Uses debounced callbacks with maxWait cap.
 *
 * CRITICAL PERFORMANCE & PLAYBACK RULES:
 * 1. LearnYT NEVER touches, observes, or interferes with the video player (<video>, #movie_player, etc.).
 * 2. On watch pages, filtering strictly applies to sidebar recommendation cards (#secondary).
 * 3. Mutation records originating within the player DOM subtree are ignored immediately.
 * 4. Video card classification uses videoId-level caching to prevent redundant computation.
 */

import { PageType, UserPrefs } from '../types';
import { applyHomepageFilter } from './filters/homepage';
import { applySearchFilter } from './filters/search';
import { applySidebarFilter } from './filters/sidebar';
import { applyShortsFilter, restoreShorts } from './filters/shorts';
import { applyRouteBlocker, removeRouteBlocker } from './filters/route-blocker';
import { applyChannelFilter, removeChannelBlocker } from './filters/channel';
import {
  disconnectPlayerObserver,
  abortPendingEvaluation,
  removePlayerBlocker,
  applyWatchPlayerFilter,
} from './filters/watch-player';
import { applyNotificationsFilter } from './filters/notifications';
import {
  extractMetadata,
  extractVideoId,
  videoClassificationCache,
  getClassificationCacheKey,
  processedElements,
  markAsProcessed,
  hideElement,
  showElement,
  releaseSkeleton,
  isPlayerElement,
} from './filters/utils';
import { shouldHide } from '../lib/should-hide';
import { debugLogSync } from '../lib/debug';

let currentObserver: MutationObserver | null = null;
let debounceTimer: ReturnType<typeof setTimeout> | null = null;
let maxWaitTimer: ReturnType<typeof setTimeout> | null = null;

/** Stats callbacks set by main.ts */
let onHideCallback: () => void = () => {};
let onShowCallback: () => void = () => {};

export function setStatsCallbacks(onHide: () => void, onShow: () => void): void {
  onHideCallback = onHide;
  onShowCallback = onShow;
}

// ---------------------------------------------------------------------------
// Debounce with maxWait
// ---------------------------------------------------------------------------

const DEBOUNCE_DELAY = 60;     // ms — wait for DOM to settle after mutations
const DEBOUNCE_MAX_WAIT = 250; // ms — maximum wait before forcing a filter pass

/**
 * Schedules `fn` to run after DEBOUNCE_DELAY ms of inactivity,
 * but guarantees it runs within DEBOUNCE_MAX_WAIT ms even if mutations
 * keep firing continuously (e.g. during initial YouTube page load).
 */
function debouncedWithMaxWait(fn: () => void): void {
  // Reset the trailing debounce
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    if (maxWaitTimer) clearTimeout(maxWaitTimer);
    maxWaitTimer = null;
    fn();
  }, DEBOUNCE_DELAY);

  // Set maxWait timer only if not already running
  if (!maxWaitTimer) {
    maxWaitTimer = setTimeout(() => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = null;
      maxWaitTimer = null;
      fn();
    }, DEBOUNCE_MAX_WAIT);
  }
}

function clearAllTimers(): void {
  if (debounceTimer) { clearTimeout(debounceTimer); debounceTimer = null; }
  if (maxWaitTimer)  { clearTimeout(maxWaitTimer);  maxWaitTimer = null;  }
}

// ---------------------------------------------------------------------------
// Generic video card fallback — prevents fail-open on unknown routes
// ---------------------------------------------------------------------------

const GENERIC_CARD_SELECTORS = [
  'ytd-video-renderer',
  'ytd-rich-item-renderer',
  'ytd-compact-video-renderer',
  'ytd-grid-video-renderer',
  'yt-lockup-view-model',
].join(',');

function applyGenericVideoCardFilter(keywords: string[], prefs: UserPrefs, topic = ''): void {
  const strictMode = prefs?.strictMode ?? false;
  const elements = document.querySelectorAll(GENERIC_CARD_SELECTORS);

  elements.forEach((el) => {
    // Explicit player exclusion
    if (isPlayerElement(el)) return;
    if (processedElements.has(el)) return;

    const meta = extractMetadata(el);

    if (meta.isSkeleton) { releaseSkeleton(el as HTMLElement); return; }
    if (!meta.title && !meta.channel && !meta.ariaLabel) return;

    markAsProcessed(el);

    const videoId = extractVideoId(el);
    const cacheKey = videoId ? getClassificationCacheKey(videoId, topic, strictMode) : '';
    let hide: boolean;

    if (cacheKey && videoClassificationCache.has(cacheKey)) {
      hide = videoClassificationCache.get(cacheKey)!;
    } else {
      hide = shouldHide(meta.title, meta.channel, meta.ariaLabel, keywords, strictMode);
      if (cacheKey) videoClassificationCache.set(cacheKey, hide);
    }

    debugLogSync('OBSERVER', {
      route: 'generic-fallback',
      title: meta.title.substring(0, 60),
      decision: hide ? 'BLOCK' : 'ALLOW',
    });

    if (hide) {
      hideElement(el as HTMLElement, onHideCallback);
    } else {
      showElement(el as HTMLElement, onShowCallback);
    }
  });
}

// ---------------------------------------------------------------------------
// Setup
// ---------------------------------------------------------------------------

export function setupObserver(
  pageType: PageType,
  keywords: string[],
  topic: string,
  prefs: UserPrefs,
  isSessionActive = true,
): void {
  disconnectObserver();

  // 1. Route Blocking (Gaming, Music, Trending, etc.)
  if (applyRouteBlocker(pageType, topic, prefs.defaultTopic)) {
    return; // Stop setting up filters, page is fully blocked
  }

  // 2. Channel Page Handling
  if (pageType === 'channel') {
    if (applyChannelFilter(keywords, prefs)) {
      return; // Channel is entertainment — full page blocked, stop here
    }
  }

  // 3. Shorts Blocking
  if (pageType === 'shorts' && prefs.filterShorts) {
    applyShortsFilter(topic, prefs.defaultTopic);
    return;
  } else {
    restoreShorts();
  }

  // 4. Watch Page: remove any stale blocker before evaluating current video
  if (pageType === 'watch') {
    removePlayerBlocker();
  }

  // Initial synchronous filter pass (catches cards already in DOM)
  processFilters(pageType, keywords, topic, prefs, isSessionActive);

  // Target the observer:
  // On watch pages, prioritize observing #secondary (recommendations)
  // Otherwise observe ytd-page-manager or document.body
  const stableRoot = document.querySelector('ytd-page-manager') || document.body;

  currentObserver = new MutationObserver((mutations) => {
    // Early exit: ignore mutation batches where all mutations are inside the player subtree
    let hasRelevantMutation = false;
    for (const m of mutations) {
      if (!isPlayerElement(m.target)) {
        hasRelevantMutation = true;
        break;
      }
    }
    if (!hasRelevantMutation) {
      return;
    }

    debouncedWithMaxWait(() => {
      processFilters(pageType, keywords, topic, prefs, isSessionActive);
    });
  });

  currentObserver.observe(stableRoot, { childList: true, subtree: true });
}

// ---------------------------------------------------------------------------
// Filter routing — routes each PageType to the correct filter function
// ---------------------------------------------------------------------------

function processFilters(pageType: PageType, keywords: string[], topic: string, prefs: UserPrefs, isSessionActive = true): void {
  debugLogSync('OBSERVER', { pageType, keywordsCount: keywords.length, filterHome: prefs.filterHome });

  if (pageType === 'home' || pageType === 'subscriptions') {
    if (prefs.filterHome) {
      applyHomepageFilter(keywords, topic, onHideCallback, onShowCallback, prefs, isSessionActive);
    }
  } else if (
    pageType === 'search' ||
    pageType === 'history' ||
    pageType === 'library' ||
    pageType === 'playlist' ||
    pageType === 'explore'
  ) {
    if (prefs.filterSearch) {
      applySearchFilter(keywords, onHideCallback, onShowCallback, prefs.filterShorts, prefs, topic);
    }
  } else if (pageType === 'watch') {
    if (prefs.filterSidebar) {
      applySidebarFilter(keywords, onHideCallback, onShowCallback, prefs, topic);
    }
    applyWatchPlayerFilter(keywords, topic, prefs);
  } else if (pageType === 'channel') {
    if (prefs.filterSearch) {
      applySearchFilter(keywords, onHideCallback, onShowCallback, prefs.filterShorts, prefs, topic);
    }
  } else {
    if (keywords.length > 0) {
      applyGenericVideoCardFilter(keywords, prefs, topic);
    }
  }

  // Always apply notifications filter globally (regardless of page type)
  applyNotificationsFilter(keywords, onHideCallback, onShowCallback, prefs);
}

// ---------------------------------------------------------------------------
// Teardown
// ---------------------------------------------------------------------------

export function disconnectObserver(): void {
  currentObserver?.disconnect();
  currentObserver = null;
  clearAllTimers();

  disconnectPlayerObserver();
}

export function cancelPendingTasks(): void {
  abortPendingEvaluation();
}

export function restoreAllGlobalBlockers(): void {
  removeRouteBlocker();
  removeChannelBlocker();
  removePlayerBlocker();
  restoreShorts();
}
