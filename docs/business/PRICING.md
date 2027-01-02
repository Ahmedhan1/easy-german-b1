# Prices of the packages

State: 2 January 2027. The prices below are in the code. **Nothing has been changed on the live site**; "How to apply" says how.
The table is the owner's: he gave the pay of the trainers and asked for all prices to rise.

## What we found

- At the prices of 2026 every package with a trainer except `private` cost the school more than the customer paid. `komplett` lost about 4,800 EGP a student.
- The reason: a trainer gets 200 EGP for a session with one student **and** 100 EGP a week for a student's homework. Over a year the homework alone is 5,200 EGP.
- With the new prices 35 to 45 % of the price is left in Egypt after the trainer and the fee of the payment. Rent, advertising, tax, language models and the team's own time still have to come out of that.

## Old and new prices

| Package | What it holds | EGP old | EGP new | USD old | USD new | SAR and AED new |
| --- | --- | --- | --- | --- | --- | --- |
| komplett | A1 to C1, 12 months, 48 sessions, trainer, kids' course | 9,999 | **23,999** | 240 | **599** | 2,249 |
| ziel | A1 to B1, 9 months, 36 sessions, trainer | 7,999 | 16,999 | 195 | 429 | 1,599 |
| pro | one level, 3 months, 12 sessions, trainer | 2,999 | 6,499 | 75 | 159 | 599 |
| a1 | one level, 2 months, no trainer | 999 | 1,499 | 45 | 69 | 259 |
| a2 | one level, 3 months, no trainer | 1,199 | 1,799 | 50 | 79 | 299 |
| b1 | the same | 1,599 | 2,299 | 55 | 89 | 329 |
| b2 | the same | 1,799 | 2,599 | 60 | 99 | 369 |
| c1 | the same | 1,999 | 2,999 | 60 | 109 | 409 |
| kids | A1 and A2 for children, 6 months | 1,499 | 2,199 | 55 | 85 | 319 |
| kids_pro | the same with 12 sessions and a trainer | 3,499 | 7,999 | 90 | 189 | 699 |
| exam | 60 days, 4 sessions | 1,699 | 2,999 | 60 | 89 | 329 |
| club | 30 days, 4 sessions | 599 | 1,299 | 30 | 49 | 179 |
| private | 90 days, 10 sessions | 3,500 | 5,999 | 90 | 169 | 629 |

`komplett` by the month: about **2,000 EGP, 50 USD or 187 SAR**. It is paid once; the page says so next to the number. We offer no instalments.

Other currencies, worked out from the dollar price and rounded up (QAR, LYD, TND, MAD to 5; BHD, OMR, JOD to 1; IQD to 1,000; DZD to 100).
Countries without a currency of their own in the shop (Syria, Lebanon, Yemen, Kuwait and the rest of the world) see dollars.

| Package | QAR | BHD | OMR | JOD | IQD | LYD | TND | DZD | MAD |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| a1 | 255 | 26 | 27 | 35 | 64,000 | 320 | 150 | 6,600 | 445 |
| a2 | 290 | 30 | 31 | 40 | 74,000 | 370 | 175 | 7,600 | 520 |
| b1 | 325 | 34 | 35 | 47 | 87,000 | 430 | 205 | 8,900 | 605 |
| b2 | 365 | 38 | 39 | 53 | 97,000 | 480 | 225 | 10,000 | 680 |
| c1 | 400 | 41 | 42 | 59 | 108,000 | 540 | 255 | 11,100 | 760 |
| pro | 580 | 60 | 62 | 99 | 183,000 | 910 | 430 | 18,900 | 1,285 |
| ziel | 1,565 | 162 | 165 | 264 | 487,000 | 2,425 | 1,140 | 50,100 | 3,415 |
| komplett | 2,185 | 226 | 231 | 370 | 682,000 | 3,400 | 1,595 | 70,300 | 4,790 |
| kids | 310 | 32 | 33 | 45 | 83,000 | 410 | 195 | 8,500 | 580 |
| kids_pro | 690 | 72 | 73 | 120 | 221,000 | 1,100 | 515 | 22,800 | 1,550 |
| exam | 325 | 34 | 35 | 52 | 95,000 | 475 | 225 | 9,800 | 665 |
| club | 180 | 19 | 19 | 26 | 48,000 | 240 | 115 | 5,000 | 340 |
| private | 620 | 64 | 65 | 100 | 184,000 | 915 | 430 | 18,900 | 1,290 |

**Jordan, Iraq, Libya, Tunisia, Algeria and Morocco pay the middle** between the price in Egypt (at the rate of the shop settings) and the dollar price (decision
of the owner, 2 January 2027; `MIDDLE_PRICE` in `platform/src/shop/money.ts`). The parts of the builder follow the same rule. Every other country
without a fixed price pays the dollar price.

### Renewals

Who renews pays today's price **less 10 %** (decision of the owner, 2 January 2027). Code: `platform/src/shared/renewal.ts`.

- It counts for the same package again, and for a move between the single levels without a trainer (`a1` to `c1`).
- It counts while the last subscription runs and up to 30 days after its end. A parent gets it when the child's package is renewed.
- It does not count for a change to another package, so nobody buys a small package to get a large one cheaper.
- The server takes it off by itself, the order names it, and the student sees both prices on the subscribe page.
- The team changes the percentage in the admin area (shop, payment), 15 % at most: above that a package with a trainer falls below his costs plus 30 %.

| Package | New | Renewal, EGP | Renewal, USD |
| --- | --- | --- | --- |
| a1 | 1,499 | 1,350 | 63 |
| a2 | 1,799 | 1,620 | 72 |
| b1 | 2,299 | 2,070 | 81 |
| b2 | 2,599 | 2,340 | 90 |
| c1 | 2,999 | 2,700 | 99 |
| pro | 6,499 | 5,850 | 144 |
| ziel | 16,999 | 15,300 | 387 |
| komplett | 23,999 | 21,600 | 540 |
| kids | 2,199 | 1,980 | 77 |
| kids_pro | 7,999 | 7,200 | 171 |
| exam | 2,999 | 2,700 | 81 |
| club | 1,299 | 1,170 | 45 |
| private | 5,999 | 5,400 | 153 |

### Build your own package

| Part | EGP old | EGP new | USD | SAR |
| --- | --- | --- | --- | --- |
| A1 / A2 / B1 / B2 | 1,250 / 1,400 / 2,200 / 2,700 | 1,499 / 1,799 / 2,299 / 2,599 | 69 / 79 / 89 / 99 | 259 / 299 / 329 / 369 |
| Trainer, for each level | 1,200 | 1,999 | 49 | 189 |
| 12 speaking sessions over 3 months, for each level | 900 | 3,999 | 99 | 379 |
| Exam preparation | 1,200 | 1,799 | 39 | 149 |
| CV and job interviews | 900 | 1,299 | 29 | 109 |
| Travel and paperwork | 700 | 999 | 25 | 99 |

Discount for two, three and four levels: 5, 10 and 15 %. The Arabic text of the speaking sessions used to say 5 sessions and the English one 4 a month; both now say 12 over 3 months.

## The rules, and the test behind them

`platform/tests/unit/prices.test.ts` checks them in every currency:

1. No package, no combination of the builder and no discount (20 % for four levels is tried as well) is cheaper than the trainer's cost plus 30 %.
2. A bundle is always cheaper than its parts. `komplett` is 17 % below the same levels one by one in Egypt (28,995 EGP) and 20 % in dollars (745); `ziel` 13 % and 10 %.
3. `komplett` has the lowest price for each level of all packages with a trainer (4,800 EGP; `ziel` 5,666; `pro` 6,499).

Each package has a fixed price in EGP, USD and SAR (the Emirates use the SAR number). The team edits all three in the admin area; an empty field is worked out from the pounds.

## What a package costs us in Egypt

Sessions are counted as one trainer with one student. Fee: InstaPay, 0.1 % and at most 20 EGP a transfer (seen in a search result only, table below).

| Package | Sessions × 200 | Weeks × 100 | Trainer in all | Left at the old price | New price | Trainer's share | Left | Left at 250 a session | At 300 | Nothing left at |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pro | 12: 2,400 | 13: 1,300 | 3,700 | −704 | 6,499 | 57 % | 2,793 | 2,193 | 1,593 | 433 |
| ziel | 36: 7,200 | 39: 3,900 | 11,100 | −3,109 | 16,999 | 65 % | 5,882 | 4,082 | 2,282 | 363 |
| komplett | 48: 9,600 | 52: 5,200 | 14,800 | −4,811 | 23,999 | 62 % | 9,179 | 6,779 | 4,379 | 391 |
| kids_pro | 12: 2,400 | 26: 2,600 | 5,000 | −1,504 | 7,999 | 63 % | 2,991 | 2,391 | 1,791 | 449 |
| private | 10: 2,000 | 13: 1,300 | 3,300 | 197 | 5,999 | 55 % | 2,693 | 2,193 | 1,693 | 469 |
| exam | 4: 800 | 9: 900 | 1,700 | −3 | 2,999 | 57 % | 1,296 | 1,096 | 896 | 524 |
| club | 4: 800 | 0 | 800 | −202 | 1,299 | 62 % | 498 | 298 | 98 | 324 |

From abroad more is left, before the fees of the transfer, which we do not know: `komplett` about 17,700 EGP, `ziel` 12,200, `pro` 4,900 at 54.3 EGP for a dollar.
That is the rate in the code. We found no rate of today: the latest dated one was 55.37 / 55.51 in early November 2026
([Banky](https://www.bankygate.com/en/Banky/Currencies), search result only). A weaker pound leaves us more from abroad.

Other pay: `cd platform && bun scripts/price-model.ts` prints these tables. The pay per session and per week stands at the top of the file.

**How many students can one trainer carry?** Calculated, with assumed times: about 73 minutes a week for a student in `komplett` (one session of 45 minutes, the rest marking and messages).
That is about 24 students at 30 hours a week and 16 at 20 hours. Measure the real times for a month before hiring by this number.

**Group sessions** would change the sum: two students in one session halve its cost if the trainer is paid by the session. The pay named by the owner is for each student, so nothing was counted on that.

## The market

**Every figure here was seen only in the extract of a search result on 1 January 2027, not on the page itself.** goethe.de answered 403, and the other sites are not allowed in the network of the working session.
Open the addresses before quoting a number in public. Prices per hour are calculated.

| Offer | What it holds | Group | Price | For a live hour | Address |
| --- | --- | --- | --- | --- | --- |
| Goethe-Institut Cairo and Alexandria | regular course, 10 weeks | group | 10,800 EGP | hours not seen | [pricesworld.net](https://pricesworld.net/%D8%A3%D8%B3%D8%B9%D8%A7%D8%B1-%D9%83%D9%88%D8%B1%D8%B3%D8%A7%D8%AA-%D8%A7%D9%84%D9%84%D8%BA%D8%A9-%D8%A7%D9%84%D8%A3%D9%84%D9%85%D8%A7%D9%86%D9%8A%D8%A9-%D9%81%D9%8A-%D9%85%D8%B5%D8%B1), updated 18 December 2026 |
| The same | intensive, a whole level | group | 15,300 EGP | hours not seen | the same |
| Goethe exams in Egypt | B1 / B2 | | 8,500 / 9,500 EGP | | the same |
| Private centres in Egypt | one level | group | about 2,350 to 4,500 EGP | hours not seen | the same |
| Live course online, Egypt | one level: A1 / A2 to B2 | group | 8,550 / 9,450 EGP | hours not seen | the same |
| Goethe online | 40 units of 45 minutes | up to 16 | 459 EUR | 15.30 EUR | [goethe.de](https://www.goethe.de/ins/de/de/m/kur/typ/dog.html) |
| DeutschAkademie online | 4 weeks, 48 hours | up to 14 | 299 to 309 EUR | 6.20 to 6.40 EUR | [deutschakademie.de](https://www.deutschakademie.de/en/online-courses/a1-online-german-course/) |
| Lingoda, group | 12 hours a month | 3 to 5 | 125 EUR | 10.40 EUR | onlinecourseing.com, June 2026; own page [lingoda.com](https://www.lingoda.com/en/prices/) not opened |
| Lingoda, one to one | 12 hours a month | 1 | 287 EUR | 23.90 EUR | the same |
| italki | median, community tutor / professional | 1 | 21 / 30 USD an hour | 21 / 30 USD | germanyhandbook.com, October 2026 |
| Preply, teachers in Cairo | three examples, 50 minutes | 1 | 5, 12 and 42 USD | 6 to 50 USD | [preply.com](https://preply.com/en/online/german-tutors) |
| Khamsat | A1 in 25 lessons | not seen | 100 USD | length not seen | [khamsat.com](https://khamsat.com/training/learn-other-languages/2111686-%D8%AF%D9%88%D8%B1%D8%A7%D8%AA-%D9%88-%D8%AF%D8%B1%D9%88%D8%B3-%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85-%D8%A7%D9%84%D9%84%D8%BA%D8%A9-%D8%A7%D9%84%D8%A7%D9%84%D9%85%D8%A7%D9%86%D9%8A%D8%A9) |
| DW, Nicos Weg | course without a teacher | | free | | learngerman.dw.com |
| InstaPay | transfer in Egypt | | 0.1 %, 0.50 to 20 EGP | | search result only |

Babbel Live has been closed for single customers since 1 July 2025 ([NerdWallet](https://www.nerdwallet.com/finance/learn/how-much-does-babbel-cost)). We found no usable price for VHS courses, ÖSD centres in Egypt or agencies for nursing and Ausbildung.

**Where we stand.** With sessions of 45 minutes one hour with the trainer costs, if the whole platform is given away with it: `komplett` 667 EGP or 16.60 USD, `ziel` 630 EGP or 15.90 USD,
`pro` 722 EGP or 17.70 USD, `private` 800 EGP or 22.50 USD. In dollars that is below the italki median and Lingoda's single lessons. In Egypt:

- A level with a trainer (6,499 EGP) is above a private centre and below the live online course (8,550 to 9,450 EGP) and Goethe (10,800 EGP). Those teach groups; we teach one student.
- A level without a trainer (1,499 to 2,999 EGP) is near the cheapest centre, which has a teacher. Our argument is the platform, not the price.
- 23,999 EGP at once is a lot of money in Egypt. Expect fewer sales of `komplett` and watch `ziel` and `pro`. Paying in parts would help most, but needs a decision and new work.

## Honest texts

Removed or corrected, because we could not show that they are true: "first 100 students", the countdown of the launch offer, trainers "24/7", partners with open jobs, and crossed-out "old prices".
No price on the page is crossed out now. The saving of a bundle compares with our own present prices for the same levels one by one, and says so.

## What present customers keep

A subscription that was bought keeps its time, sessions and contents; prices are read only when something new is ordered, and an open order keeps its amount.

## How to apply

Production has no packages of its own, so the new packages come with the release. The prices of the builder and some texts are rows of the settings.

1. Best moment: with the release, after the announced offer has ended (9 January 2027, 22:00 UTC). Ending it earlier would break the promise on the page.
2. `cd platform && bun scripts/price-change.ts <folder> 20270110` writes `apply.sql` and `rollback.sql`. It runs nothing.
3. Right after the step `open` (`platform/docs/ROLLOUT.md`, step 6): `wrangler d1 execute dabei --remote --file <folder>/apply.sql`. Until then the builder is cheaper than the bundles.
4. Back: the same command with `rollback.sql`. `apply.sql` first keeps every row it touches.

## For the owner to decide

1. Are the sessions always with one student? We count them so, but only `private` promises it on the page; `club` is a group.
2. Payment in parts for `komplett` and `ziel`?
