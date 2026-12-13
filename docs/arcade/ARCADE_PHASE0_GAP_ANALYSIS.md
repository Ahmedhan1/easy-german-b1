# Dabei Arcade: Phase 0 facts and gap analysis (2026-12-13)

Source: the owner's pack «Dabei Arcade Ultimate Game Development Pack» (21 files) and the Drive folder
`1oJoOTuePciEw13X6xI0xOh56h4jNLXhc`, compared with branch `claude/peaceful-hopper-z1wh4p`.
Facts only. Every item is labelled: Working, Incomplete, Broken, New proposal, or Owner decision.

## 1. Actual stack (inspected, not assumed)
- Site: Cloudflare Pages `dabeideutsch` with `public/_worker.js`. Arcade pages are plain JS, not React or Phaser:
  `public/arcade/{index.html, arcade.js (310 lines), lod.js (569), life.js (457)}`.
- Data: D1 `dabei`. Arcade tables are `arcade_runs`, `arcade_daily`, `arcade_trial` and `arcade_best`.
  Build Your German Life adds `life_state` (versioned) and `life_log` (write-ahead log, idempotency key).
- Media: private R2 `dabei-uploads/arcade/…`, served only to signed-in users who are allowed in (`/arcade/media/…`).
  Media is built by `tools/arcade_build.py` and uploaded by `tools/arcade_r2.sh`.
- Access: Arcade tiers come from the existing packages (`arcadeAccess`). Feature flag `ARCADE_DEFAULT` =
  `enabled:false, staff_only:true`, so students do not see the Arcade until the owner releases it.
- Tests: `arcade_api, arcade_admin, arcade_play, lod_play, lod_all, lod_content, life_api, life_play` run in the
  full regression. `life_perf.js` and `life_load.k6.js` exist for performance and load.
  Every one of these tests passed in the CI regression on `cda8c4fa` (run 49076524507).

## 2. Games: what exists against the pack

| Game | Repository today | Drive folder | State |
|---|---|---|---|
| The Last 60 Seconds | Chapter 1 «Der letzte Zug» only: story, puzzle, 48 voiced lines, 63 media files (`content/arcade/last60/c1.json`) | 707 images for 31 episodes (S01–S07), with production reports and asset status sheets. **No story, German text or puzzles.** | Incomplete (1 of 35) |
| Lie or Die | 35 episode scripts (`content/arcade/lieordie/s0101…s0705.lod`), BIBLE, cast, 2,486 media files, `lod_all` 424/0 and `lod_content` 3,521/0 | 701 images (S01–S07) with status sheets | Working; image set to reconcile |
| Build Your German Life | Vertical slice S01E01 «Die falsche Tür»: 5 scenes, 93 voiced lines, server-side state and save/resume. The documentation says nothing beyond S01E01 is built until the owner reviews the slice | 700 images | Incomplete; owner review of S01E01 is pending |
| Stadtmissionen, Wörterwerkstatt, Hörspuren, Grammatik-Duell, Aussprache-Labor | none | none | New proposal (pack P3) |
| XP, badges, quests, leaderboard | best scores and daily allowance only | n/a | New proposal (pack P4) |

## 3. Drive asset facts (read-only inventory: names, sizes, hashes and reviewer notes from its CSV files)
- 2,318 files: 1,914 images (`webp`, plus 194 `png` for Last 60), 101 CSV and 109 MD production files. No audio and no episode scripts.
- Review status varies: PASS, PASS-with-deviations, and many `GENERATED*` entries that have no recorded visual review.
- **916 of the 1,913 rows say «Licence TO_VERIFY_BEFORE_USE»** (BYGL 361, LOD 223, Last 60 332).
  These look like generated images whose usage terms the reviewer did not confirm.
  The existing asset register (`docs/arcade/ASSETS.md`) records a licence for every shipped file.
  → **Owner decision**: confirm the generator and its commercial-use terms before any of these images ship.

## 4. Gaps, in the pack's priority order
- P0 protect the platform: SYNC-03 fixed and in CI; the release is being deployed now.
  The repository must go back to private (owner action; this session cannot change visibility).
- P1 foundation: shell, catalogue, sessions, server-side scoring, idempotent saves → **existing and tested**
  (Lie or Die and BYGL). A shared content schema and asset manifest exist per game; the pack's `game_manifest`
  schema is not used yet. Gap: one catalogue manifest for all games.
- P2 flagship games:
  - Last 60 needs 34 chapters of original story, puzzles and German text, voiced and QA'd. The Drive images
    cover 31 episodes. This is the largest content gap.
  - BYGL is blocked on the owner's review of S01E01 (by its own handoff rule).
  - Lie or Die: reconcile the 701 Drive images with the 2,486 shipped files and their licences.
- P3/P4: not started (proposals).
- P5 scale: k6 scripts exist. The pack's 10,000-concurrent target needs an isolated staging environment.
  None exists on the free plan without new infrastructure → **Owner decision** (staging Pages project/D1 copy
  on the same free account, or a documented ceiling from local and staged tests).

## 5. Proposed next build slice (no owner decision needed)
Last 60 Seconds, chapter 2, as a complete vertical slice (story, puzzle, German A2 text, voices, scoring, save,
tests), using images whose sheets say PASS once their licence is confirmed. Until then, local development uses
the existing chapter 1 art as placeholders, which the pack allows, and nothing ships.
