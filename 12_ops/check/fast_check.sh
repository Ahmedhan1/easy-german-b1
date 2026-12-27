#!/usr/bin/env bash
# Fast checks (tier 1): run on every push, no servers, no browser, no Cloudflare token. Target: well under 3 minutes.
#   bash 12_ops/check/fast_check.sh
# 1. syntax of every script of the site and the books Worker
# 2. versioned asset URLs are up to date (site pages and book reader)
# 3. unit tests without a server: AI key handling, asset stamps, the public mirror never gets paid content or the exam
#    key, recorded-audio references, book cleanup, book Worker unit tests, type check of the site Worker,
#    query plans of the Worker SQL (no full reads of growing tables on request paths)
# The full regression (tier 2, 12_ops/check/full_check.sh) and the long media jobs (tier 3) run separately.
set -uo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; PLAT="$ROOT/10_platform"; SCALE="$ROOT/05_digital/scale"
FAIL=0; T0=$(date +%s); ROWS=""
step() { local name="$1"; shift; local s=$(date +%s) out; out="$("$@" 2>&1)"; local c=$?
  local d=$(( $(date +%s) - s )); if [ $c -eq 0 ]; then ROWS+="| $name | PASS | ${d}s |"$'\n'; echo "PASS $name (${d}s)"
  else FAIL=$((FAIL+1)); ROWS+="| $name | FAIL | ${d}s |"$'\n'; echo "FAIL $name (${d}s)"; echo "$out" | tail -25; fi; }

syntax() { local bad=0 f
  while IFS= read -r f; do node --check "$f" 2>/dev/null || { echo "syntax error: $f"; node --check "$f" 2>&1 | head -5; bad=1; }; done < <(
    find "$PLAT/public" "$PLAT/tests" "$SCALE/src" "$SCALE/reader" -name '*.js' -not -path '*/node_modules/*' -not -name '*.min.js' -size -3M 2>/dev/null
    find "$PLAT/tests" -name '*.mjs' 2>/dev/null)
  return $bad; }
py_syntax() { python3 -m py_compile $(find "$PLAT/tools" "$SCALE" -maxdepth 2 -name '*.py' -not -path '*/node_modules/*') 2>&1; }
stamps() { python3 "$SCALE/tools_stamp_reader.py" --check; }
unit() { (cd "$PLAT" && node --no-warnings "tests/$1" > "/tmp/fast_$1.log" 2>&1); local c=$?
  grep -Eq '^[0-9]+ passed, 0 failed' "/tmp/fast_$1.log" && [ $c -eq 0 ] || { tail -20 "/tmp/fast_$1.log"; return 1; }; }

step "script syntax (site, tests, books)" syntax
step "python syntax (tools)" py_syntax
step "book reader asset versions" stamps
smimg() { python3 "$PLAT/tools/sitemap_images.py" --check; }
step "sitemap lists page images (Google Images)" smimg
for t in assetstamp.mjs aikeys_unit.mjs cf_unit.mjs publicsync.mjs audio_refs.mjs books_clean.mjs books_unit.mjs typecheck.mjs query_plans.mjs learn_images.mjs indexnow_unit.mjs; do step "unit: ${t%.*}" unit "$t"; done
# the Arcade upload to the private bucket, against a local stand-in of the R2 API (resume, batches, failures, no overwrite, no delete)
arcsync() { (cd "$PLAT" && python3 tests/arcade_r2_sync_test.py > /tmp/fast_arcsync.log 2>&1) || { tail -20 /tmp/fast_arcsync.log; return 1; }; }
booksconf() { python3 "$PLAT/tests/books_config.py"; }
plain() { (cd "$PLAT" && env -u BASE node "tests/$1" > /tmp/fast_plain.log 2>&1) || { grep FAIL /tmp/fast_plain.log | head -10; return 1; }; }   # tests that read files only
for t in heads.js mixtext.mjs optorder.js exam_gate.js marking.js; do step "files: ${t%.*}" plain "$t"; done
academic() { (cd "$ROOT" && node "qa/$1") > /tmp/fast_plain.log 2>&1 || { grep -E "FAIL|not found|failed|out of date" /tmp/fast_plain.log | head -10; return 1; }; }
for t in academic/testwise.mjs academic/evidence.mjs journeys/register.mjs; do step "academic: $(basename ${t%.*})" academic "$t"; done
registry() { node "$ROOT/qa/registry.mjs" --check; }
step "every test is in qa/registry.json" registry
step "unit: arcade_r2_sync" arcsync
step "books Worker keeps its databases" booksconf
drtest() { node --no-warnings "$ROOT/12_ops/dr/dr_test.mjs" > /tmp/fast_dr.log 2>&1 && grep -Eq '^[0-9]+ passed, 0 failed' /tmp/fast_dr.log || { tail -20 /tmp/fast_dr.log; return 1; }; }
step "unit: disaster recovery tool (offline)" drtest

SUM="# Fast check: $([ $FAIL -eq 0 ] && echo passed || echo "$FAIL failed") in $(( $(date +%s) - T0 ))s"$'\n\n'"| Check | Result | Time |"$'\n'"|---|---|---|"$'\n'"$ROWS"
echo; echo "$SUM"; [ -n "${GITHUB_STEP_SUMMARY:-}" ] && echo "$SUM" >> "$GITHUB_STEP_SUMMARY"
[ $FAIL -eq 0 ]
