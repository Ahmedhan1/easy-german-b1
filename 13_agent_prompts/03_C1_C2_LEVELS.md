# TASK: Add the C1 and C2 levels ("close C1 and C2")

**Read `01_MASTER_HANDOVER.md` first.**

## Goal

Students can go from A1 all the way to **C2**. Each of the following works for C1 and C2 exactly like it does for A1–B2 today:

- placement result,
- packages and the package builder,
- course pages,
- level exam,
- certificate,
- books,
- trainer flows.

Today the site says "C1 is coming soon" (FAQ in `DEFAULT_SETTINGS.faqs`).

## Where levels live (change all of them, nowhere else)

- `10_platform/public/_worker.js`:
  - `LEVELS = ["A1","A2","B1","B2"]`;
  - `BANDS` (level → book bands);
  - `EXAM` (level exam per level: `g` grammar, `r` reading, `h` listening, and writing/speaking tasks);
  - `DEFAULT_SETTINGS.builder.levels` (prices per level), `packages` defaults, FAQs and stats;
  - placement scoring → level, and certificate rules: level names, "Abschlussprüfung" texts.
- `10_platform/public/test/` (`bank.js`, `test.js`, `speak.js`): the placement test bank and the level cut-offs. Add C1-level items so strong students can actually reach C1. C2 placement can stay "C1+" if the owner agrees; ask.
- `10_platform/public/app/app.js`: level lists, progress "A1 → A2" display, exam entry.
- `10_platform/public/admin/index.html`: level dropdowns, enrollments, placement review, certificate issuing.
- `10_platform/public/cert/` and `verify/`: level labels on certificates.
- `10_platform/tools/landing.py` and `seo.py`: course pages `/courses/c1/`, `/courses/c2/`, the sitemap, and internal links.
- `10_platform/public/assets/i18n.js`: every new text in AR/EN/DE.

## Content needed (ask the owner what they already have)

- **C1 and C2 level exams** in the style of Goethe-Zertifikat C1/C2 and telc C1 Hochschule:
  - Lesen, Hören (with audio), Schreiben, Sprechen;
  - original texts written by you, not copied from real exams;
  - scoring rules and pass marks documented in `08_documentation/`.
- **Books** for C1/C2: follow `02_EXTRA_BOOKS.md`, with new bands such as 41–46 for C1 and 51–56 for C2. If there is no book yet, the package must not promise one. Show "books coming" honestly and sell sessions plus trainer instead.
- Prices for C1/C2 in the builder and the packages. **Ask the owner.** Never invent prices.

## Steps

1. Write a short plan in Arabic: what changes, the exam structure and prices to confirm. Get the owner's OK.
2. Add a DB migration only if needed. The `level` columns are TEXT; check before adding anything.
3. Implement everything in the list above, with all 3 languages.
4. Certificates:
   - C1/C2 certificates use the same strict rules (all skills present, threshold, signature);
   - the wording says "dabei Deutsch C1 certificate (internal)" and never suggests it is a Goethe/telc certificate;
   - check the legal wording with the owner.
5. Tests:
   - extend `tests/e2e3.js` and `e2e4.js` with a C1 student: enrol, books granted, level exam, certificate, verification;
   - extend `qa_regress.js`: a C1 certificate is refused with a missing skill or a total under 60;
   - run `audit2.js` (new pages, 3 languages, mobile).
6. Update the FAQ ("C1 coming soon" → the real state), the `stats` setting, the course pages and the sitemap.

## Done means

- A C1 student can be enrolled from the admin panel and can work through everything, including the certificate.
- Placement can return C1.
- All tests are green.
- The owner got a short Arabic summary and the deploy instructions (website; books if bands changed).
