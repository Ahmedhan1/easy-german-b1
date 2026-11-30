# TASK: New courses and new videos

**Read `01_MASTER_HANDOVER.md` first.**

## Goal

Add more courses (short, focused programmes) and more video lessons, sold through the same packages, builder and student area.

Examples:
- "Speaking bootcamp 30 days",
- "Grammar from zero",
- "Pronunciation for Arabic speakers",
- "Conversation clubs",
- a "Mini-course" per topic.

Marketing videos for Facebook and Instagram are part of this task too.

## Rights first

- Video lessons must be **the owner's own recordings**, or videos the owner is licensed to use.
  - YouTube embeds of third-party channels are not a product the owner can sell. Say this clearly if asked.
- Ask the owner in Arabic: "عندك فيديوهات متسجلة بتاعتك؟ ولا نكتب سكريبتات وانت/الترينرز تسجلوها؟". This means: "Do you have your own recorded videos, or should we write scripts for you and the trainers to record?"
- If they will record, deliver **scripts** first. Use simple German at the right level, with an Arabic explanation, timestamps for on-screen text, and exercises after each video.

## How it fits the platform

- **Packages and builder.**
  - Packages are a DB table (`packages`) edited in the admin panel; the defaults are in `_worker.js`.
  - The builder add-ons are in `DEFAULT_SETTINGS.builder.addons` (`trainer`, `speaking`, `exam`, `career`, `travel`).
  - A new course is either:
    - a new add-on (for example `bootcamp`), or
    - a new package type.
  - Keep the price fields editable in the admin panel. **Never invent prices**: ask.
- **Delivery.**
  - Video lessons with a synced transcript belong in the books reader (see `02_EXTRA_BOOKS.md`). There they get transcript sync, shadowing, cards and progress sync for free. Transcript timings: `align_timing.py`.
  - Live parts (clubs, sessions) use `slots` and `bookings`. The admin creates slots; students book them in `/app/`.
  - Homework uses `assignments` and `submissions`, with instant correction plus trainer review.
- **Landing pages.** Add one SEO page per course with `tools/landing.py`, plus sitemap entries (`tools/seo.py`) and internal links from home and course pages, in 3 languages.
- **Marketing.**
  - `11_marketing/src/build.py` makes post, ad and offer images.
  - `src/record_videos.js` records the screen reels from the real site.
  - Add new numbered posts and a reel for every new course.
  - The wording rule applies: **no "AI"**. Say trainers, sessions and instant correction.

## Steps

1. Write a course catalogue proposal in Arabic: name, goal, level, duration, what the student gets, and how it is delivered (books, sessions, homework). Get an OK.
2. For each approved course:
   - content or scripts,
   - the package or add-on,
   - the landing page,
   - the student-area entry,
   - admin controls,
   - AR/EN/DE texts.
3. Write tests: buy flow (WhatsApp link with the right text), enrolment, the course shows in `/app/`, sessions can be booked, and homework can be submitted and corrected.
4. Marketing kit: images plus 1 reel per course, re-rendered with `build.py` and `record_videos.js`. Then zip and send.

## Done means

- The new courses can be sold, enrolled, delivered and tracked.
- The pages are indexed (sitemap).
- The marketing assets are ready.
- All tests are green.
