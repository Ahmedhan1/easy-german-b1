#!/usr/bin/env python3
"""Kids course: content/learn/kids.txt -> public/learn/lv/paid/kids.json (30 units) and public/learn/lv/teaser/kids.json
(titles of all units + the complete first unit as a taster). Pictures: public/learn/img/kids/<unit>.webp (cover) and
<unit>-<word>.webp are used when they exist; until then every word shows its emoji, so no picture is ever broken.
Run: python3 tools/kids_build.py   (then tools/voice_build.py for new sentences, tools/stamp_assets.py)"""
import json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LV = os.path.join(ROOT, "public", "learn", "lv"); IMG = os.path.join(ROOT, "public", "learn", "img", "kids")

def parse():
    U, u, err = [], None, []
    for n, line in enumerate(open(os.path.join(ROOT, "content", "learn", "kids.txt"), encoding="utf-8"), 1):
        line = line.strip()
        if not line or line.startswith("#"): continue
        k, rest = line.split(" ", 1); f = [x.strip() for x in rest.split("|")]
        need = {"@u": 6, "W": 5, "S": 3, "D": 3, "G": 2, "Q": 4, "M": 2}.get(k)
        if need != len(f) or not all(f): err.append(f"line {n}: {k} needs {need} filled fields"); continue
        if k == "@u": u = {"id": f[0], "lv": f[1], "t": {"de": f[2], "ar": f[3], "en": f[4]}, "e": f[5], "w": [], "s": [], "d": [], "g": {}, "q": [], "m": {}}; U.append(u)
        elif k == "W": u["w"].append(f)
        elif k == "S": u["s"].append(f)
        elif k == "D": u["d"].append([f[0][0], f[0][2:].strip(), f[1], f[2]])
        elif k == "G": u["g"] = {"ar": f[0], "en": f[1]}
        elif k == "M": u["m"] = {"ar": f[0], "en": f[1]}
        elif k == "Q": u["q"].append(f)
    for i, u in enumerate(U):
        u["n"] = i + 1
        for name, ok in (("10 words", len(u["w"]) == 10), ("4 sentences", len(u["s"]) == 4), ("6+ lines", len(u["d"]) >= 6), ("3+ questions", len(u["q"]) >= 3), ("rule", u["g"]), ("mission", u["m"]), ("unique words", len({w[1] for w in u["w"]}) == 10)):
            if not ok: err.append(f"{u['id']}: {name}")
        code = lambda x: "e/" + "-".join(f"{ord(ch):x}" for ch in x if ch != "\ufe0f")   # 3D pictures: Fluent Emoji by Microsoft (MIT)
        have = lambda f: os.path.exists(os.path.join(IMG, f + ".webp"))
        if have(u["id"]): u["img"] = f"/learn/img/kids/{u['id']}.webp"
        c3 = [f"/learn/img/kids/{u['id']}-c{i}.webp" for i in (1, 2, 3) if have(f"{u['id']}-c{i}")]
        if len(c3) == 3: u["c"] = c3   # the story as three panels: lines 1-2, 3-4, the rest
        for i, s in enumerate(u["s"], 1): s.append(f"/learn/img/kids/{u['id']}-s{i}.webp" if have(f"{u['id']}-s{i}") else "")   # -> [de, ar, en, img]
        for w in u["w"]:
            c = w.pop(0); w.append(f"/learn/img/kids/{u['id']}-{c}.webp" if have(f"{u['id']}-{c}") else f"/learn/img/kids/{code(w[3])}.webp" if have(code(w[3])) else "")   # -> [de, ar, en, emoji, img]
    X, c = {}, None   # German-only texts and riddles (also used by the books, tools/pdf_books.py)
    for line in open(os.path.join(ROOT, "content", "learn", "kids_de.txt"), encoding="utf-8"):
        line = line.strip()
        if line.startswith("@ "): c = X[line[2:]] = {}
        elif line and line[0] != "#": c[line[0]] = line[2:]
    for u in U:
        x = X.get(u["id"], {}); r = [y.strip() for y in x.get("C", "").split("|")]; f = [y.strip() for y in x.get("L", "").split("|")]
        if len(r) != 10 or len(f) != 3 or not all(k in x for k in "GMR"): err.append(f"{u['id']}: kids_de.txt incomplete"); continue
        u["r"] = r; u["g"]["de"] = x["G"]; u["m"]["de"] = x["M"]; u["rh"] = [y.strip() for y in x["R"].split(" / ")]; u["fx"] = {"de": f[0], "ar": f[1], "en": f[2]}
    c = None   # the second story of every unit with its three questions
    for n, line in enumerate(open(os.path.join(ROOT, "content", "learn", "kids_more.txt"), encoding="utf-8"), 1):
        line = line.strip()
        if not line or line[0] == "#": continue
        if line.startswith("@ "): c = next(u for u in U if u["id"] == line[2:])["more"] = {"t": [], "e": [], "q": []}; continue
        f = [x.strip() for x in line[2:].split("|")]
        if len(f) != {"T": 3, "E": 3, "X": 4}.get(line[0]) or not all(f): err.append(f"kids_more.txt line {n}"); continue
        if line[0] == "T": c["t"] = f
        else: c["e" if line[0] == "E" else "q"].append(f)
    for u in U:
        m = u.get("more") or {}
        if not m.get("t") or len(m["e"]) != 6 or len(m["q"]) != 3: err.append(f"{u['id']}: second story incomplete")
    for line in open(os.path.join(ROOT, "content", "learn", "kids_videos.txt"), encoding="utf-8"):   # shown with YouTube's own player only
        if line.strip() and line[0] != "#":
            i, v, _ch, t, d, *o = line.rstrip("\n").split(" ¦ "); next(u for u in U if u["id"] == i).setdefault("v", []).append([v, "", t, d, *([1] if o else [])])   # the channel stays in our own list
    if err: sys.exit("\n".join(err))
    return U

if __name__ == "__main__":
    U = parse()
    for b, o in (("paid", {"units": U}), ("teaser", {"units": [u if u["n"] == 1 else {k: u[k] for k in ("id", "n", "lv", "t", "e", "img") if k in u} for u in U]})):
        os.makedirs(os.path.join(LV, b), exist_ok=True)
        json.dump(o, open(os.path.join(LV, b, "kids.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print(f"kids: {len(U)} units, {sum(len(u['w']) for u in U)} words, {sum(len(u['d']) for u in U)} dialogue lines, {sum(len(u['q']) for u in U)} questions")
