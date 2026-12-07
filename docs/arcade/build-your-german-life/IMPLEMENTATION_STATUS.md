# BUILD YOUR GERMAN LIFE – implementation status

Game 03 of Dabei Arcade. A persistent life simulation in fictional Rheinstadt, played in German (A1.1 → B2.2).
The canon is the owner's package in [`package/`](package/), which includes the Story Bible, Narrative Graph, asset manifest, character bible, state schema and QA matrix.

**Scope of this milestone:** the audit, plus the vertical slice **S01E01 «Die falsche Tür / The Wrong Door»**.
As the handoff asks, nothing beyond S01E01 is built until the owner has reviewed the slice.

Labels used: **Planned / In progress / Implemented / Tested / Verified in staging / Verified in production / Blocked**.
«Tested» means an automated test ran and passed on the local copy of the site (wrangler pages dev with local D1 and R2). The commands and output are in [Evidence](#evidence).

## 1. Audit of the existing platform (non-destructive)

| Item | Finding | Status |
|---|---|---|
| Sign-in / user ids | One account system (`users`, session cookie). Game 3 reuses it. No new auth. | Implemented |
| Subscriptions / packages | Arcade tiers come from the existing package (`arcadeAccess`). Game 3 (`germanlife`) is only in the top tier (ziel/komplett) and in no lower tier. | Tested (life_api) |
| Daily mission gate + allowance | Enforced at the existing `/api/me/arcade/start`. Every Game 3 action needs an open session, otherwise 409 `session`. | Tested |
| Feature flag | `ARCADE_DEFAULT`: `enabled:false`, `staff_only:true`, `released.germanlife: []`. Students cannot see the game until the owner releases it. | Tested |
| Private media | `/arcade/media/germanlife/…` is served from private R2 (`UPLOADS`) only to signed-in users who are allowed in. Guests get 403. Files named `key*` are refused. Media is not in the public repo. | Tested |
| Games 1 and 2 | Unchanged. The arcade_play (54/0) and lod_play (90/0) test suites still pass. | Tested |
| Data | Only new tables are added (`life_state`, `life_log`). No existing table is altered and no rows are deleted. | Implemented |
| Paid services | None. Tools used: Piper (offline TTS), SoX, ffmpeg, faster-whisper, Pillow, Playwright and axe-core. | Implemented |

## 2. Vertical slice S01E01

| Requirement (handoff / QA matrix) | What exists | Status |
|---|---|---|
| Five playable scenes with real artwork | SC01 arrival → SC05 hook. 24 beats, 20 of the owner's pictures, every picture used at least once. | Tested |
| Character continuity | Lina, Jonas, Frau Neumann and Amira come from the owner's reference-matched set. I compared them against `CHARACTER_BIBLE.csv` (see ASSET_QA_REPORT). | Implemented. The owner has not reviewed them yet. |
| Hotspots | Optional hotspot (bells) on the house. In the hallway, 5 hotspots of which 3 are needed to continue. Each has a list alternative for keyboard and screen readers, a 44 px minimum size, and names rendered in HTML (no text baked into pictures). | Tested |
| Dialogue branch | 3 talks (Lina ×2, Jonas) plus a phone call or kiosk depending on route. Choices can be clarification options («Wie bitte? Langsamer, bitte.») that keep the talk going. Each choice has a voiced model sentence. Relationship effects are logged. | Tested |
| Practical choice with visible trade-offs | 4 options: call Frau Neumann / wait in the yard / kiosk / locksmith. Every card shows its state changes before you choose, then asks you to confirm. Lina staying changes the yard option. | Tested |
| Simulation state (server-authoritative) | Day, time block (0–3), fictional money (Taler, in cents, never below 0), energy, stress, confidence, relationships (−10..10), flags, clues, inventory, checklist, deadlines, housing, employment, journal and learned phrases. | Tested |
| Seeded events | mulberry32 seeded from the user and the episode. The kiosk offer (2,90 instead of 3,80) is identical for the same user every time, so QA can reproduce it. | Tested |
| No random wipe-out / recovery | Unaffordable choices are refused and the money is unchanged. Another option stays open. There is no game-over. | Tested |
| Save / resume | Every action is saved on the server (version check, write-ahead log row = idempotency key). The game survives a reload, a new sign-in, a retry with the same key after a network loss, and double taps (5 parallel taps → exactly 1 applied). | Tested |
| Audit trail | `life_log` stores every accepted action with its state delta. | Tested |
| German content + audio | 93 voiced lines (Piper kerstin/thorsten, shaped per character). Captions are marked `lang=de`, with Arabic/English translation, replay and speed control. | Tested (Whisper QA 93/93 ≥ 0.8). Human German review is pending. |
| Journal, people, map, tasks, wallet | Panels in the HUD. Money is labelled fictional everywhere. | Tested |
| Learning recap | Decisions, phrases learned, journal, relationship changes and the next-episode hook. | Tested |
| Responsive mobile / desktop | Desktop: picture with cinema-style subtitle panel. Phone: stacked 4:3 picture with a focal-point crop per picture. Arabic RTL UI with German kept LTR. | Tested (Playwright desktop + Pixel-class phone) |
| Accessibility | axe WCAG 2.1 AA on every captured screen, keyboard path, reduced motion (no camera moves), captions. | Tested (axe 0 violations) |
| Ambience / sound | Procedural WebAudio room tone and street ambience (no files, no licence questions). | Implemented. Manual listening check only. |
| CEFR levels A1.1–B2.2 | The level is saved with the life. B1+ shows harder choice wording (`de_b`). B2 hides captions by default. Speed, hints and translation follow the level. | **In progress.** Full per-level text variants for all lines are Planned. |
| Recurring expenses | Rent (310 Taler/month) is in the state. Charging it on day rollover is not used in S01E01, which happens on one day. | Planned (S01E02+) |
| Episode epilogues / season arcs | Hook to S01E02 «Ein Zimmer für dich» is in place. | Planned beyond S01E01 |
| Admin reset | `POST /api/me/arcade/life/reset` works only for the preview account (staff testing). | Tested |
| Release | Behind the flag. Not released to students. | **Blocked: needs owner approval** |

## 3. Remaining 34 episodes

| Item | Status |
|---|---|
| Pictures S01–S06 (594 delivered by the owner on Drive, 19–20 per episode) | Delivered by the owner. Not processed (waiting on S01E01 review). |
| Pictures S07 | **Blocked.** Not delivered yet (the Drive folder has S01–S06 only). |
| Scripts, voices and builds S01E02 … S07E05 | Planned. The builder (`tools/life_build.py`) and engine are generic: one script file per episode. |

## 4. Files

- Engine (server): `10_platform/public/_worker.js`, the life* functions and the `/api/me/arcade/life*` routes.
- Player: `10_platform/public/arcade/life.js` and `life.css`. Hub card in `arcade.js`.
- Episode script: `10_platform/content/arcade/germanlife/s01e01.py`. Voices: `cast.json`.
- Builder: `10_platform/tools/life_build.py`. Output: `10_platform/arcade_media/germanlife/s01e01/` (private, uploaded to R2).
- Provenance: `content/arcade/germanlife/assets_s01e01.json` (pictures) and `audio_s01e01.json` (voice manifest).
- Tests: `tests/life_api.js`, `tests/life_play.js`, `tests/life_perf.js`. The first two are part of `12_ops/check/full_check.sh`.

## Evidence

| What | Command | Result | Raw output |
|---|---|---|---|
| Server / simulation / entitlement tests | `node tests/life_api.js` | **113 passed, 0 failed** | run log in the CI artefact `full_check` |
| Browser E2E desktop + phone + axe | `node tests/life_play.js` | **116 passed, 0 failed** | screenshots in [`../evidence/life/`](../evidence/life/) |
| Voice QA (Whisper) | `tools/life_build.py s01e01 --src …` | 93/93 ≥ 0.8, mean 0.952 | [`../evidence/life/voice_qa_s01e01.txt`](../evidence/life/voice_qa_s01e01.txt) |
| Latency (local) | `node tests/life_perf.js` | see PERFORMANCE_AND_LOAD_REPORT | [`../evidence/life/perf_local.txt`](../evidence/life/perf_local.txt) |
| Games 1 + 2 not broken | `node tests/arcade_play.js`, `node tests/lod_play.js` | 54/0, 90/0 | – |
