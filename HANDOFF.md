# HANDOFF (single agent, keep short)

Branch `claude/modest-newton-xiq6q4` (from `improve/platform-qa` @ 0876ce8d). Remote baseline unchanged. main untouched, nothing deployed.
Original Codex workspace was NOT available in this container: no unpublished work could be recovered; everything below is rebuilt from 0876ce8d.

## Local setup (repeat in a fresh container)
```
cd 10_platform && python3 tools/bootstrap_local.py      # local D1 only
# .dev.vars (git-ignored): SECRET, ADMIN_PASSWORD=local-test-pass-123, AI_MOCK=1, MAIL_MOCK=1, GOOGLE_MOCK=1, COURSE_TEST_EXEMPT=1,
#   USD_BANK_JSON='{...synthetic EG IBAN, 29 chars, valid mod-97...}'  (never real bank data)
# local R2: pdf/manifest.json + pdf/band{1,2,3,4,5,21}.pdf as in 12_ops/check/full_check.sh lines 51-54
WRANGLER_SEND_METRICS=false npx wrangler@4 pages dev --port 8824 --ip 127.0.0.1
apt-get install -y rsync   # needed by tests/publicsync.mjs
```

## Done (verified locally, this branch)
| Commit | What | Evidence |
|---|---|---|
| 2729e697 | USD plan prices from one server table `USD_PLAN_PRICES` (_worker.js): a1 30, a2 35, b1 45, b2 50, pro 80, ziel 205, komplett 255, exam 47, club 25, private 93. EGP unchanged. Books, PDF bundles, builder levels/add-ons stay EGP/40. Admin plan editor shows server USD price. Stale 75 USD quote → 409. | `tests/global_checkout.js` 6/6 PASS (incl. USD book checkout) |
| f776fe3c | Book licence sync failure no longer silent: `syncBooks` + lazy table `book_sync_fail`, `books_ok:false`, overview warning, student-row «🔁 إعادة فتح الكتب», retry rewrites licence only | `tests/book_sync_retry.js` 13/13; `subscribe.js` 17/18 (only fail: Google script `gis is not defined`, sandbox blocks Google hosts); `shop.js` 46/46; `entitlements.js` 25/25 |
| 990047e6 | Checkout test: another student opening `/shop/orders/?id=` sees no amount/bank; masked USD screenshots in docs/qa_evidence/usd | global_checkout 6/6 |
| 7d08896b | Speaking/Listening visuals: `tools/scene_art` (render.mjs → convert.py) replaced 104 AI pictures (2698→~1130 KB); 5 picture-description images redrawn to match recorded model text; card image bleed bug fixed (global img max-width), 16:9, width/height, lazy; `tests/learn_images.mjs` in fast check | learn2 101/101, fast_check 15/15; before/after in docs/qa_evidence/visuals |
| 97db35d1 | Capacity: assignments index + 60 s memo (paid rows read 8,819→~110/session); `/learn/pack/<file>.json` (1 call per section, same mayRead + course-lock filter); private 10-min browser cache (Vary: Cookie) for unfiltered level files; client: config per tab 10 min, continue/assignments/words 30 s memo dropped on writes, course re-asked after 30 s / pass / write; local meter (`D1_METER=1`) + `tools/capacity/journeys.js`. Worker calls/session: guest 10→7, free 14→12, paid 36→19 | entitlements 32/32 (pack matrix + cache headers), learn2 101/101, course 48/48, mastery 54/54, plan_access 15/15, shop 46/46, global_checkout 6/6, book_sync_retry 13/13, typecheck, fast_check PASS. Sandbox-blocked (not code): levellocks/trialui (networkidle never reached: Turnstile/Google), continue 20/23 + words (books host), homework 26/27 (`gis`) |
| (docs) | `docs/ops/CAPACITY_7000.md`: Free cannot carry 7,000 students/day with 20 % headroom; bottleneck Worker requests (100k/day account-wide); ceiling ≈ 4,500/day typical, 2,200–3,000 heavy; options listed, none applied | journeys measured locally |
| — | GitHub "Fast check" failure diagnosed: job never started; annotation: "recent account payments have failed or your spending limit needs to be increased" (Actions billing, private repo). Not a code failure. | `12_ops/check/fast_check.sh` locally: 14/14 PASS (after installing rsync) |

## Owner decisions open
- Builder (custom package) levels in USD are EGP/40 (A1 $25) while the A1 plan is $30 → cheaper route to the same level. Approve: apply plan USD to builder levels, or keep.
- Old (strike-through) USD prices stay EGP/40; frontends hide them when not above the new price (Speaking Club).
- GitHub Actions billing must be fixed before any CI/deploy can run.

## Visual audit notes (not yet done)
- Remaining AI pictures (same blur/uncanny style) in `public/learn/img/gen/`: grammar (a1-akkusativ…), writing weeks (a1-w1…), job fields (bf-*), reading. Re-use tools/scene_art (add SCENES entries, render, convert).
- /learn/* is served `max-age=0, must-revalidate`: every picture view revalidates. Candidate for capacity work.

## Next exact step
1. Visual audit of the remaining AI pictures (grammar, writing weeks, bf-*, reading) with tools/scene_art; then course pages, dashboard, Arcade, certificates in AR/EN/DE mobile+desktop.
2. Journey matrix (guest/free/trial/paid/trainer/admin): day-one unlocks vs what each plan sells (`describePlan` in /api/config vs `entitlements()`), games, interview simulator.
3. Arabic final report with release SHA. No deploy, main untouched.
