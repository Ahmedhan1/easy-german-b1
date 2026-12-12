# Germany resources report (cycle 3, 2026-12-12)

The Germany section answers "how do I get to Germany, and what do I need there?". It includes visa types, study, training, recognition, the first weeks, and everyday German. This report covers what exists, how it is protected, what was checked, and what is still open.
**No visa rule, amount, deadline, scholarship or job offer was added or changed in this cycle.**

## 1. What exists

| Resource | Where | Who can open it | Content |
|---|---|---|---|
| Germany guide ("Your way to Germany") | `/app/` → Germany, data `public/app/germany.json` | everyone (static file, public on purpose: orientation, no lessons) | 22 steps in 3 phases (before / arrival / life), 17 "watch" videos (official or well-known channels), checklists, word lists, dialogues; `reviewed: 2026-12-04` |
| German for your job (Beruf) | `/app/` → Beruf, data `public/learn/lv/paid/beruf.json` | subscribers only: the worker gate returns 403 for others. Test: `tests/entitlements.js` ("paid A1/A2 … lv/paid/beruf.json") | 9 fields: Bewerbung, Pflege, MFA, IT, Hotel, Koch, Handel, Logistik, Kfz |
| Public guide pages | `/guide/…` (6 pages) and landing pages | everyone (SEO) | general orientation; they link to the official sites |
| Visa help in person | plan "ziel" (COMMERCIAL_PROMISES_MATRIX P16) | trainer / support | human service, not automated content |

How the guide presents itself (already in place, checked in `app.js`):
- It shows the review date.
- It is labelled "our tips, not official requirements".
- Every step with rules links to the official source: make-it-in-germany.com, the German embassy in Cairo (kairo.diplo.de), digital.diplo.de, DAAD, uni-assist, BAMF, Bundesagentur für Arbeit, anerkennung-in-deutschland.de, gesetze-im-internet.de.

## 2. Protection (brief §7: "premium resources must be protected on the backend")

- The only premium Germany-related resource is **Beruf**. It is gated by the worker (`/learn/lv/paid/*`), not just hidden in the UI. Covered by `tests/entitlements.js`.
- `germany.json` is public by design and holds no paid material. It is not sold as a plan feature; visa help is a human service (P16).
- Public sync: `germany.json` is not a subscriber file, so the public mirror may carry it. `beruf.json` is excluded (`publicsync.mjs`).

## 3. Link check (2026-12-12, real requests from the test container)

Evidence: `evidence/germany_links_2026-12-12.txt` (status, URL and page title for all 67 distinct links).

| Result | Links | Meaning |
|---|---|---|
| 200 with the real page title | 48 | **verified reachable** (DAAD, uni-assist, BAMF, Arbeitsagentur, anerkennung, kairo.diplo.de, digital.diplo.de, DW, …) |
| 200 but the page is a "Radware Page" | 17 (all make-it-in-germany.com) | **not verified**. The site sends bot protection to automated clients. It answers 200 even for a page that does not exist (tested with a nonsense URL), so the status says nothing. |
| no answer (timeout) | 2 (gesetze-im-internet.de: BGB § 551, StAG) | **not verified**. The whole host is unreachable from this container. |

Lesson: an automated "200 OK" link check is not enough for sites behind bot protection. The check has to look at the page title, as the evidence file does.

## 4. Figures in the text that change every year (need a human check)

These figures are in `germany.json`. Each is cited to an official page, but they could **not be confirmed from here**, because that page is the blocked make-it-in-germany.com.

| Figure in the guide | Step | Source given |
|---|---|---|
| Blocked account for a study visa: €992 a month (€11,904 a year) in 2026 | study / Sperrkonto | make-it-in-germany.com …/visum/sperrkonto |
| Opportunity Card: proof of €1,091 a month in 2026 | Chancenkarte checklist | make-it-in-germany.com …/chancenkarte |
| Settlement permit: 3 years for skilled workers; Blue Card 27 months (21 with B1) | Niederlassungserlaubnis | make-it-in-germany.com …/niederlassungserlaubnis |
| Applicant visa up to 9 months (§ 17 AufenthG) | study | make-it-in-germany / gesetze-im-internet |
| Deutschlandticket €63 (2026), €66.80 from January | first weeks | (official announcement) |
| Rundfunkbeitrag about €18, naturalisation fee about €255 | life | rundfunkbeitrag.de, BAMF |

These are two different amounts for two visa types, not a contradiction: €992 is for the study visa, €1,091 for the Opportunity Card.

**Proposed for the owner (not done):** before the next `reviewed` date, someone should open the 17 make-it-in-germany pages and the two gesetze-im-internet pages in a normal browser and confirm the six figures above. Then update `reviewed` in `germany.json`. Suggested routine: every quarter and every January, when the amounts change.

## 5. Gaps and plan (nothing invented)

| Gap | Proposal | Status |
|---|---|---|
| No automatic reminder when `reviewed` is older than 6 months | a check in `audio_refs`-style unit tests that fails when `reviewed` is more than 183 days old | proposed, small (½ h) |
| Steps "safe", "week1", "daily" have no official link | they are practical tips (scams, first week, daily routine). Add a link only where an official page exists (e.g. Verbraucherzentrale for rental scams) | proposed; needs editor check |
| Scholarships, university requirements, job offers | none are listed on purpose; the guide points to the DAAD database, uni-assist and the Arbeitsagentur job search instead | keep as is (brief §7) |

## 6. Test status

| Item | Label |
|---|---|
| Beruf gated for non-subscribers | Locally tested (`entitlements.js`) |
| Germany view renders | Locally tested (`audit97b.js` opens `/app/?lang=en#germany`; `langmix.js` checks the public guide pages) |
| Official links reachable | 48 verified, 19 Not verified (see §3) |
| Figures in §4 current | Not verified (owner check) |
