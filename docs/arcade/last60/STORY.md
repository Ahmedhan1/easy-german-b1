# THE LAST 60 SECONDS – chapters 2–35: story, language plan, QA

Status: **written and built by Dabei Deutsch; needs a human German review before release.**
Feature flag: new chapters are visible to staff only. Students see a chapter only after an admin adds it to
`released.last60` in the Arcade settings. The default is `["c1"]`.

Chapter 1 keeps its own player (`arcade.js`, `content/arcade/last60/c1.json`). Chapters 2–35 run on the shared story
engine (`life.js` and the `life*` routes in `_worker.js`) with `game: "last60"`. They use their own tables
(`l60_state` and `l60_log`), so a German Life save is never touched.

## Canon (authored here)

The pictures come from the team's Drive folder "THE LAST 60 SECONDS". The story, puzzles and all texts are our own.
Lindenhafen, its station and every person are fictional.

| Person | Who | Pictures |
|---|---|---|
| Mira Weiss | Night shift at the information desk, the player's colleague. Small scar above the left eyebrow, teal scarf. | all seasons |
| Nika Weiss | Mira's sister, sound technician (amber jacket, headphones) | S01-03, S02, S03, S05 |
| Jonas Reuter | Security and archive (salt-and-pepper hair, glasses, silver watch) | S01-02, S01-04, S02, S04, S06, S07 |
| Eva Falk | Mira's mother. She was the station's announcer twenty years ago and kept her own name. | photos from S01-04; in person from S06-03 |
| Elias Kern | Was the sound technician at the time; now works in facilities | S02-01, S05, S07-04 |
| Lena Vogt | Building office, permits (burgundy scarf) | S02-05, S04-05, S05, S06-04, S07 |
| Armin Keller | Retired train dispatcher, 68, model railway | S03-04, S07-02 |
| Adrian Voss | Station operations manager. Signed the old report; cautious, never shown as a villain. | S05-05, S06-04, S07-03 |
| Werner Hagen | Adrian's boss at the time, stand-by manager that night; died three years ago. The man's voice on the tape. Never shown. | — |
| Ralf Sommer | Maintenance vendor technician (temp badge 17). Set the clock back and deleted the alarm on Hagen's order. Never shown. | — |
| Paul Brenner | Retired roster planner; kept the stand-by roster page | S06-02 |
| Commission | Chairwoman and sound expert of the city review commission (voices only) | S06-01 |

**The mystery.** Twenty years ago, Train 17 was sent to a closed platform ("Gleis Null") while the tunnel was flooding.
Eva's announcement sent the passengers away and saved them, but the official report blamed her. Then:

- the last 60 seconds of the recording were cut out;
- one minute is missing from the camera log;
- the speaker's name was deleted;
- a form went through with no signature.

**The resolution (seasons 6–7, approved canon addition).** Werner Hagen, on stand-by that night, ordered the test
via the stand-by phone ("Leitung B") and told Eva to switch off the booth. Armin pulled the test connector at 23:41,
and Eva announced "Zug siebzehn ist leer" at 23:42:12. At 00:12, on Hagen's order, Ralf Sommer used the shared
"system" account to set the clock back four minutes and delete the water alarm. The 00:15 export moved Eva's
announcement to 23:38, before the passengers had left, and the report called it "human error". Jonas had muted
the alarm on Hagen's instruction in his first week, and Adrian signed the test order "i. A." without reading it.
The commission annuls the report, and the case against Sommer goes to the public prosecutor.

The recorder kept a 60-second ring buffer, and Elias kept a copy in a capsule. Over seven seasons Mira, Nika and the
player put the record together again. The finale restores Eva's name in public.

Mira's surname stays **Weiss** (chapter 1). The Drive notes sometimes write "Mira Falk"; in our story Falk is her
mother's name.

## Seasons and language

The CEFR level rises one step per season. Each chapter has:

- 5 scenes × 4 pictures (A wide, B action, C close-up, D reaction), all 20 used;
- 3–4 checked language tasks: **choose**, where every answer explains why; **type**; and **put in order**;
- one **60-second decision**. When time runs out, the default option happens and is recorded as "late". A relaxed
  mode with no timer is in Settings.

Points: 3 for a right first answer, minus 1 per wrong try and minus 1 for a hint, but at least 1. After three wrong
tries the answer can be shown (0 points). A wrong answer puts the topic on the chapter's review list.

| # | Chapter | Level | Language tasks |
|---|---|---|---|
| c02 | Die Durchsage | A1.2 | hearing numbers (choose) · times in digits (type) · word «abgelaufen» (choose) · yes/no question (order) |
| c03 | Die Stimme | A1.2 | mein/dein (choose) · 60 seconds (type) · W-question (choose) · W-question order (order) |
| c04 | Schlüssel 17 | A1.2 | im/auf/unter (choose) · spelling E wie Emil (type) · jobs (choose) · imperative (order) |
| c05 | Die Wand | A1.2 | times (choose) · family (type) · war/hatte (choose) · on the phone (order) |
| c06 | Der Plan | A2.1 | under/left of (choose) · comparative älter (type) · perfect with haben (choose) · perfect word order (order) |
| c07 | Raum Null | A2.1 | dürfen/müssen (choose) · participle gezogen (type) · perfect with sein (choose) · perfect with sein, word order (order) |
| c08 | Der Umschlag | A2.1 | post words (choose) · comparative kleiner (type) · weil (choose) · weil + perfect (order) |
| c09 | Wasser | A2.1 | measurements (choose) · dates vom ersten (type) · dass (choose) · sequence of events (order) |
| c10 | Die rote Mappe | A2.1 | wenn (choose) · numbers (type) · drawing conclusions (choose) · dass word order (order) |
| c11 | Der falsche Name | A2.2 | Simple past: heißen → hieß, arbeiten → arbeitete (choose) · Relative clause: der/die/das (type) · Indirect question: ob (choose) · Verb in second position (inversion) (order) |
| c12 | Zwei Stimmen | A2.2 | Asking politely: Könnten Sie …? (choose) · Konjunktiv II: könnten (type) · deshalb ↔ trotzdem (choose) · Simple past hatte/hatten, verb in second position (order) |
| c13 | Das Band | A2.2 | als vs. wenn (choose) · Accusative relative clause: den (type) · Sie imperative: Gehen Sie …! (choose) · Simple past: bekommen → bekam (order) |
| c14 | Armin | A2.2 | Simple past: dürfen → durfte (choose) · Simple past: müssen → musste (type) · trotzdem: contrast (choose) · Modal verb + infinitive at the end (order) |
| c15 | Der Anruf | A2.2 | ob: yes/no question in a clause (choose) · Polite Konjunktiv II: Ich hätte gern … (type) · Konjunktiv II: würde + infinitive (choose) · Simple past: legen → legte (order) |
| c16 | Die Uhren | B1.1 | Present passive: wird getestet (choose) · Past passive: wurde + participle (type) · Past perfect: hatte … verstellt (choose) · Passive: wurde … geändert (order) |
| c17 | Der Ausweis | B1.1 | Indirect question: verb at the end (choose) · obwohl: contrast in a clause (type) · Polite indirect question: Können Sie mir sagen, wo …? (choose) · Past passive with «nie» (order) |
| c18 | Der Alarm | B1.1 | nachdem + past perfect (choose) · Perfect passive: ist … worden (type) · zu + infinitive after «Es ist verboten» (choose) · Past perfect: hatte + participle (order) |
| c19 | Die Umschläge | B1.1 | damit: goal in a clause (choose) · bevor: time in a clause (type) · um … zu + infinitive (choose) · während: at the same time (order) |
| c20 | Der Schaltraum | B1.1 | ob: open question (review) (choose) · Present passive: wird gedruckt (type) · obwohl ↔ trotzdem (choose) · Indirect question: verb at the end (order) |
| c21 | Die Karte | B1.2 | Relative clause with preposition: in dem (choose) · Past Konjunktiv II: hätte + participle (type) · Passive with modal: muss … werden (choose) · Nominalisation: öffnen → die Öffnung (order) |
| c22 | Das Lager | B1.2 | je … desto + comparative (choose) · Relative clause after «alles»: was (type) · nicht nur … sondern auch (choose) · hätte … sollen: regret (order) |
| c23 | Der Koffer | B1.2 | Nominalisation: nach + noun + genitive (choose) · Relative clause with preposition: mit der (type) · Unreal Konjunktiv II (past) (choose) · Passive with modal (past) (order) |
| c24 | Die Kabine | B1.2 | indem: means / method (choose) · Future I as a guess: wird … sein (type) · weder … noch (choose) · sodass: result (order) |
| c25 | Die Unterschrift | B1.2 | Past Konjunktiv II (review) (choose) · Relative clause with preposition: für den (type) · Passive with modal (review) (choose) · Nominalisation: prüfen → die Prüfung (order) |
| c26 | Die Anhörung | B2.1 | Konjunktiv I: sie habe, er sei (choose) · Konjunktiv I: er sei (type) · Nominal style: nach Prüfung, vor Ende (choose) · Participial attribute (order) |
| c27 | Das Dossier | B2.1 | Passive with modal verbs (choose) · State passive: sind geschwärzt (type) · zwar … aber (choose) · Nominal style: zur Einsicht (order) |
| c28 | Das Treffen | B2.1 | Past Konjunktiv II: hätte … sollen (choose) · da-word: sich erinnern daran, dass … (type) · je … desto (choose) · trotz + genitive (order) |
| c29 | Der Vertrag | B2.1 | Verb-noun phrase: ein Angebot unterbreiten (choose) · in Kraft treten (type) · sofern = on condition that (choose) · Refusing formally (order) |
| c30 | Die drei Ordner | B2.1 | Relative clause with preposition: der Ordner, in dem … (choose) · sein + zu + infinitive (type) · indem: How? (choose) · aufgrund + genitive (order) |

## German QA (machine check, not a human review)

After every voice line is synthesised, the build runs a speech recogniser on it. A score under 0.8 means the
recogniser heard something different. The lines below are listed for the human reviewer: short lines and names are
often misheard by the recogniser, not by people.

| Chapter | Lines under 0.8 |
|---|---|
| c02 | 1: «Acht Minuten vor Mitternacht …» (heard «8 Minuten», fine) |
| c03 | 1: «Schlüssel siebzehn …» (0.67) |
| c04 | 3: «Was steht da?», «Von wann ist der Zettel?» (sample voice), «Eva Falk. E. F. …» |
| c05 | 1: «Langsam. Wir haben Zeit.» (0.75) |

## Tests

- `tests/l60_chapters.js` checks every built chapter file: 20 pictures, audio for every line, de/ar/en text, tasks,
  the 60-second decision, the hook and the season/episode number. It then plays all chapters in order on the server:
  - wrong answers, hints, revealed answers, typed and ordered answers;
  - the late default;
  - points per chapter and in total;
  - completed sessions;
  - the German Life save left unchanged.
- `tests/l60_play.js` plays chapter 2 in a real browser on desktop and on a phone (Arabic, reduced motion), with axe
  WCAG 2.1 AA checks. Screenshots are in `docs/arcade/evidence/last60/`.
