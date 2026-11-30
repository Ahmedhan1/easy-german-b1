# TASK: Travel, moving and life in Germany

**Read `01_MASTER_HANDOVER.md` first.**

## Goal

Help students who plan to move to Germany (work, study, Ausbildung, family) with:

1. a **practical German module** for daily life:
   - Ausländerbehörde, Bürgeramt (Anmeldung), bank, doctor, flat search, Jobcenter, transport;
2. a **step-by-step guide**, in Arabic, to the official processes, with links to official sources only;
3. the builder add-on `travel` ("Moving & paperwork support"), made concrete: what the student gets, sessions, checklists.

The platform already has `DEFAULT_SETTINGS.travel` (a public text block) and the `travel` add-on.

## Strict honesty and legal rules

- **No legal or visa advice, and no guarantees.**
  - The platform explains steps and helps with German.
  - For legal questions it points to official sources: `auswaertiges-amt.de` and the embassy in Cairo, `make-it-in-germany.com`, `anerkennung-in-deutschland.de`, `daad.de`, `bamf.de`.
- Visa fees, document lists and processing times change.
  - Show them only with the source and a "checked on" date.
  - Better: link to the official page instead of copying it.
- Never collect passport scans or similar sensitive documents in the platform unless the owner insists and the privacy text covers it. Prefer: "send it to your trainer in WhatsApp" or nothing at all.

## Content

- **Daily-life German units**, A2–B1:
  - each with a dialogue, vocabulary, a form-filling exercise (with a realistic, fake sample form), phrases and a role play;
  - topics:
    - Anmeldung,
    - opening a bank account,
    - doctor and pharmacy,
    - renting a flat (Besichtigung, Mietvertrag terms),
    - Deutsche Bahn and the Deutschlandticket,
    - Behörden letters (how to read a "Bescheid"),
    - phone calls, emergencies.
- **Arabic guides**: "الخطوات من مصر لحد أول شهر في ألمانيا" ("the steps from Egypt to your first month in Germany"), one page per path:
  - work visa / Chancenkarte,
  - study,
  - Ausbildung,
  - family reunion.
  Only the step order and the official links, with the date they were checked.
- **Checklists** a student can tick in `/app/`: stored per user. This needs a small table: a migration with a `checklist` JSON per user.

## Platform work

- A "Travel" tab in `/app/` for students with the add-on or package: units (as a book or homework), guides and checklists.
- Admin: who has the add-on, and checklist progress.
- Landing page `/moving-to-germany/` (3 languages) plus SEO, linked from home.
- Wording and privacy updates.

## Done means

- The module and guides are live for students with the add-on.
- Every fact has an official source and a date.
- Tests are green (enrolment → tab visible, checklist saves, audit).
