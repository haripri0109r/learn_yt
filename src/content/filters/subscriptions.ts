/**
 * Subscriptions Guide & Channel Drawer Filter
 *
 * Filters:
 * 1. Left navigation guide drawer Subscriptions section:
 *    Hides entertainment channels while keeping educational channels visible.
 * 2. /feed/channels (Channels list page):
 *    Filters channel cards.
 */

import { UserPrefs } from '../../types';
import { shouldHideChannel } from '../../lib/should-hide';
import { processedElements, markAsProcessed } from './utils';

export function applySubscriptionsGuideFilter(
  keywords: string[],
  prefs?: UserPrefs,
): void {
  // 1. Left drawer Subscriptions entries (ytd-guide-entry-renderer)
  const guideEntries = document.querySelectorAll(
    'ytd-guide-renderer ytd-guide-section-renderer ytd-guide-entry-renderer, ytd-mini-guide-renderer ytd-mini-guide-entry-renderer'
  );

  guideEntries.forEach((entry) => {
    // Only inspect channel links (starting with /@ or /channel/)
    const link = entry.querySelector('a#endpoint') as HTMLAnchorElement | null;
    const href = link?.getAttribute('href') || '';
    if (!href.startsWith('/@') && !href.startsWith('/channel/')) return;

    const titleEl = entry.querySelector('yt-formatted-string, #endpoint, .title');
    const channelName = titleEl?.textContent?.trim() || '';
    if (!channelName) return;

    const key = `guide:${channelName}:${href}`;
    if (processedElements.has(entry) && entry.getAttribute('data-learnyt-key') === key) return;
    markAsProcessed(entry, key);

    const hide = shouldHideChannel(channelName, keywords);
    if (hide) {
      (entry as HTMLElement).style.setProperty('display', 'none', 'important');
      entry.setAttribute('data-learnyt-hidden', 'true');
    } else {
      (entry as HTMLElement).style.removeProperty('display');
      entry.setAttribute('data-learnyt-hidden', 'false');
    }
  });

  // 2. /feed/channels page items (channel cards)
  const channelRenderers = document.querySelectorAll(
    'ytd-browse[page-subtype="channels"] ytd-channel-renderer, ytd-browse[page-subtype="channels"] yt-lockup-view-model, ytd-section-list-renderer ytd-channel-renderer'
  );

  channelRenderers.forEach((card) => {
    const titleEl = card.querySelector('#channel-title, #text, .ytd-channel-name');
    const channelName = titleEl?.textContent?.trim() || '';
    if (!channelName) return;

    const key = `chan-card:${channelName}`;
    if (processedElements.has(card) && card.getAttribute('data-learnyt-key') === key) return;
    markAsProcessed(card, key);

    const hide = shouldHideChannel(channelName, keywords);
    if (hide) {
      (card as HTMLElement).style.setProperty('display', 'none', 'important');
      card.setAttribute('data-learnyt-hidden', 'true');
    } else {
      (card as HTMLElement).style.removeProperty('display');
      card.setAttribute('data-learnyt-hidden', 'false');
    }
  });
}
