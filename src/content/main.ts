import { PageType, SessionState, UserPrefs } from '../types';
import { setupSpaNavigator, getPageType } from './spa-navigator';
import { restoreAllHiddenElements, clearAllProcessedFlags } from './restore';
import { restoreShorts } from './filters/shorts';
import { setupObserver, disconnectObserver, setStatsCallbacks, restoreAllGlobalBlockers, cancelPendingTasks } from './observer';
import { resetProcessedElements } from './filters/utils';
import { mountOverlay, unmountOverlay } from './overlay';
import { removeLearningHeader } from './filters/homepage';

let currentTabId: number | null = null;
let currentPrefs: UserPrefs | null = null;
let currentSession: SessionState | null = null;

export interface EffectiveProtectionState {
  active: boolean;
  mode: 'inactive' | 'session' | 'always-on';
  topic: string;
  keywords: string[];
}

/**
 * Returns the effective protection state — single source of truth for whether
 * filtering and Shorts blocking are active.
 *
 * Topic Precedence:
 * 1. Active Learning Session topic (session_${tabId} or active_session)
 * 2. Always-On defaultTopic
 * 3. Empty string '' (never invent generic 'learning' or substitute careerPath)
 */
export function getEffectiveProtectionState(): EffectiveProtectionState {
  if (currentSession?.status === 'paused') {
    return {
      active: false,
      mode: 'inactive',
      topic: '',
      keywords: [],
    };
  }

  if (currentSession?.status === 'active') {
    const sessionTopic = currentSession.topic?.trim() || '';
    const sessionKeywords = (currentSession.keywords || []).filter(k => k.trim().length > 0);
    return {
      active: true,
      mode: 'session',
      topic: sessionTopic,
      keywords: sessionKeywords.length > 0 ? sessionKeywords : (sessionTopic ? [sessionTopic] : []),
    };
  }

  if (currentPrefs?.alwaysOn) {
    const defaultTopic = currentPrefs.defaultTopic?.trim() || '';
    const customKeywords = (currentPrefs.defaultKeywords ?? []).filter((k) => k.trim().length > 0);

    let topic = '';
    let keywords: string[] = [];

    if (defaultTopic) {
      topic = defaultTopic;
      keywords = customKeywords.length > 0
        ? Array.from(new Set([defaultTopic, ...customKeywords]))
        : [defaultTopic];
    } else if (customKeywords.length > 0) {
      topic = customKeywords[0];
      keywords = Array.from(new Set(customKeywords));
    }

    return {
      active: true,
      mode: 'always-on',
      topic,
      keywords,
    };
  }

  return {
    active: false,
    mode: 'inactive',
    topic: '',
    keywords: [],
  };
}

// Stats tracking
let localHiddenCount = 0;
let localShownCount = 0;
let hidesSinceLastFlush = 0;

let lastStateKey = '';

async function init() {
  document.documentElement.dataset.extensionId = chrome.runtime.id;

  try {
    const result = await chrome.runtime.sendMessage({ type: 'GET_CONTEXT' });
    if (result && result.tabId) {
      currentTabId = result.tabId;
    }
  } catch {
    // Non-fatal if background worker is starting up
  }

  const prefsData = await chrome.storage.local.get('focustube_prefs');
  let p = prefsData.focustube_prefs as UserPrefs | undefined;
  if (p) {
    p.defaultKeywords = p.defaultKeywords ?? [];
    if (p.alwaysOn === undefined) {
      p.alwaysOn = true;
      await chrome.storage.local.set({ focustube_prefs: p });
    }
    currentPrefs = p;
  } else {
    currentPrefs = {
      alwaysOn: true,
      defaultTopic: '',
      defaultKeywords: [],
      careerPath: null,
      filterHome: true,
      filterSearch: true,
      filterSidebar: true,
      filterShorts: true,
      strictMode: false,
    };
    await chrome.storage.local.set({ focustube_prefs: currentPrefs });
  }

  const allData = await chrome.storage.local.get(null);
  let resolvedSession: SessionState | null = null;
  if (currentTabId && allData[`session_${currentTabId}`]) {
    const s = allData[`session_${currentTabId}`] as SessionState;
    if (s && (s.status === 'active' || s.status === 'paused')) {
      resolvedSession = s;
    }
  }
  if (!resolvedSession && allData.active_session) {
    const s = allData.active_session as SessionState;
    if (s && (s.status === 'active' || s.status === 'paused')) {
      resolvedSession = s;
    }
  }
  if (!resolvedSession) {
    for (const k of Object.keys(allData)) {
      if (k.startsWith('session_')) {
        const s = allData[k] as SessionState;
        if (s && (s.status === 'active' || s.status === 'paused')) {
          resolvedSession = s;
          break;
        }
      }
    }
  }
  currentSession = resolvedSession || {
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
      const updatedPrefs = changes.focustube_prefs.newValue as UserPrefs;
      if (updatedPrefs) updatedPrefs.defaultKeywords = updatedPrefs.defaultKeywords ?? [];
      currentPrefs = updatedPrefs;
      onFilterStateChange();
    }

    if (changes.active_session) {
      const activeSess = changes.active_session.newValue as SessionState | undefined;
      if (currentTabId && changes[`session_${currentTabId}`]) {
        const tabSess = changes[`session_${currentTabId}`].newValue as SessionState | undefined;
        currentSession = (tabSess && (tabSess.status === 'active' || tabSess.status === 'paused'))
          ? tabSess
          : ((activeSess && (activeSess.status === 'active' || activeSess.status === 'paused')) ? activeSess : {
              status: 'inactive',
              topic: '',
              keywords: [],
              startTime: 0,
              pausedDuration: 0,
              hiddenCount: 0,
              shownCount: 0,
            });
      } else {
        currentSession = (activeSess && (activeSess.status === 'active' || activeSess.status === 'paused')) ? activeSess : {
          status: 'inactive',
          topic: '',
          keywords: [],
          startTime: 0,
          pausedDuration: 0,
          hiddenCount: 0,
          shownCount: 0,
        };
      }
      onFilterStateChange(true);
    } else if (currentTabId && changes[`session_${currentTabId}`]) {
      const tabSess = changes[`session_${currentTabId}`].newValue as SessionState | undefined;
      if (tabSess && (tabSess.status === 'active' || tabSess.status === 'paused')) {
        currentSession = tabSess;
        onFilterStateChange(true);
      } else {
        chrome.storage.local.get('active_session', (res) => {
          const s = res.active_session as SessionState | undefined;
          currentSession = (s && (s.status === 'active' || s.status === 'paused')) ? s : {
            status: 'inactive',
            topic: '',
            keywords: [],
            startTime: 0,
            pausedDuration: 0,
            hiddenCount: 0,
            shownCount: 0,
          };
          onFilterStateChange(true);
        });
      }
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
  return getEffectiveProtectionState().active;
}

async function onFilterStateChange(force = false): Promise<void> {
  const protection = getEffectiveProtectionState();
  const pageType = getPageType(window.location.pathname);
  document.documentElement.dataset.learnytPage = pageType;
  const stateKey = `${protection.mode}:${protection.active}:${pageType}:${protection.topic}:${protection.keywords.join(',')}`;

  if (!force && stateKey === lastStateKey) {
    return;
  }
  lastStateKey = stateKey;

  if (protection.active) {
    unmountOverlay();
    removePreloadCss();
    injectGlobalBlockerCss();
    resetProcessedElements();

    if (currentPrefs) {
      setupObserver(
        pageType,
        protection.keywords,
        protection.topic,
        currentPrefs,
        protection.mode === 'session'
      );
    }
  } else {
    disconnectObserver();
    resetProcessedElements();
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
  onFilterStateChange(true);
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
    /* Hide end-screen video recommendations */
    .ytp-endscreen-content { display: none !important; }
    /* Hide the miniplayer if it tries to pop up */
    ytd-miniplayer { display: none !important; }
    
    /* Hide category chips bar during active session to prevent distraction and layout overlap */
    ytd-feed-filter-chip-bar-renderer,
    yt-related-chip-cloud-renderer,
    #chips,
    #chips-wrapper {
      display: none !important;
    }

    /* Hide Shorts player container on /shorts routes */
    html[data-learnyt-page="shorts"] ytd-shorts,
    html[data-learnyt-page="shorts"] ytd-reel-video-renderer {
      display: none !important;
    }

    /* Hide Shorts shelves across all feeds */
    ytd-reel-shelf-renderer,
    grid-shelf-view-model:has(ytm-shorts-lockup-view-model),
    grid-shelf-view-model:has(ytm-shorts-lockup-view-model-v2),
    grid-shelf-view-model:has(a[href*="/shorts/"]),
    ytd-rich-shelf-renderer:has(ytd-reel-item-renderer),
    ytd-shelf-renderer:has(ytd-reel-item-renderer),
    ytd-rich-section-renderer:has(ytd-reel-item-renderer),
    ytd-rich-section-renderer:has(ytm-shorts-lockup-view-model),
    ytd-rich-section-renderer:has(ytm-shorts-lockup-view-model-v2),
    ytm-shorts-lockup-view-model,
    ytm-shorts-lockup-view-model-v2 {
      display: none !important;
    }

    /* Fix ytd-browse overflow: hidden breaking sticky positioning */
    ytd-browse {
      overflow: visible !important;
    }

    /* Global Anti-Flicker: Hide any video/short that hasn't been processed by LearnYT yet */
    ytd-video-renderer:not([data-learnyt-hidden]),
    ytd-grid-video-renderer:not([data-learnyt-hidden]),
    ytd-rich-item-renderer:not([data-learnyt-hidden]),
    ytd-compact-video-renderer:not([data-learnyt-hidden]),
    ytd-reel-item-renderer:not([data-learnyt-hidden]),
    yt-lockup-view-model:not([data-learnyt-hidden]),
    ytd-channel-renderer:not([data-learnyt-hidden]) {
      opacity: 0 !important;
      pointer-events: none !important;
    }
  `;
  document.documentElement.appendChild(style);
}

function removeGlobalBlockerCss(): void {
  const el = document.getElementById('learnyt-global-css');
  if (el) el.remove();
}

init();
