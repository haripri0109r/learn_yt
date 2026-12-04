import { SelectorConfig } from '../../config/selectors.config';
import { escapeHtml } from '../../lib/escape-html';
import { classify, buildContext } from '../../lib/classification';
import { isShortsNavEntry } from './utils';

/**
 * DOM JS sweep to hide the Shorts nav button in the sidebar guide.
 * CSS handles the common case but Shadow-DOM / dynamic render may require JS.
 * Safe to call repeatedly - skips already-hidden entries.
 */
export function hideShortsNavFromDOM(): void {
  const entries = document.querySelectorAll(
    'ytd-guide-entry-renderer, ytd-mini-guide-entry-renderer'
  );
  entries.forEach((entry) => {
    if (!isShortsNavEntry(entry)) return;
    const el = entry as HTMLElement;
    el.style.setProperty('display', 'none', 'important');
    el.setAttribute('data-learnyt-shorts-nav', 'hidden');
  });
}


/**
 * Checks if a given URL or pathname matches YouTube Shorts.
 */
export function isShortsUrl(url: string): boolean {
  return /(?:^|\/|\.)youtube\.com\/shorts\/|^\/shorts\//i.test(url);
}

/**
 * Applies Shorts filtering when the user is on the /shorts/* route.
 * Completely blocks all Shorts unconditionally.
 */
export function applyShortsFilter(
  topic: string,
  defaultTopic: string,
  keywords: string[] = [],
  strictMode = false,
): void {
  // Extract Shorts title and channel
  let title = '';
  let channel = '';

  const activeReel = document.querySelector('ytd-reel-video-renderer[is-active]');
  if (activeReel) {
    const titleEl = activeReel.querySelector('#overlay #title, h2.ytd-reel-player-header-renderer, #title');
    title = titleEl?.textContent?.trim() || '';
    const channelEl = activeReel.querySelector('#channel-name a, ytd-channel-name a, #channel-name');
    channel = channelEl?.textContent?.trim() || '';
  }

  if (!title && document.title) {
    const raw = document.title.replace(/\s*-\s*YouTube$/, '').trim();
    if (raw && raw !== 'YouTube') title = raw;
  }

  if (!title) {
    // Title hasn't hydrated yet — still block unconditionally (all Shorts are banned).
    // Use a placeholder; the overlay will update on next mutation if needed.
    title = 'YouTube Short';
  }

  // All Shorts content on the /shorts route is blocked unconditionally, including educational content.
  const lockShortsPlayback = () => {
    try {
      const videos = document.querySelectorAll('ytd-shorts video, ytd-reel-video-renderer video, video');
      videos.forEach((node) => {
        const v = node as HTMLVideoElement;
        v.muted = true;
        if (!v.paused) v.pause();
        if (!v.dataset.learnytShortsLocked) {
          v.dataset.learnytShortsLocked = 'true';
          v.addEventListener('play', () => {
            if (document.getElementById('learnyt-shorts-blocker')) {
              v.muted = true;
              v.pause();
            }
          });
        }
      });
    } catch {}
  };

  if (document.getElementById('learnyt-shorts-blocker')) {
    lockShortsPlayback();
    return;
  }

  lockShortsPlayback();

  // Mount overlay over entertainment short
  const blocker = document.createElement('div');
  blocker.id = 'learnyt-shorts-blocker';
  blocker.style.cssText = `
    position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
    background: linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 100%);
    display: flex; flex-direction: column;
    align-items: center; justify-content: center; z-index: 999999;
    color: white; font-family: Roboto, Arial, sans-serif;
    gap: 16px;
  `;

  const searchTopic = (topic || defaultTopic || '').trim();
  const searchUrl = searchTopic ? `/results?search_query=${encodeURIComponent(searchTopic)}` : '/';

  blocker.innerHTML = `
    <div style="font-size: 64px; margin-bottom: 8px;">🎓</div>
    <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; color: #ef4444; margin-bottom: 4px;">
      Entertainment Short Blocked
    </div>
    <h2 style="font-size: 24px; margin: 0; font-weight: 700; text-align: center;">
      ${title ? escapeHtml(title) : 'Shorts are blocked'}
    </h2>
    <p style="color: #aaa; font-size: 15px; text-align: center; max-width: 420px; margin: 0;">
      ${searchTopic ? `Stay focused on <strong style="color: #3ea6ff;">${escapeHtml(searchTopic)}</strong>.<br/>` : ''}
      Entertainment Shorts are blocked during your focus session.
    </p>
    <div style="display: flex; gap: 12px; margin-top: 8px;">
      ${searchTopic ? `
      <a href="${escapeHtml(searchUrl)}" style="
        background-color: #3ea6ff; color: #0f0f0f; padding: 12px 24px;
        border-radius: 20px; text-decoration: none; font-weight: bold; font-size: 15px;
        transition: opacity 0.2s;
      ">📚 Back to ${escapeHtml(searchTopic)}</a>` : ''}
      <a href="/" style="
        background: transparent; color: #3ea6ff; padding: 12px 24px;
        border-radius: 20px; text-decoration: none; font-weight: bold; font-size: 15px;
        border: 1px solid #3ea6ff;
      ">🏠 Home</a>
    </div>
  `;

  document.body.appendChild(blocker);
}

/**
 * Hides Shorts shelves embedded in home/search pages.
 * Call this from the homepage and search filters when filterShorts is enabled.
 */
export function hideShortsShelvesInPage(onHide: () => void): void {
  // Hide all reel shelves (Shorts rows)
  const shelves = document.querySelectorAll(
    `${SelectorConfig.shorts.shelf}:not([data-learnyt-hidden="true"]),
     ${SelectorConfig.shorts.item}:not([data-learnyt-hidden="true"])`
  );

  shelves.forEach((el) => {
    el.setAttribute('data-learnyt-hidden', 'true');
    (el as HTMLElement).style.setProperty('display', 'none', 'important');
    onHide();
  });
}

export function restoreShorts(): void {
  const blocker = document.getElementById('learnyt-shorts-blocker');
  if (blocker) blocker.remove();

  try {
    const videos = document.querySelectorAll('video[data-learnyt-shorts-locked="true"]');
    videos.forEach((node) => {
      const v = node as HTMLVideoElement;
      delete v.dataset.learnytShortsLocked;
      v.muted = false;
    });
  } catch {}

  const shortsEl = document.querySelector(SelectorConfig.shorts.player);
  if (shortsEl) {
    (shortsEl as HTMLElement).style.removeProperty('display');
  }
}
