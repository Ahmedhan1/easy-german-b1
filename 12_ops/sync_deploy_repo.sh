#!/usr/bin/env bash
# Copy the deployable parts of this private repository into the public deploy repository
# (github.com/Ahmedhan1/dabei-deutsch). Never copies secrets (.dev.vars), private/ or local state.
# Usage: bash 12_ops/sync_deploy_repo.sh /path/to/dabei-deutsch
set -euo pipefail
SRC=$(cd "$(dirname "$0")/.." && pwd); DST=${1:?path of the dabei-deutsch checkout}
[ -d "$DST/.git" ] || { echo "not a git checkout: $DST"; exit 1; }
# the lesson content the server gives only to students (see the subscribers-only check in _worker.js: /learn/<name>.json,
# /learn/lv/<bucket>/ and /app/videos.json) stays private too: only the recordings list and the locked-preview titles go public
rsync -a --delete --exclude '.wrangler' --exclude '.dev.vars' --exclude 'node_modules' \
  --include '/learn/voice.json' --exclude '/learn/*.json' --include '/learn/lv/teaser/***' --exclude '/learn/lv/*' --exclude '/app/videos.json' \
  "$SRC/10_platform/public/" "$DST/site/public/"
if find "$DST/site/public/learn/lv" -mindepth 1 -maxdepth 1 ! -name teaser 2>/dev/null | grep -q . || [ -e "$DST/site/public/app/videos.json" ]; then
  echo "subscriber lesson files found in the public repo (site/public/learn, site/public/app/videos.json) – remove them with git rm and run again"; exit 1; fi
rsync -a --delete "$SRC/10_platform/migrations/" "$DST/site/migrations/"
cp "$SRC/10_platform/schema.sql" "$SRC/10_platform/wrangler.toml" "$DST/site/"
for f in _headers align_timing.py patch_app.py stage_from_kv.py wrangler.toml; do cp "$SRC/05_digital/scale/$f" "$DST/books/"; done
rsync -a --delete "$SRC/05_digital/scale/src/" "$DST/books/src/"
rsync -a --delete "$SRC/05_digital/scale/pages/" "$DST/books/pages/"
rsync -a --delete "$SRC/05_digital/scale/timing/" "$DST/books/timing/"
rsync -a --delete "$SRC/05_digital/scale/reader/" "$DST/books/reader/"
# the Arabic explanations and the Grammar Compass sources (05_digital/scale/i18n) stay private: they live in KV (dabei:* keys)
if [ -e "$DST/books/i18n" ]; then echo "private i18n folder found in the public repo – stop"; exit 1; fi
# the licensed course books (05_digital/scale/kursbuch: plans, hand-checked pages, page text and images) stay private too:
# only the renderer (reader/kursbuch.js, .css) is public, the book content lives in KV behind the licence (dabei:kb* keys)
if [ -e "$DST/books/kursbuch" ] || find "$DST/books" "$DST/site" \( -name '*.webp' -path '*kb*' -o -name 'kv_kursbuch*' -o -name 'kbimg*' \) | grep -q .; then echo "course book content found in the public repo – stop"; exit 1; fi
# a secret must never reach the public repository
if grep -rIlE '(gsk_[A-Za-z0-9]{20,}|cf[au]t_[A-Za-z0-9]{30,}|sk-or-v1-[a-f0-9]{20,}|AIza[0-9A-Za-z_-]{30,}|re_[A-Za-z0-9]{20,}|GOCSPX-|xkeysib-)' "$DST/site" "$DST/books"; then echo "SECRET FOUND – stop"; exit 1; fi
echo "synced into $DST"
