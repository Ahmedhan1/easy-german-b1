# Performance audit

## End-to-end audit, 2026-12-12

### Production today (before any release of this audit)

Lighthouse 12 with the session's Chromium, mobile profile, one load per page, read-only, measured on 2026-12-12 15:52 UTC. Production is on `2adaf13b81`; the release of this audit could not be deployed (`DEPLOYMENT_REPORT.md`), so there is no «after» measurement on production.

| Page | Perf | A11y | Best pr. | SEO | LCP | TBT | CLS | Weight |
|---|---|---|---|---|---|---|---|---|
| `/` home | 90 | 100 | 100 | 100 | 2.9 s | 0 ms | 0 | 197 KiB |
| `/account/?mode=register` | 80 | 96 | 96 | 100 | 2.7 s | 40 ms | 0.243 | 2,152 KiB |
| `/test/` placement test | 79 | 100 | 100 | 100 | 2.7 s | 0 ms | 0.252 | 179 KiB |
| `/shop/` | 71 | 95 | 100 | 100 | 2.8 s | 0 ms | 0.396 | 4,140 KiB |

These match the baseline of 2026-12-11. The layout-shift fixes of the earlier rounds (PERF-01/02, `tests/cls.js`) are in the branch but not live, so the CLS on shop and test remains.

### Found and fixed in this audit: PERF-04 (admin freeze)

This was measured locally, with the long-task API of the browser, on the admin student list (451 students, 4,368 fields in the local copy):

| Version | Longest main-thread task when the list opens | 4,500 synthetic fields named (`tests/uifixes.js`) |
|---|---|---|
| With the A11Y-09/10 field naming of `8f24baf2` | **7,194 ms** | **18,621 ms** |
| Without that script (reference) | 407 ms | — |
| Fixed (`06616237`) | 418 ms | 180 ms |

The script had read `field.labels` for every field after every DOM change. Each read scans the whole document, so the cost grew with the square of the number of fields. Now only new fields are named, without that lookup. The same fields get the same names on every admin view (compared view by view). Production never had the slow version.

### Not measured

- Load or stress tests against production: not run, by rule.
- The student app and the books behind sign-in: Lighthouse cannot sign in. Their speed is covered by the browser tests' timeouts only.


Tool: Lighthouse 12 (free, npm) with the session's Chromium, mobile profile (simulated slow 4G, 4× CPU throttling), against **production** on 2026-12-11. These are single page loads, read-only, with no load or stress test against production (rule 7). Layout-shift sources were traced with a `PerformanceObserver` in Playwright (412 × 823 viewport).

## Baseline (production, before this round's changes – none of them is deployed)

| Page | Perf | A11y | Best pr. | SEO | LCP | TBT | CLS | Weight |
|---|---|---|---|---|---|---|---|---|
| `/` home | 90 | 100 | 100 | 100 | 3.0 s | 0 ms | 0 | 197 KiB |
| `/account/?mode=register` | 84 | 96 | 96 | 100 | 2.7 s | 180 ms | **0.133** | 2,165 KiB |
| `/test/` placement test | 79 | 100 | 100 | 100 | 2.7 s | 0 ms | **0.252** | 179 KiB |
| `/shop/` | **73** | 95 | 100 | 100 | 2.7 s | 0 ms | **0.396** | **4,140 KiB** |

(The student app `/app/` redirects to sign-in without a session, so Lighthouse cannot score it.)

## Causes found

| ID | Page | Cause (measured) | Recommendation | Status |
|---|---|---|---|---|
| PERF-01 | shop | `#hPr` (hero price) grows from 16 px to 67 px and the catalogue fills after the API answer. `main` shifts by 246 px at 2.5 s, causing CLS 0.396. The 23 covers are JPEGs of ~190 KiB each from books.dabeideutsch.com, ~4 MB in total | Reserve the hero price height and a min-height for the catalogue grid; serve 300 px WebP covers (`/bandN/img/cover-300.webp`) | Open |
| PERF-02 | test | The footer jumps 615 px when the test renders (CLS 0.252) | `min-height` on the test container before it is filled | Open |
| PERF-03 | account | The Google button iframe is inserted late (`div.form` shifts, CLS 0.12). Turnstile loads 1.8 MB from challenges.cloudflare.com | Reserve 44 px for the Google button; Turnstile size is Cloudflare's and not ours to change | Open |
| A11Y-02 | account | Lighthouse "label" audit fails: labels not tied to inputs | `for`/`id` on all 8 fields | **Fixed** (onboarding.js) |
| DEP-01 | all | `.js`/`.css` cached 4 h in browsers (zone Browser Cache TTL); `uses-long-cache-ttl` flags the short TTL as well | Content-versioned URLs (`?v=hash`) now make long caching *safe*. A later step could set `max-age=31536000, immutable` for versioned files | **Fixed** (stamping); long cache not enabled |

## What was improved in this round

- **DEP-01:** a deploy is live on the next page load instead of up to 4 hours later.
- **The registration page lost four input fields**, which makes the form shorter and removes one layout row.

Neither is a measurable Lighthouse change until it is deployed. I did not invent after-deploy numbers. Re-run the same commands after the deploy:

```
CHROME_PATH=/path/to/chromium npx lighthouse@12 https://dabeideutsch.com/shop/ --only-categories=performance,accessibility --chrome-flags="--headless=new"
```

## Server side

- Every API route is a single Worker invocation with D1 queries.
- The new exam attempt adds one indexed query (`exam_attempts_open`) per exam GET/POST.
- `entitlements()` reads the settings row only for subscriptions past their end date, so active students pay no extra query.
- No load test was run against production. A k6 script exists for local load testing (`tests/life_load.k6.js`).

## Development cycle 2 (2026-12-12): layout shifts fixed (local)

Measured locally (wrangler pages dev, Playwright, `tests/cls.js`, first visit with no cache). Production stays at the baseline until the deploy.

| Page | CLS before (local) | CLS after (local) | Fix |
|---|---|---|---|
| `/` home | 0.082 | 0.004 | `#flash` bar space reserved on the first visit (41 px; 99 px on phones in en/de); `body>main{min-height:100vh}` |
| `/shop/` | 0.568 | 0.002 | PERF-01: Arabic pills pre-rendered, hero price placeholder, `:empty` min-heights for the bundle, books, tabs and search |
| `/test/` | 0.156 | 0.004 | PERF-02: main min-height + flash space |
| `/account/` | 0.056 | 0.029 | PERF-03 partly: flash space; the Google button and Turnstile are third-party |

`tests/cls.js` covers 6 URLs on phone and desktop, with a limit of CLS < 0.1. It fails on the old shop (0.542), so it guards the fix.
Result: **12/12 (Local verified)**.

The student app now shows a skeleton (`aria-busy`) instead of an empty page while its data loads.

Open:
* Cover images (~4 MB of JPEG on `/shop/`): WebP 300 px covers need a books deploy.
* Long cache with `immutable` for versioned assets: needs a zone setting change (owner).


## Development cycle 3 (2026-12-12)

- Book recorder: speech is recorded at 64 kbit/s, so a 2½-minute recording is about 1.2 MB instead of ~2.4 MB at the
  browser default. Uploads on mobile data are faster. A recording now has a maximum length (BS-02).
- Books CSP (SEC-04): one header, no extra requests.
- PERF-03 (Turnstile 1.8 MB, late Google button) is unchanged: both are third-party. Local CLS stays below 0.1.
- Test setup: 89 s → 7–8 s for the data step with the download cache (DEPLOYMENT_OPTIMIZATION_REPORT.md).
