/**
 * Playlist Page Filter
 *
 * Filters video cards on the /playlist route (both modern yt-lockup-view-model
 * and legacy ytd-playlist-video-renderer).
 *
 * Ensures playlist cards are classified and released from anti-flicker CSS,
 * making them visible and clickable.
 */

import { SelectorConfig } from '../../config/selectors.config';
import { UserPrefs } from '../../types';
import { shouldHide } from '../../lib/should-hide';
import {
  extractMetadata,
  processedElements,
  markAsProcessed,
  hideElement,
  showElement,
  releaseSkeleton,
  isPlayerNode,
} from './utils';

export function applyPlaylistFilter(
  keywords: string[],
  onHide: () => void,
  onShow: () => void,
  prefs?: UserPrefs,
): void {
  const root = document.querySelector(SelectorConfig.playlist.root);
  if (!root) return;

  const shouldFilter = prefs?.filterSearch ?? true;
  const strictMode = prefs?.strictMode ?? false;
  const selectors = SelectorConfig.playlist.items.join(',');
  const elements = root.querySelectorAll(selectors);

  elements.forEach((el) => {
    if (isPlayerNode(el)) return;
    if (processedElements.has(el)) return;

    // Skip elements already hidden by a parent
    if (el.closest('[data-learnyt-hidden="true"]')) {
      markAsProcessed(el);
      return;
    }

    const meta = extractMetadata(el);

    // Skip skeletons — release from anti-flicker so they render loading state
    if (meta.isSkeleton) {
      releaseSkeleton(el as HTMLElement);
      return;
    }

    if (!meta.title && !meta.channel && !meta.ariaLabel) {
      releaseSkeleton(el as HTMLElement);
      return;
    }

    markAsProcessed(el);

    if (!shouldFilter) {
      showElement(el as HTMLElement, onShow);
      return;
    }

    const hide = shouldHide(meta.title, meta.channel, meta.ariaLabel, keywords, strictMode, meta.description);

    if (hide) {
      hideElement(el as HTMLElement, onHide);
    } else {
      showElement(el as HTMLElement, onShow);
    }
  });
}
