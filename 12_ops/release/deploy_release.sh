#!/bin/bash
# Release the tested commit to production: books Worker first (verified), then the books Pages mirror, the Arcade
# media, and the website. Stops at the first failure. Never prints or stores a credential: wrangler uses the login
# of this machine (`npx wrangler@4.176.0 login`).
#
#   bash 12_ops/release/deploy_release.sh <release-sha> [--dry-run]
#
# Guards before anything is uploaded:
#   - the release commit is on origin/claude/peaceful-hopper-z1wh4p and its deploy inputs are byte-identical to the
#     tested product commit (TESTED below), so only tested code can go out
#   - the build runs in a fresh, clean worktree of exactly that commit (never in this checkout's working tree)
#   - wrangler is logged in to the account of the projects
#   - no student was active in the last 30 minutes and no exam was handed in during the last 2 hours (read-only query);
#     override only on purpose with ALLOW_ACTIVE=1
# --dry-run builds everything and runs `wrangler deploy --dry-run`, then stops: nothing is uploaded.
set -euo pipefail
TESTED=0dc0f7c6d1d6b2258575a7c45c0d6fa86f9d8bb3          # product code that passed the release regression
BRANCH=claude/peaceful-hopper-z1wh4p
ACCOUNT=4679bb21f13d7a85e83c68ea96972c34                 # account id (not a secret): pins wrangler to this account
SHA="${1:?usage: deploy_release.sh <release-sha> [--dry-run]}"; DRY=0; [ "${2:-}" = "--dry-run" ] && DRY=1
REPO="$(cd "$(dirname "$0")/../.." && pwd)"
export CLOUDFLARE_ACCOUNT_ID="$ACCOUNT"
LOG="$REPO/12_ops/release/deploy_$(date -u +%Y%m%dT%H%M%SZ).log"
say() { echo "[$(date -u +%H:%M:%S)] $*" | tee -a "$LOG"; }
die() { say "STOP: $*"; exit 1; }
W() { npx --yes wrangler@4.176.0 "$@"; }
R() { local i; for i in 1 2 3 4 5; do W "$@" 2>/dev/null && return 0; sleep $((i * 15)); done; return 1; }   # read-only calls: retry when the API throttles (code 971)

say "release ${SHA} (dry run: $DRY); log $LOG"
# ---- prerequisites ----
for t in git python3 node npx curl; do command -v $t >/dev/null || die "$t is missing"; done
node -e 'process.exit(+process.versions.node.split(".")[0] >= 18 ? 0 : 1)' || die "Node 18 or newer is needed"
python3 -c 'import requests' 2>/dev/null || die "python3 module requests is missing (pip install requests)"
(cd "$REPO/05_digital/scale" && R deployments list --name easygerman-a1 --json >/dev/null) || die "wrangler cannot read the account (not logged in, or no access): run npx wrangler@4.176.0 login"

# ---- the exact tested code ----
cd "$REPO"; git fetch -q origin "$BRANCH"
FULL=$(git rev-parse --verify "$SHA^{commit}") || die "unknown commit $SHA"
git merge-base --is-ancestor "$FULL" FETCH_HEAD || die "$FULL is not on origin/$BRANCH"
git merge-base --is-ancestor "$TESTED" "$FULL" || die "$FULL does not contain the tested commit $TESTED"
INPUTS="05_digital/scale/src 05_digital/scale/reader 05_digital/scale/pages 05_digital/scale/patch_app.py 05_digital/scale/stage_from_kv.py 05_digital/scale/wrangler.toml 05_digital/scale/_headers 10_platform/public 10_platform/wrangler.toml 10_platform/tools/arcade_r2.sh 10_platform/arcade_media"
for p in $INPUTS; do [ "$(git rev-parse "$TESTED:$p")" = "$(git rev-parse "$FULL:$p")" ] || die "$p differs from the tested commit"; done
say "deploy inputs of $FULL are identical to the tested commit ${TESTED:0:8}"
WT=$(mktemp -d "${TMPDIR:-/tmp}/dabei-release.XXXXXX"); git worktree add -q --detach "$WT/src" "$FULL"
cleanup() { [ -d "$WT/src/05_digital/scale/dist" ] && rm -r "$WT/src/05_digital/scale/dist"; git -C "$REPO" worktree remove --force "$WT/src" 2>/dev/null || true; rmdir "$WT" 2>/dev/null || true; }
trap cleanup EXIT
cd "$WT/src"; [ -z "$(git status --porcelain)" ] || die "release worktree is not clean"
[ "$(git rev-parse HEAD)" = "$FULL" ] || die "release worktree is not at $FULL"

# ---- nobody working right now (read-only) ----
ACT=$(cd 10_platform && R d1 execute dabei --remote --json --command "SELECT (SELECT COUNT(*) FROM users WHERE last_seen > strftime('%Y-%m-%dT%H:%M:%fZ','now','-30 minutes')) a, (SELECT COUNT(*) FROM exams WHERE created > strftime('%Y-%m-%dT%H:%M:%fZ','now','-2 hours')) e" 2>/dev/null | python3 -c "import json,sys; r=json.load(sys.stdin)[0]['results'][0]; print(r['a'], r['e'])") || die "could not read activity"
say "students active in the last 30 min / exams in the last 2 h: $ACT"
[ "$ACT" = "0 0" ] || [ "${ALLOW_ACTIVE:-0}" = 1 ] || die "students are active: deploy later (or ALLOW_ACTIVE=1 after checking)"

# ---- what is live now (for the rollback) ----
PREV_W=$(cd 05_digital/scale && R deployments list --name easygerman-a1 --json | python3 -c "import json,sys; d=json.load(sys.stdin); print(d[-1]['versions'][0]['version_id'])")
PREV_S=$(R pages deployment list --project-name dabeideutsch --environment production --json | python3 -c "import json,sys; print(json.load(sys.stdin)[0]['Id'])")
PREV_B=$(R pages deployment list --project-name easydeutsch --environment production --json | python3 -c "import json,sys; print(json.load(sys.stdin)[0]['Id'])")
say "live before: Worker $PREV_W, site $PREV_S, easydeutsch $PREV_B"
PREV_SHA=$(R pages deployment list --project-name dabeideutsch --environment production --json | python3 -c "import json,sys; print(json.load(sys.stdin)[0]['Source'])")
PREV_SITE_SHA=$(git rev-parse --verify "$PREV_SHA^{commit}" 2>/dev/null) || die "the live site commit $PREV_SHA is not in this repository: no clean rollback path"
printf 'PREV_WORKER=%s\nPREV_SITE_DEPLOYMENT=%s\nPREV_SITE_SHA=%s\nPREV_BOOKS_PAGES_DEPLOYMENT=%s\nRELEASE=%s\n' "$PREV_W" "$PREV_S" "$PREV_SITE_SHA" "$PREV_B" "$FULL" > "$REPO/12_ops/release/rollback_ids.env"

I18N_CHANGED=$(git diff --name-only "$PREV_SITE_SHA" "$FULL" -- 05_digital/scale/i18n | wc -l)
[ "$I18N_CHANGED" = 0 ] || [ "${UPLOAD_I18N:-0}" = 1 ] || die "05_digital/scale/i18n changed since the live commit ($I18N_CHANGED files): run again with UPLOAD_I18N=1"
say "explanations/Grammar Compass/videos: $I18N_CHANGED source files changed since the live commit (upload: ${UPLOAD_I18N:-0})"

# ---- 1. books: build ----
say "1/7 books: build dist from the live book store (read-only) with this commit's patches"
(cd 05_digital/scale && python3 stage_from_kv.py) 2>&1 | tail -1 | tee -a "$LOG"
D=05_digital/scale/dist
[ "$(find $D -name index.html -o -name book-data.js | wc -l)" = 0 ] || die "dist contains book pages or book data"
for f in $D/band*/app.js; do grep -q 'S._who' "$f" && grep -qF 'before_watch || []' "$f" || die "$f is not patched"; done
# book voices, as the CI deploy (deploy.yml): the latest "Book voices" run in the private bucket; none stored = platform voice
VD=$D/_dabei/v; mkdir -p "$VD"
if W r2 object get dabei-uploads/build/book-voice/index.json --file "$WT/bv.json" --remote >/dev/null 2>&1 && python3 -c 'import json,sys; json.load(open(sys.argv[1]))' "$WT/bv.json" 2>/dev/null; then
  for b in $(python3 -c "import json,sys; print(' '.join(json.load(open(sys.argv[1]))['bands']))" "$WT/bv.json"); do
    R r2 object get "dabei-uploads/build/book-voice/$b.tgz" --file "$WT/$b.tgz" --remote >/dev/null && tar -xzf "$WT/$b.tgz" -C "$VD" && rm "$WT/$b.tgz" || die "book voices of $b could not be fetched"
  done; say "book voices: $(ls "$VD" | wc -l) files"
else say "book voices: none stored in the bucket (books use the platform voice, as live today)"; fi
say "dist: $(find $D -type f | wc -l) files, every book app patched, no book pages or data"
if [ "$DRY" = 1 ]; then (cd 05_digital/scale && W deploy --dry-run 2>&1 | tail -3 | tee -a "$LOG"); say "dry run complete: nothing uploaded"; exit 0; fi

# ---- 2. books Worker ----
# explanations / Grammar Compass / videos (dabei:* content keys): the CI deploy uploads them; here only on request,
# because 05_digital/scale/i18n is unchanged since the live commit (check: git diff --stat <live sha> <release> -- 05_digital/scale/i18n)
if [ "${UPLOAD_I18N:-0}" = 1 ]; then
  say "2/7 explanations, Grammar Compass, videos (UPLOAD_I18N=1)"
  (cd 05_digital/scale/i18n && python3 build_i18n.py --books "$WT/bk" --fetch --upload 2>&1 | tail -2 | tee -a "$LOG") || die "i18n upload failed (nothing deployed yet)"
else say "2/7 i18n upload skipped ($I18N_CHANGED files of 05_digital/scale/i18n changed since the live commit)"; fi
say "2/7 books Worker (easygerman-a1)"
OUT=$(cd 05_digital/scale && W deploy 2>&1) || { echo "$OUT" | tail -15 | tee -a "$LOG"; die "Worker deploy failed: production unchanged"; }
echo "$OUT" | grep -E 'Uploaded|Deployed|Current Version ID|assets' | tee -a "$LOG"
NEW_W=$(sed -n 's/.*Current Version ID: \([0-9a-f-]*\).*/\1/p' <<<"$OUT" | head -1)
[ -n "$NEW_W" ] && [ "$NEW_W" != "$PREV_W" ] || die "no new Worker version reported"
say "books Worker version $NEW_W; checking it live"
sleep 20
if ! bash "$REPO/12_ops/release/verify_live.sh" "$FULL" --books-only --worker-version "$NEW_W" 2>&1 | tee -a "$LOG"; then
  say "books checks failed: rolling the Worker back to $PREV_W"
  (cd 05_digital/scale && W rollback "$PREV_W" --name easygerman-a1 --message "release check failed" -y >/dev/null 2>&1) || say "ROLLBACK FAILED: run bash 12_ops/release/rollback.sh"
  die "books checks failed; Worker rolled back to $PREV_W; the website was not touched"
fi

# ---- 3. books Pages mirror (easydeutsch.pages.dev) ----
say "3/7 books Pages mirror (easydeutsch)"
(cd 05_digital/scale/pages && cp _worker.js _routes.json ../dist/ && W pages deploy ../dist --project-name easydeutsch --branch main --commit-hash "$FULL" --commit-dirty=true 2>&1 | tail -2 | tee -a "$LOG") || die "easydeutsch deploy failed (Worker $NEW_W is live; site unchanged)"

# ---- 4. Arcade media (private bucket, only changed files) ----
say "4/7 Arcade media (private bucket dabei-uploads, changed files only)"
(cd 10_platform && python3 tools/arcade_r2_sync.py upload 2>&1 | tail -8 | tee -a "$LOG" && python3 tools/arcade_r2_sync.py verify 2>&1 | tail -4 | tee -a "$LOG") || die "Arcade files not all verified in the bucket (books are live; site unchanged; run the upload again: it resumes)"

# ---- 5. website ----
say "5/7 website (dabeideutsch)"
(cd 10_platform && W pages deploy --project-name dabeideutsch --branch main --commit-hash "$FULL" --commit-dirty=true 2>&1 | tail -2 | tee -a "$LOG") || die "website deploy failed (books are live; site unchanged)"
sleep 20

# ---- 6. live checks (deploy, fixed defects, pages, refusals, headers) ----
say "6/7 live checks"
if ! bash "$REPO/12_ops/release/verify_live.sh" "$FULL" --worker-version "$NEW_W" 2>&1 | tee -a "$LOG"; then
  say "live checks failed once: second try in 60 s (edge caches)"; sleep 60
  if ! bash "$REPO/12_ops/release/verify_live.sh" "$FULL" --worker-version "$NEW_W" 2>&1 | tee -a "$LOG"; then
    if [ "${NO_AUTO_ROLLBACK:-0}" = 1 ]; then die "LIVE CHECKS FAILED (NO_AUTO_ROLLBACK=1): decide now; rollback: bash 12_ops/release/rollback.sh"; fi
    say "LIVE CHECKS FAILED twice: rolling back Worker and website"
    bash "$REPO/12_ops/release/rollback.sh" 2>&1 | tee -a "$LOG" || say "ROLLBACK STEP FAILED: use the dashboard (see rollback.sh)"
    die "release rolled back after failed live checks"
  fi
fi
say "deploy checks passed: Worker $NEW_W, Pages at ${FULL:0:7}"

# ---- 7. behaviour with test accounts (books 11-16, writing, isolation, offline sync, shared browser, words, UI-15) ----
if [ -n "${LIC_A:-}" ] && [ -n "${LIC_B:-}" ]; then
  say "7/7 behaviour checks with the test licences (their book data is saved first and put back afterwards)"
  set +e; node "$REPO/12_ops/release/live_behaviour.cjs" 2>&1 | tee -a "$LOG"; rc=${PIPESTATUS[0]}; set -e
  case $rc in
    0) say "RELEASE LIVE: every live check passed (Worker $NEW_W, Pages ${FULL:0:7})";;
    2) say "RELEASE LIVE: every live check passed apart from KNOWN pre-existing defects listed above (not regressions)";;
    *) say "BEHAVIOUR CHECKS FAILED: see FAIL lines. Data isolation (another student sees A's text/words) or a failed fixed defect = critical → bash 12_ops/release/rollback.sh"; exit 1;;
  esac
else
  say "deployed and deploy checks passed; NOT yet verified with test accounts: run LIC_A=… LIC_B=… node 12_ops/release/live_behaviour.cjs before calling the release live"
fi
