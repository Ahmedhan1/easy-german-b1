# Shadowing recorder report (cycle 3, 2026-12-12)

**Workflow asked for:** Student records → Upload → Storage → Trainer access → Playback → Feedback.

**Before this cycle:** the recorder in the books (the "Shadowing" tools under each video) recorded locally only. The privacy text said recordings never leave the device. Nothing reached the trainer, so the workflow stopped at step 1. Registered as **BS-01**.

**Now:** every step exists and is covered by `10_platform/tests/bookshadow.js`. Status: **Locally tested** (local site and books Worker, real browser with a fake microphone). **Not deployed. Not CI tested** (Actions blocked by billing, ENV-01).

## 1. The flow

| Step | What happens | Code |
|---|---|---|
| Record | In a book video, the student taps ● and speaks along (a set A–B section stops by itself). Recording is limited to **2½ minutes**, at 64 kbit/s for speech; the student is told when it stops. | `05_digital/scale/reader/reader.js` `record()` |
| Listen / compare | "Me" and "Compare" play the recording against the video, as before | `reader.js` |
| Send | **«Send to my trainer»** appears once a recording exists. It is switched off while sending and after the same recording was sent. | `reader.js` `send()` |
| Upload | POST `/api/upload?kind=hw` on the platform (cross-site from `books.<host>`, cookie included). Audio types only, 1 KB–3 MB, 60 an hour per IP. The R2 object records the uploader's user id. | `10_platform/public/_worker.js` `/api/upload` |
| Hand in | POST `/api/me/shadow` with the key, book, band, chapter, video and section. It is stored as a homework submission with status `submitted` under a hidden per-level assignment ("Shadowing aus den Büchern": `src='shadow'`, inactive, not required, never overdue). | `_worker.js` `/api/me/shadow` |
| Trainer access | The trainer review queue (`/api/admin/queue`) shows it with the title and the context text, e.g. "Buch A1.2 (Band 2) · Kapitel 1 (…) · Video: … · Stelle: 0:12–0:18". The usual trainer permissions apply (`mineOnly` / `canSee`). | existing queue |
| Playback | `/api/admin/hwfile?key=`: private, only for staff allowed to see that student, `audio/*` | existing |
| Feedback | The trainer gives a grade and feedback in the queue. The student receives a message and sees the result on the homework page under «Your recordings from the books» (status: Sent / Trainer answered · grade / Please try again). | existing review + `app.js` `#shdC` card, GET `/api/me/shadow` |

## 2. Permissions, privacy, protection

| Rule | How | Test |
|---|---|---|
| Only a signed-in student with an active subscription can hand in | `/api/me/shadow` runs after the subscription gate: no enrolment → 403 `inactive` ("part of a subscription"), ended → 403; preview account refused | bookshadow: S3 without enrolment, nothing stored |
| Not signed in | 401 → "Please sign in on the platform in this browser first, then tap «Send» again." | bookshadow: 401 |
| Nobody can hand in someone else's recording | the R2 object's `user` metadata must be the caller's id (else 403 `audio`) | bookshadow: S2 → 403 |
| No double hand-in | the same `audio_key` → 409; the button is off after sending | bookshadow: 409 + disabled |
| Flooding | 20 hand-ins a day per student (`shd:`), uploads 60 an hour per IP | code; 429 → "many recordings today" |
| Cross-site only where needed | CORS with credentials **only** for `https://books.<host>` and **only** on `/api/upload` and `/api/me/shadow` | bookshadow: preflight books 204, other site 403, `/api/me/profile` not opened |
| Recordings are private | bucket `dabei-uploads` is not public. Playback only through `hwfile` with the trainer permission check; GET `/api/me/shadow` is `private, no-store` | bookshadow: hwfile 200 for staff |
| The student knows | the privacy text in the books now says recordings stay on the device **unless** the student taps «Send to my trainer» | `src/worker.js` `bookPage()` |
| Books CSP (SEC-04) | `connect-src` / `media-src` allow only the platform origin in addition to `'self'` | bookshadow: header + no violation on 3 pages |

## 3. Errors and retry

| Situation | Student sees | Recording |
|---|---|---|
| Connection lost / upload failed | "Not sent. Check your connection and tap «Send» again." | kept; «Send» stays available (tested: aborted upload, then retry succeeds) |
| Not signed in on the platform | "Please sign in on the platform in this browser first, then tap «Send» again." | kept |
| No subscription | "Sending recordings to your trainer is part of a subscription." | kept, nothing stored (tested) |
| Already sent | "This recording was already sent." | button off |
| Too many today | "Please try again tomorrow." | kept |
| Too long (413) | "This recording is too long to send. Record a shorter part (up to 2½ minutes)." | kept (tested with a 413) |
| Recording reaches 2½ minutes | "Stopped after 2½ minutes, the longest a recording can be." The recording can be sent. | tested with a shortened limit |
| No microphone / permission refused | "Microphone not available", as before | — |

## 4. Mobile

The test runs at a phone viewport (390 × 844) for the student. Real iOS Safari records `audio/mp4`, which the upload accepts. **Not verified on a real iPhone or Android device.**

## 5. Open points

| Point | Status |
|---|---|
| Deploy (books Worker + site) | needs owner approval and the deploy pipeline (ENV-01 / BOOK-02) |
| Retention of student recordings | recordings stay in R2 until the trainer team deletes them. There is no automatic expiry: **owner decision** (e.g. delete 12 months after review; it needs a line in the privacy policy) |
| Upload progress bar | not added: recordings are ≤ 1.2 MB and the status shows "Sending …". Only worth adding if real users report slow uploads |
| Real-device check | Not verified (see §4) |

## 6. Test evidence

`node tests/bookshadow.js` in `full_check.sh` (`--only bookshadow`): see TEST_EXECUTION_REPORT.md for the run and the result. Neighbouring flows in the same runs: homework 27/27, synctest 7/7, bookvideos 35/35, booksso 18/18.
