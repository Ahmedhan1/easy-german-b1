# AI AGENT HANDOFF — BUILD YOUR GERMAN LIFE

You are implementing Game 03 of DABEI ARCADE. This is a premium persistent life simulation, not a quiz collection, slideshow, static storybook or generic chatbot.

## Mandatory first actions
1. Read every file in this package.
2. Validate counts: 7 seasons, 35 episodes, 175 scene cards, 700 planned visual assets.
3. Inspect the existing DABEI DEUTSCH/ARCADE repositories, authentication, user IDs, subscriptions, daily mission gate, quotas, database, private media delivery, admin and patterns from Games 1 and 2.
4. Preserve all existing data and functionality. Do not create duplicate authentication or billing.
5. Keep the game behind an owner/admin feature flag. No public release without explicit authorization.

## Creative canon
The Story Bible and Narrative Graph are authoritative. Do not silently rewrite the plot, change character identity, alter season order, invent legal facts or change consequences. Flag gaps. Rheinstadt is fictional. All administrative documents and economic values are simulated and must be labelled fictional. Never imply that gameplay guarantees real immigration, employment, rental, banking or legal outcomes.

## Tool and cost policy
Use free/open-source tools already available. No paid API, paid GPU, paid SaaS, subscription or billing activation without explicit authorization. Verify actual tool availability and licences. Do not claim a connection exists unless tested.

## Visual production
The 700 manifest entries are planned prompts, not existing images. Start with 20 real assets for S1E1. Create approved character reference sheets first. Keep recurring identities, wardrobe, proportions and palette consistent. Do not bake important readable text into generated images. Record asset ID, prompt, model/version, provenance/licence, dimensions, storage key, scene mapping and approval state. Do not generate all 700 before vertical-slice approval.

## Gameplay systems
Implement time blocks, fictional money, recurring expenses, energy, stress/confidence as game-only values, housing, employment, relationships, inventory, document checklist, deadlines, controlled event scheduler, clues, story flags, journal, learning recap and season epilogues. All meaningful choices need explicit state changes or acknowledged narrative consequences. No arbitrary random punishment. Critical paths require recovery. Random events must be seeded for reproducible QA.

## German
Support A1.1–B2.2. Keep facts and outcomes identical across levels; adapt complexity, scaffolding, speed and hints. Do not mechanically translate. Require human German review before release. Every audio file maps to exact scene, speaker and level, with captions and transcript.

## First milestone: S1E1 vertical slice
Build five playable scenes with real artwork, character continuity, hotspots, dialogue branch, practical choice with visible trade-offs, German content/audio, save/resume, journal, learning recap, responsive mobile/desktop UI, server-side entitlement and daily mission gating, automated E2E and accessibility tests.

Do not build all 35 episodes before the vertical slice is reviewed.

## QA
Run unit, integration, Playwright E2E, accessibility, visual, security, performance and staging load tests. Include baseline/ramp/spike/soak/stress/recovery in staging only. Do not run destructive tests on production. Provide raw logs, screenshots, traces, commit SHAs, measured percentiles and residual risks. Never say tested merely because code compiles.

## Required reports
Create:
- `docs/arcade/build-your-german-life/IMPLEMENTATION_STATUS.md`
- `ASSET_QA_REPORT.md`
- `GERMAN_QA_REPORT.md`
- `BRANCH_COVERAGE_REPORT.md`
- `PERFORMANCE_AND_LOAD_REPORT.md`
- `RELEASE_READINESS.md`

Label every item Planned / In progress / Implemented / Tested / Verified in staging / Verified in production / Blocked.

## Start
Begin with a non-destructive audit and S1E1 vertical slice. Do not claim the full game is complete after one episode. Preserve the current platform and user data.
