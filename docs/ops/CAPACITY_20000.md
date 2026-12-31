# Capacity: 10,000 to 20,000 students

Status: 31 December 2026, for the new platform (`platform/`). Measured on a local copy with a meter on every query; the numbers of
production were read from Cloudflare's statistics, nothing was changed there. "Calculated" marks what was not measured.
It replaces the estimate of [CAPACITY_7000.md](CAPACITY_7000.md), which was made for the old site.

## The short answer

| Question | Answer |
|---|---|
| 20,000 **registered** students | Yes. Every page was opened with 20,000 accounts, 600,000 hand-ins and 1.2 million tries. |
| 20,000 students who study **on the same day** | Not on the Free plan. It carries about 4,900 visits a day (calculated). Workers Paid, 5 dollars a month, carries them. |
| "Only 500 at the same time" | That is 500 who **arrive within the same 30 seconds**, not 500 who are online. 20,000 who all come within one hour are 167 in 30 seconds. |

## What ends a day on the Free plan

The limits belong to the account: the live site, the books, the staging copy and the new platform share them. They start again at 00:00 UTC.

| Limit of a day | One visit uses | Enough for |
|---|---|---|
| 100,000 written rows of D1 | 20.5 | 4,900 visits (calculated) |
| 100,000 requests of Workers | 14 (25 before the recordings moved) | 7,100 visits (calculated) |
| 5,000,000 read rows of D1 | about 1,000 | 5,000 visits (calculated) |

A visit is the mix of `platform/scripts/load.ts`: opening the app, and for a part of the students a listening lesson, words, homework, a game, the
daily text, the interview or the level exam. Production had 1,000 to 4,000 requests a day in December.
**The load tests on staging had 41,000 to 70,000** on 28 to 31 December, and up to 88,000 written rows: they, not the students, came near the limit.
`load.ts staging` now refuses to start without `OWNER_AGREED=1` and stops after 3,000 requests.

## What was changed

1. **Recordings cost nothing any more.** The page takes them from the Pages project of the old site, where they are static files: free, without a
   limit. When that address does not answer, the Worker serves them as before (`platform/scripts/voice-host.ts`).
2. **The pages of the team read a part instead of everybody.** With 20,000 accounts one look at the follow-up read 7.6 million rows: more than a whole
   day of the Free plan, and it took 9 seconds. (The message of commit 11aafbcea names larger numbers: its test data were in the wrong order.)

   | Page | Rows read before | after |
   |---|---|---|
   | Follow-up | 7,560,000 (9.3 s) | 184,000 (0.3 s) |
   | Homework queue | 2,650,000 (2.2 s) | 367,000 (0.3 s) |
   | Today's work (`desk`), whole list | 667 requests, 55 million (calculated) | 10 requests, then a button |
   | Quality, asked by the overview and the daily watch | 1,507,000 | 247,000; the watch only what a technician can mend |
   | List of the students | 1,440,000 | 81,000 |
   | Overview, without the quality list | 400,000 | 400,000 (unchanged) |
   | Official exams | 660,000 | 80,000 |
   | Messages | 220,000 | 15,000 |
   | Live sessions | 114,000 (5.9 MB) | 6,000 (0.2 MB) |
   | Leaderboard, for every student | 20,000 | under 100 (calculated) |

3. The search for lost rows reads every hand-in, now once a day. The month's ranking is added up once an hour instead of every ten minutes when more
   than 500 students have points. The counter of requests writes for every fiftieth request, not every tenth.

Measure again: `D1_METER=1 PORT=8796 bun run start:local > meter.log`, then `PORT=8796 bun scripts/many-accounts.ts 20000 meter.log`. Only with a copy
of the local database that may be thrown away.

## Workers Paid

5 dollars a month include 10 million requests, 25 billion read and 50 million written rows. 20,000 visits every day are about 8.4 million requests and
12.3 million written rows a month (calculated), so they stay inside. Two things beside it: an own Cloudflare account for staging, so that tests never use
the students' allowance, and a new load test with the paid plan before a large campaign.

Without Cloudflare's Workers the platform needs a server that somebody looks after (`12_ops/selfhost`), for about the same money and with one place that
can fail. That is why the way stays: as much as possible as free static files, and only what is personal through the Worker.
