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

## Domain (one books address)
- `https://books.dabeideutsch.com` is the only address. With `CANONICAL_HOST` set (wrangler.toml), page requests
  (`/`, `/a1`…`/b2`, `/bandN/`) on `*.pages.dev`, `*.workers.dev` or `easygerman.eu.org` get a 302 there; a reader with a session is
  moved signed in (`/sso` link). Static files, `/api/*` and `/admin` are never redirected.
- Single sign-on from dabeideutsch.com: `/sso?t=…&to=…` accepts a 2-minute AES-GCM token made by the website from the LIC key `sso:secret`;
  `/api/activate` also takes `{ sso }` instead of `{ key }` (same device rules). `MAIN_URL` is the main site (back link, sign-in button).
- Old notes:
- `easygerman.eu.org` + `www` are attached as Worker Custom Domains (zone `65b4793528e6179119a885b01f9f5cc5`,
  nameservers `cass.ns.cloudflare.com` / `cullen.ns.cloudflare.com`, eu.org request `20261129111237-arf-49455`).
- DNS, certificate, Always-HTTPS, TLS ≥ 1.2 are already set; the site goes live by itself once eu.org delegates the name.
- `workers.dev` stays on as well. Keep the `routes` block in every deploy so the domain is not dropped.

## Temporary link: easydeutsch.pages.dev
- Pages project `easydeutsch`. It has a service binding `APP` to `easygerman-a1`.
- `pages/_worker.js` forwards every request to the Worker.
- `pages/_routes.json` keeps img/fonts/app.js/app.css as free static files (served from the same `dist/`).
- It is deployed by the same GitHub workflow. The token needs **Cloudflare Pages: Edit** as well.

## Login (licence key)
- A session lasts 365 days and renews by itself. When it is older than 7 days, any visit issues a fresh 365-day cookie.
  A customer who keeps studying never re-enters the key on the same device.
- Old 30-day cookies are upgraded on the next visit.
- The level page shows the customer's own key with a copy button, so they can use it on their other devices (device limit unchanged).
- Devices: a device is recognised by its id (per browser) or by a browser-independent hardware id
  (OS, screen, time zone, CPU cores, touch points). Another browser, cleared data or a browser update on the same device does not use a new slot.
- Full limit: a device unused for 60 days is replaced automatically. The customer can also remove a device on the start page (max 2 per 30 days).
- Last use is written once a month per device (KV-write friendly).
- Lost key: look it up in /admin by name or email. Leaked key: deactivate it, reset its devices, or create a new one.

## app.js patches (patch_app.py, applied to every band at build time)
- Transcript follows the video correctly. The line position is measured inside the transcript box, it only scrolls when the line is out of view,
  and it pauses 8 s whenever the reader scrolls or touches the transcript. Browser-tested: the active line was visible 26/26 (it was 6/26 before).
- The licence ping runs every 30 min.
