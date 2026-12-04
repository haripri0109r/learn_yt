// Injected at document_start
const style = document.createElement('style');
style.id = 'learnyt-preload';
style.textContent = `
  /* Hidden element enforcement: guarantee elements marked hidden are never displayed */
  [data-learnyt-hidden="true"] {
    display: none !important;
  }

  /* Global Anti-Flicker: Hide any video/short that hasn't been processed by LearnYT yet */
  ytd-video-renderer:not([data-learnyt-hidden]),
  ytd-grid-video-renderer:not([data-learnyt-hidden]),
  ytd-rich-item-renderer:not([data-learnyt-hidden]),
  ytd-compact-video-renderer:not([data-learnyt-hidden]),
  ytd-reel-item-renderer:not([data-learnyt-hidden]),
  yt-lockup-view-model:not([data-learnyt-hidden]),
  ytd-channel-renderer:not([data-learnyt-hidden]),
  ytd-post-renderer:not([data-learnyt-hidden]) {
    opacity: 0 !important;
    pointer-events: none !important;
  }

  /* =========================================================================
     100% TOTAL SHORTS BAN: Blanket CSS suppression across all YouTube surfaces
     ========================================================================= */

  /* Left sidebar & mini-guide Shorts navigation buttons —
     YouTube sometimes omits href="/shorts" and only sets title="Shorts" on the anchor.
     Match ALL possible attribute combinations to guarantee elimination. */
  ytd-guide-entry-renderer:has(a[href^="/shorts"]),
  ytd-guide-entry-renderer:has(a[href*="/shorts"]),
  ytd-guide-entry-renderer:has(a[title="Shorts"]),
  ytd-guide-entry-renderer:has(yt-formatted-string[title="Shorts"]),
  ytd-guide-entry-renderer:has(yt-icon[icon*="short"]),
  ytd-mini-guide-entry-renderer:has(a[href^="/shorts"]),
  ytd-mini-guide-entry-renderer:has(a[href*="/shorts"]),
  ytd-mini-guide-entry-renderer:has(a[title="Shorts"]),
  ytd-mini-guide-entry-renderer:has(yt-formatted-string[title="Shorts"]),
  ytd-mini-guide-entry-renderer:has(yt-icon[icon*="short"]),
  ytd-mini-guide-entry-renderer[aria-label="Shorts"],
  a#endpoint[title="Shorts"],
  a#endpoint[href^="/shorts"],
  a#endpoint[href*="/shorts"],

  /* Shorts shelves and carousels on Homepage, Search, Subscriptions, Watch & Channels */
  ytd-reel-shelf-renderer,
  ytd-rich-shelf-renderer[is-shorts],
  grid-shelf-view-model[is-shorts],
  ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts]),
  ytd-rich-section-renderer:has(a[href*="/shorts/"]),
  ytd-rich-section-renderer:has(yt-icon[icon*="short"]),
  ytd-shelf-renderer:has(a[href*="/shorts/"]),
  ytd-reel-item-renderer,
  ytm-shorts-lockup-view-model,
  ytm-shorts-lockup-view-model-v2,

  /* Channel Shorts Tab */
  yt-tab-shape[tab-title="Shorts"],
  tp-yt-paper-tab:has([title="Shorts"]),

  /* Individual video cards linking to /shorts/ */
  ytd-rich-item-renderer:has(a[href*="/shorts/"]),
  ytd-video-renderer:has(a[href*="/shorts/"]),
  ytd-compact-video-renderer:has(a[href*="/shorts/"]),
  yt-lockup-view-model:has(a[href*="/shorts/"]),
  ytd-grid-video-renderer:has(a[href*="/shorts/"]) {
    display: none !important;
  }

  /* Watch Page Endscreen Video Overlays & Video Wall stills (distraction suppression) */
  .ytp-ce-element,
  .ytp-videowall-still {
    display: none !important;
  }

  /* Playlist panel items represent the playback queue — ensure always visible & interactive */
  #playlist yt-lockup-view-model,
  #playlist ytd-compact-video-renderer,
  #playlist ytd-playlist-panel-video-renderer,
  ytd-playlist-panel-renderer yt-lockup-view-model,
  ytd-playlist-panel-renderer ytd-compact-video-renderer,
  ytd-playlist-panel-renderer ytd-playlist-panel-video-renderer {
    opacity: 1 !important;
    pointer-events: auto !important;
  }
`;
document.documentElement.appendChild(style);

// Safety auto-release fallback: prevent cards from becoming permanently invisible
setTimeout(() => {
  try {
    const unhandled = document.querySelectorAll(
      'ytd-video-renderer:not([data-learnyt-hidden]), ytd-grid-video-renderer:not([data-learnyt-hidden]), ytd-rich-item-renderer:not([data-learnyt-hidden]), ytd-compact-video-renderer:not([data-learnyt-hidden]), yt-lockup-view-model:not([data-learnyt-hidden])'
    );
    unhandled.forEach((el) => {
      if (!el.hasAttribute('data-learnyt-hidden')) {
        el.setAttribute('data-learnyt-hidden', 'false');
      }
    });
  } catch {}
}, 2500);
