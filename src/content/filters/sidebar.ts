/**
 * Sidebar / Watch Page Recommendations Filter
 *
 * Filters ytd-compact-video-renderer and related card types in the
 * #secondary panel on the /watch route.
 *
 * CRITICAL RULE: Ignores anything belonging to the video player subtree.
 * Uses videoId-based classification caching to prevent redundant NLP work.
 */

import { SelectorConfig } from '../../config/selectors.config';
import { UserPrefs } from '../../types';
import { shouldHide } from '../../lib/should-hide';
import { triggerNativeNotInterested } from '../recommendations/native-feedback';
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
  isShortsShelf,
  isPlayerElement,
} from './utils';

export function applySidebarFilter(
  keywords: string[],
  onHide: () => void,
  onShow: () => void,
  prefs?: UserPrefs,
  topic?: string,
): void {
  // Correct root for watch page recommendations (#secondary)
  const roots = document.querySelectorAll(SelectorConfig.watch.root);
  if (!roots || roots.length === 0) return;

  const strictMode = prefs?.strictMode ?? false;
  const filterShorts = prefs?.filterShorts ?? true;

  const selectors = SelectorConfig.watch.items.join(',');
  roots.forEach((root) => {
    const elements = root.querySelectorAll(selectors);

    elements.forEach((el) => {
    // Safety: ignore any element in the active player subtree
    if (isPlayerElement(el)) return;
    if (processedElements.has(el)) return;

    // Hide Shorts shelves in the sidebar
    if (filterShorts && isShortsShelf(el)) {
      markAsProcessed(el);
      hideElement(el as HTMLElement, onHide);
      return;
    }

    const meta = extractMetadata(el);
    if (meta.isSkeleton) {
      releaseSkeleton(el as HTMLElement);
      return;
    }

    if (!meta.title && !meta.channel && !meta.ariaLabel) return;

    markAsProcessed(el);

    // Classification with caching
    const videoId = extractVideoId(el);
    const cacheKey = videoId ? getClassificationCacheKey(videoId, topic || '', strictMode) : '';
    let hide: boolean;

    if (cacheKey && videoClassificationCache.has(cacheKey)) {
      hide = videoClassificationCache.get(cacheKey)!;
    } else {
      hide = shouldHide(meta.title, meta.channel, meta.ariaLabel, keywords, strictMode);
      if (cacheKey) {
        videoClassificationCache.set(cacheKey, hide);
      }
    }

    if (hide) {
      if (prefs?.recommendationFeedback === 'auto') {
        hideElement(el as HTMLElement, onHide);
        triggerNativeNotInterested(el as HTMLElement).catch(() => {});
      } else {
        hideElement(el as HTMLElement, onHide);
      }
    } else {
      showElement(el as HTMLElement, onShow);
    }
    });
  });
}
