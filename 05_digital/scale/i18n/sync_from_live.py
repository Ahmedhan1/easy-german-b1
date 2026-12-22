"""Writes ar/bandN.txt and de/bandN.txt again from the live explanations (dabei:/bandN). Needed after chapters were taken out of the live books
(2026-12-21): the chapters got new numbers there, and an upload from the old files would put texts on the wrong chapter.
Read-only on KV. Run: python3 sync_from_live.py LIVE_DIR   (LIVE_DIR/N.json = value of dabei:/bandN)"""
import json, os, sys
import build_i18n as b
D = sys.argv[1]
k = lambda s: [int(x) if x.isdigit() else x for x in s.replace("g", "").split(":")]
for n in [*range(1, 17), *range(21, 28)]:
    for lg in ("ar", "de"):
        p = f"{lg}/band{n}.txt"
        if not os.path.exists(p): continue
        a = json.load(open(f"{D}/{n}.json", encoding="utf-8"))[lg]
        L = [l for l in open(p, encoding="utf-8").read().split("\n") if l.startswith("#")]
        L += [f"{c} {i}{b.SEP}{a[f][i]}" for c, f in (("T", "t"), ("O", "o")) for i in sorted(a[f], key=k)]
        for i in sorted(a["g"], key=k):
            g = a["g"][i]; L.append(f"G {i}{b.SEP}{g.get('t') or '='}{b.SEP}{g.get('x', '')}{b.SEP}{g.get('p', '')}")
        open(p, "w", encoding="utf-8").write("\n".join(L) + "\n")
        t, o, g = b.parse_band(p); assert t == a["t"] and o == a["o"] and all(g[i]["x"] == a["g"][i].get("x", "").strip() for i in a["g"]), (n, lg)
        print(lg, n, len(t), len(o), len(g))
