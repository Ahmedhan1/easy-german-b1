# Agent handoff: community, daily reading and rewards

Update this file after every milestone. A new agent continues from the latest pushed commit and this file. It does not need
the chat history.

## State (2026-12-16, UTC)

- Repository `ahmedhan1/easy-german-b1`, branch `claude/peaceful-hopper-z1wh4p`. No PR (the owner has not asked for one).
- Production: unchanged by this package. Nothing is deployed, migrated or switched on.
- Done: Phase 0. See `AUDIT.md`, `DECISIONS.md`, `ROADMAP.md` and `RISKS_AND_APPROVALS.md`.
- In progress: **M1 reading core** (Worker module `readTables` … `rdActive` and the routes `/api/me/reading*`,
  `/api/me/vocab*`, `/api/me/xp` and `/api/admin/reading`; client `public/app/reading.js`; test `tests/reading.js`;
  migration `migrations/0014_reading.sql`).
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

1. Finish M1: run `tests/reading.js` and fix any failures, add it to `full_check.sh`, `durations.tsv` and
   `tests/README.md`, run the fast check, commit and push.
2. M2 (my words is mostly done in M1): flash-card polish, collections.
3. M3 pipeline: source registry (Wikipedia, Wikinews), briefs, generation, checks, drafts, the daily lock `reading_runs`, and
   the admin pipeline page. Tests run under AI_MOCK.
4. M4 images, M5 knowledge centre, M6–M7 community, M8 rewards, M9 analytics and the regression.

## Pending owner decisions

See `RISKS_AND_APPROVALS.md` (A1–A10). Do not deploy, migrate production, turn the flags on in production, or add rewards
that touch packages without the owner.
