# Capacity: 7,000 daily active students on Cloudflare Free

> Replaced by [CAPACITY_20000.md](CAPACITY_20000.md) for the new platform.

Status: measured locally (wrangler pages dev, local D1, synthetic accounts) on commit 97db35d1.
No production metrics were read. The Cloudflare dashboard numbers for the account must be checked before any decision.

## Limits used (Cloudflare Free, per account, reset 00:00 UTC)

| Limit | Free | 80 % budget (20 % headroom) |
|---|---|---|
| Worker requests (Pages Functions + every Worker on the account, incl. the books Worker `easygerman-a1`) | 100,000 / day | 80,000 |
| Worker CPU | 10 ms / invocation | — |
| D1 rows read | 5,000,000 / day | 4,000,000 |
| D1 rows written | 100,000 / day | 80,000 |
| KV reads / writes | 100,000 / 1,000 per day | 80,000 / 800 |
| R2 class A / class B | 1M / 10M per month | — |
| Workers AI | 10,000 neurons / day | 8,000 |

Static files (pictures, JS, CSS, audio) do not count: they are outside `_routes.json`.

## Measured per session (tools/capacity/journeys.js, meter `D1_METER=1`)

Journeys: guest = 4 public pages; free = register + app + learn + shop; paid A1 = login + home + all 7 learning sections + home again; admin = login + students + shop + overview.

| Journey | Worker calls before | Worker calls after | D1 rows read after | D1 rows written after |
|---|---|---|---|---|
| Guest | 10 | 7 | 11 | 2 |
| Free (incl. one-time registration) | 14 | 12 | 74 | 18 (15 of them the registration) |
| Paid A1 | 36 | 19 | 109 | 5 |
| Admin | 7 | 7 | 328 | 2 |

Paid rows read before the fix: 8,819 per session (assignments scanned on every gated file).

Single study actions (measured one by one):

| Action | Worker calls | D1 read | D1 written |
|---|---|---|---|
| Progress sync `POST /api/me/learn` | 1 | 1 | 1 |
| Lesson check `POST /api/me/course/check` (not passed) | 1 | 3 | 0 |
| Course state `GET /api/me/course` | 1 | 3 | 0 |

Not measured: the books Worker (separate repo/Worker, same account), AI feedback (mocked locally), games, the interview simulator, uploads.

CPU: local workerd shows 25–70 ms per invocation. This includes local overhead and is not comparable to production; production CPU per invocation must be read in the dashboard (Workers → Metrics → CPU time). The 10 ms limit is unverified.

## Forecast (assumptions stated; 1 session = the journey above)

Typical day: 7,000 students, each one session. Study actions assumed: paid +10 calls (syncs/checks), free +3.

| Paid share | Navigation only | With study actions | vs 80,000 budget |
|---|---|---|---|
| 20 % | 93,800 | 124,600 | over |
| 50 % | 108,500 | 154,000 | over |
| 100 % | 133,000 | 203,000 | over |

Heavy day (exam week, 1.5–2 sessions per student): ×1.5–2 of the above: 190,000–400,000 calls. Over.

Peak concurrency (separate): 10 % of students in one hour, ~20 calls each = 14,000 calls/hour ≈ 4/s, bursts of ×5 ≈ 20/s. Free has no request-rate limit for this; D1 at ~4 rows per call is light. The risks at peak are the 10 ms CPU limit (unverified) and the daily cap being reached early in the day.

D1 rows read: ~100 per student session → ~0.7M/day typical (14 % of 5M), ~1.4M heavy. Fine.
D1 rows written: ~5 per session + 1 per progress sync; at 20 % paid ≈ 66,000/day typical (66 % of 100k), heavy day over 100k. Tight.
KV: no KV traffic in these journeys; book licence grants write KV (1 per enrolment/renewal; 1,000/day limit). Books Worker KV reads per book opening are unmeasured.

## Conclusion

The first bottleneck is Worker requests (100,000/day for the whole account). Cloudflare Free cannot carry 7,000 daily students with 20 % headroom, even after the fixes in 97db35d1 (paid session 36 → 19 calls).

Realistic ceiling on Free at an 80,000 budget, 20 % paid, minus nothing for the books Worker and marketing traffic:
- navigation only: about 6,000 students/day
- with typical study actions: about 4,500 students/day
- heavy day: about 2,200–3,000 students/day

The books Worker and public visitors reduce this further; their share must be read from the dashboard.

## Options (owner decision; none applied)

1. Workers Paid plan (USD 5/month, 10M requests/month included, 30 s CPU; D1 25B reads / 50M writes per month included). Removes the bottleneck for this target. Paid upgrade: needs approval, not done.
2. Pick the market language on the client instead of in the Worker: public HTML pages then stay static. Guest 7 → 3 calls. Trade-off: an international first visit can show Arabic until /api/config answers (needs a design for the first paint).
3. Throttle progress sync to at most one POST per 15–20 s (local storage keeps every change; flush on page hide). Needs the four tests that expect the server copy within ~2 s (learn, learn2, mockexam, course) to flush explicitly first.
4. One `/api/me/home` call for me + continue + assignments + course + words: paid 19 → about 15.
5. Private browser caching of public HTML (now `private, no-store`): fewer calls on back/forward and repeat visits; not measurable with these journeys.

Even with 2–5 together (paid ≈ 12–13, guest 3), 7,000 students/day with study actions stay around 85,000–100,000 calls: still above the 80 % budget on Free.

## How to measure again

```bash
cd 10_platform && printf 'D1_METER=1\n' >> .dev.vars   # local only, with AI_MOCK=1
npx wrangler@4 pages dev --port 8824 --ip 127.0.0.1 > /tmp/wr.log 2>&1 &
WRLOG=/tmp/wr.log node tools/capacity/journeys.js
```

## Update 2026-12-25: one complete study day, books included

Measured with `COUNT=1 MODE=st FROM=1 DAYS=1 node tests/daywalk.js` (phone, empty cache, every step of day 1 really done) and with 1,000 synthetic students and 300 trainers on a local copy.

| Part of the day | Worker calls |
|---|---|
| App: page, day, lessons, answers, saving | about 19 |
| One chapter of our book (page, licence, text, progress) | about 8 |
| Pages of a course book on the same day (estimate, same way) | about 8 |
| **Whole day** | **about 27 to 35** |

- 100,000 free calls a day carry about **2,800 to 3,700 full study days**. 7,000 students a day need about 190,000 to 245,000 calls: **the free plan does not carry them.** The Workers paid plan (USD 5 a month, 10 million calls a month) would: about 5.7 to 7.4 million a month. Not booked; the owner decides.
- D1 rows read with 1,000 students: home 221, home with the day loaded ahead 794, trainer's desk 1,306, admin overview 34,455, admin student list about 87,000 for 1,000 rows (the list now loads 300 at a time).
- 1,000 + 300 people in the same second on one local server: every request answered, every hand-in stored once; the slowest page took 27 s there. Production spreads over many machines; this was not measured on production.
- Rows written: about 5 per session and one per saved step. At 7,000 full days a day this also passes the free 100,000.

## Update 2026-12-27: many learners at the same moment, measured in the cloud (R-03 closed)

Measured on Cloudflare itself, from GitHub's network (k6), on a separate copy of the platform with its own database and 600 made-up people.
Never on the live site. The copy was deleted afterwards. Every «learner» opens the app, loads the day pack and saves a step; every tenth is a trainer opening the desk.
Times in ms, median / 95 % of the calls.

| At the same moment | Home | Day pack | Save | Trainer desk | Failed |
|---|---|---|---|---|---|
| **Before** – 250 in the same second | 5,763 / 6,255 | 1,963 / 2,832 | 1,491 / 2,067 | 3,802 / 4,886 | 73 packs, 141 saves |
| **Now** – 1 | 628 | 285 | 224 | 1,300 | 0 |
| **Now** – 250 in the same second | 2,573 / 3,099 | 1,230 / 1,765 | 996 / 1,189 | 2,997 / 3,942 | 0 |
| **Now** – 500 within 30 s | 256 / 448 | 243 / 361 | 227 / 326 | 1,089 / 1,463 | 0 |
| **Now** – 1,000 within 60 s | 251 / 422 | 240 / 350 | 223 / 295 | 1,166 / 1,473 | 0 |

What was slow: 2 MB of course data was parsed again by every fresh instance, the sign-in read the whole student table, the trainer desk read
every student, and a page that got an error asked again at once and made the crowd bigger. Commit 6cd17e66.

What this does not change: **the free plan stops at 100,000 calls a day.** A full study day takes about 19 calls in the app and up to 35 with the
books, so the free plan carries about 2,800 to 5,200 full study days a day. For 7,000 a day the Workers Paid plan (USD 5 a month) is needed.
It is bought by the owner in the Cloudflare dashboard; no code changes with it.
