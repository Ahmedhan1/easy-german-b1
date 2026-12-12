# Master platform audit — dabei Deutsch

# Master platform audit — dabei Deutsch

## Update 2026-12-12: end-to-end audit

- **Live:** commit `2adaf13b81` (2026-12-06) on both Pages projects; books Worker version `cb621eba`. The audit's release `aa7b6f6d` passed the gates, but the deploy was refused at the asset upload (DEP-06). Production is unchanged.
- **Most important findings:**
  - Students sharing a browser saw each other's book work (SYNC-01).
  - Books 11–16 crashed on the Start tab (BOOK-03).
  - My own accessibility fix froze the admin page on long lists (PERF-04). It was caught by the regression and never deployed.
  - All three are fixed and retested locally.
- **Healthy areas:**
  - API authorisation: no wrong grant in 579 calls.
  - Exam keys: 523 questions, 0 issues.
  - Videos: none gone.
  - Production data integrity: 31/31 checks.
- **Waiting on the owner:**
  - a deploy path: a computer with `wrangler login`, or CI billing;
  - wording of COM-01..03 and VID-01;
  - CNT-02/03 and SEC-08;
  - the merge of the branch (CI-05);
  - the book voices job (BOOK-01/02, needs CI).


Date: 2026-12-11 · Branch: `claude/peaceful-hopper-z1wh4p` (repositories `easy-german-b1` and the deploy mirror `dabei-deutsch`) · One agent, no sub-agents.

## The platform

dabei Deutsch teaches German (A1–B2) to Arabic speakers. It has these parts:

- **Site and student app** (dabeideutsch.com):
  - learn area, homework with AI and trainer correction, the level exam (Goethe-style), speaking sessions, messages, certificates, a leaderboard and the arcade;
  - a placement test, a PDF shop and the admin/trainer panel.
- **Books** (books.dabeideutsch.com): 23 interactive books, plus course books (Kursbuch) with the publisher's audio.
- **Payments:** manual (InstaPay or WhatsApp, a receipt, then admin approval). There is no Stripe or card processing.

Inventory, routes and roles are in [docs/qa/SYSTEM_INVENTORY.md](../qa/SYSTEM_INVENTORY.md). The Cloudflare set-up is in [CLOUDFLARE_DEPLOYMENT_AUDIT.md](CLOUDFLARE_DEPLOYMENT_AUDIT.md).

## Reports

| Report | Topic |
|---|---|
| [MASTER_QA_REPORT.md](MASTER_QA_REPORT.md) | what was tested, how, and the results |
| [DEFECT_REGISTER.csv](DEFECT_REGISTER.csv) | every defect: ID, severity, reproduction, root cause, fix, tests, result, limitations, status, commit |
| [TEST_COVERAGE_MATRIX.csv](TEST_COVERAGE_MATRIX.csv) | features × tests |
| [TEST_EXECUTION_REPORT.md](TEST_EXECUTION_REPORT.md) | full-check runs: baseline and after the fixes |
| [BOOK_AUDIO_AUDIT.md](BOOK_AUDIO_AUDIT.md) | book voices, course-book audio, Whisper check |
| [EXAM_AUDIT.md](EXAM_AUDIT.md) | level exam |
| [AUTH_AND_ONBOARDING_AUDIT.md](AUTH_AND_ONBOARDING_AUDIT.md) | sign-in, registration, profile |
| [UI_UX_AUDIT.md](UI_UX_AUDIT.md) | screens, phone, RTL |
| [SECURITY_AUDIT.md](SECURITY_AUDIT.md) | security |
| [PERFORMANCE_AUDIT.md](PERFORMANCE_AUDIT.md) | Lighthouse, layout shift |
| [CLOUDFLARE_DEPLOYMENT_AUDIT.md](CLOUDFLARE_DEPLOYMENT_AUDIT.md) | deploy time, CI minutes, caching |
| [CODE_QUALITY_AND_TYPESCRIPT_REPORT.md](CODE_QUALITY_AND_TYPESCRIPT_REPORT.md) | code and the TypeScript path |
| [SUBSCRIPTION_ENTITLEMENT_AUDIT.md](SUBSCRIPTION_ENTITLEMENT_AUDIT.md) | packages vs. access |
| [CONTENT_GAP_REPORT.md](CONTENT_GAP_REPORT.md) | promised vs. existing content |
| [PRODUCTION_READINESS_REPORT.md](PRODUCTION_READINESS_REPORT.md) | deploy conditions, checks, rollback |
| [CHANGELOG.md](CHANGELOG.md) | changes of each round |
| [PRODUCT_COMPLETENESS_REPORT.md](PRODUCT_COMPLETENESS_REPORT.md) | every package benefit: exists, partial, human or owner; wordings W1–W10 |
| [COMMERCIAL_PROMISES_MATRIX.csv](COMMERCIAL_PROMISES_MATRIX.csv) | 32 promises × where shown × what delivers them × test |
| [DEPLOYMENT_OPTIMIZATION_REPORT.md](DEPLOYMENT_OPTIMIZATION_REPORT.md) | tiered pipeline, shards, deploy time before/after |
| [UI_UX_IMPROVEMENT_REPORT.md](UI_UX_IMPROVEMENT_REPORT.md) | layout shifts, accessibility fixes, new screens |
| [DESIGN_SYSTEM_REPORT.md](DESIGN_SYSTEM_REPORT.md) | tokens, components, states |
| [UI_LIBRARY_EVALUATION.md](UI_LIBRARY_EVALUATION.md) | why no UI library was added |

## The most important findings

1. **Account takeover through Google sign-in (SEC-01, critical).** Fixed and tested.
2. **The exam time limit existed only in the browser (EX-05), and a double hand-in was possible (EX-08).** Fixed with a server-side attempt and tested.
3. **Expired subscriptions kept API access (ENT-01).** Fixed and tested.
4. **Deploys are slow, and CI is now blocked.**
   - A deploy waits for an 85-minute test run and a 172-minute voice recorder.
   - In December the private repository used 2,056 Actions minutes, 83 % of them for the full check, and GitHub stopped starting jobs (ENV-01).
   - Shard support was added; the full proposal waits for owner approval.
5. **Updates reached students up to 4 hours late (DEP-01).** Cloudflare's browser cache overrides `max-age=0` for scripts. Fixed with content-versioned URLs.
6. **The book voices were never deployed (BOOK-01).** The only run that recorded them also had failing tests, so the deploy was skipped. The books use the browser voice for most sentences.
7. **Production runs an unmerged branch (CI-05).** `main` is 83 commits behind.
8. **Registration asked for 9 fields (ONB-01).** Now 4; certificate details are collected later.
9. **Package texts promise more than exists in places (SUB-01, "4 full timed mock exams").** This is the owner's decision.

## Development cycle 2 (2026-12-12)

The cycle built and tested product work. The audit is in the reports above.

1. **The public mirror leaked the level-exam answer key and subscriber lessons on every sync (SEC-05, SEC-06).**
   - The sync script no longer copies them, and a test guards it.
   - Files already pushed stay in the public repository's history; the owner is making it private.
   - The exam questions should be rotated.
2. **«4 full timed mock exams» is now true in the product (SUB-01):** 4 numbered Goethe-format exams per level, built from existing items.
3. **A paying student sees exactly what the plan includes (SUB-04).** The card is computed from real entitlements.
4. **Layout shifts:** shop CLS 0.568 → 0.002 (locally); a CLS test guards it.
5. **Accessibility test (axe, WCAG 2.1 AA)** on the student journey; 6 issue types fixed.
6. **Type checking** of the worker (0 errors; strict ratchet).
7. **Pipeline:**
   - fast check (~11 s);
   - the full regression in 4 balanced shards (estimated 85 → ~25 min);
   - deploy only of a validated commit of the private repository;
   - book voices decoupled.
   Not run in CI: Actions billing.
8. **Marketing promises that are not true for every buyer (COM-01..03):**
   - «24/7 trainers»;
   - «12 speaking sessions per course» for level packages that include none;
   - an unverified «217 video lessons».
   These texts live in the production database; wordings W8–W10 wait for the owner.

## Rules kept

- **Infrastructure and services:** no new server, hosting or paid service, and no payment change.
- **Production data and settings:**
  - no production data was touched (read-only GET/HEAD and KV reads only);
  - no DNS, zone or secret change;
  - no deploy.
- **Content:** no educational content, exam answer or recording was changed.
- **Tests:** no test was weakened or skipped. Three tests stopped filling form fields that no longer exist, and one of them gained a check that the field stays gone.
- **Secrets:** the Cloudflare token was used only through the session proxy and appears nowhere.


## Development cycle 3 (2026-12-12)

- **Book shadowing is a complete workflow** (BS-01): record in the book → «Send to my trainer» → private upload tied
  to the student → review queue → playback → grade and feedback → message + homework page. With a length limit and a
  clear message for every error (BS-02). Report: SHADOWING_RECORDER_REPORT.md.
- **Security:** a Content-Security-Policy on the books (SEC-04, SEC-07); patched self-host dependencies (SEC-03); CORS
  with credentials limited to the books host and two routes.
- **Operations:** the self-host fallback starts its books Worker again (OPS-01). Test setup is ~1½ min faster per run
  with the download cache (measured). The harness no longer tests a stale reader (TST-05).
- **Code quality:** 673 → 644 strict errors, with a plan for the D1 row types.
- **Commercial:** FEATURE_PLAN_MATRIX.csv (new). Promise P12 «shadowing reviewed by your trainer» is now real in code.
  W8–W10 wait for the owner. **No price, Stripe or payment setting and no marketing text was changed.**
- **Germany:** GERMANY_RESOURCES_REPORT.md. Links checked for real (48/67 verified). No content invented or changed.
