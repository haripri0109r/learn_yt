import { escapeHtml } from '../../lib/escape-html';
/**
 * Search Results Filter
 *
 * Filters ytd-video-renderer and related card types in search results.
 * Automatically hides Shorts shelves (ytd-reel-shelf-renderer) and
 * other shelf types that contain non-educational content.
 */

import { SelectorConfig } from '../../config/selectors.config';
import { UserPrefs, SessionState } from '../../types';
import { shouldHide } from '../../lib/should-hide';
import {
  extractMetadata,
  processedElements,
  markAsProcessed,
  hideElement,
  showElement,
  releaseSkeleton,
  isShortsShelf,
  isPlayerElement,
  extractVideoId,
  videoClassificationCache,
  getClassificationCacheKey,
  isShortsItem,
} from './utils';

export function applySearchFilter(
  keywords: string[],
  onHide: () => void,
  onShow: () => void,
  filterShorts: boolean,
  prefs?: UserPrefs,
  topic?: string,
): void {
  const root = document.querySelector(SelectorConfig.search.root);
  if (!root) return;

  const strictMode = prefs?.strictMode ?? false;

  // --- Step 1: Hide Shorts shelves (whole rows) ---
  if (filterShorts && SelectorConfig.search.shelves) {
    const shelfSelectors = SelectorConfig.search.shelves.join(',');
    const shelves = root.querySelectorAll(shelfSelectors);
    shelves.forEach((el) => {
      if (processedElements.has(el)) return;
      if (isShortsShelf(el)) {
        markAsProcessed(el);
        hideElement(el as HTMLElement, onHide);
        el.querySelectorAll('ytm-shorts-lockup-view-model, ytm-shorts-lockup-view-model-v2, yt-shelf-header-layout').forEach((child) => {
          markAsProcessed(child);
          hideElement(child as HTMLElement, () => {});
        });
      }
    });
  }

  // --- Step 2: Filter individual video results ---
  const selectors = SelectorConfig.search.items.join(',');
  const elements = root.querySelectorAll(selectors);

  elements.forEach((el) => {
    if (processedElements.has(el)) return;

    // Skip elements already hidden by a parent shelf
    if (el.closest('[data-learnyt-hidden="true"]')) {
      markAsProcessed(el);
      return;
    }

    // Hide Shorts shelf or item
    if (isShortsShelf(el) || isShortsItem(el)) {
      markAsProcessed(el);
      hideElement(el as HTMLElement, onHide);
      return;
    }

    // Hide shelf-type elements (non-video sections) entirely
    const tag = el.tagName.toLowerCase();
    if (
      tag === 'ytd-shelf-renderer' ||
      tag === 'ytd-reel-shelf-renderer' ||
      tag === 'grid-shelf-view-model'
    ) {
      markAsProcessed(el);
      hideElement(el as HTMLElement, onHide);
      return;
    }

    const meta = extractMetadata(el);

    // Skip skeletons — they'll be reprocessed when content loads.
    // releaseSkeleton() prevents them from freezing invisible under anti-flicker CSS.
    if (meta.isSkeleton) { releaseSkeleton(el as HTMLElement); return; }

    // Non-video elements (channels, playlists) — apply same filter
    if (!meta.title && !meta.channel && !meta.ariaLabel) return;

    markAsProcessed(el);

    const videoId = extractVideoId(el);
    const cacheKey = videoId ? getClassificationCacheKey(videoId, topic || '', strictMode) : '';
    let hide: boolean;
    if (cacheKey && videoClassificationCache.has(cacheKey)) {
      hide = videoClassificationCache.get(cacheKey)!;
    } else {
      hide = shouldHide(meta.title, meta.channel, meta.ariaLabel, keywords, strictMode);
      if (cacheKey) videoClassificationCache.set(cacheKey, hide);
    }

    if (hide) {
      hideElement(el as HTMLElement, onHide);
    } else {
      showElement(el as HTMLElement, onShow);
    }
  });

  checkSearchFallback(root, topic);
}

function checkSearchFallback(root: Element, topic?: string): void {
  const visibleItems = Array.from(root.querySelectorAll('[data-learnyt-hidden="false"]'))
    .filter(el => el.id !== 'ft-search-fallback');
  const existingFallback = document.getElementById('ft-search-fallback');

  const processedCount = Array.from(root.querySelectorAll('[data-learnyt-hidden]'))
    .filter(el => el.id !== 'ft-search-fallback').length;

  if (visibleItems.length === 0 && processedCount > 0) {
    const searchTopic = topic?.trim() || '';

    if (existingFallback) {
      if (existingFallback.dataset.topic !== searchTopic) {
        existingFallback.remove();
      } else {
        return;
      }
    }

    const fallback = document.createElement('div');
    fallback.id = 'ft-search-fallback';
    fallback.dataset.topic = searchTopic;
    fallback.style.cssText = `
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 40px 20px;
      color: #aaa;
      text-align: center;
      border-radius: 8px;
      margin: 10px 0;
      min-height: 50vh;
      font-family: Roboto, Arial, sans-serif;
    `;

    const buttonLabel = searchTopic ? `Search "${escapeHtml(searchTopic)}"` : 'Search My Topic';

    fallback.innerHTML = `
      <div style="font-size: 32px; margin-bottom: 12px;">??</div>
      <h3 style="color: #fff; margin-bottom: 8px;">No educational videos found for your learning topic</h3>
      <p style="margin-bottom: 24px;">All entertainment results hidden to keep you on track.</p>
      <div style="display: flex; gap: 12px; flex-wrap: wrap; justify-content: center;">
        <button id="ft-search-continue" style="background: #3ea6ff; color: #0f0f0f; border: none; padding: 10px 20px; border-radius: 18px; font-weight: bold; cursor: pointer;">
          ${buttonLabel}
        </button>
        <button id="ft-search-change" style="background: transparent; color: #3ea6ff; border: 1px solid #3ea6ff; padding: 10px 20px; border-radius: 18px; font-weight: bold; cursor: pointer;">
          Change Topic
        </button>
      </div>
    `;
    root.insertBefore(fallback, root.firstChild);

    fallback.querySelector('#ft-search-continue')?.addEventListener('click', () => {
      if (searchTopic) {
        window.location.href = `/results?search_query=${encodeURIComponent(searchTopic)}`;
        return;
      }
      chrome.storage.local.get(['active_session', 'focustube_prefs'], (data) => {
        const activeSess = data.active_session as SessionState | undefined;
        const activeTopic = (activeSess?.status === 'active' && activeSess.topic?.trim()) || '';
        const prefs = data.focustube_prefs as UserPrefs | undefined;
        const defaultTopic = prefs?.defaultTopic?.trim() || '';
        const target = activeTopic || defaultTopic;
        if (target) {
          window.location.href = `/results?search_query=${encodeURIComponent(target)}`;
        } else {
          chrome.runtime.sendMessage({ type: 'OPEN_OPTIONS' });
        }
      });
    });

    fallback.querySelector('#ft-search-change')?.addEventListener('click', () => {
      chrome.runtime.sendMessage({ type: 'OPEN_OPTIONS' });
    });
  } else if (existingFallback) {
    existingFallback.remove();
  }
}