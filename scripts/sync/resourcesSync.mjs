import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '../..');
const CACHE_PATH = path.join(ROOT_DIR, 'data', 'en_resources.json');

const CURATED_BOOKS = [
  {
    title: 'Battlefield of the Mind',
    url: 'https://joycemeyer.org/shop/Books/012768',
    subtitle: 'Winning the battle in your mind through practical biblical truth and renewed thinking.',
  },
  {
    title: 'Healing the Soul of a Woman',
    url: 'https://joycemeyer.org/Shop',
    subtitle: 'How to overcome your emotional wounds and experience deep inner healing in Christ.',
  },
  {
    title: 'Quiet Times with God Devotional',
    url: 'https://joycemeyer.org/dailydevo',
    subtitle: '365 daily devotions to deepen your fellowship with God every day.',
  },
  {
    title: 'Mornings with God',
    url: 'https://joycemeyer.org/dailydevo',
    subtitle: 'Daily encouragement and scripture-based reflections to start each morning in peace.',
  },
  {
    title: 'Trusting God Day by Day',
    url: 'https://joycemeyer.org/store',
    subtitle: '365 daily devotions on learning to trust God through every season of life.',
  },
  {
    title: 'Do It Afraid: Embracing Courage in the Face of Fear',
    url: 'https://joycemeyer.org/store',
    subtitle: 'Practical biblical steps to recognize, confront, and overcome fear with faith.',
  },
  {
    title: 'Power Thoughts: 12 Strategies to Win the Battle of the Mind',
    url: 'https://joycemeyer.org/store',
    subtitle: 'Twelve life-changing habits for aligning your thoughts with God’s Word.',
  },
  {
    title: 'Managing Your Emotions',
    url: 'https://joycemeyer.org/store',
    subtitle: 'Biblical wisdom for living with emotional stability instead of being ruled by feelings.',
  },
  {
    title: 'Starting Your Day Right',
    url: 'https://joycemeyer.org/store',
    subtitle: 'Devotions for each morning of the year to build a joyful, faith-filled mindset.',
  },
  {
    title: 'Ending Your Day Right',
    url: 'https://joycemeyer.org/store',
    subtitle: 'Evening devotions to release worry, practice gratitude, and rest in God’s peace.',
  },
  {
    title: 'The Everyday Life Bible',
    url: 'https://joycemeyer.org/store',
    subtitle: 'The Amplified Bible with practical commentary, book introductions, and daily life notes by Joyce Meyer.',
  },
  {
    title: 'In Search of Wisdom',
    url: 'https://joycemeyer.org/store',
    subtitle: 'Life-changing truths in the Book of Proverbs for everyday decisions and relationships.',
  },
];

function isSkuLike(text) {
  return /^[A-Z]?\d{4,}$/i.test(String(text || '').trim());
}

async function fetchPageTitle(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      redirect: 'follow',
      headers: { 'User-Agent': 'Mozilla/5.0', 'Accept-Language': 'en-US,en;q=0.9' },
    });
    if (!res.ok || res.url.includes('/404')) return null;
    const html = await res.text();
    if (/wandered off the path|<title>\s*404\b/i.test(html)) return null;
    const og = html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i)?.[1];
    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g, '');
    const titleTag = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1];
    const raw = (og || h1 || titleTag || '')
      .replace(/\s*\|\s*Joyce Meyer Ministries.*$/i, '')
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s+/g, ' ')
      .trim();
    if (!raw || isSkuLike(raw) || /^(404|not found|page not found)$/i.test(raw)) return null;
    return raw;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export function loadCachedResources(cachePath = CACHE_PATH) {
  if (fs.existsSync(cachePath)) {
    try {
      return JSON.parse(fs.readFileSync(cachePath, 'utf8'));
    } catch {
      // Fall through
    }
  }
  return {
    syncedAt: null,
    studyLibrary: [
      {
        title: 'Joyce Meyer Ministries Study Library',
        url: 'https://joycemeyer.org/study',
        subtitle: 'Official biblical teachings, topical studies, and practical Christian resources on joycemeyer.org',
      },
      {
        title: 'Daily Devotional Archive',
        url: 'https://joycemeyer.org/dailydevo',
        subtitle: 'Daily scripture-based encouragement from Joyce Meyer Ministries',
      },
    ],
    podcasts: [
      {
        title: 'Enjoying Everyday Life Audio & Podcasts',
        url: 'https://joycemeyer.org/Shows/podcast',
        subtitle: 'Official audio teachings and daily encouragement podcasts on joycemeyer.org',
      },
    ],
    ebooks: CURATED_BOOKS,
    audiobooks: [],
    digitalResources: [],
    teachings: [],
    shopBibles: [],
    featuredResources: [],
    catalog: [],
    gifts: [],
    sale: [],
    tvSchedule: {
      url: 'https://joycemeyer.org/watch',
      intro: 'Watch Enjoying Everyday Life with Joyce Meyer on official broadcast & streaming channels:',
      channels: [
        {
          name: 'Enjoying Everyday Life (joycemeyer.org/watch)',
          schedule: 'New daily episodes Monday–Friday',
          details: 'Stream full episodes and teaching series directly on joycemeyer.org',
        },
        {
          name: 'YouTube — Joyce Meyer Ministries',
          schedule: 'Daily devotionals, full sermons & Shorts',
          details: 'Official English channel at @joycemeyer',
        },
      ],
    },
  };
}

const SHOP_QUERY_BASE =
  'https://joycemeyer.org/Shop?l=en-GB&s=%7B57EB6FE7-17E9-4BB7-AFB6-AA448E1411CE%7D&e=0&p=250&o=title,Relevance&RootParentCategories=';

async function fetchShopCategory(categoryName, subtitle) {
  const url = `${SHOP_QUERY_BASE}${encodeURIComponent(categoryName)}`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0' },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) return [];
  const html = await res.text();
  const seen = new Set();
  const items = [];
  for (const m of html.matchAll(/href="(\/shop\/[^"]+)"[^>]*data-title="([^"]+)"/gi)) {
    const itemUrl = `https://joycemeyer.org${m[1]}`;
    const title = m[2]
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s+/g, ' ')
      .trim();
    if (!title || seen.has(itemUrl)) continue;
    seen.add(itemUrl);
    items.push({ title, url: itemUrl, subtitle });
  }
  return items;
}

async function fetchStudyLibrary() {
  const res = await fetch('https://joycemeyer.org/study', {
    headers: { 'User-Agent': 'Mozilla/5.0' },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) return [];
  const html = await res.text();
  const seen = new Set();
  const items = [];
  const decodeHtml = (str) =>
    str
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  for (const m of html.matchAll(/<a[^>]+href="(\/Study\?id=[^"]+)"[^>]*data-title="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)) {
    const itemUrl = `https://joycemeyer.org${m[1]}`;
    const title = decodeHtml(m[2]);
    if (!title || seen.has(itemUrl)) continue;
    seen.add(itemUrl);
    const descMatch = m[3].match(/<p[^>]*class="[^"]*card-text[^"]*"[^>]*>([\s\S]*?)<\/p>/i);
    const subtitle = descMatch
      ? decodeHtml(descMatch[1].replace(/<[^>]+>/g, ''))
      : 'Free online Bible study on joycemeyer.org/study';
    items.push({ title, url: itemUrl, subtitle });
  }
  return items;
}

export async function syncEnResources(cachePath = CACHE_PATH) {
  const previous = loadCachedResources(cachePath);
  const next = {
    ...previous,
    syncedAt: new Date().toISOString(),
  };

  try {
    // Fetch free online Bible Studies directly from joycemeyer.org/study (never Articles)
    try {
      const studies = await fetchStudyLibrary();
      if (studies.length > 0) {
        next.studyLibrary = studies;
      }
    } catch {
      // Keep cached studyLibrary
    }

    // Fetch all 9 official Shop categories from joycemeyer.org/Shop (1 request per category, p=250)
    const shopMappings = [
      ['ebooks', 'Books', 'Official book by Joyce Meyer on joycemeyer.org/Shop'],
      ['audiobooks', 'Audiobooks', 'Official audiobook by Joyce Meyer on joycemeyer.org/Shop'],
      ['digitalResources', 'Digital Resources', 'Official digital teaching & resource on joycemeyer.org/Shop'],
      ['teachings', 'Teachings', 'Official teaching series by Joyce Meyer on joycemeyer.org/Shop'],
      ['shopBibles', 'Bibles', 'Official Bible edition on joycemeyer.org/Shop'],
      ['featuredResources', 'Featured Resources', 'Featured resource on joycemeyer.org/Shop'],
      ['catalog', 'Catalog', 'Official resource catalog on joycemeyer.org/Shop'],
      ['gifts', 'Gifts', 'Official gift resource on joycemeyer.org/Shop'],
      ['sale', 'Sale', 'Special offer on joycemeyer.org/Shop'],
    ];

    for (const [key, catName, subtitle] of shopMappings) {
      try {
        const items = await fetchShopCategory(catName, subtitle);
        if (items.length > 0) {
          next[key] = items;
        }
      } catch {
        // Keep cached category items
      }
    }

    if (!Array.isArray(next.ebooks) || next.ebooks.length === 0) {
      next.ebooks = CURATED_BOOKS;
    }

    // Fetch official /Shows/ URLs from sitemap.xml for Podcasts & Audio
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    const res = await fetch('https://joycemeyer.org/sitemap.xml', {
      signal: controller.signal,
      headers: { 'User-Agent': 'Mozilla/5.0' },
    });
    clearTimeout(timer);
    if (res.ok) {
      const xml = await res.text();
      const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/gi)].map((m) => m[1].trim());
      const toTitle = (url) =>
        decodeURIComponent(url.split('/').filter(Boolean).pop() || '')
          .replace(/[-_]+/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase())
          .trim();

      const showUrls = locs
        .filter((u) => /\/Shows\//i.test(u) && !/Station-Finder/i.test(u))
        .slice(0, 12);
      if (showUrls.length > 0) {
        const resolvedShows = [];
        for (const url of showUrls) {
          const pageTitle = await fetchPageTitle(url);
          if (!pageTitle) continue;
          resolvedShows.push({
            title: pageTitle || toTitle(url) || 'Enjoying Everyday Life Broadcast',
            url,
            subtitle: 'Official Enjoying Everyday Life audio & video teaching on joycemeyer.org',
          });
        }
        if (resolvedShows.length > 0) {
          next.podcasts = resolvedShows;
        }
      }
    }
  } catch {
    // Keep cached resources
  }

  fs.mkdirSync(path.dirname(cachePath), { recursive: true });
  fs.writeFileSync(cachePath, JSON.stringify(next, null, 2), 'utf8');
  return {
    data: next,
    status: {
      studyLibrary: next.studyLibrary.length,
      ebooks: next.ebooks.length,
      podcasts: next.podcasts.length,
    },
  };
}
