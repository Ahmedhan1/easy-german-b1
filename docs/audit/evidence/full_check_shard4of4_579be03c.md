# Full check: 16 passed, 1 failed

2026-12-12 04:10 UTC · commit 579be03c

| Test | Result | Time | Last lines |
|---|---|---|---|
| assetstamp | PASS | 0s | 1 passed, 0 failed  |
| publicsync | PASS | 5s | 11 passed, 0 failed  |
| adminmobile | PASS | 12s | 17 passed, 0 failed  |
| audit97 | PASS | 43s | 55 passed, 0 failed  |
| mockexam | PASS | 58s | 63 passed, 0 failed  |
| a11y | PASS | 28s | 14 passed, 0 failed  |
| levelexam | PASS | 19s | 33 passed, 0 failed  |
| entitlements | PASS | 31s | 25 passed, 0 failed  |
| qa_regress | PASS | 17s | 14 passed, 0 failed  |
| onboarding | PASS | 24s | 29 passed, 0 failed  |
| examui | PASS | 36s | 25 passed, 0 failed  |
| langsw | PASS | 31s |  |
| learn | PASS | 82s | 172 passed, 0 failed  |
| clickall_p4 | PASS | 510s | NO FAILURES  |
| lod_play | FAIL | 169s | 89 passed, 1 failed  |
| continue | PASS | 14s | 22 passed, 0 failed  |
| words | PASS | 59s | 31 passed, 0 failed  |

## Explanations per book (Arabic / German)

| Book | Grammar points | without Arabic | without German |
|---|---|---|---|
| A1.1 | 35 | ✓ | ✓ |
| A1.2 | 34 | ✓ | ✓ |
| A1.3 | 33 | ✓ | ✓ |
| A1.4 | 34 | ✓ | ✓ |
| A1.5 | 29 | ✓ | ✓ |
| A2.1 | 72 | ✓ | ✓ |
| A2.2 | 67 | ✓ | ✓ |
| A2.3 | 61 | ✓ | ✓ |
| A2.4 | 60 | ✓ | ✓ |
| A2.5 | 66 | ✓ | ✓ |
| A2.6 | 84 | ✓ | ✓ |
| B1.1 | 71 | ✓ | ✓ |
| B1.2 | 106 | ✓ | ✓ |
| B1.3 | 129 | ✓ | ✓ |
| B1.4 | 123 | ✓ | ✓ |
| B1.5 | 57 | ✓ | ✓ |
| B1.6 | 41 | ✓ | ✓ |
| B1.7 | 48 | ✓ | ✓ |
| B2.1 | 46 | ✓ | ✓ |
| B2.2 | 46 | ✓ | ✓ |
| B2.3 | 42 | ✓ | ✓ |
| B2.4 | 46 | ✓ | ✓ |
| B2.5 | 46 | ✓ | ✓ |

## Details of the failed tests

### lod_play
```
PASS desktop: preview account
PASS desktop: key.json is not served (404)
PASS desktop: stage.json holds no answers or explanations
PASS desktop 01_hub: axe WCAG 2.1 AA 
PASS desktop 02_map: axe WCAG 2.1 AA 
PASS desktop: stage 1 open
PASS desktop 03_intro: axe WCAG 2.1 AA 
PASS desktop: WebGL renderer active
PASS desktop: voice line playing
PASS desktop 05_inspect: axe WCAG 2.1 AA 
PASS desktop 06_evidence: axe WCAG 2.1 AA 
PASS desktop: wrong card -> attempt 2 of 3 (✖ غلط · محاولة 2 من 3)
PASS desktop: right at the second try = half points (+5)
PASS desktop: result with explanation
PASS desktop: interview answer went into the notebook
PASS desktop: map offers Continue
PASS desktop: resumed in the interview with the asked question kept
PASS desktop 08_interview: axe WCAG 2.1 AA 
PASS desktop 09_notebook: axe WCAG 2.1 AA 
PASS desktop: comparison shown
PASS desktop 10_compare: axe WCAG 2.1 AA 
PASS desktop: comparison right at the first try (+10)
PASS desktop: result with explanation
PASS desktop: rhythm round started
PASS desktop 11_rhythm: axe WCAG 2.1 AA 
PASS desktop: credibility at zero -> the truth dies
PASS desktop 13_die: axe WCAG 2.1 AA 
PASS desktop: statement t1
PASS desktop: statement t2
PASS desktop: statement t3
PASS desktop: statement t4
PASS desktop: statement t5
PASS desktop: statement t6
PASS desktop: verdict shown
PASS desktop 15_verdict: axe WCAG 2.1 AA 
PASS desktop: result with explanation
PASS desktop: debrief
FAIL desktop 16_debrief: axe WCAG 2.1 AA color-contrast×1 button[data-n=""]
PASS desktop 17_score: axe WCAG 2.1 AA 
PASS desktop: final score computed by the server (70, expected 70)
```
