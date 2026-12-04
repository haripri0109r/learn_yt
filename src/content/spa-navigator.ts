import { PageType } from '../types';
import { debugLogSync } from '../lib/debug';

/**
 * SPA Navigation Detector for YouTube
 *
 * YouTube is a Single Page Application (SPA) — it uses the History API
 * and custom events instead of full page reloads. We listen to multiple
 * signals to reliably detect page transitions:
 *
 * 1. `yt-navigate-finish`   — YouTube's primary navigation event (most reliable)
 * 2. `yt-page-data-updated` — Fires when YouTube updates page data after navigation
 * 3. `popstate`             — Browser back/forward navigation
 * 4. `learnyt-pushstate`    — Synthetic event from patched history.pushState / replaceState
 *
 * All signals are debounced to a single callback to avoid double-processing.
 *
 * Bug fixes vs. v1:
 * - history.pushState / replaceState patched so navigations without yt-navigate-* are caught (Bug 2)
 * - isSetupDone guard prevents duplicate event listeners if called more than once (Bug 3)
 * - /feed/music mapped to 'music' PageType (Bug 7)
 * - sports/news/fashion/live matched by URL path prefix, not hardcoded channel IDs (Bug 10)
 */

let debounceTimer: ReturnType<typeof setTimeout> | null = null;
let watchFallbackTimer: ReturnType<typeof setTimeout> | null = null;
let lastUrl = window.location.href;

/** Idempotency guard — event listeners must only be installed once (Bug 3) */
let isSetupDone = false;

const DEBOUNCE_MS = 200;

function isWatchUrl(urlStr: string): boolean {
  try {
    const url = new URL(urlStr, window.location.origin);
    return url.pathname === '/watch';
  } catch {
    return false;
  }
}

export function setupSpaNavigator(
  onNavigateStart: () => void,
  onNavigateFinish: (pageType: PageType) => void
): void {
  // Idempotency guard: only install listeners once per page lifecycle.
  // Prevents duplicate processing if init() or onFilterStateChange() is called again.
  if (isSetupDone) {
    debugLogSync('SPA', 'setupSpaNavigator already initialised — skipping');
    return;
  }
  isSetupDone = true;

  // Patch history.pushState / replaceState to emit a synthetic event.
  // Some YouTube navigations fire these directly without yt-navigate-* events. (Bug 2)
  patchHistoryMethods();

  // Navigation Start (Immediate)
  window.addEventListener('yt-navigate-start', () => {
    debugLogSync('SPA', { event: 'yt-navigate-start', url: window.location.href });
    onNavigateStart();
  });

  const triggerNavigation = (source: string, currentUrl: string) => {
    if (watchFallbackTimer) {
      clearTimeout(watchFallbackTimer);
      watchFallbackTimer = null;
    }

    // Deduplicate: only trigger if URL actually changed
    if (currentUrl === lastUrl) return;
    lastUrl = currentUrl;

    debugLogSync('SPA', { event: source, url: currentUrl });

    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const pageType = getPageType(window.location.pathname);
      debugLogSync('SPA', { pageType, pathname: window.location.pathname });
      onNavigateFinish(pageType);
    }, DEBOUNCE_MS);
  };

  // Navigation Finish (Debounced) — shared handler for all signals
  const handleNavigation = (source: string) => {
    const currentUrl = window.location.href;
    const isWatchToWatch = isWatchUrl(lastUrl) && isWatchUrl(currentUrl);

    // On watch-to-watch navigations (including playlist video transitions),
    // YouTube's native yt-navigate-finish is the authoritative completion signal.
    // Transient pushState/replaceState and early page-data updates occur while the player
    // is mid-transition. We must not prematurely tear down or reinitialize the observer.
    if (isWatchToWatch) {
      if (source === 'yt-navigate-finish') {
        if (watchFallbackTimer) {
          clearTimeout(watchFallbackTimer);
          watchFallbackTimer = null;
        }
        triggerNavigation(source, currentUrl);
      } else if (source === 'learnyt-pushstate' || source === 'yt-page-data-updated' || source === 'popstate') {
        // Fast debounced update (200ms) for watch-to-watch transitions
        if (!watchFallbackTimer && currentUrl !== lastUrl) {
          watchFallbackTimer = setTimeout(() => {
            watchFallbackTimer = null;
            triggerNavigation(`${source}-update`, window.location.href);
          }, 200);
        }
      }
      return;
    }

    // For all other routes, trigger normally
    triggerNavigation(source, currentUrl);
  };

  // Primary: YouTube's own navigation event
  window.addEventListener('yt-navigate-finish', () => handleNavigation('yt-navigate-finish'));

  // Secondary: YouTube page data update
  window.addEventListener('yt-page-data-updated', () => handleNavigation('yt-page-data-updated'));

  // Fallback: browser history events (back/forward)
  window.addEventListener('popstate', () => handleNavigation('popstate'));

  // Synthetic: our patched pushState / replaceState
  window.addEventListener('learnyt-pushstate', () => handleNavigation('learnyt-pushstate'));
}

/**
 * Patches history.pushState and history.replaceState so that any YouTube
 * navigation that uses the History API without emitting yt-navigate-* events
 * is still detected by our SPA navigator. (Bug 2)
 *
 * We dispatch a custom 'learnyt-pushstate' event that handleNavigation listens to.
 */
function patchHistoryMethods(): void {
  const patch = (method: 'pushState' | 'replaceState') => {
    const original = history[method].bind(history);
    history[method] = function (
      state: unknown,
      title: string,
      url?: string | URL | null,
    ): void {
      original(state, title, url);
      window.dispatchEvent(new CustomEvent('learnyt-pushstate'));
    };
  };

  patch('pushState');
  patch('replaceState');
}

export function getPageType(pathname: string): PageType {
  // --- Standard pages ---
  if (pathname === '/' || pathname === '/feed/home') return 'home';
  if (pathname === '/feed/subscriptions') return 'subscriptions';
  if (pathname === '/results') return 'search';
  if (pathname === '/watch') return 'watch';
  if (pathname.startsWith('/shorts')) return 'shorts';

  if (pathname === '/feed/history') return 'history';
  if (pathname === '/feed/library' || pathname === '/feed/you') return 'library';
  if (pathname === '/playlist') return 'playlist';

  // --- Entertainment / distraction routes ---
  if (pathname === '/feed/trending' || pathname === '/trending') return 'trending';
  if (pathname === '/feed/explore' || pathname === '/explore') return 'explore';
  if (pathname === '/gaming') return 'gaming';

  // Music: both /music and /feed/music are valid YouTube routes (Bug 7)
  if (pathname === '/music' || pathname === '/feed/music') return 'music';

  if (pathname === '/feed/storefront' || pathname === '/movies') return 'movies';

  // Path-prefix matching for sports/news/fashion/live — resilient to channel ID changes (Bug 10)
  if (pathname === '/sports' || pathname.startsWith('/sports/')) return 'sports';
  if (pathname === '/news' || pathname.startsWith('/news/')) return 'news';
  if (pathname === '/fashion' || pathname.startsWith('/fashion/')) return 'fashion';
  if (pathname === '/live' || pathname.startsWith('/live/')) return 'live';

  // --- Channel pages: /@ or /c/ or /channel/ or /user/ ---
  // NOTE: Must come AFTER the specific channel routes above (/sports, /news, etc.)
  // so those don't fall through to the generic 'channel' type.
  if (
    pathname.startsWith('/@') ||
    pathname.startsWith('/c/') ||
    pathname.startsWith('/channel/') ||
    pathname.startsWith('/user/')
  ) {
    return 'channel';
  }

  return 'other';
}
