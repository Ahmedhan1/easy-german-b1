# Owner approvals and risks: community, daily reading and rewards

Nothing below is done in production without the owner's explicit approval. On the local copy and the branch the work goes on.

## Approvals needed

| # | Decision | Recommendation |
|---|---|---|
| A1 | New tables in production D1. All additive; nothing existing changes: `reading_articles`, `reading_runs`, `reading_progress`, `user_vocab`, `xp_events`, `profiles`, `posts`, `comments`, `likes`, `follows`, `reports`, `blocks`, `rewards`, `redemptions`, `draws`, `draw_entries`. | Approve with the release. A migration file is added per phase. |
| A2 | Sources. Tagesschau RSS allows only private, non-commercial use, and commercial platforms must register with ARD. There is no known reuse licence for DW. | Start with Wikipedia and Wikinews (open licences). Register with ARD only if news coverage is wanted. |
| A3 | Contact in the User-Agent for Wikimedia API calls. Wikimedia requires it, and it identifies the platform to Wikimedia. | The owner chooses the contact (for example a team address). Until then the pipeline uses only sources that need none, or the admin pastes a brief. |
| A4 | Workers AI for cover images (about 270 neurons a day, within the free 10,000). Is the `AI` binding attached to the production Pages project? | Confirm in the Cloudflare dashboard. Without it the articles use the category illustrations. |
| A5 | Auto-publishing without a human. The package allows it «only when quality gates pass». | Start with **admin review on** (drafts). Switch to auto after 2 weeks of clean drafts. |
| A6 | Community on or off. It needs someone who handles reports every day. | Build now, switch on when moderation is staffed. |
| A7 | Rewards that touch packages, prices or subscription length (discounts, extensions). | Each reward is approved one by one. Until then only badges and certificates. |
| A8 | Prize draws. Legal review is needed per country (Egypt, Germany). | The flag stays off. No cash prizes and no paid tickets. |
| A9 | XP values (package proposal: article 15, quiz 20, perfect +10, streak 10, weekly challenge 50). | Accept as configurable defaults (admin settings). |
| A10 | Deploy. | Only after the full CI regression passes and the owner says so. |

## Risks

| Risk | Mitigation |
|---|---|
| Wrong or invented facts in generated articles | The brief comes only from the source text. A checking call compares every claim with the brief. Drafts go to admin review (A5). Each article shows its source. |
| Wrong word meanings | Words checked against the lexicon are marked as such. Automatic meanings are labelled. Students can report a wrong meaning from the popup, and it goes to the admin queue. |
| Copyright | Only open-licence sources, with attribution and licence named on the article. No copied sentences: generation is checked for long overlaps with the source (over 12 identical words in a row fails). |
| Abuse in the community (spam, harassment) | Rate limits, reports, blocks, an admin queue, no XP for likes or post counts, and only verified students can post. |
| Cost growth | Free tiers with hard daily caps (existing provider router and neuron budget). The admin page shows usage. |
| Free-tier limits change | The provider router falls back to the next provider. When all are exhausted the day publishes fewer articles; it never pays. |
| Performance of feeds and leaderboards | Indexed queries, pagination (20 a page) and the query-plan gate in the fast check. |
| Repository still public | Articles are original and openly licensed, so they may be public. Student data never goes into the repository. |
