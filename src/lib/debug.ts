/**
 * LearnYT Debug Logger
 *
 * All debug logging is gated behind the `focustube_debug` storage key.
 * In production, this is a no-op. Enable via DevTools console:
 *   chrome.storage.local.set({ focustube_debug: true })
 */

// false = disabled by default in production; will be updated after first storage read
let debugEnabled = false;

// Load the debug flag from storage once on module load
if (typeof chrome !== 'undefined' && chrome.storage) {
  try {
    // 'focustube_debug' is preserved for backward compatibility
    chrome.storage.local.get('focustube_debug', (data) => {
      debugEnabled = !!data.focustube_debug;
    });

    // Keep the flag in sync if the user toggles it at runtime
    chrome.storage.onChanged.addListener((changes) => {
      if (changes.focustube_debug) {
        debugEnabled = !!changes.focustube_debug.newValue;
      }
    });
  } catch {
    // Non-extension context (tests, etc.)
  }
}

export type DebugCategory =
  | 'METADATA'
  | 'SCORER'
  | 'FILTER'
  | 'FILTER_V2'
  | 'FEEDBACK'
  | 'OBSERVER'
  | 'SPA'
  | 'KEYWORD'
  | 'RESTORE'
  | 'WATCH_PLAYER'
  | 'ROUTE_BLOCKER'
  | 'CHANNEL_BLOCKER'
  // Structured log categories matching [LearnyT][CATEGORY] format
  | 'ROUTE'
  | 'DECISION'
  | 'META'
  | 'CLASSIFY';

export interface DebugEntry {
  category: DebugCategory;
  timestamp: number;
  data: unknown;
}

/**
 * Log a debug message if debug mode is enabled.
 */
export async function debugLog(
  category: DebugCategory,
  data: unknown
): Promise<void> {
  if (!debugEnabled) return;
  const entry: DebugEntry = { category, timestamp: Date.now(), data };
  // eslint-disable-next-line no-console
  console.log(`[FT:${category}]`, entry.data);
}

/**
 * Synchronous version — only logs if the debug flag is already loaded and true.
 * Safe to call inside tight loops (no async overhead).
 */
export function debugLogSync(category: DebugCategory, data: unknown): void {
  if (!debugEnabled) return;
  // eslint-disable-next-line no-console
  console.log(`[FT:${category}]`, data);
}
