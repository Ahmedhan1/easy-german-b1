# Project status (2026-12-16, UTC)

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

## Production release

| | |
|---|---|
| Deployed commit | `fb3c68c0aeb24227382a0e38f4b9c80100e68e15` (branch `claude/peaceful-hopper-z1wh4p`) |
| Workflow | Check and deploy run 49833886312 (deploy = both), finished 17:58 UTC: plan, check 1–4, gate, deploy all success |
| Books Worker `easygerman-a1` | version `ba6b6817-4583-46ed-95f4-7eb9d6aac995`, live at 100 % (checked by the deploy job with wrangler) |
| Pages `easydeutsch` (books mirror) | deployment `b46b8109-f4cc-4d98-b43e-7df749245a28`, commit fb3c68c |
| Pages `dabeideutsch` (website) | deployment `d909f0b1-bfbb-4186-83f5-7f6efefcfe45`, commit fb3c68c |
| Rollback targets (live before) | Worker `6d7d6d11-1dca-4f91-9faa-631ae907a456`, Pages dabeideutsch `74199579…`, easydeutsch `2c853e08…` (full ids in the run's step summary); `rollback.yml` |

What the release contains (c83377fa..fb3c68c0): Train to Hire wording B1–C1, CLS fix on the placement page, Learning Path,
Mastery course (80 % gating on the server, locked lesson stubs), Daily Reading M1 + M3 (behind flags, off), stricter placement
decision (Goethe/telc-style, conservative; the A2 writing fix), placement review rules, Kiez-Kurier test robot fix.

## Migrations

- 0013 (course) and 0014 (reading): not applied with wrangler. The Worker creates the tables lazily on first use
  (`courseTables`, `readTables`, `rdPipeTables`, `CREATE TABLE IF NOT EXISTS`; `slots.week` via ALTER with catch). Reviewed;
  fresh install and order checked locally; lazy creation on a production-like copy kept every row count.
- 0012: not applied, not approved.

## Feature flags in production

Daily Reading `enabled`, `auto` (automatic publishing) and `daily` (daily article run) default to **off** (`rdCfg`). This release
turns nothing on. They stay off until the owner approves activation. Arcade stays staff preview.

## Test results

CI run 49833886312 on fb3c68c0 (GitHub Actions): shard 1 34/34, shard 2 29/29, shard 3 30/30, shard 4 30/30. No Cloudflare
401 in any shard (the 401 of run 49800005923 shard 2 came after a minute of successful KV reads; not seen again).
Deploy job live checks: books-only 21/21, full 44/44.

Earlier run 49800005923 on 27e7b690: shard 1 failed on a real placement defect (a 56-word A2 email measured against the B1
length → A1+), fixed in fb3c68c0 with a unit case proven by reverting the fix; shard 2 401; nothing deployed.

Production checks after the deploy, read-only, as a visitor (from the session, not CI):
- `verify_live.sh fb3c68c0 (NO_DEPLOY_LIST=1)`: 41/41.
- Release checks (scratch `live_new.sh`): 29/29 – test/score.js, test.js, bank.js, app/learn.js, app/reading.js,
  admin/reading.js, admin/index.html byte-identical to `git show fb3c68c0:10_platform/public/…`; placement fix and mastery
  helper live; every `/api/me*` and `/api/admin/*` route of this release gives a visitor exactly 401 `{ok:false}`.
- `tests/live_smoke.js` (updated in 98c312d4: subscribers-only learn/*.json must give a visitor exactly 403 + no-store,
  teaser files 200 without answer keys, new voice.json kinds): 93 passed, 1 failed. The failure is real: the books CSP
  blocks the Cloudflare Analytics beacon (console error in en/ar/de). Fixed in 98c312d4 (books worker CSP + bookshadow
  assertion); **not live until the next CI + deploy run, which needs the owner's go**.
- **Student and admin production tests: NOT RUN** (no test credentials; admin login needs Turnstile). The script is ready
  (`live_auth_smoke.js`, GET-only; locally 26/26 with no change in any of 42 tables).

Local regression on fb3c68c0 / 27e7b690 (local server, not CI): all suites listed in docs/social_reading/AGENT_HANDOFF.md.

## After the release (branch only, NOT deployed)

Global Transformation Pack, step 01 (`docs/transformation/GT_PHASE_REPORT_01.md`): interview room phase chip, waveform and
interrupt button (0e9c4a9c); game fixes, background pause and readable door signs (adbcb537); Arabic counters in games
and app (30e061d5 + this step). Local evidence only. Production unchanged (fb3c68c0).

External Arabic audit (18 findings), response in `docs/transformation/AUDIT_AR_1_RESPONSE.md` (8245f8c9, ce10f01b):
homework upload ownership + points after insert, atomic session booking, interview feedback opt-in (per-account
choices, «n of N assessed»), Kurier colour key order, real voice check in lod_play, roles.js restore in finally,
migrations replay check in the fast gate. Duplicate periodic-test items: patch ready outside the repo (paid content,
public repo). Local evidence only; not deployed.

## Open

- CI + deploy of 56e2998d (run 49981218125, approved) in progress; the audit fixes after it need another approved deploy.
- Audit owner decisions: repository privacy, interview recording retention (R2 lifecycle + privacy.html), Train to Hire «C1» wording.
- Authenticated student/admin production smoke: NOT RUN; needs a dedicated test account and an admin session from the owner.
- Repository privacy: read-only report `docs/ops/REPO_PRIVACY_REPORT.md` (Actions minutes, Cloudflare tokens, the
  dabei-deutsch mirror's own deploy workflows and token, owner checks). Visibility unchanged; owner decides.
- Daily Reading: audit `docs/social_reading/DAILY_READING_AUDIT.md`: gaps G1 licence allowlist, G4 vocabulary-level
  CEFR check, G6 independent quiz check, G8 images (M4 not built); a staging-only e2e test is prepared, not run. Flags
  enabled/auto/daily stay off in production.
- Community: `docs/social_reading/COMMUNITY_PLAN.md`: only messages, the leaderboard, reports and XP exist; plan C0–C7
  behind a flag that is off by default, additive tables only, rollback by the flag. Needs owner decision A6 (moderation).
- Roadmap: Daily Reading automation (A3 Wikimedia contact), My Words, M4 images, M6–M7, M8 rewards (flags off).
