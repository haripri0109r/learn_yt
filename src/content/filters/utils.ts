/**
 * Filter Utilities — Shared helpers for all filter modules.
 *
 * Key design decisions:
 * 1. WeakSet for processed tracking (not DOM attributes) so Polymer recycling
 *    of elements doesn't cause stale state bugs.
 * 2. Metadata extraction tries multiple selectors to handle both old and new
 *    YouTube card formats.
 * 3. Skeleton detection prevents marking loading placeholders as processed.
 */

import { SelectorConfig } from '../../config/selectors.config';
import { VideoMetadata } from '../../types';
import { debugLogSync } from '../../lib/debug';

// ---------------------------------------------------------------------------
// Shared WeakSet — tracks which elements have been fully processed.
// Exported so observer.ts can reset it on disconnect.
// ---------------------------------------------------------------------------

export let processedElements = new WeakSet<Element>();

/** Checks whether an element has been marked as processed. */
export function isProcessed(el: Element): boolean {
  return processedElements.has(el);
}

/** Marks an element as processed by adding it to the WeakSet and setting DOM tracking attributes. */
export function markAsProcessed(el: Element, key?: string): void {
  processedElements.add(el);
  el.setAttribute('data-ft-processed', 'true');
  if (key) {
    el.setAttribute('data-learnyt-key', key);
    el.setAttribute('data-ft-processed-title', key);
  }
}

/** Reset the processed tracking set (call on SPA navigation / disconnect). */
export function resetProcessedElements(): void {
  processedElements = new WeakSet<Element>();
}

// ---------------------------------------------------------------------------
// Player Exclusion Check
// ---------------------------------------------------------------------------

const PLAYER_SELECTORS = [
  '#player',
  '#player-container',
  '#player-container-inner',
  'ytd-player',
  '#movie_player',
  '.html5-video-player',
  'video',
  '.ytp-chrome-bottom',
  '.ytp-chrome-top',
  '.html5-video-container',
].join(',');

/**
 * Checks if a node is part of the main YouTube video player subtree.
 * Uses narrow, player-specific selectors so that other areas of YouTube
 * (and other parts of #primary like comments/description) are never falsely excluded.
 */
export function isPlayerNode(node: Node | null): boolean {
  if (!node) return false;
  const el = (node instanceof Element ? node : node.parentElement) as Element | null;
  if (!el) return false;
  return !!el.closest?.(PLAYER_SELECTORS);
}

const PLAYLIST_PANEL_SELECTORS = [
  '#playlist',
  'ytd-playlist-panel-renderer',
  'ytd-playlist-panel-video-renderer',
  'ytd-playlist-panel-item-renderer',
  'yt-playlist-manager',
].join(',');

/**
 * Checks if a node is part of the YouTube watch-page playlist panel subtree.
 * The playlist panel represents the playback queue, not generic recommendation cards.
 */
export function isPlaylistPanelNode(node: Node | null): boolean {
  if (!node) return false;
  const el = (node instanceof Element ? node : node.parentElement) as Element | null;
  if (!el) return false;
  return !!el.closest?.(PLAYLIST_PANEL_SELECTORS);
}

// ---------------------------------------------------------------------------
// Hide / Show helpers — centralised so display logic is in one place
// ---------------------------------------------------------------------------

/**
 * Hides a video card element.
 * Uses `display: none !important` to override YouTube's inline and class styles.
 * Strict Player Exclusion: Never hides or modifies player elements.
 */
export function hideElement(el: HTMLElement, onHide: () => void): void {
  if (isPlayerNode(el)) return;
  el.setAttribute('data-learnyt-hidden', 'true');
  el.style.setProperty('display', 'none', 'important');
  onHide();
}

/**
 * Marks an element as allowed (visible).
 * Does NOT set `display: block` — we let YouTube control its own layout.
 * Strict Player Exclusion: Never modifies player elements.
 */
export function showElement(el: HTMLElement, onShow: () => void): void {
  if (isPlayerNode(el)) return;
  el.setAttribute('data-learnyt-hidden', 'false');
  el.style.removeProperty('display');
  onShow();
}

/**
 * Releases a skeleton element from the global anti-flicker CSS without
 * marking it as processed. (Bug 9 fix — no global CSS change needed)
 *
 * Problem: The global CSS hides all `ytd-rich-item-renderer:not([data-learnyt-hidden])`
 * with opacity:0. Skeleton elements are intentionally skipped by the classifier
 * (we wait for content to load). But if a skeleton is never given the
 * `data-learnyt-hidden` attribute, it remains invisible forever under the CSS rule,
 * even after its content loads.
 *
 * Solution: Set `data-learnyt-hidden="false"` to release the element from anti-flicker CSS.
 * Do NOT call markAsProcessed() — the element stays out of the WeakSet, so it will be
 * re-classified on the next MutationObserver pass when the content has loaded.
 */
export function releaseSkeleton(el: HTMLElement): void {
  // Only set if not yet classified — do not override a real block/allow decision
  if (!el.hasAttribute('data-learnyt-hidden')) {
    el.setAttribute('data-learnyt-hidden', 'false');
    // Intentionally NO markAsProcessed() call:
    // element will be re-evaluated once real content replaces the skeleton
  }
}

// ---------------------------------------------------------------------------
// Metadata extraction
// ---------------------------------------------------------------------------

/**
 * Extracts video metadata (title, channel, aria-label) from a card element.
 * Returns a VideoMetadata object. Never returns null — caller always gets
 * a result, with isSkeleton/isEmpty flags to decide what to do.
 */
export function extractMetadata(el: Element): VideoMetadata {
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

  // --- Link / href extraction for composite recycling key ---
  let href = '';
  let videoId = '';
  const anchorWithHref = el.querySelector('a#thumbnail[href], a#video-title-link[href], a#video-title[href], a[href*="/watch"], a[href*="/shorts/"]') as HTMLAnchorElement | null;
  if (anchorWithHref?.getAttribute('href')) {
    href = anchorWithHref.getAttribute('href') || '';
    const match = href.match(/[?&]v=([a-zA-Z0-9_-]{11})/) || href.match(/\/shorts\/([a-zA-Z0-9_-]{11})/);
    if (match) videoId = match[1];
  }

  // --- Description / snippet extraction ---
  let description = '';
  const descEl = el.querySelector('#description-text, yt-formatted-string.metadata-snippet-text, .metadata-snippet-container, #description');
  if (descEl?.textContent?.trim()) {
    description = descEl.textContent.trim();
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
    href: href || undefined,
    videoId: videoId || undefined,
    description: description || undefined,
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
  const tag = el.tagName.toLowerCase();
  // Standard reel shelves
  if (tag === 'ytd-reel-shelf-renderer' || tag === 'grid-shelf-view-model') return true;

  // Rich section or shelf containing Shorts items/elements/logos
  if (
    tag === 'ytd-rich-section-renderer' ||
    tag === 'ytd-shelf-renderer' ||
    tag === 'ytd-rich-shelf-renderer'
  ) {
    if (el.querySelector('ytd-reel-shelf-renderer, ytd-reel-item-renderer, ytd-rich-shelf-renderer, [is-shorts]')) {
      return true;
    }
    const hasShortsIcon = !!el.querySelector('yt-icon[icon*="short"], .ytd-shorts-logo, [aria-label*="Shorts" i]');
    const title = el.querySelector('#title, h2, #title-text')?.textContent?.toLowerCase() ?? '';
    if (title.includes('short') || hasShortsIcon) {
      return true;
    }
    // Rich section where all video anchors link to /shorts/
    const anchors = Array.from(el.querySelectorAll('a[href]'));
    const shortsAnchors = anchors.filter(a => (a as HTMLAnchorElement).getAttribute('href')?.includes('/shorts/'));
    if (shortsAnchors.length > 0 && !el.querySelector('a[href*="/watch"]')) {
      return true;
    }
  }

  // Any container containing Shorts logo or reel renderer
  if (el.querySelector('yt-icon[icon="shorts_logo"], .ytd-shorts-logo, ytd-reel-shelf-renderer, ytd-reel-item-renderer')) {
    return true;
  }

  return false;
}

/**
 * Returns true if an element is itself a short video item (reel item).
 */
export function isShortsItem(el: Element): boolean {
  const tag = el.tagName.toLowerCase();
  if (tag === 'ytd-reel-item-renderer') return true;
  if (el.querySelector('ytd-reel-item-renderer')) return true;
  if (el.hasAttribute('is-shorts')) return true;
  const link = el.querySelector('a[href*="/shorts/"]');
  if (link && !el.querySelector('a[href*="/watch"]')) return true;
  return false;
}

/**
 * Returns true if the guide entry renderer is the Shorts nav button.
 * YouTube sometimes omits href="/shorts" and only sets title="Shorts".
 * Checks all known attribute combinations (href, title, aria-label, text).
 */
export function isShortsNavEntry(el: Element): boolean {
  const tag = el.tagName.toLowerCase();
  if (tag !== 'ytd-guide-entry-renderer' && tag !== 'ytd-mini-guide-entry-renderer') return false;

  // Check anchor title / href
  const anchor = el.querySelector('a#endpoint, a[href]') as HTMLAnchorElement | null;
  if (anchor) {
    const href = anchor.getAttribute('href') || '';
    const title = anchor.getAttribute('title') || '';
    if (href.includes('/shorts') || title.toLowerCase() === 'shorts') return true;
  }

  // Check yt-formatted-string title attribute
  const fmtStr = el.querySelector('yt-formatted-string[title]');
  if (fmtStr?.getAttribute('title')?.toLowerCase() === 'shorts') return true;

  // Check yt-icon icon*="short"
  if (el.querySelector('yt-icon[icon*="short"]')) return true;

  // Check aria-label on the entry itself
  const ariaLabel = el.getAttribute('aria-label') || '';
  if (ariaLabel.toLowerCase() === 'shorts') return true;

  // Check visible text
  const text = el.querySelector('yt-formatted-string, .title, #title')?.textContent?.trim().toLowerCase();
  if (text === 'shorts') return true;

  return false;
}
