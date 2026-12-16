# Making `ahmedhan1/easy-german-b1` private – read-only report (2026-12-16)

Nothing was changed. Visibility, secrets, workflows and Cloudflare settings are untouched. Numbers come from the GitHub API
(read-only); items marked **owner check** could not be read from this session (the API paths are blocked) and need a look
in the GitHub settings.

## Summary

| Area | Effect of going private | Action needed before the switch |
|---|---|---|
| GitHub Actions minutes | **Blocking.** Public repos run free; private repos use the account's monthly allowance. Last 30 days: **≈ 9,700 minutes** (231 runs). | Decide budget or cut minutes first (below). With a $0 spending limit, jobs stop starting once the allowance is used. |
| Cloudflare deploys | None expected. Every deploy is `wrangler deploy` / `wrangler pages deploy` with the API token (direct upload), not a Cloudflare Git integration. | Owner check: in Cloudflare → Pages → dabeideutsch / easydeutsch → Settings → Builds, no Git repository is connected. |
| Public mirror `dabei-deutsch` | Stays public. **Has its own manual deploy workflows** (`deploy-site.yml`, `deploy-books.yml`, `workflow_dispatch`, last run 2026-12-04) that deploy its old copy to the production projects with a `CLOUDFLARE_API_TOKEN` secret. Its `_worker.js` has an empty `EXAM` (answer keys removed) – deploying it would break the level exams. | Recommended: disable both workflows in the mirror (Actions → workflow → Disable) and delete the mirror's `CLOUDFLARE_API_TOKEN` secret. Owner decision. |
| Collaborators, deploy keys, webhooks, environments, secrets | Collaborators keep access; outside readers lose it. | **Owner check** (Settings → Collaborators, Deploy keys, Webhooks, Secrets). Blocked for this session. |
| Claude GitHub App / Claude sessions | Keep working (installed on the repository). | None. |
| Forks | 0 forks. | None. |
| Branch protection | `main` not protected. | Optional: protect `main` after the switch. |
| Links into GitHub from the site | No `github.com/ahmedhan1/easy-german-b1` or raw links in `10_platform/public`. | None. |
| History | Paid lesson files were in the public history before the split (SEC-05). Private hides them from now on; existing clones remain. | None possible after the fact. |

## Actions minutes (last 30 days, from job start/end times)

| Workflow | Runs | Minutes |
|---|---|---|
| Check and deploy (4 shards) | 68 | 8,746 |
| Staging QA | 7 | 661 |
| Fast check | 126 | 174 |
| Others (deploy validated, voices, transcripts, arcade media, rollback, token check, worker) | 30 | ≈ 135 |
| **Total** | **231** | **≈ 9,716** |

Where the full check spends its time (run 49833886312): downloading the live books test data **59–95 min per shard**, the
tests themselves 33–43 min. About two thirds of all minutes repeat the same download.

The GitHub plan's included minutes for private repositories (Free / Pro) and the per-minute price must be confirmed in
Settings → Billing; this report does not assume a price. Any paid minutes need the owner's approval (no new recurring costs).

## Ways to fit the minutes (no change made; each needs approval)

1. **Cache the books test data between runs** – only after the repository is private (in a public repository a pull request
   from a fork can restore caches of the default branch, so paid book data must not be cached while public). Expected saving:
   most of the 59–95 min per shard.
2. **Fewer full runs**: Fast check on every push (≈ 1.4 min), the full 4-shard check only for a release candidate.
3. **A self-hosted runner** (own machine, no GitHub minutes) – needs a machine that is always on; infrastructure decision.

## Suggested order

1. Owner checks the blocked settings (collaborators, deploy keys, webhooks, secrets) and the Cloudflare Pages Git setting.
2. Disable the mirror's deploy workflows and remove its token (prevents an old copy reaching production).
3. Decide the minutes plan (budget, caching after private, fewer full runs, or a self-hosted runner).
4. Switch to private (owner). Then: anonymous `https://github.com/ahmedhan1/easy-german-b1` must answer 404; run Fast check and
   the Cloudflare token check once to confirm Actions and deploy access.
