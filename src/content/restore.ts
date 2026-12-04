/**
 * Restore hidden elements when filter is deactivated.
 *
 * Note: WeakSet cannot be "cleared" programmatically, but since
 * SPA navigation replaces the DOM, old elements are garbage collected
 * and automatically removed from the WeakSet. New elements inserted
 * after navigation will not be in the set, so they will be re-processed.
 */

export function restoreAllHiddenElements(): void {
  const hiddenElements = document.querySelectorAll('[data-learnyt-hidden]');
  hiddenElements.forEach((el) => {
    el.removeAttribute('data-learnyt-hidden');
    (el as HTMLElement).style.removeProperty('display');
  });

  // Remove fallback messages and overlays
  document.getElementById('ft-homepage-fallback')?.remove();
  document.getElementById('ft-search-fallback')?.remove();
  document.getElementById('learnyt-player-blocker')?.remove();
}

import { resetProcessedElements } from './filters/utils';

export function clearAllProcessedFlags(): void {
  resetProcessedElements();
  const legacyProcessed = document.querySelectorAll('[data-ft-processed], [data-ft-processed-title]');
  legacyProcessed.forEach((el) => {
    el.removeAttribute('data-ft-processed');
    el.removeAttribute('data-ft-processed-title');
  });
}
