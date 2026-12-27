# Skills and methods used

| Method | Where it is used | Command |
|---|---|---|
| Risk-based choice of tests, fixed IDs | `qa/registry.json` (every test has an ID, title, groups, needs) | `npm run qa:all` |
| Boundary values (dates, scores, lengths) | plan rights, exam gate, marking | `npm run qa:packages`, `qa:exams` |
| Property-based testing | 19 rules × 2,000 random cases | `node qa/property/scoring.mjs` |
| Mutation testing | small faults put into the rules; each one must be noticed | `node qa/property/mutation.mjs` |
| Metamorphic testing | the same answer with other capitals, spaces, umlaut spelling must score the same | `qa/property/scoring.mjs` |
| Synthetic population | 1,400 students, 100 trainers in an isolated copy, checked against its database | `qa/population/make.mjs`, `check.mjs` |
| Blind solving | questions answered without the key, then compared | `qa/academic/` |
| Second source for language facts | verbs and nouns against two free dictionaries | `qa/academic/verbs.mjs`, `nouns.py` |
| Day-by-day register | all 2,340 plan days of 30 volumes | `qa/journeys/register.mjs` |
| Several browser engines | Chromium, Firefox, WebKitGTK | `qa/engines/` |
| Widths 280–2560 px | public pages and app parts, three languages | `qa/viewports.mjs` |
| Resilience | offline, dropped and slow requests, expired session, dead providers | `npm run qa:resilience` |

No outside agent skills or repository instructions are executed. A new tool is read first, pinned, and installed without install scripts (`npm ci --ignore-scripts`, `pip --no-deps`).
