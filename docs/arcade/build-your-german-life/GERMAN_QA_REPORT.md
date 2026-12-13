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

## S01E03 «Der erste Morgen» (authored 2026-12-13)

- **Script:** `10_platform/content/arcade/germanlife/s01e03.py`
- **Build:** 23 beats, 20 pictures, 90 voice lines.
- **New voice:** Amira Haddad (kerstin-medium, shaped).
- **Authored here and needing review:**
  - Every German line.
  - Sofia selling rolls at the café in the morning.
  - Line 4 to Marktplatz, the orientation at 8:00, and the Taler prices (0,45 per roll, 3,20 per ticket).
  - The hook: 7:50 is crossed out and «7:58» written next to it, with a small key, in the same hand as the hallway note.

### Whisper below 0.8: 12 lines to check by ear

| Score | Speaker | Line | What Whisper heard |
|---|---|---|---|
| 0.69 | JONAS | «Mit der Linie vier … Aber kauf die Fahrkarte vorher!» | «liefert», «Kaufgefahrkarte» |
| 0.73 | SOFIA | «Na, schon so früh unterwegs? Was darf’s sein?» | |
| 0.75 | SOFIA | «Fünfundvierzig Cent.» | «5 und wird sich zähnt» |
| 0.78 | N | «Haltestelle Lindenstraße …» | «Halte Stelle» |
| 0.62 | LINA | «Denk an Samstag, ja?» | «Sandstark» |
| 0.70 | LINA | «Dann los! Rechts an der Apotheke vorbei …» | |
| 0.78 | DU | «… Bis später!» | |
| 0.78 | LINA | «… Samstag … Hoffest» | «Sandstag», «Hofwurst» |
| 0.73 | N | «Jacken an der Garderobe … ein Whiteboard» | «Garde Obe», «weit Bord» |
| 0.78 | N | «Ihr kommt um acht Uhr zwanzig.» | «Wir kommen» |
| 0.78 | SOFIA | «Aber vor sechs, ja?» | «vor sechs Jahren» |
| 0.67 | DU | «Wer schreibt am Fahrplan Zeiten dazu?» | «Fabianzeiten» |

«Samstag» in Lina's voice fails twice. If it really sounds wrong, add a pronunciation hint to `SAY` in `tools/life_build.py`.

## S01E04 «Der Brief unter der Tür» (authored 2026-12-13)

- **Script:** `10_platform/content/arcade/germanlife/s01e04.py`
- **Build:** 20 beats, 20 pictures, 60 voice lines.
- **New voice:** Herr Becker (thorsten-medium, shaped).
- **Authored here and needing review:**
  - Every German line.
  - The wording of the house notice: «Sehr geehrte Mieterinnen und Mieter …», the 14th and the 13th, and «Abstellraum null».
  - Herr Becker living on the ground floor.
  - The 1962 plan.
- **Whisper below 0.8:** 1 line. «Ich glaube, es heißt: leer machen.» was heard as «Leermachen». That is only a spelling join, so the audio is fine.
- **Please check:** the dates are said as «am Freitag, dem vierzehnten» and «bis Donnerstag, den dreizehnten». Is that the right register for A1.2–A2.1?

## S01E05 «Haus Morgen», season 1 finale (authored 2026-12-13)

- **Script:** `10_platform/content/arcade/germanlife/s01e05.py`
- **Build:** 19 beats, 20 pictures, 60 voice lines.
- **Authored here and needing review:**
  - Every German line.
  - The house meeting at six.
  - The three rotas.
  - The leather tag «M-0» in the kitchen drawer.
  - Frau Neumann never having had a key for the old cellar door.
- **Pronunciation:** «M-0» is now spoken «Emm Null» through `SAY` in `tools/life_build.py`. Episodes built earlier keep their recordings until they are rebuilt.
- **Whisper below 0.8:** 3 lines.
  - 0.70 N «… ein Teller von gestern. Niemand hat gespült.»: heard «Telefon», «gespielt».
  - 0.75 DU «… dein nächstes Konzert?»: heard «der nächste».
  - 0.79 N «… Eingeritzt: M-0 …»: heard «N0».

## S02E01 «Eine Fahrkarte, drei Fragen», season 2 opener (authored 2026-12-13)

- **Script:** `10_platform/content/arcade/germanlife/s02e01.py`
- **Build:** 19 beats, 20 pictures, 76 voice lines. The pictures are the package's own S02E01 set; its production report flags ENV_02, CHAR_02, PROP_01, ACT_01 and CINE_02 as «PASS-with-deviations», all without readable text.
- **Authored here and needing review:**
  - Every German line.
  - The route Lindenplatz – Hauptbahnhof (line 4) – Nordpark (line 7).
  - The fictional fares: single 3,40, day ticket 7,80, fine 60 Taler.
  - The switched-off displays.
  - The envelope on the bench.
  - The photo wall «Rheinstadt früher».
  - No backstory was added for any character.
- **Whisper below 0.8:** 4 lines, to check by ear.
  - 0.71 DU «Sollen wir zusammen auf den Plan schauen?»: heard «auf dem Planen».
  - 0.79 LINA «Dort steigst du in die Sieben um, Richtung Nordpark …»: heard «Umrichtung» and «Heiterstelle». Check the pause after «um».
  - 0.67 JONAS «Hey! Du willst zur Sieben? Die fährt von Gleis drei …»: heard «Weil gewählst du», «Leistrei». This is the weakest line. It may need re-recording, or a comma pause before «Gleis drei».
  - 0.78 NEUMANN «Dasselbe Zeichen wie auf Ihrer Fahrkarte …»: heard «zeichnen wir».
- **Please check:** «schwarzfahren» is taught as a word only; the game itself shows that riding without a ticket can be fined.

## S02E02 «Die Einkaufsliste» (authored 2026-12-13)

- **Script:** `10_platform/content/arcade/germanlife/s02e02.py`
- **Build:** 19 beats, 20 pictures, 64 voice lines. Sofia Keller makes her first appearance and uses the existing SOFIA voice.
- **Authored here and needing review:**
  - Every German line.
  - The Saturday market and the shared dinner for six.
  - Every price (all fictional):
    - tomatoes 3,20 a kilo;
    - three courgettes for 2;
    - onions 1,50;
    - farmhouse bread 4, spelt bread 5,20;
    - half a kilo of mountain cheese 12,30, young Gouda 7,30.
  - Sofia's free afternoon.
  - The receipt time 3:00 a.m., and its link to the day ticket ending at three.
- **Whisper below 0.8:** 5 lines.
  - 0.60 DU «Ein Kilo Tomaten und drei Zucchini?»: heard «1 Thilo». «Kilo» is worth checking by ear.
  - 0.71 LINA «Klingt gut …»: heard «Kinkut».
  - 0.67 N «Ein Netz Zwiebeln: ein Taler fünfzig …»: heard «Netzzwiebeln», «Taller». The pause after «Netz» may be too short.
  - 0.75 N «Brötchen, Brezeln, zwei große Brote …»: heard «Brötchenbätseln».
  - 0.79 SOFIA «… Heute Nachmittag habe ich frei …»: heard «Heute Nacht mit der». Check «Nachmittag».
- **Please check:** «Nach dem Dinkelbrot sind es sogar nur acht Taler zehn» (narrator, A2). Is it natural?

## S02E03 «Ein Termin, der zählt» (authored 2026-12-13)

- **Script:** `10_platform/content/arcade/germanlife/s02e03.py`
- **Build:** 21 beats, 20 pictures, 57 voice lines. The player («DU») speaks one line when calling back to move the appointment.
- **Authored here and needing review:**
  - Every German line.
  - The «Beratungsbüro Rheinstadt», where Herr Becker works.
  - Appointments by phone only, Monday to Thursday, 9–12.
  - Wednesday 9:00 clashing with the course.
  - Lina's second interview.
  - The notes «Raum 0 – Freitag, drei Uhr» on every door.
  - Frau Neumann not having written them.
- **Whisper below 0.8:** 4 lines.
  - 0.69 BECKER «Be-ra-tungs-bü-ro»: spoken syllable by syllable on purpose. Check that it sounds slow and clear, not broken.
  - 0.73 N «… zu Herrn Becker …»: heard «zur Handbecke». Check «Herrn».
  - 0.69 NEUMANN «Zusammen, ja. … Um drei hole ich Sie ab.»: heard «Zusammenjahr», «rohle».
  - 0.67 DU «Sollen wir am Freitag zusammen hingehen?»: heard «zusammenhängigen».
- **Fixed in S02E01/S02E02 at the same time:** the cost preview on the decision cards showed «−−3,40». The player adds the minus sign itself, so `show.money` now holds the amount without a sign.

## S02E04 «Das verlorene Paket» (authored 2026-12-13)

- **Script:** `10_platform/content/arcade/germanlife/s02e04.py`
- **Build:** 20 beats, 20 pictures, 55 voice lines.
- **Authored here and needing review:**
  - Every German line.
  - Nobody coming to the Room 0 door on Friday at three; the door stays shut, as the season canon requires.
  - Jonas's amplifier cable and his gig.
  - «zugestellt, 11:42».
  - Sofia's café as a parcel point that closes at six.
  - The white van.
  - Herr Becker's lost-property shelf.
  - The parcel without an address containing an old group photo, with the circle symbol and «Sonntag» on its back.
- **Whisper below 0.8:** 3 lines.
  - 0.69 JONAS «In der kleinen Bar am Fluss …»: heard «Bahnfluss».
  - 0.67 SOFIA «Braun, Schuhkarton, weißer Aufkleber … hier! …»: heard as one run-on word. The list may need longer pauses.
  - 0.78 N «… ein runder Anhänger»: heard «Runderanhänger».

## S02E05 «Sonntag am Fluss», season 2 finale (authored 2026-12-13)

- **Script:** `10_platform/content/arcade/germanlife/s02e05.py`
- **Build:** 20 beats, 20 pictures, 58 voice lines.
- **Next episode:** S03E01 «Aushilfe gesucht» (season 3 «Work, Money, and Choices»).
- **Authored here and needing review:**
  - Every German line.
  - Lina's neighbourhood picnic on the river meadow, with the bandstand, the old stone bridge and Sofia's café terrace.
  - The three ways of inviting Frau Neumann: in person, Lina's message (whether she reads it is a seeded 50 % event), or not at all.
  - Frau Neumann's line «Das weiß ich nur aus Erzählungen.» She does not claim first-hand knowledge of Room 0. This keeps the S7 reveal open.
  - Sofia saying she will need help soon, as a seed for S03E01.
  - The envelope photo: Room 0 as a bright community room with tables and a pinboard, before it was closed. This is the bible's canon («the old community learning room»); the sender stays unknown.
- **Whisper below 0.8:** 6 lines.
  - 0.57 N «… liegen Decken, Körbe, Kinder rennen herum …»: heard «liegendecken», «Kinderrennerung». The list needs pauses.
  - 0.73 JONAS «Smalltalk ist wie Musik: erst zuhören, dann mitspielen.»: heard «die Musik, erste Hören».
  - 0.75 SOFIA «… du darfst mich duzen.»: heard «dutzend». This needs a check by ear.
  - 0.67 DU «Das klingt gut. Sie arbeiten ja sonst so viel.»: heard «Das Kinkot».
  - 0.60 DU «Und morgen? Viel los im Café?»: heard «Und morgen viel los sind Kaffe». The question intonation is weak.
  - 0.75 LINA «… Schade. …»: heard «Verde».

## S03E01 «Aushilfe gesucht», season 3 opener (authored 2026-12-13)

- **Script:** `10_platform/content/arcade/germanlife/s03e01.py`
- **Build:** 21 beats, 20 pictures, 60 voice lines.
- **Canon kept:**
  - the course runs Monday to Friday, 9–12 (S01E03);
  - Sofia's café is closed on Sundays (S02E05);
  - the photo of Room 0 (S02E05).
- **Authored here and needing review:**
  - Every German line.
  - The notice text: Tuesday and Thursday 7–11, Saturday 8–14, 13 Taler an hour (fictional currency), «Keine Erfahrung nötig».
  - The clash between the shifts and the course.
  - The three ways to agree a trial shift: Saturday; Tuesday, missing the course; or thinking it over, where a seeded 50 % second applicant can take Saturday and the trial moves to Thursday 13–17.
  - Sofia du-ing the player at work («Im Café …»). The player avoids du/Sie in the «always» answer.
  - **The hook:** Sofia recognises Room 0, the pinboard and a learning project for neighbours. She does not remember who organised it. No project meetings in the café yet; that is S03E05's canon.
- **Whisper below 0.8:** 5 lines.
  - 0.77 N «Ein Flohmarkt, ein Yogakurs, ein Fahrrad …»: heard «Für-Markt», «Fahrer». The list needs pauses.
  - 0.75 LINA «Mutig! Gefällt mir. Aber denk an deinen Kurs.»: heard «denkt an den Kurs».
  - 0.71 N «Dein Handy summt.»: heard «Hindi-Sumt».
  - 0.70 AMIRA «Bis morgen um neun! …»: heard «Es morgen um 9 Uhr».
  - 0.64 SOFIA «Immer? Auch Dienstag um sieben? …»: heard «Helma», «Chorus». The question intonation is weak; check this by ear.

## S03E02 «Die Probeschicht» (authored 2026-12-13)

- **Script:** `10_platform/content/arcade/germanlife/s03e02.py`
- **Build:** 18 beats, 20 pictures, 56 voice lines.
- **Canon kept:**
  - the trial day from S03E01 (Saturday 8–14, Tuesday 7–11, Thursday 13–17);
  - the course, 9–12.
- **Lina:** the episode's pictures show Lina working, so she helps out on the same day.
- **Authored here and needing review:**
  - Every German line.
  - Sofia's espresso instructions (Siebträger …) and the numbered repetition.
  - Jonas's order with the correction to peppermint tea.
  - The rush with three ways to handle it: order pad, ask Sofia, or memory, with a seeded 50 % mix-up.
  - Sofia offering every Saturday and paying the trial shift with the first wage (a seed for S03E03); 6 Taler in tips.
  - **The hook:** an old sheet «Raum 0 – Lernhilfe» behind the café's pinboard, with a first name every evening and only a question mark on Thursday («Wer übernimmt?»). No names are given.
- **Whisper below 0.8:** 8 lines. Most are food and coffee words that Whisper mishears: «Siebträger», «ausklopfen», «Croissants» heard as «Großhands», «Cappuccino» heard as «Kapurkino».
  - Check by ear: Sofia's long instruction (0.75, «Klar?» heard as «Tja!»), and DU «Also: ein Cappuccino …» (0.60).

## S03E03 «Das Lohn-Rätsel» (authored 2026-12-13)

- **Script:** `10_platform/content/arcade/germanlife/s03e03.py`
- **Build:** 17 beats, 20 pictures, 50 voice lines.
- **Canon kept:**
  - the trial shift is paid with the first wage (S03E02);
  - 13 Taler an hour;
  - Herr Becker advises at the office;
  - the circle symbol (S02E01, S02E04).
- **The payslip is fictional and simplified** (a note says so in the game): 24 h × 13,00 = 312,00 gross; «Rentenbeitrag» −11,23 (a made-up teaching rate, not tax advice); «Nachbarschaftskasse, freiwillig» −2,00; net 298,77, paid on the 3rd. The trial shift's 6 hours are missing.
- **Authored here and needing review:**
  - Every German line.
  - Amira explaining brutto and netto.
  - The three ways to deal with the missing hours: Sofia directly (seeded 50 %: she pays the 6 hours net in cash, or with the next wage), Herr Becker first, or saying nothing (Lina tells Sofia).
  - **The hook:** the voluntary fund «older than the café», with the circle from the old photo burnt into its box. Nothing is said about what the fund paid for.
- **Whisper below 0.8:** 6 lines.
  - Several are only digits written as words (heard «1.», «30.», «24»).
  - Check by ear:
    - «zwei Taler» heard «Zweithalla»;
    - «mit Zahlen» heard «bezahlen»;
    - LINA «Erst fragen, dann ärgern.» heard «Er ist fragenden Ärgern» (0.69). This line may need a pause.

## S03E04 «Zwei Angebote, eine Woche» (authored 2026-12-13)

- **Script:** `10_platform/content/arcade/germanlife/s03e04.py`
- **Build:** 17 beats, 20 pictures, 50 voice lines.
- **Canon kept:**
  - Saturdays at the café, 13 Taler;
  - the course, 9–12;
  - Herr Becker's office;
  - the old rota «Raum 0 – Lernhilfe».
- **Lina:** the pictures show her weighing two sheets, so she has two offers of her own (the library). She chooses the library and helps at the centre when needed.
- **Authored here and needing review:**
  - Every German line.
  - **Offer 1:** Sofia, Thursday 13–17 as well, 13,50 Taler from next month.
  - **Offer 2:** Herr Becker, homework help at the Gemeinschaftszentrum, Tuesday and Thursday 15–18, 14 Taler, 25 minutes by bike, for children in years 2–4.
  - The Thursday clash.
  - Jonas's question «Was ist dir am wichtigsten?».
  - The three answers: café, centre, or both, with a seeded 50 % hard first week. Each answer has a written reply (Liebe … / Sehr geehrter …).
  - **The hook:** a faded notice at the centre, «Lernhilfe – früher in Raum 0, jetzt hier. Gegründet von Nachbarn aus Haus Morgen». No names, no year.
- **Whisper below 0.8:** 5 lines.
  - Check by ear: N «Café: näher, Sofia ist nett …» heard «Sofia ist **nicht**» (0.69). This flips the meaning; a re-record or a pause may be needed.
  - «im Café» is heard as «in Kaffee» twice.
  - «Schaukasten», «Nähkurs».

## S03E05 «Die Schicht, die sich änderte», season 3 finale (authored 2026-12-13)

- **Script:** `10_platform/content/arcade/germanlife/s03e05.py`
- **Build:** 15 beats, 20 pictures, 43 voice lines.
- **Next episode:** S04E01 «Das Gruppenprojekt».
- **Canon kept:**
  - the course 9–12;
  - the second applicant (S03E01), who now takes Saturdays;
  - the missing Thursday on the old rota (S03E02);
  - the fund older than the café (S03E03);
  - the project founded by neighbours (S03E04);
  - Frau Neumann knows Room 0 only from stories (S02E05).
- **Authored here and needing review:**
  - Every German line.
  - The reason for the change: a Thursday-morning delivery.
  - Amira's tip for a polite «no»: «Das passt mir leider nicht, weil … Könnte ich vielleicht …?».
  - The three solutions: another time (seeded 50 %: Friday afternoon, or Thursday after the course), a swap with Lina, or accepting and missing the course.
  - **The hook:** an envelope with no name and a round wooden tag at the café, holding an old card: «Donnerstag, 19 Uhr – Treffen der Lernhilfe, Café am Fluss, hinterer Raum». Sofia: «before this was my café».
  - Frau Neumann at her cellar door: «nach diesen Treffen hat schon einmal jemand gefragt».
- **Whisper below 0.8:** 3 lines.
  - «Lohn-Ordner im Café» heard «Lunat mehr in Kaffee»; check by ear.
  - «Hör mal zu» heard «Für mei zu».
  - The card's text (0.69) is heard «Treffende Lernhilfe», «Floß». It needs pauses.

### Fix to S03E01 and S03E02 (same day)

The spot pictures in S03E01 (display case) and S03E02 (coffee machine) were written under the key `img`, which the player ignores. They are now under `insert`. `life_build.py` now refuses a spot with `img`.

## S04E01 «Das Gruppenprojekt» (season 4 «Dazugehören lernen» opener)

- **Canon (story bible S4):** the course group project; Amira, Lina, Jonas; Frau Neumann; Room 0. The bible's S4 hook asks for the project to lead back to Room 0.
- **Authored here and needing review:**
  - Every German line.
  - The project: «Ein Lernort in unserem Viertel», in pairs, presented in three weeks.
  - The three topics:
    - the homework help at the centre (Amira +1);
    - the café (Amira +1);
    - the library (no change).
  - Booking the group room with Herr Becker (+1).
  - Jonas's role: the interviews (+1), the text, or «Was fehlt denn noch?».
  - The three plans:
    - share the tasks with a deadline (Amira and Lina +1; seeded 50 %: Jonas forgets the interview appointment, Jonas −1, journal);
    - do everything alone (stress +8, energy −6, Amira −1);
    - let Amira lead (Amira +2, stress −3).
  - **The hook:** Frau Neumann recognises Room 0 in Amira's floor plan: «Er war der erste Lernort hier». An envelope at the door holds an old key with a round tag.
- **Whisper below 0.8:** 2 lines.
  - «Lesesaal» heard «Lisesal»; «Nachmittagssonne» heard as one sound blur.
  - «Whiteboard … drei Klebezettel» heard «Meidbott … Handbereiklebe zetteln». The English loanword «Whiteboard» in a German voice needs a listen.
- **Test:** `tests/life_s04e01.js`, local 128/0 (three full lives S01E01→S04E01).

## S04E02 «Eine Nachricht, falsch verstanden»

- **Canon (story bible):**
  - focus: tone, clarification, apology;
  - hook: "an old thread has a missing reply";
  - the course project from S04E01, Room 0, the round key-tag motif.
- **Authored here and needing review:**
  - Every German line.
  - Jonas's message «Toll. Deine Kontakte sagen schon wieder ab.», read by Lina as irony. Lina leaves the group.
  - Talking to Lina:
    - ask (keep);
    - listen (Lina +1);
    - defend Jonas (Lina −1).
  - The kitchen table spots: «Im Chat fehlt die Stimme», three model sentences, the two cups, rain at the stop.
  - Talking to Jonas:
    - clarify (Jonas +1);
    - blame (Jonas −1, stress);
    - ask (keep).
  - Sofia's tips: a greeting, «leider/schade», call instead of writing.
  - The three repairs:
    - meet in person (Lina and Jonas +1; seeded 50 %: Lina has no time, and Herr Becker moderates on Tuesday with a turn-taking rule);
    - a voice message (Jonas +1);
    - wait (stress +5, Amira −1, three days lost).
  - **The hook:**
    - Frau Neumann's folder of old notes from the hallway board: «Wer hat den Schlüssel für Raum null?» – «Ich frage nach. Antwort folgt.» The next note is missing.
    - An unnamed envelope with an old yellow note: «Die Antwort liegt im Archiv.» This points at the season finale (the archive).
- **Whisper below 0.8:** 2 lines (the player's «Lina hat «Toll» ironisch verstanden»). «Toll» in guillemets after «Lina hat» is heard «Tor» or swallowed. It may need a pause or quotation intonation.
- **Test:** `tests/life_s04e02.js`, local 134/0.

## S04E03 «Die Einladung»

- **Canon (story bible):**
  - focus: invitations, boundaries;
  - hook: "an attendee recognizes the key-tag symbol";
  - the project, Room 0, the round tag, two jobs.
- **Authored here and needing review:**
  - Every German line.
  - The invitation card «Erzählabend: Lernen in unserem Viertel – früher und heute», Saturday 18 Uhr, reply by Thursday.
  - Frau Neumann's personal invitation:
    - yes (+1);
    - maybe, «Bescheid sagen»;
    - ask (keep).
  - Lina: «Ein Nein ist auch okay. Nur sag es rechtzeitig.»
  - The café spots: the Saturday shift 14–20 «wegen einer Feier», Sofia's cakes, «Ich habe nichts dagegen».
  - Amira dislikes big evenings:
    - push: Amira −1, and she leaves after a few minutes;
    - respect: Amira +1, and she comes;
    - ask (keep).
  - The three answers:
    - the whole evening with a swap (Neumann +1). Seeded 50 %: nobody can swap and you come late, with a journal entry. Otherwise «Max aus der Küche», a new minor name, swaps.
    - after the shift, «gegen Viertel nach acht» (confidence +2);
    - a polite no with the questions sent along (energy +5).
  - **The hook:** an older gentleman sees the round wooden tag on your key ring: «So ein Schild hatten wir damals – alle, die im Lernraum geholfen haben.» Then he leaves. On the decline route, Lina tells you by phone.
- **Whisper below 0.8:** 5 lines.
  - «Gern!» heard «Ken».
  - «Wenn ich allein reinkomme» heard «Bin dich».
  - «Was genau ist für dich schwierig» (0.56).
  - «Samstag» heard «samtstark».
  - «langen Tisch» heard «Langtisch».
- **Test:** `tests/life_s04e03.js`, local 143/0.

## S04E04 «Die Hausversammlung»

- **Canon (story bible):**
  - focus: opinions, turn-taking, compromise;
  - hook: "old house rules included Room 0";
  - Haus Morgen, Room 0 in the cellar, the round tags, the homework help (Herr Becker).
- **Authored here and needing review:**
  - Every German line.
  - The agenda: «Erstens: die Waschküche. Zweitens: der Gemeinschaftsraum. Drittens: Verschiedenes».
  - Amira's proposal: a learning corner for the homework help.
  - Jonas lives above the common room and sleeps until three after night work.
  - The laundry room spots: a broken machine, a basket with «Bitte abholen!», a blank round key tag, the cellar door.
  - Frau Neumann chairs the meeting and Lina takes the minutes.
  - Asking to speak:
    - wait (Neumann +1);
    - interrupt (Neumann −1, Jonas −1);
    - ask Lina (keep).
  - The opinion:
    - partly agree, «zweimal pro Woche» (Jonas +1);
    - «Das sehe ich anders» (Jonas −1, confidence +2);
    - ask what bothers him (keep).
  - The three compromises:
    - fixed times, Tue/Thu 15–18. The vote is 11–4. Seeded 50 %: a 7–7 tie, so a trial month and a journal entry.
    - a trial month;
    - postpone (Amira −1).
  - **The hook:** the old house rules from Frau Neumann's mother's cupboard. § 7: «Raum null im Keller ist für Lernabende reserviert. Dienstags und donnerstags. Den Schlüssel verwaltet der Lernkreis.» The rule was never removed, only forgotten.
- **Fixed in this episode:** stage directions in parentheses («Hand heben und warten», «leise zu Lina») were read aloud by the player voice. They were removed from the German text; the Arabic/English hint keeps the action.
- **Whisper below 0.8:** 4 lines (first build).
  - «Kellergang» heard «Kellegang».
  - «Sie kommen gleich dran» heard «Sie kommt leicht dran».
  - «dich aufruft» heard «nicht aufruft».
- **Test:** `tests/life_s04e04.js`, local 146/0.

## S04E05 «Eine Stimme für das Projekt» (season 4 finale)

- **Canon (story bible):**
  - premise: present an idea at the community centre;
  - focus: presentation, explaining;
  - season hook: "an archive points to a missing signature", leading into S5 «The Paper Trail».
- **Authored here and needing review:**
  - Every German line.
  - The presentation evening at the centre:
    - Lina welcomes the guests: «Bitte schalten Sie die Handys leise»;
    - Jonas does the tech;
    - Amira is nervous.
  - Who opens:
    - you (Amira +1, confidence +2);
    - Amira (stress −2);
    - ask (keep).
  - The structure cards: «Zuerst möchte ich … Dann zeigen wir … Zum Schluss bitten wir Sie …».
  - Seeded 50 %: the laptop does not start, so you present from Amira's sketchbook (stress +3, confidence +3, journal).
  - Frau Neumann's question «Was ist ein Lernort für Sie?»:
    - an example (Neumann +1);
    - a definition;
    - ask «früher oder heute?» (keep).
  - The closing request:
    - Room 0 as a learning room again (Amira and Neumann +1, stress +2);
    - support the learning corner (Jonas +1);
    - old documents of the learning circle (Neumann and Lina +1).
  - **The hook:**
    - In the centre's archive, a binder «Haus Morgen – Lernkreis» holds a «Vereinbarung über die Nutzung von Raum null». It provides two signatures: the Hausverwaltung's (signed) and the Lernkreis's (empty).
    - Lina: «galt die Vereinbarung dann überhaupt?»
    - Flag `season4_done`.
- **Whisper below 0.8:** 1 line. «Fang du an … den Schluss» was heard «Fand du an … deinen Entschluss».
- **Test:** `tests/life_s04e05.js`, local 155/0.

## S05E01 «Das Formular mit zwei Daten» (season 5 «Die Papierspur» opener)

- **Canon (story bible S5):**
  - premise: compare two form versions;
  - focus: dates, fields, careful reading;
  - hook: "the dates are draft and planned opening".
- **Authored here and needing review:**
  - Every German line.
  - The two forms:
    - «Antrag auf Nutzung von Raum 0 – ENTWURF», dated 3 March;
    - «Eröffnung geplant am: 1. September»;
    - neither has a year.
  - A pencil note in the margin, «Bitte prüfen».
  - Lina explains «ein Datum, zwei Daten» (and «Daten» = data).
  - Talking to Lina:
    - field by field (Lina +1);
    - a quick look («das Kleingedruckte»);
    - ask (keep).
  - Frau Neumann's question:
    - both dates have their own meaning (+1, confidence +2);
    - «the first, it's at the top»;
    - «Was bedeutet Entwurf?» (keep).
  - The player's helper registration for the learning corner, field «Beginn» (TT.MM.):
    - 01.10. (accepted);
    - 10/01 (read as the tenth of January and rewritten, journal);
    - pencil first. Seeded 50 %: the office is closed from 12 noon, with a journal entry.
  - Frau Neumann: her mother spoke of an opening in September, «aber dann gab es keine Feier».
  - **The hook:** an envelope with a new note, «Der Entwurf war fertig. Die Eröffnung nicht.»
- **Fixed in this episode:** «(TT.MM.)» in two narration lines was spoken letter by letter. The narration now says «Tag und Monat, mit Punkten»; the vocabulary card keeps «TT.MM.».
- **Whisper below 0.8:** 8 lines (first build). The worst:
  - «Feld für Feld» heard «Felfe fällt»;
  - «es steht» heard «er stieg»;
  - «Der Entwurf war fertig» heard «erfertigt».
- **Test:** `tests/life_s05e01.js`, local 158/0.

## S05E02 «Was bedeutet dieser Aushang?»

- **Canon (story bible):**
  - premise: identify sender, purpose, deadline, action;
  - focus: formal language, modal verbs;
  - hook: "the sender was a volunteer group".
- **Authored here and needing review:**
  - Every German line.
  - The building management's notice: «Bekanntmachung … Kellerabteile bis zum 15. November aufräumen … Gegenstände ohne Namen müssen entfernt werden … Der Kellergang darf nicht zugestellt werden …»
  - Talking to Amira:
    - «müssen» ≠ «dürfen nicht» (explain, Amira +1);
    - a wrong guess (stress +2);
    - ask about the difference (keep).
  - The four questions Wer / Was / Bis wann / Was tun, and a modal list: Pflicht, Verbot, Bitte, Möglichkeit.
  - Lina on formal requests:
    - «Könnten Sie mir bitte sagen …» (Lina +1);
    - too direct (corrected);
    - «Sehr geehrte Damen und Herren / Mit freundlichen Grüßen» (keep).
  - The three responses:
    - a formal email. Seeded 50 %: an automatic out-of-office reply «bis 16. November», after the deadline, with a journal entry «selbst handeln, an die Vertretung schreiben». Otherwise the answer «Raum 0 ist kein Mieterkeller, bitte trotzdem beschriften».
    - label all the boxes (Amira +1, energy −4);
    - nothing (stress +4, Amira −1; Frau Neumann labels them herself, Neumann −1).
  - **The hook:**
    - An old notice from the binder: «Ab 1. September finden in Raum 0 Lernabende statt. Alle dürfen kommen.» Absender: «Lernkreis Haus Morgen – ehrenamtlich».
    - Lina: no company, no authority, so perhaps no stamp and no signature.
    - A new note: «Wir waren keine Firma. Wir waren Nachbarn.»
- **Whisper below 0.8:** 3 lines.
  - «wegwerfen» heard «Wegwürfen»;
  - «einen formellen Brief» heard as one word «Formellenbrief» (two lines).
- **Test:** `tests/life_s05e02.js`, local 164/0.

## S05E03 «Am Termin-Schalter»

- **Canon (story bible):**
  - premise: prepare questions and confirm requirements;
  - focus: question formation, checklists;
  - hook: "a note reveals an unresolved handover".
- **Authored here and needing review:**
  - Every German line.
  - A 20-minute «Sprechstunde für ehrenamtliche Gruppen» with Herr Becker, room 3, Tuesday 10:15.
  - Amira's first question:
    - «Wer darf unterschreiben?» (Amira +1);
    - «Was kostet das?»;
    - how to ask politely (keep).
  - The checklist: Ausweis, Kopie der Vereinbarung, Hausordnung, Helferliste.
  - W-questions, one question per slip.
  - Talking to Herr Becker:
    - a clear start, «Erstens …» (Becker +1, confidence +2);
    - a long story (stress +2);
    - «Wie viel Zeit haben wir?» (keep).
  - The rule: a group without a registered association needs an «Ansprechperson» who signs, plus a helper list. No costs; the key has to be handed over.
  - Amira's conclusion: the learning circle never had a contact person.
  - The contact person:
    - you (confidence +3, stress +3). Seeded 50 %: the ID card is at home, so a new appointment on Thursday, with a journal entry.
    - Amira (+1);
    - both (Amira and Becker +1).
  - **The hook:** a card from Herr Becker's predecessor: «Übergabe Raum 0: Schlüssel und Ordner an den Lernkreis. Übergeben am: –» (empty).
- **Whisper below 0.8:** none.
- **Test:** `tests/life_s05e03.js`, local 170/0.

## S05E04 «Eine Kopie, nicht das Original»

- **Canon (story bible):**
  - premise: organise copies and protect personal information;
  - focus: document names, sequencing;
  - hook: "a copy references a missing attachment".
- **Authored here and needing review:**
  - Every German line.
  - Copying at the library (10 cents a page).
  - Jonas wants to hand over the original:
    - keep the original, give a copy (Jonas +1);
    - give the original (Frau Neumann: «Originale gibt man nicht aus der Hand»);
    - «beglaubigte Kopie» (keep).
  - The explore spots:
    - the order: Deckblatt, Trennblätter, Vereinbarung, Hausordnung, Helferliste;
    - private data on the helper list;
    - Büroklammer, not tackern;
    - the player's own form left under the copier lid.
  - Frau Neumann on «Datenschutz»:
    - minimal data and «schwärzen» (Neumann +1);
    - everything (Neumann −1, «Die Eltern haben nicht zugestimmt»);
    - ask (keep).
  - Delivery:
    - in person (energy −3);
    - a chat photo. Seeded 50 %: forwarded to the house group (stress +5, Neumann −1, journal). Otherwise a warning from Becker.
    - a PDF by email to one person (Jonas +1).
  - **The hook:**
    - Frau Neumann's mother's copy lists «Anlagen: 1. Hausordnung. 2. Mitgliederliste des Lernkreises».
    - Divider 2 in the archive binder is empty.
- **Whisper below 0.8:** 3 lines.
  - «der Kopierer summt» heard «der kopiere Sunt»;
  - «Deckblatt mit Trennblättern» heard «entdeckt Blatt mit Rindblättern»;
  - «PDF» heard «will Df».
- **Test:** `tests/life_s05e04.js`, local 176/0.

## S05E05 «Die fehlende Unterschrift» (season 5 finale)

- **Canon (story bible):**
  - premise: reconstruct why an agreement was never finalised;
  - focus: past narration, cause and effect;
  - season hook: "two groups misunderstood one sentence".
- **Authored here and needing review:**
  - Every German line.
  - **New backstory: Sofia did her homework in Room 0 as a twelve-year-old.** This needs owner approval as canon.
  - The underlined sentence: «Der Lernkreis übernimmt die Verantwortung für den Raum.»
  - The timeline: draft (March), no contact person, no signature, no opening (September).
  - Talking to Sofia:
    - why: «weil sie Angst hatten … vor Kosten» (Sofia +1);
    - when: «Im Herbst … dann kam keiner mehr mit dem Schlüssel»;
    - Perfekt vs Präteritum (keep).
  - The two meanings:
    - the Hausverwaltung meant liability for damage;
    - the Lernkreis meant tidying up and locking up;
    - «deshalb hat niemand unterschrieben».
  - The next step:
    - a meeting of both sides (confidence +2). Seeded 50 %: yes at once (Becker +1). Otherwise in writing, with a journal entry.
    - rewrite the sentence: «… schließt den Raum auf und ab und hält ihn sauber. Für Schäden haftet die Hausverwaltung.» (Lina +1)
    - first find the membership list (Sofia +1, stress +2).
  - **The hook:** a note at the café door, «Ein Satz hat alles angehalten.» Lina at the river says «Heute können wir es besser machen». Flag `season5_done`.
- **Whisper below 0.8:** 4 lines.
  - «Sofia» heard «Soviel»;
  - «mit Raum null» heard «Mitraum 0» (two lines);
  - «Ein Satz» heard «Einsatz».
- **Test:** `tests/life_s05e05.js`, local 182/0.

## S06E01 «Der nächste Schritt» (season 6 «Eine Zukunft, die du bauen kannst» opener)

- **Canon (story bible):**
  - premise: choose training, study, or career progression;
  - focus: goals, future plans;
  - season hook: "one route can help reopen the room".
- **Authored here and needing review:**
  - Every German line.
  - The three routes:
    - Schichtleitung at Sofia's with a six-month evening course (confidence +2, energy −2);
    - Ausbildung (stress +2);
    - C1 then a degree (energy −2, Amira +1).
  - The course module «Gruppen leiten».
  - **New backstory: Amira wants to study interior design (she is almost thirty).** This needs owner approval as canon.
  - The old Room 0 keys lie unclaimed in Herr Becker's office.
  - Jonas's lines per route. His brother being a Meister is new detail.
  - Seeded 50 %: the information day is tomorrow (Jonas +1, confidence +1). Otherwise it is in six weeks, with a journal entry.
  - **The hook:** a letter from the building management. Room 0 can go to a group if a contact person has done a course in leading groups. Lina's line depends on the route.
- **Whisper below 0.8:** 1 line. «Du machst den Kurs sowieso» heard «Du magst den Kurs».
- **Test:** `tests/life_s06e01.js`, local 194/0.

## S06E02 «Das Vorstellungsgespräch»

- **Canon (story bible):**
  - premise: complete a realistic fictional interview;
  - focus: experience, strengths, follow-up questions;
  - season hook: "the interviewer knows the former coordinator".
- **Authored here and needing review:**
  - Every German line.
  - **New voice: Frau Hartmann.** She is the course interviewer, with the voice `HARTMANN` (kerstin, pitch −140) added to `cast.json`.
  - A selection interview for the evening course: twelve places, and Lina applies too.
  - Herr Becker coaches you with a strength and an example. Sofia writes you a reference: «seit drei Monaten», punctual, friendly, calm.
  - The interview questions:
    - experience: the café, the Room 0 project, or «nicht viel»;
    - repeat the question (keep).
  - «Haben Sie noch Fragen?»:
    - course times: «montags und mittwochs, abends von sechs bis neun»;
    - Room 0: Ingrid may talk to you (`roth_contact`);
    - no question: confidence −1, with a late recovery at the door.
  - Seeded 50 %: you get a place at once. Otherwise an email arrives by Friday, with a journal entry.
  - **New canon: the former coordinator of the learning circle is Ingrid Roth, a former colleague of Frau Hartmann.** Lina has seen the name on an old list.
  - Speaker colours were added in `life.js` for SOFIA, AMIRA, BECKER and HARTMANN. They were missing before.
- **Whisper below 0.8:** 2 lines.
  - «hebt Sofia» heard «soviel». The second sentence was reworded («arbeitet sie allein»).
  - «Dann frag Sofia» heard «Dann fragt Sophia».
- **Test:** `tests/life_s06e02.js`, local 200/0.

## S06E03 «Der Preis einer Abkürzung»

- **Canon (story bible):**
  - premise: a shortcut that looks too good;
  - focus: reading conditions, asking critical questions.
- **Authored here and needing review:**
  - Every German line.
  - A glossy flyer for a «Schnell-Zertifikat Gruppenleitung»: two weekends, «garantiert anerkannt», sold from a pop-up office.
  - A 50-euro deposit, and the contract sentence «Wir übernehmen die Verantwortung für Ihre Anerkennung.»
  - The 14-day right of withdrawal as the way back.
  - Seeded: the pop-up office is empty the next evening (deposit lost) or still open (deposit back).
  - Lina pins an envelope for the unknown sender on the noticeboard (`sender_invited`).
- **Whisper below 0.8:** 2 lines; both were heard correctly apart from small function words.
- **Test:** `tests/life_s06e03.js`, local 203/0.

## S06E04 «Ein Plan B»

- **Authored here and needing review:**
  - Every German line.
  - The course start moves by three months.
  - The building management sets a deadline: by the end of the year, or Room 0 becomes a storeroom again. Seeded: the deadline moves to spring.
  - Three plans B:
    - a recognised weekend course in the next town (24 euros, energy −3);
    - Herr Becker as contact person for a while;
    - waiting and planning.
  - **New canon: Frau Neumann was a member of the old learning circle** and kept quiet out of shame. She gives you her handwritten timeline.
  - A keep question on «wenn» and «falls».
- **Whisper below 0.8:** 1 line («wenn/falls», 0.78; it sounds correct).
- **Test:** `tests/life_s06e04.js`, local 212/0 (all routes, thirty-plus earlier episodes replayed on the server).

## S06E05 «Der Vorschlag für alle» (season 6 finale)

- **Authored here and needing review:**
  - Every German line.
  - The evening presentation to Herr Albers of the building management. He is narrated only and has no voice.
  - Three cores of the proposal: a learning room, a meeting place for the house, or a weekly plan with both.
  - A clear responsibility sentence.
  - Seeded question from Herr Albers: who pays for damage. You either answer at once or put everything in writing by Monday.
  - The old opening card explains the name: «Hier darf jeder bei null anfangen.»
- **Whisper below 0.8:** 0 lines.
- **Test:** `tests/life_s06e05.js`, local 218/0 (all routes, thirty-plus earlier episodes replayed on the server).

## S07E01 «Die offene Tür» (season 7 «Zuhause ist ein Verb» opener)

- **Authored here and needing review:**
  - Every German line.
  - The open day on Saturday at three.
  - Three ways to invite the house:
    - cards in every letterbox;
    - a poster on the board;
    - knocking on doors.
  - Jonas reacts to a polite request, an order, or a question about his idea.
  - Seeded: neighbours come to help paint.
  - The key moves from the drawer to the hook by the door.
  - The sender replies (`sender_replied`).
- **Whisper below 0.8:** 3 lines.
  - «Stell sie da hin. Schnell.» (0.60) is a deliberately short and curt line.
  - «Jawohl, Chef» was heard correctly apart from one word.
  - «Vierzig Wohnungen» was heard correctly apart from one word.
- **Test:** `tests/life_s07e01.js`, local 224/0 (all routes, thirty-plus earlier episodes replayed on the server).

## S07E02 «Jeder hat seine Version»

- **Authored here and needing review:**
  - Every German line.
  - **New canon: the sender is Daniel Krämer**, a former volunteer and student. The key record says «D. Krämer» returned the key. Frau Neumann always believed it was Ingrid.
  - The same handwriting on the draft and on the notes.
  - Seeded: an old group photo is found or stays missing.
  - Three ways to plan the open day: welcome everyone, meet the sender first, or let the group decide.
  - Herr Becker sums up the three versions in reported speech («sie sagt, es sei Ingrid gewesen»). A keep question explains «dass» and «er komme».
- **Whisper below 0.8:** 2 lines.
  - «ein D. Krämer» (0.64): the voice reads the initial as a letter. This is intended, because the record only has initials.
  - The café-in-the-rain line was heard correctly apart from one word.
- **Test:** `tests/life_s07e02.js`, local 230/0 (all routes, thirty-plus earlier episodes replayed on the server).

## S07E03 «Die Nacht davor»

- **Authored here and needing review:**
  - Every German line.
  - The evening before the open day: forty name cards, tea for forty, and chairs and tables.
  - Jonas reacts to giving orders, splitting the tasks, or doing everything together.
  - The key from the hook is missing. You can search now, ask for a spare, or search later.
  - Seeded: Amira finds the tag with the key, or only the tag with a broken ring.
  - **New canon: the player's old key from S01E01 opens Room 0.** It gets the tag «Raum null».
- **Whisper below 0.8:** 4 lines, all at 0.73. All were heard correctly apart from one or two words: «Namensschilder», «Wasserkocher», «Kante» and «spätestens».
- **Test:** `tests/life_s07e03.js`, local 236/0 (all routes, thirty-plus earlier episodes replayed on the server).

## S07E04 «Der Raum wird lebendig»

- **Authored here and needing review:**
  - Every German line.
  - **New voice: Daniel Krämer**, with the voice `DANIEL` (thorsten, pitch 40) added to `cast.json` and a colour added in `life.js`. He arrives with a bicycle helmet and is never shown in a picture.
  - Talking to Daniel:
    - welcome him with tea (+2);
    - ask why he sent the notes without a name (+1);
    - blame him (−1);
    - ask him to speak more slowly (keep).
  - Fifty guests and room for thirty. Three ways to make room:
    - open the courtyard (energy −2);
    - short tours in groups of ten;
    - squeeze in, with Sofia's tea for 15 euros.
  - Seeded: a neighbour from the third floor complains about the noise, then stays for cake.
  - Wish cards: homework, practising German, just talking.
  - Daniel offers to help with homework on Tuesdays.
- **Whisper below 0.8:** 4 lines.
  - The two forms of the "blame" choice, «Wegen Ihnen war Raum null jahrelang zu/geschlossen.» (0.57). The model sentence is clear when you listen to it, but needs a human check.
  - Lina's welcome (0.77) and Amira's noticeboard line (0.76) were heard correctly apart from one word.
- **Test:** `tests/life_s07e04.js`, local 242/0 (all routes, thirty-plus earlier episodes replayed on the server).

## S07E05 «Ein Ort zum Neuanfangen» (season 7 finale, last episode for now)

- **Canon (continuity sheet):**
  - a bright Monday morning;
  - Lina, Frau Neumann and Herr Becker at the table with a folder;
  - the key ring handed from Frau Neumann to Lina;
  - Lina, Jonas and Amira planning;
  - the riverside path and the open door.
- **Authored here and needing review:**
  - Every German line.
  - **New canon:**
    - Herr Albers of the building management lets Room 0 be a room for everyone for a year, free of charge, on two conditions: a fixed weekly plan and one responsible person;
    - Frau Neumann hands the keys to Lina.
  - Talking to Frau Neumann:
    - agree on Lina;
    - thank her (+2);
    - ask her to stay once a month;
    - ask what «abgeben» means (keep).
  - The weekly plan:
    - homework help on Tuesdays with Daniel (energy −2);
    - a language café on Thursdays with Sofia's tea (10 euros);
    - something different every day (stress +2).
  - Seeded: a mother from the third floor signs up her son for maths on Tuesday.
  - An epilogue by the river looks back on earlier choices. These lines are shown only if the matching flag is set:
    - the path (training, study or career);
    - the lost deposit, or the declined shortcut;
    - the weekend course;
    - the lost or found key;
    - how Daniel was received.
  - The ending line: «Herzlich willkommen.» There is no next episode. The recap shows "the last episode for now".
- **Whisper below 0.8:** 0 of 47 lines.
- **Test:** `tests/life_s07e05.js`, local 251/0 (all routes, thirty-plus earlier episodes replayed on the server).

### Player fix found while finishing the season (all episodes)

- The recap screen quoted `E.beats.find(id === "hook").lines[0]`. Only S01E01, S07E01 and S07E03 have a beat called `hook`.
- In every other episode the recap would throw, and the player would not reach the "Save and back" button.
- No existing test reached a recap after S01E01, so nothing caught it.
- **Fix in `life.js`:** the recap uses the beat called `hook`, or else the last beat that sets a `hook_…` flag. It also handles an episode without `next`.
- **Build check:** `life_build.py` now refuses an episode with no such beat.
- **Browser check:** `tests/life_play.js` now also plays S01E02 and S07E05 to their recap in a real browser. It checks that the recap shows the closing line, the next episode for S01E02, and the end text for S07E05. Local result: 123/0.
