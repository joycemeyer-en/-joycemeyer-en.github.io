# GitHub & GitHub Pages Deployment — `joycemeyer-en.github.io`

## Repository & Organization Setup
1. Create or use the GitHub Organization `joycemeyer-en` with repository `joycemeyer-en.github.io` so GitHub Pages serves directly at `https://joycemeyer-en.github.io/` (`BASE_PATH=""`).
2. Under **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions** and enable **Enforce HTTPS**.
3. No external `CONTENT_REPO_TOKEN` secret is required: `joycemeyer-en.github.io` fetches directly from the public official English sources (`joycemeyer.org` and `@joycemeyer`).

## Local Preview
```bash
npm run build:all
npm run preview
# Open http://127.0.0.1:4173
```
