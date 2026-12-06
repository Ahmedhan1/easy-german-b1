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
W() { npx --yes wrangler@4 "$@" "$MODE" ${EXTRA_S:-} > /dev/null 2>&1; }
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
up() {
  local k="$1" t; case "$k" in *.mp3) t=audio/mpeg;; *.webp) t=image/webp;; *) t=application/json;; esac
  for i in 1 2 3; do W r2 object put "dabei-uploads/arcade/$k" --file "arcade_media/$k" --content-type "$t" && return 0; sleep $((i * 2)); done
  echo "upload failed: $k" >&2; return 1
}
export -f up W; export MODE EXTRA_S
n=$(grep -c . "$T/todo.txt" || true)
# a file that still fails after three tries stops the run before the manifest is written, so it is sent again next time
grep . "$T/todo.txt" | xargs -r -P 8 -I{} bash -c 'up "$@"' _ {} || { echo "some uploads failed"; exit 1; }
W r2 object put dabei-uploads/arcade/manifest.json --file "$T/new.json" --content-type application/json
echo "arcade media: $n uploaded -> dabei-uploads/arcade/ ($MODE)"
