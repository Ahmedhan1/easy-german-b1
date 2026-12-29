"""The interactive C1 book in the app (public/app/c1book.js): 16 chapters built from the C1 lessons and content/learn/c1_book.txt
(chapters 1–12, also in the PDF books) and c1_ebook.txt (chapters 13–16, Arabic can-do lines).
python3 tools/c1_ebook.py [out.json]  →  public/learn/lv/C1/book.json. Run after tools/learn_split.py."""
import json, re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[1]; LV = R / "public" / "learn" / "lv"; SRC = R / "content" / "learn"


def parse():
    out, c = {}, None
    for f in ("c1_book.txt", "c1_ebook.txt"):
        for n, l in enumerate((SRC / f).read_text(encoding="utf-8").splitlines(), 1):
            if l.startswith("@ "): c = out.setdefault(l[2:].strip(), {k: [] for k in "KRLMDSUPACQT"} | {"I": "", "V": ""}); continue
            if not l.strip() or l[0] == "#": continue
            k, v = l[0], l[2:].strip(); assert c is not None and l[1] == " " and k in c, f"{f}:{n} {l}"
            if k in "IV": c[k] = v
            elif k in "KLMDPQ": p = re.split(r" = ", v, maxsplit=1); assert len(p) == 2, f"{f}:{n}"; c[k].append(p)
            elif k == "U": p = v.split(" > "); assert len(p) == 3, f"{f}:{n}"; c[k].append(p)
            elif k == "S": c[k].append([x.strip() for x in v.split(" / ")])
            else: c[k].append(v)
    return out


# word of the gap -> a word of the same chapter that would fit there just as well, so it is not offered
FITS = {"Reparierbarkeit": "Umweltbelastung", "Auslaufmodell": "Notwendigkeit", "Aufteilung": "Umgestaltung"}


def gaps(t, LEX):
    """Sentences of the text with one word of the chapter missing: [before, word, after, three other words of the chapter]."""
    sents = [s for p in t["paras"] for s in re.split(r"(?<=[.!?])\s+(?=[A-ZÄÖÜ„])", p)]; found, used = [], set()
    for k in t["voc"]:
        lem = LEX[k][0]; stem = re.sub(r"(ern|eln|en|n|e)$", "", lem.lower())
        if len(stem) < 5: continue
        for i, s in enumerate(sents):
            m = next((m for m in re.finditer(r"[A-Za-zÄÖÜäöüß-]+", s) if m[0].lower().startswith(stem) and len(m[0]) <= len(lem) + 4 and (m.start() > 0)), None)
            if m and i not in used and 30 < len(s) < 230: used.add(i); found.append([s[:m.start()], m[0], s[m.end():]]); break
    out = []
    for n, (a, w, b) in enumerate(found):
        rest = [x[1] for x in found[n + 1:] + found[:n] if x[1].lower() != w.lower() and x[1] != FITS.get(w)]; same = [x for x in rest if x[0].isupper() == w[0].isupper()]
        out.append([a, w, b, list(dict.fromkeys(same + rest))[:3]])
    return out[:7]


def build():
    J = lambda f: json.loads((LV / f).read_text(encoding="utf-8")); X = parse()
    T, G, H = J("C1/reading.json")["texts"], J("C1/grammar.json")["topics"], J("C1/listening.json")["items"]
    W, S, LEX = J("C1/writing.json")["tasks"], J("C1/speaking.json")["units"], J("common/reading.json")["lex"]
    ch = []
    for i, t in enumerate(T[:16]):
        x, g, h = X[t["id"]], G[i], H[i]
        assert len(x["K"]) == len(x["R"]) == 4 and len(x["D"]) >= 5 and len(x["M"]) == 3 and len(x["S"]) >= 3 and len(x["U"]) >= 3 and len(x["Q"]) == 5 and x["L"] and x["P"] and x["I"], t["id"]
        ch.append({"id": t["id"], "t": t["title"], "ar": t["ar"], "en": t["en"], "img": "/learn/img/" + t["img"], "i": x["I"], "k": [[de, ar, en] for (de, en), ar in zip(x["K"], x["R"])],
                   "p": t["paras"], "voc": [[*LEX[k]] for k in t["voc"]], "vid": [v for v in t.get("vid") or [] if v[1]][:2],
                   "L": x["L"][0], "gap": gaps(t, LEX), "M": [[a, [w.strip() for w in b.split(",")]] for a, b in x["M"]], "D": x["D"], "S": x["S"], "U": x["U"], "Q": x["Q"], "P": x["P"][0], "A": x["A"], "C": x["C"], "T": x["T"], "V": x["V"],
                   "g": {k: g[k] for k in ("id", "de", "ar", "en", "r", "f", "x")}, "h": {k: h[k] for k in ("id", "t", "who", "lines", "words", "sit") if k in h},
                   "w": W[i]["id"] if i < len(W) else "", "s": S[i]["id"] if i < len(S) else "", "st": S[i]["title"] if i < len(S) else ""})
        assert ch[-1]["V"] or ch[-1]["w"], t["id"]
    return {"v": 1, "ch": ch}


def spoken():
    """What the book reads aloud besides the lessons' own recordings (used by tools/voice_build.py)."""
    for c in build()["ch"]:
        yield c["i"]; yield c["L"][1]; yield from (" ".join(s) + "." for s in c["S"]); yield from (u[2] for u in c["U"]); yield from (w[0] for w in c["h"]["words"])
        yield from (a for a in c["A"] if not re.search("….+…", a)); yield from ((v[1][:4] + v[0]) if re.match(r"(der|die|das) ", v[1]) else v[0] for v in c["voc"])


if __name__ == "__main__":
    B = build(); out = Path(sys.argv[1]) if len(sys.argv) > 1 else LV / "C1" / "book.json"; s = json.dumps(B, ensure_ascii=False, separators=(",", ":")); out.write_text(s, encoding="utf-8")
    print(f"C1 book: {len(B['ch'])} chapters, {len(s) // 1024} KB, {sum(len(c['voc']) for c in B['ch'])} words, spoken {len(set(spoken()))}")
