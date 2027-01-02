#!/usr/bin/env python3
"""Builds the static learning content of the student app (all texts written by hand, nothing generated):

  content/learn/reading.txt + content/learn/lex.tsv  ->  public/learn/reading.json
  content/learn/*.json (exams, writing, fun, listening, speaking)         ->  checked and copied to public/learn/
  content/learn/beruf/*.txt (Ausbildung centre, format in pflege.txt) ->  public/learn/beruf.json
  content/learn/azubi/*.txt (the course "Your way to an Ausbildung")  ->  "way" in public/learn/beruf.json

  python3 tools/learn_build.py            build; stops if a word of a reading text has no dictionary entry
  python3 tools/learn_build.py --missing  only list the words that still need an entry in lex.tsv

lex*.tsv: lemma <TAB> other forms (comma separated) <TAB> grammar (article/plural, verb forms) <TAB> Arabic <TAB> English
"""
import learn_checks  # check lists and titles in three languages
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = os.path.join(ROOT, "content", "learn"), os.path.join(ROOT, "public", "learn")
WORD = re.compile(r"[A-Za-zÄÖÜäöüßé]+(?:-[A-Za-zÄÖÜäöüßé0-9]+)*")


def read_lex():
    lex, forms, low = [], {}, {}   # low: lower-case fallback of a form; an entry written exactly so is stronger (weg – Weg, morgen – Morgen)
    files = sorted((x for x in os.listdir(SRC) if x.startswith("lex") and x.endswith(".tsv")), key=lambda x: (int(re.match(r"lex(\d+)", x).group(1)), x))   # by number: as text lex10 came before lex1 and its special meanings won
    lines = [ln for f in files for ln in open(os.path.join(SRC, f), encoding="utf-8")]
    base = sum(1 for f in files[:6] for _ in open(os.path.join(SRC, f), encoding="utf-8"))   # lex1–lex6 keep their old behaviour
    rows = list(enumerate(lines, 1))
    for n, ln in [r for r in rows if not r[1].startswith("+")] + [r for r in rows if r[1].startswith("+")]:   # "+" lines last: their word may stand in any file
        if not ln.strip() or ln.startswith("#"): continue
        p = ln.rstrip("\n").split("\t")
        if p[0].startswith("+"):   # +lemma <TAB> more forms of a word that is already in the dictionary
            i = next((j for j, e in enumerate(lex) if e[0] == p[0][1:]), None)
            if i is None or len(p) != 2: sys.exit(f"lex.tsv line {n}: +lemma of a known word and its forms expected: {ln!r}")
            for f in [x.strip() for x in p[1].split(",") if x.strip()]:
                forms.setdefault(f, i); low.setdefault(f.lower(), i)
            continue
        if len(p) != 5: sys.exit(f"lex.tsv line {n}: 5 columns expected, got {len(p)}: {ln!r}")
        lemma, other, gram, ar, en = (x.strip() for x in p)
        known = next((j for j, e in enumerate(lex) if e[0] == lemma), None)
        if known is not None and n > base:   # a later file lists a word again: only its new forms count
            for f in [x.strip() for x in other.split(",") if x.strip()]:
                forms.setdefault(f, known); low.setdefault(f.lower(), known)
            continue
        i = len(lex); lex.append([lemma, gram, ar, en])
        for f in [lemma] + [x.strip() for x in other.split(",") if x.strip()]:
            forms.setdefault(f, i); low.setdefault(f.lower(), i)   # same form, two words: the first one wins
    return lex, {**low, **forms}


def read_texts():
    texts, cur, part = [], None, None
    lines = [ln for f in sorted(x for x in os.listdir(SRC) if x.startswith("reading") and x.endswith(".txt")) for ln in open(os.path.join(SRC, f), encoding="utf-8")]
    for ln in lines:
        ln = ln.rstrip("\n")
        if ln.startswith("#") and part != "body": continue
        if ln.startswith("@text "):
            cur = {"id": ln.split()[1], "paras": [], "q": [], "voc": [], "ex": []}; texts.append(cur); part = "head"; body = []; continue
        if cur is None: continue
        if ln == "---":
            if part == "head": part = "body"; body = []
            else: cur["paras"] = [" ".join(x.split("\n")).strip() for x in "\n".join(body).split("\n\n") if x.strip()]; part = "q"
            continue
        if part == "head" and ln.strip():
            k, v = ln.split(" ", 1); cur[k] = int(v) if k == "min" else v.strip()
        elif part == "body": body.append(ln)
        elif part == "q" and ln.startswith("V "):
            cur["voc"] += [x.strip() for x in ln[2:].split(" ; ") if x.strip()]
        elif part == "q" and ln.startswith("E "):
            f = [x.strip() for x in ln[2:].split(" | ")]
            if len(f) != 3: sys.exit(f"{cur['id']}: E expression | Arabic | English expected: {ln}")
            cur["ex"].append(f)
        elif part == "q" and ln.startswith("Q "):
            t, rest = ln[2:].split(" | ", 1); f = [x.strip() for x in rest.split(" | ")]
            if t == "order":   # sentences in the order of the text; the app shuffles them
                cur["q"].append({"t": "order", "o": [o.strip() for o in f[0].split(" ; ")], "x": {"ar": f[1], "en": f[2]}})
            elif t == "mc":
                opts = [o.strip() for o in f[1].split(" ; ")]; a = [i for i, o in enumerate(opts) if o.startswith("*")]
                if len(a) != 1: sys.exit(f"{cur['id']}: one right option (*) expected: {ln}")
                cur["q"].append({"t": "mc", "q": f[0], "o": [o.lstrip("*") for o in opts], "a": a[0], "x": {"ar": f[2], "en": f[3]}})
            else:
                cur["q"].append({"t": "rf", "q": f[0], "a": 0 if f[1] == "r" else 1, "x": {"ar": f[2], "en": f[3]}})
    return texts


def main():
    lex, forms = read_lex(); texts = read_texts(); missing = {}
    for t in texts:
        t["words"] = sum(len(WORD.findall(p)) for p in t["paras"])
        for p in t["paras"] + [q.get("q", "") for q in t["q"]] + [o for q in t["q"] for o in q.get("o", [])]:
            for w in WORD.findall(p):
                if w not in forms and w.lower() not in forms: missing.setdefault(w, t["id"])
        for v in t["voc"]:
            if v not in forms: missing.setdefault(v, t["id"] + " (V)")
    if missing or "--missing" in sys.argv:
        for w, i in sorted(missing.items(), key=lambda x: (x[1], x[0].lower())): print(i, w)
        print(len(missing), "words without an entry"); sys.exit(1 if missing else 0)
    used = sorted({forms.get(w, forms.get(w.lower())) for t in texts for p in t["paras"] + [q.get("q", "") for q in t["q"]] + [o for q in t["q"] for o in q.get("o", [])] for w in WORD.findall(p)})
    used = sorted(set(used) | {forms[v] for t in texts for v in t["voc"]})
    remap = {old: new for new, old in enumerate(used)}
    for t in texts: t["voc"] = [remap[forms[v]] for v in t["voc"]]
    out = {"lex": [lex[i] for i in used], "forms": {f: remap[i] for f, i in sorted(forms.items()) if i in remap}, "texts": texts}
    os.makedirs(OUT, exist_ok=True)
    json.dump(out, open(os.path.join(OUT, "reading.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    for t in texts: print(f'{t["lv"]} {t["id"]}: {t["words"]} words, {len(t["q"])} questions, {len(t["voc"])} words, {len(t["ex"])} expressions')
    print(len(out["lex"]), "dictionary entries,", len(out["forms"]), "forms")
    L = json.load(open(os.path.join(SRC, "listening.json"), encoding="utf-8"))
    L["items"] += read_listen()
    ids = [d["id"] for d in L["items"]]; assert len(ids) == len(set(ids)), "listening: an id is used twice"
    for d in L["items"]:   # listening: every line by a known speaker, every question with one right answer among 3 options
        assert all(w in d["who"] and t.strip() for w, t in d["lines"]), d["id"]
        assert all(len(o) == 3 and 0 <= a < 3 for _, o, a, *_ in d["q"]), d["id"]
    Sp = json.load(open(os.path.join(SRC, "speaking.json"), encoding="utf-8"))
    for u in Sp["units"]:   # speaking: every model line by a known speaker, phrases de|ar|en
        assert u["lines"] and all(w in u["who"] and t.strip() for w, t in u["lines"]), u["id"]
        assert all(len(p) == 3 for p in u["phr"]), u["id"]
        assert not u.get("img") or os.path.exists(os.path.join(OUT, "img", u["img"])), u["id"]
    for name in ("exams", "writing", "fun", "listening", "speaking"):
        f = os.path.join(SRC, name + ".json")
        if os.path.exists(f):
            d = L if name == "listening" else json.load(open(f, encoding="utf-8")); name in ("writing", "speaking") and learn_checks.apply(name, d); json.dump(d, open(os.path.join(OUT, name + ".json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":")); print(name + ".json ok")
    LV = json.load(open(os.path.join(SRC, "lesson_videos.json"), encoding="utf-8")); seen = set()   # lesson id -> [[YouTube id, title ("" = the lesson's own title), seconds]]: the video inside the lesson
    for name, key in (("reading", "texts"), ("listening", "items"), ("speaking", "units"), ("writing", "tasks")):
        f = os.path.join(OUT, name + ".json"); d = json.load(open(f, encoding="utf-8"))
        for x in d[key]:
            if x["id"] in LV: x["vid"] = LV[x["id"]]; seen.add(x["id"])
        if name == "reading":   # vw: six nouns of the text that few other texts use, asked while the video runs
            tok = {x["id"]: set(re.findall(r"[A-ZÄÖÜ][a-zäöüß]{3,}", " ".join(map(str, x["paras"])))) for x in d["texts"]}; df = {}
            for w in tok.values():
                for y in w: df[y] = df.get(y, 0) + 1
            noun = {e[0]: e[1:4] for e in d["lex"] if re.match(r"(der|die|das) [A-ZÄÖÜ]", e[1]) and e[2] and e[3]}
            for x in d["texts"]:
                vw = {}
                for y in sorted(tok[x["id"]] & set(noun), key=lambda y: (df[y], y)): vw.setdefault(noun[y][1], [noun[y][0].split(",")[0], noun[y][1], noun[y][2]])
                x["vw"] = list(vw.values())[:6]; assert len(x["vw"]) >= 3, x["id"]
        none = [x["id"] for x in d[key] if "vid" not in x]; assert not none, f"{name}: no video for {none}"
        json.dump(d, open(f, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    assert seen == set(LV), f"lesson_videos.json: unknown lessons {set(LV) - seen}"; print("videos inside the lessons:", len(seen))
    for t in texts: assert not t.get("img") or os.path.exists(os.path.join(OUT, "img", t["img"])), t["id"] + ": image missing " + t["img"]
    G = read_grammar(texts); json.dump({"topics": G}, open(os.path.join(OUT, "grammar.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    import gram_places; gram_places.main()   # the passages that show the rule, inside the lesson
    HD = json.load(open(os.path.join(SRC, "heard.json"), encoding="utf-8")); VD = os.path.join(OUT, "..", "app", "vq"); os.makedirs(VD, exist_ok=True); keep = {v[0] for x in LV.values() for v in x}   # what is said in each lesson video, one small file per video (served without the Worker)
    for f in os.listdir(VD):
        if f[:-5] not in HD or f[:-5] not in keep: os.remove(os.path.join(VD, f))
    for k, q in HD.items():
        assert all(a[0] < b[0] for a, b in zip(q, q[1:])) and all(len(set(x[2])) == 3 for x in q), k
        if k in keep: json.dump(q, open(os.path.join(VD, k + ".json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("videos with questions of their own:", len(os.listdir(VD)))
    WT = {}   # films without them: a task for watching that the learner checks alone, and questions about the words of the lesson
    for ln in open(os.path.join(SRC, "watch_tasks.txt"), encoding="utf-8"):
        if ln.startswith("#") or not ln.strip(): continue
        f = [x.strip() for x in ln.split("¦")]; assert len(f) == 7 and all(f), ln
        WT.setdefault(f[0], []).append({"de": f[1], "ar": f[2], "en": f[3], "ck": {"de": f[4], "ar": f[5], "en": f[6]}})
    assert list(WT) == ["A1", "A2", "B1", "B2", "C1"] and min(map(len, WT.values())) >= 6, {k: len(v) for k, v in WT.items()}
    json.dump(WT, open(os.path.join(OUT, "..", "app", "watch.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("grammar.json ok:", len(G), "topics,", sum(len(g["q"]) for g in G), "exercises,", sum(len(g["v"]) for g in G), "videos,", sum(1 for g in G if not g["v"]), "without video")
    B = read_beruf(); B["way"] = read_way(); json.dump(B, open(os.path.join(OUT, "beruf.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("beruf.json ok:", len(B["fields"]), "fields,", sum(len(f["units"]) for f in B["fields"]), "dialogues,", sum(len(f["w"]) for f in B["fields"]), "words")


def read_grammar(texts):
    """content/learn/grammar_*.txt -> grammar topics (see the header of grammar_a.txt for the format).
    Videos come from grammar_videos.txt (id ¦ YouTube id ¦ channel ¦ title ¦ length; same ids, else the same topic at another level);
    K links the topic to reading texts whose grammar note matches."""
    V = {}
    for ln in open(os.path.join(SRC, "grammar_videos.txt"), encoding="utf-8"):
        p = [x.strip() for x in ln.split("¦")]
        if len(p) == 5: V.setdefault(p[0], []).append({"y": p[1], "ch": p[2], "t": p[3], "d": p[4]})
    out, cur = [], None
    for fn in sorted(x for x in os.listdir(SRC) if x.startswith("grammar_") and x.endswith(".txt") and x != "grammar_videos.txt"):
        for n, ln in enumerate(open(os.path.join(SRC, fn), encoding="utf-8"), 1):
            ln = ln.rstrip("\n"); where = f"{fn}:{n}"
            if not ln.strip() or ln.startswith("#"): continue
            tag, _, rest = ln.partition(" "); p = [x.strip() for x in rest.split(" | ")]
            if tag == "@g":
                assert len(p) == 5 and p[1] in ("A1", "A2", "B1", "B2", "C1"), where
                cur = {"id": p[0], "lv": p[1], "de": p[2], "en": p[3], "ar": p[4], "f": [], "x": [], "q": []}; out.append(cur)
            elif tag == "K": cur["k"] = rest.strip()
            elif tag == "O": cur["xt"] = rest.strip()   # extra practice behind this topic of the course: in the library, outside the weeks and the counts
            elif tag == "R": assert len(p) == 2, where; cur["r"] = {"ar": p[0], "en": p[1]}
            elif tag == "F": assert len(p) == 3, where; cur["f"].append(p)
            elif tag == "X": assert len(p) == 4, where; cur["x"].append(p)
            elif tag == "Q":
                assert len(p) == 4, where; o = [x.strip() for x in p[1].split(" ; ")]; assert len(o) == 3 and len(set(o)) == 3, where
                cur["q"].append({"q": p[0], "o": o, "a": 0, "x": {"ar": p[2], "en": p[3]}})
            else: raise SystemExit(f"{where}: unknown line {tag}")
    ids = [g["id"] for g in out]; assert len(ids) == len(set(ids)), "duplicate grammar id"
    for g in out:
        assert g.get("r") and len(g["f"]) >= 2 and len(g["x"]) >= 2 and len(g["q"]) >= 6, g["id"]
        suf = g["id"].split("-", 1)[1]
        vs = list(V.get(g["id"], []))   # own videos first, then the same topic at another level
        for k in V:
            if k != g["id"] and k.split("-", 1)[1] == suf: vs += [v for v in V[k] if v["y"] not in {x["y"] for x in vs}]
        g["v"] = vs[:2]
        rx = re.compile(g.pop("k", "^$"), re.I)
        g["rd"] = [t["id"] for t in texts if t.get("gram") and rx.search(t["gram"])][:6]
    pos = {g["id"]: i for i, g in enumerate(out)}
    for g in out: assert "xt" not in g or (g["xt"] in pos and "xt" not in out[pos[g["xt"]]] and out[pos[g["xt"]]]["lv"] == g["lv"]), g["id"]
    gram_steps(out); gram_de(out); gram_finer(out); gram_gaps(out)
    return out


def gram_gaps(G):
    """content/learn/gaps.txt: exercises in which the student writes the form (t gap; o: every accepted answer, the first one is shown)"""
    BY = {g["id"]: g for g in G}; g = None
    for n, ln in enumerate(open(os.path.join(SRC, "gaps.txt"), encoding="utf-8"), 1):
        ln = ln.rstrip("\n"); w = f"gaps.txt:{n}"
        if not ln.strip() or ln.startswith("#"): continue
        tag, _, r = ln.partition(" "); p = [x.strip() for x in r.split(" | ")]
        if tag == "@": g = BY[p[0]]; continue
        assert tag == "G" and len(p) == 5 and p[0].count("___") == 1, w; o = [x.strip() for x in p[1].split(" ; ")]; assert all(o) and len(set(o)) == len(o), w
        g["q"].append({"t": "gap", "q": p[0], "o": o, "x": {"ar": p[2], "en": p[3], "de": p[4]}})
    for g in G: assert sum(q.get("t") == "gap" for q in g["q"]) >= 2, f'gaps.txt: {g["id"]}'


def gram_finer(G):
    """content/learn/finer_points.txt: what the rule leaves open (n: exceptions and distinctions, at least two per topic) and why
    speakers of Arabic get it wrong (y). German endings such as -st keep their place in an Arabic line with a mark on both sides."""
    BY = {g["id"]: g for g in G}; g = None
    ends = lambda s: re.sub(r"(?<![\w\u200e-])(-[A-Za-zäöüß]+(?:, -[A-Za-zäöüß]+)*)(?![\w\u200e-])", "\u200e\\1\u200e", s)
    for n, ln in enumerate(open(os.path.join(SRC, "finer_points.txt"), encoding="utf-8"), 1):
        ln = ln.rstrip("\n"); w = f"finer_points.txt:{n}"
        if not ln.strip() or ln.startswith("#"): continue
        tag, _, r = ln.partition(" "); p = [x.strip() for x in r.split(" | ")]
        if tag == "@": g = BY[p[0]]; assert "n" not in g, w; g["n"] = []; continue
        if tag == "Y": assert len(p) == 1 and "y" not in g, w; g["y"] = ends(p[0]); continue
        assert tag == "N" and len(p) == 3, w; g["n"].append({"ar": ends(p[0]), "en": p[1], "de": p[2]})
    for g in G: assert len(g.get("n", [])) >= 2 and g.get("y"), f'finer_points.txt: {g["id"]} is incomplete'


def gram_de(G):
    """content/learn/notes_de.txt: the German wording of every note, beside the Arabic and the English one (nothing may be missing)"""
    D, cur = {}, None
    for ln in open(os.path.join(SRC, "notes_de.txt"), encoding="utf-8"):
        ln = ln.rstrip("\n")
        if ln.startswith("# "): cur = D.setdefault(ln[2:].strip(), {}); continue
        if ln.strip(): k, v = ln.split("|", 1); assert v.strip() and k not in cur, ln; cur[k] = v.strip()
    for g in G:
        N = D.get(g["id"], {}); used = set()
        def de(k):
            assert k in N, f'notes_de.txt: {g["id"]} {k} is missing'
            used.add(k); return N[k]
        g["r"]["de"], g["a"]["de"] = de("r"), de("a")
        for i, s in enumerate(g["s"]): s["de"] = de(f"s{i}")
        for i, x in enumerate(g["x"]): x.append(de(f"x{i}"))
        for i, q in enumerate(q for q in g["q"] if "x" in q): q["x"]["de"] = de(f"q{i}")
        for i, h in enumerate(g["t"]["h"]):
            if isinstance(h, list): h.append(de(f"h{i}"))
        for i, r in enumerate(g["t"]["r"]):
            for j, c in enumerate(r):
                if isinstance(c, list): c.append(de(f"c{i}.{j}"))
        assert used == set(N), f'notes_de.txt: {g["id"]} has unknown keys {set(N) - used}'


def gram_steps(G):
    """How a lesson explains its topic: the short answer (a) and the table (t) of the public page (content/seo/grammar_*.txt), then
    content/learn/steps_*.txt: the steps (s), the meaning of every example sentence (e, same rows and columns as f; lb = other
    column names) and, from the sentences marked *, exercises «build the sentence» (t order, w 1, m meaning, o the words in order)"""
    BY = {g["id"]: g for g in G}; mark = re.compile("[\u200e\u200f\u202a-\u202e\u2066-\u2069]"); two = lambda s: [x.strip() for x in s.split(" | ")]
    clean = lambda s: re.sub(r"\[\[([^\]|]+)\|[^\]]+\]\]", r"\1", mark.sub("", s)).strip()
    def cell(s):   # «wohnen (يسكن~to live)», «الشخص~Person»: [Arabic, English], one text when both are the same
        s = clean(s)
        if "~" not in s: return s
        m = re.match(r"^(.*?\()([^()~]*)~([^()]*)(\).*)$", s)
        if m: return [m[1] + m[2] + m[4], m[1] + m[3] + m[4]]
        return [x.strip() for x in s.split("~", 1)]
    seo = os.path.join(SRC, "..", "seo")
    for fn in ("grammar_1.txt", "grammar_2.txt", "grammar_3.txt"):
        g = None
        for ln in open(os.path.join(seo, fn), encoding="utf-8"):
            tag, _, r = ln.rstrip("\n").partition(" ")
            if tag == "@": g = BY.get(r.strip())
            elif g is None: continue
            elif tag == "A": p = two(r); g["a"] = {"ar": clean(p[0]), "en": clean(p[1])}
            elif tag == "T" and "t" not in g: g["t"] = {"h": [cell(x) for x in two(r)], "r": []}
            elif tag == "-": g["t"]["r"].append([cell(x) for x in two(r)])
    for fn in sorted(x for x in os.listdir(SRC) if re.fullmatch(r"steps_\w\.txt", x)):
        g = None
        for n, ln in enumerate(open(os.path.join(SRC, fn), encoding="utf-8"), 1):
            ln = ln.rstrip("\n"); w = f"{fn}:{n}"
            if not ln.strip() or ln.startswith("#"): continue
            tag, _, r = ln.partition(" ")
            if tag == "@": g = BY[r.strip()]; g["s"], g["e"] = [], []; continue
            if tag == "L": g["lb"] = [] if r.strip() == "-" else [x.strip() for x in r.split(" ; ")]; continue
            p = two(r); assert len(p) == 2, w
            if tag == "S": g["s"].append({"ar": p[0], "en": p[1]}); continue
            assert tag == "E", w; ar, en = ([x.strip() for x in y.split(" ; ")] for y in p); F = g["f"][len(g["e"])]; assert len(ar) == len(en) == 3, w
            row = []
            for de, a, b in zip(F, ar, en):
                assert (de == "–") == (a == "–"), f"{w}: {de}"
                if a.startswith("*"):
                    a = a[1:]; o = de.split(); assert 3 <= len(o) <= 9, f"{w}: {de}"
                    g["q"].append({"t": "order", "w": 1, "m": {"ar": a, "en": b}, "o": o})
                row.append([a, b])
            g["e"].append(row)
    for g in G: assert g.get("a") and g["t"]["r"] and len(g.get("s", [])) >= 3 and len(g["e"]) == len(g["f"]), g["id"]


def read_listen():
    """content/learn/listening_*.txt -> listening items (same shape as listening.json). Format:
    @h id | A1 | kind | title          kind: gespraech, telefon, durchsage, interview, monolog, nachrichten
    who A=Name ; B=Name ; C=… ; D=…    A/C women, B/D men (the recorded voices), N narrator
    sit Arabic | English | German      the situation
    pre Arabic | English               a task before listening (what to listen for)
    xt 1                               extra practice: in the library and in the daily plan, in no week of the course
    A: line …                          the lines in order
    W German | Arabic | English        key words and phrases
    Q question | right ; wrong ; wrong | Arabic | English   (the right option first, the app shuffles)"""
    items, cur = [], None
    for fn in sorted(x for x in os.listdir(SRC) if x.startswith("listening_") and x.endswith(".txt")):
        for n, ln in enumerate(open(os.path.join(SRC, fn), encoding="utf-8"), 1):
            ln = ln.rstrip("\n"); where = f"{fn}:{n}"
            if not ln.strip() or ln.startswith("#"): continue
            if ln.startswith("@h "):
                i, lv, kind, t = [x.strip() for x in ln[3:].split(" | ")]
                cur = {"id": i, "lv": lv, "kind": kind, "t": t, "who": {}, "lines": [], "words": [], "q": []}; items.append(cur); continue
            if cur is None: sys.exit(where + ": @h first")
            if ln == "xt 1": cur["xt"] = 1
            elif ln.startswith("who "): cur["who"] = dict(x.strip().split("=", 1) for x in ln[4:].split(" ; "))
            elif ln.startswith("sit "): a = [x.strip() for x in ln[4:].split(" | ")]; cur["sit"] = {"ar": a[0], "en": a[1], "de": a[2]}
            elif ln.startswith("pre "): a = [x.strip() for x in ln[4:].split(" | ")]; cur["pre"] = {"ar": a[0], "en": a[1]}
            elif ln.startswith("W "): cur["words"].append([x.strip() for x in ln[2:].split(" | ")])
            elif ln.startswith("Q "):
                f = [x.strip() for x in ln[2:].split(" | ")]
                if len(f) != 4: sys.exit(where + ": Q question | right ; wrong ; wrong | Arabic | English")
                cur["q"].append([f[0], [o.strip() for o in f[1].split(" ; ")], 0, {"ar": f[2], "en": f[3]}])
            elif re.match(r"^[ABCDN]: ", ln): cur["lines"].append([ln[0], ln[3:].strip()])
            else: sys.exit(where + ": unknown line: " + ln)
    return items


def read_beruf():
    """content/learn/beruf/*.txt -> {"fields": [...]}; stops on a malformed line (the format is described in pflege.txt)."""
    d, fields, cur, obj = os.path.join(SRC, "beruf"), [], None, None
    order = ["azubi", "visum", "bewerbung", "callcenter", "pflege", "mfa", "it", "hotel", "koch", "handel", "logistik", "kfz", "elektro", "erzieher"]
    tri = lambda *x: {"ar": x[0], "en": x[1]}
    for fn in sorted(os.listdir(d)):
        if not fn.endswith(".txt"): continue
        for n, ln in enumerate(open(os.path.join(d, fn), encoding="utf-8"), 1):
            ln = ln.rstrip("\n")
            if not ln.strip() or ln.startswith("#"): continue
            where = f"{fn}:{n}"
            def parts(k):
                p = [x.strip() for x in ln.split(":", 1)[1].split(" | ")]
                if len(p) != k: sys.exit(f"{where}: {k} parts expected: {ln}")
                return p
            if ln.startswith("@field "):
                id_, ic, lv, de, ar, en = [x.strip() for x in ln[7:].split(" | ")]
                cur = {"id": id_, "icon": ic, "lv": lv, "de": de, "t": tri(ar, en), "x": {}, "facts": [], "links": [], "vids": [], "w": [], "p": [], "units": [], "tasks": []}
                fields.append(cur); obj = cur; continue
            if ln.startswith("@more "): cur = obj = next(f for f in fields if f["id"] == ln[6:].strip()); continue
            if ln.startswith("@unit ") or ln.startswith("@task "):
                id_, lv, title = [x.strip() for x in ln[6:].split(" | ")]
                obj = {"id": id_, "lv": lv, "t": title}
                if ln.startswith("@unit "): obj.update({"who": {}, "sit": {}, "lines": [], "words": [], "q": []}); cur["units"].append(obj)
                else: obj.update({"task": {}, "need": [], "model": ""}); cur["tasks"].append(obj)
                continue
            k = ln.split(":", 1)[0]
            if k in ("x.ar", "x.en", "x.de"): cur["x"][k[2:]] = ln.split(":", 1)[1].strip()
            elif k == "fact": cur["facts"].append(parts(4))
            elif k == "link": cur["links"].append(parts(2))
            elif k == "vid": cur["vids"].append(parts(3))
            elif k == "p": cur["p"].append(parts(3))
            elif k == "w": (obj["words"] if obj is not cur else cur["w"]).append(parts(3))
            elif k == "who": obj["who"] = dict(x.strip().split("=", 1) for x in ln.split(":", 1)[1].split(";"))
            elif k in ("sit.ar", "sit.en"): obj["sit"][k[4:]] = ln.split(":", 1)[1].strip()
            elif k in ("A", "B"): obj["lines"].append([k, ln.split(":", 1)[1].strip()])
            elif k == "q":
                q, a, b, c, xa, xe = parts(6); obj["q"].append([q, [a, b, c], 0, tri(xa, xe)])
            elif k in ("t.ar", "t.en"): obj["task"][k[2:]] = ln.split(":", 1)[1].strip()
            elif k == "need": obj["need"] = [x.strip() for x in ln.split(":", 1)[1].split(";") if x.strip()]
            elif k == "model": obj["model"] = ln.split(":", 1)[1].strip()
            else: sys.exit(f"{where}: unknown line: {ln}")
    fields.sort(key=lambda f: order.index(f["id"]) if f["id"] in order else 99)
    for f in fields:
        assert f["x"].get("ar") and f["x"].get("en") and f["w"] and (f["units"] or f["tasks"]), f["id"]
        for u in f["units"]:
            assert set(u["who"]) == {"A", "B"} and len(u["lines"]) >= 6 and len(u["q"]) >= 3 and len(u["words"]) >= 5 and u["sit"].get("ar") and u["sit"].get("en"), u["id"]
        for t in f["tasks"]:
            assert t["task"].get("ar") and t["task"].get("en") and t["need"] and t["model"], t["id"]
            assert all(w.lower() in t["model"].lower() for w in t["need"]), t["id"] + ": the model text must contain every required word"
    ids = [u["id"] for f in fields for u in f["units"] + f["tasks"]]
    assert len(ids) == len(set(ids)), "duplicate unit id"
    return {"fields": fields}


VOICE = {"A": "C", "B": "D"}
SAID = {"de": ["Ich habe ungefähr eine Minute gesprochen.", "Ich habe ein Beispiel aus meinem Leben genannt.", "Ich habe frei gesprochen und nicht abgelesen."],
        "ar": ["تكلّمت حوالي دقيقة.", "ذكرت مثالًا من حياتي.", "تكلّمت من نفسي ولم أقرأ من ورقة."],
        "en": ["I spoke for about a minute.", "I gave an example from my own life.", "I spoke freely and did not read aloud."]}
def read_way():
    """content/learn/azubi/*.txt -> the course "Your way to an Ausbildung" (format: 1_verstehen.txt); stops on a malformed line."""
    d, where = os.path.join(SRC, "azubi"), ""
    def row(text, k):
        p = [x.strip() for x in text.split(" | ")]
        if len(p) != k or not all(p): sys.exit(f"{where}: {k} parts expected: {text}")
        return p
    tri = lambda de, ar, en: {"de": de, "ar": ar, "en": en}
    facts = {}
    for n, ln in enumerate(open(os.path.join(d, "facts.txt"), encoding="utf-8"), 1):
        if not ln.strip() or ln.startswith("#"): continue
        where = f"facts.txt:{n}"
        id_, state, date, de, ar, en, src, url = row(ln.strip(), 8)
        if state not in ("open", "seen", "open-question") or not re.match(r"\d{4}-\d\d-\d\d$", date) or not url.startswith("https://") or id_ in facts:
            sys.exit(f"{where}: state, date, address or name")
        facts[id_] = {"s": state, "d": date, "t": tri(de, ar, en), "src": src, "url": url}
    stages, units, unit, part = [], [], None, None
    for fn in sorted(os.listdir(d)):
        if fn == "facts.txt" or not fn.endswith(".txt"): continue
        for n, ln in enumerate(open(os.path.join(d, fn), encoding="utf-8"), 1):
            ln = ln.strip()
            if not ln or ln.startswith("#"): continue
            where = f"{fn}:{n}"
            if ln.startswith("@stage "):
                _, lv, de, ar, en = row(ln[7:], 5); stages.append({"lv": lv, "t": tri(de, ar, en), "units": []}); continue
            if ln.startswith("@unit "):
                id_, lv, de, ar, en, img = row(ln[6:], 6)
                unit = part = {"id": id_, "lv": lv, "t": tri(de, ar, en), "img": img, "goals": [], "info": {"de": [], "ar": [], "en": []}, "facts": [],
                               "w": [], "p": [], "checks": [], "see": [], "links": [], "tools": []}
                units.append(unit); stages[-1]["units"].append(id_); continue
            if ln == "@dialog":
                part = unit["talk"] = {"id": id_ + "-d", "lv": unit["lv"], "t": unit["t"]["de"], "who": {}, "sit": {}, "lines": [], "words": unit["w"], "q": []}; continue
            if ln.startswith("@read "):
                part = unit["read"] = {"id": id_ + "-r", "t": ln[6:].strip(), "text": [], "q": []}; continue
            if ln.startswith("@write "):
                lv, t = row(ln[7:], 2); part = unit["write"] = {"id": id_ + "-w", "lv": lv, "t": t, "task": {}, "need": [], "model": ""}; continue
            if ln.startswith("@say "):
                lv, t = row(ln[5:], 2)
                part = unit["say"] = {"id": id_ + "-s", "lv": lv, "title": t, "kind": "praesentieren", "exam": lv, "t": {}, "prep": [], "phr": unit["p"], "who": {"A": "Beispiel"}, "lines": [], "need": [], "check": SAID["de"], "ck": SAID}; continue
            if ln.startswith("@tool "):
                part = {"k": ln[6:].strip(), "rows": []}; unit["tools"].append(part)
                if part["k"] not in ("match", "case", "ask", "cv", "plan"): sys.exit(f"{where}: unknown tool")
                continue
            k, _, v = ln.partition(":"); v = v.strip()
            if k == "goal": unit["goals"].append(tri(*row(v, 3)))
            elif k == "check": unit["checks"].append(tri(*row(v, 3)))
            elif k.startswith("info.") and k[5:] in ("de", "ar", "en"): unit["info"][k[5:]].append(v)
            elif k == "fact":
                if v not in facts: sys.exit(f"{where}: no such fact: {v}")
                unit["facts"].append(v)
            elif k in ("w", "p"): unit[k].append(row(v, 3))
            elif k == "see": to, *t = row(v, 4); unit["see"].append({"to": to.split("/"), "t": tri(*t)})
            elif k == "link": unit["links"].append(row(v, 2))
            elif k == "who": part["who"] = dict(x.strip().split("=", 1) for x in v.split(";"))
            elif k.startswith("sit.") or (k == "t.de" and "task" in part) or (k.startswith("t.") and ("task" in part or "t" in part)):
                (part["sit"] if k.startswith("sit.") else part["task"] if "task" in part else part["t"])[k.split(".")[1]] = v
            elif k in ("A", "B"): part["lines"].append([k, v])
            elif k == "text": part["text"].append(v)
            elif k == "q":
                q, a, b, c, ar, en, de = row(v, 7); part["q"].append([q, [a, b, c], 0, tri(de, ar, en)])
            elif k == "words": part["words"] = [int(x) for x in v.split("–")]
            elif k == "need": part["need"] = [x.strip() for x in v.split(";")]
            elif k == "voice": part["who"] = {v: "Beispiel"}
            elif k == "model":
                if "lines" in part: part["lines"] = [[next(iter(part["who"])), v]]; part["prep"] = part["need"]
                else: part["model"] = v
            elif k == "job": i, de, ar, en, years, lv, tags, f = row(v, 8); part["rows"].append({"id": i, "t": tri(de, ar, en), "years": years, "lv": lv, "tags": tags.split(), "f": f})
            elif k == "case":
                de, ok, ar, en, xa, xe, xd = row(v, 7)
                if ok not in ("ok", "bad"): sys.exit(f"{where}: ok or bad")
                part["rows"].append({"t": tri(de, ar, en), "ok": ok == "ok", "x": tri(xd, xa, xe)})
            elif k == "ask": q, ar, en, model, xa, xe, xd = row(v, 7); part["rows"].append({"t": tri(q, ar, en), "model": model, "x": tri(xd, xa, xe)})
            else: sys.exit(f"{where}: unknown line: {ln}")
    for u in units:
        i = u["info"]
        assert len(i["de"]) == len(i["ar"]) == len(i["en"]) >= 2 and len(u["goals"]) >= 2 and len(u["checks"]) >= 2 and len(u["w"]) >= 5, u["id"]
        for x in (u.get("talk"), u.get("read")):
            if x: assert len(x["q"]) >= 3 and all(len(set(q[1])) == 3 for q in x["q"]), x["id"]
        for x in (u.get("write"), u.get("say")):
            if x:
                t, model = x.get("task") or x["t"], x.get("model") or x["lines"][0][1]
                assert set(t) == {"de", "ar", "en"} and all(w.lower() in model.lower() for w in x["need"]), x["id"] + ": the model must contain every required word"
            if x and "words" in x: assert x["words"][0] <= len(x["model"].split()) <= x["words"][1] + 10, f'{x["id"]}: the model has {len(x["model"].split())} words'
        for x in (u.get("talk"), u.get("say")):   # spoken by the second woman and man, whose recordings lie on the books host (one site holds 20,000 files)
            if x:
                x["who"] = {VOICE[k]: v for k, v in x["who"].items()}
                x["lines"] = [[VOICE[k], v] for k, v in x["lines"]]
    return {"stages": stages, "units": units, "facts": facts}


if __name__ == "__main__":
    main()
