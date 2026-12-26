import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { openDatabase, runMigrations } from '../db/database.mjs';
import {
  autoCorrectEnglishText,
  normalizeEnglish,
  buildSearchableEnglish,
  formatEnglishDate,
} from '../scripts/sync/textNormalizer.mjs';
import { extractBibleReferences, buildBibleComUrl } from '../scripts/sync/bibleParser.mjs';
import { categorizeContent } from '../scripts/sync/categorizer.mjs';
import {
  syncFromEnArchive,
  sanitizeTextToHtml,
} from '../scripts/sync/sourceAdapter.mjs';
import {
  updateDailyHighlights,
  updateDailyBibleVerses,
} from '../scripts/sync/dailySelector.mjs';
import { buildStaticSite } from '../scripts/build/buildSite.mjs';
import { isSafeInternalPath, generateShortCode } from '../scripts/build/shortLinks.mjs';

test('textNormalizer normalizes English text and formats English dates', () => {
  assert.equal(normalizeEnglish('  God’s  Faithfulness  '), "god's faithfulness");
  const searchable = buildSearchableEnglish("God's Grace");
  assert.ok(searchable.includes("god's grace"));
  assert.ok(searchable.includes('god s grace'));
  const dt = formatEnglishDate('2026-12-20');
  assert.equal(dt.shortDate, 'Sunday, Dec 20, 2026');
  assert.ok(dt.formatted.includes('December 20, 2026'));
});

test('bibleParser extracts English Bible references safely', () => {
  const text =
    'Read John 3:16 and Psalms 23:1-6 as well as Philippians 4:6 and 1 Corinthians 12:1-11.';
  const refs = extractBibleReferences(text);
  const keys = refs.map((r) => r.refKey);

  assert.ok(keys.includes('JHN.3.16'));
  assert.ok(keys.includes('PSA.23.1-6'));
  assert.ok(keys.includes('PHP.4.6'));
  assert.ok(keys.includes('1CO.12.1-11'));
  assert.equal(
    buildBibleComUrl('111', 'JHN', 3, 16),
    'https://www.bible.com/bible/111/JHN.3.16'
  );
});

test('categorizer prefers metadata and falls back to weighted English rules', () => {
  const metaResult = categorizeContent({
    title: 'Sample Title',
    explicitCategories: ['faith-trust'],
  });
  assert.equal(metaResult.categories[0].slug, 'faith-trust');
  assert.equal(metaResult.categories[0].source, 'metadata');

  const ruleResult = categorizeContent({
    title: 'The Power of Forgiveness and Healing',
    description: 'Freedom from bitterness and anger',
  });
  assert.equal(ruleResult.categories[0].slug, 'forgiveness-healing');
  assert.equal(ruleResult.usedFallback, false);
});

test('sanitizeTextToHtml prevents XSS injection and formats official links', () => {
  const malicious =
    'Hello <script>alert("xss")</script>\n\nhttps://joycemeyer.org/dailydevo';
  const html = sanitizeTextToHtml(malicious);
  assert.ok(!html.includes('<script>'));
  assert.ok(html.includes('&lt;script&gt;'));
  assert.ok(html.includes('Read original devotional on joycemeyer.org'));
});

test('SQLite sync, FTS5, license gate, daily engine, and static build work end-to-end', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'jmen-test-'));
  const fixtureDir = path.join(tmpDir, 'archive');
  const distDir = path.join(tmpDir, 'dist');
  const dbPath = path.join(tmpDir, 'test.sqlite');

  try {
    fs.mkdirSync(fixtureDir, { recursive: true });
    fs.writeFileSync(
      path.join(fixtureDir, 'posts_archive.json'),
      JSON.stringify([
        {
          postId: 'en-devo-1',
          date: '2026-12-20',
          title: 'Chosen by God',
          contentText:
            'Do not worry about anything. Philippians 4:6\n\n<script>alert(1)</script> Walk in God’s peace.',
          postUrl: 'https://joycemeyer.org/dailydevo',
          devotionalUrl: 'https://joycemeyer.org/dailydevo',
          devotionalStatus: 'ok',
          type: 'Andacht',
        },
        {
          postId: 'en-study-2',
          date: '2026-12-19',
          title: 'Faith and Trust Every Day',
          contentText: 'Trust in the Lord with all your heart. Proverbs 3:5-6',
          postUrl: 'https://joycemeyer.org/study',
          devotionalUrl: '',
          devotionalStatus: '',
          type: 'Article',
        },
      ])
    );

    fs.writeFileSync(
      path.join(fixtureDir, 'videos_archive.json'),
      JSON.stringify([
        {
          videoId: 'OMnBmQ612uE',
          kind: 'Video',
          title: 'Small Beginnings | Daily Devotion from Joyce Meyer',
          publishDate: '2026-12-19',
          lengthSeconds: 1500,
          lengthText: '25:00',
          viewCount: 1500,
          playlists: [],
          shortDescription: 'Biblical encouragement from Zechariah 4:10',
          url: 'https://www.youtube.com/watch?v=OMnBmQ612uE',
        },
      ])
    );

    const db = openDatabase(dbPath);
    runMigrations(db);

    const stats = syncFromEnArchive(db, fixtureDir);
    assert.equal(stats.itemsAdded, 3);
    assert.equal(stats.itemsArchived, 0);

    const stats2 = syncFromEnArchive(db, fixtureDir);
    assert.equal(stats2.itemsAdded, 0);
    assert.equal(stats2.itemsUpdated, 0);

    const ftsHits = db
      .prepare(`SELECT content_id FROM content_fts WHERE content_fts MATCH ?`)
      .all('peace');
    assert.ok(ftsHits.length >= 1);

    const storedTexts = db
      .prepare('SELECT COUNT(*) AS cnt FROM bible_references WHERE licensed_text_local IS NOT NULL')
      .get();
    assert.equal(storedTexts.cnt, 0);

    const hDates = updateDailyHighlights(db, 'Europe/Berlin');
    const vDates = updateDailyBibleVerses(db, 'Europe/Berlin');
    assert.equal(hDates.length, 7);
    assert.equal(vDates.length, 7);

    assert.throws(() => syncFromEnArchive(db, path.join(tmpDir, 'missing')));
    db.close();

    const buildResult = buildStaticSite({ dbPath, distDir, basePath: '' });
    assert.ok(buildResult.totalPages >= 25);

    const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
    assert.ok(indexHtml.includes('lang="en" dir="ltr"'));
    assert.ok(!indexHtml.includes('<script>alert(1)</script>'));
    assert.ok(!indexHtml.includes('youtube.com/embed'));
    assert.ok(!indexHtml.includes('fonts.googleapis.com'));
    assert.ok(fs.existsSync(path.join(distDir, 'assets', 'fonts', 'Inter-Variable.woff2')));
    assert.ok(fs.existsSync(path.join(distDir, '404.html')));
    assert.ok(fs.existsSync(path.join(distDir, 'sitemap.xml')));
    assert.ok(fs.existsSync(path.join(distDir, 'robots.txt')));
    assert.ok(fs.existsSync(path.join(distDir, '.nojekyll')));
    assert.ok(fs.existsSync(path.join(distDir, 'data', 'search-index.json')));
    assert.ok(fs.existsSync(path.join(distDir, 'api', 'index.html')));
    assert.ok(fs.existsSync(path.join(distDir, 'api', 'v1', 'meta.json')));
    assert.ok(fs.existsSync(path.join(distDir, 'api', 'v1', 'shortlinks.json')));
    assert.ok(fs.existsSync(path.join(distDir, 'api', 'v1', 'openapi.json')));
    const shortlinksPayload = JSON.parse(
      fs.readFileSync(path.join(distDir, 'api', 'v1', 'shortlinks.json'), 'utf8')
    );
    assert.ok(shortlinksPayload.count > 0);
    const firstShort = shortlinksPayload.items[0];
    const shortHtmlPath = path.join(distDir, 's', firstShort.code, 'index.html');
    assert.ok(fs.existsSync(shortHtmlPath));
    const shortHtml = fs.readFileSync(shortHtmlPath, 'utf8');
    assert.ok(shortHtml.includes('property="og:title"'));
    assert.ok(shortHtml.includes('name="twitter:card"'));
    assert.ok(shortHtml.includes('http-equiv="refresh"'));
    assert.ok(fs.existsSync(path.join(distDir, 'resources', 'index.html')));
    assert.ok(fs.existsSync(path.join(distDir, 'study-library', 'index.html')));
    assert.ok(fs.existsSync(path.join(distDir, 'podcasts', 'index.html')));
    assert.ok(fs.existsSync(path.join(distDir, 'ebooks', 'index.html')));
    assert.ok(fs.existsSync(path.join(distDir, 'tv-schedule', 'index.html')));
    const apiMeta = JSON.parse(fs.readFileSync(path.join(distDir, 'api', 'v1', 'meta.json'), 'utf8'));
    assert.equal(apiMeta.version, '1.0.0');
    assert.equal(apiMeta.language, 'en');
    assert.equal(apiMeta.readOnly, true);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('English auto-correction normalizes punctuation, spacing, and common typos', () => {
  assert.equal(
    autoCorrectEnglishText('We  recieve teh  grace untill  tomorrow .'),
    'We receive the grace until tomorrow.'
  );
  assert.equal(
    autoCorrectEnglishText('Joyce Meyer:\u00A0Faith\u200B & Trust'),
    'Joyce Meyer: Faith & Trust'
  );
  assert.equal(
    autoCorrectEnglishText('frustrated—and original&hellip;and on my own..'),
    'frustrated - and original… and on my own.'
  );
});

test('ShortLink security and deterministic Base62 generation', () => {
  assert.equal(isSafeInternalPath('/videos/v-123/'), true);
  assert.equal(isSafeInternalPath('//evil.example/phish'), false);
  assert.equal(isSafeInternalPath('https://evil.example/'), false);
  const used = new Set();
  const c1 = generateShortCode('content:video:abc', used);
  const c2 = generateShortCode('content:video:abc', new Set());
  assert.equal(c1, c2);
  assert.equal(c1.length, 5);
});
