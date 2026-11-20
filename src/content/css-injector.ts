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
