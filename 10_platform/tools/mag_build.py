#!/usr/bin/env python3
"""content/magazine/*.txt (hand-written: one topic, five levels) → content/magazine/bank.json, checked: structure, the right
answer supported by the text, every glossed form present, length per level. Load it into D1 with tools/mag_load.py."""
import glob, json, os, re, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "content", "magazine"); RNG = {"A1": (60, 170), "A2": (100, 260), "B1": (160, 380), "B2": (175, 460), "C1": (210, 560)}
out, bad = [], []
for f in sorted(glob.glob(R + "/[0-9]*.txt")):
    top = a = None
    for ln in open(f, encoding="utf-8").read().split("\n"):
        ln = ln.strip()
        if not ln: continue
        if ln[0] == "@": k, cat, img, ar = [x.strip() for x in ln[1:].split("|")]; top = {"key": k, "cat": cat, "img": img, "ar": ar}; continue
        if ln[0] == "#": a = {**top, "lv": ln[1:3], "title": ln[4:].strip(), "paras": [], "quiz": [], "gloss": []}; out.append(a); continue
        t, v = ln.split(":", 1); v = v.strip()
        if t == "S": a["summary"] = v
        elif t == "AR": a["sum_ar"] = v
        elif t == "P": a["paras"].append(v)
        elif t == "W":
            for w in v.split(" ; "): s, l, g, ar, en = [x.strip() for x in w.split("|")]; a["gloss"].append({"s": [x.strip() for x in s.split(",")], "l": l, "g": g, "ar": ar, "en": en})
        elif t == "G": n, ar, en, ex = [x.strip() for x in v.split(" | ")]; a["gram"] = {"t": n, "ar": ar, "en": en, "ex": ex}
        elif t == "Q": q, x = v.split(" :: "); q, *o = [y.strip() for y in q.split(" | ")]; i = (len(a["quiz"]) * 2 + len(out)) % 3; r = o.pop(0); o.insert(i, r); a["quiz"].append({"q": q, "o": o, "a": i, "x": x.strip()})
        elif t == "T": a["talk"] = v
        else: bad.append((f, ln[:50]))
for a in out:
    n = a["key"] + " " + a["lv"]; tx = " ".join(a["paras"]); w = re.findall(r"[A-Za-zÄÖÜäöüß]+", tx); lo, hi = RNG[a["lv"]]
    if not lo <= len(w) <= hi: bad.append((n, "words", len(w)))
    for k in ("summary", "sum_ar", "gram", "talk"):
        if not a.get(k): bad.append((n, "missing", k))
    if len(a["quiz"]) != 4 or any(len(set(q["o"])) != 3 for q in a["quiz"]): bad.append((n, "quiz"))
    lw = {x.lower() for x in w} | {x.lower() for x in re.findall(r"[A-Za-zÄÖÜäöüß]+", a["summary"] + a["title"])}
    for g in a["gloss"]:
        for s in g["s"]:
            if s.lower() not in lw: bad.append((n, "gloss not in text", s))
    a["words"] = len(w)
# the recording names tools/mag_voice.py wrote into bank.json stay as long as the sentence is the same
try: old = {(a["key"], a["lv"]): a for a in json.load(open(R + "/bank.json", encoding="utf-8"))}
except FileNotFoundError: old = {}
for a in out:
    o = old.get((a["key"], a["lv"]), {})
    if o.get("audio") and o["paras"] == a["paras"]: a["audio"] = o["audio"]
    au = {g["l"]: g["au"] for g in o.get("gloss", []) if g.get("au")}
    for g in a["gloss"]:
        if g["l"] in au: g["au"] = au[g["l"]]
for b in bad: print("✗", *b)
print(len(out), "articles", len({a["key"] for a in out}), "topics", sum(a["words"] for a in out), "words"); json.dump(out, open(R + "/bank.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0); sys.exit(bool(bad))
