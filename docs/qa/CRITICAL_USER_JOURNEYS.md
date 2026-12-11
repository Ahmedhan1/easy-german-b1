# Critical user journeys and their automated coverage

Status: ✅ covered by an existing/new test that passed in this round · 🟡 covered, last result from CI 2026-12-11 (run 48754839597) · 🔒 needs the books data (token) · ⬜ not covered yet.

| # | Journey | Role | Test(s) | Status |
|---|---|---|---|---|
| 1 | Register, log in, log out | visitor/student | e2e3, roles, qa_regress | 🟡 |
| 2 | Dashboard navigation, every view, 3 languages, phone + desktop | student | clickall, audit2, mobile | ✅ (local) / 🟡 |
| 3 | Open courses, levels, lessons (course order, locks) | student | learn, learn2, levellocks, flow97c | 🟡 |
| 4 | Complete exercises, homework, submit, trainer marks | student/trainer | homework, e2e3, e2e4 | ✅ e2e3 local |
| 5 | Progress saved and restored on another device | student | learn, continue, synctest | 🟡 / 🔒 |
| 6–7 | Open interactive books, move between pages | student | booksso, booksui, kursbuch | 🔒 (🟡 in CI) |
| 8–9 | Correct book audio; refresh while listening | student | — (BA-01/BA-02 fixed in code) | ⬜ 🔒 |
| 10–13 | Start an exam, listening, move back/forward, change answers | student | **levelexam (new)**, mockexam | ✅ 29/29, 47/47 |
| 14–15 | Refresh / leave and resume an exam | student | **levelexam (new)**, mockexam | ✅ |
| 16–18 | Hand in, results, earlier attempts | student | levelexam, mockexam, e2e4, roles | ✅ / 🟡 |
| 19 | Admin login | admin | every admin test | ✅ |
| 20–22 | Manage books, video/audio mappings, exam content | admin | bookvideos (videos), arcade_admin (out of scope) | 🟡; exam content is code (no admin editor) |
| 23 | Upload and replace media (receipts, recordings, files) | student/admin | shop, homework, mailtest | 🟡 |
| 24 | Access restrictions by package / level | student | entitlements, levellocks, access | 🟡 |
| 25 | Cross-account isolation | student/trainer | perms, roles | 🟡 |
| 26 | Subscription and trial | visitor/student | trial, trialui, subscribe | 🟡 |
| 27 | Session expiry and logout | student/admin | audit97 (#23), roles | ✅ local |
| 28 | Mobile navigation and layouts | all | mobile, adminmobile, audit2 | ✅ (local) / 🟡 |
| + | Audio references of every exam and listening task | — | **audio_refs (new)**, exam_audio_qa | ✅ 33/33; Whisper running |
