# Community: audit of what exists and an incremental plan (proposal, nothing built)

Date: 2026-12-16. Spec: `ROADMAP.md` M6 (profiles, leaderboards) and M7 (community), `DECISIONS.md` D7 (community
behind a flag that is off by default; moderation rules need owner decision A6) and D8 (rewards flags off).
No code, migration or flag was changed for this document.

## 1. What exists today (verified in `10_platform/public/_worker.js`, release fb3c68c0)

| Piece | Where | Notes |
|---|---|---|
| Student ↔ team messages | `/api/me/messages` (~line 2241) | Private 1:1 with the team, not public. Limited to 40 per day, 2000 characters. Reusable pattern for rate limits. |
| Monthly leaderboard | `/api/me/leaderboard` (line 2236), `points` table (schema.sql line 60) | Top 10, first name + initial, test accounts hidden. Students only. No opt-out (gap). |
| XP ledger | `xp_events` (line 1706) | Idempotent, so it can feed profile stats. |
| Reports | `reports` table (line 1607), admin action `report` | Today only kind `word` (a wrong meaning). The table is generic (kind, ref, note, status), so posts can reuse it. |
| Audit log | `audit(env, staff, …)` | Every staff action is logged and reusable for moderation. |
| Roles | student, trainer, admin (tests/roles.js 58, tests/perms.js 46) | Moderator rights can be given to admin (and optionally trainer). |

**Missing (everything in M7, most of M6):** public profiles, avatars, posts, comments, likes, follows, blocks/mutes,
a moderation queue, notifications, privacy settings, a community flag and a community UI.

## 2. Product rules to settle first (owner decisions, blocking)

- A6 moderation: who moderates (admin only, or trainers too), response time, and the word/link filter policy.
- Who may post: enrolled students only (recommended), or trial/visitors read-only.
- Real names: first name + initial (as the leaderboard), or a chosen display name.
- Images in posts: v1 text only (recommended). Images later, after R2 checks and moderation.
- Data protection: minors? Profile visibility default = members only. A leaderboard opt-out.
- No paid services. No push/e-mail notifications in v1 (in-app badge only).

## 3. Incremental plan (each step is shippable on its own; the flag stays off in production until the owner approves)

| Step | Scope | Data (additive only) | Permissions | Tests (each written to fail first) |
|---|---|---|---|---|
| C0 | Flag `community.enabled=false` in settings; every `/api/community/*` route returns 404 while it is off | none | — | Flag off → 404 for every route and role; the UI entry is hidden |
| C1 | Profiles (M6): display name, level, XP stats, opt-out from leaderboard | `profiles (user_id PK, display, bio, visible, lb_optout, updated)` | own profile R/W; members read visible ones; never e-mail/phone | No PII in any JSON (NOKEY-style regex); opt-out removes the student from the leaderboard; a visitor gets 401 |
| C2 | Posts + comments (text, 1–1000 characters), per level or topic room | `posts (id, user_id, room, body, created, status)`, `comments (id, post_id, user_id, body, created, status)`, indexes on (room, created) | Enrolled + active may post; anyone may delete own; status `visible/hidden/removed` | Rate limit (`limited()`, e.g. 10 posts/day, 50 comments/day); HTML escaped (XSS case); an expired subscription cannot post; another user's post cannot be edited |
| C3 | Reports + moderation queue | reuse `reports` (kind `post`/`comment`); hide after N=3 distinct reports pending review | admin (and trainer if A6 says so) hide/restore/remove; every action `audit()`ed | One user reporting 3 times counts once; hidden content disappears for others but stays for the author; a student cannot call moderation routes (401/403) |
| C4 | Likes + follows | `likes (user_id, post_id, PK both)`, `follows (user_id, target, PK both)` | own only | Double like = one row (idempotent like XP); following yourself is refused |
| C5 | Blocks/mutes | `blocks (user_id, target, PK both)` | own only | A blocked user's posts and comments are hidden from the blocker both ways; a blocked user cannot comment on the blocker's posts |
| C6 | UI (app/community.js), mobile first, AR/DE/EN | — | — | Mobile 390 px, a11y (axe), lang_crawl, no console errors |
| C7 | Staging journey (isolated copy) then owner review | — | — | Same pattern as `DAILY_READING_AUDIT.md` §3 |

**Migrations:** each table is created lazily (`CREATE TABLE IF NOT EXISTS`, like `courseTables`/`rdPipeTables`) **and**
as a numbered file in `migrations/` (0015+), so that the schema is documented and reviewable. Only new tables are added;
no existing table or column is altered. Applying any migration file to production needs owner approval.

**Rewards (D8):** none in this plan. Community activity gives no paid rewards. XP for posting is not proposed, so there is
no incentive to spam.

**Rollback:** (1) switch the flag off: every route returns 404 at once without a deploy; (2) redeploy the previous
Worker/Pages version (the deploy job records the "live before" targets); (3) the new tables stay, unused, and are never
dropped, so no student data is lost. Nothing in C0–C7 touches courses, exams, subscriptions, authentication or progress.

**Cost:** D1/KV within the current free/paid plan limits (text only). No new services.
