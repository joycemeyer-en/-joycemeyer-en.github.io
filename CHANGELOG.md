# Changelog

All notable changes to `joycemeyer-en.github.io` are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

<!-- AUTO-CHANGELOG-ABOVE -->
## [Commits] - 2026-12-26

- `68af7ec` – fix(mobile): move share @media(max-width:640px) after base rules so all 9 buttons stay in one row
- `46dcfde` – style(mobile): make copy and share buttons icon-only beside social icons
- `02e01d5` – style(tablet): keep share actions and social icons in single row on iPad mini
- `bb22a54` – style(share): place social icons beside action buttons on desktop
- `bdbd19f` – style(ui): shrink shortlink URL font-size and keep card action buttons single-line
- `cedf342` – style(share): use stacked Share & ShortLink card layout across all viewports
- `2926973` – style(share): split ShortLink and Share into two separate cards
- `80946f0` – chore(ui): shorten official channels label to Official Channels
- `ca3bdf3` – style(share): restore 2.35rem/0.5rem icon sizing and only compact below 420px
- `f4bd0c0` – style(mobile,tablet): keep share icons single-row, full-width source buttons, normalize em-dash
- `ce41c42` – style(tablet): stack hero action buttons vertically like mobile
- `5807365` – style(mobile): keep shortlink URL on one line and reduce tag font size globally
- `1e0b1aa` – feat(search): make category tags clickable links to /categories/&lt;slug&gt;/
- `9141241` – style(video): render yellow series badge on dedicated row below category tags
- `1c4e7f6` – style(search): place search input full-width above filter dropdowns on desktop
- `29c2a72` – style(ui): stack tablet card/verse buttons, place yellow series tag below categories, tighten dropdown font
- `5f7748f` – style(cards): place category badge-neutral consistently on second row in card-meta
- `40d100a` – fix: replace em-dash (—) with hyphen (-) in UI and English auto-correction
- `a070bbe` – fix(api): sync custom select on quick endpoint click
- `753fb6e` – style(search): move category tag to card-meta and make View button full-width
- `e307caa` – feat(ui): style all select dropdowns with themed custom select and inner scroll
- `0581b48` – style(search): move live-search scrollbar into inner wrapper like modals
- `6979241` – style(mobile): widen mobile drawer to 352px and tighten live-search meta
- `9ff3e94` – docs: sync Directory Structure in ARCHITECTURE.md with actual files
- `9efe159` – style(mobile): prevent badge/date wrapping inside live-search dropdown
- `3f104c9` – ci: add 7-day automatic workflow run cleanup and update retention/docs
- `3ec50d3` – fix(sync): normalize glued em-dashes, &hellip; entities, and double periods in EN
- `9e5a87e` – style(mobile): stack .card-actions and .verse-actions full-width with equal height
- `83a174b` – docs: polish PLAN.md, ARCHITECTURE.md, and PUBLIC_API.md formatting and MCP/docs refs
- `cb22989` – docs: remove duplicate bullet point below README documentation table
- `a1deba2` – docs: polish README and mcp/README layout, tables, and quick navigation
- `2426e99` – docs: update TESTING.md, DEPLOYMENT.md, and TASKS.md for Phase 16 and 4/4 MCP tests
- `c9c09ac` – docs: link mcp/README.md and MCP_INTEGRATION.md in README
- `11d3309` – fix(mcp): use stateless StreamableHTTP in httpHandler and test initialize flow
- `ff809c5` – docs(mcp): add cloud platform table with official URLs to mcp/README
- `ae227ac` – feat(mcp): add Cloudflare Workers WebStandard adapter, wrangler.toml, and docs
- `d0c65e0` – docs: add Vercel and Cloud PaaS badges to README and mcp/README
- `029b027` – feat(mcp): add Vercel serverless handler and PaaS HTTP deployment support
- `df7777b` – chore(resources): omit subtitles from resource cards
- `23d1a55` – chore(resources): remove repeated boilerplate subtitles from resource cards
- `ec33ef1` – fix(ui,mobile): span full width for single-button .card-actions and prevent button text overflow
- `15fdfb1` – feat(seo): add noindex, nofollow to 404.html and document in SEO spec
- `038a53b` – feat(seo): shorten EN meta description for Google snippets and label hero badge as independent archive
- `2ef2473` – fix(i18n,sync): unify EN timezone to Europe/Berlin for consistent daily VOTD

## [Commits] - 2026-12-25

- `12f5474` – fix(ui,mobile): polish .cookie-toast spacing and font-size on mobile
- `199bb79` – fix(ui,cookie): isolate cookie-banner scroll inside .cookie-banner-inner
- `0366862` – docs(agent): update TASKS, PUBLIC_API, and TESTING for Phase 15 (/docs/, 9 MCP tools, mobile polish)
- `53c69fb` – fix(api,mobile): icon-only quick-test button on mobile
- `276790f` – fix(ui,mobile): hide modal-footer caption text on mobile
- `14bdf5b` – fix(ui,modal): restore mobile modal-body touch scrolling and polish modal-footer layout
- `875e0d7` – fix(ui): contain modal and cookie-banner scroll within viewport across desktop/tablet/mobile
- `b2c40bd` – feat(i18n): include weekday name in English shortDate everywhere
- `ab7f608` – fix(ui): enforce 2-col grid and equal button widths across cards, verse, and share bar
- `eba83f7` – fix(ui,mobile): polish .badge-accent and .card-meta .badge wrapping
- `692c07e` – fix(ui): equalize paired button widths in cards, verse box, and share bar
- `001a43d` – ui(docs): simplify Swift, Kotlin, Dart, and C# language labels
- `1a90c6f` – fix(ui,mobile): pin YouTube iframe to full 16:9 .yt-embed-box on mobile/tablet
- `23e916b` – fix(mobile): bust CSS/JS cache, prevent li/code overflow, polish badge wrapping
- `0241f46` – fix(ui,mobile): remove duplicate JSON copy btn, move code copy btn, fix mobile/RTL polish
- `e3fcd01` – feat(docs,mcp): match QR PNG parameters to site style (512x512, qzone=2, #0b1324)
- `6b30082` – feat(ui,docs): use layers icon for API & MCP & DOC pill and sync *.md docs
- `2a9c985` – feat(ui): use official T3 Code SVG icon from pingdotgg/t3code
- `9dd66e4` – feat(ui): use official OpenCode SVG icon
- `aa4b092` – feat(ui): use Windows icon for Windows PowerShell block on /mcp/
- `79d0359` – feat(mcp,docs): add OpenCode and T3 Code icons and MCP configurations
- `44fd7db` – fix(ui): unify .btn/.btn-sm heights and keep hero buttons aligned
- `12f3412` – fix(ui): restore original .cards-grid sizing on content/home/listing pages
- `7de4f47` – docs: format REST JSON API quickstart with URL bar and endpoint cards
- `81218b8` – feat(ui): add dedicated MCP plug icon across footer, /api/, and /docs/
- `0bc4967` – docs(api,docs,mcp): use clean bullet lists in all feature cards
- `5265a92` – docs(mcp): improve OS compatibility cards and add PowerShell code block
- `de2e939` – feat(mcp,docs): add get_archive_stats, list_categories_and_filter, and get_share_and_qr_links tools
- `047d4b1` – docs(mcp): add macOS, Linux, and Windows setup notes on /mcp/
- `36a8228` – feat(docs,api,mcp): add English comment headers to Batch and Quickstart bash blocks
- `9335c82` – feat(docs): add English comment header to multi-endpoint cURL examples
- `d80038a` – fix(docs): actually return mapped cases with English comment headers
- `8e16ed1` – feat(docs,mcp): add English comments to 14-language examples and upgrade /mcp/ page
- `a853487` – style(docs,api): make card grids full-width and wrap AI sample prompt in notice-box
- `a450b81` – fix(docs): strip bash comments on copy
- `9f3d668` – fix(syntax): highlight unquoted URLs cleanly and add client Best Practices cards
- `0a59f5b` – docs: add ready-to-copy MCP client setup configs on /docs/
- `c6671db` – feat(docs,api): add 14-language Batch & Parallel reference table to /api/ and /docs/
- `2706d2d` – feat(api): upgrade Batch & Parallel section on /api/ to match /docs/ cards and code block
- `42882a6` – feat(docs): redesign /docs/ with quick-nav, cards, schema tables, and code blocks
- `f971b44` – fix(ui): keep Docs modal badge on a single line
- `455f3ff` – feat(footer): add /docs/ link under Information & Legal
- `5e8103c` – docs: add data schemas, caching, status codes, MCP tools, and test commands to /docs/
- `88065f9` – feat(ui,docs): update footer pill to API & MCP & DOC and improve Docs tags for 14 languages
- `c333491` – feat(docs,api): add multi-item and batch request examples across 14 languages
- `4f5bf12` – feat(docs): include all share channels in share code examples
- `2cf5ef0` – fix(css): scope fixed 460px height to #api-response-output only
- `9224ec8` – test(docs): validate all 14 languages across all 8 API scenarios
- `184bc6c` – fix(api): prevent layout shift and scroll jump in API live tester
- `7a09a7e` – docs: keep Developer Notes exclusively on /docs/
- `2faa1c9` – docs/test: add Share scenario, fix QR cURL, and add docsExamples unit tests
- `a39580a` – docs/api: match case dropdown to .filter-bar select and bust app.js cache
- `c3653d7` – docs/api: add ShortLinks, Resources, and QR scenarios across all 14 languages
- `ba97367` – docs/api: add 4 selectable API scenarios across all 14 languages
- `b2b67e5` – api/docs: align meta.json with FA and fix EN jq/Python examples
- `66fe1ac` – api/docs: add multi-endpoint cURL examples and copy cURL without comments
- `7aa55f2` – api/docs: fix C++ tab bdi and add VS Code JSON highlighting + 14-lang explorer to /api/
- `0633356` – docs: fix daily.json fields, code-tabs dir=ltr, and cache-bust CSS/JS
- `9b7ea4b` – docs: add VS Code syntax highlighting and 14-language code explorer (Web/Mobile/Desktop)
- `8ba022a` – docs: add /docs/ page for API v1 & MCP usage and examples
- `175dc4e` – docs: update .agent/ docs for standalone mcp/ folder
- `c2d7600` – docs: remove sibling repo badges from README and fix CSS icon
- `52fc65b` – docs: expand tech/language badges and remove status badge
- `167902f` – docs: add for-the-badge Shields.io badges to README and mcp/README
- `43c5d80` – ci/mcp: add mcp/CHANGELOG.md auto-update workflow and MCP CI tests
- `766e96a` – mcp: add standalone per-project mcp/ server, developer notes, and README
- `1576906` – docs: update TASKS.md Phase 14 UI details
- `e9d50d9` – ui: remove redundant footer buttons from API & MCP modal
- `3e383cd` – icons: render Antigravity SVG in currentColor to match other icons
- `3848341` – ui: add API & MCP selector modal in footer and multi-icon MCP config header
- `764d3c0` – api/mcp: use official Antigravity SVG and add inline JSON copy button with toast
- `68e8b3d` – ui: use contextual toast icons and MCP config copy message
- `1c6b01b` – mcp: label manifest button as MCP Manifest JSON
- `fd181dd` – icons: sharpen Antigravity arch SVG path
- `72bb05b` – api/mcp: add MCP button on /api/ and scope search_content description to EN
- `dabe753` – mcp: use original brand SVG icons for AI platform cards
- `662c2c1` – style(mcp): upgrade /mcp/ page with platform icon cards, .api-console blocks, and copy buttons
- `13e81b7` – docs(mcp): mark MCP integration implemented in PLAN, PUBLIC_API, and MCP_INTEGRATION
- `09ae703` – feat(mcp): add static /mcp/ setup hub and /mcp/manifest.json
- `4262934` – docs(mcp): add MCP_INTEGRATION.md plan and Phase 14 tasks
- `cc55b55` – docs(tasks): document parenthesis and punctuation normalization
- `67f13ea` – fix(text): normalize parentheses, guillemets, and punctuation spacing
- `ff4e137` – docs: document QR code, VOTD history, staggered cron, and content cleanup
- `b890287` – feat(votd): persist daily Bible.com verses in data/archive/votd_history.json
- `6e0fdf9` – fix(votd): remove custom User-Agent header on r.jina.ai to avoid Cloudflare 403
- `3322cbf` – fix(ui,votd): wrap RTL URLs in bdi, stagger VOTD cron with retry, and use live EN books count

## [Commits] - 2026-12-24

- `c882c14` – fix(qr): render PNG directly on canvas to avoid CSP blob block
- `11de6e6` – fix(share): move icon-only QR button next to email and cache-bust app.js
- `ccaedde` – feat(share): add offline SVG QR code button, modal, and PNG download to share bar
- `456ec67` – fix(videos): replace repeated/short YouTube descriptions with contextual summaries
- `bcf7363` – docs(agent): update test counts, page counts, and resource routes
- `a9ba523` – docs(automation): document full r.jina.ai Bible.com VOTD fallback URL
- `2f05926` – docs: update cron schedule (15 0,6,12,18 * * *) and Bible.com VOTD fallback
- `624aa4d` – fix(votd): add Jina reader fallback for Bible.com 403 and shift cron to 00:15/06:15 UTC

## [Commits] - 2026-12-23

- `19a89b2` – docs(agent): update PLAN, PUBLIC_API, and TASKS for 9 Shop categories, /study, and icons
- `e258212` – fix(ui): give every /resources/ category card a distinct icon
- `3505491` – fix(resources): sync studyLibrary from joycemeyer.org/study instead of articles
- `63de1c2` – feat(resources): sync all 9 joycemeyer.org/Shop categories into separate pages
- `9590c59` – fix(resources,footer): separate Books and Study Guides from /Shop and update EN footer labels
- `8410a3f` – feat(resources): separate Books, Study Guides/Alltagsratgeber, Podcasts, and Zeugnisse
- `45f9b78` – fix(resources): use geo-safe curated book links so non-US visitors never hit /404
- `c90d97d` – fix(resources): fix FA PDF URLs, DE podcast/ratgeber links, and EN 404 resource links
- `6ba42f7` – docs(agent): document short_links table, Google verification, and 48x48 favicon in DATABASE.md & SEO_AND_PERFORMANCE.md
- `bc7f3de` – docs(architecture): document playlist-aware categorizer, series chips, and chapter-only Bible parsing
- `e1cf7fd` – docs(agent): record SEO favicon, chapter-only Bible parser, and playlist tagging updates
- `6e00297` – feat(tags): improve multi-tag consistency via playlistTitle, deduplicated scoring, and series chips
- `c0ccb39` – fix(bible): extract chapter-only Bible references across videos, devotionals, and posts
- `e205b5e` – chore(assets): update editorial image (1152x864) and matching favicons
- `4f41dcd` – feat(seo): add root /favicon.ico and 48x48 PNG icon for Google Search Console
- `5d4982c` – chore(seo): add Google Search Console verification file
- `0dcc53b` – docs: update scheduled sync cron to 30 1,7,13,19 * * *
- `0aa56d7` – fix(sync,ui): shift cron to :30 UTC after Bible.com rollover and prevent horizontal overflow

## [Commits] - 2026-12-22

- `b8b78ad` – fix(sync): bypass Bible.com CDN cache on VOTD fetch and shift cron to 01:10/07:10/13:10/19:10 UTC

## [Commits] - 2026-12-21

- `9c76166` – style(ui): wrap official channels in share-bar card matching share bar design
- `885fb05` – style(ui): render official channel and inline source links as icon-only circular buttons
- `a1d5df6` – chore(share): remove Instagram button from share bar
- `50ebd86` – fix(og): move meta refresh inside noscript so WhatsApp/social crawlers render preview
- `e16865d` – fix(og): optimize preview image under 300KB and add image dimensions/refresh delay for WhatsApp
- `3cb0bd9` – feat(share): add Instagram icon button to social share bar
- `848990d` – style(share): switch social share buttons to icon-only circles
- `dde3645` – fix(changelog): escape HTML angle brackets in commit subjects
- `ee8e98b` – feat: add automatic ShortLinks (/s/&lt;code&gt;/), Open Graph/Twitter Cards, and social share bar
- `8735f91` – feat(i18n): add automatic orthography normalization in sync pipeline
- `998e128` – feat(changelog): add English Auto-Sync entries to CHANGELOG.md
- `bbe6bdc` – docs(agent): document 6h cron, rebase autostash, daily filter, and progress bar fix
- `abf0483` – ci: use git pull --rebase --autostash and stage farsi_resources.json
- `b9d5a4d` – fix(ui): snap reading progress bar to 100% at bottom across all viewports
- `2384ec3` – fix(build): exclude future-dated devotionals from Featured Devotional
- `96c5853` – ci(sync): switch scheduled sync to every 6 hours and bypass daily JSON cache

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
