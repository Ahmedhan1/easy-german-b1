#!/bin/bash
# Upload the built Arcade chapters (arcade_media/<game>/<chapter>/*) to the PRIVATE bucket dabei-uploads under arcade/.
# They are served only through the Worker (/arcade/media/…), to accounts that may open the chapter.
# Only changed files are sent: arcade/manifest.json in the bucket holds the sha1 of every uploaded file.
#   bash tools/arcade_r2.sh --local     local copy for the tests (.wrangler/state)
#   bash tools/arcade_r2.sh --remote    production (deploy workflow)
set -euo pipefail
cd "$(dirname "$0")/.."
MODE="${1:---local}"; EXTRA=(); [ "$MODE" = "--local" ] && EXTRA=(--persist-to "${PERSIST:-.wrangler/state}")
W() { npx --yes wrangler@4 "$@" "$MODE" "${EXTRA[@]}" > /dev/null 2>&1; }
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
W r2 object get dabei-uploads/arcade/manifest.json --file "$T/old.json" || echo '{}' > "$T/old.json"
python3 - "$T" <<'EOF'
import hashlib, json, os, sys
t = sys.argv[1]
try: old = json.load(open(f"{t}/old.json"))
except Exception: old = {}
new, todo = {}, []
for d, _, fs in os.walk("arcade_media"):
    for f in sorted(fs):
        if not f.endswith((".mp3", ".webp", ".json")): continue
        p = os.path.join(d, f); k = os.path.relpath(p, "arcade_media"); h = hashlib.sha1(open(p, "rb").read()).hexdigest()
        new[k] = h
        if old.get(k) != h: todo.append(k)
json.dump(new, open(f"{t}/new.json", "w"), indent=0, sort_keys=True)
open(f"{t}/todo.txt", "w").write("\n".join(todo) + ("\n" if todo else ""))
print(f"{len(new)} files, {len(todo)} new or changed")
EOF
n=0
while read -r k; do
  [ -n "$k" ] || continue
  case "$k" in *.mp3) t=audio/mpeg;; *.webp) t=image/webp;; *) t=application/json;; esac
  W r2 object put "dabei-uploads/arcade/$k" --file "arcade_media/$k" --content-type "$t" || { echo "upload failed: $k"; exit 1; }
  n=$((n+1))
done < "$T/todo.txt"
W r2 object put dabei-uploads/arcade/manifest.json --file "$T/new.json" --content-type application/json
echo "arcade media: $n uploaded -> dabei-uploads/arcade/ ($MODE)"
