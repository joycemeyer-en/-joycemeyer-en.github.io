# SEO & Performance Specification — `joycemeyer-en.github.io`

- **Language & Locale:** `<html lang="en" dir="ltr">`, `og:locale="en_US"`, canonical URLs on every page.
- **Search Snippet & Independent Framing:** Homepage `<meta name="description">` (`config/site.json`) is kept under 155 chars (`An organized, regularly updated collection... by Joyce Meyer.`) for clean Google snippets, and the hero badge explicitly labels the site as `Independent Archive · Joyce Meyer English`.
- **Structured Data (JSON-LD):** `WebSite` + `SearchAction` on `/`, `Article` on devotionals/posts, `VideoObject` on videos/Shorts (`inLanguage: "en-US"`).
- **Crawlability:** Auto-generated `sitemap.xml`, `robots.txt`, `.nojekyll`, `404.html`, Google Search Console verification (`public/google9264623f3f192e0f.html`), root `/favicon.ico` (`48×48`) + `favicon-48x48.png`, and `noindex, follow` on `/s/<code>/` redirect pages, plus `noindex, nofollow` on `404.html`.
- **Performance:** Zero runtime npm dependencies, zero external font/CDN requests, compact static JSON search index, and `loading="lazy"` on embedded players.
