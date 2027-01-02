"""The interactive C1 book in the app (public/app/c1book.js): 16 chapters built from the C1 lessons and content/learn/c1_book.txt
(chapters 1–12, also in the PDF books), c1_ebook.txt (chapters 13–16, Arabic can-do lines), c1_why.txt (why a rephrased sentence looks
like that; films) and c1_exam.txt (exam training).
python3 tools/c1_ebook.py [out.json]  →  public/learn/lv/C1/book.json. Run after tools/learn_split.py."""
import json, random, re, sys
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


def whys():
    """{chapter: {"W": [[ar, en, de] per U line], "Y": [[YouTube id, title, seconds]]}}"""
    out, c = {}, None
    for n, l in enumerate((SRC / "c1_why.txt").read_text(encoding="utf-8").splitlines(), 1):
        if l.startswith("@ "): c = out.setdefault(l[2:].strip(), {"W": [], "Y": []}); continue
        if not l.strip() or l[0] == "#": continue
        p = three(l[2:], f"c1_why.txt:{n}"); c[l[0]].append([p[0], p[1], int(p[2])] if l[0] == "Y" else p)
    return out


def three(v, where): p = [x.strip() for x in v.split("¦")]; assert len(p) == 3 and all(p), f"{where}: {v}"; return p


def exams():
    """{chapter: the exam training}: q = [label, options, number of the right one, [ar, en, de]]"""
    out, c = {}, None
    for n, l in enumerate((SRC / "c1_exam.txt").read_text(encoding="utf-8").splitlines(), 1):
        at = f"c1_exam.txt:{n}"
        if l.startswith("@ "): c = out[l[2:].strip()] = {"k": "", "like": "", "t": "", "min": 0, "p": [], "b": [], "who": {}, "lines": [], "q": []}; continue
        if not l.strip() or l[0] == "#": continue
        k, v = l[0], l[2:].strip()
        if k == "K": c["k"], c["like"], c["t"], m = (x.strip() for x in v.split("|")); c["min"] = int(m)
        elif k == "P": c["p"].append(v)
        elif k == "B": c["b"].append(v.split(" = ", 1))
        elif k == "N": a, b = v.split(" = "); c["who"][a] = b
        elif k == "H": c["lines"].append(v.split(" = ", 1))
        elif k == "Q":
            label, o = v.rsplit(" = ", 1); o = [x.strip() for x in o.split("|")]; right = o[0]
            if c["b"]: o = [b[0] for b in c["b"]] + ([] if c["k"] == "sentences" else ["–"])
            else: random.Random(f"{c['t']}{label}").shuffle(o)
            assert right in o and len(set(o)) == len(o), at; c["q"].append([label, o, o.index(right)])
        elif k == "E": assert len(c["q"][-1]) == 3, at; c["q"][-1].append(three(v, at))
        else: raise AssertionError(at)
    for i, x in out.items():
        assert all(len(q) == 4 for q in x["q"]), i; gaps = re.findall(r"\[(\d+)\]", " ".join(x["p"]))
        assert not x["p"] or gaps == [q[0] for q in x["q"]] == [str(k + 1) for k in range(len(gaps))], (i, gaps)
        assert not x["lines"] or {a for a, _ in x["lines"]} == set(x["who"]), i
    return out


# word of the gap -> a word of the same chapter that would fit there just as well, so it is not offered
FITS = {"Reparierbarkeit": "Umweltbelastung", "Auslaufmodell": "Notwendigkeit", "Aufteilung": "Umgestaltung", "Entsorgung": "Verschwendung", "Verschwendung": "Entsorgung",
        "Überzeugung": "Einsicht", "verarbeitet": "verknüpft", "entlasten": "schonen"}


def gaps(t, LEX):
    """Sentences of the text with one word of the chapter missing: [before, word, after, three other words of the chapter, [Arabic, English, German] meaning of the word]."""
    sents = [s for p in t["paras"] for s in re.split(r"(?<=[.!?])\s+(?=[A-ZÄÖÜ„])", p)]; found, used = [], set()
    for k in t["voc"]:
        lem = LEX[k][0]; stem = re.sub(r"(ern|eln|en|n|e)$", "", lem.lower())
        if len(stem) < 5: continue
        for i, s in enumerate(sents):
            m = next((m for m in re.finditer(r"[A-Za-zÄÖÜäöüß-]+", s) if m[0].lower().startswith(stem) and len(m[0]) <= len(lem) + 4 and (m.start() > 0)), None)
            if m and i not in used and 30 < len(s) < 230: used.add(i); found.append([s[:m.start()], m[0], s[m.end():], LEX[k]]); break
    out = []
    for n, (a, w, b, (lemma, form, ar, en)) in enumerate(found):
        rest = [x[1] for x in found[n + 1:] + found[:n] if x[1].lower() != w.lower() and x[1] != FITS.get(w)]; same = [x for x in rest if x[0].isupper() == w[0].isupper()]
        out.append([a, w, b, list(dict.fromkeys(same + rest))[:3], [f"{lemma} = {ar}", f"{lemma} = {en}", f"{lemma}: {form}" if form else lemma]])
    return out[:7]


def build():
    J = lambda f: json.loads((LV / f).read_text(encoding="utf-8")); X = parse(); WHY, EX = whys(), exams(); assert set(WHY) | set(EX) <= set(X)
    T, G, H = J("C1/reading.json")["texts"], J("C1/grammar.json")["topics"], J("C1/listening.json")["items"]
    W, S, LEX = J("C1/writing.json")["tasks"], J("C1/speaking.json")["units"], J("common/reading.json")["lex"]
    ch = []
    for i, t in enumerate(T[:16]):
        x, g, h, why = X[t["id"]], G[i], H[i], WHY.get(t["id"], {"W": [], "Y": []})
        assert len(x["K"]) == len(x["R"]) == 4 and len(x["D"]) >= 5 and len(x["M"]) == 3 and len(x["S"]) >= 3 and len(x["U"]) >= 3 and len(x["Q"]) == 5 and x["L"] and x["P"] and x["I"] and len(why["W"]) == len(x["U"]), t["id"]
        ch.append({"id": t["id"], "t": t["title"], "ar": t["ar"], "en": t["en"], "img": "/learn/img/" + t["img"], "i": x["I"], "k": [[de, ar, en] for (de, en), ar in zip(x["K"], x["R"])],
                   "p": t["paras"], "voc": [[*LEX[k]] for k in t["voc"]], "vid": why["Y"] or [v for v in t.get("vid") or [] if v[1]][:2],
                   "L": x["L"][0], "gap": gaps(t, LEX), "M": [[a, [w.strip() for w in b.split(",")]] for a, b in x["M"]], "D": x["D"], "S": x["S"], "U": [[*u, w] for u, w in zip(x["U"], why["W"])], "Q": x["Q"], "P": x["P"][0], "A": x["A"], "C": x["C"], "T": x["T"], "V": x["V"],
                   "g": {k: g[k] for k in ("id", "de", "ar", "en", "r", "f", "x")}, "h": {k: h[k] for k in ("id", "t", "who", "lines", "words", "sit") if k in h},
                   "w": W[i]["id"] if i < len(W) and not x["V"] else "", "s": S[i]["id"] if i < len(S) else "", "st": S[i]["title"] if i < len(S) else ""})
        assert ch[-1]["V"] or ch[-1]["w"], t["id"]; assert ch[-1]["vid"], f"{t['id']}: no film"
        if t["id"] in EX: ch[-1]["E"] = EX[t["id"]]
    return {"v": 1, "ch": ch}


def spoken_lines():
    """The lines of the exam training that are heard, with their voices: [speaker, text]."""
    for c in build()["ch"]: yield from c.get("E", {}).get("lines", [])


def spoken():
    """What the book reads aloud besides the lessons' own recordings (used by tools/voice_build.py)."""
    for c in build()["ch"]:
        yield c["i"]; yield c["L"][1]; yield from (" ".join(s) + "." for s in c["S"]); yield from (u[2] for u in c["U"]); yield from (w[0] for w in c["h"]["words"])
        yield from (a for a in c["A"] if not re.search("….+…", a)); yield from ((v[1][:4] + v[0]) if re.match(r"(der|die|das) ", v[1]) else v[0] for v in c["voc"])


if __name__ == "__main__":
    B = build(); out = Path(sys.argv[1]) if len(sys.argv) > 1 else LV / "C1" / "book.json"; s = json.dumps(B, ensure_ascii=False, separators=(",", ":")); out.write_text(s, encoding="utf-8")
    print(f"C1 book: {len(B['ch'])} chapters, {len(s) // 1024} KB, {sum(len(c['voc']) for c in B['ch'])} words, spoken {len(set(spoken()))}")
