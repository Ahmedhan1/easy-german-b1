# HANDOFF (single agent, keep short)

Branch `claude/modest-newton-xiq6q4` (from `improve/platform-qa` @ 0876ce8d). Head: see `git log -1`. main untouched, nothing deployed.
The original Codex workspace was not available; all work was rebuilt from 0876ce8d.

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
| 67061f5d | Admin enrol assigns plan trainer (`trainerFor`); student "Subscribed" banner; **every finished placement test stored** (`placement_runs`, lazy table: level, scores, goal, country via CF, device; no IP), linked to later registration by `sid`; admin list + overview counts | placement_runs 13/13, plan_day_one 88/88, adminstudents 16/16, shop 46/46, entitlements 32/32, fast_check PASS |
| 21fbad44 | Admin settings: sticky jump bar (mobile offset), "reset this package to its described sections", "activate for a student" shortcut | browser drive desktop+mobile, plan_access 15/15, perms 46/46 |
| 622b3fa0, ef64c681 | USD = ceil(EGP/40); plans up to next 5 USD: a1 25, a2 30, b1 40, b2 45, **pro 75**, ziel 200, komplett 250, exam 45, club 15, private 90; books/add-ons/builder ceil(EGP/40). Neutral AR/EN/DE transfer texts (confirm bank fees first, send receipt on WhatsApp). Bank data only from `USD_BANK_JSON` secret | global_checkout 6/6 (incl. EG→ar, DE→de, CA→en, Arabic choice persists) |
| 642b17be | Daily reading: **cause found read-only in production: `settings.reading.enabled=false`, 0 articles.** Admin shows a red banner + one-click enable; two tests no longer leave it off | reading 73/73; Pro student sees tab + daily practice with XP |
| 2c701587 | All 10 plan intros + generated feature lists rewritten (levels, days, books, sections, homework/exam/certificate, trainer, sessions, simulator, reading, games) | plan_day_one 88/88, plan_access 15/15, entitlements 32/32 |
| earlier | 2729e697…bb9f9e39: book sync retry, checkout ownership, capacity work (calls/session guest 10→7, free 14→12, paid 36→19), CAPACITY_7000.md, duplicate approval checks | see git log |

## Owner actions after deploy (not done by me)
- Turn daily reading ON: Admin → 📰 القراءة اليومية → "شغّل القراءة اليومية للطلاب".
- Set secret `USD_BANK_JSON` (bank, beneficiary, iban, account, swift) in Cloudflare Pages; never in Git.
- Production builder add-on text mismatch: AR "5 سيشن" vs EN/DE "4" (settings.builder): fix in the admin builder.
- Speaking Club USD becomes 15 by the ratio (was 25): confirm or set EGP accordingly.
- GitHub Actions billing blocks CI (Fast check never started).

## Blockers
- Real photos: image hosts (Wikimedia etc.) are not in this environment's network allowlist; needs an environment change or owner-supplied photos. Drawn images from 7d08896b/8efc7bc6 are disliked → replace per image with real CC photos + credits file.
- Sandbox blocks Google/Turnstile/books host: levellocks, trialui, continue (3), words, homework (1) fail on network, not code.

## Images
Wikimedia Commons now allowed (env "Dabei Deutsch") but the API answers "too many requests" for this shared egress; no photos fetched, current images unchanged. Options in docs/REPORT_AR.md §5.

## Next exact step
1. Real photos for Speaking/Listening scenes (after network access): Wikimedia Commons CC BY/CC0, credits in `docs/IMAGE_CREDITS.md`, WebP 768×512 via tools/scene_art/convert.py.
2. Final Arabic report `docs/REPORT_AR.md` (rewrite; current draft is outdated) with release SHA.
