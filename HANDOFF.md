# HANDOFF (single agent, keep short)

Branch `claude/modest-newton-xiq6q4` (from `improve/platform-qa` @ 0876ce8d). Head: see `git log -1`. main holds the released state (fast-forward, 26 Dec night).
The original Codex workspace was not available; all work was rebuilt from 0876ce8d.

## State 2027-01-01: branch `claude/kind-dirac-gart05` (new platform + 20,000 accounts + academic review, NOT released)
- Holds `claude/ecstatic-albattani-fnxsgm` (6d479cd85) and everything below. Production and staging were not touched.
- Capacity: `docs/ops/CAPACITY_20000.md`. The Pages project `dabeideutsch` must stay deployed: the recordings come from there.
- Results: `platform/docs/VERIFICATION.md`, "Checks of 1 January 2027". Going live: `platform/docs/ROLLOUT.md`, every step needs the owner.
- New: students report film questions that do not fit (`/api/me/film-report`; admin: القراءة اليومية ← بلاغات الكلمات والفيديوهات).

## State 2026-12-31: academic review (part of the branch above)
- Read `docs/content/ACADEMIC_REPORT.md` first; reasons in `LEARNING_STRATEGY.md`, comparison in `COVERAGE_MATRIX.md`.
- Build order: `learn_build`, **`gram_places`**, `learn_split`, `hire_build`, `hw_plan`, `c1_ebook`, `milestones/course_dump.mjs` (reads the weeks from `platform/src/course/lessons.ts`), `milestones/daily.py json`, `public_pages`, `stamp_assets`, `sitemap_images`; then `platform`: `bun run content:inventory` and `bunx biome check --write docs/content/inventory.json`.
- `platform/scripts/plan-principles.ts` checks every daily plan against the learning rules (test `plan-principles`).
- To rebuild at release: 66 plan PDFs, 36 trainer guides, 30 screen files, `web.json`; upload 46 new recordings. The site has 19,878 of 20,000 files.

## State 2026-12-28: the trainer reads the student's chat with the assistant (on main, NOT released yet)
- Table `coach_chat` (made by the Worker on first use, `migrations/0027`): every question to the chat assistant with its answer, `a` NULL = no answer came. Kept for 400 days, goes with the account.
- Shown only in «see as this student»: button «رسائله للمساعد» in the yellow bar (`kit.log` in `coach()` of `site.js`, `GET /api/me/coach`). Test: `tests/coach_log.js`.
- Chats from before the release were never stored and cannot be shown. The privacy page says that the trainer can read it; the owner did not want that line under the chat itself.
- «Saving takes longer than usual» is gone (owner); only the line «no internet» is left. It came mostly from «see as this student»: `POST /api/me/learn` was refused there with 403 and tried again; now it is answered and nothing is stored. Test: `tests/save_quiet.js`.

## State 2026-12-27 night, last release (read this first): the 20 open points
- **Live:** website Pages `79518d25` = 29ed8e7d (rollback `42611ecc` = ef1d49ed; before this work `7d4c08c1` = 9d179282). Books Worker `50c7bb97` (rollback `6349d9a2`), Pages `easydeutsch` `c5d6fa53` (rollback `73217c69`). main = head of this branch.
- **Open points:** 12 closed completely, the rest wait for the owner or for people: `qa/report/data/open.py` (OPEN and CLOSED). Owner: Workers Paid before about 2,500 active students a day (R-03), live test account (R-05), real phones (R-06), private repository (R-15), branch protection (R-16), e-mail key (R-17). Trainers mark as usual (R-04).
- **Load:** measured in the cloud up to 1,000 learners in a minute: `docs/ops/CAPACITY_7000.md`. The local steps test (T-236) shows the limit of one laptop process, not of the platform.
- **Pictures:** about 1,450 were looked at for wrong hands and objects. Look at every new picture enlarged before it goes in.
- `content/learn/fun.json` is built by `tools/watch_a.py` / `watch_b.py`: change the sources, not the file.
- `node qa/run.mjs live` runs only the two read-only live tests. `--base` is not an option; use `--lane DIR=URL`.
- A push with documents only starts no Fast check.
- Not verified: signed-in pages on the live site, a real phone, real e-mail.

## State 2026-12-27 evening, the release before: the full audit
- **Live:** website Pages `7d4c08c1` = 9d179282 (rollback `19d7e888` = db537ba1, before the audit `3c5196fc` = 28666ef5). Books unchanged: Worker `6349d9a2`, Pages `73217c69`. 42 plan PDFs and 42 trainer PDFs renewed in R2. main = head of this branch.
- **Tests:** `qa/README.md`. One command: `node qa/run.mjs regression --lane DIR=URL …`; long tests run in parts (`--parts 5,6` repeats some). Do nothing heavy beside it: the local server stops answering and tests fail for no reason.
- **Report:** `python3 qa/report/build.py OUT --shots DIR --meta meta.json`; open points R-01 to R-20 in `qa/report/data/open.py`; findings D12-90 to 111 in `docs/qa/QA_2026-12.md`.
- **`package.json`** must stay in `10_platform` and `05_digital/scale`: wrangler takes the nearest one as its project and would lose the database.
- **`env` in the Worker** is inherited inside a request: `Object.create(env, …)`, never `{...env}`.
- **Admin password:** a change ends all older admin sign-ins (`admin_hash.at`).
- After a content change also rebuild the trainer PDFs, not only the plans.

## State 2026-12-27, the release before: marks that mean something
- **Live:** website Pages `3c5196fc` = 28666ef5 (rollback `7327fd84` = e75f6644; not `ff934cb3`, it has old heads). Books unchanged: Worker `6349d9a2`, Pages `73217c69`. 84 plan PDFs renewed in R2 `plans/`. main = head of this branch.
- **Mock exam:** the number is reading + listening only. `P.mock["B1@2"]` = best result by the computer, `"B1:a"` = last one; `"B1#2"` and `"B1"` are from before and contain ticks of the student.
- **Order of options:** `optMix` (`assets/site.js`) and `optOrder` (Worker). Never show a bank in its own order; `tests/optorder.js`.
- **Marking:** the second look needs evidence for a «yes» and one verdict per correction; otherwise no mark, the trainer reads the text.
- **Level exam and course page** use one rule (`hwMark`). `COURSE_FINAL_GRADES` is off.
- **`tools/seo.py` is retired.** After `public_pages.py`: `stamp_assets.py`, `sitemap_images.py`, then `git diff` of the public pages.
- Before a release: `tests/bots.js` and `tests/seo.js` also against the local site. Findings: `docs/qa/QA_2026-12.md` D12-74 to 89.
- Not tested: signed-in pages on the live site, a real AI provider with the new marking rules, capacity, an iPhone.

## State 2026-12-26 night, the release before: what a person sees on a phone
- **Live:** website Pages `7327fd84` = e75f6644 (rollback `d7e88327` = b9e516bd, before tonight's work). Books Worker `6349d9a2` (rollback `71c80831`), Pages `easydeutsch` `73217c69` (rollback `9020c6a4`). main = head of this branch.
- **`tests/squeezed.js [app|admin|pub] [ar|en|de]`** is new: every screen at 360 px, folds open; finds text pressed into narrow columns and numbers on the wrong side of an Arabic line. Run it with `BASE=https://dabeideutsch.com … pub ar` after a release: the live settings (countdown, prices, page counts) differ from the local ones.
- **Counts in Arabic:** `arN` / `cntW` in `assets/site.js`, `arN` in the Worker. A number after a Latin word needs `<bdi>` or U+2068/2069.
- **Class names:** `site.css` belongs to the public site but is loaded in the app too (`.lvl` broke the menu there). Give a new part of the app its own class.
- **Placed student:** `dayOf` counts from the day the plan starts at that level; `tests/placed.js`.
- **Name of the package** follows the levels of the student (`mineN` in `app.js`).
- **Copies of real students** (local only, never in git) show more than fresh test accounts: look at every screen as a picture before a release.
- Findings: `docs/qa/QA_2026-12.md` D12-53 to 73. Not tested: signed-in pages on the live site (no account there), real payments, Meet, an iPhone.

## State 2026-12-26 evening, the release before: the trainer sees the student's answers
- **Live:** website Pages `d7e88327` = b9e516bd (rollback `ee802882` = 8462c41c, before today's work `0c488671`). Books Worker `71c80831` (rollback `ca801497`), Pages `easydeutsch` `9020c6a4` (rollback `07983e41`). Trainer books and exam plans renewed in R2.
- **Numbers:** what a person reads is always the printed number (inner e9 = Übung 11). `noOf` in the book app, `exNo`/`bookTxt` in `_worker.js`.
- **Answers:** `S.an[id]` in `patch_app.py` (`patch_answers`), `qg` in `kursbuch.js`. Work from before this release: shown when everything was right or the wrong ones were known, otherwise only the result, and the page says so.
- **Looking at a student** (`view:true`): server copy only, nothing is stored or sent. `/api/me/books` answers as the student.
- After new public pages: `tools/sitemap_images.py`, then `12_ops/check/fast_check.sh`.
- **Extra grammar:** `grammar_x.txt` (tag `O` = topic it belongs to, field `xt`). Every count and plan must leave `xt` out.
- **The website has 19,597 files; a Pages project takes 20,000.** Put new recordings on the books host (`05_digital/scale/voice`).
- LanguageTool runs from Maven (`language-de`), see D12-52. Findings: `docs/qa/QA_2026-12.md` D12-45 to 52.

## State 2026-12-26, the release before: final content review, main merged
- **Live:** website Pages `0c488671` = 0a06c6ae (rollback `84b1baac` = 3d7aec24). Books unchanged. 45 plan PDFs and 102 trainer PDFs renewed in R2 (`plans/`, `staff/book/`). One stored homework row updated.
- **After a content change, in this order:** `learn_build`, `learn_split`, `hire_build`, `hw_plan`, `c1_ebook`, `node tools/milestones/course_dump.mjs`, `daily.py json`, `voice_build`, then the PDFs: `daily.py pdf`, `trainer_book.py`, `c1_book.py`; `hw_sync` for the live rows.
- **Figures that change in January** stand with their year (`reading_a2.txt` mini-job, `reading_b1.txt` rail ticket, `germany.json`). Check them again in autumn 2027.
- **No live test account any more** (deleted by the owner). Ask before making one.
- Findings: `docs/qa/QA_2026-12.md` D12-39 to 44.

## State 2026-12-26, the release before: learning-quality audit
- **Live:** website Pages `84b1baac` = 3d7aec24 (rollback `a5350020` = 27d327de). Books unchanged. 81 plan PDFs renewed in R2 `plans/`. Stored homework rows needed no change. main stands at 1e5d730e.
- **Marking:** no mark without evidence: `markValid` (one more try, then the trainer marks). Exam tasks have their points in `EXAM_POINTS`; nothing of the task in the text = 30 at most.
- **Exam:** second form `EXAM2`, changes with every attempt; `weak` = skills under 60. A change of a task needs its points, its recordings and `exams_audit.mjs`.
- **Children's plans** get neither the adult course nor its exam. **Daily plan:** no day over 120 minutes; after a change build the PDFs and upload them.
- Findings and what was not tested: `docs/qa/QA_2026-12.md` D12-28 to 38 and section 10.

## State 2026-12-26, the release before: homework marking
- **Live:** website Pages `a5350020` = 27d327de (rollback `914e4973` = 86798f55). Books unchanged. 50 stored homework titles updated with `tools/hw_sync.py`. main stands at 1e5d730e.
- **Marking:** `markText` in `_worker.js`: one call finds, `CHECK_SYS` confirms, `cleanMarks` drops what the lesson itself taught, style and doubles; points need a quote; score and summary are counted on the server. `markRef` loads phrases, sample answer or text from `a.ref`. `aiView` cleans results from before (`v` missing) when they are read; stored rows stay as they are.
- **Content:** `content/learn/checks.tsv`, `write_titles.tsv` (`tools/learn_checks.py`, stops when a translation is missing or a sample answer breaks our own rules). `public/app/bookwrite.json`: writing exercise of every chapter (`tools/book_exercises.py`).
- **Test:** `marking` (with BASE also through the API). Reading and listening lessons are no longer listed as homework.

## State 2026-12-25, the release before: position in the plan, progress and mistakes for the trainer
- **Live:** website Pages `914e4973` = 86798f55 (rollback `95872e75` = 971cb748). Books Worker `ca801497` (rollback `b2ec1f4e`), Pages `easydeutsch` `07983e41` (rollback `b4c5f49a`). main stands at 1e5d730e.
- **Position:** `dayCalc` (`past`): never earlier than the last day worked on when the lessons before it are done; open book steps stay in `open`, the day is not finished. A missing lesson still holds.
- **Chapter of our books:** `chapState` + `public/app/bookex.json` (ids and numbers only; `tools/book_exercises.py` writes it from the private book data, run it when a book changes). Exercises 1 and 2 stand in the tab `video`.
- **Books save from now on** `ex[id].n` (tries), `ex[id].f` (first result) and `er[id]` (wrong answers): `patch_tries` in `patch_app.py`. Older work has only its result.
- **Trainer:** tab `#st/ID/prog`, `/api/admin/progress`, `/api/admin/step`, table `step_ok` (0024). Test: `student_progress`. `book_day`, `daywalk`, `student_progress` need the main copy on 8788.

## State 2026-12-25 late: QA round, books in the preview, five devices
- **Live:** website Pages `95872e75` = 971cb748 (rollback `ebb201b1`, `031c71e7`). Books Worker `b2ec1f4e` (rollback `1c57283d`), Pages `easydeutsch` `b4c5f49a` (rollback `23f768db`). main stands at 1e5d730e.
- **Full log, matrix, defects, numbers, open points:** `docs/qa/QA_2026-12.md`, one line per test in `docs/qa/QA_2026-12_RESULTS.csv`.
- **Preview of a student's books:** `ssoToken(…, view)` gives a token with `v: 1`; the books answer with a two-hour session (`viewSession`) that is never a device and whose saves are answered but not stored. Release the books before the site when this changes.
- **Devices:** `devMax` in `05_digital/scale/src/worker.js`: 3, and 5 from 15 books (three levels).
- **Tests:** `everybutton` and `booksso` need the main copy on 8788; a second copy has another licence store.

## State 2026-12-25 night: full system audit, days, books, trainer workspace, deletion, clean-up
- **Live:** website Pages `031c71e7` = 20e94e8d (rollback `ac72e6fa` = 93743f68). Books Worker `8de01471` (rollback `3abb09af`), Pages `easydeutsch` `8cd3ed9e` (rollback `930ca69a`). R2: 90 plan PDFs (`plans/`), 102 trainer PDFs and `web.json` (`staff/book/`). Indexes of migrations 0021 to 0023 are additive.
- **Root causes:** the day counted the calendar, not the finished books; admin buttons lost their handlers when the list was drawn again; deletion only archived; a placement result was lost when sending failed, and stored twice when it was sent twice; the limit of 12 tests per address blocked a class.
- **Days:** `reach` = day + 3 is open, later lessons are locked on the server too; `SEC_FROM` opens work sections with the level (beruf A2, interview and hire B1). A plan day holds the own chapter and/or course book pages with deep links; the PDF has the same ones. In `a1-90-12` 12 study days have no course book page and 19 no own chapter (the books are finite); every study day has one of them.
- **Placement test:** the finished test stays on the device (`dd_test_out`) until the server confirms; one `sid` = one record; 300 per address and day.
- **Deletion:** `eraseStudent` removes a student with everything, after a second question that names a running subscription, payments and certificates; approved payments stay without name and contact, plus one audit line. D1 Time Travel can bring back rows for a limited time and expires by itself.
- **Clean-up:** settings, default 7 days, 0 = off (first live run: 11 unreferenced files, 0.4 MB; all 7 recordings of students still there): sound of heard voice messages, uploads nothing refers to, old free times, old notices. Never homework, grades, exams, invoices, open questions.
- **Capacity:** `docs/ops/CAPACITY_7000.md`. A full study day = 27 to 35 Worker calls: the free plan carries about 2,800 to 3,700 of them a day, 7,000 students need Workers paid (USD 5 a month). Not booked.
- **Tests:** `daywalk`, `placement_keep`, `placement_runs`, `times`, `book_day`, `uiux` (parts: `WIDTHS=390,1280 node tests/uiux.js student ar`). `mailtest` stops when more than 60 mails were logged that day; `synctest` needs band 21 on 8799 (or `BOOK=`); `live_account` needs `QA_EMAIL`.
- **Open:** 15 book sentences and 7 job words without a recording; a message with voice only gets no AI answer, it goes to the trainer; Mostafa Nasser's account stays untouched until the owner says so.
- **Not tested:** signed-in live account (Turnstile), real Meet call, real payment, iPhone Safari. Not run again for this release: contrast, leave_fast, clickall, pagesweep, crawl_app, ds_sweep, everybutton, audit2, kids_all, and most `life_*` games (games unchanged but for two lines).

## State 2026-12-25 evening: every level walked as a student, day by day
- **Live:** website Pages `ac72e6fa` = 93743f68 (rollback: the deployment of b5e3f701). Books Worker `3abb09af` = 015db782 (rollback `8d789735`, before the new bar; `76b9e9e2`), Pages `easydeutsch` `930ca69a` (rollback `156aeb5c`). 30 KV overlay keys, plan PDFs of exam-b1 and A2 replaced.
- **Fixed:** vocabulary questions asked «Adjektiv» instead of the word (students stopped below 80 %); two options with the same meaning; a dictation of an open day was locked when its reading came a day later (20 plans); a passed step looked failed while saving; the «next» button of the books was covered or cut on phones; a free writing step counts with a text of one's own, not by opening the model; own students first in the correction queue.
- **New:** grammar lessons = idea, table, steps, 9 examples with sound and translation, 9 exercises (3 sentences to build): `content/learn/steps_a.txt`, `steps_b.txt`. All 1,123 exercise instructions of the books have Arabic.
- **Tests:** `daywalk.js` (student, `AT=vol/day`, `LOW=1`), `plan_locks.js` (every lesson opens on its day), `kids_all.js` (30 units). Run login-heavy suites with `DELETE FROM hits` before each one (local rate limit).
- **Open:** 5 recordings to hear; coarse words in books 14/1, 15/4, 8/17, 9/20 and alcohol in picture lines 9/7, 24/9; no live session dates; course book steps for exam-b2.
- **Not tested:** signed-in live account (Turnstile), real Meet call, real payment, iPhone Safari.

## State 2026-12-25: plan complete, Arabic of the books and the Germany guide
- **Live:** website Pages: head of this branch (rollback `4d2ae5fe` = a4e463cb, before that ae986d5f, `5c459bb2`). Books Worker = ae986d5f (rollback `76b9e9e2`), Pages `easydeutsch` `9226c7f5` (rollback `43c824a5`), 30 KV overlay keys.
- **Audit of 35 findings (25 Dec, old version 693f4f87):** replay test `tests/audit35.js`. New rules: progress and drafts belong to one account (409 `account` when another one signed in); a subscription in the future takes no hand-ins; a required speaking homework needs a recording; one bonus per hand-in; 12 months = 365 days, the activation form also takes days; unreadable input 400, too large 413, own faults 500/503 with a `ref` that is stored in `service_state`. Open by decision: 06 (renewing the same level goes on with the old work; no «start again»), 27 (one B2 video with questions, none in C1).
- **After a better homework text:** `tools/hw_sync.py` (the stored rows in `assignments` keep their old text otherwise).
- **Plan:** every lesson, text, dialogue, task, playlist and job field of a level has its day (`fill` in `daily.py`); the exam package holds every lesson of its level too; new volume `c1-90-12` (Pro C1 with 12 session days). 30 volumes x 3 languages.
- **Trainer book:** rebuilt completely (102 PDFs). The C1 books had still followed an older order of the grammar topics. After any change of a course: rebuild and upload `trainer_book.py`, not only the plan.
- **Arabic:** book explanations (`05_digital/scale/i18n/ar`), exercise instructions (`instructions.tsv`), meanings (`answers.tsv`), Germany guide, job course: simple standard Arabic. Build with `build_i18n.py` on the private book data (30 keys).
- **Checked:** 994 chapter views in Arabic without an error, 1,598 choice questions, 204 match exercises solved in the browser.
- **Open:** 375 English instruction lines in B1/B2 books (the German one stands above them); 5 recordings to hear; coarse words in books 14/1, 15/4, 8/17, 9/20 and alcohol in picture lines 9/7, 24/9; no live session dates; course book steps for exam-b2.
- **Not tested:** signed-in live account (Turnstile), real Meet call, real payment, iPhone Safari.

## State 2026-12-24 night: full review by zones, client's complaints, new design
- **Live:** website Pages `5c459bb2` = commit 470ba60c (rollback `1ec0b308`). Books Worker `easygerman-a1` `76b9e9e2` (rollback `0e69f4be`), Pages `easydeutsch` `43c824a5` (rollback `e2c14ec3`). live_smoke 97 (statistics host blocked here; an old copy of the unversioned `learn.js`, the versioned one is right), seo 235, bots 186.
- **Client's complaints:** writing on the course book pages is always on (`reader/kursbuch.js`, test `kbwrite`); the trainer's page, file and reports count everything since the first day (test `trainer_progress`); a homework handed in on the homework page ticks its step at once (`today.js` OLD, test `handin_bar`).
- **Packages:** `komplett` always opens A1 to C1, also with an old row; a second order joins the running plan (`joinPlan`, test `plan_orders`); sessions can be booked 5 days before their plan day; renewal button; phone numbers in all spellings (`phoneForms`).
- **Safe saving:** progress of two devices is joined (`learnMerge`); a failed save is repeated (`learn.js` miss, test `save_retry`); database faults are tried again, stored as `service_state` `err:<address>` and shown to the admin (`oops`). `planOpen` stays under the 50 queries of the free plan.
- **Books:** marking (word order, gaps in two parts), empty exercises are not counted, KV corrections in 8/13, 24/11, 26/18.
- **Design:** `assets/polish.css` (last sheet of app and admin) and the icon font `fonts/dd-icons.woff2` (`tools/build_icon_font.py`); navy and gold on all public pages. Undo: revert 470ba60c.
- **Tests:** `everybutton` (EB_VIEWS=, EB_MODE=look) and `daywalk` (PKG=, AT=volume/day) walk like a person. Days 6 to 17 of komplett walked.
- **Open:** Arabic of the own books' grammar in dialect (`05_digital/scale/i18n/ar`, 46,000 words); 5 recordings to hear (zone F: sa9f0ab24, h128542af, he512c84b, f5aa7aa6d, fd84b609b); coarse words in books 14/1, 15/4, 8/17, 9/20 and alcohol in picture lines 9/7, 24/9; no live session dates on the site.
- **Not tested:** signed-in live account (Turnstile), real Meet call, real payment, iPhone Safari.

## State 2026-12-24 evening: one place for the student, one place for the trainer
- **Live:** website Pages `f2125e82` = commit 61ca311c (rollback `f7c88fe0`). Books Worker `easygerman-a1` `242379ba` (rollback `2f4b5fdf`), Pages `easydeutsch` `3a62e6e7`. Live checks after the release: live_smoke 98 (one line: statistics script blocked in the sandbox), seo 235, bots 186.
- **Why:** a paying student had handed in 12 times for 5 tasks (no "it arrived" message, an 80 % rule that asked for new versions, 15 old duplicate tasks), four different "todays", about 26 menu entries, and the publishers' books in no plan.
- **One calculation** of the student's day (`dayData`, `dayCalc`, `dayOf` in `_worker.js`) for `/api/me/day`, `/api/admin/desk` and `/api/admin/student`. Lessons, homework and book chapters tick by themselves; the rest is ticked by hand. Tables `student_tasks`, `session_log` (created on first use).
- **Student:** `#home` = "يومي" (`app/today.js`: steps in order, step bar at the bottom of every lesson), `#hw` (to do now, with your trainer, corrected), `#mybooks` (this week's chapters from the plan, then the shelf), `#msgs`; everything else in folded groups. Accounts without a plan, and children, keep their old start page. A handed-in homework always counts; only "ask for a change" by the trainer reopens it.
- **Trainer:** `#desk` "شغلي النهارده" and one page per student `#st/ID/day|hw|ses|msg|file` (`admin/desk.js`): tasks from any book, answers tied to a place, closing a session without a booking, "شوف منصته" (`/api/admin/viewas`, read-only, two hours).
- **Books in the plan:** `tools/milestones/coursebooks.json` (chapter titles and page numbers only) gives Netzwerk etc. a step per week; a chapter counts when 60 % of its pages were opened. After a change: `daily.py json`, copy to `public/app/coursebooks.json`, `daily.py pdf`, upload to R2 `plans/`.
- **Interactive books follow the plan** (`05_digital/scale/reader/day.js`, server `bookDay`, `/api/me/bookday`, `/api/me/bookwork`): today's chapter or pages are open, later ones show their day, done ones stay open; the book has the step bar, "done, next", the saved place, hand-in at the end of a chapter (a normal submission, `src = 'book'`) and questions answered at the place. Without account or plan the books are as before. Chapters between two planned ones are in `xc` of the daily plan. Private, exam and club plans name no chapters of our own books: there they stay open.
- **Speed:** `/api/me` is asked for in the page head, `voice.json` after the page, `/app/*.js` kept a day (versioned addresses), one set of small fonts for all books (`reader/fonts`), `book-data.js` with an ETag. Slow connection, second visit: app 1.5 to 1.0 s, book 1.6 to 0.6 s.
- **Menu:** `FAMS` in `app.js`: pages that belong together have one entry and tabs at the top (`#famRow`).
- **Fixed on the way:** links on the lesson pages of the course did nothing (`onclick` returned false), also "Start the book"; a reload inside a correction went back to the list.
- **Guides:** `staff/00 دليل المدرّب السريع.pdf` and `staff/01 دليل الطالب السريع.pdf` in R2 (trainer area, books and files).
- **Tests:** new `desk` 45. `clickall` takes `WHO=` and `VIEWS=i/n`, `pagesweep` `ONLY=`/`SIZE=`, `audit2` `PART=`, so the slow sweeps run in parts. Locally `COURSE_TEST_EXEMPT` puts new accounts near the last day of the plan; use `course_gate: true` to see the real day 1.
- **Not tested:** a signed-in student or trainer on the live site (Turnstile), a real Meet call.

## State 2026-12-24 midday: trainer book, daily plan, exact comments, notifications, full review
- **Live:** website Pages `f7c88fe0` = commit 8c91def9 (rollback `cd791647`, `60bf0983`; before this work `37c1c02d`). Books unchanged (`2f4b5fdf`, Pages `9af16038`).
- **Daily plan** (`tools/milestones/daily.py`, `daily_pdf.py`): 29 volumes x 3 languages, one page per day, lessons strictly in course order. In the app `#plan` (`app/daily.js`, data `learn/daily/*.json`), as a PDF from R2 `plans/` (`/api/me/plan-pdf`, own volumes only). `dailyVols(enrolment)` in `_worker.js` decides the volumes. Exam and club packages: every week open.
- **Trainer book** (`tools/milestones/trainer_book.py`, questions in `content/trainer_questions.txt`): for every live session of every package a manual (prepare, 60 minutes, homework with model answers, grammar in five steps, words, speaking, light activity, message) and the student's screen (16:9). 98 PDFs (ar, en) plus `web.json` in R2 `staff/book/`; trainer area "كتاب المدرّب" (`admin/book.js`), and the next session on each student's page. After a change of course content: rebuild both, upload, then deploy.
- **Comments on the exact place** (`admin/notes.js`, `app/notes.js`, table `work_notes`): word, second of a recording or question; correct form, reason, voice. The notification opens that place. **Notifications** `#alerts`, table `notices` (0020, applied live).
- **Last reruns:** ds_sweep 941, pagesweep 4, bookvideos 35, crawl_app 701, clickall parts 1, 2, 4: only `gis is not defined` (Google sign-in script is blocked in the sandbox).
- **Tests:** daily 51, notes 57, trainer_book 24, a11y 16, contrast 508 pages, leave_fast 153 pages, bookwriting 153, outage 12, life_api 113, the rest of the full check 268 parts passed. `market_plan` needs an empty database, `homework_receipts` needs `HOMEWORK_RECEIPTS=1` in `.dev.vars`; both pass that way. `leave_fast` and `contrast` take longer than five minutes: no short timeout.
- **Not tested:** a signed-in student or trainer on the live site (Turnstile), a real microphone, a real Meet call, sound by ear.
- **Owner:** an e-mail service key (without it: no password mail, no weekly parent mail, no order alerts); the add-on "speaking" says 5 sessions in Arabic and 4 in English/German; the open points further down.

## State 2026-12-24: search engines and assistants
- **Live:** website Pages `37c1c02d` = commit 088cc971 (rollback `667f21c8`, before this work `f2164a44`). Books unchanged (see below).
- **Open pages** (`tools/public_pages.py`, texts in `content/seo/`): `/grammar/` + 71 topics, `/exam/` + Goethe A1 to C1, questions, honest course comparison, Gulf (Saudi Arabia and UAE treated alike), placement test, about; all in Arabic and `/en/`; static home pages `/en/` and `/de/`; plain text for bots in `/bots/*.md`, listed in `llms.txt`. After a change: `public_pages.py`, `stamp_assets.py`, `sitemap_images.py`.
- **Quota:** 38 landing pages left `_routes.json`; open pages cost no Worker request for crawlers and none for a returning reader (config copy 6 h, only on static pages; `data-live-config` on Train to Hire keeps the live one for its form). Magazine pages are cached 10 minutes per data centre.
- **Language:** a page written in one language stays as it is on a first visit; crawlers get the home page in Arabic (before, Googlebot from the USA was sent from every Arabic page to the English one).
- **IndexNow:** the cron announces the whole sitemap once per change, 100 pages an hour (`service_state` `indexnow`), Bing and Yandex when the common address answers 429.
- **Tests:** `bots` 186 and `seo` 235 (local and live), `indexnow_unit` 8 (in fast_check), `lang_crawl` ar 877, en 773, de 773 (LANGS=, TABS=), mobile 126, cls 20, hire 63, langmix 30, public_pq 94, contrast pub 28 pages. `market_plan` needs an empty database: its first four parts pass here, the article part was not run.
- **Owner:** Search Console, Bing, social links, reviews, outreach (PDF sent). When social links exist: add them as `sameAs` in the organisation data of `index.html` and `tools/public_pages.py`.

## State 2026-12-23 night
- **Live:** website Pages `f2164a44` = commit 029e509b (rollback `865c540c`). Books Worker `easygerman-a1` 2f4b5fdf (rollback 357dc4fd), Pages `easydeutsch` `9af16038` (rollback `5c58e7c9`). Deploy the books before the website: the app loads covers, voices and word pictures from there.
- **20,000 files:** Cloudflare Pages (free) takes at most 20,000 files per site. The voices w, m, g, b (kids, C1) moved to `05_digital/scale/voice/` and are served as `books.dabeideutsch.com/_dabei/voice/`; `speak.js` `file(k)` knows the place, `tools/voice_build.py` writes to it. The website now has about 18,650 files.
- **Books first:** Home, menu, course weeks and grammar lessons lead to the chapter and back (`app/mybooks.js`, `app/bookmap.json` from `tools/build_bookmap.js`, reader `.dabei-after`). Test `books_first`.
- **Student file:** trainer (own students only) and admin open everything a student did: books with written answers, exercises question by question, homework, exams (`admin/follow.js` `file(id)`, `/api/admin/follow?file=1`, table `student_work`, migration 0019, also created on first use). Single exercise answers are kept from 23 December 2026 on. Practice recordings are not stored, homework recordings are. Test `student_file`.
- **C1 book in the app:** 16 chapters, six pages each (`app/c1book.js`, `#book/<n>/<page>`, content `c1_book.txt` + `c1_ebook.txt`, `tools/c1_ebook.py` after `learn_split.py`). Test `c1book`.
- **Kids:** a second story with three questions in each of the 30 units (`content/learn/kids_more.txt`). Finished units stay finished.
- **Pictures:** 368 of the owner: every lesson its own, second kids' stories, picture dictionary of 285 words (`05_digital/scale/words`, flash cards, word sheet, 450 word cards in the books). Import more with `tools/art_import.py`. Test `pictures`.
- **Tests on this version:** see the end of this section; fast_check 18/18, contrast light and dark: 245 pages each, 0 findings; live_smoke 98 (the one failure is the analytics host blocked in the sandbox).
- **Local tests:** `DELETE FROM hits` between long runs (admin login limit) and `DELETE FROM mail_log` before `parent_weekly` (60 mails a day).
- **Passed locally:** pictures 8, learn 182, kids 40, c1book 38, c1 7, books_first 63, student_file 31, booksui 72, books_lang 25, appnav 196, mobile_app 42, homework 27, hw_in_lesson 23, exams (examui 25, examattempt 33, levelexam 33, mockexam 63), mastery 54, perms 46, roles 58, live 32, shop 46, leave_fast en/de/ar 153 each, parent_weekly (after clearing mail_log). clickall 6/6 parts (admin and student, phone and desktop, ar/en/de): no fault of the site; «gis is not defined» comes from Google's sign-in frame (ssl.gstatic.com blocked in the sandbox), the live page loads without it.
- **Not tested:** a signed-in student on the live site (Turnstile, not worked around), a real microphone, a real Meet call, sound by ear.
- **Open:** grammar explanations of the own books are in Egyptian Arabic (`i18n/ar/band*.txt`, about 900 lines; owner to decide), game subtitles too; NWU-A2 2.36 not recorded; rotate the cron `tick_key`; owner: Taptap Send name/number, repo public or private.

## State 2026-12-23 evening
- **Live:** website Pages `865c540c` = commit e590f4d7 (rollback `cfe50517`). Books Worker `easygerman-a1` 20c0b9e9 (rollback e16f0607), Pages `easydeutsch` `77da3cc2` (rollback `051f2414`). KV: every course book (Schubert 1-16, 21-27; 101-110) has text in step with the sound on every track: crawl_books 475 units, 1066 sounds, 1066 with text, 0 errors (backups `20261223a…n`).
- **Recording:** a page left while the recorder runs no longer throws an error (red note, seen by a trainer in a preview on 23 December): microphone off, a note, a homework recording waits on the homework page (`DRec.leave`, test `rec_leave` 15). A phone set to «desktop site» gets a tip.
- **Page fence:** `DD.on(answer)` / `DD.leave()` / `DD.here()` in `app.js`: a page that was left ends at its next wait and never draws over the new one; every page wait uses it (write new views the same way). `tapAgain` in `learn.js` keeps the first tap on a lesson while the course state loads. Test `leave_fast` (ar/en/de), 153 pages.
- **Missed dialogues:** the recogniser had skipped whole dialogues in Netzwerk A1/A2 and neu A2 (about 250 lines); found by comparing voice and text, recognised again and published on 23 December.
- **Homework:** recording or writing inside the lesson hands the homework in and shows the mark and the next lesson (`learn.js` handIn/hwState, test `hw_in_lesson` 23). Before, it stayed on the phone; no student had ever handed in audio.
- **Phone:** plan chip and logo fit, lesson bar in two rows, the back button never covers the message field, arrows point the right way in Arabic, German pieces inside Arabic texts keep their direction (observer in app.js). Books open in the language of the library (cookie `bl`), full-width player.
- **Own recordings** (AI voices, said so in the reader): R2 `dabei-uploads/book/<BOOK>/<track>.mp3` behind the licence: NWU-A2 49, NWU-A1 120, PT-A2 46. ZB1 in work. Book texts, scripts and recordings never go into Git.
- **New content:** C1 lessons and children's units with the owner's 56 pictures (kids 48, C1 8); kids PDFs rebuilt. Story faces: teacher, farmer, grandmother, doctor (`kids.js` ADULT).
- **Width checks:** in a phone context `innerWidth` grows with a page that is too wide, so `scrollWidth - innerWidth` was always 0. All tests now compare with `documentElement.clientWidth`; that found and fixed the word table of a reading text and long words on flash cards.
- **Tests on this version:** hw_in_lesson 23, learn 182, learn2 101, course 48, kids 36, hire 63, mastery 54, interview 37, examui 25, examattempt 33, levelexam 33, mockexam 62, appnav 196, mobile_app 42, a11y 14, backspot 24, apisweep 15, qa_regress 14, sessions 12, keys 12, library 24, booksui 72, kursbuch 27, bookback 17, mybooks_follow 37, life_api 113, life_play 141. New: `tests/crawl_app.js` (every page and lesson at 390 px), `tests/crawl_books.js` (every unit of the course books). "gis is not defined" = Google sign-in script blocked in the sandbox. market_plan needs an empty local DB.
- **Checked with real models:** Workers AI Whisper on webm and mp4 (texts right); marking of an A1 speaking task: good answer 88, with mistakes 80, too short 55, off topic 35.
- **Not tested:** a signed-in student on the live site (Turnstile stops automated sign-up, not worked around), a real microphone, a real Meet call, sound by ear.
- **Open:** (the tools for the synced text hold book text and are not in Git); NWU-A2 2.36 (poem) not recorded; rotate the cron `tick_key` (printed once in a session log); owner: Taptap Send name/number, repo public or private.

## State 2026-12-23 morning
- **Live:** website Pages `865c540c` = commit e590f4d7 (rollback `cfe50517`). Books Worker `easygerman-a1` 20c0b9e9 (rollback e16f0607), Pages `easydeutsch` `77da3cc2` (rollback `051f2414`). KV: all Schubert bands (1-16, 21-27), 101-106, 108 (ZB1) and 109 have text in step with the sound on every track (backups `20261223a…k`).
- **Games:** Lie or Die, Build Your German Life and The Last 60 Seconds are back for every plan, more interactive (`public/arcade/active.js`: missing word, "what did you hear?", torch search, swipe verdicts; off switch in the game settings, `arc_asks`). No task first and no daily limit: production `settings.arcade` = mission_goal 0, daily 99 (before: 3 and 2/2/3; editable in the admin area). Sternpost is in the hub.
- **Arabic of the games:** screens, titles and summaries in clear Arabic (`content/arcade/titles_ar.txt` + `tools/arcade_titles.py`, 71 JSON files uploaded to R2). The dialogue subtitles of germanlife (~1,800 lines) and last60 (~1,260) are still Egyptian.
- **Fixed:** Workers AI replies in the chat-completion form are read (`llm()`), home page width on phones under 390 px, a dead `/en/` link, labels in the interview simulator, password-reset texts, floating back button covering exam buttons (shrinks to its arrow).
- **Tests:** arcade_active 30, arcade_api 48, life_play 141, lod_all 424, interview 37, interview_live 56, plus the wide run (mockexam 62, appnav 196, mobile_app 42, booksui 72, booksso 18, l60_play 72). clickall was cut at 547 clicks by a container restart, tour and lang_crawl hit the time limit. "gis is not defined" is Google's own button script, blocked in the sandbox. `library.js` needs a KV build that is not here: not run.

## State 2026-12-22 night
- **Live:** website Pages `865c540c` = commit e590f4d7 (rollback `cfe50517`). Books Worker `easygerman-a1` 20c0b9e9 (rollback e16f0607), Pages `easydeutsch` `77da3cc2` (rollback `051f2414`). KV: all Schubert bands (1-16, 21-27), 101-106, 108 (ZB1) and 109 have text in step with the sound on every track (backups `20261223a…k`).
- **Incident:** the Worker version d0ee6e02 was live about 3 minutes (20:22-20:25 UTC) without its databases, because `[triggers]` stood above the binding keys in wrangler.toml; books sign-in failed in that time. Fixed; `tests/books_config.py` is part of fast_check.
- **New:** live lessons on Google Meet/Teams/Zoom inside the platform (`app/live.js`, `admin/live.js`; each trainer saves one permanent room), daily magazine (`content/magazine/bank.json`, 10 recorded topics x 5 levels, audio in R2 `mag/`, `tools/mag_load.py`), public `/magazin/`, `/llms-full.txt`, comparison guide page, publishers' books in «My books», subscribers with an old trial note fixed. Intro-call booking is atomic again (lost in merge 26e8ad0f).
- **Tests:** magazine 30, live 32, seo 67, appnav 196, mybooks_follow 37, booksso 18, booking_atomic 2, family 30, perms 46, roles 58, mastery 54, reading 74, mobile_app 42, e2e3, fast_check pass. plancard: only "gis is not defined" (sandbox). market_plan needs a clean local DB, not run to the end. a11y not run (axe path missing in the queue).
- **Guides:** student and admin guide (Arabic) rebuilt: `tools/handbook/seed_more.mjs` after `seed.mjs`, then shots.js and guides.py. English/German guides not rebuilt.
- **Not tested:** a real Meet call, IndexNow answer, live site signed in, sound by ear, microphone, real parent mail. learn2 101, seo 65, a11y 14, adminmobile 17, langsw also pass.
- **Deploying from the sandbox:** upload assets through the Cloudflare connector, then deploy with PAGES_SKIP_ASSETS=1. From GitHub: `deploy.yml`.
- **Books data:** the live KV has newer vocabulary and Arabic goals than `i18n/`: never upload whole keys from the repo.
- **Repository is PUBLIC on GitHub**: owner asked, no answer yet (docs/ops/REPO_PRIVACY_REPORT.md).
- **Do not touch trainer Mostafa Nasser's account** until the owner says so.
- **Waiting for owner:** Taptap Send receiver name and number (admin > shop, never in Git).

## Local setup (repeat in a fresh container)
```
cd 10_platform && python3 tools/bootstrap_local.py      # local D1 only
# .dev.vars (git-ignored): SECRET, ADMIN_PASSWORD=local-test-pass-123, AI_MOCK=1, MAIL_MOCK=1, GOOGLE_MOCK=1, COURSE_TEST_EXEMPT=1,
#   D1_METER=1, USD_BANK_JSON='{...synthetic EG IBAN...}'  (never real bank data)
WRANGLER_SEND_METRICS=false npx wrangler@4 pages dev --port 8824 --ip 127.0.0.1
BASE=http://127.0.0.1:8824 node tests/<name>.js        # tests default to :8788
```

## Owner priorities (latest Arabic message supersedes older +5 USD / Pro 80 note)
Admin first; USD = EGP ÷ 40 (Pro 75); USD payment confirmed on WhatsApp; daily reading visible; track every placement test;
outside Egypt → EN/DE with Arabic available; rewrite package texts; real photos (not drawn) with source credits.

## Done (verified locally)
| Commit | What | Evidence |
|---|---|---|
| f4482809 | **Free pronunciation course** `/aussprache/` + `/en/aussprache/` (12 lessons, minimal pairs, 🔊/🎤, quiz, progress), `tools/phon_build.py`, nav/footer link, A1 card in learn; 363 voices | ph.js no JS errors, overflow 0, quiz 4/4; learn 181/181, learn2 101/101, langsw OK |
| f6993816 | **Grammar 32→55 topics** (A1 17, A2 14, B1 13, B2 11; 330 exercises, every topic 2 vetted videos) | learn_build 0 without video |
| c6e17b86, b8cb479a | books.json B1 episodes after tier A; tier C (own text) cleaned in all bands + workbook + AR notes (KV, backups `backup:20261221c:`) | KV rescan: only allowed items |
| 67061f5d | Admin enrol assigns plan trainer (`trainerFor`); student "Subscribed" banner; **every finished placement test stored** (`placement_runs`, lazy table: level, scores, goal, country via CF, device; no IP), linked to later registration by `sid`; admin list + overview counts | placement_runs 13/13, plan_day_one 88/88, adminstudents 16/16, shop 46/46, entitlements 32/32, fast_check PASS |
| 21fbad44 | Admin settings: sticky jump bar (mobile offset), "reset this package to its described sections", "activate for a student" shortcut | browser drive desktop+mobile, plan_access 15/15, perms 46/46 |
| 622b3fa0, ef64c681 | USD = ceil(EGP/40); plans up to next 5 USD: a1 25, a2 30, b1 40, b2 45, **pro 75**, ziel 200, komplett 250, exam 45, club 15, private 90; books/add-ons/builder ceil(EGP/40). Neutral AR/EN/DE transfer texts (confirm bank fees first, send receipt on WhatsApp). Bank data only from `USD_BANK_JSON` secret | global_checkout 6/6 (incl. EG→ar, DE→de, CA→en, Arabic choice persists) |
| 642b17be | Daily reading: **cause found read-only in production: `settings.reading.enabled=false`, 0 articles.** Admin shows a red banner + one-click enable; two tests no longer leave it off | reading 73/73; Pro student sees tab + daily practice with XP |
| 2c701587 | All 10 plan intros + generated feature lists rewritten (levels, days, books, sections, homework/exam/certificate, trainer, sessions, simulator, reading, games) | plan_day_one 88/88, plan_access 15/15, entitlements 32/32 |
| 82fb1313…f0d04d13 | **C1 in the learning area**: 12 grammar topics, 12 readings (3497-word dictionary), 12 listenings, 8 writing, 8 speaking, exam C1 (4 parts + 3 tests + level exam), 2436 recordings; level C1 wired (LEVELS, CWEEKS 12, buckets, package `c1` without price, BANDS.C1 empty = no book). **Arabic in MSA**: pronunciation course, all C1 content, the 23 new A1–B2 grammar topics (owner rejected colloquial Arabic) | learn 180/182 (C1 pictures missing; voices now complete), learn2 101/101 after the label fix, c1 7/7, ph PASS |
| 0ddba818 | **Owner's 311 photos installed** (Drive, AI-generated by owner, licence still to verify): 247 lesson pictures replaced in place (768×512, avg 45 KB), own photo per reading story (`learn/img/read/`, 16 drawings removed), daily reading place/category photos (`rdImg` in `rdCard`), photos on home/sign-in/shop/arcade. Re-import: `tools/scene_art/import_owner_photos.py`; sources `docs/photos/CREDITS_OWNER.md` | learn_images 16/16, reading 74/74 (new category-photo check), typecheck PASS, no broken images AR/EN desktop+mobile |
| e9d068f9 | Workflows: dispatch inputs via env (no shell injection); no workflow runs on pull_request | yaml parses |
| 8aaa8583 | Subscribed badge contrast 3:1 → 5.6:1 | a11y 14/14 (axe from scratch dir via AXE=) |
| 022f5a23 | Tests: examui ignores bidi marks; reading checks category photo | examui 25/25 |
| 0ab66c1b | **Content moderation (owner: no alcohol, profanity, violence, LGBT)**: Oktoberfest/Glühwein → Sankt Martin/Kakao, Dorfkneipe → Dorfmarkt, hotel bar → Festsaal, Paar/Bar → packen/backen; 17 playlists + Jojo removed (12 vetted left: A1 5, A2 2, B1 4, B2 1); Easy German Podcast/Jojo links → DW/Deutschlandfunk; 6 photos with wine/beer replaced by clean ones of the same scene type (gen/a1-w2, b1-w5, l-a2-restaurant, s-a2-beschwerde, read/a1-geburtstag, read/b2-vegan) | learn 174/175 (5 new sentences not yet recorded), learn2 101, reading 74, hire 63, seo 59, learn_images 16, fast_check 15/15 |
| 8d50225c | **Videos vetted** (`tools/yt_vet.py`, YouTube Data API, key only in env `YT_API_KEY`): every playlist plays only clean ids (`vids`, 50 per part); 839/1040 kept; 13 new DW playlists (24 total: A1 6, A2 3, B1 10, B2 5); 7 single videos removed; report `docs/qa/VIDEO_VETTING.md` | learn 181/181 |
| 1625bf41 | 23 recordings for the edited sentences (Piper models from huggingface, hosts added to the env) | learn natural voices PASS |
| a7f56ab6 | Arcade: bar → youth centre/café/concert (germanlife s02e01, s02e04), alcohol test → eye test (lieordie s0202), re-recorded | life_s02e01 68, life_s02e04 113, lod_play 96, lod_content 3521 |
| earlier | 2729e697…bb9f9e39: book sync retry, checkout ownership, capacity work (calls/session guest 10→7, free 14→12, paid 36→19), CAPACITY_7000.md, duplicate approval checks | see git log |


## Production release 2026-12-21 (owner approved in chat)
- Live: Pages deployment d149d942 = commit c4a64a44 (dabeideutsch.com). Rollback target: b11b7e92 (commit 91a181d7): `wrangler pages deployment rollback` or dashboard.
- Included: live branch peaceful-hopper merged (DR, House of Jobs), Drachenreich/Drachenflug/Sternpost open to all with Arcade access, C1 level (EGP 1999 / USD 50), Komplett incl. C1 + Train to Hire (settings plan_access.hire += komplett; old value in settings key backup:plan_access:20261221), plan badge in the top bar, learning-area Arabic in clear standard Arabic.
- No database migration needed (homework receipts stay off). Books worker not redeployed.
- How it was deployed from this sandbox: the network secret for api.cloudflare.com overwrites the Pages upload JWT, so (1) a patched local wrangler (env PAGES_DUMP) lists file hashes, (2) the Cloudflare connector checks missing hashes and uploads them from R2 `dabei-uploads/tmp/deploy/` (deleted afterwards) with the JWT, (3) patched wrangler with PAGES_SKIP_ASSETS=1 creates the deployment (bundles _worker.js, applies wrangler.toml + [ai]).
- Test accounts: none of the 30 production users is flagged is_test; nothing deleted. Owner to say which ones to remove.

## Owner actions after deploy (not done by me)
- Turn daily reading ON: Admin → 📰 القراءة اليومية → "شغّل القراءة اليومية للطلاب".
- Set secret `USD_BANK_JSON` (bank, beneficiary, iban, account, swift) in Cloudflare Pages; never in Git.
- Production builder add-on text mismatch: AR "5 سيشن" vs EN/DE "4" (settings.builder): fix in the admin builder.
- Speaking Club USD becomes 15 by the ratio (was 25): confirm or set EGP accordingly.
- GitHub Actions billing blocks CI (Fast check never started).

## Pre-public review (owner wants to make the repo public to deploy via Actions)
- No secrets/bank data/.dev.vars in 404 commits; no student data (backup folder = code only); production sets no test switch (AI_MOCK etc.).
- **Exposed if public:** level-exam questions + answer keys (`EXAM` in _worker.js and in history), paid lesson content, books, 16,564 audio files (911 MB). Cannot be undone (clones/forks/archives). Recommended: keep private and deploy from a session with a Cloudflare API token (secure form), or private repo + Actions billing.

## Blockers
- Voices: `/opt/tts` venv + `/opt/voices` (Piper kerstin/thorsten medium) must be reinstalled in a fresh container (hosts are allowed now).
- Books: tier A (103 chapters on alcohol/LGBT/swearing/sexual topics) REMOVED from the production books KV on 2026-12-21 (owner's call: A only, keep tier B). 538 chapters remain; every band was checked: kap 1..n, `book.episodes` matches, dabei keys remapped by kap. Descriptions of B1.3/B1.4 rewritten. Packs: new chunk `pack:/bandN/{__v}/bd20261221`, index entry repointed (same `__v`, so a warm isolate can serve the old slice until it recycles). Backups: `backup:20261221:<original key>` for asset/pack index/book-data/dabei. Restore = put the backup values back under the original keys. `00_project/books.json` (B1.1–B1.7) now lists the kept episodes, so `pack_b1.py` rebuilds without them. Tier C DONE the same day: our own text in every band (exercises, viewing tasks, grammar tables, culture notes, hooks, vocab) no longer mentions alcohol/sex/swearing: 93 question/vocab items with such words dropped (never below 2 per list), ~120 rewrites with same-gender words (e.g. 7.5 culture note now 'Ein Eis, bitte!'); workbook layer `dabei:kb:` ~255 same-gender swaps (Wein→Saft, Bier→Wasser, Alkohol→Kaffee) in lines and answer keys alike; Arabic grammar notes in `dabei:/band6,7,11` matched. Kept on purpose: health warnings about alcohol (kb16), 'Spezi has no alcohol' (7.1), Arabic dictionary entries for words still heard in tier-B videos. Backups: `backup:20261221c:<key>`; packs point at chunk `bd20261221c`. NOT browser-tested (books host is outside this sandbox): open one chapter per band after the slice caches recycle.
- Arcade R2 in production still holds the old 3 lines until the next arcade sync.
- Coverage gaps: C1 built but has no reading pictures (12 prompts for the owner) and no C1 book; no kids course yet; exam-prep packs Goethe/telc B1/B2.
- Arabic: the rest of the platform (app UI, admin, Germany guide, interview, hire units, arcade, older dictionary) is still colloquial Egyptian; waiting for the owner's go-ahead to convert all of it to MSA.
- Sandbox blocks ssl.gstatic.com, challenges.cloudflare.com, books host, i.ytimg.com: «gis is not defined» (inside Google's button frame) fails JS-error checks in audit97, mobile, mockexam, plancard, subscribe, mailtest, trial, coach, shop, clickall; levellocks times out on Turnstile. Not code.
- Full suite exceeds the 2 h background limit here (setup 50 min); the rest ran via a scratch runner on the same state. Result: every non-books test passes except checks failing only on «gis is not defined» (Google frame) / blocked hosts / clickall time-outs. axe-core: AXE=<path> (not installed in repo).
- Fixed from the review: 8aaa8583 badge contrast, 7d7f6e63 appnav hidden elements, 5118e4a1 ds_sweep (12 px pin, Latin digits, 24 px checkboxes), 8254b92c sitemap hero image; fast_check 15/15 on 8254b92c.
## Next exact step
0. Owner: C1 package price; confirm converting all platform Arabic to MSA; C1 reading pictures.
1. Owner: decide deploy route (private + token, recommended) and approve deploy; then turn daily reading on and set USD_BANK_JSON.
2. Before any public window: move EXAM out of code (D1/secret) and replace the exam items (old ones are in history).

## Release 2026-12-21 (evening)
- Live: deployment c91dccce, commit 7e1fcdda. Rollback: d149d942 (c4a64a44).
- 2c34c127: the plan card's trainer line opens the chat.
- 7e1fcdda: the daily reading collects briefs from German Wikinews and Wikipedia by itself (CC licences, content filter). Turn it off with `reading.collect=false`.
- Production settings:
  - `reading.enabled` is now true (backup in `backup:reading:20261221`);
  - Mostafa Nasser (id 3) is no longer staff_only (backup in `backup:trainer_perms:20261221`).
- Tests: reading 74/74, reading_pipeline 51/51; plancard and subscribe fail only on gis (Google blocked in the sandbox).
- Not checked: the collector against the real Wikinews/Wikipedia hosts, which the sandbox cannot reach. Check the first run in admin → reading, or in the `reading_runs` table.
- Next: check today's reading_runs; the kids' course; the remaining Arabic UI; photos once the Drive link arrives.
