# Changelog

All notable changes to `joycemeyer-en.github.io` are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

<!-- AUTO-CHANGELOG-ABOVE -->
<!-- AUTO-SYNC-START -->
## [Auto-Sync 2026-12-26] - 2026-12-26

### Automatically Updated (`github-actions[bot]`)
- Static site rebuilt (**1229** HTML pages, **527** search index entries).
- Content snapshot: **17** devotionals, **80** study articles, **430** videos & Shorts (**385** videos + **45** Shorts).
- `README.md` snapshot metrics and cached archives updated to `2026-12-26`.

## [Auto-Sync 2026-12-25] - 2026-12-25

### Automatically Updated (`github-actions[bot]`)
- Static site rebuilt (**1225** HTML pages, **525** search index entries).
- Content snapshot: **17** devotionals, **80** study articles, **428** videos & Shorts (**383** videos + **45** Shorts).
- `README.md` snapshot metrics and cached archives updated to `2026-12-25`.

## [Auto-Sync 2026-12-24] - 2026-12-24

### Automatically Updated (`github-actions[bot]`)
- Static site rebuilt (**1207** HTML pages, **517** search index entries).
- Content snapshot: **15** devotionals, **80** study articles, **422** videos & Shorts (**380** videos + **42** Shorts).
- `README.md` snapshot metrics and cached archives updated to `2026-12-24`.

## [Auto-Sync 2026-12-23] - 2026-12-23

### Automatically Updated (`github-actions[bot]`)
- Static site rebuilt (**1196** HTML pages, **512** search index entries).
- Content snapshot: **14** devotionals, **80** study articles, **418** videos & Shorts (**378** videos + **40** Shorts).
- `README.md` snapshot metrics and cached archives updated to `2026-12-23`.

## [Auto-Sync 2026-12-22] - 2026-12-22

### Automatically Updated (`github-actions[bot]`)
- Static site rebuilt (**1168** HTML pages, **506** search index entries).
- Content snapshot: **13** devotionals, **80** study articles, **413** videos & Shorts (**375** videos + **38** Shorts).
- `README.md` snapshot metrics and cached archives updated to `2026-12-22`.

## [Auto-Sync 2026-12-21] - 2026-12-21

### Automatically Updated (`github-actions[bot]`)
- Static site rebuilt (**1154** HTML pages, **500** search index entries).
- Content snapshot: **12** devotionals, **80** study articles, **408** videos & Shorts (**372** videos + **36** Shorts).
- `README.md` snapshot metrics and cached archives updated to `2026-12-21`.
<!-- AUTO-SYNC-END -->

## [1.0.0] - 2026-12-20

### Added
- **Documentation Suite (`.agent/` & `README.md`):** Added comprehensive English `README.md` with automated snapshot metrics (`scripts/ops/updateReadme.mjs`) and technical `.agent/` documentation across `.agent/architecture/` (`ARCHITECTURE.md`, `DATABASE.md`, `DESIGN_SYSTEM.md`), `.agent/specs/` (`BIBLE_AND_COPYRIGHT.md`, `PUBLIC_API.md`, `SECURITY_AND_PRIVACY.md`, `SEO_AND_PERFORMANCE.md`), `.agent/ops/` (`AUTOMATION.md`, `TESTING.md`, `DEPLOYMENT.md`), `PLAN.md`, and `TASKS.md`.
- **Build-Time SQLite & FTS5 (`db/`):** Implemented 16-table normalized SQLite schema (`001_initial.sql`) with idempotent migrations, foreign keys, `content_fts`, and parameterized queries using Node.js native `node:sqlite`.
- **Automated Official English Content Sync (`scripts/sync/`):** Built live source adapter (`sourceAdapter.mjs`) fetching directly from `joycemeyer.org` (`/dailydevo`, `/DailyDevo/...`, `/Grow-Your-Faith/...`), `@joycemeyer` YouTube RSS, `/videos`, `/shorts`, and `/playlists` (491 total items: 11 devotionals, 80 study articles, 400 videos & Shorts), plus `resourcesSync.mjs` (study library, podcasts, curated books & study guides, TV schedule), English text normalizer (`textNormalizer.mjs`), English Bible reference extractor (`bibleParser.mjs`), weighted 9-category auto-categorizer, and 7-day rolling Daily Inspiration + official Bible.com Verse of the Day sync (`dailySelector.mjs`, `America/Chicago`).
- **English Static Site Generator (`scripts/build/` & `public/`):** Generated **629** static LTR HTML pages (`/` with Hero Grid & KPI tiles, `/devotionals/`, `/posts/`, `/videos/`, `/bible/` + 66 per-book pages, `/resources/`, `/study-library/`, `/podcasts/`, `/ebooks/`, `/audiobooks/`, `/audio/`, `/tv-schedule/`, `/airing-schedule/`, `/categories/`, `/search/`, `/about-joyce-meyer/` with editorial portrait & official English social links, `/about/`, `/copyright/`, `/privacy/`, `/cookies/`, `/imprint/`, `/contact/`, `404.html`, `sitemap.xml`, `robots.txt`, `.nojekyll`) with Light/Dark Mode, self-hosted `Inter-Variable.woff2` (`font-src 'self'`), inline SVG icons (`icons.mjs`, including `arrowRight`), accessible Video/Content/Bible Modals (16:9 YouTube player), Cookie Consent Banner, and Two-Click YouTube privacy wall.
- **Footer Language Switcher:** Added compact 3-column language switcher pills (`EN`, `DE`, `FA`) in `scripts/build/templates.mjs` and `public/assets/css/styles.css` linking between `joycemeyer-en.github.io`, `joycemeyer-de.github.io`, and `joycemeyer-fa.github.io`.
- **Official Social Channel Buttons & Drawer Live Search:** Added official English Joyce Meyer social channel links on video detail pages and enabled live-search autocomplete dropdown inside the mobile and tablet navigation drawer.
- **Public Read-Only Static JSON API (`v1.0.0`):** Added 11 versioned static JSON endpoints (`/api/v1/meta.json`, `daily.json`, `devotionals.json`, `posts.json`, `videos.json`, `categories.json`, `bible/translations.json`, `bible/books.json`, `resources.json`, `search-index.json`, `openapi.json`) and interactive Live API Explorer at `/api/`.
- **GitHub Actions CI/CD & Testing (`.github/workflows/`, `tests/`, `scripts/dev/`):** Added self-contained `sync-and-deploy.yml`, `ci.yml`, `auto-changelog.yml`, `scripts/ops/updateChangelog.mjs` (`npm run changelog`), `scripts/ops/updateReadme.mjs` (`npm run readme`), native `node:test` verification suite (`5/5` passing), and local preview server (`npm run preview`).

### Changed
- **100% Design & Component Parity with `joycemeyer-fa.github.io`:** Aligned `public/assets/css/styles.css`, `public/assets/js/app.js`, `public/assets/js/search.js`, and `scripts/build/buildSite.mjs` (section headers, Bible book grid with live `#bible-book-filter` and chapter buttons, resource subpages with breadcrumbs, unified modals, Two-Click YouTube privacy wall, and live `[data-live-stat]` counters).
- **Responsive Header & Navigation Breakpoints:** Standardized header container width to `1400px`, equalized primary navigation link sizing, set tablet header switch to `1280px`, and raised inline desktop search breakpoint to `1500px`.
- **English Books & Study Guides:** Replaced numeric shop SKUs in `data/en_resources.json` and `scripts/sync/resourcesSync.mjs` with 12 curated English book titles/descriptions and live page-title extraction (`og:title` / `<h1>`), plus fixed missing apostrophes in `studyLibrary` titles.
- **CI/CD Concurrency & Automated Archive Persistence:** Moved GitHub Actions concurrency to the job level and configured `contents: write` in `.github/workflows/sync-and-deploy.yml` to automatically commit and push updated `data/archive/*.json`, `data/en_resources.json`, and `README.md` snapshots on scheduled/manual runs (`[skip ci]`).

### Fixed
- **LTR Layout & Dropdowns:** Fixed `.filter-bar select` arrow positioning (`right 0.75rem center`), `.header-search-form .live-search-dropdown` alignment (`inset-inline-end: 0`), always-visible header search icon button, and `.books-grid` / `.book-tile` sizing (`minmax(195px, 1fr)`) to prevent text/badge overflow.
- **Mobile Modal & Cookie Banner Scrolling:** Fixed mobile modal and cookie banner scroll behavior using `dvh` viewport units and `touch-action: pan-y`.
- **Mobile & Safari Search Input Appearance:** Matched mobile and tablet search bar styling with desktop header search across Safari and Chrome.
- **YouTube Language Headers & Sitemap Coverage:** Enforced `Accept-Language: en-US,en;q=0.9` and `hl=en&gl=US` for YouTube fetches and expanded `/DailyDevo/` sitemap coverage.

### Updated
- **Project Documentation (`.agent/` & `README.md`):** Updated `.agent/architecture/DESIGN_SYSTEM.md`, `.agent/ops/AUTOMATION.md`, `.agent/TASKS.md`, and `README.md` to reflect all responsive UI, Bible.com sync, and CI/CD updates.

### Improved
- **Unified Custom Scrollbars:** Applied consistent custom thin scrollbars with rounded-corner track inset (`margin-block: 8px`, `scrollbar-gutter: stable`) and smooth touch scrolling (`touch-action: pan-y`) across `.live-search-dropdown`, `.mobile-drawer`, `.modal-body`, and `.cookie-banner`.

### Removed
- **Shop SKUs, Video Boilerplate & Native Button Background:** Removed raw shop SKU identifiers from book titles, stripped `INSERT DESCRIPTION HERE`, social link blocks, and hashtags from YouTube video descriptions via `cleanVideoTitle()` / `cleanVideoDescription()`, and removed native browser button background artifacts on the mobile search submit button.

### Security
- **Zero-Tracking & Strict CSP Controls:** Enforced self-hosted fonts (`font-src 'self'`), XSS sanitization, parameterized SQLite queries, SHA-256 content deduplication, Bible publisher copyright gating (`NIV`, `AMPC`, `ESV`, `NLT`), and Two-Click YouTube privacy wall (`youtube-nocookie.com` loaded only after consent).
