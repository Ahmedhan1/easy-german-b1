# Full check: 24 passed, 1 failed

2026-12-12 15:46 UTC · commit 06616237

| Test | Result | Time | Last lines |
|---|---|---|---|
| clickall_p1 | PASS | 1071s | NO FAILURES  |
| clickall_p2 | PASS | 823s | NO FAILURES  |
| clickall_p3 | PASS | 263s | NO FAILURES  |
| clickall_p4 | PASS | 515s | NO FAILURES  |
| tour | PASS | 439s | NO FAILURES  |
| audit2 | PASS | 530s | checked 260 page views NO ISSUES  |
| arcade_api | PASS | 17s | 45 passed, 0 failed  |
| arcade_admin | PASS | 9s | 10 passed, 0 failed  |
| arcade_play | PASS | 30s | 54 passed, 0 failed  |
| lod_play | PASS | 202s | 90 passed, 0 failed  |
| lod_all | PASS | 16s | 424 passed, 0 failed  |
| lod_content | PASS | 0s | 3521 passed, 0 failed  |
| life_api | PASS | 20s | 113 passed, 0 failed  |
| life_play | PASS | 55s | 116 passed, 0 failed  |
| apisweep | FAIL | 27s | 14 passed, 1 failed  |
| pagesweep | PASS | 374s | 4 passed, 0 failed  |
| synctest | PASS | 13s | JS ERRORS: none 7 passed, 0 failed  |
| booksso | PASS | 20s | JS ERRORS: none 18 passed, 0 failed  |
| bookvideos | PASS | 88s | 35 passed, 0 failed  |
| bookshadow | PASS | 33s | 27 passed, 0 failed  |
| continue | PASS | 14s | 22 passed, 0 failed  |
| words | PASS | 61s | 31 passed, 0 failed  |
| kursbuch | PASS | 14s | 27 passed, 0 failed  |
| booksui | PASS | 36s | 72 passed, 0 failed  |
| bookwriting | PASS | 155s | 152 passed, 0 failed  |

## Explanations per book (Arabic / German)

| Book | Grammar points | without Arabic | without German |
|---|---|---|---|
| A1.1 | 35 | ✓ | ✓ |
| A1.2 | 34 | ✓ | ✓ |
| A1.3 | 33 | ✓ | ✓ |
| A1.4 | 34 | ✓ | ✓ |
| A1.5 | 29 | ✓ | ✓ |
| A2.1 | 72 | ✓ | ✓ |
| A2.2 | 67 | ✓ | ✓ |
| A2.3 | 61 | ✓ | ✓ |
| A2.4 | 60 | ✓ | ✓ |
| A2.5 | 66 | ✓ | ✓ |
| A2.6 | 84 | ✓ | ✓ |
| B1.1 | 71 | ✓ | ✓ |
| B1.2 | 106 | ✓ | ✓ |
| B1.3 | 129 | ✓ | ✓ |
| B1.4 | 123 | ✓ | ✓ |
| B1.5 | 57 | ✓ | ✓ |
| B1.6 | 41 | ✓ | ✓ |
| B1.7 | 48 | ✓ | ✓ |
| B2.1 | 46 | ✓ | ✓ |
| B2.2 | 46 | ✓ | ✓ |
| B2.3 | 42 | ✓ | ✓ |
| B2.4 | 46 | ✓ | ✓ |
| B2.5 | 46 | ✓ | ✓ |

## Details of the failed tests

### apisweep
```
PASS placements: refused once the admin removes that permission from the trainer (enforced on the server) — 403
INFO open to a trainer without permissions: /api/admin/ai-keys /api/admin/assignments /api/admin/exams /api/admin/messages /api/admin/queue /api/admin/sessions /api/admin/students /api/admin/whoami
PASS trainer isolation: another trainer's student is invisible (students, search, queue, messages) — []
PASS books Worker: 8 API routes, no server error, admin and synced data refuse a visitor
PASS malformed JSON, unknown ids, SQL-like and path-like input: no server error
PASS stored XSS: a name with markup does not run or render as HTML in the admin list
FAIL sessions: local SECRET and student cookie available for the session checks — secret true, cookie false
```
