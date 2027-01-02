#!/usr/bin/env bash
# One command for the whole check: a fresh local copy of the site + the books, every test, one report.
#   CLOUDFLARE_API_TOKEN=... bash 12_ops/check/full_check.sh            # everything
#   bash 12_ops/check/full_check.sh --only "audit2 synctest"            # some tests
#   bash 12_ops/check/full_check.sh --no-books                          # site tests only (no token needed)
#   CLOUDFLARE_API_TOKEN=... bash 12_ops/check/full_check.sh --books-only   # only the suites that need the books (for a release of the books alone)
#   bash 12_ops/check/full_check.sh --hold                             # set up, start the servers and keep them up (qa/run.sh)
#   bash 12_ops/check/full_check.sh --shard 2/4                         # every 4th test from the 2nd (parallel CI jobs; all shards = all tests)
#   SITE=platform bash 12_ops/check/full_check.sh --no-books            # the same tests against the new Worker (platform/)
# Reads the live books KV (read-only) for the test data; writes only to the LOCAL copy (.wrangler/state).
# Book content goes to a temp folder that is deleted at the end, also on Ctrl-C or failure.
# Report: 12_ops/check/report/summary.md (+ one log per test). Exit code 0 only when every test passed.
set -uo pipefail
{ # read the whole script before running it (safe if the file changes during the long run)
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; PLAT="$ROOT/10_platform"; SCALE="$ROOT/05_digital/scale"
REPORT="${REPORT_DIR:-$ROOT/12_ops/check/report}"; WORK="$(mktemp -d)"; STATE="$PLAT/.wrangler/state"
ONLY=""; BOOKS=1; BOOKS_ONLY=0; SHARD=""; HOLD=0; WR="npx --yes wrangler@4.176.0"
while [ $# -gt 0 ]; do case "$1" in --only) ONLY="$2"; shift 2;; --no-books) BOOKS=0; shift;; --books-only) BOOKS_ONLY=1; shift;; --shard) SHARD="$2"; shift 2;; --hold) HOLD=1; shift;; *) echo "unknown option $1"; exit 2;; esac; done
[ "$BOOKS$BOOKS_ONLY" = 01 ] && { echo "--no-books and --books-only exclude each other"; exit 2; }
[ "$BOOKS" = 1 ] && [ -z "${CLOUDFLARE_API_TOKEN:-}" ] && { echo "CLOUDFLARE_API_TOKEN is needed for the book tests (or use --no-books)"; exit 2; }
rm -rf "$REPORT"; mkdir -p "$REPORT/logs" "$REPORT/files"
PIDS=(); MADE_DIST=0
cleanup() {
  for p in "${PIDS[@]}"; do kill -- "-$p" 2>/dev/null || kill "$p" 2>/dev/null; done
  rm -rf "$WORK"; [ "$MADE_DIST" = 1 ] && rm -rf "$SCALE/dist"
  # the local KV copy held book pages for the tests: remove it again (licences/progress stay in D1, which is local test data)
  [ "$BOOKS" = 1 ] && rm -rf "$STATE/v3/kv"
}
trap cleanup EXIT; trap 'exit 130' INT TERM
log() { echo "[$(date +%H:%M:%S)] $*"; }
wait_up() { for _ in $(seq 1 120); do curl -s -o /dev/null "$1" && return 0; sleep 1; done; log "NOT STARTED: $1"; return 1; }
start() { local name="$1" dir="$2"; shift 2; (cd "$dir" && exec setsid "$@" >"$REPORT/logs/server_$name.log" 2>&1) & PIDS+=($!); }

# ---- 1. local setup ------------------------------------------------------------------------------
[ -f "$PLAT/.dev.vars" ] || printf 'SECRET=local-only-secret-at-least-24-characters-long\nADMIN_PASSWORD=local-test-pass-123\nAI_MOCK=1\nMAIL_MOCK=1\nGOOGLE_MOCK=1\n' > "$PLAT/.dev.vars"
grep -q '^GOOGLE_MOCK=' "$PLAT/.dev.vars" || echo 'GOOGLE_MOCK=1' >> "$PLAT/.dev.vars"   # Google sign-in tests (onboarding, examattempt); only answers on 127.0.0.1/localhost
# the older suites open any lesson: students they enrol get the documented exemption; the mastery tests (course*.js, mastery.js)
# enrol with course_gate and run under the real 80 % rules. Only honoured together with AI_MOCK, never in production.
grep -q '^COURSE_TEST_EXEMPT=' "$PLAT/.dev.vars" || echo 'COURSE_TEST_EXEMPT=1' >> "$PLAT/.dev.vars"
# an invented bank account, so that buyers abroad can be tested up to the transfer (global_checkout.js, api_rest.js)
grep -q '^USD_BANK_JSON=' "$PLAT/.dev.vars" || echo 'USD_BANK_JSON={"bank":"Test Bank","beneficiary":"Test Person","swift":"TESTEGCX","account":"1234567890123","iban":"EG270000000000001234567890123"}' >> "$PLAT/.dev.vars"
[ -f "$SCALE/.dev.vars" ] || printf 'SECRET=local-only-secret-at-least-24-characters-long\nADMIN_PASSWORD=local-test-pass-123\nMAIN_URL=http://127.0.0.1:8788\nCANONICAL_HOST=\n' > "$SCALE/.dev.vars"
log "database: schema + migrations"
python3 "$PLAT/tools/bootstrap_local.py" >>"$REPORT/logs/setup.log" 2>&1 || { log "Local D1 setup failed"; exit 1; }
# the articles of the daily reading (tests/magazine.js, tests/e2e_platform.mjs), as tools/mag_load.py brings them to the site
(cd "$PLAT" && python3 tools/mag_load.py > "$WORK/mag.sql" && $WR d1 execute dabei --local --file "$WORK/mag.sql" >>"$REPORT/logs/setup.log" 2>&1) || { log "MAGAZINE TEXTS NOT LOADED"; exit 1; }
if [ "$BOOKS" = 1 ]; then
  # downloads from the live books are kept for 20 h in a private folder outside the repository (DABEI_KV_CACHE= to switch off)
  export DABEI_KV_CACHE="${DABEI_KV_CACHE-$HOME/.cache/dabei-kv}"
  log "test data from the live books (read-only${DABEI_KV_CACHE:+, download cache $DABEI_KV_CACHE})"
  python3 "$ROOT/12_ops/check/seed_test_data.py" "$WORK" >"$REPORT/logs/seed.log" 2>&1 || { cp "$WORK/coverage.md" "$REPORT/logs/" 2>/dev/null; tail -20 "$REPORT/logs/seed.log"; log "SEED FAILED"; exit 1; }
  cp "$WORK/i18n_build.log" "$WORK/coverage.md" "$REPORT/logs/" 2>/dev/null
  (cd "$PLAT" && $WR kv bulk put "$WORK/kv_books.json" --namespace-id 300c649da8424f6e86522549cb0b89f4 --local --persist-to "$STATE" >>"$REPORT/logs/setup.log" 2>&1) || { log "KV PUT FAILED"; exit 1; }
  (cd "$PLAT" && $WR kv bulk put "$WORK/kv_lic.json" --namespace-id 17a4d70090de4f6ebdebd0bcf622b5d2 --local --persist-to "$STATE" >>"$REPORT/logs/setup.log" 2>&1) || { log "KV PUT FAILED (licence)"; exit 1; }
  if [ ! -d "$SCALE/dist" ]; then cp -r "$WORK/dist" "$SCALE/dist"; MADE_DIST=1; else log "using the existing 05_digital/scale/dist (reader files and patched book apps refreshed)"; cp -r "$WORK/dist/." "$SCALE/dist/"; fi   # a stale band app.js would test an old patch_app (TST-07)
fi

# PDF shop (tests/shop.js): a manifest that lists every book and a small test PDF for each, in the LOCAL bucket only
python3 -c "import json; json.dump({'bands':[{'band':n,'code':'test','pages':3,'bytes':3193,'sha256':'-','chapters':1} for n in [*range(1,17),*range(21,28)]],'failed':[]}, open('$WORK/pdf_manifest.json','w'))"
(cd "$PLAT" && $WR r2 object put dabei-uploads/pdf/manifest.json --file "$WORK/pdf_manifest.json" --content-type application/json --local --persist-to "$STATE" >>"$REPORT/logs/setup.log" 2>&1
  for n in 1 2 3 4 5 21; do $WR r2 object put "dabei-uploads/pdf/band$n.pdf" --file tests/fixtures/test.pdf --content-type application/pdf --local --persist-to "$STATE" >>"$REPORT/logs/setup.log" 2>&1; done) || log "local PDF files for the shop test could not be put"

# Dabei Arcade (tests/arcade_*.js): the built chapter files into the LOCAL private bucket, as the deploy puts them in R2
# only what the tests open: Last 60 chapter 1, LIE OR DIE stage 1 and the stage/key files of all 35 stages (the deploy uploads everything)
(cd "$PLAT" && ARCADE_ONLY='^(last60/|germanlife/|lieordie/(s0101/|index\.json|s[0-9]{4}/(key|stage)\.json))' PERSIST="$STATE" bash tools/arcade_r2.sh --local >>"$REPORT/logs/setup.log" 2>&1) || log "local Arcade files could not be put into the local bucket (see logs/setup.log)"

# ---- 2. servers ------------------------------------------------------------------------------------
log "starting servers"
if [ "${SITE:-pages}" = platform ]; then
  (cd "$ROOT/platform" && bun install --frozen-lockfile && bun run build) >>"$REPORT/logs/setup.log" 2>&1 || { log "platform build failed (see logs/setup.log)"; exit 1; }
  start site "$ROOT/platform" env PORT=8788 bun scripts/start-local.ts
  export NODE_OPTIONS="${NODE_OPTIONS:-} --require $ROOT/12_ops/check/suite_setup.cjs"   # for the suites, not for the server
else
  start site "$PLAT" $WR pages dev --port 8788 --ip 127.0.0.1 --inspector-port 9231
fi
# both servers use the same local state: start the books Worker only once the site is up (opening the SQLite files at
# the same moment made the second one fail now and then); one retry if it still does not come up
wait_up http://127.0.0.1:8788/ || exit 1
if [ "$BOOKS" = 1 ]; then
  start books "$SCALE" $WR dev --port 8797 --ip 127.0.0.1 --inspector-port 9232 --local --persist-to "$STATE"
  start static "$WORK/static" python3 -m http.server 8799 --bind 127.0.0.1
fi
wait_up http://127.0.0.1:8788/ || exit 1
if [ "$BOOKS" = 1 ]; then
  if ! wait_up http://127.0.0.1:8797/; then log "books Worker: second try"; start books2 "$SCALE" $WR dev --port 8797 --ip 127.0.0.1 --inspector-port 9233 --local --persist-to "$STATE"; wait_up http://127.0.0.1:8797/ || exit 1; fi
  wait_up http://127.0.0.1:8799/band21/ || exit 1
fi
(cd "$PLAT" && python3 tools/learn_split.py >"$REPORT/logs/learn_split.log" 2>&1 && git -C "$ROOT" diff --quiet -- 10_platform/public/learn/lv) || log "learn_split: the per-level files were out of date – run python3 tools/learn_split.py and commit"
(cd "$PLAT" && python3 tools/hw_plan.py >"$REPORT/logs/hw_plan.log" 2>&1 && git -C "$ROOT" diff --quiet -- 10_platform/public/learn/hwplan.json) || log "hw_plan: the weekly homework plan was out of date – run python3 tools/hw_plan.py and commit"
(cd "$PLAT" && node tests/fixture.js >"$REPORT/logs/fixture.log" 2>&1) || log "fixture.js reported a problem (see logs/fixture.log)"
# --hold: set up and keep the local servers running for manual or qa/ journeys (qa/run.sh); Ctrl-C/TERM cleans up as usual
if [ "$HOLD" = 1 ]; then log "servers ready (site :8788; books :8797 and static :8799 unless --no-books); --hold: waiting until stopped"; touch "$REPORT/READY"; while :; do sleep 3600 & wait $!; done; fi

# ---- 3. tests: name | minutes | needs books | pass rule -------------------------------------------
# rules: count = "N passed, 0 failed"; nf = NO FAILURES; ni = NO ISSUES; js = "JS ERRORS: none"; ok = only OK lines;
#        exit = exit code 0 and no FAIL line, for suites without a count
TESTS="notes.js|5|0|count book_two_devices.mjs|2|0|count book_scenes.mjs|30|0|count official_result.js|5|0|count screenreader.js|10|0|count daily.js|5|0|count  trainer_book.js|10|0|count student_file.js|5|0|count aikeys_unit.mjs|3|0|count assetstamp.mjs|1|0|count publicsync.mjs|2|0|count audio_refs.mjs|2|0|count books_clean.mjs|5|0|count levellocks.js|10|0|count audit97b.js|15|1|count books_lang.js|5|1|count books_b2lang.js|5|1|count flow97c.js|15|1|count adminmobile.js|10|0|count audit97.js|15|0|count mobile.js|15|0|count langmix.js|10|0|count mockexam.js|10|0|count plancard.js|10|0|count cls.js|5|0|count a11y.js|10|0|count typecheck.mjs|5|0|count levelexam.js|10|0|count homework.js|10|0|count books_unit.mjs|3|0|count entitlements.js|10|0|count subscribe.js|10|0|count adminstudents.js|10|0|count trialui.js|10|1|count roles.js|20|0|count perms.js|20|0|count keys.js|10|0|count
qa_regress.js|15|0|count uifixes.js|10|0|count sessions.js|5|0|count hw_integrity.js|5|0|count booking_atomic.js|5|0|count examattempt.js|10|0|count onboarding.js|10|0|count examui.js|10|0|count mailtest.js|15|0|count e2e3.js|20|0|js e2e4.js|20|0|js trial.js|10|0|js coach.js|10|0|js
critical.js|5|0|count d1_budget.js|5|0|count icons.mjs|5|0|count access.js|5|0|count desk.js|5|0|count students_page.js|5|0|count family.js|5|0|count times.js|5|0|count renew.js|5|0|count audit35.js|5|0|count save_retry.js|5|0|count outage.js|5|0|count placement_keep.js|5|0|count placement_runs.js|5|0|count admin_walk.js|5|0|count langsw.js|10|0|ok learn.js|10|0|count learn2.js|15|0|count course.js|5|0|count mastery.js|5|0|count reading.js|5|0|count reading_pipeline.js|5|0|count placement_score.js|5|0|count shop.js|10|0|count seo.js|5|0|count captest.js|15|0|js clickall.js@1/10|20|0|nf clickall.js@2/10|20|0|nf clickall.js@3/10|20|0|nf clickall.js@4/10|20|0|nf clickall.js@5/10|20|0|nf clickall.js@6/10|20|0|nf clickall.js@7/10|20|0|nf clickall.js@8/10|20|0|nf clickall.js@9/10|20|0|nf clickall.js@10/10|20|0|nf tour.js|20|0|nf audit2.js|60|0|ni
arcade_api.js|10|0|count arcade_admin.js|5|0|count arcade_play.js|15|0|count sternpost.js|5|0|count drache.js|10|0|count chronicle.js|5|0|count krone.js|5|0|count lod_play.js|20|0|count lod_all.js|10|0|count lod_content.js|2|0|count life_api.js|10|0|count life_s01e02.js|10|0|count life_s01e03.js|10|0|count life_s01e04.js|10|0|count life_s01e05.js|10|0|count life_s02e01.js|10|0|count life_s02e02.js|10|0|count life_s02e03.js|10|0|count life_s02e04.js|10|0|count life_s02e05.js|10|0|count life_s03e01.js|10|0|count life_s03e02.js|10|0|count life_s03e03.js|10|0|count life_s03e04.js|10|0|count life_s03e05.js|10|0|count life_s04e01.js|10|0|count life_s04e02.js|10|0|count life_s04e03.js|10|0|count life_s04e04.js|10|0|count life_s04e05.js|10|0|count life_s05e01.js|10|0|count life_s05e02.js|10|0|count life_s05e03.js|10|0|count life_s05e04.js|10|0|count life_s05e05.js|10|0|count life_s06e01.js|10|0|count life_s06e02.js|10|0|count life_s06e03.js|10|0|count life_s06e04.js|10|0|count life_s06e05.js|10|0|count life_s07e01.js|10|0|count life_s07e02.js|10|0|count life_s07e03.js|10|0|count life_s07e04.js|10|0|count life_s07e05.js|10|0|count life_play.js|15|0|count l60_chapters.js|25|0|count l60_play.js|15|0|count mobile_app.js|8|0|count appnav.js|10|0|count plan_access.js|10|0|count hire.js|10|0|count interview.js|10|0|count interview_perm.js|5|0|count interview_live.js|30|0|count kurier_play.js|15|0|count ds_sweep.js|15|0|count admin_pq.js|10|0|count public_pq.js|5|0|count lang_crawl.js|20|0|count
apisweep.js|10|1|count pagesweep.js@1/5|20|0|count pagesweep.js@2/5|20|0|count pagesweep.js@3/5|20|0|count pagesweep.js@4/5|20|0|count pagesweep.js@5/5|20|0|count synctest.js|5|1|count booksso.js|15|1|count bookvideos.js|15|1|count  bookshadow.js|10|1|count continue.js|15|1|count words.js|15|1|count kursbuch.js|10|1|count booksui.js|15|1|count bookwriting.js|20|1|count"
TESTS+=" magazine.js|5|0|count ivchat_lab.js|5|0|count"
# until December 2026 these were only ever started by hand
TESTS+=" plan_locks.js|15|0|count hw_in_lesson.js|5|0|count account_recovery.js|5|0|count api_rest.js|5|0|count arcade_active.js|10|0|count backspot.js|5|0|count book_sync_retry.js|5|0|count bookanswers.js|2|0|count
bots.js|5|0|count c1book.js|10|0|count cf_unit.mjs|1|0|count coach_guide.js|5|0|count crawl_app.js|10|0|count everybutton.js|15|0|exit exam_forms.js|5|0|count exam_gate.js|1|0|count
first_day.js|5|0|count global_checkout.js|5|0|exit gram_extra.js|5|0|count handin_bar.js|5|0|exit heads.js|1|0|count homework_receipts.js|5|0|exit indexnow_unit.mjs|1|0|count interview_local.js|5|0|exit kids.js|10|0|count
kids_all.js@1/5|20|0|exit kids_all.js@2/5|20|0|exit kids_all.js@3/5|20|0|exit kids_all.js@4/5|20|0|exit kids_all.js@5/5|20|0|exit learn_images.mjs|1|0|count leave_fast.js|15|0|count lesson_videos.js|5|0|count
liverec.js|5|0|count market_plan.js|5|0|exit marking.js|5|0|count migrations_replay.mjs|2|0|count coach_log.js|5|0|count save_quiet.js|5|0|count mini_lesson.js|5|0|exit mixtext.mjs|1|0|count offline_ui.js|5|0|exit optorder.js|2|0|count
parent_weekly.js|5|0|exit placed.js|5|0|count plan_counts.mjs|2|0|exit plan_day_one.js|10|0|count plan_full.js|2|0|count practice.js|5|0|exit query_plans.mjs|2|0|count quiz_marking.mjs|2|0|exit
quiz_version.js|5|0|exit reading_collect.mjs|2|0|exit rec_leave.js|5|0|count social.js|5|0|count speech_controls.js|5|0|exit speech_fallback.mjs|2|0|exit squeezed.js|5|0|count trainer_progress.js|5|0|count
uiux.js@1/5|40|0|count uiux.js@2/5|40|0|count uiux.js@3/5|40|0|count uiux.js@4/5|40|0|count uiux.js@5/5|40|0|count"
# the browser tests of the new platform itself, which only exist there
[ "${SITE:-pages}" = platform ] && TESTS+=" e2e_platform.mjs@1/3|10|0|count e2e_platform.mjs@2/3|10|0|count e2e_platform.mjs@3/3|10|0|count"
judge() { local rule="$1" f="$2" code="$3"
  grep -q '^NEW SITE NOT TESTED' "$f" && return 1   # suite_setup.cjs: a script of the new site was missing, the old view was shown
  case "$rule" in
    count) grep -Eq '^[0-9]+ passed, 0 failed' "$f" ;;
    nf) grep -q 'NO FAILURES' "$f" ;;
    ni) grep -q 'NO ISSUES' "$f" ;;
    js) grep -q 'JS ERRORS: none' "$f" ;;
    ok) grep -q 'OK' "$f" && ! grep -q 'FAIL' "$f" ;;
    exit) [ "$code" -eq 0 ] && [ -s "$f" ] && ! grep -Eq '^(FAIL|CRASH)' "$f" ;;
  esac; }
# the local copy keeps its mail log between runs; a second run on the same day would hit the server's daily mail cap
# (LIMITS.mail_day, a production safeguard) and fail mailtest for that reason alone – start each run with today's local log empty
# and with automatic marking on (AI_MOCK): roles.js switches it off for one step and back; a run that crashed in between
# left it off and failed e2e4 in the next run
(cd "$PLAT" && $WR d1 execute dabei --local --command "DELETE FROM mail_log WHERE created >= strftime('%Y-%m-%d','now'); UPDATE settings SET value = json_set(value, '\$.enabled', json('true')) WHERE key = 'ai'" >/dev/null 2>&1)
# --shard i/N: the tests are shared out by their measured time (12_ops/check/durations.tsv, longest first onto the
# shard with the least work so far), so parallel CI jobs end at about the same time; all shards together = all tests.
# With TWO_LANES=1 (two_lanes.sh) the even shares run in a network without internet: whatever needs the pictures of YouTube, the script
# of Turnstile, npm, or a browser that knows it is online stays in an odd share.
NEEDS_INTERNET="typecheck kids kids_all market_plan save_quiet save_retry outage coach lesson_videos e2e3 e2e4 e2e_platform"
# A test written name.js@i/N runs with PART=i/N (that test does only its i-th share; clickall, pagesweep, kids_all and uiux are split this way).
SHARD_SEL=""
if [ -n "$SHARD" ]; then
  SHARD_SEL="$(NEEDS_INTERNET="$NEEDS_INTERNET" python3 - "$SHARD" "$ROOT/12_ops/check/durations.tsv" $TESTS <<'PY'
import os, re, sys
sh, durf, tests = sys.argv[1], sys.argv[2], sys.argv[3:]
i, n = map(int, sh.split('/'))
dur = {}
try:
    for line in open(durf):
        if line.strip() and not line.startswith('#'):
            k, v = line.split()[:2]; dur[k] = float(v)
except FileNotFoundError: pass
def short(t):
    name = t.split('|')[0]; base, _, part = name.partition('@')
    return base.rsplit('.', 1)[0] + ('_p' + part.split('/')[0] if part else '')
names = [short(t) for t in tests]
load = [0.0] * n; pick = {}
for s in sorted(names, key=lambda x: -dur.get(x, 30)):
    online = os.environ.get('TWO_LANES') and re.sub(r'_p\d+$', '', s) in os.environ['NEEDS_INTERNET'].split()
    k = min(range(0, n, 2 if online else 1), key=load.__getitem__); load[k] += dur.get(s, 30); pick[s] = k
print(' '.join(s for s in names if pick[s] == i - 1))
PY
)"
  log "shard $SHARD: $SHARD_SEL"
fi
# All suites come from one address, so the site's limits per address would stop them. In December 2026 the counters of earlier suites were
# back after they had been emptied (market_plan then got an answer 429): read again, repeat, and note what was there.
counters() { node --no-warnings -e 'const r = require(process.argv[1]).run("SELECT k, n FROM hits WHERE k NOT LIKE '"'m:%'"' ORDER BY n DESC LIMIT 4"); console.log(r ? r[0].results.map(({ k, n }) => k + "=" + n).join(" ") : "not readable")' "$ROOT/12_ops/check/local_db.cjs" 2>&1 | tail -1; }
empty_counters() { local try before after=""; before="$(counters)"
  for try in 1 2 3 4 5; do
    node --no-warnings "$ROOT/12_ops/check/local_db.cjs" "DELETE FROM hits" 2>>"$REPORT/logs/counters.txt" || (cd "$PLAT" && $WR d1 execute dabei --local --command "DELETE FROM hits" >>"$REPORT/logs/counters.txt" 2>&1)
    after="$(counters)"; [ -z "$after" ] && break; sleep 1
  done
  echo "$(date +%T) $1: $before | try $try: ${after:-empty} | $(ls -i "$STATE"/v3/d1/*/ 2>/dev/null | grep sqlite | grep -v metadata | awk '{print $1 substr($2, 61)}' | tr '\n' ' ')" >>"$REPORT/logs/counters.txt"; }
PASS=0; FAIL=0; ROWS=""; IDX=-1
for t in $TESTS; do
  IFS='|' read -r name mins needb rule <<<"$t"; part=""; [[ "$name" == *@* ]] && { part="${name#*@}"; name="${name%@*}"; }
  base="${name%.*}"; short="$base${part:+_p${part%/*}}"; IDX=$((IDX+1))
  if [ -n "$SHARD" ] && ! [[ " $SHARD_SEL " == *" $short "* ]]; then continue; fi
  if [ -n "$ONLY" ] && ! [[ " $ONLY " == *" $short "* || " $ONLY " == *" $base "* ]]; then continue; fi
  if [ "$needb" = 0 ] && [ "$BOOKS_ONLY" = 1 ]; then continue; fi
  if [ "$needb" = 1 ] && [ "$BOOKS" = 0 ]; then ROWS+="| $short | skipped (--no-books) | |"$'\n'; continue; fi
  empty_counters "$short"
  log "test $short (max ${mins} min)"; start_s=$(date +%s); lf="$REPORT/logs/$short.log"
  args=(node); [[ "$name" == *.mjs ]] && args+=(--no-warnings)
  (cd "$PLAT" && PART="$part" OUT="$REPORT/files" timeout "${mins}m" "${args[@]}" "tests/$name" >"$lf" 2>&1); code=$?
  secs=$(( $(date +%s) - start_s ))
  if [ $code -ne 124 ] && judge "$rule" "$lf" $code; then PASS=$((PASS+1)); res="PASS"; else FAIL=$((FAIL+1)); res="FAIL"; [ $code -eq 124 ] && res="FAIL (timeout)"; fi
  last="$(grep -E 'passed, [0-9]+ failed|NO FAILURES|NO ISSUES|JS ERRORS|checked [0-9]+' "$lf" | tail -2 | tr '\n' ' ' | tr '|' '/' | cut -c1-160)"
  ROWS+="| $short | $res | ${secs}s | $last |"$'\n'; log "  -> $res ($last)"
  [ "$res" != PASS ] && { echo; echo "---- $short (last lines) ----"; grep -E 'FAIL|ERROR|Error|issue|overflow|MISSING|RAW|CSP|arabic' "$lf" | head -30 || tail -30 "$lf"
    echo "---- $short (end of its log) ----"; tail -25 "$lf" | cut -c1-600
    echo "---- site server (errors) ----"; grep -nE ' 50[0-9] |rror' "$REPORT/logs/server_site.log" | tail -15 | cut -c1-300
    echo "---- site server (last lines) ----"; tail -15 "$REPORT/logs/server_site.log" | cut -c1-300
    # emptied before every suite: a high number here is the reason for an answer 429
    echo "---- counters over 20 ----"; node --no-warnings -e 'const r = require(process.argv[1]).run("SELECT k, n FROM hits WHERE n > 20 ORDER BY n DESC LIMIT 10"); console.log(r ? JSON.stringify(r[0].results) : "not readable")' "$ROOT/12_ops/check/local_db.cjs"; echo; }
done

[ $FAIL -gt 0 ] && { echo "---- counters before each suite ----"; cut -c1-260 "$REPORT/logs/counters.txt"; }
# ---- 4. report ---------------------------------------------------------------------------------------
{ echo "# Full check: $PASS passed, $FAIL failed"; echo; echo "$(date -u '+%Y-%m-%d %H:%M UTC') · commit $(git -C "$ROOT" rev-parse --short HEAD 2>/dev/null)"; echo
  echo "| Test | Result | Time | Last lines |"; echo "|---|---|---|---|"; printf '%s' "$ROWS"
  [ -f "$REPORT/logs/coverage.md" ] && { echo; echo "## Explanations per book (Arabic / German)"; echo; cat "$REPORT/logs/coverage.md"; }
  if [ "$FAIL" -gt 0 ]; then echo; echo "## Details of the failed tests"; for f in "$REPORT"/logs/*.log; do s="$(basename "$f" .log)"; if grep -q "| $s | FAIL" <<<"$ROWS"; then echo; echo "### $s"; echo '```'; grep -E 'FAIL|ERROR|Error|: | \| ' "$f" | grep -v '^OK' | head -40; echo '…'; tail -15 "$f"; echo '```'; fi; done; fi
} > "$REPORT/summary.md"
[ -n "${GITHUB_STEP_SUMMARY:-}" ] && cat "$REPORT/summary.md" >> "$GITHUB_STEP_SUMMARY"
cat "$REPORT/summary.md"
[ "$FAIL" -eq 0 ] && [ "$PASS" -gt 0 ]
exit $?
}
