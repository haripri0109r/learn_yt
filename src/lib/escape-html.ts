/**
 * LearnYT — XSS-safe HTML escape utility
 *
 * Use this whenever user-controlled data (topic, channel name, keywords, etc.)
 * from chrome.storage, user input, or external DOM text must be inserted into
 * an innerHTML template string.
 *
 * Preferred approach: always use createElement / textContent instead of
 * innerHTML. When innerHTML is unavoidable for static structure, wrap every
 * dynamic value with escapeHtml().
 *
 * @example
 *   element.innerHTML = `<p>Learning: <strong>${escapeHtml(topic)}</strong></p>`;
 */
export function escapeHtml(str: string): string {
  return String(str).replace(/[&<>"']/g, (c) =>
    ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[c]!),
  );
}
