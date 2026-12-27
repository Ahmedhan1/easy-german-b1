#!/bin/bash
# Upload the built Arcade chapters (arcade_media/<game>/<chapter>/*) to the PRIVATE bucket dabei-uploads under arcade/.
# They are served only through the Worker (/arcade/media/…), to accounts that may open the chapter.
# Only changed files are sent: arcade/manifest.json in the bucket holds the sha1 of every uploaded file.
#   bash tools/arcade_r2.sh --local     local copy for the tests (.wrangler/state)
#   bash tools/arcade_r2.sh --remote    production (deploy workflow)
#   ARCADE_ONLY='^(last60|lieordie/s0101)/' limits the files (regex on the path), e.g. for the local tests
#   uploads run 8 at a time (LIE OR DIE alone has ~1,400 pictures + depth maps)
set -euo pipefail
cd "$(dirname "$0")/.."
MODE="${1:---local}"; EXTRA_S=""; [ "$MODE" = "--local" ] && EXTRA_S="--persist-to ${PERSIST:-.wrangler/state}"
W() { npx --yes wrangler@4.176.0 "$@" "$MODE" ${EXTRA_S:-} > /dev/null 2>&1; }
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
W r2 object get dabei-uploads/arcade/manifest.json --file "$T/old.json" || echo '{}' > "$T/old.json"
python3 - "$T" <<'EOF'
import hashlib, json, os, re, sys
t = sys.argv[1]; only = re.compile(os.environ.get("ARCADE_ONLY") or ".")
try: old = json.load(open(f"{t}/old.json"))
except Exception: old = {}
new, todo = {}, []
for d, _, fs in os.walk("arcade_media"):
    for f in sorted(fs):
        if not f.endswith((".mp3", ".webp", ".json")) or f.startswith("."): continue
        p = os.path.join(d, f); k = os.path.relpath(p, "arcade_media")
        if not only.search(k): continue
        h = hashlib.sha1(open(p, "rb").read()).hexdigest()
        new[k] = h
        if old.get(k) != h: todo.append(k)
json.dump(new, open(f"{t}/new.json", "w"), indent=0, sort_keys=True)
open(f"{t}/todo.txt", "w").write("\n".join(todo) + ("\n" if todo else ""))
print(f"{len(new)} files, {len(todo)} new or changed")
EOF
if [ "$MODE" = "--local" ]; then
  npx --yes -p wrangler@4.176.0 node tools/arcade_local.mjs "$T/todo.txt" "${PERSIST:-.wrangler/state}"
  W r2 object put dabei-uploads/arcade/manifest.json --file "$T/new.json" --content-type application/json
  exit 0
fi
# --remote with CLOUDFLARE_API_TOKEN + CLOUDFLARE_ACCOUNT_ID: one curl PUT per file to the R2 REST API (the call wrangler
# makes, without starting node for every file: the first upload of ~5,000 files did not finish in 72 minutes that way).
API=""; [ "$MODE" = "--remote" ] && [ -n "${CLOUDFLARE_API_TOKEN:-}" ] && [ -n "${CLOUDFLARE_ACCOUNT_ID:-}" ] && API="https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/r2/buckets/dabei-uploads/objects/arcade"
up() {
  local k="$1" t c; case "$k" in *.mp3) t=audio/mpeg;; *.webp) t=image/webp;; *) t=application/json;; esac
  for i in 1 2 3 4; do
    if [ -n "$API" ]; then
      c=$(curl -s -o /dev/null -w '%{http_code}' --max-time 120 -X PUT -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" -H "Content-Type: $t" --data-binary "@arcade_media/$k" "$API/$(python3 -c 'import sys,urllib.parse; print(urllib.parse.quote(sys.argv[1]))' "$k")") || c=000
      [ "$c" = 200 ] && { echo "$k" >> "$DONE"; return 0; }
    else W r2 object put "dabei-uploads/arcade/$k" --file "arcade_media/$k" --content-type "$t" && { echo "$k" >> "$DONE"; return 0; }; fi
    sleep $((i * 3))
  done
  echo "upload failed: $k${c:+ (HTTP $c)}" >&2; return 1
}
# the manifest in the bucket = old manifest + the files uploaded so far: written after every batch (and at the end),
# so a run that stops (time limit, failure) keeps its progress and the next run sends only what is still missing
save() {
  python3 - "$T" <<'PY'
import json, sys
t = sys.argv[1]; old = json.load(open(f"{t}/old.json")); new = json.load(open(f"{t}/new.json"))
done = {l.strip() for l in open(f"{t}/done.txt") if l.strip()}
m = {k: v for k, v in old.items() if k in new}; m.update({k: new[k] for k in done if k in new})
json.dump(m, open(f"{t}/part.json", "w"), indent=0, sort_keys=True)
PY
  W r2 object put dabei-uploads/arcade/manifest.json --file "$T/part.json" --content-type application/json
}
DONE="$T/done.txt"; : > "$DONE"
export -f up W; export MODE EXTRA_S API DONE CLOUDFLARE_API_TOKEN
n=$(grep -c . "$T/todo.txt" || true); P=8; [ -n "$API" ] && P=16
echo "uploading $n files, $P at a time${API:+ (R2 REST API)}"
split -l 300 "$T/todo.txt" "$T/batch." 2>/dev/null || true
fail=0; b=0
for f in "$T"/batch.*; do
  [ -s "$f" ] || continue; b=$((b + 1))
  xargs -r -P "$P" -I{} bash -c 'up "$@"' _ {} < "$f" || fail=1
  save; echo "batch $b: $(grep -c . "$DONE") of $n uploaded"
  [ "$fail" = 0 ] || { echo "some uploads failed (the uploaded ones are kept in the manifest; the next run sends the rest)"; exit 1; }
done
# every file is in the bucket: the manifest becomes exactly the current list
W r2 object put dabei-uploads/arcade/manifest.json --file "$T/new.json" --content-type application/json
echo "arcade media: $n uploaded -> dabei-uploads/arcade/ ($MODE)"
