# Master Development Plan — Joyce Meyer English (`joycemeyer-en.github.io`)

## 1. Vision & Scope
`joycemeyer-en.github.io` is an independent, zero-dependency, English-language (`lang="en"`, `dir="ltr"`) static web platform hosted on GitHub Pages. It synchronizes official English content directly from `joycemeyer.org` and the official YouTube channel `@joycemeyer` into a build-time SQLite database (`node:sqlite` + FTS5) and compiles fast static HTML pages and a read-only JSON API (`v1`).

## 2. Core Architectural Principles
- **100% Static & Zero Runtime Dependencies:** Built on Node.js >= 22.5 native `node:sqlite` and `node:test`. No external npm runtime packages, no always-on server, and no admin dashboard.
- **100% Authentic English Sources:** Daily devotionals come directly from `https://joycemeyer.org/dailydevo` and `/DailyDevo/...`; videos and Shorts come from `@joycemeyer` (`UCER2LBsm4hB_Kxte63RoftQ`).
- **Strict Copyright & Bible License Governance:** Zero unlicensed full Bible text is stored or indexed. All Scripture references link directly to `bible.com/bible/{versionId}/{passage}`.
- **Privacy by Default:** Self-hosted editorial CSS, zero third-party analytics, Cookie Consent Manager, and Two-Click YouTube privacy wall (`youtube-nocookie.com`).

## 3. Target Content & Feature Set
- Home page with KPI strip, Daily Inspiration, Verse of the Day, latest devotionals, latest videos, and 9 thematic categories.
- Paginated sections for `/devotionals/`, `/videos/`, `/posts/`, plus canonical SEO detail pages.
- `/bible/` with Translation Selector (`NIV`, `AMPC`, `ESV`, `NLT`) and all 66 English Bible books.
- `/resources/` hub with `/study-library/` (from `joycemeyer.org/study`), `/podcasts/`, `/tv-schedule/`, and all 9 `joycemeyer.org/Shop` categories (`/ebooks/`, `/audiobooks/`, `/digital-resources/`, `/teachings/`, `/shop-bibles/`, `/featured-resources/`, `/catalog/`, `/gifts/`, `/sale/`).
- `/search/` with normalized English matching and live header autocomplete dropdown.
- `/api/` Live API Explorer + `/api/v1/*.json` + OpenAPI 3.1 specification + `/docs/` 14-language Developer Docs.
- `/mcp/` static MCP Setup Hub + `/mcp/manifest.json` (see [MCP_INTEGRATION.md](./specs/MCP_INTEGRATION.md)) paired with standalone `mcp/` (`joycemeyer-en-mcp`, `stdio`, Vercel, Cloudflare Workers, and Node.js/Container PaaS).
