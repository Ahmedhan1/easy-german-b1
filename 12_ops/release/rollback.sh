#!/bin/bash
# Put production back to what was live before the release. Uses wrangler's login; prints no credential.
#   bash 12_ops/release/rollback.sh
# R6, live before the R7 release (from the R6 deploy log, run 49111739813; deploy_release.sh re-records in rollback_ids.env):
#   Worker easygerman-a1  version b72d7a74-87dc-46c6-a8bc-9a0925f64199
#   Pages dabeideutsch    deployment a7ee630f… = commit 8505da8a49
#   Pages easydeutsch     deployment 03b10609…
# R7 attempt run 49243162267 (2026-12-14): books Worker 932fca8e and easydeutsch were deployed, then the job stopped at its
# time limit in the Arcade upload; dabeideutsch.com stayed on R6. The next deploy records 932fca8e as "live before".
# Before R6 (2026-12-12): Worker cb621eba-f771-483e-a0b6-d0e814b8ce22, Pages 62e9bbb9 / 9eaa4f50 = commit 2adaf13b81
# Worker: `wrangler rollback` to the previous version (instant).
# Website: wrangler has no Pages rollback command, so the previous commit is deployed again from a clean worktree.
#   Faster alternative in the dashboard: Workers & Pages → dabeideutsch → Deployments → a7ee630f → Rollback.
# Books Pages mirror (easydeutsch.pages.dev, not the books domain): dashboard rollback to 03b10609 when needed.
# Database: nothing to do (the release only adds tables, which the old code ignores).
# Arcade media: nothing to do (added files in a private bucket; the old code does not serve them).
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; REPO="$(cd "$HERE/../.." && pwd)"; export CLOUDFLARE_ACCOUNT_ID=4679bb21f13d7a85e83c68ea96972c34
PREV_WORKER=b72d7a74-87dc-46c6-a8bc-9a0925f64199; PREV_SITE_SHA=8505da8a4911f5def462f94aa6d9971936e6ac63
[ -f "$HERE/rollback_ids.env" ] && . "$HERE/rollback_ids.env"
W() { npx --yes wrangler@4.176.0 "$@"; }
rc=0
echo "books Worker → $PREV_WORKER"
(cd "$REPO/05_digital/scale" && W rollback "$PREV_WORKER" --name easygerman-a1 --message "rollback of release" -y 2>&1 | tail -2) || rc=1
echo "website → commit ${PREV_SITE_SHA:0:10}"
WT=$(mktemp -d "${TMPDIR:-/tmp}/dabei-rollback.XXXXXX")
if git -C "$REPO" worktree add -q --detach "$WT/src" "$PREV_SITE_SHA"; then
  (cd "$WT/src/10_platform" && W pages deploy --project-name dabeideutsch --branch main --commit-hash "$PREV_SITE_SHA" --commit-dirty=true 2>&1 | tail -2) || rc=1
  git -C "$REPO" worktree remove --force "$WT/src"; rmdir "$WT" 2>/dev/null
else rc=1; fi
[ $rc = 0 ] && echo "rolled back; check with: bash 12_ops/release/verify_live.sh $PREV_SITE_SHA --worker-version $PREV_WORKER (the Deployment lines must PASS; the fix checks FAIL on the old code, as expected)" \
  || echo "a rollback step failed: use the dashboard (Workers & Pages → project → Deployments → Rollback)"
exit $rc
