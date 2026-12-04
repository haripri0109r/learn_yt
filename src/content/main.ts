import { PageType, SessionState, UserPrefs } from '../types';
import { CAREER_PATH_PRESETS } from '../data/career-paths';
import { setupSpaNavigator, getPageType } from './spa-navigator';
import { restoreAllHiddenElements, clearAllProcessedFlags } from './restore';
import { restoreShorts } from './filters/shorts';
import { setupObserver, disconnectObserver, setStatsCallbacks, restoreAllGlobalBlockers, cancelPendingTasks } from './observer';
import { mountOverlay, unmountOverlay } from './overlay';
import { removeLearningHeader } from './filters/homepage';
import { normalizePrefs } from '../lib/storage';
import { invalidateCache } from '../lib/classification';
import { clearWatchPlayerCache } from './filters/watch-player';

let currentTabId: number | null = null;
let currentPrefs: UserPrefs | null = null;
let currentSession: SessionState | null = null;

// Stats tracking
let localHiddenCount = 0;
let localShownCount = 0;
let hidesSinceLastFlush = 0;

async function fetchContextWithRetry(maxRetries = 2, delayMs = 100): Promise<{ tabId?: number; pageUrl?: string } | null> {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      if (!chrome.runtime?.id) return null;
      const res = await new Promise<any>((resolve) => {
        let settled = false;
        const timer = setTimeout(() => {
          if (!settled) {
            settled = true;
            resolve(null);
          }
        }, 300);

        chrome.runtime.sendMessage({ type: 'GET_CONTEXT' }, (response) => {
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            if (chrome.runtime.lastError) {
              resolve(null);
            } else {
              resolve(response);
            }
          }
        });
      });
      if (res?.tabId) return res;
    } catch {
      return null;
    }
    if (attempt < maxRetries) {
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  return null;
}

async function init() {
  try {
    if (chrome.runtime?.id) {
      document.documentElement.dataset.extensionId = chrome.runtime.id;
    }
  } catch {}

  // Attempt to retrieve active tab context with bounded retry
  const result = await fetchContextWithRetry();
  if (result?.tabId) {
    currentTabId = result.tabId;
  }

  // Safe Fallback: Proceed with local storage initialization even if GET_CONTEXT
  // failed or background worker had a cold start. Always-On and global session
  // protection must remain functional without hard dependencies on tab messaging.
  let prefsData: Record<string, any> = {};
  try {
    if (!chrome.runtime?.id) return;
    prefsData = (await chrome.storage.local.get('focustube_prefs')) || {};
  } catch {
    return;
  }
  currentPrefs = normalizePrefs(prefsData.focustube_prefs as UserPrefs | undefined);

  const sessionKeys = currentTabId ? [`session_${currentTabId}`, 'active_session'] : ['active_session'];
  let sessionData: Record<string, any> = {};
  try {
    sessionData = (await chrome.storage.local.get(sessionKeys)) || {};
  } catch {}

  const tabSession = currentTabId ? sessionData[`session_${currentTabId}`] : null;
  currentSession = (tabSession as SessionState) || (sessionData['active_session'] as SessionState) || {
    status: 'inactive',
    topic: '',
    keywords: [],
    startTime: 0,
    pausedDuration: 0,
    hiddenCount: 0,
    shownCount: 0,
  };

  // Listen for storage changes (session start/end, prefs changes)
  try {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'local') return;

      if (changes.focustube_prefs) {
        currentPrefs = normalizePrefs(changes.focustube_prefs.newValue as UserPrefs | undefined);
        invalidateCache(true);
        clearWatchPlayerCache();
        clearAllProcessedFlags();
        onFilterStateChange();
      }

      const sessionKey = currentTabId ? `session_${currentTabId}` : null;
      if ((sessionKey && changes[sessionKey]) || changes.active_session) {
        const keysToFetch = sessionKey ? [sessionKey, 'active_session'] : ['active_session'];
        chrome.storage.local.get(keysToFetch, (sData) => {
          if (chrome.runtime.lastError) return;
          const sess = (sessionKey ? (sData[sessionKey] as SessionState) : null) || (sData['active_session'] as SessionState);
          currentSession = sess || {
            status: 'inactive',
            topic: '',
            keywords: [],
            startTime: 0,
            pausedDuration: 0,
            hiddenCount: 0,
            shownCount: 0,
          };
          invalidateCache(true);
          clearWatchPlayerCache();
          clearAllProcessedFlags();
          onFilterStateChange();
        });
      }
    });
  } catch {}

  setStatsCallbacks(
    () => {
      localHiddenCount++;
      hidesSinceLastFlush++;
      if (hidesSinceLastFlush >= 10) {
        flushStats();
      }
    },
    () => {
      localShownCount++;
    },
  );

  setupSpaNavigator(
    () => {
      // Immediate cancellation and preemptive actions on navigation start
      if (isFilterActive()) {
        cancelPendingTasks();
      }
    },
    onNavigation
  );
  
  setupFlushListeners();

  // Kickstart on initial load
  onFilterStateChange();
}

function setupFlushListeners(): void {
  const flush = () => flushStats();
  window.addEventListener('pagehide', flush);
  window.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flush();
  });
  window.addEventListener('beforeunload', flush);
}

function flushStats(): void {
  try {
    if (hidesSinceLastFlush > 0 && currentTabId && isFilterActive() && chrome.runtime?.id) {
      chrome.runtime.sendMessage(
        {
          type: 'SESSION_FLUSH_STATS',
          tabId: currentTabId,
          hiddenCount: localHiddenCount,
          shownCount: localShownCount,
        },
        () => {
          void chrome.runtime.lastError;
        }
      );
      hidesSinceLastFlush = 0;
    }
  } catch {
    // Context invalidated on extension reload
  }
}

function isFilterActive(): boolean {
  if (currentSession?.status === 'active') return true;
  if (currentSession?.status === 'paused') return false;
  if (currentPrefs?.alwaysOn) return true;
  return false;
}

async function onFilterStateChange(): Promise<void> {
  const active = isFilterActive();
  const pageType = getPageType(window.location.pathname);

  if (active) {
    unmountOverlay();
    removePreloadCss();
    injectGlobalBlockerCss();

    if (currentPrefs) {
      const isSession = currentSession?.status === 'active';
      const topic = isSession ? currentSession.topic : (currentPrefs.defaultTopic || '');
      setupObserver(pageType, getKeywords(), topic, currentPrefs, isSession);
    }
  } else {
    disconnectObserver();
    restoreAllHiddenElements();
    restoreShorts();
    restoreAllGlobalBlockers();
    removeGlobalBlockerCss();
    removeLearningHeader();

    if (pageType === 'home' && !currentPrefs?.alwaysOn && currentTabId) {
      mountOverlay(currentTabId);
      removePreloadCss();
    } else {
      unmountOverlay();
      removePreloadCss();
    }
  }
}

function onNavigation(pageType: PageType): void {
  clearAllProcessedFlags();
  onFilterStateChange();
}

function removePreloadCss(): void {
  const el = document.getElementById('learnyt-preload');
  if (el) el.remove();
}

function injectGlobalBlockerCss(): void {
  if (document.getElementById('learnyt-global-css')) return;
  const style = document.createElement('style');
  style.id = 'learnyt-global-css';
  style.textContent = `
    /* Hide the miniplayer if it tries to pop up */
    ytd-miniplayer { display: none !important; }
    
    /* Hide category chips bar during active session to prevent distraction and layout overlap */
    ytd-feed-filter-chip-bar-renderer,
    yt-related-chip-cloud-renderer,
    #chips,
    #chips-wrapper {
      display: none !important;
    }

    /* Fix ytd-browse overflow: hidden breaking sticky positioning */
    ytd-browse {
      overflow: visible !important;
    }

    /* Hidden element enforcement: guarantee elements marked hidden are never displayed */
    [data-learnyt-hidden="true"] {
      display: none !important;
    }

    /* Global Anti-Flicker: Hide any video/short that hasn't been processed by LearnYT yet */
    ytd-video-renderer:not([data-learnyt-hidden]),
    ytd-grid-video-renderer:not([data-learnyt-hidden]),
    ytd-rich-item-renderer:not([data-learnyt-hidden]),
    ytd-compact-video-renderer:not([data-learnyt-hidden]),
    ytd-reel-item-renderer:not([data-learnyt-hidden]),
    yt-lockup-view-model:not([data-learnyt-hidden]),
    ytd-channel-renderer:not([data-learnyt-hidden]),
    ytd-post-renderer:not([data-learnyt-hidden]) {
      opacity: 0 !important;
      pointer-events: none !important;
    }

    /* Playlist panel items represent the playback queue — ensure always visible & interactive */
    #playlist yt-lockup-view-model,
    #playlist ytd-compact-video-renderer,
    #playlist ytd-playlist-panel-video-renderer,
    ytd-playlist-panel-renderer yt-lockup-view-model,
    ytd-playlist-panel-renderer ytd-compact-video-renderer,
    ytd-playlist-panel-renderer ytd-playlist-panel-video-renderer {
      opacity: 1 !important;
      pointer-events: auto !important;
    }
  `;
  document.documentElement.appendChild(style);
}

function removeGlobalBlockerCss(): void {
  const el = document.getElementById('learnyt-global-css');
  if (el) el.remove();
}

function getKeywords(): string[] {
  const careerKeywords = currentPrefs?.careerPath
    ? (CAREER_PATH_PRESETS[currentPrefs.careerPath] || [])
    : [];

  if (currentSession?.status === 'active') {
    return Array.from(new Set([...currentSession.keywords, ...careerKeywords]));
  }
  if (currentPrefs?.alwaysOn) {
    return Array.from(new Set([...(currentPrefs.defaultKeywords ?? []), ...careerKeywords]));
  }
  return [];
}

if ((window as any).__learnyt_content_script_loaded__) {
  // Already initialized in this document context — skip duplicate execution
} else {
  (window as any).__learnyt_content_script_loaded__ = true;
  init().catch((err) => {
    console.error('[LearnYT] Init error:', err);
  });
}
