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
  const shortDate = `${weekday}, ${monthName.slice(0, 3)} ${day}, ${year}`;
  return {
    formatted: `${weekday}, ${monthName} ${day}, ${year}`,
    shortDate,
    iso: raw,
  };
}

const ENGLISH_SAFE_FIXES = [
  [/\bteh\b/g, 'the'],
  [/\bTeh\b/g, 'The'],
  [/\brecieve\b/g, 'receive'],
  [/\bRecieve\b/g, 'Receive'],
  [/\brecieved\b/g, 'received'],
  [/\bRecieved\b/g, 'Received'],
  [/\bseperate\b/g, 'separate'],
  [/\bSeperate\b/g, 'Separate'],
  [/\boccured\b/g, 'occurred'],
  [/\buntill\b/g, 'until'],
  [/\bwich\b/g, 'which'],
];

/**
 * Automatically normalizes English display text (Unicode NFC, invisible characters,
 * stray spaces before punctuation, and unambiguous common typos).
 * Preserves proper names, technical identifiers, and line breaks.
 * @param {string} input
 * @returns {string}
 */
export function autoCorrectEnglishText(input) {
  if (!input) return '';
  let out = String(input)
    .normalize('NFC')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\u00A0|&nbsp;/gi, ' ')
    .replace(/&hellip;/gi, '…')
    .replace(/&mdash;/gi, ' — ')
    .replace(/&ndash;/gi, ' – ')
    .replace(/([A-Za-z0-9.,!?;:'"’”)])—([A-Za-z0-9(‘“"'])/g, '$1 — $2')
    .replace(/([A-Za-z0-9])…([A-Za-z0-9])/g, '$1… $2')
    .replace(/([^.])\.\.(?!\.)/g, '$1.')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/ +([,.;:!?])/g, '$1')
    .replace(/\([ \t]+/g, '(')
    .replace(/[ \t]+\)/g, ')')
    .replace(/«[ \t]+/g, '«')
    .replace(/[ \t]+»/g, '»');
  for (const [pattern, replacement] of ENGLISH_SAFE_FIXES) {
    out = out.replace(pattern, replacement);
  }
  return out.trim();
}
