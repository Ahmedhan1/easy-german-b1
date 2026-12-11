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
