#!/usr/bin/env bash
# Runs the five QA journey suites against the LOCAL copy, one after another, and prints one line per suite.
#   bash 12_ops/check/full_check.sh --hold &      # local site + books + arcade media (read-only book data), keeps running
#   bash qa/run.sh                                 # all five      bash qa/run.sh t2_learning t4_arcade   # some
# Evidence: qa/evidence/<suite>/ (or $QA_EVIDENCE/evidence/<suite>/) (results.md, results.json, console.json, network.json, screenshots, traces, videos);
# screens of paid content: qa/evidence-private/<suite>/ (git-ignored while the repository is public).
# Production is never written to by these suites (each refuses a non-local BASE); the production check is qa/prod/readonly.js.
set -uo pipefail
cd "$(dirname "$0")/.."
SUITES="${*:-t1_onboarding t2_learning t3_exams t4_arcade t5_crossrole}"
curl -s -o /dev/null http://127.0.0.1:8788/ || { echo "local site not running on :8788 (start: bash 12_ops/check/full_check.sh --hold)"; exit 2; }
rc=0
for s in $SUITES; do
  start=$(date +%s)
  EVD="${QA_EVIDENCE:-qa}/evidence"; mkdir -p "$EVD"   # QA_EVIDENCE: evidence outside the repository (local trial runs)
  log="$EVD/$s${T4_PART:+_$T4_PART}.log"; [ "$s" = t4_arcade ] || log="$EVD/$s.log"
  (cd 10_platform && timeout 120m node "../qa/suites/$s.js") > "$log" 2>&1 || rc=1
  echo "$s: $(grep -E '^[0-9]+ passed, [0-9]+ failed' "$log" | tail -1 || echo 'no summary (see log)') ($(( $(date +%s) - start ))s)"
done
exit $rc
