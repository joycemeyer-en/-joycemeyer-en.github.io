import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { autoCorrectEnglishText, buildSearchableEnglish } from './textNormalizer.mjs';
import { extractBibleReferences } from './bibleParser.mjs';
import { categorizeContent } from './categorizer.mjs';
import { renderIcon } from '../build/icons.mjs';

export function escapeHtml(input) {
  if (!input) return '';
  return String(input)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function decodeHtmlEntities(raw) {
  return String(raw || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#8211;|&ndash;/g, '–')
    .replace(/&#8212;|&mdash;/g, '—')
    .replace(/&#8216;|&#8217;|&rsquo;|&lsquo;/g, '’')
    .replace(/&#8220;|&#8221;|&ldquo;|&rdquo;/g, '"')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/\s+/g, ' ')
    .trim();
}

function buildShortLinkMeta(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.replace(/^www\./, '');
    if (host.includes('joycemeyer.org')) {
      if (parsed.pathname.toLowerCase().includes('dailydevo')) {
        return {
          label: 'Read original devotional on joycemeyer.org',
          icon: 'book-open',
        };
      }
      return {
        label: 'Official Joyce Meyer Ministries (joycemeyer.org)',
        icon: 'globe',
      };
    }
    if (host.includes('youtube.com') || host.includes('youtu.be')) {
      return { label: 'Watch on YouTube', icon: 'video' };
    }
    return { label: host, icon: 'external' };
  } catch {
    return { label: 'Open source link', icon: 'external' };
  }
}

export function sanitizeTextToHtml(text) {
  if (!text) return '';
  const cleaned = String(text).replace(/\r\n/g, '\n').trim();
  if (!cleaned) return '';
  const paragraphs = cleaned
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  return paragraphs
    .map((p) => {
      const escaped = escapeHtml(p).replace(/https?:\/\/[^\s<]+/g, (escapedUrl) => {
        const cleanUrl = escapedUrl.replace(/&amp;/g, '&').replace(/[.,;)\]]+$/, '');
        const trailing = escapedUrl.slice(cleanUrl.replace(/&/g, '&amp;').length);
        const meta = buildShortLinkMeta(cleanUrl);
        return `<a class="share-btn" href="${escapeHtml(cleanUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(meta.label)}" title="${escapeHtml(meta.label)}">${renderIcon(meta.icon, 18)}</a>${trailing}`;
      });
      return `<p>${escaped.replace(/\n/g, '<br>')}</p>`;
    })
    .join('\n');
}

function decodeBasicEntities(raw) {
  return String(raw || '')
    .replace(/&hellip;|&#8230;/gi, '…')
    .replace(/&#8211;|&ndash;/gi, '–')
    .replace(/&#8212;|&mdash;/gi, '—')
    .replace(/&#8216;|&#8217;|&rsquo;|&lsquo;/gi, '’')
    .replace(/&#8220;|&#8221;|&ldquo;|&rdquo;/gi, '"')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}

export function cleanVideoTitle(rawTitle) {
  return autoCorrectEnglishText(
    decodeBasicEntities(rawTitle)
      .replace(/\s*#(?:shorts?|joycemeyer|enjoyingeverydaylife)\b/gi, '')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

export function cleanVideoDescription(rawDesc, fallbackTitle = '', meta = {}) {
  let text = decodeBasicEntities(rawDesc)
    .replace(/\u00A0/g, ' ')
    .replace(/\r\n/g, '\n')
    // Strip accidental YouTube upload placeholder
    .replace(/\bINSERT\s+DESCRIPTION\s+HERE\b[:\s-]*/gi, '')
    // Strip "Get Today's Offer From Joyce: ..." and everything after
    .replace(/Get Today['’]s Offer From Joyce:[\s\S]*$/i, '')
    // Strip dashed separator blocks + Follow Joyce social links
    .replace(/(?:[–—-]\s*){3,}\s*Follow Joyce:[\s\S]*$/i, '')
    .replace(/\bFollow Joyce:\s*[\s\S]*$/i, '')
    // Strip inline social link lists if any remain
    .replace(/\b(?:WEBSITE|FACEBOOK|INSTAGRAM|X\s*\(Formerly Twitter\)|TWITTER):\s*https?:\/\/\S+/gi, '')
    // Strip generic channel bio boilerplate
    .replace(/Joyce Meyer,\s*one of the world['’]s leading practical Bible teachers[\s\S]*$/i, '')
    // Strip trailing hashtags and stray dash dividers
    .replace(/#[A-Za-z0-9_]+/g, '')
    .replace(/(?:[–—-]\s*){3,}/g, ' ')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  const norm = (s) =>
    String(s || '')
      .replace(/\u00A0/g, ' ')
      .replace(/\.{3,}/g, '…')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  const normText = norm(text);
  for (const candidate of [fallbackTitle, meta.rawTitle]) {
    const normCand = norm(candidate);
    if (normCand && normText.startsWith(normCand)) {
      text = text.replace(/\u00A0/g, ' ').replace(/\s+/g, ' ').trim();
      const idx = normText === normCand ? text.length : Math.min(text.length, String(candidate).trim().length);
      text = text.slice(idx).replace(/^[\s–—\-:|.…]+/, '').trim();
      break;
    }
  }

  if (!text || text.length < 15) {
    const { isShort = false, playlistTitle = '', categoryName = '', durationText = '' } = meta;
    const categoryPart = categoryName ? ` on ${categoryName}` : '';
    const durationPart = durationText ? ` (${durationText})` : '';
    if (playlistTitle) {
      return `Episode from "${playlistTitle}" by Joyce Meyer Ministries${categoryPart}${durationPart}.`;
    }
    if (isShort) {
      return `YouTube Short from Joyce Meyer Ministries${categoryPart}${durationPart}.`;
    }
    if (categoryPart || durationPart) {
      return `Video teaching from Joyce Meyer Ministries${categoryPart}${durationPart}.`;
    }
    return fallbackTitle
      ? `Watch "${fallbackTitle}" on the official Joyce Meyer Ministries YouTube channel.`
      : '';
  }
  return text;
}

export function buildExcerpt(text, maxLen = 190) {
  const flat = String(text || '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[-_—]{3,}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (flat.length <= maxLen) return flat;
  const cut = flat.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

export function buildSafeSlug(prefix, date, rawId) {
  const clean = String(rawId || '')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const safeId =
    clean.length > 44
      ? `${clean.slice(0, 36)}-${crypto.createHash('sha256').update(clean).digest('hex').slice(0, 8)}`
      : clean;
  const safeDate = String(date || 'undated').replace(/[^0-9-]/g, '');
  return `${prefix}-${safeDate}-${safeId || 'item'}`;
}

function sha256(value) {
  return crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex');
}

function resolveDurationSeconds(lengthSeconds, lengthText) {
  if (Number(lengthSeconds) > 0) return Number(lengthSeconds);
  if (!lengthText) return 0;
  const parts = String(lengthText)
    .split(':')
    .map((n) => Number(n));
  if (parts.some(Number.isNaN)) return 0;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return 0;
}

async function fetchText(url, timeoutMs = 15000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        Accept: 'text/html,application/json,application/xml,text/xml',
        'Accept-Language': 'en-US,en;q=0.9',
        Cookie: 'SOCS=CAESEwgDEgk0ODE3Nzk3MjQaAmVuIAEaBgiA_LyaBg; PREF=hl=en&gl=US',
      },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

function extractYtInitialData(html) {
  const m = html.match(/var ytInitialData = (\{.*?\});<\/script>/s);
  if (!m) return null;
  try {
    return JSON.parse(m[1]);
  } catch {
    return null;
  }
}

function extractYouTubeItemsFromData(data, defaultKind = 'Video', playlistTitle = '') {
  const found = [];
  if (!data) return found;
  function walk(obj) {
    if (!obj || typeof obj !== 'object') return;
    if (obj.lockupViewModel?.contentId && /^[a-zA-Z0-9_-]{11}$/.test(obj.lockupViewModel.contentId)) {
      const l = obj.lockupViewModel;
      const title = l.metadata?.lockupMetadataViewModel?.title?.content || '';
      const dur =
        JSON.stringify(l.contentImage?.thumbnailViewModel?.overlays || []).match(
          /"text":"(\d+:\d+(?::\d+)?)"/
        )?.[1] || '';
      if (title) found.push({ videoId: l.contentId, title, dur, kind: defaultKind, playlistTitle });
    } else if (obj.playlistVideoRenderer?.videoId) {
      const r = obj.playlistVideoRenderer;
      const title = r.title?.runs?.[0]?.text || r.title?.simpleText || '';
      const dur = r.lengthText?.simpleText || '';
      if (title) found.push({ videoId: r.videoId, title, dur, kind: defaultKind, playlistTitle });
    } else if (obj.videoRenderer?.videoId) {
      const r = obj.videoRenderer;
      const title = r.title?.runs?.[0]?.text || '';
      const dur = r.lengthText?.simpleText || '';
      if (title) found.push({ videoId: r.videoId, title, dur, kind: defaultKind, playlistTitle });
    } else if (obj.shortsLockupViewModel?.onTap?.innertubeCommand?.reelWatchEndpoint?.videoId) {
      const s = obj.shortsLockupViewModel;
      const videoId = s.onTap.innertubeCommand.reelWatchEndpoint.videoId;
      const title =
        s.overlayMetadata?.primaryText?.content ||
        s.accessibilityText?.split(',')[0] ||
        'Joyce Meyer Short';
      found.push({ videoId, title, dur: '0:59', kind: 'Short', playlistTitle });
    }
    for (const v of Object.values(obj)) walk(v);
  }
  walk(data);
  return found;
}

function parseEnglishDevoHtml(html, pageUrl, forceType = 'Andacht') {
  const sectionMatch =
    html.match(/<section[^>]*id="articleBody"[^>]*>([\s\S]*?)<\/section>/i) ||
    html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  if (!sectionMatch) return null;
  const section = sectionMatch[1];

  const dataTitle = html.match(/id="articleBody"[^>]*data-title="([^"]+)"/i)?.[1];
  const h1Title = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1];
  const h2Title = section.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i)?.[1];
  const title = decodeHtmlEntities(dataTitle || h2Title || h1Title || '');
  if (!title || title === '$name') return null;

  const dateMatch = html.match(/"datePublished"\s*:\s*"(\d{4}-\d{2}-\d{2})/i);
  const urlDateMatch = pageUrl.match(/\/DailyDevo\/(\d{4})\/(\d{2})\/(\d{2})-/i);
  const date =
    dateMatch?.[1] ||
    (urlDateMatch ? `${urlDateMatch[1]}-${urlDateMatch[2]}-${urlDateMatch[3]}` : '2026-12-20');

  const paragraphs = [...section.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((m) => decodeHtmlEntities(m[1]))
    .filter((p) => p.length > 25 && !/^Listen to Today/i.test(p));

  const body = paragraphs.join('\n\n');
  if (!body) return null;

  const slugId =
    pageUrl.split('/').filter(Boolean).pop()?.toLowerCase().replace(/[^a-z0-9-]+/g, '-') ||
    title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 32);

  const isDevo = forceType === 'Andacht';
  return {
    postId: `${isDevo ? 'en-devo' : 'en-article'}-${date}-${slugId}`.slice(0, 64),
    date,
    title,
    contentText: body,
    postUrl: pageUrl,
    devotionalUrl: isDevo ? pageUrl : '',
    devotionalStatus: isDevo ? 'ok' : '',
    type: forceType,
  };
}

/**
 * Fetches official English devotionals & study articles from joycemeyer.org
 * and YouTube videos/shorts from @joycemeyer, merging with cached archives.
 */
export async function fetchLiveEnglishSources(archiveDir) {
  fs.mkdirSync(archiveDir, { recursive: true });
  const postsPath = path.join(archiveDir, 'posts_archive.json');
  const videosPath = path.join(archiveDir, 'videos_archive.json');

  const existingPosts = fs.existsSync(postsPath)
    ? JSON.parse(fs.readFileSync(postsPath, 'utf8'))
    : [];
  const existingVideos = fs.existsSync(videosPath)
    ? JSON.parse(fs.readFileSync(videosPath, 'utf8'))
    : [];

  const postsById = new Map(existingPosts.map((p) => [p.postId, p]));
  const videosById = new Map(existingVideos.map((v) => [v.videoId, v]));

  // 1. Official English Daily Devotional + Sitemap (/DailyDevo/ + /Grow-Your-Faith/)
  try {
    const mainHtml = await fetchText('https://joycemeyer.org/dailydevo');
    const todayDevo = parseEnglishDevoHtml(mainHtml, 'https://joycemeyer.org/dailydevo', 'Andacht');
    if (todayDevo) postsById.set(todayDevo.postId, todayDevo);

    const sitemapXml = await fetchText('https://joycemeyer.org/sitemap.xml');
    const allLocs = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/gi)].map((m) => m[1].trim());
    const devoUrls = allLocs
      .filter((u) => /\/DailyDevo\/202\d\/\d{2}\//i.test(u) && !/Article-Page-Folder/i.test(u))
      .sort()
      .reverse()
      .slice(0, 120);
    const articleUrls = allLocs
      .filter((u) => /\/Grow-Your-Faith\/[a-zA-Z0-9_-]+\/[a-zA-Z0-9_-]+/i.test(u))
      .slice(0, 80);

    const fetchBatch = async (urls, type) => {
      for (let i = 0; i < urls.length; i += 8) {
        const chunk = urls.slice(i, i + 8);
        await Promise.all(
          chunk.map(async (fullUrl) => {
            try {
              const subHtml = await fetchText(fullUrl, 10000);
              const parsed = parseEnglishDevoHtml(subHtml, fullUrl, type);
              if (parsed) postsById.set(parsed.postId, parsed);
            } catch {
              // Skip individual page error
            }
          })
        );
      }
    };

    await fetchBatch(devoUrls, 'Andacht');
    await fetchBatch(articleUrls, 'Article');
  } catch {
    // Keep cached devotionals/articles
  }

  // 2. Official English YouTube RSS Feed (@joycemeyer)
  try {
    const xml = await fetchText(
      'https://www.youtube.com/feeds/videos.xml?channel_id=UCER2LBsm4hB_Kxte63RoftQ'
    );
    const entryMatches = xml.matchAll(/<entry>([\s\S]*?)<\/entry>/gi);
    for (const m of entryMatches) {
      const block = m[1];
      const videoId = block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/i)?.[1]?.trim();
      const title = decodeHtmlEntities(block.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '');
      const published = block.match(/<published>([^<]+)<\/published>/i)?.[1]?.slice(0, 10) || '2026-01-01';
      const desc = decodeHtmlEntities(
        block.match(/<media:description>([\s\S]*?)<\/media:description>/i)?.[1] || ''
      );
      if (!videoId || !title) continue;
      const isShort = /#shorts?/i.test(title) || /#shorts?/i.test(desc);
      const prev = videosById.get(videoId) || {};
      videosById.set(videoId, {
        ...prev,
        videoId,
        kind: isShort ? 'Short' : prev.kind || 'Video',
        title,
        publishDate: published,
        lengthSeconds: prev.lengthSeconds || 0,
        lengthText: prev.lengthText || '',
        viewCount: prev.viewCount || 0,
        playlists: prev.playlists || [],
        shortDescription: desc || prev.shortDescription || title,
        url: `https://www.youtube.com/watch?v=${videoId}`,
      });
    }
  } catch {
    // Keep cached videos
  }

  // 3. Official English YouTube /videos, /shorts, and top /playlists via ytInitialData
  const addYtItem = (item, fallbackDate = '2026-12-01') => {
    const prev = videosById.get(item.videoId) || {};
    const isShort = item.kind === 'Short' || /#shorts?/i.test(item.title);
    videosById.set(item.videoId, {
      ...prev,
      videoId: item.videoId,
      kind: isShort ? 'Short' : 'Video',
      title: item.title || prev.title,
      publishDate: prev.publishDate || fallbackDate,
      lengthSeconds: prev.lengthSeconds || resolveDurationSeconds(0, item.dur),
      lengthText: prev.lengthText || item.dur || '',
      viewCount: prev.viewCount || 0,
      playlists: item.playlistTitle
        ? Array.from(new Set([...(prev.playlists || []), item.playlistTitle]))
        : prev.playlists || [],
      shortDescription: prev.shortDescription || item.title,
      url: `https://www.youtube.com/watch?v=${item.videoId}`,
    });
  };

  for (const [tabUrl, kind] of [
    ['https://www.youtube.com/@joycemeyer/videos?hl=en&gl=US', 'Video'],
    ['https://www.youtube.com/@joycemeyer/shorts?hl=en&gl=US', 'Short'],
  ]) {
    try {
      const html = await fetchText(tabUrl);
      const data = extractYtInitialData(html);
      for (const item of extractYouTubeItemsFromData(data, kind)) {
        addYtItem(item, '2026-12-01');
      }
    } catch {
      // Ignore tab error
    }
  }

  try {
    const plHtml = await fetchText('https://www.youtube.com/@joycemeyer/playlists');
    const plIds = Array.from(new Set([...plHtml.matchAll(/"playlistId":"(PL[^"]+)"/g)].map((m) => m[1]))).slice(0, 6);
    for (const plId of plIds) {
      try {
        const html = await fetchText(`https://www.youtube.com/playlist?list=${plId}`);
        const data = extractYtInitialData(html);
        const plTitle = data?.metadata?.playlistMetadataRenderer?.title || '';
        for (const item of extractYouTubeItemsFromData(data, 'Video', plTitle)) {
          addYtItem(item, '2026-11-15');
        }
      } catch {
        // Ignore individual playlist error
      }
    }
  } catch {
    // Ignore playlists error
  }

  const postsList = Array.from(postsById.values()).sort((a, b) => b.date.localeCompare(a.date));
  const videosList = Array.from(videosById.values()).sort((a, b) =>
    b.publishDate.localeCompare(a.publishDate)
  );

  if (postsList.length > 0) {
    fs.writeFileSync(postsPath, JSON.stringify(postsList, null, 2), 'utf8');
  }
  if (videosList.length > 0) {
    fs.writeFileSync(videosPath, JSON.stringify(videosList, null, 2), 'utf8');
  }

  return { postsCount: postsList.length, videosCount: videosList.length };
}

export function syncFromEnArchive(db, sourceDir, options = {}) {
  const postsPath = path.join(sourceDir, 'posts_archive.json');
  const videosPath = path.join(sourceDir, 'videos_archive.json');

  if (!fs.existsSync(postsPath) || !fs.existsSync(videosPath)) {
    throw new Error(
      `English content archives not found in "${sourceDir}". Expected posts_archive.json and videos_archive.json.`
    );
  }

  const postsRaw = JSON.parse(fs.readFileSync(postsPath, 'utf8'));
  const videosRaw = JSON.parse(fs.readFileSync(videosPath, 'utf8'));

  if (!Array.isArray(postsRaw) || !Array.isArray(videosRaw)) {
    throw new Error('English JSON archives are malformed (expected arrays).');
  }
  if (postsRaw.length === 0 && videosRaw.length === 0) {
    throw new Error('English JSON archives are empty — aborting sync to protect existing data.');
  }

  const startedAt = new Date().toISOString();
  const insertSyncRun = db.prepare(
    `INSERT INTO sync_history (started_at, source_commit_sha, status) VALUES (?, ?, 'running')`
  );
  const syncRunId = Number(insertSyncRun.run(startedAt, options.commitSha || null).lastInsertRowid);

  let itemsAdded = 0;
  let itemsUpdated = 0;
  let itemsArchived = 0;
  let warningsCount = 0;

  try {
    const webSourceRow = db.prepare(`SELECT id FROM content_sources WHERE code = 'joycemeyer_en_web'`).get();
    const ytSourceRow = db.prepare(`SELECT id FROM content_sources WHERE code = 'joycemeyer_en_youtube'`).get();
    const devCopyRow = db.prepare(`SELECT id FROM copyright_permissions WHERE code = 'jm_devotional_archive'`).get();
    const ytCopyRow = db.prepare(`SELECT id FROM copyright_permissions WHERE code = 'jm_youtube_embed'`).get();

    const categoryRows = db.prepare('SELECT id, slug, name_local FROM categories').all();
    const catBySlug = new Map(categoryRows.map((r) => [r.slug, r]));

    const findExisting = db.prepare('SELECT id, source_hash, status FROM contents WHERE source_id = ?');
    const insertContent = db.prepare(`
      INSERT INTO contents (
        source_id, content_type, title, slug, description, body_markdown, body_html,
        author, source_id_ref, external_url, devotional_url, copyright_permission_id,
        published_at, updated_at, status, is_featured, source_hash, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?, ?)
    `);
    const updateContent = db.prepare(`
      UPDATE contents SET
        content_type = ?, title = ?, slug = ?, description = ?, body_markdown = ?, body_html = ?,
        external_url = ?, devotional_url = ?, published_at = ?, updated_at = ?,
        status = 'published', is_featured = ?, source_hash = ?
      WHERE id = ?
    `);

    const upsertVideoMeta = db.prepare(`
      INSERT INTO video_metadata (
        content_id, youtube_video_id, kind, channel_name, duration_seconds,
        duration_text, view_count, playlist_title, playlist_id, availability_status, last_checked_at
      ) VALUES (?, ?, ?, 'Joyce Meyer Ministries', ?, ?, ?, ?, ?, 'available', ?)
      ON CONFLICT(content_id) DO UPDATE SET
        kind = excluded.kind,
        duration_seconds = excluded.duration_seconds,
        duration_text = excluded.duration_text,
        view_count = excluded.view_count,
        playlist_title = excluded.playlist_title,
        playlist_id = excluded.playlist_id,
        last_checked_at = excluded.last_checked_at
    `);

    const clearContentCats = db.prepare('DELETE FROM content_categories WHERE content_id = ?');
    const insertContentCat = db.prepare(`
      INSERT OR IGNORE INTO content_categories (content_id, category_id, assignment_source, confidence)
      VALUES (?, ?, ?, ?)
    `);

    const upsertBibleRef = db.prepare(`
      INSERT INTO bible_references (
        ref_key, book_code, book_name_local, chapter, verse_start, verse_end,
        display_local, bible_com_path, licensed_text_local, translation_code
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL, 'NIV')
      ON CONFLICT(ref_key) DO UPDATE SET
        display_local = excluded.display_local,
        bible_com_path = excluded.bible_com_path
    `);
    const getBibleRefId = db.prepare('SELECT id FROM bible_references WHERE ref_key = ?');
    const clearContentRefs = db.prepare('DELETE FROM content_bible_references WHERE content_id = ?');
    const insertContentRef = db.prepare(
      'INSERT OR IGNORE INTO content_bible_references (content_id, bible_reference_id) VALUES (?, ?)'
    );

    const seenSourceIds = new Set();
    const now = new Date().toISOString();

    db.exec('BEGIN');

    for (let idx = 0; idx < postsRaw.length; idx += 1) {
      const entry = postsRaw[idx];
      if (!entry || !entry.postId || !entry.title) {
        warningsCount += 1;
        continue;
      }

      const sourceId = `post:${entry.postId}`;
      if (seenSourceIds.has(sourceId)) continue;
      seenSourceIds.add(sourceId);

      const hasVerifiedDevotional = Boolean(entry.devotionalUrl && entry.devotionalStatus === 'ok');
      const contentType = entry.type === 'Andacht' || hasVerifiedDevotional ? 'devotional' : 'post';
      const title = autoCorrectEnglishText(decodeBasicEntities(entry.title).replace(/\s+/g, ' ').trim());
      const bodyText = autoCorrectEnglishText(decodeBasicEntities(entry.contentText || '').trim());
      const description = buildExcerpt(bodyText, 190);
      const bodyHtml = sanitizeTextToHtml(bodyText);
      const publishedAt = String(entry.date || '2026-01-01').trim();
      const slug = buildSafeSlug(contentType === 'devotional' ? 'd' : 'p', publishedAt, entry.postId);
      const isFeatured = idx < 6 && contentType === 'devotional' ? 1 : 0;
      const hash = sha256({
        contentType,
        title,
        bodyText,
        postUrl: entry.postUrl || '',
        devotionalUrl: hasVerifiedDevotional ? entry.devotionalUrl : '',
        publishedAt,
      });

      const existing = findExisting.get(sourceId);
      let contentId;

      if (!existing) {
        contentId = Number(
          insertContent.run(
            sourceId,
            contentType,
            title,
            slug,
            description,
            bodyText,
            bodyHtml,
            'Joyce Meyer',
            webSourceRow?.id || null,
            entry.postUrl || null,
            hasVerifiedDevotional ? entry.devotionalUrl : null,
            devCopyRow?.id || null,
            publishedAt,
            now,
            isFeatured,
            hash,
            now
          ).lastInsertRowid
        );
        itemsAdded += 1;
      } else {
        contentId = existing.id;
        if (existing.source_hash !== hash || existing.status !== 'published') {
          updateContent.run(
            contentType,
            title,
            slug,
            description,
            bodyText,
            bodyHtml,
            entry.postUrl || null,
            hasVerifiedDevotional ? entry.devotionalUrl : null,
            publishedAt,
            now,
            isFeatured,
            hash,
            contentId
          );
          itemsUpdated += 1;
        }
      }

      const catResult = categorizeContent({ title, description, body: bodyText });
      if (catResult.usedFallback) warningsCount += 1;
      clearContentCats.run(contentId);
      for (const c of catResult.categories) {
        const row = catBySlug.get(c.slug);
        if (row) insertContentCat.run(contentId, row.id, c.source, c.confidence);
      }

      const refs = extractBibleReferences(`${title}\n${bodyText}`);
      clearContentRefs.run(contentId);
      for (const ref of refs) {
        upsertBibleRef.run(
          ref.refKey,
          ref.bookCode,
          ref.bookNameLocal,
          ref.chapter,
          ref.verseStart,
          ref.verseEnd,
          ref.displayLocal,
          ref.bibleComPath
        );
        const refRow = getBibleRefId.get(ref.refKey);
        if (refRow) insertContentRef.run(contentId, refRow.id);
      }
    }

    for (let idx = 0; idx < videosRaw.length; idx += 1) {
      const video = videosRaw[idx];
      if (!video || !video.videoId || !video.title) {
        warningsCount += 1;
        continue;
      }

      const sourceId = `video:${video.videoId}`;
      if (seenSourceIds.has(sourceId)) continue;
      seenSourceIds.add(sourceId);

      const isShort = video.kind === 'Short';
      const contentType = isShort ? 'short' : 'video';
      const title = cleanVideoTitle(video.title);
      const publishedAt = String(video.publishDate || '2026-01-01').trim();
      const slug = buildSafeSlug(isShort ? 's' : 'v', publishedAt, video.videoId);
      const playlistTitle = Array.isArray(video.playlists) && video.playlists.length > 0 ? video.playlists[0] : '';
      const durationSeconds = resolveDurationSeconds(video.lengthSeconds, video.lengthText);
      const durationText =
        video.lengthText ||
        (durationSeconds > 0
          ? `${Math.floor(durationSeconds / 60)}:${String(durationSeconds % 60).padStart(2, '0')}`
          : '');
      const preCat = categorizeContent({
        title,
        description: '',
        body: video.shortDescription || '',
        playlistTitle,
      });
      const primaryCategoryName = preCat.categories[0]
        ? catBySlug.get(preCat.categories[0].slug)?.name_local || ''
        : '';
      const bodyText = autoCorrectEnglishText(
        cleanVideoDescription(video.shortDescription || '', title, {
          rawTitle: video.title,
          isShort,
          playlistTitle,
          categoryName: primaryCategoryName,
          durationText,
        })
      );
      const description = buildExcerpt(bodyText || title, 190);
      const bodyHtml = sanitizeTextToHtml(bodyText);
      const viewCount = Number(video.viewCount || 0);
      const isFeatured = !isShort && idx < 4 ? 1 : 0;

      const hash = sha256({
        contentType,
        title,
        bodyText,
        publishedAt,
        durationSeconds,
        viewCount,
        playlistTitle,
      });

      const existing = findExisting.get(sourceId);
      let contentId;

      if (!existing) {
        contentId = Number(
          insertContent.run(
            sourceId,
            contentType,
            title,
            slug,
            description,
            bodyText,
            bodyHtml,
            'Joyce Meyer',
            ytSourceRow?.id || null,
            video.url || `https://www.youtube.com/watch?v=${video.videoId}`,
            null,
            ytCopyRow?.id || null,
            publishedAt,
            now,
            isFeatured,
            hash,
            now
          ).lastInsertRowid
        );
        itemsAdded += 1;
      } else {
        contentId = existing.id;
        if (existing.source_hash !== hash || existing.status !== 'published') {
          updateContent.run(
            contentType,
            title,
            slug,
            description,
            bodyText,
            bodyHtml,
            video.url || `https://www.youtube.com/watch?v=${video.videoId}`,
            null,
            publishedAt,
            now,
            isFeatured,
            hash,
            contentId
          );
          itemsUpdated += 1;
        }
      }

      upsertVideoMeta.run(
        contentId,
        video.videoId,
        isShort ? 'Short' : 'Video',
        durationSeconds,
        durationText,
        viewCount,
        playlistTitle,
        '',
        now
      );

      const catResult = categorizeContent({ title, description, body: bodyText, playlistTitle });
      if (catResult.usedFallback) warningsCount += 1;
      clearContentCats.run(contentId);
      for (const c of catResult.categories) {
        const row = catBySlug.get(c.slug);
        if (row) insertContentCat.run(contentId, row.id, c.source, c.confidence);
      }

      const refs = extractBibleReferences(`${title}\n${bodyText}`);
      clearContentRefs.run(contentId);
      for (const ref of refs) {
        upsertBibleRef.run(
          ref.refKey,
          ref.bookCode,
          ref.bookNameLocal,
          ref.chapter,
          ref.verseStart,
          ref.verseEnd,
          ref.displayLocal,
          ref.bibleComPath
        );
        const refRow = getBibleRefId.get(ref.refKey);
        if (refRow) insertContentRef.run(contentId, refRow.id);
      }
    }

    const allPublished = db.prepare(`SELECT id, source_id FROM contents WHERE status = 'published'`).all();
    const archiveStmt = db.prepare(`UPDATE contents SET status = 'archived', updated_at = ? WHERE id = ?`);
    for (const row of allPublished) {
      if (!seenSourceIds.has(row.source_id)) {
        archiveStmt.run(now, row.id);
        itemsArchived += 1;
      }
    }

    rebuildFtsIndex(db);
    db.exec('COMMIT');

    db.prepare(`
      UPDATE sync_history SET
        finished_at = ?, status = 'success',
        items_added = ?, items_updated = ?, items_archived = ?, warnings_count = ?
      WHERE id = ?
    `).run(new Date().toISOString(), itemsAdded, itemsUpdated, itemsArchived, warningsCount, syncRunId);

    db.prepare(`
      INSERT INTO settings (key, value, updated_at) VALUES ('last_sync_at', ?, ?)
      ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at
    `).run(new Date().toISOString(), new Date().toISOString());

    return { itemsAdded, itemsUpdated, itemsArchived, warningsCount };
  } catch (err) {
    try {
      db.exec('ROLLBACK');
    } catch {
      // Ignore rollback error
    }
    db.prepare(`
      UPDATE sync_history SET finished_at = ?, status = 'failed', error_log = ? WHERE id = ?
    `).run(new Date().toISOString(), String(err?.stack || err), syncRunId);
    throw err;
  }
}

export function rebuildFtsIndex(db) {
  db.exec('DELETE FROM content_fts');

  const rows = db
    .prepare(`
      SELECT
        c.id,
        c.title,
        c.description,
        c.body_markdown,
        GROUP_CONCAT(DISTINCT cat.name_local) AS cat_names,
        GROUP_CONCAT(DISTINCT br.display_local) AS bible_refs
      FROM contents c
      LEFT JOIN content_categories cc ON cc.content_id = c.id
      LEFT JOIN categories cat ON cat.id = cc.category_id
      LEFT JOIN content_bible_references cbr ON cbr.content_id = c.id
      LEFT JOIN bible_references br ON br.id = cbr.bible_reference_id
      WHERE c.status = 'published'
      GROUP BY c.id
    `)
    .all();

  const insertFts = db.prepare(`
    INSERT INTO content_fts (content_id, title_norm, description_norm, body_norm, categories_norm, bible_refs_norm)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  for (const row of rows) {
    insertFts.run(
      row.id,
      buildSearchableEnglish(row.title || ''),
      buildSearchableEnglish(row.description || ''),
      buildSearchableEnglish(row.body_markdown || ''),
      buildSearchableEnglish(row.cat_names || ''),
      buildSearchableEnglish(row.bible_refs || '')
    );
  }
}
