import { SessionRecord } from '../types';

/**
 * Escapes a single CSV field per RFC-4180.
 * Wraps fields containing commas, quotes, CR, or LF in double quotes and doubles internal quotes.
 */
export function escapeCsvField(value: string | number): string {
  const str = String(value ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Formats session history records as an RFC-4180 CSV string.
 */
export function formatHistoryCsv(history: SessionRecord[]): string {
  const headers = ['Date', 'Topic', 'Duration (Seconds)', 'Distractions Hidden', 'Educational Shown'];
  const rows = history.map((h) => [
    escapeCsvField(h.date),
    escapeCsvField(h.topic),
    escapeCsvField(h.durationSeconds),
    escapeCsvField(h.hiddenCount),
    escapeCsvField(h.shownCount ?? 0),
  ].join(','));
  return [headers.join(','), ...rows].join('\r\n');
}

/**
 * Triggers a browser download of the session history CSV.
 */
export function downloadHistoryCsv(history: SessionRecord[], filename = 'learnyt-history.csv'): void {
  if (!history.length) return;
  const csvContent = formatHistoryCsv(history);
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
