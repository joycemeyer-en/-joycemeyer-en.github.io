# Task Checklist — `joycemeyer-en.github.io`

- [x] **Phase 1 — Repository & Configuration:** `package.json`, `config/site.json`, `config/categories.json`, `config/bible-permissions.json`, `config/bible-books.json` (66 English books).
- [x] **Phase 2 — Build-Time SQLite & FTS5:** `db/migrations/001_initial.sql`, `db/database.mjs` seeding English categories, Bible translations, and source attribution.
- [x] **Phase 3 — English Text & Bible Parsing:** `scripts/sync/textNormalizer.mjs` (apostrophe/punctuation normalization + English date formatting), `scripts/sync/bibleParser.mjs` (`John 3:16`, `Philippians 4:6`).
- [x] **Phase 4 — Categorizer & Daily Engine:** `scripts/sync/categorizer.mjs` (9 weighted English categories), `scripts/sync/dailySelector.mjs` (7-day rolling `America/Chicago` window).
- [x] **Phase 5 — Official English Content Sync:** `scripts/sync/sourceAdapter.mjs` (`joycemeyer.org/dailydevo` + `@joycemeyer` RSS/channel) & `scripts/sync/resourcesSync.mjs`.
- [x] **Phase 6 — Design System & Client JS:** `public/assets/css/styles.css` (Light/Dark Mode), `app.js`, `search.js`, `apiExplorer.js`.
- [x] **Phase 7 — Static Site Generator & API v1:** `scripts/build/templates.mjs`, `scripts/build/buildSite.mjs` generating HTML, `sitemap.xml`, `robots.txt`, and `/api/v1/*.json`.
- [x] **Phase 8 — Automated Verification & CI/CD:** `tests/pipeline.test.mjs` (`node:test`), `.github/workflows/ci.yml`, `.github/workflows/sync-and-deploy.yml`, `.github/workflows/auto-changelog.yml`.
- [x] **Phase 9 — 1:1 FA Design Parity & Automation Polish (v1.0.1):** Full FA UI parity, footer `EN`/`DE`/`FA` language switcher, Bible.com VOTD sync, curated English books, YouTube boilerplate cleanup, `scripts/ops/updateReadme.mjs`, and live GitHub Pages deployment (`https://joycemeyer-en.github.io/`).
- [x] **Phase 10 — Social ShortLinks & Open Graph:** Deterministic Base62 `/s/<code>/` redirect pages (`scripts/build/shortLinks.mjs`), `/api/v1/shortlinks.json`, Open Graph / Twitter Card metadata, and Social Share Bar (`public/assets/js/app.js`).
- [x] **Phase 11 — SEO, Bible Parser & Tagging Polish:** Google Search Console verification + `48×48` `/favicon.ico`, chapter-only Bible reference extraction (`bibleParser.mjs`), playlist-aware categorization (`categorizer.mjs`), and clickable video series chips (`buildSite.mjs`).
- [x] **Phase 12 — Official Resources & Icon Parity:** Sync all 9 `joycemeyer.org/Shop` categories into dedicated `/resources/` subpages, sync `/study-library/` directly from `joycemeyer.org/study` (25 Bible studies instead of articles), add `Audiobooks` to footer, and assign unique icons (`mic`, `gift`, `devotional`, `fileText`) to every resource card.
