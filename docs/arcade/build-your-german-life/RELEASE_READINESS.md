# BUILD YOUR GERMAN LIFE – release readiness

**Decision: NOT ready for students.** S01E01 stays behind the Arcade flag:

- `released.germanlife: []`
- staff only

This is per the handoff: *«Keep the game behind the admin feature flag until all acceptance criteria pass and explicit release approval is provided.»*

## QA acceptance matrix (from the owner's package) – state for S01E01

| Area | Acceptance | State | Evidence / what is missing |
|---|---|---|---|
| Narrative | Season arcs resolve and advance the central mystery | **In progress** | S01E01 seeds the «Room 0» key-tag mystery and the hook to S01E02. The arcs need the other 34 episodes. |
| Economy | No random wipe-out; recovery exists | **Tested** (S01E01) | life_api: money gate, refusal and recovery path; seeded events only. |
| State integrity | Server-authoritative, idempotent, auditable | **Tested** | life_api: idempotency, 5 parallel taps, beat guard, audit log. |
| German CEFR | 8 variants, same facts, appropriate level | **In progress / Blocked** | A/B choice texts and level-based scaffolding exist. Full per-band variants are Planned. **Qualified human review missing.** |
| Audio | Correct scene, speaker, transcript, level | **Tested** (machine) | manifest `audio_s01e01.json`; Whisper 93/93 ≥ 0.8; life_play checks that voice files are requested. Human listening review pending. |
| Visual continuity | Face, wardrobe, proportions stable | **Implemented** | My check against the character bible is in ASSET_QA_REPORT. **Owner visual approval missing.** |
| Accessibility | Keyboard, touch, captions, reduced motion | **Tested** | axe WCAG 2.1 AA with 0 violations on every captured screen, desktop + phone; reduced-motion run; hotspot list alternative. Manual screen-reader pass not done. |
| Save/resume | Survives reload and network interruption | **Tested** | life_play reload in the middle of exploring; life_api new sign-in, same idem retry. |
| Entitlements | Server-verified; direct media URL protected | **Tested** | life_api: guest 403 on episode/pictures; off by default; entry package refused; top package + mission required. |
| Performance | Measured scene/image/audio/save latency | **Tested locally** | PERFORMANCE_AND_LOAD_REPORT (local wrangler, not production hardware). Lighthouse not run. |
| Load | Baseline, ramp, spike, soak, stress, recovery – staging | **Tested locally only. Staging: Blocked** | k6 profile run against the local server. There is no separate staging deployment for the Arcade, and production load tests are forbidden. |
| Legal realism | Fictional labels or official sources | **Tested** | Fictional city, fictional «Taler», «game money» label (life_play). No real office or legal claims in S01E01. |

## What the owner needs to do before release

1. Play S01E01 on the live site as admin or preview (after the next deploy), then approve or reject:
   - the pictures and character continuity;
   - the layout on phone and desktop;
   - the story tone.
2. Have a German teacher review the script:
   - `content/arcade/germanlife/s01e01.py`, or the recap/journal inside the game;
   - the five listed points in GERMAN_QA_REPORT.
3. Decide whether S01E02 onward should go ahead with the same approach.
4. Deliver the S07 pictures (missing on Drive).
5. Explicitly approve the release before `released.germanlife` is set.

## Residual risks

- The pictures are marked `TO_VERIFY_BEFORE_USE` in the owner's own report. The owner said that they are allowed.
- Only two base voices exist (kerstin, thorsten). The characters are differentiated by pitch and speed, not by different speakers.
- CEFR differentiation is partial (see above).
- Load figures come from a 4-CPU container running wrangler locally, not from Cloudflare's network.
