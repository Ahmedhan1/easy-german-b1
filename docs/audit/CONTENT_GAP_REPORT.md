# Content gap report

Rule 15 applies to everything here: no learning content, exam answer, audio script or recording was changed without an authoritative source. The gaps are listed so the content owner can decide. Nothing was invented, including university, visa or scholarship information.

## Gaps between what is promised and what exists

| ID | Promise (where) | What exists (measured) | Gap |
|---|---|---|---|
| SUB-01 | Exam package: "4 full timed mock exams" (`/api/config`) | Per level: 1 full timed level exam (5 parts, 60 min) + 3 interim tests of 10 items each (`learn/exams.json`) | 3 full mock exams per level, or a text change |
| SUB-03 | Ziel / Komplett: visa steps, job openings, community contacts, CV and interview training | Not in the platform. Delivered by people, if at all | Owner to confirm who delivers it |
| — | C1 package | "Coming soon", cannot be ordered | C1 content does not exist; correctly marked |
| BOOK-01 | Books: recorded German voice for the book sentences | Recordings are made by CI but were never deployed (`/_dabei/v/band1.json` 404). Readers hear a platform recording where one exists for the exact sentence, otherwise the browser's voice | Deploy (blocked by CI) |
| KB-01 | Course books (Kursbuch): a printed CD track symbol on 8 exercises | No recording for those 8 exercises among the 791 tracks; the printed numbers belong to other exercises of the edition held (verified by the tracks' spoken announcements) | 8 recordings from the matching CD edition (BOOK_AUDIO_AUDIT.md) |
| — | Course-book transcripts | 19 of 478 units carry transcripts, covering 37 of the 791 tracks | Transcripts exist only where the publisher's material had them |
| EX-06 | A1 exam clip 1: "Hallo, hier ist Tom" | Read by a female voice | Change voice or name (owner) |
| AU-02 | Voice C in the exam listening texts | 13 % of longer sentences unclear (automatic listening, earlier round) | Re-record (owner approval) |

## Course-book audio coverage (live KV `BOOKS`, read-only)

- 33 course-book documents.
- 478 units across 15 book series.
- 1,619 printed exercises.

| Audio attached at | Count |
|---|---|
| exercise | 124 |
| page | 260 |
| unit | 68 |
| audio keys in KV (`dabei:kbaud:*`) | 791 tracks across these 452 attachment points; all referenced, none orphaned |

## What was verified to be complete

- **Books per level** match every package text: A1 5, A2 6, B1 7, B2 5 (`/api/shop/catalog`).
- **Level exams** exist for A1, A2, B1 and B2, each with all 5 parts.
- **Interim tests:** 3 per level.
- **Grammar Compass, videos and learn files** are gated by `mayRead`. `tests/levellocks.js` checks that each level opens only its own files.

## Development cycle 2 (2026-12-12)

| ID | Before | Now |
|---|---|---|
| SUB-01 | Read as «1 full exam per level». The training area actually already had one full Goethe-format mock exam with rotating content | **4 numbered mock exams per level**, built from the existing items with no overlap (exam *n* = set *n−1*; 15 reading, 20 listening, 10 writing and 8 speaking items per level are enough). No item was written or changed. Module times are shorter than the official ones; the screen says so |
| BV-01 / BOOK-01 | Voices made in CI, dropped when any test failed | Voices are now made by their own workflow and stored in the private R2 bucket; the deploy takes them from there (`book-voices.yml`, `deploy.yml`). **Still not live:** it needs CI (billing) and one books deploy (owner approval) |
| SUB-03 | Visa steps, job openings, community contacts, CV and interview training | Unchanged: the owner must confirm who delivers it (PRODUCT_COMPLETENESS_REPORT.md, «owner» rows). Nothing about visas, universities or jobs was written |
| COM-03 | «217 video lessons» on the home page | Not verified: the count lives in the production DB. W10 asks the owner to confirm the count (23 books · 597 chapters · 80 video topics were found) |

Still missing, unchanged: telc- and ÖSD-specific formats, C1 content, 8 course-book CD tracks (KB-01) and the voice C re-recordings (AU-02).


## Development cycle 3 (2026-12-12)

Prioritised content plan. Every item needs an author or a licensed source. **No placeholder and no unlicensed material.**

| Priority | Content | Why | Needs | Effort |
|---|---|---|---|---|
| 1 | Owner wording W8–W10 (homepage promises) | the promises must match the product before selling | owner approval of exact text | ½ h after approval |
| 2 | Voice C re-records (AU-02), A1 clip voice (EX-06) | clarity in listening | owner approval; then the tools run | 1–2 h |
| 3 | Germany guide figures re-check (GER-01) | amounts change every January | an editor with a normal browser | 1 h, then every quarter |
| 4 | 8 missing book recordings (KB-01) | exercises without a player | the matching CD edition from the publisher (licence) | depends on the source |
| 5 | telc-format and ÖSD-format practice tests | students ask for them | a licensed or self-written test set, checked by a teacher | 2–3 weeks per level |
| 6 | C1 level (lessons + exam) | the package is «coming soon» | author team; same structure as B2 | 6–8 weeks |
| 7 | More Beruf fields (e.g. Elektro, Erziehung) | job focus | subject author | 1 week per field |
