# Project status (2026-12-16, UTC)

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
- `tests/live_smoke.js`: OUT OF DATE – expects `learn/*.json` to be public (they are subscribers-only: 403, correct) and
  crashes on the current voice.json format. To be updated.
- **Student and admin production tests: NOT RUN** (no test credentials; admin login needs Turnstile). The script is ready
  (`live_auth_smoke.js`, GET-only; locally 26/26 with no change in any of 42 tables).

Local regression on fb3c68c0 / 27e7b690 (local server, not CI): all suites listed in docs/social_reading/AGENT_HANDOFF.md.

## Open

- Update `tests/live_smoke.js`; add the authenticated smoke script to the repo once the owner provides a test account.
- Repository privacy: prepare the change (Actions minutes on a private repo, collaborators, the dabei-deutsch mirror); owner decides.
- Roadmap: Daily Reading automation (A3 Wikimedia contact), five articles a day, My Words, editorial images (M4),
  community/profiles (M6–M7), gamification/rewards (M8, flags off).
