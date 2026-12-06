#!/usr/bin/env python3
"""Local test data for the library books (bands 101+), from a build of build_kursbuch.py --out DIR (no live KV is read).

  python3 12_ops/check/seed_library.py BUILD_DIR WORK [DRIVE]
Writes WORK/kv_lib_books.json (BOOKS: dabei:kb:/band101 and /band103, their page images, a few tracks of band 101 when
DRIVE is given, and a minimal book list so the level of band 1 is known) and WORK/kv_lib_lic.json (LIC: a local licence
TEST-LIBR-ARYA-BCDE that owns band 1 only, i.e. A1). Load both with wrangler kv bulk put --local; never into the live stores."""
import base64, json, os, subprocess, sys, tempfile

BUILD, WORK = sys.argv[1], sys.argv[2]
DRIVE = sys.argv[3] if len(sys.argv) > 3 else None
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "05_digital", "scale", "kursbuch"))
bulk = json.load(open(os.path.join(BUILD, "kv_kursbuch.json"), encoding="utf-8"))
want = {"dabei:kb:/band101", "dabei:kb:/band103"}
books = set()
for x in bulk:
    if x["key"] in want: books |= {u["book"] for u in json.loads(x["value"])["units"]}
out = [x for x in bulk if x["key"] in want or any(x["key"].startswith(f"dabei:kbimg:{b}:") for b in books)]
# NOTE: this replaces the local books list with two bands; restore it (seed_test_data.py bulk file) before tests/booksui.js
out.append({"key": "pack:/_meta/books.json", "value": json.dumps([{"no": 1, "label": "Band 1", "code": "A1.1", "subtitle": "", "level": "A1"},
                                                                    {"no": 6, "label": "Band 6", "code": "A2.1", "subtitle": "", "level": "A2"}])})
if DRIVE:
    import kb_lib
    kb = json.loads(next(x["value"] for x in bulk if x["key"] == "dabei:kb:/band101"))
    trs = [t for u in kb["units"] for pg in u["pages"] for t in pg.get("aud", [])][:3]
    files = {tr: f for tr, _, f in kb_lib.tracks("NW-A1", DRIVE)}
    for tr in trs:
        with tempfile.TemporaryDirectory() as t:
            subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", os.path.join(DRIVE, files[tr]), "-ac", "1", "-b:a", "48k", t + "/a.mp3"], check=True)
            out.append({"key": f"dabei:kbaud:NW-A1:{tr}", "value": base64.b64encode(open(t + "/a.mp3", "rb").read()).decode(), "base64": True})
json.dump(out, open(os.path.join(WORK, "kv_lib_books.json"), "w"), ensure_ascii=False)
json.dump([{"key": "lic:TEST-LIBR-ARYA-BCDE", "value": json.dumps({"key": "TEST-LIBR-ARYA-BCDE", "name": "dabei: local library test", "email": "",
           "note": "dabei: local test licence", "books": [1], "maxDevices": 10, "expires": None, "active": True, "created": "2026-01-01T00:00:00Z", "devices": []})}],
          open(os.path.join(WORK, "kv_lib_lic.json"), "w"))
print(len(out), "local BOOKS keys,", "books:", sorted(books))
