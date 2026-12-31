# Academic report

Review of the teaching content, December 2026. Reviewer: a program-supported reader, **not a certified teacher**. The road:
`ACADEMIC_ROADMAP.md`. The reasons: `LEARNING_STRATEGY.md`. The comparison: `COVERAGE_MATRIX.md`.

## 1. Checked

| What | How | Number | Result |
| -- | -- | -- | -- |
| Daily plans, 30 volumes in 3 languages | program `platform/scripts/plan-principles.ts`, 0.2 s | 90 files | 342 faults before, 0 now |
| Order of lessons in plan, course and trainer's book | the same course weeks for all three | 5 levels | the old source placed the short tests in other weeks; corrected |
| Grammar against tables of contents and examination aims | by hand | 97 topics before, 101 now | 4 topics and 3 small points missing, closed; 2 come a level later than in the books |
| Reading, listening, speaking, writing against aims and 48 chapters of four course books | by hand | 78 texts, 105 listening, 44 speaking, 52 writing | all aims covered but mediation from Arabic; 9 chapters partly |
| Vocabulary and amount of input | program | 36,000 running words, 3,454 dictionary words | enough at A1, below the B1 list without the interactive books |
| Questions of the lesson films without a transcript | read for language and logic | 721 of 235 films | 10 films corrected, 4 questions removed; 717 remain, **not proven** against the spoken text |
| Trainer's book | 23 of 24 volumes (not the children's) generated as text in both languages | 0 errors | follows the plan; two lines added |

## 2. Changed

- **Plans** (`tools/milestones/daily.py`, all course and examination volumes): a grammar topic is asked again after about 2, 7, 21 and 45
  days, the level before in the first weeks; no question before its lesson; days 1–3 at most 95 minutes and days 4–7 at most 105; a second
  round of speaking, writing or listening in weeks without a new task; 12 short optional pronunciation steps at A1; extra grammar as
  optional steps; the mistakes of the mock examination before the examination.
- **Grammar, new:** `a1-komposita`, `a2-hin-her`, `b1-zweiteilig`, `b1-wortfamilien`, 44 exercises, 46 recordings, 8 open pages. The
  recordings were heard by a speech recogniser; two were unclear and replaced; nobody listened with the ear.
- **Grammar, finer points:** `a2-reflexiv` (einander), `a2-indefinit` (irgend-), `b2-passiv` (without a subject).
- **Films** (`content/learn/heard.json`): `_3EDlSKE7Rg`, `ZwqPIuai6Lc`, `o6myH5OdYJ0`, `qD-OCKiwXjA`, `DZBQxOLloNQ`, `uEr6PXVQiWs`,
  `vIu5q8QQUSY`, `iZnvAYAkgTk`, `eP8ErVqk49I`, `tnW43EKuZew`.
- **Trainer's book** (`trainer_book.py`): each session names the old grammar that came back and the tasks done a second time.
- **Title** of the reading `b1-pflege` in the B1 plans: quotation marks.

A student in the middle of a plan keeps all ticks. New second rounds and optional steps hold nobody back.

## 3. Not checked, and why

- **717 film questions against the spoken text.** None of the transcripts in `01_sources` (566 films) belongs to these films. One plain
  request to YouTube was answered with a bot check, and the attempt ended there. 196 films are by Deutsche Welle, whose site forbids automated reading.
  These questions give an answer at once and store nothing: they lower no mark and block no step.
- **Primary studies and most pages of institutions** could not be opened from the review machine. The strategy marks them `[search]`.
- **Grammar tables of Netzwerk neu and Spektrum**: not found in public. Compared by chapter names only.
- **ÖSD, telc, Instituto Cervantes, Deutsche Welle**: no official number of hours found.
- **PDFs** were not built. `tests/gram_extra.js` passed its file checks, but its part in the browser needs the local site and did not run.
  `tests/bots.js` ran against a plain file server: 241 passed, 5 failed for reasons of that server (type of `.md` files, no `/api/config`).
  Repeat both with the site.

## 4. For the owner

1. **Deutsche Welle:** ask for written permission to use the transcripts of the 196 films for checking the questions.
2. **Publishers (Klett, Hueber, Schubert, Cornelsen):** the chapters of their books are named in the plan with page numbers only. If the
   platform is to show pages or play their recordings, that needs a licence from each of them.
3. **A certified teacher** should read the four new topics and a sample of the film questions.
4. **Pronouns in week 2 of A1** (`a1-pronomen`): mich and mir come before accusative and dative. Moving them is better teaching, but
   changes the order for students who are studying now. Decision wanted.
5. **Hours for C1:** with required steps only (about 763 units from A1) the plan lies a little below the guide value of 800. Either say
   openly that the extra steps belong to it, or make some of them required.

## 5. Proposals for the code

1. **Report a film question.** `platform/src/web/features/lessons/film-question.tsx`: a small button under the options, "Something wrong
   with this question?". It sends `post("/api/me/messages", { body: "Film <id>, question at <second> s: <sentence>", topic: "q" })` once
   per question and thanks. `lesson-video.tsx` must hand the id of the film and the second down. Texts in `texts-films.ts`. Add one line
   "Practice only: this does not count" to the first question.
2. **Extra grammar straight from the plan.** `lessonDays` in `platform/src/web/frame/day-rules.ts` registers every address with three
   parts and locks it until that day. Leave out steps with `k === "mis"`; then `daily.py` (`beside`) can link the topic itself and not
   only the library, and the rule "in no plan file" of `tests/gram_extra.js` becomes "in no required step".
3. **Pronunciation straight from the plan.** `bookAddress` in the same file treats every `u` as a page of the books. Allow a path that
   starts with `/aussprache/`; then each of the 12 steps can open its own sound.
4. **Extra lessons for reading and listening.** `platform/src/course/lessons.ts` leaves out extra topics (`xt`) for grammar only. The same
   filter for `reading.texts` and `listening.items` would allow new lessons (music and film A2, earlier and later life A2, history B1)
   without moving the weeks of anyone.
5. **Mediation.** A task form "A note in Arabic: tell your German colleague what it says" for A2 to B2. It needs a second text field in
   the speaking task and in the marking.
6. **Words read this week.** One number on the progress page (`words` of finished readings) makes the amount of input visible.

## 6. To rebuild at release

- Plan PDFs of all 20 course volumes and of `exam-b1`, `exam-b2`, three languages: **66 files** (`daily.py pdf`).
- Trainer's book: 36 guides of the 15 course volumes, and their 30 screen files (`trainer_book.py`), then `web.json` for the trainer desk.
- Upload the 46 new files of `public/voice` (`platform/scripts/sync-media.ts`). The old site then has 19,878 files; the limit is 20,000.
- The homework plan (`hwplan.json`) did not change: no `hw_sync` is needed.
