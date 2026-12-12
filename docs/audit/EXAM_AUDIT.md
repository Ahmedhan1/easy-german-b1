# Exam audit (level exam, Goethe-style)

## Full-system audit, 2026-12-12: exam by exam

Every exam was checked one by one. The static check (`12_ops/check/exams_audit.mjs`) covers question text, at least 2 options, no empty or repeated option, a key that points at an option, listening that has something to play, the writing and speaking tasks, and the four mock exams of a level sharing no text or task. The results are in **`EXAM_BY_EXAM_TEST_REPORT.csv`**: one row per exam.

| Kind | Exams | Marked questions | Static result |
|---|---|---|---|
| Level exam (server-graded, certificate) | 4 (A1, A2, B1, B2): 16 questions + 2 listening clips + writing + speaking each, 60 min | 64 | 4/4 ok |
| Zwischentest (interim test) | 12 (3 per level), 10 questions each | 120 | 12/12 ok |
| Probeprüfung (Goethe-format mock exam) | 16 (4 per level), 19–24 questions + 2 listening texts + writing + speaking, the official minutes per module | 339 | 16/16 ok; no shared text or task between the 4 of a level |
| **Total** | **32 exams** | **523** | **0 broken keys** |

In the Zwischentest data the correct option is always listed first. The app shuffles the options for each student (`quiz()` → `shuffle(q.o, hash(id + i))`), so students do not see this. Not a defect.

### Edge cases (browser and HTTP tests, local)

| Case | Result | Test |
|---|---|---|
| Questions only after the start; the answer key is never sent | PASS | `examattempt.js` (EX-05) |
| Device clock 3 hours ahead: the exam still has 60 minutes (server time) | PASS | `examui.js` |
| Reload / leave and come back: same attempt, same answers, same clock; the two plays of a recording are kept | PASS | `examui.js`, `levelexam.js` |
| Two tabs: the second tab cannot hand in again and shows the state | PASS | `examui.js` |
| Two simultaneous hand-ins (double tap): exactly one accepted, one exam row | PASS | `examattempt.js` (EX-08) |
| Hand-in after deadline + 10 min grace: counted as time over, marked late, no certificate; 3 minutes late (slow connection) still counts normally | PASS | `examattempt.js` |
| Another student's exam: attempts are tied to the signed-in user (`user_id`); a hand-in without one's own attempt is refused (409) | PASS | `examattempt.js`, `apisweep.js` |
| Expired subscription: no level exam (ENT-01) | PASS | `examattempt.js` |
| Writing and speaking need the trainer's marks before a certificate | PASS | `roles.js` |
| Mock exam: module timer, a module whose time is up is locked, audio only twice, answers kept after a reload, result + review | PASS | `mockexam.js` |

Mock exams and Zwischentests are practice. Their clock runs in the browser, so changing the device clock changes their timer. They issue no certificate, so this is accepted by design.

Real exam attempts in production were not touched. Production has no `exam_attempts` table yet (the live code predates it), so there was nothing to preserve or lose (`DATABASE_INTEGRITY_REPORT.md`).

---


Earlier round: [docs/qa/GOETHE_EXAM_FUNCTIONAL_AUDIT.md](../qa/GOETHE_EXAM_FUNCTIONAL_AUDIT.md) and [EXAM_NAVIGATION_STATE_MODEL.md](../qa/EXAM_NAVIGATION_STATE_MODEL.md). That round fixed EX-01 to EX-04, EX-07 and A11Y-01: answers survive a reload, the clock does not restart, no silent loss, play limits, and a hand-in confirmation. This round closes the server-side gaps.

## Structure (unchanged)

`EXAM` in `_worker.js` has one exam per level, A1 to B2. Each has 5 parts:
- g: grammar/vocabulary
- r: Lesen
- h: Hören, with recordings
- w: Schreiben, AI-graded with a trainer review
- s: Sprechen, recorded and AI-graded

The time limit is 60 minutes. The exam is open when the required homework is done (`examEligible`). No exam content or answer was changed (rule 15).

## Fixed in this round

### EX-05: the time limit is now enforced by the server

**Before:** the server never knew when an exam started. Setting the device clock back, or opening the exam in a fresh browser, gave unlimited time.

**After:**

1. The new table `exam_attempts(id, user_id, level, started, deadline, submitted, exam_id)`:
   - is recorded in migration `0011_exam_attempts.sql` (additive);
   - is created by the worker on first use, like the other lazy tables;
   - has the index `exam_attempts_open(user_id, level, submitted)`.
2. `GET /api/me/exam` returns the questions only while an attempt is open. Otherwise it returns `startable: true`.
3. `POST /api/me/exam {action:"start"}` opens an attempt. Its deadline is now + 60 min. If one is already open, it is returned instead, so a reload or a second tab continues the same attempt.
4. The browser clock is drawn from the server's `deadline - now`, so the device clock does not matter.
5. **Hand-in up to deadline + 10 min** (network grace): graded normally.
6. **Hand-in later than that:**
   - the answers are still stored, so nothing is lost and a trainer can see them;
   - Schreiben and Sprechen score 0 and the AI is not called;
   - `passed = 0` and the response carries `late: true`;
   - the app says the time was over.

### EX-08: double hand-in

Before grading, the hand-in claims the attempt: `UPDATE exam_attempts SET submitted=? WHERE id=? AND submitted IS NULL`.
- If no row changed, the answer is 409 `duplicate`, and the app reloads the state.
- If grading throws, the claim is released, so the student can hand in again.

### UX-01: exam status bar

A sticky bar shows:
- ⏱ the remaining time;
- "x / y answered";
- "✓ saved" (flashes on each local save);
- links to parts 1–5.

On phones the app menu is sticky at 115 px, so the bar is placed right under it (`navOff()`/`placeBar()`, also on resize). The hand-in confirmation now also says that answers cannot be changed afterwards. The start card warns if certificate details are missing.

## Tests

| Test | Result | What it proves |
|---|---|---|
| `tests/examattempt.js` (API) | **33/33 PASS** | no questions without an attempt; start is idempotent; deadline = start + 60 min; late hand-in → 0 points in Schreiben/Sprechen, `late`, not passed, answers kept; parallel hand-in → one accepted, one 409; not eligible → 403 |
| same test against the **old** worker | FAILED on the EX-05 checks | the test detects the defect |
| `tests/examui.js` (browser, real student) | **25/25 PASS** | device clock 3 h ahead still shows about 60:00; bar visible and on top (`elementFromPoint`) on desktop and phone; counter and part links; reload keeps the attempt; a second tab continues and does not restart |
| `tests/levelexam.js`, `tests/mockexam.js` (existing) | see TEST_EXECUTION_REPORT.md | earlier fixes still hold |

## Open / owner decisions

- **EX-06:** in A1 listening clip 1, "Hallo, hier ist Tom" is read by the woman's voice. Content owner to confirm.
- **AU-02:** voice C is unclear in 13% of its longer sentences. Re-recording needs approval.
- **Transcript on the client:** the listening text reaches the browser, because audio files are named by the sentence's hash. Documented limitation; changing it would mean serving audio by an opaque id.
- **SUB-01:** the exam package promises 4 full timed mock exams; one full exam per level exists (see SUBSCRIPTION_ENTITLEMENT_AUDIT.md).

## Rollback

1. Revert the commit. The old client ignores the `attempt` field.
2. The `exam_attempts` table can stay (unused) or be dropped (`DROP TABLE exam_attempts`).
3. Exam results already stored in `exams` are unchanged by either step.

## Development cycle 2 (2026-12-12)

### SUB-01 – four timed mock exams per level (implemented, `d0f8e4e7`)
The earlier finding («one full exam per level») missed that a full mock exam already existed (`mockExam` in
`app/learn.js`): 4 modules, a timer per module, listening twice inside the question, answers kept after reload or loss
of connection, a module locked when its time is up and the exam moving on, hand-in with an inline confirmation,
result per module (Lesen/Hören marked automatically; Schreiben/Sprechen by the official-style checklist), review of
every answer with the explanation, and writing sent to the trainer.
Its content rotated on each new attempt. It is now **four fixed exams per level** (exam *n* = content set *n−1*):

| Level | Reading texts | Listening scenes | Writing tasks | Speaking tasks | Distinct sets of (2 + 2 + 1 + 1) |
|---|---|---|---|---|---|
| A1 / A2 / B1 / B2 | 15 each | 20 each | 10 each | 8 each | 4 without any overlap (needs 8 / 8 / 4 / 4) |

Navigation follows the exam: module tabs (Lesen, Hören, Schreiben, Sprechen) with the number of open questions,
previous/next module, one hand-in for the whole exam. Listening has a play counter (two plays). Writing has a live
word counter with the target range. It is the same pattern as before, now numbered.

Honesty: the card and the result say «Practice exams by dabei in the Goethe format – not official Goethe-Institut
exams». Module times are a short version (B1: 25/15/30/12 min vs. official 65/40/60/15); the screen shows both.

Tests (Local verified): `mockexam.js` 63/63 on a phone (en) and a desktop (ar): 4 numbered exams on the card,
not-official note, timer, module tabs, two-play limit, answers kept after reload, locked module after its time,
hand-in, result + review, best result saved on the server (`B1#1`), exam 2 shares no item with exam 1, card states
(best % / in progress), «repeat» starts empty.
Level exam: `examattempt` 33, `examui` 25, `levelexam` – unchanged, still passing.

### Not done
* No telc- or ÖSD-specific task types (content gap; needs a verified source).
* Speaking is self-rated with the checklist in the mock exam (plus AI assessment and trainer sessions elsewhere).
  There is no live examiner partner.


## Development cycle 3 (2026-12-12)

No exam content was written or changed. Nothing new is claimed:
- **telc / ÖSD:** no material in either format exists. The mock exams are in Goethe format (marked «not official»).
  They are not advertised as telc or ÖSD (FEATURE_PLAN_MATRIX.csv).
- **C1:** no content. The package is «coming soon» and cannot be ordered (the server refuses it).
- **Listening / speaking / writing / trainer review:** levels A1–B2 are as described above. Book shadowing now also reaches
  the trainer (BS-01).
- **Timing** is still enforced on the server. Earlier attempts and results were not touched: no migration changes exam
  tables. Regression: `levelexam`, `mockexam`, `examattempt` in the full run (TEST_EXECUTION_REPORT.md).

Content plan for exams: CONTENT_GAP_REPORT.md.
