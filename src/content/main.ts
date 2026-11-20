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

async function init() {
  document.documentElement.dataset.extensionId = chrome.runtime.id;

  const result = await chrome.runtime.sendMessage({ type: 'GET_CONTEXT' });
  if (!result || !result.tabId) return;
  currentTabId = result.tabId;

  const prefsData = await chrome.storage.local.get('focustube_prefs');
  currentPrefs = normalizePrefs(prefsData.focustube_prefs as UserPrefs | undefined);

  const sessionKey = `session_${currentTabId}`;
  const sessionData = await chrome.storage.local.get([sessionKey, 'active_session']);
  currentSession = (sessionData[sessionKey] as SessionState) || (sessionData['active_session'] as SessionState) || {
    status: 'inactive',
    topic: '',
    keywords: [],
    startTime: 0,
    pausedDuration: 0,
    hiddenCount: 0,
    shownCount: 0,
  };

  // Listen for storage changes (session start/end, prefs changes)
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local') return;

    if (changes.focustube_prefs) {
      currentPrefs = normalizePrefs(changes.focustube_prefs.newValue as UserPrefs | undefined);
      invalidateCache(true);
      clearWatchPlayerCache();
      clearAllProcessedFlags();
      onFilterStateChange();
    }

    if (changes[`session_${currentTabId}`] || changes.active_session) {
      const sessionKey = `session_${currentTabId}`;
      chrome.storage.local.get([sessionKey, 'active_session'], (sessionData) => {
        const sess = (sessionData[sessionKey] as SessionState) || (sessionData['active_session'] as SessionState);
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
  if (hidesSinceLastFlush > 0 && currentTabId && isFilterActive()) {
    chrome.runtime.sendMessage({
      type: 'SESSION_FLUSH_STATS',
      tabId: currentTabId,
      hiddenCount: localHiddenCount,
      shownCount: localShownCount,
    });
    hidesSinceLastFlush = 0;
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

init();
