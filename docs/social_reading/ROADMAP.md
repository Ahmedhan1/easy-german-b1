# Roadmap: community, daily reading and rewards

The order differs from the package's Phases 1–12 where the audit found dependencies. Reading comes first because it is the
core learning value, and the vocabulary, XP, quizzes and the knowledge centre build on it. Community comes after reading,
because it is the module that needs moderation staff (A6). Every milestone ships behind a feature flag in `settings` (off by
default in production), has its own tests, and is committed and pushed to the branch.

| M | Content | Tests (new) | Flag |
|---|---|---|---|
| M1 | Reading core: article table, admin editor (create, edit, publish, archive and republish), the student «Reading» list (cards: cover, title, summary, category, CEFR, minutes, date, source, XP, status) and reader. Tappable words with the popup from stored token records, «save word» to `user_vocab`, completion and quiz graded on the server, XP ledger (`xp_events` + `points`), 7-day lifecycle in queries. | `reading.js`: lifecycle boundaries (6 days 23 h active, exactly 7 days expired, history, vocabulary and XP kept), word popup (lemma, gender, plural, meaning, keyboard and RTL), no answer key in the page, XP once only, authorisation | `reading.enabled` |
| M2 | My vocabulary: library, search and filters (level, article, status), flash cards with spaced review, independent of the books licence. | `vocab.js` | with M1 |
| M3 | Pipeline: source registry (open licences), brief, generation at a CEFR level, token analysis, quiz, checks (length, level heuristics, quiz answers in the text, overlap with the source, links, duplicates), drafts, publishing, daily run with lock and retries, admin pipeline page (target versus published, failures, costs). | `reading_pipeline.js` (AI_MOCK): five drafts, idempotent re-run, a failed step resumes, a duplicate topic is rejected, a weak draft is not published | `reading.auto` |
| M4 | Cover images: Workers AI FLUX schnell into R2 within the neuron budget, alt text, category fallback. | in `reading_pipeline.js` (mock image, budget exhausted → fallback) | `reading.images` |
| M5 | Knowledge centre: daily quiz (grammar, vocabulary, reading, general knowledge in German), server-graded, with explanations after submit; streaks. | `knowledge.js` | `knowledge.enabled` |
| M6 | Profiles: avatar upload (type, size and dimension checks), username, bio, level, interests, privacy. Leaderboards: week, month, level, reading, quiz, with pagination and privacy. | `profile.js`, leaderboard checks | `community.enabled` |
| M7 | Community: posts (text and image), comments with replies, likes, follows, bookmarks, tabs (Following, Latest, Popular, My level, Daily discussion), reports, blocks, the admin moderation queue, rate limits, writing challenges with optional peer correction. | `community.js` incl. authorisation (edit or delete only one's own, blocked users hidden, reports reach the admin) | `community.enabled` |
| M8 | Rewards: catalogue (badges and certificates first; package-related items after A7), balance separate from XP, redemption history. Draws: complete but flag off (A8): auditable random selection, immutable results, eligibility rules. | `rewards.js` | `rewards.enabled`, `draws.enabled` (off) |
| M9 | Admin analytics, security review, performance (query-plan gate), accessibility, the full regression, the report and handoff. | full suite | – |

After every milestone: update `AGENT_HANDOFF.md`, push, and add a line to `docs/audit/CHANGELOG.md`.
