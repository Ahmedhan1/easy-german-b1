# Database integrity report

Date: 2026-12-12. Database: D1 `dabei` (site and books progress). Tool: `12_ops/check/db_integrity.py`.

The script is **read-only**: it runs only `SELECT` statements and refuses anything else. It reports counts only, never names, e-mails, phone numbers or texts. No production data was changed or deleted. Destructive tests (deleting students, double hand-ins, races) ran only on the **local** test copy (`10_platform/.wrangler/state`), inside the regression tests.

## 1. Production: 31 checks, 0 failed

Evidence: `docs/audit/evidence/db_integrity_production.tsv`, run against production on 2026-12-12.

| Group | Checks | Result |
|---|---|---|
| Orphans (rows whose user / slot / assignment / file is missing) | enrollments, submissions (user and assignment), bookings, certificates, exam results, messages, points, downloads, learn progress, shop orders, PDF grants, arcade runs | **0** everywhere |
| Duplicates | e-mail (case-insensitive), Google account, two active plans per student, two open exam attempts per level | **0** |
| Broken values | enrollment ends before it starts; `levels`, learn progress and book progress that are not valid JSON | **0** |
| Bookings | more active bookings than places; `slots.booked` differing from the real count | **0 / 0** |
| Trainer links | student linked to a missing or non-trainer account | **0** |
| Volume (information) | 18 accounts, 10 active plans, 29 book progress copies (licence × book), 0 stale e-mail links | — |
| Exam attempts | table `exam_attempts` does not exist yet in production (the live code predates it) | no attempt can be lost by the release |

## 2. Schema: production vs. the release

`wrangler d1 export --no-data` (schema only, read-only) compared with `schema.sql` plus the migrations, which the local test database is built from:

| Table / column | Production now | Release code | Compatible? |
|---|---|---|---|
| `exam_attempts` (+ index `exam_attempts_open`) | missing | `CREATE TABLE IF NOT EXISTS` at the first exam request (`attemptTable`); migration `0011_exam_attempts.sql` has the same columns | yes, additive |
| `arcade_best`, `life_state`, `life_log` | missing | `CREATE TABLE IF NOT EXISTS` on first use | yes, additive |
| `arcade_runs.srv` | missing | `ALTER TABLE arcade_runs ADD COLUMN srv TEXT` (an error is ignored when it already exists) | yes, additive |
| `packages` | present (legacy) | not used (`packages2`) | untouched |
| every other table and column | — | identical | yes |

The local test database starts **without** the lazily created tables and without `srv`, just like production. So the lazy creation path runs in every regression (arcade, life, exam tests). No table or column is renamed, dropped or retyped.

`book_progress` gets no new column. The new `who` value (SYNC-01) is computed for each request and only returned, never stored.

## 3. Rollback

- **Code:** redeploy the previous production commit `2adaf13b81` to both Pages projects and the books Worker (see `DEPLOYMENT_REPORT.md`). The old code ignores the new tables and the `srv` column.
- **Data:** nothing to undo. Rows written by the new code in `exam_attempts`, `arcade_best`, `life_*` stay and are ignored by the old code. Book progress keeps the same format; a copy tagged with `_who` is read by the old book app as an ordinary field.
- **Backup:** Cloudflare D1 Time Travel restores the database to any minute of the last 30 days (`wrangler d1 time-travel restore dabei --timestamp …`). Use it only on the owner's decision; the release does not need it.

## 4. Local checks

The same 31 checks run against the local test database with `python3 12_ops/check/db_integrity.py --local --plat <10_platform>`. The results after the full regression are in `TEST_EXECUTION_REPORT.md`.

## Limits

- D1 enforces no foreign keys (SQLite `PRAGMA foreign_keys` is off in D1). Integrity therefore depends on the code paths (student delete removes or keeps rows on purpose) and on this check. Certificates and shop orders of deleted accounts are **kept on purpose** (verifiable certificates, accounting), so those checks only report and do not fail.
- Licences live in KV `LIC`, not in D1. Licence keys in `book_progress` and `users.lic_key` were not cross-checked against KV in this run.
