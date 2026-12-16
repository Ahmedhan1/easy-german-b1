# Daily Reading: audit against the specification (read-only)

Date: 2026-12-16. Code: `10_platform/public/_worker.js` at the deployed release fb3c68c0 (line numbers are from that file).
Spec: `ROADMAP.md` M1–M4 and `DECISIONS.md` D1–D6. Nothing was changed in this audit. Automatic publishing and daily
scheduling stay **off** (`rdCfg` defaults `enabled:false, auto:false, daily:false`, line 1613) and were not switched on anywhere.

## 1. Item-by-item status

| Item | What the code does today | Evidence | Status |
|---|---|---|---|
| Source attribution | A brief is refused without `src.name`, an `https` `src.url` and `src.lic` (line ~2531). The article keeps `src`; the reader shows source, link and licence on the card and under the article (`public/app/reading.js`, card ~line 35, article ~line 59). | tests/reading.js, tests/reading_pipeline.js | **Done**. Gap G1: `src.lic` is free text: no allowlist of the licences D1 permits (CC BY-SA for Wikipedia, CC BY 2.5 for Wikinews). Any text such as "ok" is accepted. |
| Copyright safety | The model writes from editor facts only. `rdChecks` rejects 12 or more words in a row copied from the brief (line ~1758). D1 limits sources to Wikipedia and Wikinews; tagesschau/DW are excluded. | reading_pipeline.js (copy case) | **Partly**. G2: the check compares with the brief only, not with the source page. An editor who pastes long source text into the brief gets it reworded, which is the intent. Verbatim source text can still go into the brief itself, which only staff see. G3: no limit on how much of one source page a brief may hold. |
| CEFR accuracy | Word count range and average sentence length per level (`RD_RANGE`, line 1730: A1 70–260/≤11 … C1 300–900/≤28). | reading_pipeline.js (length/sentence cases) | **Heuristic only**. G4: no vocabulary-level check, such as the share of words outside the level lexicon. A short-sentence B2 text passes as A1. Proposal: reuse `rdAnalyze`'s lexicon levels. Reject when more than X % of content words are above the target level (A1/A2 X=8, B1 X=12). Every threshold needs a test on real samples first. |
| Vocabulary extraction | `rdAnalyze` (line 1655): tokens are matched against the lexicon (`rdLexicon`). For unknown words, the AI is called only when real keys exist; otherwise the meaning stays empty and src is "" (never invented). | reading.js word cases | **Done** for the lexicon path. G5: AI meanings are not reviewed before publication, but readers can report a wrong meaning (`reports` kind=word, the admin "report" action). |
| Quizzes | At least 3 questions; each needs 3 different options and an answer index. The correct option must share a word of 4 or more letters with the text (line ~1754). | reading_pipeline.js | **Weak**. G6: the support check is lexical. A wrong answer that shares one text word passes, and distractors are not checked: one could also be true. Proposal: a second, independent LLM check that answers each question from the text alone and must match `a`. This runs under the existing free providers and adds no cost. |
| Fact check | `rdWrite` asks for `factcheck`; `rdChecks` requires `factcheck.ok === true` (line 1764). | reading_pipeline.js | **Done** (the model checks itself). G7: it is the same model's own judgement, not an independent check. |
| Duplicate topics | Title Jaccard ≥ 0.6 against the last 30 days. | reading_pipeline.js | Done. |
| Image generation (M4) | **Not implemented**. Articles are inserted with `img ''`, and the reader shows a category illustration. | grep `img` in rdRun | **Missing** (G8). D4 wants FLUX within the free Workers AI neuron budget. Needs: a budget guard, R2 storage, alt text, and a "no people, no logos, no text" prompt policy. Builds on staging first. |
| XP idempotency | `xp_events` PRIMARY KEY (user_id, ev) with `ON CONFLICT DO NOTHING RETURNING` (line 1706). Points are added only when a row was inserted. | reading.js (double submit gives one award) | **Done**. |
| 7-day expiry | `rdActive` (line 1723): published and `published_at > now − cfg.days`. The list and the open article both use it. Republishing starts a new 7 days and keeps history and XP. | reading.js (expiry cases with a moved clock) | **Done**. Expiry is a query condition, so nothing is deleted. |
| Scheduling | One run per UTC day (`reading_runs` day lock, line 1791). The lazy start happens only when `cfg.daily` (line 1982). Publication happens only when `cfg.auto` and there are no issues. | reading_pipeline.js | **Off in production** (both flags false). The admin "run" action (line 2536) writes **drafts** while `auto` is off. |
| Access | `/api/admin/reading` is admin only. The reader requires enrolment (`who: "enrolled"`). | reading_pipeline.js trainer → 403 (mutation-proven) | Done. |

## 2. Gaps to close before any activation (proposed order)

1. G1 licence allowlist: `src.lic` must be one of the D1 licences and `src.url` must be on an allowed host (de.wikipedia.org, de.wikinews.org). Small change with a test that a brief with another licence or host is refused.
2. G6 independent quiz check, plus distractor uniqueness.
3. G4 vocabulary-level check. Thresholds set from 20+ real samples per level, documented.
4. G8 images (M4), staging only, with a neuron budget guard.
5. G2/G3 a size cap on brief facts per source, and a note in the editor UI.

Each one needs a failing test first, then the fix. Nothing above changes pricing, entitlements or flags.

## 3. Staging-only end-to-end pipeline test (prepared, not run)

Goal: prove brief → article → checks → vocabulary → quiz → publish → read → XP → expiry on an **isolated copy**. Production is never written.

- **Where:** a new manual job (workflow_dispatch only, like `staging-qa.yml`), or a local run of `full_check.sh --hold`. Both use a local D1/KV/R2 started by wrangler. Nothing shared with production. No `CLOUDFLARE_API_TOKEN` is needed for the reading part.
- **Flags:** set `enabled/auto/daily` **only in the local copy's** `settings` row. Production settings are untouched.
- **AI:** default `AI_MOCK=1` (deterministic, free). Optional second mode: the existing free Groq key only, and only if the owner approves, because the key is approved for the interviewer benchmark.
- **Steps and assertions:**
  1. Admin adds 3 briefs (A1, B1, C1) with allowed sources. A brief with a missing licence gets 400.
  2. `run` with auto off gives 3 drafts and 0 published. With auto on (copy only) the articles are published, with attribution present in the API and in the page.
  3. Per article: the length and sentence limits hold, the quiz has 3 or more questions, words are extracted with lexicon src, and there is no 12-gram copy.
  4. A second `run` the same day makes nothing (day lock). With the clock moved 1 day it runs again.
  5. A student reads the article and passes the quiz: one XP award. Submitting again gives no second award (xp_events). A second student is unaffected.
  6. With the clock moved 7 days + 1 s, the article leaves the list; a student who never opened it is refused; one who read it keeps it in history (line 1978: `pr` published/archived). XP stays.
  7. Browser: the reader page with no console errors, at mobile width 390 px.
- **Evidence:** a JSON report and screenshots of non-paid screens only (repository still public).
- **Cost:** about 10–15 Actions minutes if run in CI (no books KV download is needed). It runs only on the owner's go.

Most of steps 1–6 already exist as local assertions in `tests/reading.js` and `tests/reading_pipeline.js` (73 + 47 checks, passing locally). The staging job would chain them as one journey and add step 7.
