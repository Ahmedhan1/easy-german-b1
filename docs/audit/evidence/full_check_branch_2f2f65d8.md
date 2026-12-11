# Full check: 52 passed, 3 failed

2026-12-11 22:38 UTC · commit 2f2f65d8

| Test | Result | Time | Last lines |
|---|---|---|---|
| aikeys_unit | PASS | 0s | 15 passed, 0 failed  |
| assetstamp | PASS | 0s | 1 passed, 0 failed  |
| audio_refs | PASS | 0s | 33 passed, 0 failed  |
| books_clean | PASS | 0s | 2 passed, 0 failed  |
| levellocks | PASS | 37s | 11 passed, 0 failed  |
| audit97b | PASS | 46s | 40 passed, 0 failed  |
| flow97c | PASS | 22s | 50 passed, 0 failed  |
| adminmobile | PASS | 13s | 17 passed, 0 failed  |
| audit97 | PASS | 46s | 55 passed, 0 failed  |
| mobile | PASS | 213s | 93 passed, 0 failed  |
| langmix | PASS | 59s | 30 passed, 0 failed  |
| mockexam | PASS | 53s | 47 passed, 0 failed  |
| levelexam | PASS | 19s | 33 passed, 0 failed  |
| homework | PASS | 22s | 27 passed, 0 failed  |
| books_unit | PASS | 0s | 35 passed, 0 failed  |
| entitlements | PASS | 34s | 25 passed, 0 failed  |
| subscribe | PASS | 24s | 18 passed, 0 failed  |
| adminstudents | PASS | 25s | 16 passed, 0 failed  |
| trialui | PASS | 15s | 21 passed, 0 failed  |
| roles | FAIL | 3s |  |
| perms | PASS | 10s | 45 passed, 0 failed  |
| keys | PASS | 3s | 12 passed, 0 failed  |
| qa_regress | PASS | 21s | 14 passed, 0 failed  |
| examattempt | PASS | 53s | 33 passed, 0 failed  |
| onboarding | PASS | 27s | 29 passed, 0 failed  |
| examui | PASS | 43s | 25 passed, 0 failed  |
| mailtest | FAIL | 24s | 17 passed, 3 failed  |
| e2e3 | PASS | 34s | JS ERRORS: none  |
| e2e4 | FAIL | 57s |  |
| trial | PASS | 12s | JS ERRORS: none  |
| coach | PASS | 6s | JS ERRORS: none  |
| langsw | PASS | 31s |  |
| learn | PASS | 86s | 172 passed, 0 failed  |
| learn2 | PASS | 37s | 101 passed, 0 failed  |
| shop | PASS | 6s | 46 passed, 0 failed  |
| seo | PASS | 1s | 40 passed, 0 failed  |
| captest | PASS | 20s | JS ERRORS: none  |
| clickall | PASS | 2334s | NO FAILURES  |
| tour | PASS | 420s | NO FAILURES  |
| audit2 | PASS | 519s | checked 260 page views NO ISSUES  |
| arcade_api | PASS | 16s | 45 passed, 0 failed  |
| arcade_admin | PASS | 8s | 10 passed, 0 failed  |
| arcade_play | PASS | 29s | 54 passed, 0 failed  |
| lod_play | PASS | 180s | 90 passed, 0 failed  |
| lod_all | PASS | 15s | 424 passed, 0 failed  |
| lod_content | PASS | 0s | 3521 passed, 0 failed  |
| life_api | PASS | 18s | 113 passed, 0 failed  |
| life_play | PASS | 54s | 116 passed, 0 failed  |
| synctest | PASS | 13s | JS ERRORS: none 7 passed, 0 failed  |
| booksso | PASS | 18s | JS ERRORS: none 18 passed, 0 failed  |
| bookvideos | PASS | 88s | 35 passed, 0 failed  |
| continue | PASS | 13s | 22 passed, 0 failed  |
| words | PASS | 60s | 31 passed, 0 failed  |
| kursbuch | PASS | 13s | 26 passed, 0 failed  |
| booksui | PASS | 35s | 72 passed, 0 failed  |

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

### e2e4
```
WELCOME modal: أهلاً بيك في dabei Deutsch 👋
modal after skip: hidden
SKIP link on test: yes
PREVIEW blurred: yes | form fields: first_name,last_name,phone,email,country,city,birth_date,birth_place,password
AFTER submit: ✅ وصلت للترينر المعتمد هيراجع تسجيلك وكتابتك ويبعتلك التقرير والشهادة على حسابك وواتساب. 🎁 وكمان تقدر تجرّب أول وحدة A1.1 ببلاش. ابدأ تجربة A1.1 المجانية حسابي
APP placement (pending): نتيجة الاختبار ⏳ نتيجتك عند الترينر المعتمد بيراجعها (تسجيلك وكتابتك). هتوصلك هنا وعلى واتساب خلال 24 ساعة. Einstufungstest · ██ Hören ██ / 
SIGNATURE: اتحفظ ✓
ADMIN review card: Nour El-Sayed ⏳ مستني 01012348488 · nour1797024568471@example.com · مصر Alexandria · مواليد 1998-04-12 Alexandria ١١ ديسمبر، ١١:٢٩ م · السفر والشغل في ألمانيا · AR · التقدير الآلي: مبتدئ – قبل A1 (G 44% · L 50% · H 13%) واتساب الك
EXCEL: dabei-deutsch-placement-2026-12-11.xlsx 26745 bytes
APP placement (released): نتيجة الاختبار شهادة اختبار المستوى مستواك المعتمد A2 تبدأ من B1.1 المجموع 73/100 ١١ ديسمبر ✓ النقط Hören 21,5 / 25 Lesen 16,6 / 25 Schreiben 15,75 / 25 Sprechen 19 / 25 ملاحظة الترينر Sehr gute Aussp
CERT placement: DABEI DEUTSCH · ICH BIN DABEI · DD-PT-L5GSQ-8S58X · DABEI DEUTSCH · ICH BIN DABEI · DD-PT-L5GSQ-8S58X · DABEI DEUTSCH · ICH BIN DABEI · DD-PT-L5GSQ-8S58X · DABEI DEUTSCH · ICH BIN DABEI · DD-PT-L5GSQ-8S58X · DABEI DEUTSCH · ICH BIN DABEI · DD-PT-L5GSQ-8S58X · DABEI DEUTSCH · ICH BIN DABEI · DD-PT-L5GSQ-8S58X · DABEI DEUTSCH · ICH BIN DABEI · DD-PT-L5GSQ-8S58X · DABEI DEUTSCH · ICH BIN DABEI · DD-PT-L5GSQ-8S58X · DABE | signature img: 1
PROFILE gate for name + phone only: not shown
LEVEL EXAM: passed=undefined score=undefined cert=undefined error=no_attempt status={"open":0,"total":19,"eligible":true,"passed":false,"pending":false,"wait_ms":0,"last_score":null}
FAIL page.waitForSelector: Timeout 30000ms exceeded.
```

### mailtest
```
FAIL resend button works
FAIL old link invalid after resend — https://dabeideutsch.com/app/?verified=1
FAIL new link confirms and goes to dashboard — https://dabeideutsch.com/account/?verify=failed
PASS dashboard: notice shown, card gone
PASS unknown email: same answer, nothing sent
```

### roles
```
  ✓ trainer 1 inbox: own student + student without trainer, not student 2
  ok((await post(TC[0], '/api/admin/exams', { id: mine.id })).s === 400, 'releasing without writing/speaking marks is refused');
TypeError: Cannot read properties of undefined (reading 'id')
```
