#!/usr/bin/env python3
"""docs/audit/FEATURE_COVERAGE_MATRIX.csv: every product feature × the roles and plans it concerns × the tests that cover
it, with each test's result taken from full-check summary files (| name | PASS/FAIL | … rows).
  python3 12_ops/check/feature_matrix.py SUMMARY.md [SUMMARY2.md …]   (later files win for a test that appears twice)
"""
import csv, os, re, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
# feature, area, roles, plans, tests
F = [
    ("Public pages (35) on phone/tablet/laptop", "site", "visitor", "—", "pagesweep seo mobile cls"),
    ("Contact and call-back forms", "site", "visitor", "—", "pagesweep audit97 clickall"),
    ("Placement test → result → sign-up", "onboarding", "visitor", "—", "e2e3 e2e4 onboarding"),
    ("Registration, labels, duplicates", "auth", "visitor", "—", "onboarding audit97b"),
    ("E-mail confirmation (mail mock)", "auth", "student", "all", "mailtest"),
    ("Sign in / sign out / wrong password", "auth", "student", "all", "mailtest audit97b clickall"),
    ("Password reset (single-use link, other devices signed out)", "auth", "student", "all", "mailtest"),
    ("Session expiry and tampered cookies refused", "auth", "student", "all", "apisweep"),
    ("Google sign-in and account linking (local mock only)", "auth", "student", "all", "onboarding examattempt"),
    ("Free trial A1.1 (one per account, same end on every device)", "plans", "student", "trial", "trial trialui entitlements"),
    ("Access matrix per plan and level (server)", "plans", "visitor, student", "none, trial, A1, A2, B1, B2", "entitlements levellocks apisweep"),
    ("Expired plan + grace days (ENT-01)", "plans", "student", "expired", "examattempt entitlements"),
    ("'Your plan includes' card", "plans", "student", "paid", "plancard"),
    ("Subscription request with InstaPay receipt", "plans", "student, admin", "renewal", "subscribe"),
    ("PDF shop (catalogue, cart, server price, receipt, download)", "shop", "visitor, student, admin", "—", "shop"),
    ("Student dashboard and 25 views (free/paid × phone/laptop)", "student app", "student", "free, paid", "pagesweep mobile learn learn2"),
    ("Grammar, reading, listening, words, writing, speaking", "student app", "student", "paid", "learn learn2 words captest"),
    ("Videos per grammar topic (plan-filtered)", "student app", "student", "trial, paid", "bookvideos entitlements"),
    ("Homework week plan, hand-in, feedback, redo", "homework", "student, trainer", "paid", "homework roles"),
    ("Level exam (server clock, single hand-in, certificate)", "exams", "student, trainer", "paid", "levelexam examattempt examui roles"),
    ("Mock exams (Probeprüfung) and interim tests", "exams", "student", "paid", "mockexam learn"),
    ("Certificates and verification", "exams", "visitor, student", "paid", "captest audit97"),
    ("Messages student ↔ trainer", "communication", "student, trainer", "paid", "roles apisweep"),
    ("Speaking sessions and bookings", "communication", "student, trainer, admin", "paid", "clickall audit97 perms"),
    ("Continue where you left off", "student app", "student", "paid, trial", "continue"),
    ("Language switch AR/EN/DE", "student app", "student", "all", "langsw langmix"),
    ("Guided tour", "student app", "student", "all", "tour"),
    ("Arcade and German Life games (existing; no new games developed)", "games", "student, admin", "paid", "arcade_api arcade_play arcade_admin life_api life_s01e02 life_s01e03 life_s01e04 life_s01e05 life_s02e01 life_s02e02 life_s02e03 life_s02e04 life_s02e05 life_s03e01 life_s03e02 life_s03e03 life_s03e04 life_s03e05 life_s04e01 life_s04e02 life_s04e03 life_s04e04 life_s04e05 life_s05e01 life_s05e02 life_s05e03 life_s05e04 life_s05e05 life_s06e01 life_s06e02 life_s06e03 life_s06e04 life_s06e05 life_s07e01 life_s07e02 life_s07e03 life_s07e04 life_s07e05 life_play l60_chapters l60_play"),
    ("Books: sign-in, library, Grammar Compass, account, devices", "books", "book student", "licence", "booksui books_unit"),
    ("Books: SSO from the platform", "books", "student", "paid, trial", "booksso"),
    ("Books: writing kept in every book (reload, server, 2nd device, other student, shared browser)", "books", "book student", "licence", "bookwriting synctest"),
    ("Books: every chapter tab renders (23 books)", "books", "book student", "licence", "bookwriting"),
    ("Books: course-book pages, answers, MP3s", "books", "book student", "licence", "kursbuch"),
    ("Books: grammar videos, subtitles, A-B loop, record & compare", "books", "book student", "licence", "bookvideos"),
    ("Books: shadowing recording → trainer review", "books", "book student, trainer", "paid", "bookshadow"),
    ("Books: My words (save, review)", "books", "book student", "licence", "words"),
    ("Trainer panel: own students only, permissions", "trainer", "trainer", "—", "roles perms apisweep"),
    ("Admin: students (enrol, archive, delete, export, audit log)", "admin", "admin", "—", "adminstudents"),
    ("Admin: every view on phone and laptop", "admin", "admin", "—", "pagesweep adminmobile"),
    ("Admin: marking keys (AI), many at once", "admin", "admin, trainer", "—", "keys aikeys_unit"),
    ("Every button clicked (admin, trainer, student; AR/EN/DE)", "all", "admin, trainer, student", "paid", "clickall"),
    ("Accessibility (axe WCAG 2.1 A/AA + named controls)", "all", "all", "—", "a11y pagesweep"),
    ("API: every route × every role, hostile input", "api", "all", "—", "apisweep"),
    ("Exam and listening audio references", "content", "—", "—", "audio_refs"),
    ("Public repository sync keeps paid content out", "release", "—", "—", "publicsync"),
    ("Book reader files versioned (cache)", "release", "—", "—", "books_unit assetstamp"),
    ("Type check of the worker", "code", "—", "—", "typecheck"),
]
res = {}
for f in sys.argv[1:]:   # a test split in parts (clickall@1/4 …) fails when one part fails; a later file replaces an earlier one
    cur = {}
    for line in open(f, encoding="utf-8"):
        m = re.match(r"^\| ([a-z0-9_]+)(?:@\d+/\d+)? \| (PASS|FAIL|skipped[^|]*) \|", line)
        if not m: continue
        n = re.sub(r"_p\d+$", "", m.group(1))   # clickall_p1 … in the summary of a part run
        cur[n] = "FAIL" if "FAIL" in (cur.get(n), m.group(2)) else m.group(2)
    res.update(cur)
rows = [["feature", "area", "roles", "plans", "tests", "test results", "result"]]
for name, area, roles, plans, tests in F:
    t = tests.split(); r = [f"{x} {res.get(x, 'not run')}" for x in t]
    ok = all(res.get(x) == "PASS" for x in t)
    rows.append([name, area, roles, plans, ", ".join(t), "; ".join(r), "PASS" if ok else ("FAIL" if any(res.get(x) == "FAIL" for x in t) else "incomplete")])
out = os.path.join(ROOT, "docs", "audit", "FEATURE_COVERAGE_MATRIX.csv")
csv.writer(open(out, "w", newline="", encoding="utf-8")).writerows(rows)
print(f"{len(F)} features, {sum(r[-1] == 'PASS' for r in rows[1:])} PASS, {sum(r[-1] == 'FAIL' for r in rows[1:])} FAIL → {out}")
