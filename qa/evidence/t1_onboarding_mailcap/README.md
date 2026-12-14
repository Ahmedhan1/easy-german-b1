# TEST 1, first final-regression run (2026-12-14)

26 passed, 2 failed. Both failures (008 verification mail, 009 verification link) came from the daily mail cap: the day's earlier local suites had already sent 96 mails, so the product paused verification mails as designed (QA-CAP-01). The test fixture now moves the day's earlier local test mails to an old date before T1; the rerun is in ../t1_onboarding/. Evidence paths inside results.json still name t1_onboarding/.
