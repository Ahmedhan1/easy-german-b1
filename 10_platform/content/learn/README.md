# Learning area (student app) – content and plan

Everything here is written by hand (no text is generated while the student uses the app). `tools/learn_build.py`
checks it and writes `public/learn/*.json`; `tools/learn_img.py` draws the pictures of the reading texts
(`public/learn/img/*.svg`, our own drawings). The pages are in `public/app/learn.js`; the test is `tests/learn.js`.

```bash
python3 tools/learn_img.py      # pictures
python3 tools/learn_build.py    # stops and lists the words that still need a dictionary entry
/opt/tts/bin/python3 tools/voice_build.py --qa   # records new sentences/words with the natural voices, then checks them with Whisper
node tests/learn.js             # site on :8788
node tests/learn2.js            # content amounts per level + grammar / speaking / writing pages (AR phone, EN, DE phone)
```

| File | What | How to add |
|---|---|---|
| `reading.txt` | long texts per level, with questions | `@text` block (format at the top of the file); every word must be in `lex*.tsv` |
| `lex1_base.tsv` … `lex6_more.tsv` | the dictionary behind «tap a word»: lemma, forms, grammar, Arabic, English | one line per word; add the forms that occur in the texts |
| `exams.json` | exam formats per level (Goethe, telc), tips, official model tests, the practice test in the Kursbuch, periodic tests | tests: the right option is always first, the app shuffles |
| `fun.json` | series, cartoons and clips (embedded from the official channels), key words, task, questions; `playlists`: whole official playlists (or one long official video, `yt`) per level | only videos/playlists from the owner's own channel that allow embedding (check `youtube.com/oembed?url=…` → 200); no re-uploads by other channels |
| `reading_a1.txt` … `reading_b2.txt` | 15–20 texts per level: `img` (an existing licensed photo `de/*.webp` or our drawing; leave empty rather than use an unrelated picture), key words `voc`, expressions `ex`, grammar note `gram`, questions incl. true/false and order | same `@text` format as `reading.txt` |
| `listening_a1.txt` … `listening_b2.txt` | 17 more listening activities per level (20 in all): `@h id \| lv \| kind \| title`, `who`, `sit`, `pre` (task before listening), lines `A:` `B:` `C:` `D:` `N:`, `W` words, `Q` questions (right option first) | voices: A kerstin (woman), B/N thorsten (man), C ramona (a second woman), D karlsson (a second man); then `voice_build.py` (and `--qa`, `--fix`: Whisper checks every sentence) |
| `writing.json` | 10 tasks per level; `voc: [[de, ar, en]]` key words; `exam` always starts «Übung im Format …» (practice, not an official exam) | one object per task |
| `speaking.json` | 8 speaking units per level (introduce yourself, ask, request, describe a photo, role play, present, plan together, discuss): task (de/ar/en), preparation, phrases, a recorded model dialogue, key words `need` for the speech check, checklist, optional licensed photo | then `voice_build.py` (lines and phrases are recorded) |
| `grammar_a.txt`, `grammar_b.txt` | 32 grammar topics (A1 10, A2 8, B1 8, B2 6): `@g id \| lv \| de \| en \| ar`, `K` regex that links the topic to reading texts, `R ar \| en` rule, `F aff \| neg \| question` forms, `X wrong \| right \| ar \| en` typical mistakes, `Q question \| right ; wrong ; wrong \| ar \| en` exercises (≥6) | videos come from `grammar_videos.txt` (official channels, checked for embedding) by topic id |
| `listening.json` | everyday dialogues and announcements per level: speakers, lines, key words, questions (right option first, the app shuffles) | after a change run `tools/voice_build.py` so every line has its recording |

**Voices.** Every sentence the platform reads aloud (reading texts, dialogues, words, the listening parts of the placement test and the level exams) is recorded once with two natural German voices (Piper, CC0: `de_DE-kerstin-medium` woman, `de_DE-thorsten-high` man) by `tools/voice_build.py` into `public/voice/*.mp3` (file name = hash of voice + sentence), list in `public/learn/voice.json`. The player `public/test/speak.js` plays the recording and falls back to the browser voice only for a sentence without one (e.g. a word a student saved from a book). The books use the same player from dabeideutsch.com.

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
| 9 Natural voices, listening, playlists | the browser voices sound robotic; learners need everyday dialogues and long series to binge | recorded natural voices for everything the app reads aloud (3,000+ files, checked with Whisper), a listening section (12 dialogues, two voices, transcript, words, questions), a 4th reading text per level, 29 official playlists (DW, Easy German, Studio 100: Heidi, Biene Maja; Mascha und der Bär), subtitle switch DE/AR/EN, save all words of a video, flip cards, Anki export | `hear` view, `voice_build.py`, 16 texts | `learn.js` |
| 6 Entertainment | embeddable official sources: DW (Nicos Weg, Deutschtrainer, Deutsch im Job), WDR (Die Maus); every playlist is vetted for alcohol, profanity, violence and LGBT topics before it is added; logo! (ZDF) does not allow embedding | key words + a task while watching + questions on the words and phrases | `fun` view, 19 videos | plays inside the platform |

| 10 Content overhaul | what each skill needs per level (CEFR, Goethe/telc formats) | grammar first in the path; 15–20 reading, 20 listening, 10 writing, 8 speaking per level; recommendations from weak scores | `gram` view, speaking units, 4–5 voices | `learn.js`, `learn2.js` |

## Next steps
- Pictures for texts without a fitting licensed photo: `tools/learn_photo.py` (prompts in `photos.tsv`, open model, drawn offline once, checked by eye).
- More texts: aim for one new reading text per level every two weeks (same format).
- More videos per level as DW and WDR publish them; keep checking embeddability.
