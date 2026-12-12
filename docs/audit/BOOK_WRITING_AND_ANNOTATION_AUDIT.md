# Book writing and annotation audit

Scope: everything a student writes into a book and expects to find again.
Tests run locally against `wrangler dev` with the real book data for all 23 books (light install: KV seed of the production pages and packs), two test licences and a fresh browser for each device. Nothing here ran against production student data.

## What a student can write, and where it is kept

| What | Where in the UI | Browser storage | Server storage |
|---|---|---|---|
| Open-answer exercises | Practice tab, `textarea[data-note="kap:eID:i"]` | `eg-a1-bandN` → `S.notes` | `book_progress` (`lic_key`, `band`) via `/api/progress` |
| Prediction note | Start tab `#pred` | `S.notes["kap:pred"]` | same |
| Chapter notes | Speak tab `#notes` | `S.notes[kap]` | same |
| Gap answers, checked state | Practice tab | `S.ans`, `S.done` | same |
| Course-book answers (fields, "my answers", checkbox) | Kursbuch page `reader/kursbuch.js` | `dabei-kb-N` → `S.a`, `S.d` | `book_progress.data.kb` |
| Writing on the page (tap a spot, write) | Kursbuch "Write" layer | `S.a["id:w"]` (positions in % of the page) | `book_progress.data.kb` |
| Saved words / own meaning | Words tab, `.dabei-save` | `dabei-words` | `/api/words` (band 0 row) |

## Tested scenarios (browser, `10_platform/tests/bookwriting.js`)

Each book (bands 1–23) is opened by its own chapter; the test does not generalise from one book.

| Scenario | Result | Evidence |
|---|---|---|
| All chapter tabs open without a JavaScript error | 23/23 books | `evidence/bookwriting.tsv` column `chapter_tabs` |
| Typed open answer survives navigation and reload | 23/23 | `reload_restore` |
| The answer reaches the server (`/api/progress`) | 23/23 | `server_copy` |
| Second device (new browser, same licence) restores it | 23/23 | `second_device` |
| Another student (licence B) does not see it | 23/23 | `other_student` |
| Gap answer graded and kept after reload | 23/23 | `gap_graded_and_kept` |
| Offline typing kept on the device | PASS | `bookwriting.log` |
| Offline typing reaches the server when the connection returns, without reload | PASS (fix SYNC-02) | `bookwriting.log` |
| Shared browser: student A logs out, student B logs in on the same browser | B does not see A's notes; A's notes are not copied into B's account; A gets them back on login (fix SYNC-01) | `bookwriting.log` |
| Numbered-order exercise (band 1 Kap 2 Ü7) | correct order graded right, wrong order wrong (fix CNT-01) | `bookwriting.log` |

Result before the extension (`bw4`): 148 passed, 0 failed. `evidence/bookwriting.log` now holds the release run (152/0).
The run before the Start-tab fix is kept as `evidence/bookwriting_before_startfix.log` (94 passed, 6 failed, "Cannot read properties of undefined (reading 'map')"): that is defect BOOK-03.

## Extended after that run (this cycle)

The shared-browser check covered book notes only. The course-book answers (`dabei-kb-N`) and saved words (`dabei-words`) are kept in separate browser stores that the fix for SYNC-01 had not reached: in a shared browser student B would have inherited A's course-book answers and words, and could push them into B's own account on the next save.

Fix: the server now returns an owner tag `who` (first 8 bytes of SHA-256 of the licence, never the licence itself) with `/api/progress` and `/api/words`. `kursbuch.js` and `reader.js` park the previous owner's local data under `KEY@who` and restore the current owner's, exactly as the book notes already do.
The test now writes a Kursbuch answer and saves a word as A, then checks as B (none visible, none on B's server rows) and as A again (both restored). The result of that run is in `TEST_EXECUTION_REPORT.md`.

**Result in the release regression (`06616237`): `bookwriting` 152 passed, 0 failed.** That includes band 2 on a shared browser: B sees none of A's notes, course-book answers or words, none of them reaches B's account, and A gets all of them back.

The first runs of the extended test failed: B's band 2 server copy received A's *notes*. The browser showed that the band 2 app had no owner tag at all. The local test setup was serving a band 2 `app.js` built at 01:49, before the owner tag existed (TST-07). A deploy builds the book apps from scratch, so production would not be affected. The setup now refreshes the patched apps, and the rerun passes. This also means that band 2 results from runs of this audit before TST-07 used an older patched app; the release run replaces them.

## Failed saves

- Offline: covered above.
- Server refusal (401 after logout): the local copy stays; the next login of the same student pushes it. A different student's login parks it (owner tag).
- Conflict between two devices: the copies are merged key by key (`notes`, `ans`, `done` and the other maps in `patch_app` `SAVE_NEW`); where both devices changed the same key, the newer copy wins. Nothing the other device added is dropped. `synctest.js` covers offline device A and newer device B merging.

## Not verified

- Real phones and tablets (emulated viewports only, see `RESPONSIVE_TEST_REPORT.md`).
- Production student data was not written to; production verification after deployment is limited to read-only checks (see `DEPLOYMENT_REPORT.md`).
- Book audio for writing tasks (dictation) depends on the voice files missing in R2 (BOOK-01/02).
