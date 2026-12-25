#!/usr/bin/env python3
"""Give every local script and style sheet an HTML page loads a content version: app.js -> app.js?v=1a2b3c4d.

Why: Cloudflare keeps .js/.css files in the browser for 4 hours (the zone's browser cache time overrides the
max-age=0 in public/_headers), so after a deploy a student could run the old app.js against the new server for hours.
The HTML pages themselves are not cached, so a new version number in them makes the browser fetch the new file at once.

Run from 10_platform after changing any .js/.css file:  python3 tools/stamp_assets.py
Check only (what tests/assetstamp.mjs does in the full check):  python3 tools/stamp_assets.py --check
"""
import hashlib
import json, pathlib, re, sys

PUB = pathlib.Path(__file__).resolve().parent.parent / "public"
# files the worker writes itself (not a file in public/) keep their plain name
DYNAMIC = {"/trial/book-data.js"}
REF = re.compile(r'(<(?:script|link)\b[^>]*?\b(?:src|href)=")([^"?#:]+\.(?:js|css))(\?v=[0-9a-f]*)?(")')


def stamp(html_path, text):
    def one(m):
        ref = m.group(2)
        if ref.startswith("//"):
            return m.group(0)
        target = (PUB / ref.lstrip("/")) if ref.startswith("/") else (html_path.parent / ref)
        url = "/" + target.resolve().relative_to(PUB).as_posix() if target.exists() else None
        if url is None or url in DYNAMIC:
            return m.group(0)
        v = hashlib.sha256(target.read_bytes()).hexdigest()[:10]
        return f"{m.group(1)}{ref}?v={v}{m.group(4)}"
    return REF.sub(one, text)


def video_questions():
    """public/app/vq/index.json: the videos that have questions of their own, so the app asks for no file that is not there."""
    d = PUB / "app" / "vq"
    return d / "index.json", json.dumps(sorted(f.stem for f in d.glob("*.json") if f.name != "index.json"), separators=(",", ":")) + "\n"


def main():
    check = "--check" in sys.argv
    stale = []
    q, want = video_questions()
    if not q.exists() or q.read_text(encoding="utf-8") != want:
        stale.append(q.relative_to(PUB).as_posix())
        if not check:
            q.write_text(want, encoding="utf-8")
    for f in sorted(PUB.rglob("*.html")):
        old = f.read_text(encoding="utf-8")
        new = stamp(f, old)
        if new != old:
            stale.append(f.relative_to(PUB).as_posix())
            if not check:
                f.write_text(new, encoding="utf-8")
    if check:
        print("\n".join("out of date: " + s for s in stale) or "all pages carry current versions")
        sys.exit(1 if stale else 0)
    print(f"updated {len(stale)} page(s)")


if __name__ == "__main__":
    main()
