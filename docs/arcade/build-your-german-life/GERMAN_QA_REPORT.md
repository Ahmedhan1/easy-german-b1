# BUILD YOUR GERMAN LIFE – German QA report (S01E01)

**Status: machine-checked (Tested). A qualified human German review is required before release and has not happened yet. (Blocked: needs a reviewer.)**

## Scope

- **Language focus** (from the owner's scene breakdown): sich vorstellen, nach dem Weg fragen, um Hilfe bitten (introductions, directions, asking for help).
- **Band:** A1.1–A2.1.
- **Script:** `10_platform/content/arcade/germanlife/s01e01.py`, written by us from the Story Bible beats for S01E01.
  - Not machine-translated.
  - Every line has German + Egyptian Arabic + English.
- **Narration and dialogue:** 42 lines (422 German words), plus all choice sentences, hotspot texts and replies. 93 voiced files in total.
- **Phrases collected in the learning recap (30):**
  - Ich suche … · Können Sie mir helfen? · Wie bitte? · Langsamer, bitte. · Wo ist …? · im dritten Stock, links
  - Ich rufe … an. · Wer spricht da? – Hier spricht … · Ich hätte gern … · Nur …, bitte. · Das macht drei Taler achtzig.
  - Wie findest du …? · Was für … ? · Versprochen. · duzen (du sagen)
  - der Schlüssel · der Anhänger · der Briefkasten · die Klingel · das Erdgeschoss · der Aufzug · der Lichtschalter · abgeschlossen · …
- **Sie/du register:**
  - Frau Neumann always says «Sie».
  - Lina switches to «du» after the introduction. This is shown to the learner as «duzen».
  - Jonas uses colloquial «du».

## Checks that ran

| Check | How | Result |
|---|---|---|
| Every line has de/ar/en | `life_build.py` refuses to build otherwise | passed |
| Audio = text | faster-whisper small transcribes each mp3; word match against the script | 93/93 ≥ 0.8 (mean 0.952). [raw](../evidence/life/voice_qa_s01e01.txt) |
| Pronunciation fixes | build-time spoken forms: WG → «Weh-Geh», Café → «Kaffee», okay → «okeh», Erdgeschoss and Brezel with long vowels. Prices are written as words («drei Taler achtzig») so the voice reads them naturally | applied |
| Captions marked as German | `lang="de" dir="ltr"` inside the Arabic RTL page | tested (life_play) |
| Money / documents fictional | «Taler», labelled «فلوس اللعبة / Game money» in the HUD, wallet and recap. No real offices, prices or rules are claimed | tested (life_play: «money labelled fictional») |

## Known points for the human reviewer

1. «Was für Musik machst du?»: Whisper heard «magst du». Check that the voice is clear enough. Both are correct German, but they mean different things.
2. «Ihre Wohnung ist im dritten Stock, links.» The pause before «links» is short.
3. Kiosk seller lines with «Taler»: Whisper heard «Taller» or «Talle». This is a made-up currency word, so check that it is understandable.
4. Register of Lina's first line («Hallo! Alles okay? Ich bin Lina.»): informal from the start. That is natural for neighbours of the same age; please confirm.
5. The A1 learner choices use simple main clauses. B1+ choices (`de_b`) use subordinate clauses. Please check that the levels are appropriate.

## CEFR variants

- **Required:** 8 variants, A1.1 → B2.2, with the same facts and outcomes.
- **Implemented now:**
  - The level is stored with the life.
  - Choices have an A-text and a B-text (`de` / `de_b`).
  - B2 hides captions by default.
  - Translation and speed depend on the level.
- **Planned:** full per-level narration and dialogue variants. These need a reviewer for each band.
