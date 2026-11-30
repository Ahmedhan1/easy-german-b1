# TASK: "Train to Hire" programme

**Read `01_MASTER_HANDOVER.md` first.**

## Goal

A programme where a student learns German to a target level **and** is prepared for a job in Germany or with German-speaking employers. It includes:

- a CV and cover letter in German,
- interview simulations with a trainer,
- job-specific vocabulary,
- a profile that partners can see, **with the student's consent**.

Revenue can come from students, from partner companies, or from both. **Ask the owner** which model they have agreed with partners. Never invent partner names, salaries, placement rates or guarantees.

## Legal and honesty

- No promises of jobs or visas.
  - The wording is "نساعدك تجهز وتقدّم" ("we help you prepare and apply"), never "نضمنلك شغل" ("we guarantee you a job").
  - Placement numbers are shown only if they are real and the owner provides them.
- Personal data:
  - a student profile is shared with a partner **only after explicit opt-in**, per partner;
  - the student can withdraw consent;
  - update `privacy.html` in all 3 languages.
- Recruiting in Germany has rules: Fachkräfteeinwanderungsgesetz, recognition of qualifications (Anerkennung). Link to official sources (`make-it-in-germany.com`, `anerkennung-in-deutschland.de`). Do not give legal advice.

## Building blocks already in the platform

- `DEFAULT_SETTINGS.jobs` (a public text block) and the builder add-on `career` (CV and interviews).
- Trainer sessions (`slots`, `bookings`) can carry interview simulations. Use a session type field if needed; it needs a migration.
- Homework (`assignments`, `submissions`) works for CV drafts and cover letters, with instant correction plus trainer review.
- Certificates (internal level certificate) are verifiable, and partners can check them at `/verify/`.

## Steps

1. Plan, in Arabic, for the owner:
   - target jobs: nursing, IT, crafts, hospitality, … (ask which);
   - programme length per level (for example B1 → B2 + job module);
   - partner model and prices.
   Get an OK.
2. Data: write migration `0007_*` (or the next free number) with:
   - `career_profiles`: user, target job, level, CV file key, consent flags, status;
   - optionally `partners` and `partner_access`, if partners log in. Prefer a **simple export** first: the admin exports consenting profiles as Excel/PDF and sends them. Build a partner login only if the owner wants it.
3. Student area: a "Career" tab with these steps:
   1. level goal,
   2. CV (template plus upload),
   3. cover letter (homework),
   4. three interview simulations (booking),
   5. job-specific vocabulary (book or cards),
   6. consent toggles.
   Show progress per step.
4. Admin: a career pipeline board (status per student), CV review, an export of profiles of consenting students, and notes.
5. Content:
   - German templates for CV and cover letter per job type;
   - 50 typical interview questions per job type, with model answers at B1/B2;
   - job vocabulary lists.
   - All original and correct, with an Arabic explanation.
6. Landing page `/train-to-hire/` (3 languages) and an update to `/german-for-work/`; SEO and sitemap.
7. Tests:
   - opt-in off → the profile is not in the export;
   - opt-in on → it is in the export;
   - a CV upload works;
   - a session can be booked;
   - all texts are translated;
   - mobile works.

## Done means

- The programme is sellable, the pipeline works, consent is enforced, and the privacy text is updated.
- The owner has an Arabic one-pager to send to partner companies.
