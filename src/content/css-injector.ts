// Injected at document_start
const style = document.createElement('style');
style.id = 'learnyt-preload';
style.textContent = `
  /* Hide home page grid completely until observer starts */
  ytd-browse[page-subtype="home"] ytd-rich-grid-renderer #contents,
  ytd-rich-grid-renderer #contents {
    display: none !important;
  }
  
  /* Global Anti-Flicker: Hide any video/short that hasn't been processed by LearnYT yet */
  ytd-video-renderer:not([data-learnyt-hidden]),
  ytd-grid-video-renderer:not([data-learnyt-hidden]),
  ytd-rich-item-renderer:not([data-learnyt-hidden]),
  ytd-compact-video-renderer:not([data-learnyt-hidden]),
  ytd-reel-item-renderer:not([data-learnyt-hidden]),
  yt-lockup-view-model:not([data-learnyt-hidden]),
  ytd-channel-renderer:not([data-learnyt-hidden]) {
    opacity: 0 !important;
    pointer-events: none !important;
  }
`;
document.documentElement.appendChild(style);
