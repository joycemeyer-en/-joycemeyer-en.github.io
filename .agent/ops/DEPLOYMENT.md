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

## Standalone MCP Server Deployment (`mcp/`)
The standalone `mcp/` package (`joycemeyer-en-mcp`) can be deployed independently from GitHub Pages:
- **Vercel:** Set Root Directory to `mcp` (`mcp/api/mcp.mjs` + `mcp/vercel.json` expose `/mcp` and `/health`).
- **Cloudflare Workers:** Deploy from `mcp/` with `npx wrangler deploy` (`mcp/src/transports/worker.mjs` + `mcp/wrangler.toml`).
- **Node.js / Container PaaS (Fly.io, Render, Railway, Koyeb, Northflank, DigitalOcean App Platform, Heroku, Zeabur, Back4App Containers):** Set Root Directory to `mcp` and run `npm run start:http` (`mcp/Procfile`, binds `0.0.0.0:$PORT`).
- Full details and platform links: [`mcp/README.md`](../../mcp/README.md).
