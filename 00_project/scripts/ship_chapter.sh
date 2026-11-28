#!/usr/bin/env bash
# Build + validate one chapter; commit and push only if validation passed.
set -euo pipefail
cd "$(dirname "$0")/../.."
N=$(printf "%03d" "$((10#$1))")
python3 "02_content/B1/src/ep$N.py"
git add -A
git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -qm "Chapter $((10#$N)) (validated)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01JW4Eq4BFSpxLg2WP4CQNjM"
for i in 1 2 3 4; do git pull -q --rebase origin main && git -c push.negotiate=true push -q origin main && break; sleep $((2**i)); done
git log --oneline -1
