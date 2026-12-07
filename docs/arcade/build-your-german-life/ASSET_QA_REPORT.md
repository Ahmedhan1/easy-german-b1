# BUILD YOUR GERMAN LIFE – asset QA report (S01E01)

## Pictures – 20 of 20 used

Source: the owner's Drive folder «BUILD YOUR GERMAN LIFE», files `BYGL_S01_E01_*.webp`.
The owner's own `ASSET_STATUS_S01E01.csv` and production report came with them.
Every file is recorded in `10_platform/content/arcade/germanlife/assets_s01e01.json` with:

- Drive file id (20/20),
- sha256 of the original,
- size,
- owner status and review note,
- focal point for the phone crop,
- the beats that use it.

The build makes two sizes: 1600 px (desktop) and 800 px (phones / slow lines), WebP.
Originals total 6.3 MB; the web copies total 2.0 MB.
The files are served only from private R2 behind sign-in and the Arcade gate. Guests get 403 (tested).

**Licence / provenance.** The owner stated that they generated these pictures and that they may be used.
Their own generation report still marks each one `TO_VERIFY_BEFORE_USE`.
That flag is carried into the provenance file, and every picture is listed as **«pending owner visual review»**.
No picture is released to students before that review (the game stays behind the flag).

**Text in pictures.** None of the pictures carries readable text. Anything readable is drawn in HTML on top, so it can be translated and read by screen readers:

- the names on the mailboxes,
- the «0» on the key tag,
- the map and checklist labels.

Tested by `life_play.js` («names on the mailboxes are HTML», «overlay reads 0»).

**Continuity check (my review against `CHARACTER_BIBLE.csv`, on the contact sheets of every screen):**

| Character | Bible | In the pictures | Result |
|---|---|---|---|
| Lina Weber | short dark-blond hair, mustard scarf, navy coat, canvas tote | same in ACT_01, ACT_03, CHAR_01 | consistent |
| Jonas Richter | curly brown hair, green overshirt, headphones | same in ACT_02, CHAR_02 | consistent |
| Frau Neumann | silver bob, burgundy cardigan, glasses, key ring | same in CHAR_03 | consistent |
| Amira Haddad | dark curly hair, rust jacket, sketchbook | CHAR_04 (contacts only, «locked» until a later episode) | consistent |

Deviations reported by the owner's own QA:

- 5 pictures are center-crops from 1920×1280 to 16:9 (`PASS-with-deviations`).
- 2 were regenerated (`GENERATED_V2_FIXED`: stairwell, hall).

On the phone, each picture uses a hand-set focal point, so faces and keys stay in frame (screenshots `mobile_*`).

| Asset | Original | Web 1600 / 800 (KB) | Owner status | Used in (beats) | Owner review note | Approval |
|---|---|---|---|---|---|---|
| `BYGL_S01_E01_ACT_01` | 2048x1152 | 76 / 23 | Generated - PASS | meetlina | Arrival with Lina; matches ref; TO_VERIFY_BEFORE_USE | Generated · Implemented · pending owner |
| `BYGL_S01_E01_ACT_02` | 2048x1152 | 60 / 20 | Generated - PASS | jonas | Jonas at stairwell; matches ref; TO_VERIFY_BEFORE_USE | Generated · Implemented · pending owner |
| `BYGL_S01_E01_ACT_03` | 2048x1152 | 63 / 19 | Generated - PASS | knock | Lina knocking wrong door; matches ref; TO_VERIFY_BEFORE_USE | Generated · Implemented · pending owner |
| `BYGL_S01_E01_CHAR_01` | 1920x1080 | 59 / 18 | Generated - PASS-with-deviations | keyinside, linagoal, contacts | Lina Weber; native 1920x1280 center-cropped to 1920x1080; no readable text; TO_VERIFY_BEFORE_USE | Generated · Implemented · pending owner |
| `BYGL_S01_E01_CHAR_02` | 2048x1152 | 60 / 18 | Generated - PASS | jonastalk, contacts | Jonas Richter; no readable text; TO_VERIFY_BEFORE_USE | Generated · Implemented · pending owner |
| `BYGL_S01_E01_CHAR_03` | 2048x1152 | 82 / 25 | Generated - PASS | neumann, decide, phone, contacts | Frau Neumann; no readable text; TO_VERIFY_BEFORE_USE | Generated · Implemented · pending owner |
| `BYGL_S01_E01_CHAR_04` | 2048x1152 | 68 / 21 | Generated - PASS | contacts | Amira Haddad; no readable text; TO_VERIFY_BEFORE_USE | Generated · Implemented · pending owner |
| `BYGL_S01_E01_CINE_01` | 2048x1152 | 96 / 30 | GENERATED_V2_FIXED | stairs | V2 FIXED: regen as modest older stairwell low-angle suitcase; worn stone steps, plain metal railing, scuffed walls, warm dim light; verified no faces, no readable text/numbers/logos, not palatial; 16:9. | Generated · Implemented · pending owner |
| `BYGL_S01_E01_CINE_02` | 1920x1080 | 35 / 9 | Generated - PASS-with-deviations | hook, recap | Door ajar motif; native 1920x1280 center-cropped to 1920x1080; TO_VERIFY_BEFORE_USE | Generated · Implemented · pending owner |
| `BYGL_S01_E01_ENV_01` | 1920x1080 | 165 / 50 | Generated - PASS-with-deviations | house, kiosk_back | Building exterior; native 1920x1280 center-cropped to 1920x1080; no readable text; TO_VERIFY_BEFORE_USE | Generated · Implemented · pending owner |
| `BYGL_S01_E01_ENV_02` | 2048x1152 | 83 / 23 | Generated - PASS | corridor, decide | Corridor with blank door plates; no readable text; TO_VERIFY_BEFORE_USE | Generated · Implemented · pending owner |
| `BYGL_S01_E01_ENV_03` | 2048x1152 | 110 / 30 | GENERATED_V2_FIXED | hall, explore | V2 FIXED: regen as worn lived-in older hall; scuffed plaster, worn wooden doors, blank unlabeled mailboxes, dim warm light; verified no people, no readable text/numbers/logos; 16:9. Note: reads heavily worn/dilapidated rather than lightly lived-in. | Generated · Implemented · pending owner |
| `BYGL_S01_E01_ENV_04` | 2048x1152 | 105 / 35 | Generated - PASS | arrive, decide, kiosk | Street with tram stop shelter; no readable text; TO_VERIFY_BEFORE_USE | Generated · Implemented · pending owner |
| `BYGL_S01_E01_ENV_05` | 2048x1152 | 158 / 49 | Generated - PASS | decide, yard_lina, yard_alone | Courtyard; no readable text; TO_VERIFY_BEFORE_USE | Generated · Implemented · pending owner |
| `BYGL_S01_E01_PROP_01` | 2048x1152 | 66 / 20 | Generated - PASS | explore, tag | Key + blank tag; no legible digits; TO_VERIFY_BEFORE_USE | Generated · Implemented · pending owner |
| `BYGL_S01_E01_PROP_02` | 2048x1152 | 39 / 12 | Generated - PASS | explore | Suitcase by door; no readable text; TO_VERIFY_BEFORE_USE | Generated · Implemented · pending owner |
| `BYGL_S01_E01_PROP_03` | 1920x1080 | 47 / 14 | Generated - PASS-with-deviations | explore | Mailbox row close-up; native 1920x1280 center-cropped to 1920x1080; blank plates; TO_VERIFY_BEFORE_USE | Generated · Implemented · pending owner |
| `BYGL_S01_E01_PROP_04` | 2048x1152 | 75 / 21 | Generated - PASS | lock, decide, smith | Brass handle + key ring; blank worn tag; TO_VERIFY_BEFORE_USE | Generated · Implemented · pending owner |
| `BYGL_S01_E01_UI_01` | 2048x1152 | 77 / 16 | Generated - PASS | map | Abstract map plate; blank shapes; zero text; TO_VERIFY_BEFORE_USE | Generated · Implemented · pending owner |
| `BYGL_S01_E01_UI_02` | 1920x1080 | 47 / 11 | Generated - PASS-with-deviations | checklist | Abstract checklist plate; native 1920x1280 center-cropped to 1920x1080; zero text; TO_VERIFY_BEFORE_USE | Generated · Implemented · pending owner |

## Voices – 93 files

- Piper (offline, MIT engine). Voices: `de_DE-kerstin-medium` and `de_DE-thorsten-medium`. These are the voices already cleared for the platform (see TOOLING_MATRIX and evidence/licences). No other voice is used.
- Characters are shaped from these two voices with SoX pitch and speed (`content/arcade/germanlife/cast.json`):
  - Lina, Lina slow, Frau Neumann, Frau Neumann on the phone (band-limited), Jonas, kiosk seller, «you» (model sentences).
- Manifest: `content/arcade/germanlife/audio_s01e01.json`. Each file maps to scene, beat, speaker, exact text and CEFR band.
- Automatic QA: each file is transcribed with faster-whisper small and compared word by word with the script.
  - 93/93 ≥ 0.8, mean 0.952.
  - Lowest: «Was für Musik machst du?» was heard as «magst du» (0.80).
  - Full list: [`../evidence/life/voice_qa_s01e01.txt`](../evidence/life/voice_qa_s01e01.txt).
- Status: Generated · Tested (machine) · **human listening review pending**.

## Sound

Room tone, street and courtyard ambience are synthesised in the browser (WebAudio noise and filters). There are no audio files and no third-party sounds.
Status: Implemented (manual check only).

## Not produced yet

- Pictures for S01E02 … S06E05: 574 more, already on Drive. Not processed until S01E01 is approved.
- S07: not delivered.

No picture was generated by us. The handoff's «don't generate all 700 before review» is respected: we generated none.
