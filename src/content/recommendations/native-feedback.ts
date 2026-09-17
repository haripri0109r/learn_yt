/**
 * LearnYT Native Recommendation Feedback Controller
 *
 * Implements safe, optional interaction with YouTube's native recommendation
 * controls ("Not interested" / "Don't recommend channel").
 *
 * Design & Safety Principles:
 * 1. Default: OFF. LearnYT filters locally without manipulating recommendations.
 * 2. Idempotent: Every video is identified and tracked in a processed Set.
 *    No video is ever processed more than once.
 * 3. Safe Fallback: If 3-dots button or "Not interested" option is absent
 *    (e.g., in Search or when signed out), fails silently and cleanly.
 * 4. Never touches educational content (no auto-likes, shares, or subscriptions).
 * 5. Rate-limited: Throttles actions with minimum intervals to prevent rapid clicking.
 */

import { debugLogSync } from '../../lib/debug';

// Tracks elements or video IDs that have already received feedback or suggestion
const processedFeedback = new WeakSet<Element>();
const processedVideoIds = new Set<string>();

let lastFeedbackTime = 0;
const MIN_FEEDBACK_INTERVAL_MS = 1500; // Rate limiter cap

/**
 * Extracts a video ID from a video card element (e.g. from thumbnail or title href)
 */
export function extractVideoId(cardEl: HTMLElement): string | null {
  const link = cardEl.querySelector('a#thumbnail, a#video-title-link, a[href*="/watch?v="]') as HTMLAnchorElement | null;
  if (!link || !link.href) return null;
  try {
    const url = new URL(link.href, window.location.origin);
    return url.searchParams.get('v');
  } catch {
    return null;
  }
}

/**
 * Triggers YouTube's native 'Not interested' action on a video card.
 *
 * @param cardEl The DOM card element (e.g. ytd-rich-item-renderer)
 * @returns Promise<boolean> indicating whether the native feedback was successfully clicked
 */
export async function triggerNativeNotInterested(cardEl: HTMLElement): Promise<boolean> {
  if (!cardEl) return false;

  // Idempotency check
  if (processedFeedback.has(cardEl)) return false;
  const videoId = extractVideoId(cardEl);
  if (videoId && processedVideoIds.has(videoId)) return false;

  // Rate-limit check
  const now = Date.now();
  if (now - lastFeedbackTime < MIN_FEEDBACK_INTERVAL_MS) {
    debugLogSync('FEEDBACK', { action: 'throttled', reason: 'interval-too-short' });
    return false;
  }

  // Mark as processed immediately to prevent concurrent duplicate attempts
  processedFeedback.add(cardEl);
  if (videoId) processedVideoIds.add(videoId);

  // 1. Locate the 3-dots action button
  const actionButton = cardEl.querySelector<HTMLElement>(
    'button[aria-label="More actions"], button[aria-label="Action menu"], #menu yt-icon-button, ytd-menu-renderer button'
  );

  if (!actionButton) {
    debugLogSync('FEEDBACK', { action: 'failed', reason: 'action-button-not-found' });
    return false;
  }

  try {
    lastFeedbackTime = Date.now();

    // Click 3-dots action menu
    actionButton.click();

    // 2. Wait up to 300ms for popup container to render the dropdown items
    await new Promise(resolve => setTimeout(resolve, 200));

    // YouTube attaches dropdowns to ytd-popup-container or tp-yt-iron-dropdown
    const popup = document.querySelector('ytd-popup-container tp-yt-iron-dropdown:not([aria-hidden="true"])') ||
                  document.querySelector('ytd-popup-container');

    if (!popup) {
      debugLogSync('FEEDBACK', { action: 'failed', reason: 'popup-not-mounted' });
      return false;
    }

    // 3. Find menu item with text matching 'Not interested'
    const menuItems = popup.querySelectorAll<HTMLElement>(
      'ytd-menu-service-item-renderer, yt-list-item-view-model, tp-yt-paper-item'
    );

    let notInterestedItem: HTMLElement | null = null;
    for (const item of Array.from(menuItems)) {
      const text = item.textContent?.trim().toLowerCase() || '';
      if (text.includes('not interested') || text.includes('not recommend')) {
        notInterestedItem = item;
        break;
      }
    }

    if (!notInterestedItem) {
      debugLogSync('FEEDBACK', { action: 'not-available', reason: 'not-interested-item-absent' });
      // Close dropdown by pressing Escape or clicking outside
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      return false;
    }

    // Click 'Not interested'
    notInterestedItem.click();
    debugLogSync('FEEDBACK', { action: 'success', videoId: videoId ?? 'unknown' });
    return true;
  } catch (err) {
    debugLogSync('FEEDBACK', { action: 'error', error: String(err) });
    return false;
  }
}

/**
 * Injects a small, non-intrusive LearnYT suggestion badge on a blocked card
 * allowing the user to optionally trigger YouTube's native 'Not interested'.
 */
export function injectSuggestAction(cardEl: HTMLElement, onDone?: () => void): void {
  if (cardEl.querySelector('.learnyt-feedback-pill')) return;

  const pill = document.createElement('div');
  pill.className = 'learnyt-feedback-pill';
  pill.style.cssText = `
    margin: 8px 0;
    padding: 6px 12px;
    background: #181818;
    border: 1px solid #333333;
    border-radius: 8px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: Roboto, Arial, sans-serif;
    font-size: 12px;
    color: #aaaaaa;
    z-index: 10;
  `;

  pill.innerHTML = `
    <span>LearnYT: Blocked</span>
    <button type="button" style="
      background: #272727;
      color: #3ea6ff;
      border: 1px solid #3ea6ff44;
      border-radius: 12px;
      padding: 3px 8px;
      font-size: 11px;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.15s;
    ">Tell YouTube: Not interested</button>
  `;

  const btn = pill.querySelector('button');
  if (btn) {
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      e.preventDefault();
      btn.textContent = 'Sending...';
      btn.disabled = true;
      const ok = await triggerNativeNotInterested(cardEl);
      if (ok) {
        pill.innerHTML = '<span style="color: #4ade80;">✓ Marked Not interested</span>';
        setTimeout(() => pill.remove(), 2500);
      } else {
        pill.innerHTML = '<span style="color: #f87171;">Option not available</span>';
        setTimeout(() => pill.remove(), 2500);
      }
      if (onDone) onDone();
    });
  }

  // Prepend inside card or replace card view
  cardEl.prepend(pill);
}
