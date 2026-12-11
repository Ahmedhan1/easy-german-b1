# Performance audit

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
