# LIE OR DIE – story bible (canon; every stage script must agree with this file)

**Tagline:** *Jede Aussage hat ein Ende. Entweder stirbt die Lüge – oder die Wahrheit.*
Original story, fictional city **Lindenhafen**, fictional institutions. No real company, authority, person or procedure.
Non-graphic: nobody is hurt; what can "die" is a career, a reputation, a project – or the truth.

## The player
**Mara Seidel** (40), Prüferin at the *Unabhängige Prüfstelle Lindenhafen* (UPL): an independent office that checks
disputed statements before the city decides who is to blame. The player *is* Mara: her lines are the player's choices.
Her rule: *"Ich glaube niemandem. Ich glaube Belegen."* Every season ends with a verdict that protects someone innocent.

## The hidden thread (revealed piece by piece)
**Konrad Eber** (52), head of the city's *Stabsstelle Dokumente und Förderung* (records + grants).
He quietly moves public money to a contractor (*Signaltechnik Nord*) by creating "versions" of decisions and by
pushing blame onto small people. In every case one detail points to him; the player only *sees* him in S06 and
brings him down in S07 with seven sealed findings (the seven envelopes) – one per case plus the original record.

| Season | Level | Case | Who looks guilty | What really happened | Eber's fingerprint |
|---|---|---|---|---|---|
| S01 Die Gästeliste | A1 | Original tape of the *Lindenhafen-Rede 1989* gone from the Stadtgalerie preview | Nora Weiss (curator) | Nora moved it into the archive safe: the loan papers for a "restoration" were fake – someone wanted to swap original for copy. | 5th guest "K. E." on the receipt roll; the fake loan request came from his office address. |
| S02 Ein Signal ohne Zug | A2 | Train driver accused of passing a red signal | Jonas Hartmann (driver) | Signal showed amber with no train ahead: a cheap signal module failed. The dispatcher's clock ran 3 min fast (mistake, not lie). A "passenger witness" statement was fake. | Signal module from Signaltechnik Nord, paid from his grant budget; fake witness letter sent from Stabsstelle printer. |
| S03 Die geliehene Stimme | A2+ | Voice note "Ich habe die Akten weggeworfen" sent to the press in archivist Lukas Kern's voice | Lukas Kern | Words were cut out of Lukas's public lecture (room tone = lecture hall). Nina published too fast (mistake). | Copy of the lecture recording was ordered by his office two days before. |
| S04 Die verschwundene Förderung | B1 | 40 000 € youth-music grant missing | Daniel Roth (project leader) | Nobody stole it. Sabine Kahl (finance) back-dated an approval under pressure; the money was re-booked to another account. | Re-booking approved with his override; target account = Signaltechnik Nord. |
| S05 Der Zeugenraum | B1+ | Key witness Tessa Brandt withdraws her statement | Tessa (perjury?) | Tessa, a clerk in Eber's office, saw boxes of files moved at midnight. She withdrew after a threat to her job; sister Leona covered for her. | The midnight move of the "seven copies"; the threat came by phone from his line. |
| S06 Das Haus der Versionen | B2 | Seven different versions of one council decision in the archive | Lukas (archive) / "system error" | Eber used the archive admin override to replace pages; he hides behind a "rule of authority". The original survives in a sleeve with a watermark. | He is interviewed directly; the override log and the watermark expose him. |
| S07 Die Anhörung | B2+ | Public hearing; seven envelopes | – | The player rebuilds the full timeline across all cases; Tessa returns as witness; the final statement holds. | Exposed; Nora, Jonas, Lukas, Daniel, Tessa cleared. |

## Cast (matches the stills; see SHOTS.md)
| Name | Look in stills | Role | Voice |
|---|---|---|---|
| Mara Seidel | dark hair, charcoal coat, silver watch | player, Prüferin | kerstin (calm) |
| Nora Weiss | grey bob, round glasses, dark-green jacket | S01 curator; S04/S05/S07 reviewer at the Kulturamt, Mara's ally | mls voice A |
| Elias Brand | silver hair, glasses, olive cardigan, dark scarf | S01 Haustechniker of the gallery | thorsten (low) |
| Jana Bender | ponytail, beige jacket | S01 journalist | mls voice B |
| Yusuf Aydin | dark curls, round glasses, blue overshirt | Mara's audio/data analyst from S02 | mls voice C |
| Jonas Hartmann | blond, olive work jacket | S02 train driver | thorsten |
| Birgit Lenz | red hair, light-blue blouse, headset | S02 dispatcher | mls voice D |
| Lukas Kern | grey crop, brown cardigan, white gloves | S03 archivist (also S06) | thorsten (slow) |
| Nina Kroll | dark curly hair, black jacket | S03 reporter | mls voice E |
| Sabine Kahl | blonde bob, grey cardigan, leather folder | S04 finance officer | mls voice F |
| Daniel Roth | dark hair, olive shirt, leather folder | S04 project leader | mls voice G |
| Tessa Brandt | short dark pixie cut, grey-green jacket | S05/S07 witness, clerk in Eber's office | mls voice H |
| Leona Brandt | shoulder-length light brown, beige coat | S05 Tessa's sister | mls voice I |
| Konrad Eber | navy suit, silver temples | S06 head of the Stabsstelle | thorsten (formal) |
| Sprecher/in | – | case titles, system voice | kerstin |
| Vorsitzende | – (voice only) | S07 chair of the council hearing | kerstin (low, room) |
| Sprachnachricht / Anrufer | – (voice only) | anonymous voice memos and callers in the rhythm rounds (often mistaken, never a cast member lying) | thorsten (radio) |
| Holger Eber | – (named only) | managing director of Signaltechnik Nord; family link to Konrad is a *hint, not proof* (S07-02) | – |

Voice column = original plan. The build uses only the two cleared models **kerstin-medium** and **thorsten-medium**,
shaped per speaker in `cast.json` (pitch/tempo/EQ/effect); the MLS voices are not used. Retuned after Whisper QA:
Jana (pitch 140, tempo 0.95) and Nina (pitch 160, tempo 0.92).

**Voices (final, see cast.json):** the MLS speakers were tested (79 of 236, one sentence each, Whisper small): best 0.88 of the
words understood, too unclear for learners. Every character is therefore Kerstin (CC0) or Thorsten (CC0) shaped with its own
speed, pitch and EQ; the variants scored 0.97–1.00 in the same test (two sentences each). Eber and the narrator get a room sound,
Birgit's headset and phone calls a radio band.

## Levels
S01 = Level 1 (A1) · S02 = 2 (A2) · S03 = 3 (A2+) · S04 = 4 (B1) · S05 = 5 (B1+) · S06 = 6 (B2) · S07 = 7 (B2+).
Each level has 5 stages; a stage unlocks when the previous one is solved. Language is graded per level:
A1 short main clauses, present tense, numbers/times/places; A2 Perfekt, weil/dass, times; B1 Präteritum of modals,
Passiv, Konjunktiv II for politeness, formal letters; B2 reported speech (Konjunktiv I), nominal style, nuance,
hedging; B2+ argumentation, legal-formal register.

## Stage structure (every stage, ~8–12 minutes)
1. **Cold open** (SC01, 4 shots): cinematic 2.5D camera, music, voiced lines.
2. **Spur** (SC02): a place; the player inspects evidence cards (C shots + documents drawn in HTML) and picks the key detail.
3. **Verhör** (SC03): interview – choose questions, hear answers; statements go to the notebook.
4. **Board** (SC04): a reasoning puzzle – order a timeline, match evidence to claims, or compare two documents.
5. **Lüge oder Wahrheit** (SC05): the rhythm round – statements come one by one against a beating clock; mark
   WAHR / LÜGE / IRRTUM or present the right evidence card. Credibility (Glaubwürdigkeit) falls on wrong calls;
   at zero the case "dies" and the stage restarts from the last checkpoint (no new session is charged).
6. **Urteil** (verdict) + debrief: who did what, the real motive, phrases learned, score.

Scoring (server, 100): 30 reasoning steps · 25 evidence · 20 lie/mistake/omission calls · 15 comprehension ·
10 hints/clean play. Speed only breaks ties in the weekly ranking.
