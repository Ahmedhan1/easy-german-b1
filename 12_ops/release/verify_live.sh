#!/bin/bash
# Read-only checks of production after a release. No login, no writes, prints no credentials.
#   bash 12_ops/release/verify_live.sh <full-sha> [--books-only] [--worker-version <id>]
# --books-only     after the books Worker step: books checks only (the website is not deployed yet)
# --site-only      website only, whatever commit the books are on (platform-production.yml)
# --worker-version the version id wrangler printed for the Worker deploy; checked to be live at 100 %
# Needs: curl, python3, npx (wrangler@4.176.0 with a valid login, only to read the deployment lists).
# Exit code 0 only when every check passed.
set -uo pipefail
SHA="${1:?usage: verify_live.sh <full-sha> [--books-only] [--worker-version <id>]}"; shift
BOOKS_ONLY=0; SITE_ONLY=0; WVER=""
while [ $# -gt 0 ]; do case "$1" in --books-only) BOOKS_ONLY=1; shift;; --site-only) SITE_ONLY=1; shift;; --worker-version) WVER="$2"; shift 2;; *) echo "unknown option $1"; exit 2;; esac; done
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
SITE="${SITE:-https://dabeideutsch.com}" BOOKS="${BOOKS:-https://books.dabeideutsch.com}"   # overridable only to try the checks on a local copy
pass=0; fail=0
ok() { if [ "$2" = 1 ]; then pass=$((pass+1)); echo "PASS $1${3:+ — $3}"; else fail=$((fail+1)); echo "FAIL $1${3:+ — $3}"; fi; }
R() { local i; for i in 1 2 3 4 5; do npx --yes wrangler@4.176.0 "$@" 2>/dev/null && return 0; sleep $((i * 15)); done; return 1; }   # read-only; retries when the API throttles
yes_if() { "$@" >/dev/null 2>&1 && echo 1 || echo 0; }
code() { curl -s -L -o /dev/null -w '%{http_code}' --max-time 25 "$1"; }
get() { curl -s -L --max-time 25 ${BOOKS_COOKIE:+-b "$BOOKS_COOKIE"} "$1"; }   # BOOKS_COOKIE: local copy only (there the book apps need a licence)
refused() { [[ "$(curl -s -o /dev/null -w '%{http_code}' --max-time 25 "$1")" =~ ^(401|403)$ ]] && echo 1 || echo 0; }
echo "# live checks $(date -u +%FT%TZ) for ${SHA:0:12}"

# ---- deployed versions (read with wrangler, so no token is handled here); NO_DEPLOY_LIST=1 skips them on a local copy ----
if [ "${NO_DEPLOY_LIST:-0}" != 1 ] && [ "$SITE_ONLY" = 0 ]; then
wl=$(cd "$ROOT/05_digital/scale" && R deployments list --name easygerman-a1 --json)
live=$(python3 -c "import json,sys; d=json.loads(sys.argv[1]); x=d[-1]; print(' '.join(f\"{v['version_id']}@{v['percentage']}\" for v in x['versions']), x['created_on'][:19])" "$wl" 2>/dev/null)
echo "books Worker live: ${live:-unreadable}"
if [ -n "$WVER" ]; then ok "books Worker: version $WVER is live at 100 %" $([[ "$live" == "$WVER@100"* ]] && echo 1 || echo 0) "$live"; fi
pages_sha() { (cd "$ROOT" && R pages deployment list --project-name "$1" --environment production --json) | python3 -c "import json,sys; d=json.load(sys.stdin); print(d[0]['Source'], d[0]['Id'])" 2>/dev/null; }
projects=""; [ "$BOOKS_ONLY" = 1 ] || projects="easydeutsch dabeideutsch"   # the Pages mirror is deployed after the Worker check
for p in $projects; do s=$(pages_sha "$p"); ok "Pages $p: production deployment is commit ${SHA:0:7}" $([[ "$s" == "${SHA:0:7} "* ]] && echo 1 || echo 0) "$s"; done
fi

# ---- books (Worker): fixed defects checked by what production serves ----
if [ "$SITE_ONLY" = 0 ]; then
c=$(code "$BOOKS/"); ok "books home answers" $([ "$c" = 200 ] && echo 1 || echo 0) "$c"
h=$(curl -s -D - -o /dev/null --max-time 25 "$BOOKS/"); ok "SEC-04: books HTML carries a Content-Security-Policy" $(grep -qi '^content-security-policy' <<<"$h" && echo 1 || echo 0)
ok "books /api/progress refuses a visitor" $(refused "$BOOKS/api/progress?band=1")
ok "books /api/words refuses a visitor" $(refused "$BOOKS/api/words")
av() { sed -n "s/.*\"$1\": \"\([0-9a-f]*\)\".*/\1/p" "$ROOT/05_digital/scale/src/assetv.js"; }
V=$(av patch_app.py)
ok "DEP-05: the release knows its book-app version" $([ -n "$V" ] && echo 1 || echo 0) "$V"
# books.dabeideutsch.com is the Pages mirror easydeutsch: it serves these files itself and is deployed AFTER the Worker.
# Right after the Worker step (--books-only) the files are read from the Worker's own address; afterwards via the mirror.
WORKER_URL="${WORKER_URL:-https://easygerman-a1.gymio-lic.workers.dev}"; FILES="$BOOKS"; [ "$BOOKS_ONLY" = 1 ] && FILES="$WORKER_URL"
echo "book files read from: $FILES"
for b in 2 11 13 16; do js=$(get "$FILES/band$b/app.js?v=$V")
  ok "SYNC-01: band $b app.js parks another student's copy (owner tag)" $(grep -q 'S._who' <<<"$js" && echo 1 || echo 0)
  ok "BOOK-03: band $b app.js has the Start-tab fix" $(grep -qF 'before_watch || []' <<<"$js" && echo 1 || echo 0)
  ok "SYNC-02: band $b app.js pushes when the connection returns" $(grep -q 'addEventListener("online"' <<<"$js" && echo 1 || echo 0); done
js=$(get "$FILES/band1/app.js?v=$V"); ok "CNT-01: band 1 app.js grades a numbered order" $(grep -qF 'const nums = $$(".built .chip", item)' <<<"$js" && echo 1 || echo 0)
for f in kursbuch.js reader.js; do v=$(av "$f"); js=$(get "$FILES/_dabei/$f?v=$v")
  ok "SYNC-01: $f keeps course-book answers / words per student" $(grep -qF '":who"' <<<"$js" && echo 1 || echo 0); done

fi

if [ "$BOOKS_ONLY" = 0 ]; then
  # ---- website ----
  for u in / /app/ /admin/ /account/ /shop/ /test/ /contact /robots.txt /sitemap.xml; do c=$(code "$SITE$u"); ok "site $u answers" $([ "$c" = 200 ] && echo 1 || echo 0) "$c"; done
  ok "site /api/me refuses a visitor" $(refused "$SITE/api/me")
  ok "site /api/admin/students refuses a visitor" $(refused "$SITE/api/admin/students")
  ok "site /api/admin/settings refuses a visitor" $(refused "$SITE/api/admin/settings")
  app=$(get "$SITE/app/"); lv=$(grep -o 'learn\.js?v=[0-9a-f]*' <<<"$app" | head -1)
  # the pages of platform/ are built from src/web, their scripts are in /build/; what was looked for in the old source is tested there
  new() { grep -q '/build/' <<<"$1"; }
  if ! new "$app"; then js=$(get "$SITE/app/$lv"); ok "UI-15: learn.js offers «add words» only for loadable lists and reports the result" $(grep -q 'starterNone' <<<"$js" && grep -q 'LV.filter((l) => ((F0' <<<"$js" && echo 1 || echo 0) "$lv"; fi
  adm=$(get "$SITE/admin/"); if new "$adm"; then ok "admin is the new page and asks search engines to stay away" $(grep -q 'noindex' <<<"$adm" && echo 1 || echo 0); else ok "PERF-04: admin names only newly added fields" $(grep -q 'PERF-04' <<<"$adm" && ! grep -q 'f.labels && f.labels.length' <<<"$adm" && echo 1 || echo 0)
  ok "A11Y-09/10: admin names its fields" $(grep -q 'const nameField' <<<"$adm" && echo 1 || echo 0); fi
  # SEC-08: «sign out on all devices» exists (a visitor gets 401, the old code has no such route) and the account page offers it
  c=$(curl -s -o /dev/null -w '%{http_code}' --max-time 25 -X POST -H 'content-type: application/json' -d '{}' "$SITE/api/auth/logout-all"); ok "SEC-08: /api/auth/logout-all exists and refuses a visitor" $([ "$c" = 401 ] && echo 1 || echo 0) "$c"
  av2=$(grep -o 'app\.js?v=[0-9a-f]*' <<<"$app" | head -1); new "$app" || { js=$(get "$SITE/app/$av2"); ok "SEC-08: the account page offers «sign out on all devices»" $(grep -q 'acctOutAll' <<<"$js" && echo 1 || echo 0) "$av2"; }
  acc=$(get "$SITE/account/"); new "$acc" || ok "PERF-03: the account page loads Turnstile only for registration" $(grep -q 'regTs' <<<"$acc" && echo 1 || echo 0)
  h=$(curl -s -D - -o /dev/null --max-time 25 "$SITE/"); for x in strict-transport-security x-content-type-options content-security-policy; do ok "site header $x" $(grep -qi "^$x" <<<"$h" && echo 1 || echo 0); done
fi
echo; echo "$pass passed, $fail failed"; [ "$fail" = 0 ]
