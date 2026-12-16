# Technical decisions: community, daily reading and rewards

Date: 2026-12-16 (UTC). Status of each item: **verified** (checked here, with source), **known** (well established but not
re-checked here), **open** (needs the owner or a later check).

## D1. Article sources: only sources that allow reuse

| Source | Finding | Status | Use |
|---|---|---|---|
| tagesschau.de RSS | Their feed page says: «Die Nutzung der Inhalte ist nur für den privaten, nicht-kommerziellen Gebrauch gestattet, eine Veröffentlichung hingegen nicht». Commercial platforms are asked to register in the ARD Publishing Portal. (https://www.tagesschau.de/infoservices/rssfeeds, read 2026-12-16) | verified | **Not used** unless the owner registers with ARD. |
| Deutsche Welle RSS | No reuse licence found. Their terms page did not load here. | open | Not used until permission is confirmed. |
| Deutschlandfunk, ZDF, BBC, Reuters, AP, Nature, Science and other publishers | Protected press content. No blanket licence. | known | At most a link «more on this topic» from the publisher's own public page, never text. |
| German Wikipedia | Text under CC BY-SA 4.0. Adaptations are allowed with attribution and must carry the same licence. | known | **Main factual source** for evergreen articles (science, history, culture, nature). Each article names the page and licence and links to it. |
| German Wikinews | CC BY 2.5. Current news with attribution. | known | News articles, where recent ones exist. |
| Public-sector open data (Destatis, EU Commission press, NASA) | Reuse with attribution is generally allowed: Datenlizenz Deutschland, Commission Decision 2011/833/EU, NASA media guidelines. Each needs checking before it is turned on. | open | Added to the source list one by one after a check. |

The Wikimedia APIs require a descriptive User-Agent with contact details (mediawiki.org, «Wikimedia APIs/Rate limits»). An
anonymous request here was refused with «too many requests». **Which contact the platform sends is the owner's decision**
(RISKS_AND_APPROVALS A3). The pipeline takes it from a setting and does not call Wikimedia without it.

**Consequence: the five-a-day target.** Every article is written by the platform in German at a CEFR level. It is built from a
source brief (facts plus the source URL). Sentences are never copied. Each article is labelled «Text von dabei deutsch, nach
<source> (licence)». When fewer than five good briefs exist, the day publishes fewer articles and the admin sees why. This is
the package's own rule: «Five is a publishing target, not permission to fabricate.»

## D2. Text generation: the existing provider router

Generation uses the providers the platform already has, with no new service: Groq → OpenRouter → Gemini free tiers, with
Workers AI as fallback inside its neuron budget. That is about 5 articles a day, each one generation call plus one checking
call, well inside free daily limits. Locally and in tests, `AI_MOCK=1` returns fixed articles, so the tests need no network.

## D3. Word lookup: computed once per article, at generation time

The package asks for context-aware meanings, lemmas, gender, plural, verb infinitive and separability, with no «naive
dictionary lookup». The decision:

1. At generation time every token of the article gets a record: surface, lemma, part of speech, article and plural for nouns,
   infinitive and separable prefix for verbs, and Arabic and English meaning in this sentence. The records are stored with the
   article (`reading_articles.tokens`, JSON).
2. Each record is checked against the platform's own lexicon (2,760 checked entries `[lemma, article+plural, ar, en]`). A match
   gives `src: "lex"`. A record the lexicon cannot confirm gets `src: "ai"` and a visible «automatic meaning» mark in the popup.
   Nothing is shown as certain unless it is checked.
3. The popup reads from the stored records. There is no network call per tap, so it is instant and works offline once the
   article is loaded.
4. Later (Phase 5b), German Wiktionary forms add a second check: form → lemma, gender and plural. Source: the wiktextract
   extract on kaikki.org (about 1.1 GB JSONL, verified 2026-12-16). Wiktionary text is CC BY-SA. Only a compact form table
   would be kept, with attribution.

Separable verbs: the generation prompt asks for the prefix and verb pair (for example `fängt … an` → `anfangen`). The check
accepts it only when both parts are in the same sentence.

## D4. Images: Workers AI FLUX.1 [schnell] inside the free neuron budget

- Price (verified on Cloudflare's pricing page): 4.80 neurons per 512×512 tile plus 9.60 neurons per step. A 1024×576 cover at
  4 steps is about 3 × 4.80 + 4 × 9.60 ≈ 53 neurons. Five a day is about 270 neurons, within the existing 8,000-a-day cap
  (free allowance 10,000; https://developers.cloudflare.com/workers-ai/platform/pricing/).
- The calls use the same reserve-then-call budget as the existing Workers AI code. When the budget or the binding is missing,
  the article gets the category's own illustration (an SVG in the repository) and the admin sees «image pending».
- Images are stored in R2 under `reading/<article id>.jpg` and served by the Worker with long caching.
- The prompts carry no logos, brands, real people or text in the image. Alt text is written with the article.
- **Open:** whether the `AI` binding is attached to the production Pages project could not be checked from here (A4).

## D5. Scheduling without cron infrastructure

Pages Functions have no cron, and adding one would change infrastructure.

- **Lifecycle needs no job.** «Active» is a query condition: `status = 'published' AND published_at > now − retention`. An article
  expires at exactly 7 × 24 h after publication (UTC). «Archived» is the same row, shown only to admins. Nothing is deleted.
- **Daily generation** runs (a) on the admin's «generate today» button, and (b) lazily: the first signed-in request after the
  configured hour (UTC) starts the run with `waitUntil`. A D1 lock row (`reading_runs`, one per day, `INSERT OR IGNORE`) makes
  it idempotent. Each article step records its state, so a failed run continues where it stopped. Retries are bounded (3 per
  article per day).
- A scheduled GitHub Action is possible later. While the repository is public it costs nothing, but it would use minutes once
  the repository is private.

## D6. XP and streaks: a ledger with unique events

A new table `xp_events(user_id, ev TEXT, pts, created, UNIQUE(user_id, ev))`. Events are named by the server, for example
`read:<article>`, `quiz:<article>` and `streak:<date>`, so a replay inserts nothing. Every XP event also writes a row into
the existing `points` table, so today's leaderboard and «my points» keep working without change. The client never sends a
points value.

## D7. Community: in the Worker, flagged, moderated

Tables for profiles (username, bio, avatar key, level, privacy), posts, comments, likes, follows, reports and blocks. Avatars
and post images go to R2 after checks on type (JPEG, PNG or WebP by magic bytes), size (≤ 1.5 MB) and dimensions. Posts and
comments are rate-limited with the existing `limited()` helper. Reports go to an admin queue. The module is off by default
(`settings.community.enabled`), because it needs a moderation owner (A6).

## D8. Rewards and draws

The rewards catalogue uses a points balance separate from XP. Redeeming anything that touches packages, prices or
subscription length needs the owner's approval (standing rule). The first catalogue therefore holds only items with no effect
on entitlements, such as badges and printable certificates of reading streaks, until the owner approves more. Draws are built
behind a flag that is off. There are no cash prizes, no paid tickets and no fake participants.

## D9. Accessibility of the interactive text

Each word is a `<button class="w">` inside the paragraph. A screen reader reads it as text. Keyboard users move with Tab, and
Enter or Space opens the popup. The popup is a non-modal `role="dialog"` bottom sheet on phones and a popover on desktop. It
closes with Esc or an outside tap, and focus returns to the word. The page keeps its scroll position. The popup's Arabic is
RTL, and German inside it is wrapped in `<bdi lang="de">`.
