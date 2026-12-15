# Kiez-Kurier (der / die / das courier) – Phase 3 game prototype

Status: **staff preview** (students see «staff preview», guests go to the login page). Not linked from the hub yet.
Route: `/arcade/kurier/` · files `public/arcade/kurier/{index.html,kurier.css,kurier.js,words.json}` · test `tests/kurier_play.js`.

## Game
- A bike courier rides through a pseudo-3D street (canvas, parallax skyline drawn in code, no third-party art).
  Each parcel shows a German noun; three doors come up: **der** (blue), **die** (red), **das** (green).
  Ride into the right door before it reaches you – swipe / arrow keys / the three big buttons.
- 6 districts × 12 words (A1 → A2 everyday vocabulary): Altbau-Kiez (home), Markthalle (food), Bahnhofsviertel
  (town and transport), Bürohof (work), Praxis am Park (health), Flughafen (travel). Each district has its own sky.
- 3 hearts, combo multiplier up to ×4, speed ramps up within a ride. From district 3: traffic cones to dodge.
  Deposit bottles (Pfand) to collect → the garage sells 4 more bike colours (15–70 bottles).
- Stars: 3 = no mistake, 2 = at most 2 wrong, 1 = delivered. A district opens when the one before has a star.
- After each ride: score, accuracy, best combo, bottles, and «check these words» with the correct article,
  translation (ar/en) and a voice button.
- Sound: music loop and effects synthesised with Web Audio (no audio files); the word is spoken by the site's
  German voice (pre-generated Piper lines, browser voice as fallback). Pause menu: sound, music, translation.
- Progress in `localStorage` (`dd_kurier_v1`); nothing is sent to the server.
- Phone first: fixed grid, 64 px lane buttons, safe areas, RTL in Arabic; keyboard and screen-reader names.

## Evidence (local, Chromium, 2026-12-15)
`kurier_play` 32 passed / 0 failed: guest and student gating; district 1 by keyboard with 3 stars and reload
persistence; Pixel 7 Arabic layout (fits, every control ≥ 44 px); pause/translation; district 2 by buttons with
two mistakes (2 stars); district 3 lost by swipes, then a clean retry with cones; districts 4–6; final map;
bottles ≥ 15 and buying a bike; axe (no critical/serious finding) on map, intro, results and the phone map;
no page errors.

Fixed on the way: cones and bottles spawned with the *next* door (unfair, too few bottles); the end screen could run
twice (script error); unstyled skip link; button colours under 4.5:1 contrast (now 6.7 / 5.6 / 5.0 :1);
button names that did not contain their visible text.

Not done yet: play-testing with real students, tuning of speed and word lists by level, a real Android device run.
