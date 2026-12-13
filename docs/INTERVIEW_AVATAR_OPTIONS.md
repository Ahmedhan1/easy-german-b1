# Interview simulator: live avatar options (for the owner's decision)

**Decision 2026-12-13: the owner chose our own avatar, with no paid provider.** `AVATARS.photo` in
`public/app/interview.js` animates the owner-designed portraits of fictional people, one per track (`tools/avatar_build.py`, `content/avatar/`)
with lip-sync from our recorded voices. The provider prices below are kept for reference only.

Status 2026-12-13: **nothing bought, no account opened, no key stored.** The simulator works today with our own
drawn interviewer (`public/app/interview.js`, provider `local`): it moves, blinks, speaks with our recorded Piper
voices, and the student answers by voice with the camera open. A live avatar would replace only the interviewer
picture and voice. Questions, recording, feedback (Whisper + recruiter AI) and the report stay the same.

## What a live avatar adds
A photorealistic person on a video stream who speaks the question with lip-sync. With a "conversational" product
(Tavus CVI, HeyGen LiveAvatar FULL) the avatar can also listen and ask follow-up questions itself. That is closer
to a real interview, but our question bank and scoring then run inside their service.

## Prices found (third-party summaries, December 2026: confirm on the provider's own pricing page before buying)

| Provider | Product | Published plans (USD) | Approx. cost per minute | Notes |
|---|---|---|---|---|
| HeyGen | LiveAvatar (real-time streaming) | $99/month ≈ 1,100 credits; $475/month ≈ 6,000 credits; Enterprise on quote | ≈ $0.08 (LITE) to $0.19 (FULL); one source quotes much higher | Separate credits from HeyGen video plans. LITE = we bring our own voice/AI. Sources disagree. |
| Tavus | CVI (conversational video) | Free ≈ 20–25 min/month; Starter $22 (60 min); Builder $59 (175 min); Growth $397 (1,300 min); Business $975 (4,000 min) | $0.26–0.37 overage | Plan line-up reportedly changed Nov 2026; billed from session creation (30 s minimum). |
| D-ID | Agents / streaming API | Build ≈ $14–18/month (≈ 32 streaming min, watermark, personal licence); Launch ≈ $50 (90 min); Scale ≈ $139–198 (400 min) | $0.35–0.56 | Commercial use from Launch. German support in streaming not confirmed. |

## What it would cost us (estimate)
One simulator interview is about 6–8 minutes of interviewer video. The interviewer speaks about half of that, but
streaming sessions are billed for the whole session.

| Interviews per month | Minutes | HeyGen LiveAvatar | Tavus | D-ID |
|---|---|---|---|---|
| 100 | ≈ 800 | plan $99 (if LITE) | Growth $397 | ≈ $280–450 |
| 500 | ≈ 4,000 | plan $475 | Business $975 | Enterprise quote |

## Recommendation
1. Keep `local` (free) as the default. It already gives the full interview flow.
2. If a realistic face is wanted: a **one-month HeyGen LiveAvatar LITE test** ($99), with our own recorded or
   neural German voice and our own questions. That is the cheapest per minute, and our scoring and question bank
   stay ours.
3. Turn it on only for the top packages, with a monthly minute cap per student. The server must hold the key; it
   is never sent to the browser.

## What is needed from the owner before any of this
- Approval of the provider, the plan and the monthly budget.
- The account and API key, entered by the owner in the environment's secrets (never in chat or in the repo).
- A short legal check: the avatar is a virtual person, and the page already says the interviewer is a simulation.

Sources: lifeinside.io/ai-avatar-tools/heygen-pricing · selviaai.com/heygen-pricing-explained ·
talking-avatar.dev/blog/cheapest-ai-avatar-api-pricing-2026 · tavus.io/pricing · spatius.ai/blog/tavus-pricing-2026 ·
talking-avatar.dev/compare/tavus · toolsurf.com/d-id-pricing-2026 · heyfish.ai/d-id-review ·
talking-avatar.dev/compare/avatar-api-pricing
