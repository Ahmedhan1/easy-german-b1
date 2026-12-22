# Disaster recovery: backup Cloudflare account

Workflow `.github/workflows/dr.yml` · tool `12_ops/dr/dr.mjs` · offline test `12_ops/dr/dr_test.mjs` (fast check).
Secrets (set by the owner, never seen by anyone else): `CF_BACKUP_API_TOKEN`, `CF_BACKUP_ACCOUNT_ID`, and the existing
`CLOUDFLARE_API_TOKEN` (production, read only here).

## What runs, when

| When | What | Where (backup account) |
|---|---|---|
| Every day 01:23 UTC | D1 database dump (gzip) | bucket `dabei-dr`: `daily/<date>/d1.sql.gz`, `latest/d1.sql.gz` |
| Every day | KV licences (`LIC`), JSON lines in gzip parts of about 48 MB | `daily/<date>/kv-LIC/part-*.jsonl.gz` + `kv-LIC.parts.json`, same under `latest/` |
| Sundays (or «books») | KV book files (`BOOKS`); latest only, because it is course content, not student data, and daily copies would fill the free 10 GB | `latest/kv-BOOKS/part-*.jsonl.gz` + `latest/kv-BOOKS.parts.json` |
| Every day | Uploads (recordings, homework, PDFs, Arcade files): changed files only, **with their owner metadata** (R2 S3 API) | bucket `dabei-uploads` |
| Every day | Index of every upload and a manifest with row counts per table | `daily/<date>/r2-index.json.gz`, `manifest.json` |
| Every day | Daily copies older than 35 days are deleted | – |
| Sundays (or «standby») | KV copied into the standby namespaces `dabei-LIC` / `dabei-BOOKS` (changed keys only, ≤ 900 writes a day, counted across every run of the day) | KV |
| Sundays (or «standby») | Standby database emptied and restored from the latest dump | D1 `dabei` |
| Sundays (or «standby») | Standby website (live commit) on Pages `dabei-standby`, standby books Worker `dabei-books-standby` | Pages / Workers |
| Sundays (or «standby») | **Drill:** every table's row count equals the dump, uploads complete, `/`, `/app/`, `/api/config` answer 200, robots.txt blocks search engines (`Disallow: /`) | – |

The standby books Worker needs a workers.dev name on the backup account; the workflow creates one (`dabei-standby`, or that name with a short random suffix if it is taken). The standby URL is printed in the run summary («Standby»).

**Free limits respected:**
- KV: 1,000 writes a day per account. The first fill of the book files can take a few Sundays; the summary says how many keys are left.
- D1: 100,000 rows written a day. The restore is skipped above 90,000 rows, unless «force_restore» is set in an emergency.
- R2: 10 GB storage.
- GitHub Actions minutes: one short run a day.

## Emergency: production account unusable

1. **Run the workflow by hand.** Actions → «Disaster recovery (backup account)» → Run workflow, with standby ✔ and force_restore ✔.
   - This takes the freshest dump if production can still be read. If it cannot, the backup step fails; then run again with standby ✔ only: the restore uses the newest dump already in the bucket.
2. **Tell the students the standby address** (from the run summary) on WhatsApp. Logins work: the accounts are in the restored database. Everyone signs in again, because the standby has its own SECRET.
3. **Move the domain** if the outage will last:
   1. Add `dabeideutsch.com` to the backup account. This moves the nameservers at the registrar; it takes hours up to a day.
   2. Attach the domain to the Pages project `dabei-standby`.
   3. Attach `books.dabeideutsch.com` to the Worker `dabei-books-standby`, and set its `CANONICAL_HOST` / `MAIN_URL` back to the real names.
4. **Set the secrets the standby does not get automatically.** Owner, in the backup account's dashboard; values are never put in the repository:

   | Feature | Secret / setting |
   |---|---|
   | Mail | `RESEND_API_KEY` / `BREVO_API_KEY` / `MAIL_FROM` |
   | Spam check | `TURNSTILE_SECRET` + `TURNSTILE_SITEKEY`, with the standby host added in Turnstile |
   | Google login | `GOOGLE_CLIENT_ID`, with the standby origin added in the Google console |
   | Book PDFs on IDrive | `E2_KEY_ID` / `E2_SECRET` |
   | First admin login | `ADMIN_PASSWORD`; existing admin and trainer accounts come with the database |

   The AI keys stored in the admin settings come with the database.
5. **When production is back,** copy the data written on the standby back (D1 export of the standby → production import). This only happens with the owner's approval, because it overwrites production.

## Rules

- **Production is only read.** The workflow writes only to the backup account. DNS and production settings are not touched.
- **Personal data stays out of the logs.** The repository is public, so the logs show counts and names only, never values or tokens. Dumps live only in the private bucket of the backup account.
- **The schedule runs from `main`.** `main` carries only `dr.yml`; its checkout line names the working branch that holds the tool. When the working branch changes, change that line on `main`.
