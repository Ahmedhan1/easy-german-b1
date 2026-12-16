# Phase 0: audit of the existing platform for the «community, daily reading, rewards» package

Date: 2026-12-16 (UTC). Branch: `claude/peaceful-hopper-z1wh4p`. Source: the owner's package
`dabei_deutsch_social_reading_agent_package.zip` (MASTER_AGENT_PROMPT.md, PRODUCT_VISION_AR.md, IMPLEMENTATION_AND_HANDOFF.md,
agent_skills/, reference screenshots). The package was read in full. The screenshots are used for layout ideas only. They show
another app's draw and reward screens, and its brand, art and texts are not copied.

The sections below separate (1) facts verified in this repository, (2) research (`DECISIONS.md`), (3) recommendations
(`ROADMAP.md`) and (4) owner approvals (`RISKS_AND_APPROVALS.md`).

## 1. Stack (verified)

| Area | What exists |
|---|---|
| Hosting | Cloudflare Pages project `dabeideutsch` in advanced mode: one `public/_worker.js` (about 3,400 lines, `@ts-check`). The books site is a separate Worker (`05_digital/scale`). |
| Database | D1 `dabei`: `schema.sql` plus `migrations/0001…0013`. The Worker also creates tables on first use (`CREATE TABLE IF NOT EXISTS`). |
| Storage | R2 `dabei-uploads` (binding `UPLOADS`: homework audio, files, arcade media) and KV `LIC`. |
| Front end | No framework or build step. `public/app/app.js`, `learn.js` and others, with `assets/ds.css` (design tokens) and versioned asset URLs (`tools/stamp_assets.py`). Arabic RTL first, plus English and German. Mobile bottom bar with at most 5 destinations and a menu sheet (`tests/_nav.js`). |
| Auth and roles | Cookie sessions for students, trainers, admins and preview accounts. Packages and enrolments decide what a student sees (`entitlements.js`, `plan_access.js`). |
| AI | Text: provider router Groq → OpenRouter → Gemini, with keys from env or the admin key list (`aiKeys`). Workers AI (`env.AI` binding) has a neuron budget under the free 10,000 neurons a day (`cf_neurons`, default 8,000). Local tests use `AI_MOCK=1`. **No image generation yet.** |
| Scheduling | **None.** Pages Functions have no cron. GitHub Actions run CI, deploy and the book voices. |
| Reading today | `public/learn/reading.json`: 60 fixed texts (A1–B2), with questions (mc, rf, order), a vocabulary list per text and a shared lexicon of 2,760 entries `[lemma, article+plural, ar, en]`. Words are tappable through the lexicon only. There are no daily articles, sources, lifecycle or images (except one SVG per text). |
| Vocabulary | Flash-card deck inside the books app (`book_progress` band 0, Leitner boxes), counted by `/api/me/words`. Only for book licence holders. |
| Points | `points (user_id, created, pts, reason)` with no unique event key. `/api/me/leaderboard` gives the monthly top 10 with privacy-shortened names. Arcade has its own best and daily tables. |
| Profiles | Name, phone, email, password and language (`/api/me/profile`). **No avatar, username, bio, privacy settings or follows.** |
| Community | **None.** Only student ↔ team messages (`messages`) and placement and homework uploads. |
| Moderation | Admin panel with roles and permissions (`perms.js`), plus an audit log (`audit`). |
| Tests | 120+ suites (`12_ops/check/full_check.sh`, 4 CI shards). There are also fast checks (syntax, stamps, typecheck, the query-plan gate against full scans of growing tables, and a public-mirror guard). |

## 2. Baseline (before this package)

Local copy, 2026-12-16, after the mastery-course change: the suites run so far pass, except `trialui.js`, which needs the books
server and is skipped with `--no-books`. The last CI run (49723085589) failed in shard 2 on `cls.js` (desktop `/test/` layout
shift 0.134) and `kurier_play.js` (district 3). Both pass locally and are being re-run in CI. Exact numbers are in
`docs/audit/MASTERY_LMS_REPORT.md` §6.

## 3. Gaps against the package (what is really missing)

1. An article model with sources, a lifecycle, images and a per-article word analysis.
2. A content pipeline: sources, generation, checks, drafts, publishing and expiry.
3. Image generation and storage.
4. A vocabulary library independent of the books licence.
5. A server-side XP ledger with unique events and streaks.
6. Community: profiles, posts, comments, likes, follows, reports and moderation.
7. Rewards catalogue and (flagged off) draws.
8. A scheduler.

## 4. Constraints that shape the design (from the owner's standing rules)

- No paid services or new recurring cost without approval. Free tiers only, with hard caps.
- No production migrations, deploys, DNS or secret changes without approval. Work happens on the local copy and the branch.
- The repository is still public. Generated articles are original and openly licensed, so they may be committed. Paid course
  content and student data stay out.
- No change to prices, packages or entitlements without approval. This matters for rewards such as subscription extensions or
  discounts.
- The new modules are additive, behind feature flags (`settings`), and existing courses, exams, subscriptions and progress
  stay untouched.
