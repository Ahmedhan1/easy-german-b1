# Agent handoff: community, daily reading and rewards

Update this file after every milestone. A new agent continues from the latest pushed commit and this file. It does not need
the chat history.

## Handover 2026-12-17 (work in flight)

- **Deploy run 50011894204** (commit 9371b5fa: audit fixes, exam duplicates replaced): checks were running at handover. `deploy.yml` verifies the live site itself and **rolls back automatically** if verification fails. Check the result in Actions → «Check and deploy». It is not verified live by me.
- **Disaster recovery** (`docs/ops/DR_RUNBOOK.md`):
  - Run 1 failed on my KV check (fixed); run 2 failed on the book-files size (fixed: dumps in 48 MB parts).
  - **Run 3 (50019208848, commit e5084193)** was running at handover. Its result is not known to me.
  - If it fails: open the log, fix `12_ops/dr/dr.mjs`, then run «Disaster recovery (backup account)» again from the branch with standby ✔ and books ✔.
  - Already created on the backup account: buckets `dabei-dr` and `dabei-uploads`, D1 `dabei`, KV `dabei-LIC` / `dabei-BOOKS`, Pages `dabei-standby` (https://dabei-standby.pages.dev).
  - The production database dump worked (35 tables, 415 rows), and so did the licences (101 keys).
- **Queued after it: deploy run 50021496258 (commit 91a181d7)**, which also brings the new call-centre field. It starts by itself when the first run ends, with the same automatic checks and rollback.
- **Daily DR schedule is now on `main`** (commit 627d6782, the workflow file only). It runs every day at 01:23 UTC and takes the tool from this branch. If the branch is deleted or renamed, change the `ref` in the workflow's first checkout step.
- **House of Jobs**, built on job German:
  - Fields: call centre / customer service (new: 3 dialogues + a system-note task), hotel, nursing, logistics, and the other existing fields.
  - Next steps: more dialogues per field, recorded voices for the new dialogues, and a «House of Jobs» landing title, which needs the owner's wording.

## State (2026-12-16, UTC)

- Repository `ahmedhan1/easy-german-b1`, branch `claude/peaceful-hopper-z1wh4p`. No PR (the owner has not asked for one).
- Production: **deployed in fb3c68c0** (run 49833886312, 2026-12-16 17:58 UTC; see `PROJECT_STATUS.md` for versions and
  rollback targets). Tables 0013/0014 are created lazily by the Worker; 0012 not applied. The reading flags `enabled`,
  `auto` and `daily` are **off** in production and stay off until the owner approves activation.
- Verified on production as a visitor only (41/41 + 29/29). Student/admin production tests: **NOT RUN** (no credentials).
- Release fixes this round: placement A2 writing measured against the A2 length (fb3c68c0); Kiez-Kurier test robot dodges
  cones during the pause after a door (d9d5c4da); mastery locked-card counts (8686b5be).
- Done: Phase 0. See `AUDIT.md`, `DECISIONS.md`, `ROADMAP.md` and `RISKS_AND_APPROVALS.md`.
- Done: **M1 reading core** (Worker module `readTables` … `rdActive` and the routes `/api/me/reading*`, `/api/me/vocab*`,
  `/api/me/xp` and `/api/admin/reading`; client `public/app/reading.js`; test `tests/reading.js`, 73 checks, local only;
  migration `migrations/0014_reading.sql`, not applied in production). Mutation-proved: lifecycle boundary, XP replay, and
  account deletion (reading and course data are now deleted with a test account).
- Done: **M3 pipeline, manual-source version** (`rdPipeTables` … `rdRun` in the Worker; admin actions `brief`, `skip`, `run` and
  `GET /api/admin/reading?briefs=1`; lazy daily run on the first student visit when `settings.reading.daily` is on; admin page
  `public/admin/reading.js`; test `tests/reading_pipeline.js`, 46 checks, local only). Briefs are entered by an editor;
  fetching from Wikipedia/Wikinews automatically waits for owner decision A3 (the API contact). `auto` and `daily` default to off.
- Lesson learnt: do not change `public/_worker.js` with `sed -i` or `cp` while the local server runs. The file watcher stops
  reloading and the server keeps the old code; edit in place (Python write) or restart the server.
- The flag `settings.reading.enabled` defaults to **off**. While it is off, students see no tab and the API answers 403. Staff
  and preview accounts can always open it.

## How to run

```
cd /home/user/easy-german-b1
NODE_PATH=$(npm root -g) bash 12_ops/check/full_check.sh --no-books --hold     # local site on :8788 (own D1/R2/KV)
cd 10_platform && node tests/reading.js                                         # milestone-1 test (switches the flag on and back)
NODE_PATH=$(npm root -g) bash 12_ops/check/fast_check.sh                        # before every commit
python3 tools/stamp_assets.py                                                   # after changing public JS/CSS/HTML
```

## External services and credentials (names only)

- Text generation: the existing `GROQ_API_KEY`, `OPENROUTER_API_KEY` and `GEMINI_API_KEY` (free tiers), plus the Workers AI
  binding `AI`. Nothing new.
- Images (M4): the Workers AI binding `AI` (FLUX schnell) within the existing neuron cap. Whether it is attached in
  production is open (A4).
- Wikimedia API (M3): the owner must choose the User-Agent contact (A3).

## Next exact steps

0. Done: `tests/live_smoke.js` updated (98c312d4). Books CSP fix waits for a deploy (owner's go).
   Transformation pack step 01 done (`docs/transformation/GT_PHASE_REPORT_01.md`); next pack phase needs the owner's choice.
   Audits: `DAILY_READING_AUDIT.md` (close G1, G6, G4, then G8, each test-first) and `COMMUNITY_PLAN.md` (C0–C7).
1. M2 (my words is mostly done in M1): flash-card polish, collections.
2. M3 rest: automatic briefs from Wikipedia/Wikinews once A3 is decided (source registry, licence fields filled from the API).
3. M4 images, M5 knowledge centre, M6–M7 community, M8 rewards, M9 analytics and the regression.

## Pending owner decisions

See `RISKS_AND_APPROVALS.md` (A1–A10). Do not deploy, migrate production, turn the flags on in production, or add rewards
that touch packages without the owner.

## 2026-12-17 – external audit AR-1
Fixes 8245f8c9 + ce10f01b, see docs/transformation/AUDIT_AR_1_RESPONSE.md. New tests: tests/hw_integrity.js,
tests/booking_atomic.js (full_check), tests/migrations_replay.mjs (fast gate). Interview tests tick `#ivAI` where uploads
are expected. Exam-repeat patch is kept outside the repo until it is private.
