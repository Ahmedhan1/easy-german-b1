#!/usr/bin/env python3
"""Our own questions on every three or four pages of a course book (reader/kbq-<band>.js).

  build.py PAGES BOOKDATA        PAGES = folder with <BOOK>_<nnn>.txt (words seen on a page, private), BOOKDATA = our own books (private)

Nothing of a page is copied: a page only decides WHICH of our own words are asked. The words, their meanings, their example
sentences and the grammar questions are ours (word lists of our books, content of the platform, recordings of the platform).
A question: {k: kind, …}   m = meaning, a = article, g = word in our sentence, t = write it, h = listen, c = grammar choice, o = word order"""
import collections, glob, json, random, re, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent; REPO = HERE.parents[2]; APP = REPO / "10_platform"; PG, BD = Path(sys.argv[1]), Path(sys.argv[2])
CB = json.loads((APP / "tools/milestones/coursebooks.json").read_text()); G = {t["id"]: t for t in json.loads((APP / "public/learn/grammar.json").read_text())["topics"]}
VOICE = set(json.loads((APP / "public/learn/voice.json").read_text()))
GRAM = {  # the grammar of each chapter, in our own topics
 "A1": {1: "praesens pronomen satzbau", 2: "plural sein-haben satzbau", 3: "artikel negation imperativ", 4: "vokalwechsel akkusativ hoeflich", 5: "zahlen-zeit modalverben possessiv", 6: "trennbar pronomen sein-haben", 7: "dativ akkusativ", 8: "imperativ modalverben", 9: "dativ negation", 10: "perfekt satzbau", 11: "perfekt dativ trennbar", 12: "satzbau vokalwechsel hoeflich"},
 "A2": {1: "perfekt nebensaetze", 2: "praeteritum wechselpraep", 3: "komparation nebensaetze", 4: "reflexiv temporal", 5: "adjektive dativ", 6: "futur adjektive", 7: "praep-richtung nebensaetze", 8: "konjunktiv2 temporal", 9: "dativ infinitiv-zu", 10: "wechselpraep temporal", 11: "konjunktiv2 verben-praep", 12: "verben-praep nebensaetze"},
 "B1": {}, "B2": {}}
GRAM.update({k: {int(a): b for a, b in v.items()} for k, v in json.loads((HERE / "grammar_b.json").read_text()).items()} if (HERE / "grammar_b.json").exists() else {})
OUT = re.compile(r"\b(Bier|Wein|Sekt|Alkohol\w*|Schnaps|Cocktail|betrunken|Kneipe|Bar|Club|Disko\w*|Disco|Party|Schwein\w*|Schinken|Speck|Kuss|küssen|Sex\w*|schwul|lesbisch|Zigarette\w*|rauchen|Raucher\w*|Bikini|nackt|Casino|Wette|Lotto|Hölle|Teufel|verdammt|Mist|Scheiß\w*|blöd|doof|Idiot|töten|Mord\w*|Leiche|Waffe\w*|Gott|Kirche|Weihnacht\w*|Ostern|Silvester|Karneval|Fasching|flirten|verliebt|Liebe\w*|Date|Partner\w*|Affäre|Tattoo|Drogen?|Droge\w*|Krieg\w*|Bombe\w*)\b", re.I)
def key(v, t):
    h = 0x811C9DC5
    for c in v + "|" + " ".join(t.split()): h = ((h ^ ord(c)) * 16777619) & 0xFFFFFFFF
    return f"{v}{h:08x}"
def said(t): return next((w for w, v in (("N", "h"), ("A", "f"), ("D", "n"), ("C", "s")) if key(v, t) in VOICE), None)
AR = {}
for f in sorted((HERE.parent / "i18n/ar").glob("vocab_*.tsv")):
    for l in f.read_text(encoding="utf-8").splitlines():
        p = l.split("\t")
        if len(p) >= 3 and p[2].strip(): AR.setdefault((p[0], p[1]), p[2].strip())
RANK = {"A1": 1, "A2": 2, "B1": 3, "B2": 4}; V = {}
BLV = {**{b: "A1" for b in range(1, 6)}, **{b: "A2" for b in range(6, 17)}, **{b: "B1" for b in range(17, 21)}, **{b: "B2" for b in range(21, 28)}}
for f in sorted(glob.glob(str(BD / "*.js")), key=lambda x: int(Path(x).stem)):
    s = Path(f).read_text(encoding="utf-8"); B = json.loads(s[s.index("{"):s.rindex("}") + 1]); lv = str(B["book"].get("code", ""))[:2]
    for ch in B["chapters"]:
        for v in ch.get("vocabulary") or []:
            de, en = v["de"].strip(), (v.get("en") or "").strip(); ar = AR.get((v["de"], v["en"]))
            if not ar or not en or OUT.search(de) or OUT.search(v.get("example_new") or "") or len(de) > 28 or "/" in de or "(" in de or "…" in de or "," in de: continue
            pos = "N" if v.get("article") in ("der", "die", "das") else "V" if "erb" in str(v.get("pos")) and "Adv" not in str(v.get("pos")) else "A" if "Adj" in str(v.get("pos")) else "X"
            head = re.sub(r"^sich ", "", de)
            if " " in head or len(head) < 3 or (pos == "N") != head[0].isupper(): continue
            V.setdefault((head.lower() if pos != "N" else head), {"de": de, "h": head, "art": v.get("article") if pos == "N" else "", "pl": (v.get("plural") or "") if pos == "N" else "", "en": en, "ar": ar, "ex": (v.get("example_new") or "").strip(), "lv": lv, "pos": pos})
BASIC = set("ich du er sie es wir ihr und oder aber nicht ja nein sein haben werden machen gehen kommen sagen gut hier da so auch noch nur sehr mit von in an auf für wie was wer wo wann der die das ein eine kein mein dein sich".split())
full = lambda w: (w["art"] + " " if w["art"] else "") + w["de"]
def forms(w):
    h = w["h"]; F = {h, h.lower(), h.capitalize()} if w["pos"] != "N" else {h}
    if w["pos"] == "N" and w["pl"]: F.add(w["pl"].split()[-1])
    if w["pos"] == "V" and h.endswith("en") and len(h) > 4: F |= {h[:-2] + e for e in ("e", "st", "t", "te")} | {"ge" + h[:-2] + "t"}
    if w["pos"] == "A": F |= {h + e for e in ("e", "en", "er", "es")}
    return F
def uniq(L, k):
    seen, o = set(), []
    for x in L:
        if k(x) not in seen: seen.add(k(x)); o.append(x)
    return o
def near(w, pool, rnd, n=3):
    """n other words of the same kind with a clearly different meaning"""
    c = [x for x in pool if x["pos"] == w["pos"] and x is not w and x["ar"] != w["ar"] and x["en"] != w["en"] and not (set(re.findall(r"\w{4,}", x["en"].lower())) & set(re.findall(r"\w{4,}", w["en"].lower()))) and not (set(re.findall(r"\w{3,}", x["ar"])) & set(re.findall(r"\w{3,}", w["ar"])))]
    c = uniq(uniq(rnd.sample(c, len(c)), lambda x: x["ar"]), lambda x: x["en"]); c.sort(key=lambda x: abs(len(x["de"]) - len(w["de"])) > 5); return c[:n]
def segs(u):
    a, z = u[3], u[4]; k = max(1, round((z - a + 1) / 3.6)); e = [a + round(i * (z - a + 1) / k) for i in range(k + 1)]; return [(e[i], e[i + 1] - 1) for i in range(k)]   # the same cut as tools/milestones/daily.py
def mix(o, rnd):
    i = list(range(len(o))); rnd.shuffle(i); return [o[j] for j in i], i.index(0)
def build(lv, b, used, gused):
    out = {}; book = json.loads((HERE / "books.json").read_text())[str(b[0])]; pool = [w for w in V.values() if RANK.get(w["lv"], 9) <= RANK[lv]]; lvpool = [w for w in pool if w["lv"] == lv or lv == "A1"]
    IX = collections.defaultdict(list)
    for w in pool:
        for f in forms(w): IX[f].append(w)
    for u in b[2]:
        TX = {}
        for n in range(u[3], u[4] + 1):
            f = PG / f"{book}_{n:03d}.txt"; TX[n] = re.findall(r"[A-Za-zÄÖÜäöüß]{3,}", f.read_text()) if f.exists() else []
        def words(a, z):
            c = collections.Counter(); W = {}
            for n in range(a, z + 1):
                for t in set(TX[n]):
                    for w in IX.get(t, []): c[w["de"]] += 1; W[w["de"]] = w
            return sorted((w for w in W.values() if w["h"].lower() not in BASIC), key=lambda w: (used[w["de"]], w["lv"] != lv, -len(w["ex"] and "x"), w["de"]))
        whole = words(u[3], u[4])
        for a, z in segs(u):
            rnd = random.Random(f"{book}{a}"); L = words(a, z); L = L[:14] + [w for w in whole if w not in L][:max(0, 9 - len(L))]; Q = []; done = set()
            def take(ok):
                w = next((w for w in L if w["de"] not in done and ok(w)), None)
                if w: done.add(w["de"]); used[w["de"]] += 1
                return w
            for k in ("m", "g", "a", "h", "m", "t", "g", "a", "t"):
                if k == "m":
                    w = take(lambda w: len(near(w, lvpool, random.Random(1))) == 3)
                    if not w: continue
                    N = [w] + near(w, lvpool, rnd); o, i = mix(N, rnd); Q.append({"k": "m", "w": full(w), "ar": [x["ar"] for x in o], "en": [x["en"] for x in o], "a": i, **({"v": said(full(w))} if said(full(w)) else {})})
                elif k == "a":
                    w = take(lambda w: w["art"] and w["pl"] != "-" and not re.search(r"(leute|eltern)$", w["h"].lower()))
                    if w: Q.append({"k": "a", "w": w["h"], "a": ["der", "die", "das"].index(w["art"]), "ar": w["ar"], "en": w["en"], **({"v": said(full(w))} if said(full(w)) else {})})
                elif k == "h":
                    w = take(lambda w: said(full(w)) or said(w["de"]))
                    if w:
                        c = [x for x in pool if x["pos"] == w["pos"] and x is not w]; rnd.shuffle(c); c.sort(key=lambda x: (x["h"][0].lower() != w["h"][0].lower(), abs(len(x["h"]) - len(w["h"])))); f0 = full if said(full(w)) else (lambda x: x["de"])
                        o, i = mix([w] + c[:3], rnd); Q.append({"k": "h", "s": f0(w), "v": said(f0(w)), "o": [f0(x) for x in o], "a": i, "ar": w["ar"], "en": w["en"]})
                elif k == "g":
                    w = take(lambda w: w["ex"] and w["pos"] in "NVA" and len(re.findall(r"(?<!\w)" + re.escape(w["h"]) + r"(?!\w)", w["ex"])) == 1 and 4 <= len(w["ex"].split()) <= 14)
                    if w:
                        c = [x for x in near(w, lvpool, rnd, 40) if x["art"] == w["art"]][:3]
                        if len(c) < 3: continue
                        o, i = mix([w] + c, rnd); Q.append({"k": "g", "s": re.sub(r"(?<!\w)" + re.escape(w["h"]) + r"(?!\w)", "___", w["ex"], count=1), "o": [x["h"] for x in o], "a": i, "ar": w["ar"], "en": w["en"]})
                else:
                    w = take(lambda w: w["pos"] in "NVA" and 4 <= len(w["h"]) <= 12)
                    if w: Q.append({"k": "t", "w": full(w), "ar": w["ar"], "en": w["en"]})
            ts = [f"{lv.lower()}-{x}" for x in GRAM[lv].get(u[1], "").split()]; assert all(t in G for t in ts), (lv, u[1], ts)
            def gq(o):
                c = sorted(((gused[(t, i)], j, i, t, q) for j, t in enumerate(ts) for i, q in enumerate(G[t]["q"]) if (q.get("t") == "order") == o and (o or (q.get("o") and q.get("a") is not None and not q.get("t"))) and not OUT.search(json.dumps(q, ensure_ascii=False))), key=lambda x: (x[0], (x[1] + a) % max(1, len(ts)), x[2]))
                if not c: return None
                gused[(c[0][3], c[0][2])] += 1; return c[0][4]
            for o in (False, True, False):
                q = gq(o)
                if not q: continue
                if o: Q.append({"k": "o", "o": q["o"], "ar": q["m"]["ar"], "en": q["m"]["en"]}) if q.get("m") else None
                else: oo, i = mix(q["o"][q["a"]:q["a"] + 1] + [x for j, x in enumerate(q["o"]) if j != q["a"]], rnd); Q.append({"k": "c", "q": q["q"], "o": oo, "a": i, **{l: (q.get("x") or {}).get(l, "") for l in ("ar", "en")}})
            out[f"{a}-{z}"] = Q[:12]
    return out
if __name__ == "__main__":
    want = set(sys.argv[3:])
    for lv in ("A1", "A2", "B1", "B2"):
        used, gused = collections.Counter(), collections.Counter()
        for b in CB[lv]["b"]:
            if want and str(b[0]) not in want: continue
            o = build(lv, b, used, gused); p = HERE.parent / f"reader/kbq-{b[0]}.js"; p.write_text("/* our own questions on the pages of this book, written by kbq/build.py */\nwindow.DabeiKBQ=" + json.dumps(o, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
            n = [len(x) for x in o.values()]; print(b[0], lv, len(o), "steps", sum(n), "questions", min(n), "-", max(n), collections.Counter(q["k"] for x in o.values() for q in x), p.stat().st_size // 1024, "KB")
