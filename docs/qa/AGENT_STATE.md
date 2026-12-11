# QA agent state

Updated 2026-12-11. Brief: owner's "Comprehensive QA & full system repair" (phases 1–10). Rules: one agent, no arcade work, no Stripe/payment changes, no production writes, never weaken tests.

## Done
- PR #8 CI blockers fixed (f4204da4, e0676d84); CI run 48754839597: audit2/audit97b/clickall/tour PASS; audit97 + bookvideos fixed after (not re-run: GitHub billing blocks Actions).
- Phase 1 docs: SYSTEM_INVENTORY, CRITICAL_USER_JOURNEYS, TEST_ENVIRONMENT, EXAM_NAVIGATION_STATE_MODEL.
- Phase 3: `tests/audio_refs.mjs` (33 checks, in full_check) — all exam/listening sentences recorded, no shared recordings, data well formed. `tools/exam_audio_qa.py` (Whisper) running over 1,378 recordings.
- Phase 4: level exam EX-01..04 fixed + `tests/levelexam.js` (29 checks, in full_check). mockexam 47/47, e2e3 clean.
- Phase 2 (code only): BA-01 content-hashed book sprite names, BA-02 stop book audio on page change.

## Next
1. Finish Whisper run → `GOETHE_AUDIO_MAPPING_AUDIT.csv`; listen to flagged short clips.
2. Books with real data (needs CLOUDFLARE_API_TOKEN or CI): book audio inventory per band/chapter, playback tests.
3. Owner decisions: EX-05 server-side exam time (schema change), EX-06 Tom's voice.
4. Phases 5–10: visual asset audit with screenshots (tour.js gives 198), axe/Lighthouse, security review, performance numbers, MASTER_QA_REPORT.

## Blockers
- GitHub Actions billing (owner). No Cloudflare token in this session (books data).

## Paths
docs/qa/ · 10_platform/tests/{audio_refs.mjs,levelexam.js} · 10_platform/tools/exam_audio_qa.py · 12_ops/check/full_check.sh
