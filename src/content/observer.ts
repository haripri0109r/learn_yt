/**
 * LearnYT MutationObserver
 *
 * Watches the YouTube DOM for newly inserted video cards and applies
 * the appropriate filter. Uses a debounced trailing-edge callback with
 * a maxWait cap so it handles both rapid card insertions (initial page
 * load) and slow infinite-scroll additions.
 *
 * Key fixes vs. v1:
 * - Watch page now correctly routes to applySidebarFilter (was applyHomepageFilter)
 * - Debounce has a 2000ms maxWait cap (prevents waiting forever on busy pages)
 * - Uses shared WeakSet from utils.ts — no stale DOM attribute tracking
 * - Observer always falls back to document.body if target element not found
 *
 * Key fixes vs. v2 (Bug 4, 5, 6, 8):
 * - processFilters has a generic fallback for 'other' and unknown routes (Bug 4)
 * - Channel pages that are NOT blocked now have card-level filtering (Bug 5)
 * - videoObserver is cleanly disconnected and re-attached on every setupObserver call (Bug 6)
 * - cancelPendingTasks uses abortPendingEvaluation() — does not remove player blocker (Bug 8)
 */

import { PageType, UserPrefs } from '../types';
import { applyHomepageFilter } from './filters/homepage';
import { applySearchFilter } from './filters/search';
import { applySidebarFilter } from './filters/sidebar';
import { applyShortsFilter, restoreShorts } from './filters/shorts';
import { applyRouteBlocker, removeRouteBlocker } from './filters/route-blocker';
import { applyChannelFilter, removeChannelBlocker } from './filters/channel';
import {
  applyWatchPlayerFilter,
  setupWatchPlayerObserver,
  disconnectPlayerObserver,
  abortPendingEvaluation,
  removePlayerBlocker,
} from './filters/watch-player';
import { applyNotificationsFilter } from './filters/notifications';
import {
  extractMetadata,
  processedElements,
  markAsProcessed,
  hideElement,
  showElement,
  releaseSkeleton,
} from './filters/utils';
import { shouldHide } from '../lib/should-hide';
import { debugLogSync } from '../lib/debug';

let currentObserver: MutationObserver | null = null;
let videoObserver: MutationObserver | null = null;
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

const DEBOUNCE_DELAY = 50;    // ms — wait for DOM to settle after mutations
const DEBOUNCE_MAX_WAIT = 200; // ms — maximum wait before forcing a filter pass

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
// Generic video card fallback — prevents fail-open on unknown routes (Bug 4)
// ---------------------------------------------------------------------------

/**
 * Selectors that cover video cards across all known YouTube page layouts.
 * Used as a last-resort fallback so that unknown/new YouTube routes still
 * have their video cards classified by the existing shouldHide() engine.
 */
const GENERIC_CARD_SELECTORS = [
  'ytd-video-renderer',
  'ytd-rich-item-renderer',
  'ytd-compact-video-renderer',
  'ytd-grid-video-renderer',
  'yt-lockup-view-model',
].join(',');

/**
 * Generic video card filter for unknown routes.
 *
 * An unknown YouTube route must NEVER mean "disable LearnYT filtering."
 * This function ensures any route with video cards has them classified by
 * the existing shouldHide() classifier, even if there is no specialised
 * filter for the route. (Bug 4 fix)
 */
function applyGenericVideoCardFilter(keywords: string[], prefs: UserPrefs): void {
  const strictMode = prefs?.strictMode ?? false;
  const elements = document.querySelectorAll(GENERIC_CARD_SELECTORS);

  elements.forEach((el) => {
    if (processedElements.has(el)) return;

    const meta = extractMetadata(el);

    // Release skeletons from anti-flicker CSS without marking them processed
    if (meta.isSkeleton) { releaseSkeleton(el as HTMLElement); return; }
    if (!meta.title && !meta.channel && !meta.ariaLabel) return;

    markAsProcessed(el);
    const hide = shouldHide(meta.title, meta.channel, meta.ariaLabel, keywords, strictMode);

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
    // Channel is educational / neutral — do NOT return early.
    // Fall through so individual video cards in this channel's feed are
    // classified by processFilters() and the MutationObserver below. (Bug 5 fix)
  }

  // 3. Shorts Blocking
  if (pageType === 'shorts' && prefs.filterShorts) {
    applyShortsFilter(topic, prefs.defaultTopic);
    return;
  }

  // 4. Watch Player Blocking
  if (pageType === 'watch') {
    applyWatchPlayerFilter(keywords, topic, prefs);
    setupWatchPlayerObserver(keywords, topic, prefs);
    // Continue to set up the observer — sidebar recommendations need filtering too
  }

  // Initial synchronous filter pass (catches cards already in DOM)
  processFilters(pageType, keywords, topic, prefs);

  // Observe ytd-page-manager (if present) or document.body as a stable container.
  // Guarantees we never lose mutations due to element recreation / SPA detachment.
  const stableRoot = document.querySelector('ytd-page-manager') || document.body;

  currentObserver = new MutationObserver(() => {
    debouncedWithMaxWait(() => {
      processFilters(pageType, keywords, topic, prefs);
    });
  });

  currentObserver.observe(stableRoot, { childList: true, subtree: true });

  // Video Observer — always disconnect and re-attach cleanly. (Bug 6 fix)
  // Previous code had `if (!videoObserver)` which prevented re-attachment when
  // the video element was absent on first setup but present later.
  if (videoObserver) videoObserver.disconnect();
  videoObserver = new MutationObserver(() => {
    // If the video src changes, a new video has loaded (e.g., miniplayer autoplay).
    // Re-evaluate to ensure the new video isn't entertainment content.
    debouncedWithMaxWait(() => {
      applyWatchPlayerFilter(keywords, topic, prefs);
    });
  });
  const player = document.querySelector('#movie_player video') || document.querySelector('video');
  if (player) {
    videoObserver.observe(player, { attributeFilter: ['src'] });
  }
}

// ---------------------------------------------------------------------------
// Filter routing — routes each PageType to the correct filter function
// ---------------------------------------------------------------------------

function processFilters(pageType: PageType, keywords: string[], topic: string, prefs: UserPrefs): void {
  debugLogSync('OBSERVER', { pageType, keywordsCount: keywords.length, keywords, filterHome: prefs.filterHome });

  if (pageType === 'home' || pageType === 'subscriptions') {
    if (prefs.filterHome) {
      applyHomepageFilter(keywords, topic, onHideCallback, onShowCallback, prefs);
    }
  } else if (
    pageType === 'search' ||
    pageType === 'history' ||
    pageType === 'library' ||
    pageType === 'playlist' ||
    pageType === 'explore'
  ) {
    if (prefs.filterSearch) {
      applySearchFilter(keywords, onHideCallback, onShowCallback, prefs.filterShorts, prefs);
    }
  } else if (pageType === 'watch') {
    if (prefs.filterSidebar) {
      applySidebarFilter(keywords, onHideCallback, onShowCallback, prefs);
    }
  } else if (pageType === 'channel') {
    // Allowed channel page — classify individual video cards so mixed/neutral channels
    // don't silently expose entertainment content. Uses the search filter because
    // channel grids use the same DOM structure as search results. (Bug 5 fix)
    if (prefs.filterSearch) {
      applySearchFilter(keywords, onHideCallback, onShowCallback, prefs.filterShorts, prefs);
    }
  } else {
    // 'other' or any future YouTube route — generic fallback scanner. (Bug 4 fix)
    // This is the fail-safe: unknown routes MUST NOT mean "disable filtering."
    // Uses the existing shouldHide() classifier so no new classification logic is introduced.
    if (keywords.length > 0) {
      applyGenericVideoCardFilter(keywords, prefs);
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
  videoObserver?.disconnect();
  videoObserver = null;
  clearAllTimers();

  // Full player cleanup (disconnect + abort + remove blocker) at navigation FINISH
  disconnectPlayerObserver();
}

export function cancelPendingTasks(): void {
  // Called at SPA navigation START. Only abort the pending evaluation — do NOT
  // remove the player blocker overlay. Removing the blocker here would flash
  // entertainment content during the ~200ms window before the new page's filter runs.
  // The blocker stays until the new page resolves it via allowPlayer() or the
  // session ends via restoreAllGlobalBlockers(). (Bug 8 fix)
  abortPendingEvaluation();
}

export function restoreAllGlobalBlockers(): void {
  removeRouteBlocker();
  removeChannelBlocker();
  removePlayerBlocker();
}
