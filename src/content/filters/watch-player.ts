/**
 * Watch Page Isolation & Recommendations Only Filter
 *
 * CRITICAL RULE - STRICT PLAYER ISOLATION:
 * The main YouTube video player must remain completely untouched:
 * - ZERO player manipulation (video.play, video.pause, currentTime, playbackRate, src, load)
 * - ZERO <video> event listeners (no forced pause)
 * - ZERO player blocker overlays (#learnyt-player-blocker is NOT injected)
 * - ZERO blur or CSS filters applied to the player subtree
 *
 * On Watch pages, only the sidebar recommendations (#secondary) are filtered via applySidebarFilter.
 */

import { UserPrefs } from '../../types';

export function removePlayerBlocker(): void {
  const blocker = document.getElementById('learnyt-player-blocker');
  if (blocker) {
    blocker.remove();
  }

  const comments = document.querySelector('#comments');
  if (comments) {
    (comments as HTMLElement).style.removeProperty('display');
  }

  const playerContainers = document.querySelectorAll(
    '#player-container-inner, #ytd-player, #movie_player, .html5-video-player, ytd-player'
  );
  playerContainers.forEach((container) => {
    (container as HTMLElement).style.removeProperty('filter');
    (container as HTMLElement).style.removeProperty('pointer-events');
  });
}

export function applyWatchPlayerFilter(
  _keywords: string[],
  _topic: string,
  _prefs?: UserPrefs
): void {
  // STRICT PLAYER ISOLATION:
  // Video player remains 100% native.
  // Sidebar recommendations are filtered by applySidebarFilter.
  removePlayerBlocker();
}

export function setupWatchPlayerObserver(
  keywords: string[],
  topic: string,
  prefs?: UserPrefs
): void {
  applyWatchPlayerFilter(keywords, topic, prefs);
}

export function abortPendingEvaluation(): void {
  // No-op: Player is never evaluated or manipulated
}

export function disconnectPlayerObserver(): void {
  removePlayerBlocker();
}
