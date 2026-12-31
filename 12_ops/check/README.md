# Full check and deploy (one button)

## On GitHub (normal way)

1. Once: in this repository, **Settings → Secrets and variables → Actions → New repository secret**, name `CLOUDFLARE_API_TOKEN`. It is the same token the other deploy workflows use (Workers KV Storage, Workers Scripts, Cloudflare Pages and D1, all edit). If it is already there, skip this step.
2. **Actions → Check and deploy → Run workflow.** Choose:
   - `deploy`: `both` (books + website), `books`, `site` or `none` (only test)
   - `upload_i18n`: upload the Arabic/German explanations, the Grammar Compass and the videos to the books
   - `tests`: empty = all. Some names (e.g. `audit2 synctest`) = only those, and then nothing is deployed
3. The run page shows the table of results. The full logs and screenshots are in the artifact `check-report`.

Deploy runs **only when every test passed**. At the end it opens dabeideutsch.com, /app/ and books.dabeideutsch.com once.

## In a terminal

```bash
CLOUDFLARE_API_TOKEN=... bash 12_ops/check/full_check.sh                     # everything (about 1–2 hours)
CLOUDFLARE_API_TOKEN=... bash 12_ops/check/full_check.sh --only "audit2 synctest"
bash 12_ops/check/full_check.sh --no-books                                   # site tests only, no token
CLOUDFLARE_API_TOKEN=... bash 12_ops/check/full_check.sh --books-only        # only the suites that need the books
```

Needs Node 22, Python 3 with `requests`, and Playwright with Chromium.

## What it does

1. Writes test `.dev.vars` if missing (never real keys), sets up the local database.
2. `seed_test_data.py`: reads the live books **read-only** and builds the local test data: the book list, band 2, the static files of bands 2 and 21, and the `dabei:*` keys exactly as `build_i18n.py` builds them (it also checks every translation file). Everything goes to a temp folder.
3. Starts the website (:8788), the books Worker (:8797) and band 21 for the sync test (:8799).
4. Runs every test in `10_platform/tests`, with a time limit each, and clears the rate limits between tests.
5. Judges each test by its result line, writes `report/summary.md` (and the GitHub run summary), and exits with an error if anything failed.
6. Always cleans up: stops the servers and deletes the book data (temp folder, `05_digital/scale/dist`, the local KV copy).

The live books, licences and database are never written by the check.
