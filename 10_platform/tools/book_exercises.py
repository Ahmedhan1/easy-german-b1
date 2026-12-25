#!/usr/bin/env python3
"""Numbers of the exercises that make a chapter of our own books complete -> public/app/bookex.json (no content of the books, only ids).
Usage: python3 tools/book_exercises.py FOLDER   (private copies of book-data.js, one per book: band1.js, band2.js ...)
{"1": {"3": "w1:1 w2:2 e1:3 ..."}} = book 1, chapter 3: exercise id : number shown in the book. Free writing is not counted; its number and title go to public/app/bookwrite.json."""
import json, pathlib, re, sys
src, out, wr = pathlib.Path(sys.argv[1]), {}, {}
for f in sorted(src.glob("band*.js"), key=lambda p: int(re.sub(r"\D", "", p.stem))):
    s = f.read_text(encoding="utf8"); i = s.index("{"); B, _ = json.JSONDecoder().raw_decode(s[i:]); no = re.sub(r"\D", "", f.stem); out[no], wr[no] = {}, {}
    for c in B["chapters"]:
        n = c["exnum"]; L = [("w1", n["first"]), ("w2", n["second"])] + [("e" + str(e["id"]), n["second"] + 1 + k) for k, e in enumerate(c["exercises"]) if e["type"] != "open"]
        out[no][str(c["kap"])] = " ".join(f"{a}:{b}" for a, b in L)
        w = next(([n["second"] + 1 + k, e["title_de"]] for k, e in enumerate(c["exercises"]) if e["type"] == "open" and e.get("skill") == "Schreiben"), None)
        if w: wr[no][str(c["kap"])] = w
q = pathlib.Path(__file__).resolve().parent.parent / "public/app/bookwrite.json"; q.write_text(json.dumps(wr, ensure_ascii=False, separators=(",", ":")), encoding="utf8")   # the writing exercise of every chapter: number and title, for the homework page
p = pathlib.Path(__file__).resolve().parent.parent / "public/app/bookex.json"; p.write_text(json.dumps(out, separators=(",", ":")), encoding="utf8"); print(len(out), "books", sum(map(len, out.values())), "chapters", p.stat().st_size, "bytes")
