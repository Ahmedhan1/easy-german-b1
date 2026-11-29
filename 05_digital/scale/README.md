# Scaling easygerman-a1 on the free plan (static assets)

## What changes
- Images, fonts, app.js and app.css of all bands (A1 1–5, A2 6–11, B2 12–16, B1 21–27) are served as
  **Workers Static Assets**. These requests are free, unlimited, and never start the Worker or read KV.
- `index.html` and `book-data.js` are never uploaded as assets. They stay behind the licence check.
- Worker (`src/worker.js` = live version 4029a718 plus two changes):
  - The licence is cached in memory for 60 s per isolate. Admin changes clear the cache in the same isolate;
    other isolates pick up a revocation within 60 s at most.
  - Packed `index.html` and `book-data.js` slices are cached in memory (24 MB LRU), so most book opens skip the 10 MB KV chunk read.
- `app.js`: the licence ping drops from "on load + every 5 min" to "every 30 min".
  This is safe because `book-data.js` already checks the licence on every open.
- If the assets are ever missing, the old KV path still serves everything, so nothing breaks. No KV keys were deleted.

## Deploy (GitHub Actions; my sandbox could not upload assets)
1. Repo → Settings → Secrets → Actions: add `CLOUDFLARE_API_TOKEN`. It needs Workers Scripts Edit and Workers KV Storage Read.
2. Actions → "Deploy Worker with static assets" → Run.
   - `stage_from_kv.py` rebuilds `dist/` from KV (read-only).
   - `wrangler deploy` uploads the Worker and the assets. The existing secrets are kept.
3. Every later Worker deploy (including from the B2 project) must use this `wrangler.toml` `[assets]` block.
   Otherwise the assets are dropped, and the site falls back to the slower KV path.

## Domain
- `easygerman.eu.org` + `www` are attached as Worker Custom Domains (zone `65b4793528e6179119a885b01f9f5cc5`,
  nameservers `cass.ns.cloudflare.com` / `cullen.ns.cloudflare.com`, eu.org request `20261129111237-arf-49455`).
- DNS, certificate, Always-HTTPS, TLS ≥ 1.2 are already set; the site goes live by itself once eu.org delegates the name.
- `workers.dev` stays on as well. Keep the `routes` block in every deploy so the domain is not dropped.

## Temporary link: easydeutsch.pages.dev
- Pages project `easydeutsch`. It has a service binding `APP` to `easygerman-a1`.
- `pages/_worker.js` forwards every request to the Worker.
- `pages/_routes.json` keeps img/fonts/app.js/app.css as free static files (served from the same `dist/`).
- It is deployed by the same GitHub workflow. The token needs **Cloudflare Pages: Edit** as well.
