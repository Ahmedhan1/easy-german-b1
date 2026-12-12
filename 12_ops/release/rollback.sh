#!/bin/bash
# Put production back to what was live before the release. Uses wrangler's login; prints no credential.
#   bash 12_ops/release/rollback.sh
# Live before the 2026-12-12 release (recorded; deploy_release.sh re-records them in rollback_ids.env):
#   Worker easygerman-a1  version cb621eba-f771-483e-a0b6-d0e814b8ce22
#   Pages dabeideutsch    deployment 62e9bbb9-dffe-4d66-ac52-4876b866b6d1 = commit 2adaf13b81
#   Pages easydeutsch     deployment 9eaa4f50-ee4a-489d-ab17-5b210b7d6eeb = commit 2adaf13b81
# Worker: `wrangler rollback` to the previous version (instant).
# Website: wrangler has no Pages rollback command, so the previous commit is deployed again from a clean worktree.
#   Faster alternative in the dashboard: Workers & Pages → dabeideutsch → Deployments → 62e9bbb9 → Rollback.
# Books Pages mirror (easydeutsch.pages.dev, not the books domain): dashboard rollback to 9eaa4f50 when needed.
# Database: nothing to do (the release only adds tables, which the old code ignores).
# Arcade media: nothing to do (added files in a private bucket; the old code does not serve them).
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; REPO="$(cd "$HERE/../.." && pwd)"; export CLOUDFLARE_ACCOUNT_ID=4679bb21f13d7a85e83c68ea96972c34
PREV_WORKER=cb621eba-f771-483e-a0b6-d0e814b8ce22; PREV_SITE_SHA=2adaf13b817bdf8b8a6cbab63a63677d0d1beb0e
[ -f "$HERE/rollback_ids.env" ] && . "$HERE/rollback_ids.env"
W() { npx --yes wrangler@4 "$@"; }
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
