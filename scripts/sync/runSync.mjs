import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { openDatabase, runMigrations } from '../../db/database.mjs';
import { fetchLiveEnglishSources, syncFromEnArchive } from './sourceAdapter.mjs';
import {
  updateDailyHighlights,
  updateDailyBibleVerses,
  syncBibleComVerseOfTheDay,
} from './dailySelector.mjs';
import { syncEnResources } from './resourcesSync.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '../..');
const SITE_CONFIG = JSON.parse(
  fs.readFileSync(path.join(ROOT_DIR, 'config', 'site.json'), 'utf8')
);

const DEFAULT_ARCHIVE_DIR = path.join(ROOT_DIR, 'data', 'archive');
const archiveDir = process.env.CONTENT_SOURCE_DIR
  ? path.resolve(process.env.CONTENT_SOURCE_DIR)
  : DEFAULT_ARCHIVE_DIR;

if (!process.env.SKIP_LIVE_FETCH) {
  await fetchLiveEnglishSources(archiveDir);
}

const db = openDatabase();
try {
  runMigrations(db);
  const stats = syncFromEnArchive(db, archiveDir, {
    commitSha: process.env.CONTENT_COMMIT_SHA || undefined,
  });
  const highlightDates = updateDailyHighlights(db, SITE_CONFIG.timezone);
  const verseDates = updateDailyBibleVerses(db, SITE_CONFIG.timezone);
  const votd = !process.env.SKIP_LIVE_FETCH
    ? await syncBibleComVerseOfTheDay(db, SITE_CONFIG.timezone)
    : null;
  const resourcesResult = await syncEnResources();

  console.log('English sync completed successfully:', {
    archiveDir,
    ...stats,
    dailyHighlightsWindow: highlightDates.length,
    dailyVersesWindow: verseDates.length,
    bibleComVotd: votd,
    resources: resourcesResult.status,
  });
} finally {
  db.close();
}
