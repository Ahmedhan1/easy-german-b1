# Quality: what was checked, what was wrong

Started 2026-12-29 (third brief: quality, correctness, capacity). One line per fault. "Production" says whether the live
site has the fault too. Student results of the past are never recalculated; where a key changed, the line says so.

## Checked so far

| Area                                                                                                                      | Checked                                | Not checked, and why                                                |
| ------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- | ------------------------------------------------------------------- |
| Lesson videos: questions against the transcript                                                                           | 240 questions of 65 videos             | 721 questions of 235 videos: no transcript here, YouTube is blocked |
| Lesson videos: form of all questions (test)                                                                               | 961 of 961                             | –                                                                   |
| Kids' course videos                                                                                                       | 0 of 221 seen                          | YouTube is blocked; their questions no longer depend on a scene     |
| "Watch" films                                                                                                             | 1 of 43 with a transcript              | YouTube is blocked                                                  |
| Job-course videos: questions read                                                                                         | 120 of 120                             | –                                                                   |
| Exam bank: keys read                                                                                                      | 240 of 240                             | –                                                                   |
| Listening: texts and questions read                                                                                       | 105 of 105 texts, 445 of 445 questions | recordings not listened to                                          |
| Placement test, grammar, reading, kids' texts, C1 book, job German, speaking, writing, homework, games, articles, lexicon | not yet                                | being read                                                          |

## Faults

| #   | Place                                             | Problem                                                                                        | Severity | Evidence                  | Correction                                                                    | Production | Status |
| --- | ------------------------------------------------- | ---------------------------------------------------------------------------------------------- | -------- | ------------------------- | ----------------------------------------------------------------------------- | ---------- | ------ |
| 1   | Video player, all levels                          | A question opened although its scene had not been seen (jumping forward)                       | high     | player code, browser test | only a scene that was played opens its question; skipped ones come at the end | yes        | fixed  |
| 2   | Lesson videos, 50 questions                       | The film stopped before the sentence with the answer had ended                                 | high     | transcript times          | stop moved to the end of that subtitle                                        | yes        | fixed  |
| 3   | Lesson videos, 14 questions                       | "Which word did you hear?" with the answer _Musik_: a note of the subtitles, never said        | high     | subtitles `[Musik]`       | removed                                                                       | yes        | fixed  |
| 4   | Lesson videos, 31 questions                       | Broken, cut-off or untraceable sentences, or a verb offered as a noun                          | high     | transcript                | removed                                                                       | yes        | fixed  |
| 5   | Lesson videos, 13 options                         | Wrong options that were no German                                                              | medium   | read                      | replaced                                                                      | yes        | fixed  |
| 6   | Kids' course, 221 videos                          | Three questions about words of the unit at fixed places (28, 55, 82 %), unrelated to the scene | high     | player code               | asked after the film                                                          | yes        | fixed  |
| 7   | 21 lesson videos without own questions            | Same: word questions in the middle of an unrelated scene                                       | high     | player code               | asked after the film                                                          | yes        | fixed  |
| 8   | Job course b1-05 q1, b1-08 q5, b1-02 q5, c1-06 q1 | Two right options, or a wrong key                                                              | high     | read                      | question or option replaced                                                   | yes        | fixed  |
| 9   | Listening B1 "Probleme mit der Heizung", q1       | "seit Montag früh" can be true as well: she wrote on Monday, three days ago                    | medium   | text                      | option is now "seit gestern"                                                  | yes        | fixed  |

Past results: numbers 8 and 9 count towards the best score of a lesson. Nothing stored was changed.

## For a human German teacher

- Job course b1-03 teaches the old spelling alphabet (Anton, Berta …); DIN 5009 has used city names since 2022. Both are in use.

## Tests that keep these faults away

- `platform/tests/unit/video-questions.test.ts`: numbers 2 (order), 3, 4, 5 and the index of films with questions
- `platform/tests/e2e/app.spec.ts`: "a film asks about a scene only once it has been seen"
- `10_platform/tests/kids.js`, `10_platform/tests/lesson_videos.js`: numbers 6 and 7
