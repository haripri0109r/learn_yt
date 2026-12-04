/**
 * Search Results Filter
 *
 * Filters ytd-video-renderer and related card types in search results.
 * Automatically hides Shorts shelves (ytd-reel-shelf-renderer) and
 * other shelf types that contain non-educational content.
 */

import { SelectorConfig } from '../../config/selectors.config';
import { UserPrefs } from '../../types';
import { shouldHide } from '../../lib/should-hide';
import { escapeHtml } from '../../lib/escape-html';
import {
  extractMetadata,
  processedElements,
  markAsProcessed,
  hideElement,
  showElement,
  releaseSkeleton,
  isShortsShelf,
  isPlayerNode,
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
      }
    });
  }

  // --- Step 2: Filter individual video results ---
  const selectors = SelectorConfig.search.items.join(',');
  const elements = root.querySelectorAll(selectors);

  elements.forEach((el) => {
    if (isPlayerNode(el)) return;

    // Skip elements already hidden by a parent shelf
    if (el.closest('[data-learnyt-hidden="true"]')) {
      el.setAttribute('data-learnyt-hidden', 'true');
      markAsProcessed(el);
      return;
    }

    // Hide Shorts shelf elements entirely
    if (isShortsShelf(el)) {
      markAsProcessed(el);
      hideElement(el as HTMLElement, onHide);
      return;
    }

    const meta = extractMetadata(el);

    // Skip skeletons — they'll be reprocessed when content loads.
    // releaseSkeleton() prevents them from freezing invisible under anti-flicker CSS.
    if (meta.isSkeleton) { releaseSkeleton(el as HTMLElement); return; }

    // Non-video elements (channels, playlists, posts) — apply same filter
    if (!meta.title && !meta.channel && !meta.ariaLabel) {
      releaseSkeleton(el as HTMLElement);
      return;
    }

    const videoKey = `${meta.title}::${meta.href || meta.videoId || ''}`;

    // Stale caching check: if already processed and key (title + href) has not changed, skip
    if (processedElements.has(el) && el.getAttribute('data-learnyt-key') === videoKey) return;

    markAsProcessed(el, videoKey);

    const hide = shouldHide(meta.title, meta.channel, meta.ariaLabel, keywords, strictMode, meta.description);

    if (hide) {
      hideElement(el as HTMLElement, onHide);
    } else {
      showElement(el as HTMLElement, onShow);
    }
  });

  // --- Step 3: Clean up empty, fully-blocked, or entertainment shelves ---
  // If a shelf has all its child items hidden or its header is entertainment, hide the shelf container
  const regularShelves = root.querySelectorAll('ytd-shelf-renderer');
  regularShelves.forEach((shelf) => {
    if (shelf.getAttribute('data-learnyt-hidden') === 'true') return;

    // Check if the shelf header itself indicates entertainment (e.g. "Latest posts from Vj Siddhu Vlogs")
    const shelfTitleCandidates = Array.from(shelf.querySelectorAll('#title, h2, #title-container'));
    const shelfTitle = shelfTitleCandidates.map(el => el.textContent?.trim() || '').find(t => t.length > 0) || '';
    if (shelfTitle) {
      const shelfHide = shouldHide(shelfTitle, '', '', keywords, strictMode);
      if (shelfHide) {
        shelf.setAttribute('data-learnyt-hidden', 'true');
        (shelf as HTMLElement).style.setProperty('display', 'none', 'important');
        return;
      }
    }

    const shelfItems = shelf.querySelectorAll('ytd-video-renderer, ytd-grid-video-renderer, ytd-compact-video-renderer, yt-lockup-view-model, ytd-post-renderer');
    if (shelfItems.length > 0) {
      const visibleShelfItems = shelf.querySelectorAll('ytd-video-renderer[data-learnyt-hidden="false"], ytd-grid-video-renderer[data-learnyt-hidden="false"], ytd-compact-video-renderer[data-learnyt-hidden="false"], yt-lockup-view-model[data-learnyt-hidden="false"], ytd-post-renderer[data-learnyt-hidden="false"]');
      if (visibleShelfItems.length === 0) {
        const hiddenShelfItems = shelf.querySelectorAll('[data-learnyt-hidden="true"]');
        if (hiddenShelfItems.length > 0) {
          shelf.setAttribute('data-learnyt-hidden', 'true');
          (shelf as HTMLElement).style.setProperty('display', 'none', 'important');
        }
      }
    }
  });

  checkSearchFallback(root, topic);
}

function checkSearchFallback(root: Element, topic?: string): void {
  const visibleItems = root.querySelectorAll('[data-learnyt-hidden="false"]');
  const existingFallback = document.getElementById('ft-search-fallback');

  if (visibleItems.length === 0 && root.querySelectorAll('[data-learnyt-hidden]').length > 0) {
    if (!existingFallback) {
      const fallback = document.createElement('div');
      fallback.id = 'ft-search-fallback';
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
      const activeTopic = topic?.trim() || '';
      fallback.innerHTML = `
        <div style="font-size: 32px; margin-bottom: 12px;">🔒</div>
        <h3 style="color: #fff; margin-bottom: 8px;">${activeTopic ? 'No educational videos found for your learning topic' : 'No educational videos found in this search'}</h3>
        <p style="margin-bottom: 24px;">All entertainment results hidden to keep you on track.</p>
        <div style="display: flex; gap: 12px; flex-wrap: wrap; justify-content: center;">
          <button id="ft-search-continue" style="background: #3ea6ff; color: #0f0f0f; border: none; padding: 10px 20px; border-radius: 18px; font-weight: bold; cursor: pointer;">
            ${activeTopic ? `Search &ldquo;${escapeHtml(activeTopic)}&rdquo;` : 'Search Topics'}
          </button>
          <button id="ft-search-change" style="background: transparent; color: #3ea6ff; border: 1px solid #3ea6ff; padding: 10px 20px; border-radius: 18px; font-weight: bold; cursor: pointer;">
            Change Topic
          </button>
        </div>
      `;
      root.insertBefore(fallback, root.firstChild);

      fallback.querySelector('#ft-search-continue')?.addEventListener('click', () => {
        if (topic && topic.trim()) {
          window.location.href = `/results?search_query=${encodeURIComponent(topic.trim())}`;
          return;
        }
        chrome.storage.local.get(null, (allData) => {
          let foundTopic = '';
          for (const key of Object.keys(allData)) {
            if (key.startsWith('session_')) {
              const session = allData[key] as { status?: string; topic?: string } | undefined;
              if (session?.status === 'active' && session?.topic) {
                foundTopic = session.topic;
                break;
              }
            }
          }
          if (!foundTopic) {
            const prefs = allData.focustube_prefs as UserPrefs | undefined;
            foundTopic = prefs?.defaultTopic || '';
          }
          if (foundTopic) {
            window.location.href = `/results?search_query=${encodeURIComponent(foundTopic)}`;
          } else {
            chrome.runtime.sendMessage({ type: 'OPEN_OPTIONS' });
          }
        });
      });

      fallback.querySelector('#ft-search-change')?.addEventListener('click', () => {
        chrome.runtime.sendMessage({ type: 'OPEN_OPTIONS' });
      });
    }
  } else if (existingFallback) {
    existingFallback.remove();
  }
}
