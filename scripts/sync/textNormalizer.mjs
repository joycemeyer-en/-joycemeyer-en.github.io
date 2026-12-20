/**
 * English text normalization, search token preparation, and date formatting.
 */

const ENGLISH_WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const ENGLISH_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function normalizeEnglish(input) {
  if (!input) return '';
  return String(input)
    .normalize('NFC')
    .toLowerCase()
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/[’']/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildSearchableEnglish(input) {
  const norm = normalizeEnglish(input);
  if (!norm) return '';
  const noPunct = norm.replace(/['’.,!?;:()"]/g, ' ').replace(/\s+/g, ' ').trim();
  return Array.from(new Set([norm, noPunct])).join(' ');
}

export function formatEnglishDate(isoDate) {
  const raw = String(isoDate || '').slice(0, 10);
  const match = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) {
    return { formatted: raw || 'Unknown Date', shortDate: raw, iso: raw };
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const dt = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  const weekday = ENGLISH_WEEKDAYS[dt.getUTCDay()];
  const monthName = ENGLISH_MONTHS[month - 1] || String(month);
  const shortDate = `${monthName.slice(0, 3)} ${day}, ${year}`;
  return {
    formatted: `${weekday}, ${monthName} ${day}, ${year}`,
    shortDate,
    iso: raw,
  };
}
