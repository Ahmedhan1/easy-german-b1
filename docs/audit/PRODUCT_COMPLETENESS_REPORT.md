# Product completeness report

Date: 2026-12-12 · branch `claude/peaceful-hopper-z1wh4p` · source of the promises: the live `GET /api/config` of
dabeideutsch.com (read-only), the package definitions in `_worker.js` and the pages. The full row-by-row list is in
`COMMERCIAL_PROMISES_MATRIX.csv` (32 promises).

## Summary

| | Count |
|---|---|
| Promises checked | 32 |
| Exist, work, enforced on the server (Local verified) | 16 |
| Closed in code in this cycle | 2 (P22 four mock exams, P32 «Your plan includes») |
| Partial (feature exists, wording stronger than the product) | 6 (P04, P06, P12, P14, P20, P25) |
| Human services, not verifiable in code | 5 (P16, P17, P21, P26, P27) |
| Stronger than the service – owner decision needed | 3 (P29 24/7 trainers, P30 sessions for everyone, P31 «217 video lessons») |

No benefit was removed. **No package text, price or database row was changed.** The live package texts are stored in
the production database (admin → packages) and changing them is a production change, so the wording below is a
**proposal for the owner's approval**.

## What was implemented

### 1. Four timed mock exams per level (SUB-01 → closed in code) – commit `d0f8e4e7`
The exam package promises «4 full timed mock exams». The earlier audit counted only the level exam and the interim
tests. In fact one full mock exam existed (`mockExam` in `app/learn.js`): four modules, a timer per module, listening
played twice, answers kept on reload, a result per module and a review. It rotated its content.
It is now **four numbered exams per level** («Probeprüfung 1–4»):
* exam *n* always uses content set *n−1*. The four exams of a level share **no** text or task (per level: 8 of 15
  reading texts, 8 of 20 listening scenes, 4 of 10 writing tasks, 4 of 8 speaking tasks – checked for A1, A2, B1, B2);
* each exam keeps its own attempt (saved in the browser) and its best result (saved in the student's progress on the server);
* the exam card shows the four exams with *start / continue / best %*. The result page offers *repeat* and
  *next exam*. Older links (the homework plan's «mock exam») open the exam in progress;
* the card says honestly: «Practice exams by dabei in the Goethe format – not official Goethe-Institut exams».

Test: `tests/mockexam.js` 63/63 (phone + desktop). It checks 4 exams, no shared item between exam 1 and 2, the best
result on the server, the card states, and the not-official note. Screenshot: `docs/audit/evidence/mockcard_phone.png`.

Limit (stated honestly): the module times are a **short version** (B1: Lesen 25, Hören 15, Schreiben 30,
Sprechen 12 min; official: 65 / 40 / 60 / 15). «Full» therefore means *all four modules*, not the official length.

### 2. «Your plan includes» on the dashboard (SUB-04) – commits `fea956d4`, `bcf106f6`
Built **only** from what the server grants the account: enrollment levels, access end and grace period, speaking
sessions used/total, the assigned trainer (or «will be assigned soon» when the package includes one), and the book
licence. Every line has an *Open* button to the feature. It does not repeat the package's sales text. A student
without a subscription sees no card.
Test: `tests/plancard.js` 15/15 (a B1 student without sessions or trainer, a Ziel student with 0 of 36 sessions,
an unsubscribed student). Screenshot: `docs/audit/evidence/plancard_phone.png`. Found and fixed on the way: a package
name saved as `{ar: …}` in the admin would have shown «[object Object]» on the package cards in English and German (UI-12).

### 3. SUB-02 (B1 «trainer review») – reclassified, not a missing feature
Every enrolled student's homework appears in the trainers' review queue (`/api/admin/queue`; students without a
personal trainer are visible to all trainers). B1 has no **personal** trainer (`trainer:false`), which is what the
entitlement flag means. The benefit exists. The wording should say «our trainers» (W2).

## Proposed wording (owner approval needed; Arabic to be written in the brand voice)

| # | Package / place | Now (en) | Proposed (en) | Proposed (de) |
|---|---|---|---|---|
| W1 | a1–b2 | A1 exam in Start Deutsch 1 format / B1 exam in Goethe/telc format | Level exam in the style of Start Deutsch 1 / Goethe B1 + dabei certificate | Niveauprüfung im Stil von … + dabei-Zertifikat |
| W2 | b1 | Instant feedback on writing and speaking + trainer review | Instant feedback on writing and speaking + review by our trainers | Sofort-Feedback … + Korrektur durch unsere Trainer |
| W3 | pro | Shadowing reviewed by your trainer | Speaking recordings reviewed by your trainer | Sprachaufnahmen, von deinem Trainer korrigiert |
| W4 | ziel | Goethe / telc / ÖSD prep (mock tests) | Goethe-style mock tests + tips for telc and ÖSD | Probeprüfungen im Goethe-Format + Tipps für telc und ÖSD |
| W5 | komplett | Official B1 and B2 exam prep | Preparation for the official B1 and B2 exams | Vorbereitung auf die offiziellen B1- und B2-Prüfungen |
| W6 | exam | 4 full timed mock exams | 4 timed mock exams with all four modules | 4 Probeprüfungen mit Zeit, alle vier Module |
| W7 | exam | Oral exam simulation | Oral exam practice with recording and feedback | Mündliche Prüfung üben – mit Aufnahme und Feedback |
| W8 | home hero + stats | trainers who follow you 24/7 · «24/7 trainers for subscribers» | trainers who answer you every day (or the real hours) | Trainer, die dir täglich antworten |
| W9 | home hero + stats | weekly speaking sessions · «12 speaking sessions per course» | weekly speaking sessions in the trainer packages · «12 speaking sessions in Pro» | wöchentliche Sprechstunden in den Trainer-Paketen |
| W10 | home stats | 217 interactive video lessons | confirm the count (23 books · 597 chapters · 80 video topics found) | — |

Alternative to W3 (feature instead of wording): send the books' shadowing recordings to the trainer queue. This is
not built: it needs a new upload path and storage for recordings (owner decision).

## Content gaps that block «complete» claims (see CONTENT_GAP_REPORT.md)
* 8 course-book exercises print a CD track that has no recording in the available audio (BOOK_AUDIO_AUDIT.md). Not
  fabricated and not hidden: the exercise stays, the player says the recording is missing.
* No telc- or ÖSD-specific mock exams (different task types). They would need a verified source.
* Book voices («natural voices» on every 🔊 in the books) are **not live** (404 on books.dabeideutsch.com). The books
  use the platform voice. The new «Book voices» workflow + one books deploy fix this once Actions runs again.

## Readiness for the first paying customer (commercial view)
The paid core works and is enforced on the server: books, lessons, homework with instant and trainer feedback,
level exam + certificate, 4 mock exams, dashboard plan overview. Before selling, the owner should approve W8 and W9
(the hero promises 24/7 trainers and weekly sessions to every buyer) and confirm W10. Without that, a level-package
customer is promised more than the package contains.


## Development cycle 3 (2026-12-12)

- New and complete: **book shadowing → trainer review** (record → upload → storage → trainer → playback → feedback),
  Locally tested, not deployed.
- **FEATURE_PLAN_MATRIX.csv** (new): every feature against every package, with backend enforcement and status.
- W8–W10 are unchanged and **wait for the owner** (table above). No marketing text in the database was changed. If the
  owner prefers to keep the promises instead of changing the wording, the effort to make them true:
  - W8 «24/7 trainers»: a staffed rota, or replies within a stated time. Not a software task.
  - W9 sessions for level packages: add sessions to a1–b2 (a price and business decision; the code already counts
    sessions per package).
  - W10 «217 video lessons»: we count 80 video topics, 23 books and 597 chapters. The number needs a source, or a change.
