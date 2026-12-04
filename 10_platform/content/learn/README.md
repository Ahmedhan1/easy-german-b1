# Learning area (student app) – content and plan

Everything here is written by hand (no text is generated while the student uses the app). `tools/learn_build.py`
checks it and writes `public/learn/*.json`; `tools/learn_img.py` draws the pictures of the reading texts
(`public/learn/img/*.svg`, our own drawings). The pages are in `public/app/learn.js`; the test is `tests/learn.js`.

```bash
python3 tools/learn_img.py      # pictures
python3 tools/learn_build.py    # stops and lists the words that still need a dictionary entry
node tests/learn.js             # site on :8788
```

| File | What | How to add |
|---|---|---|
| `reading.txt` | long texts per level, with questions | `@text` block (format at the top of the file); every word must be in `lex*.tsv` |
| `lex1_base.tsv` … `lex5_more.tsv` | the dictionary behind «tap a word»: lemma, forms, grammar, Arabic, English | one line per word; add the forms that occur in the texts |
| `writing.json` | exam-style writing tasks (Goethe/telc format), phrases, checklist, model answer | one object per task |
| `exams.json` | exam formats per level (Goethe, telc), tips, official model tests, the practice test in the Kursbuch, periodic tests | tests: the right option is always first, the app shuffles |
| `fun.json` | series, cartoons and clips (embedded from the official channels), key words, task, questions | only videos whose owner allows embedding (check `youtube.com/oembed?url=…` → 200) |

## The phases (as asked by the owner)

Every phase: 1. research, 2. review of what we have + plan, 3. build, 4. test.

| Phase | Research | Review / decision | Built | Tested |
|---|---|---|---|---|
| 1 Book B1-2 | OCR of the 117 pages, chapter pages, publisher's key | plan `05_digital/scale/kursbuch/plan/B1-2.txt` (K5→25, K6+7→26, K8+test→27) | 34 units, 211 exercises, keys, audio, en/ar instructions (`instr/4.tsv`) | build report, live KV |
| 2 Learning path / navigation | where students get lost: 12 flat tabs | three groups (Learn / Course / More), «Mein Lernweg» per level (7 steps in order), «today» card on home | `learn` view, nav groups | `learn.js` |
| 3 Reading | levels and text length per CEFR level | 3 texts per level (A1 ~160 → B2 ~300 words), pictures, tap-word dictionary, 6–8 questions with explanations | `read` view, 936 entries | every word covered, quiz, overflow |
| 4 Exam training | Goethe/telc formats and official free model tests (goethe.de Prüfungstraining A1–B2, telc free downloads) | per part: time, tasks, Arabic tip; link to the Kursbuch practice test; periodic tests | `prep` view, 8 periodic tests (80 items) | links, test scoring |
| 5 Writing | Goethe/telc writing tasks per level | 3 exam-style tasks per level with Redemittel, checklist, timer, model answer, correction | `write` view | phrases, word count, correction |
| 7 Practice every day | what keeps learners going: spaced review, dictation, a small daily goal | vocabulary trainer (Leitner boxes, flashcards + typing), dictation from the reading texts (word-by-word check), streak + daily goal, progress on the server (`/api/me/learn`, table `learn_progress`), summary in the trainer/admin student list | `words`, `dict` views | `learn.js` (incl. a second device) |
| 8 Speaking + more practice | speaking is the part learners practise least; more exam-style tasks and tests | speaking practice from the reading texts (listen, repeat, the browser's speech recognition compares word by word; self-rating where it is missing), a 3rd periodic test and a 4th writing task per level | `speak` view, 12 tests, 16 writing tasks | `learn.js` (fake recogniser) |
| 6 Entertainment | embeddable official sources: DW (Nicos Weg, Jojo), WDR (Die Maus), Easy German; logo! (ZDF) does not allow embedding | key words + a task while watching + questions on the words and phrases | `fun` view, 19 videos | plays inside the platform |

## Next steps
- More texts: aim for one new reading text per level every two weeks (same format).
- More videos per level as DW and WDR publish them; keep checking embeddability.
