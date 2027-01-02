# Academic report 2: full review of the adult course A1–C1 and of its films

January 2027. Reviewer: a program-supported reader, **not a certified teacher**. No human has checked these corrections. Plan: `ACADEMIC_ROADMAP_2.md`.
Every correction with source, before, after and reason: `review-2/faults.tsv`. Nothing was deployed; no live or staging system was touched.

## 1. What was read

| | First reading | Second reading (C1 down to A1, looking for proof against the first) |
| -- | -- | -- |
| Grammar: rules, 1,098 exercises, steps, finer points | all | all exercise keys; 0 wrong |
| Chapter tests (200 questions) | all | all; 0 wrong |
| Listening: 113 recordings, 477 questions | all | all texts and questions; 19 corrections |
| Reading: 88 texts | all | C1, B2, B1 down to `b1-klima`, 11 of 15 A1 texts; 2 corrections. **The other B1 texts, A2 and four A1 texts were not read a second time** |
| Speaking, writing, pronunciation, check lists, level tests, 3,000+ dictionary rows | all | **not read a second time** (programs checked form, articles, plural and verb forms) |
| Homework texts | the sentences that `hw_plan.py` builds and the tasks they come from | – |

## 2. Faults found and mended

| Kind | Entries | Examples |
| -- | -- | -- |
| Film question or film | 255 | see section 4; one entry can stand for many questions |
| Translation (word cards, glosses) | 93 | Vollzeit shown as Teilzeit; „werden“ shown as „been“ |
| Verb, article, plural form | 49 | incomplete verb cards |
| Wrong answers that are not fair | 27 | one wrong answer contained the other, so both could be ruled out |
| Facts | 25 | ticket price, food waste, meat, comma rule of July 2024, a study cited for the wrong skill |
| German | 22 | „Kein Baum darf … Anteil“ → „Keine Baumart“ |
| Explanation | 19 | missing or unclear reason |
| Spelling 10, task 6, key 2, level 2 | 20 | |

**After:** no known fault of these kinds is left in what was read twice. In what was read once, faults are likely to remain: the second reading of the
listening part found 19 that the first had missed.

One cause was technical: dictionary files were read in the order 1, 10, 11, 12, 2 …, so later meanings covered the basic ones. This is fixed in `learn_build.py`.

## 3. New material (own texts, invented people)

| | Reading | Listening | Mediation Arabic → German |
| -- | -- | -- | -- |
| A2 | 5 (concert, series, a life, family news, programme) | 4 | 2 |
| B1 | 5 (fall of the Wall, two states, who lives here, having a say, series) | 4 | 2 |
| B2, C1 | – | – | 2 each |

- They carry the mark `xt`: in the library and as one optional step a week in the plans, but **in no course week**. A test proves that the weeks are the same with and without them.
- Running words: A2 5,122 → 6,596, B1 6,739 → 8,518.
- The message to pass on is shown in Arabic (Arabic page), English (English page) or both (German page).
- The lists of reading and listening show the words read and heard this week. It follows the account; books and daily reading are not counted.
- C1 hours: the plan says on day 1 that about 90 hours are required, about 55 more are optional and most of these are needed for an examination.

## 4. Films

- **Unproven keys: 0.** 717 questions in the lessons and 211 in "Watch and learn" rested on speech we cannot prove (no subtitles in the repository; YouTube and DW do not allow fetching them). They are replaced by
  viewing tasks with a self-check and by questions about the key words that are right without the film. 240 lesson questions (65 films) are proven by `platform/scripts/film-proof.py`, 6 more by reading the subtitles of their film.
- 19 lessons have films that fit better. All 1,582 films exist, may be embedded and have the stated length (`bun run videos:check`, 0 faults). They were chosen by title, channel and length, **not watched**.
- Still weak: `l-c1-geld-verhalten`, `c1-mehrsprachig`, `b1-deutschlandticket` and several C1 lessons with street interviews of about B1/B2. No better film was found.

## 5. Plans

`plan-principles.ts`: 0 faults in all plans. New rules: every step says how long it takes, and a step for learning says how and what for (about 500 optional steps in each language did not); every extra lesson stands in each plan of its level once, optional, after day 14, never on a test day.

## 6. Research

The network allows no opening of the journals. A second, independent search confirmed the numbers now marked `[search ×2]` in `LEARNING_STRATEGY.md`. Corrected: Jeon & Day (0.70 could not be found again; about 0.5 to 0.6), Hamada 2020 (is about reading, not listening), known words (the replication did not fully support 98 %).

Facts in the new texts were checked by search: bpb.de and berlin.de (13 August 1961, 9 October and 9 November 1989, recruitment agreements, flight from the GDR), destatis.de (26.3 % with a history of immigration), gesetze-im-internet.de (citizenship test 17 of 33, works council), auswaertiges-amt.de (several nationalities since 27 June 2024).

## 7. Recordings and files

- 861 new recordings (voices of the project), 270 old ones no longer used. Speech recognition heard 424 new sentences of three words or more: 420 as written. The four others are `Na siehst du.`, `Das war nichts für mich.`, `4:30 = Es ist halb fünf.` and a name spelt letter by letter (`l-a2-konzertkarten`); a person should listen to them. Single words and shorter phrases were not checked. All 915 tests of the platform pass.
- Limit of 20,000 files: the voices `s` and `n` moved to `05_digital/scale/voice` (books host). `10_platform/public` now has 19,345 files. **At the release the books site must be published first**, otherwise these two voices are silent in the old app; the new platform falls back to the old address.

## 8. What a certified teacher should read

1. The 8 mediation tasks with their sample answers, and the 10 new reading texts, above all `b1-zweistaaten` and `b1-vielfalt`.
2. Level of the new B1 texts (Passiv, `ohne dass`, `wer … will`).
3. The Arabic of the new explanations (written, not checked by a native reader).
4. A sample of A1–B1 reading, speaking and writing, which were read once only.

## 9. Not proven, and for others

- The new pages (message in a writing task, words of the week, text under the films) passed type check and tests, but nobody has looked at them in a browser.
- `platform/docs/VERIFICATION.md` breaks the formatting rule of `bun run check`; it belongs to another session and was left alone.
- `10_platform/tests/gram_extra` needs the local site and was not run completely.
