/**
 * DOM Filtering Utilities
 *
 * Shared helper functions used across all route filters.
 *
 * CRITICAL RULE: LearnYT NEVER modifies, pauses, plays, or hides the active
 * video playback player. An explicit player exclusion layer ignores any elements
 * inside or associated with the YouTube player subtree.
 */

import { SelectorConfig } from '../../config/selectors.config';
import { VideoMetadata } from '../../types';
import { debugLogSync } from '../../lib/debug';

// ---------------------------------------------------------------------------
// Player Exclusion Layer
// ---------------------------------------------------------------------------

export const PLAYER_EXCLUSION_SELECTORS = [
  'ytd-player',
  '#movie_player',
  'video',
  '.html5-video-player',
  '#player',
  '#player-container',
  '#player-container-outer',
  '#player-container-inner',
  '#ytd-player',
  'ytd-watch-flexy #full-bleed-container',
  '#player-theater-container',
  '.ytp-player-content',
  '#player-full-bleed-container',
  'ytd-player-legacy-desktop',
];
export const PLAYER_EXCLUSION_SELECTOR_STRING = PLAYER_EXCLUSION_SELECTORS.join(',');

/**
 * Returns true if the element or node is the player itself or belongs to
 * the active video player DOM subtree.
 */
export function isPlayerElement(el: Node | Element | null): boolean {
  if (!el || !(el instanceof Element)) return false;
  try {
    if (el.matches && el.matches(PLAYER_EXCLUSION_SELECTOR_STRING)) return true;
    if (el.closest && el.closest(PLAYER_EXCLUSION_SELECTOR_STRING)) return true;
  } catch {
    // Fail-safe: if DOM matches throws, return false
  }
  return false;
}

// ---------------------------------------------------------------------------
// Video ID Extraction & Classification Caching
// ---------------------------------------------------------------------------

/**
 * Extracts YouTube video ID (v query parameter) from a video card.
 */
export function extractVideoId(el: Element): string {
  try {
    const anchor = el.querySelector('a#thumbnail, a#video-title-link, a[href*="/watch?v="]') as HTMLAnchorElement | null;
    if (anchor && anchor.href) {
      const url = new URL(anchor.href, window.location.origin);
      return url.searchParams.get('v') || '';
    }
  } catch {}
  return '';
}

/**
 * In-memory decision cache: videoId -> shouldHide boolean.
 * Avoids repeated NLP & classification evaluation across observer callbacks.
 */
export const videoClassificationCache = new Map<string, boolean>();

export function clearVideoClassificationCache(): void {
  videoClassificationCache.clear();
}

export function getClassificationCacheKey(videoId: string, topic: string, strictMode: boolean): string {
  return `${videoId}:${topic || ''}:${strictMode ? '1' : '0'}`;
}

// ---------------------------------------------------------------------------
// Shared WeakSet — tracks which elements have been fully processed.
// Exported so observer.ts can reset it on disconnect.
// ---------------------------------------------------------------------------

export const processedElements = new Set<Element>();

export function pruneDetachedProcessedElements(): void {
  if (processedElements.size > 200) {
    for (const el of processedElements) {
      if (!el.isConnected) {
        processedElements.delete(el);
      }
    }
  }
}

/** Marks an element as processed by adding it to the WeakSet and setting the data-ft-processed DOM attribute. */
export function markAsProcessed(el: Element): void {
  processedElements.add(el);
  el.setAttribute('data-ft-processed', 'true');
  pruneDetachedProcessedElements();
}

/** Reset the processed tracking set (call on SPA navigation / disconnect). */
export function resetProcessedElements(): void {
  processedElements.clear();
  clearVideoClassificationCache();
  // Clear markers from relevant feed containers without expensive full-document scan
  const roots = document.querySelectorAll(
    'ytd-rich-grid-renderer, ytd-section-list-renderer, #secondary, ytd-watch-next-secondary-results-renderer'
  );
  if (roots.length > 0) {
    roots.forEach((root) => {
      root.querySelectorAll('[data-ft-processed]').forEach((el) => {
        el.removeAttribute('data-ft-processed');
      });
      root.querySelectorAll('[data-learnyt-hidden]').forEach((el) => {
        el.removeAttribute('data-learnyt-hidden');
        (el as HTMLElement).style.removeProperty('display');
      });
    });
  } else {
    document.querySelectorAll('[data-ft-processed]').forEach((el) => {
      el.removeAttribute('data-ft-processed');
    });
    document.querySelectorAll('[data-learnyt-hidden]').forEach((el) => {
      el.removeAttribute('data-learnyt-hidden');
      (el as HTMLElement).style.removeProperty('display');
    });
  }
}

// ---------------------------------------------------------------------------
// Hide / Show helpers — centralised so display logic is in one place
// ---------------------------------------------------------------------------

/**
 * Hides a video card element.
 * Uses `display: none !important` to override YouTube's inline and class styles.
 * Enforces player exclusion and prevents layout thrashing by checking prior state.
 */
export function hideElement(el: HTMLElement, onHide: () => void): void {
  if (isPlayerElement(el)) return;
  if (el.getAttribute('data-learnyt-hidden') === 'true') return;

  el.setAttribute('data-learnyt-hidden', 'true');
  el.style.setProperty('display', 'none', 'important');
  onHide();
}

/**
 * Marks an element as allowed (visible).
 * Does NOT set `display: block` — we let YouTube control its own layout.
 * Enforces player exclusion and prevents redundant style writes.
 */
export function showElement(el: HTMLElement, onShow: () => void): void {
  if (isPlayerElement(el)) return;
  if (el.getAttribute('data-learnyt-hidden') === 'false' && !el.style.display) return;

  el.setAttribute('data-learnyt-hidden', 'false');
  el.style.removeProperty('display');
  onShow();
}

/**
 * Releases a skeleton element from the global anti-flicker CSS without
 * marking it as processed.
 */
export function releaseSkeleton(el: HTMLElement): void {
  if (isPlayerElement(el)) return;
  // Only set if not yet classified — do not override a real block/allow decision
  if (!el.hasAttribute('data-learnyt-hidden')) {
    el.setAttribute('data-learnyt-hidden', 'false');
  }
}

// ---------------------------------------------------------------------------
// Metadata extraction
// ---------------------------------------------------------------------------

/**
 * Extracts video metadata (title, channel, aria-label) from a card element.
 * Returns a VideoMetadata object.
 */
export function extractMetadata(el: Element): VideoMetadata {
  if (isPlayerElement(el)) {
    return {
      title: '',
      channel: '',
      ariaLabel: '',
      isSkeleton: false,
      isProcessed: true,
    };
  }

  // Already processed by a previous filter pass?
  const isProcessed = processedElements.has(el);

  // --- Title extraction ---
  let title = '';
  for (const sel of SelectorConfig.metadata.title) {
    const titleEl = el.querySelector(sel);
    const text = titleEl?.textContent?.trim() ?? (titleEl as HTMLElement | null)?.title?.trim() ?? '';
    if (text) {
      title = text;
      break;
    }
  }

  // Fallback: anchor with title attribute
  if (!title) {
    const anchor = el.querySelector('a[title]') as HTMLAnchorElement | null;
    if (anchor?.title) title = anchor.title.trim();
  }

  // Aggressive Fallback: if STILL no title (e.g. ytd-movie-renderer or new A/B experiments),
  // extract all text from yt-formatted-string or just use the raw innerText.
  if (!title) {
    const formattedStrings = Array.from(el.querySelectorAll('yt-formatted-string'))
      .map(node => node.textContent?.trim())
      .filter(Boolean);
    if (formattedStrings.length > 0) {
      title = formattedStrings.join(' ');
    } else {
      const rawText = (el as HTMLElement).innerText?.trim();
      if (rawText) {
        // Take the first non-empty line as the title
        title = rawText.split('\n').map(s => s.trim()).filter(Boolean)[0] || rawText;
      }
    }
  }

  // --- Channel extraction ---
  let channel = '';
  for (const sel of SelectorConfig.metadata.channel) {
    const channelEl = el.querySelector(sel);
    const text = channelEl?.textContent?.trim() ?? '';
    if (text) {
      channel = text;
      break;
    }
  }

  // --- Aria-label extraction ---
  let ariaLabel = el.getAttribute('aria-label') ?? '';
  if (!ariaLabel) {
    // Try inner links for aria-label
    const links = el.querySelectorAll('a[aria-label]');
    for (const link of Array.from(links)) {
      const label = link.getAttribute('aria-label') ?? '';
      if (label) {
        ariaLabel = label;
        break;
      }
    }
  }

  // --- Skeleton detection ---
  // Skeleton elements have no visible text AND have loading indicators
  const hasNoText = !title && !channel && !ariaLabel;
  const hasSkeleton =
    !!el.querySelector('.skeleton, #video-title-skeleton, ytd-thumbnail-overlay-loading-preview-renderer, [class*="skeleton"]') ||
    (hasNoText && (el as HTMLElement).innerText?.trim() === '');

  const isSkeleton = hasNoText && hasSkeleton;

  debugLogSync('METADATA', {
    tag: el.tagName,
    title: title.substring(0, 60),
    channel: channel.substring(0, 30),
    ariaLabel: ariaLabel.substring(0, 60),
    isSkeleton,
    isProcessed,
  });

  return {
    title,
    channel,
    ariaLabel,
    isSkeleton,
    isProcessed,
  };
}

// ---------------------------------------------------------------------------
// Shorts shelf detection
// ---------------------------------------------------------------------------

/**
 * Returns true if the element is a Shorts shelf section.
 * Used to wholesale-hide Shorts rows on the homepage/search.
 */
export function isShortsShelf(el: Element): boolean {
  if (isPlayerElement(el)) return false;

  const tag = el.tagName.toLowerCase();
  // ytd-reel-shelf-renderer is always a Shorts shelf
  if (tag === 'ytd-reel-shelf-renderer') return true;

  // Modern YouTube search: grid-shelf-view-model containing Shorts
  if (tag === 'grid-shelf-view-model') {
    if (
      el.querySelector('ytm-shorts-lockup-view-model, ytm-shorts-lockup-view-model-v2, a[href*="/shorts/"], yt-icon[icon="shorts_logo"], .ytd-shorts-logo')
    ) {
      return true;
    }
    const headerText = el.querySelector('yt-shelf-header-layout, #title, h2')?.textContent?.toLowerCase() ?? '';
    if (headerText.includes('short')) return true;
  }

  // ytd-rich-section-renderer that contains a reel shelf or modern shorts lockups
  if (
    tag === 'ytd-rich-section-renderer' &&
    el.querySelector('ytd-reel-shelf-renderer, ytd-reel-item-renderer, ytm-shorts-lockup-view-model, ytm-shorts-lockup-view-model-v2, a[href*="/shorts/"]')
  ) {
    return true;
  }

  // ytd-shelf-renderer labelled "Shorts" or containing Shorts items/icons
  if (tag === 'ytd-shelf-renderer') {
    if (el.querySelector('yt-icon[icon="shorts_logo"], .ytd-shorts-logo, ytd-reel-item-renderer, ytm-shorts-lockup-view-model, ytm-shorts-lockup-view-model-v2')) {
      return true;
    }
    const title = el.querySelector('#title, h2')?.textContent?.toLowerCase() ?? '';
    if (title.includes('short')) return true;
  }

  // Any shelf containing Shorts header layout and link to shorts
  if (el.querySelector('yt-shelf-header-layout') && el.querySelector('a[href*="/shorts/"]')) {
    return true;
  }

  return false;
}

/**
 * Returns true if an element is itself a short video item (reel item).
 */
export function isShortsItem(el: Element): boolean {
  if (isPlayerElement(el)) return false;
  const tag = el.tagName.toLowerCase();
  if (tag === 'ytd-reel-item-renderer' || tag === 'ytm-shorts-lockup-view-model' || tag === 'ytm-shorts-lockup-view-model-v2') return true;
  if (el.querySelector('ytd-reel-item-renderer, ytm-shorts-lockup-view-model, ytm-shorts-lockup-view-model-v2')) return true;
  return false;
}
