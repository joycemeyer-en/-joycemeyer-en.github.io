# Testing & Quality Assurance — `joycemeyer-en.github.io`

## Automated Test Suite (`npm test`)
Uses Node.js built-in `node --test tests/*.test.mjs`:
1. **`textNormalizer`:** Verifies English lowercase, apostrophe/punctuation normalization, and English date formatting.
2. **`bibleParser`:** Verifies English Bible reference extraction (`John 3:16`, `Psalms 23:1-6`, `1 Corinthians 12:1-11`) and `bible.com/bible/...` URLs.
3. **`categorizer`:** Verifies metadata priority and weighted English keyword classification across all 9 categories.
4. **`sanitizeTextToHtml`:** Verifies XSS `<script>` stripping and official `joycemeyer.org` link formatting.
5. **End-to-End Pipeline:** Runs SQLite migrations, idempotent sync, FTS5 search, strict Bible license gate (`licensed_text_local IS NULL`), 7-day daily engine (`America/Chicago`), and full static build verification (`index.html`, `404.html`, `sitemap.xml`, `robots.txt`, `.nojekyll`, `/api/v1/*.json`, `/resources/`, `/study-library/`, `/podcasts/`, `/ebooks/`, `/audiobooks/`, `/digital-resources/`, `/teachings/`, `/shop-bibles/`, `/featured-resources/`, `/catalog/`, `/gifts/`, `/sale/`, `/tv-schedule/`).
