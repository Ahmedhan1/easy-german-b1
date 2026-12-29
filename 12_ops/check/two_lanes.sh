#!/usr/bin/env bash
# Two shares of the full check at the same time on one machine: a suite mostly waits for a browser, so one at a time leaves
# most of a runner idle.   bash 12_ops/check/two_lanes.sh 1 2 4 [options of full_check.sh]   = shares 1/4 and 2/4
# The suites expect their site on port 8788 and change its database, so the lanes share nothing: the second one has its own
# copy of the files and its own network, in which nothing but its own servers can be reached. So the second share is an even one:
# full_check.sh gives the suites that need the internet to the odd ones (NEEDS_INTERNET).
# Reports: 12_ops/check/report/share-<n>. Exit code 0 only when both shares passed.
set -uo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; FIRST="$1"; SECOND="$2"; ALL="$3"; shift 3
export TWO_LANES=1
REPORT="$ROOT/12_ops/check/report"; rm -rf "$REPORT"; mkdir -p "$REPORT"
COPY="$(mktemp -d)/copy"; trap 'rm -rf "$(dirname "$COPY")"' EXIT
AS_ROOT=(); [ "$(id -u)" = 0 ] || AS_ROOT=(sudo)

# what the second lane cannot download is there before it is cut off
npx --yes wrangler@4.176.0 --version >/dev/null || exit 1
[ "${SITE:-pages}" = platform ] && { (cd "$ROOT/platform" && bun install --frozen-lockfile >/dev/null) || exit 1; }
cp -a --reflink=auto "$ROOT" "$COPY" || exit 1

LOOPBACK='import fcntl, socket, struct; fcntl.ioctl(socket.socket(), 0x8914, struct.pack("16sH14x", b"lo", 0x49))'
"${AS_ROOT[@]}" unshare --net -- bash -c 'python3 -c "$1" && shift && exec "$@"' lane "$LOOPBACK" \
  "${AS_ROOT[@]}" ${AS_ROOT[0]:+-u "$(id -un)"} env HOME="$HOME" PATH="$PATH" TWO_LANES=1 SITE="${SITE:-pages}" AXE="${AXE:-}" \
  npm_config_offline=true NO_PROXY="*" HTTPS_PROXY= HTTP_PROXY= https_proxy= http_proxy= REPORT_DIR="$REPORT/share-$SECOND" \
  bash "$COPY/12_ops/check/full_check.sh" --shard "$SECOND/$ALL" "$@" >"$REPORT/share-$SECOND.txt" 2>&1 &
second=$!
REPORT_DIR="$REPORT/share-$FIRST" bash "$ROOT/12_ops/check/full_check.sh" --shard "$FIRST/$ALL" "$@"; first_code=$?
wait $second; second_code=$?
echo "================ share $SECOND of $ALL ================"
cat "$REPORT/share-$SECOND.txt"
[ -n "${GITHUB_STEP_SUMMARY:-}" ] && cat "$REPORT/share-$SECOND/summary.md" >>"$GITHUB_STEP_SUMMARY"
echo "share $FIRST: exit $first_code, share $SECOND: exit $second_code"
[ $first_code -eq 0 ] && [ $second_code -eq 0 ]
