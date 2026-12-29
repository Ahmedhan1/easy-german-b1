"""«What did you just hear?» for the videos inside the lessons: content/learn/heard.json.
  python3 tools/watch_heard.py SUBTITLE_FOLDER      (<id>.json = {kind: manual|asr, body: YouTube's timed text}; the folder never goes into git)
Every question is right by construction: the right option was said in the seconds before the stop, the wrong ones come later in the same
video or were never said in it. Only short quotes are kept: one sentence or word per question.
  [second, "s", [right sentence, wrong, wrong]]   which sentence did you hear
  [second, "g", [right word, wrong, wrong], "sentence with ___"]   which word is missing
  [second, "w", [right word, wrong, wrong]]   which word did you hear (automatic subtitles without full stops)
A word that our own texts or the hand-made subtitles do not know is never used: automatic subtitles contain mistakes."""
import collections, json, os, random, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, "..")
L = lambda p: json.load(open(os.path.join(ROOT, p), encoding="utf-8"))
SUB = sys.argv[1]; V = L("content/learn/lesson_videos.json"); LEX = [e for e in L("public/learn/reading.json")["lex"]]; W = re.compile(r"[A-Za-zÄÖÜäöüß]+")
NO = re.compile(r"alkohol|\bbier|\bwein\b|\bweine\b|sekt\b|wodka|schnaps|cocktail|drink|zigar|rauch|schwein|schinken|speck|salami|wurst|party|\bsex|nackt|krieg|waffe|mord|tot\b|gott|liebe dich|küss|scheiß|arsch|verdammt|muslim|islam|jud|nazi|easy german|abonn|kanal\b|lingo|patreon|youtube|untertitel", re.I)
SEC = {x[0]: x[2] for v in V.values() for x in v}
lvl = lambda l: (re.search(r"(?:^|-)([abc][12])-", l) or [0, "b1"])[1]
LV = {}
for l, v in V.items():
    for x in v: LV[x[0]] = min(LV.get(x[0], "z"), lvl(l))


def events(i):
    p = os.path.join(SUB, i + ".json")
    if not os.path.exists(p): return None, []
    d = json.load(open(p, encoding="utf-8"))
    if not d: return None, []
    o = []
    for e in json.loads(d["body"]).get("events", []):
        t = re.sub(r"\s+", " ", "".join(s.get("utf8", "") for s in e.get("segs", [])).replace("\n", " ")).strip()
        t = re.sub(r"\s+", " ", re.sub(r"\[[^\]]*\]|\([^)]*\)|♪", " ", t)).strip()   # «[Musik]» tells what is heard, nobody says it
        if t: o.append([e["tStartMs"] / 1000, (e["tStartMs"] + e.get("dDurationMs", 0)) / 1000, t])
    for a, b in zip(o, o[1:]): a[1] = min(a[1], b[0]) if b[0] > a[0] else a[1]   # automatic subtitles overlap
    return ("asr" if d["kind"] == "asr" else "manual"), o


EV = {i: events(i) for i in SEC}
known = collections.Counter()
def eat(x):
    if isinstance(x, str): known.update(w.lower() for w in W.findall(x))
    elif isinstance(x, dict): [eat(v) for k, v in x.items() if k not in ("ar", "en", "x")]
    elif isinstance(x, list): [eat(v) for v in x]
for n in ("reading", "listening", "speaking", "writing", "grammar"): eat(L(f"public/learn/{n}.json"))
for k, o in EV.values():
    if k == "manual": known.update(w.lower() for e in o for w in W.findall(e[2]))


def sentences(o):
    """[end second, sentence] – never earlier than the end of the subtitle: where in it the full stop is spoken nobody knows"""
    out, buf = [], ""
    for a, b, t in o:
        if re.match(r"^[*(\[♪]", t): buf = ""; continue
        pos = 0
        for m in re.finditer(r"[.!?…]+(?=\s|$)", t):
            buf += t[pos:m.end()]; pos = m.end(); s = re.sub(r"\[[^\]]*\]|\([^)]*\)", "", buf); s = re.sub(r"^[\s–—-]+", "", s).strip(); s = re.sub(r"\s+", " ", s); buf = ""
            if s: out.append((b, s))
        buf += t[pos:] + " "
    return out


def good(s, lo=4, hi=12):
    w = W.findall(s)
    return lo <= len(w) <= hi and 18 <= len(s) <= 90 and re.match(r"^[A-ZÄÖÜ]", s) and s[-1] in ".!?" and "…" not in s and "..." not in s and not re.search(r"[–—:;\"„“»«/*]|\d{3}|\s-\s", s) and not NO.search(s) and all(x.lower() in known for x in w) and not re.search(r"\b(z\.\s?B|bzw|usw|St|Dr|Nr|Str|II+|\d+)\.$|\s[.?!]$|\b(\w+) \2\b", s) and not re.match(r"^(Ja|Nein|Okay|Ok|Äh|Ähm|Hm|Mhm|Genau|Also)\b", s)


norm = lambda s: " ".join(W.findall(s.lower()))
POOL = collections.defaultdict(list)
for i, (k, o) in EV.items():
    if k == "manual": POOL[LV[i]] += [s for _, s in sentences(o) if good(s)]
VERBS = {"Laden", "Hören", "Essen", "Leben", "Verhalten", "Suche", "Schreiben", "Treffen", "Reisen", "Reise", "Frage"}   # automatic subtitles write everything small: «wir laden» is no «Laden»
LEXN = [e for e in LEX if re.match(r"^(der|die|das) ", str(e[1])) and re.match(r"^[A-ZÄÖÜ][a-zäöüß]{4,13}$", e[0]) and not NO.search(e[0])]


def build(i):
    k, o = EV[i]
    if not o: return None
    sec = SEC[i]; R = random.Random(i); full = " " + norm(" ".join(t for _, _, t in o)) + " "; n = 3 if sec < 420 else 4 if sec < 780 else 5
    pt = sum(t.count(".") + t.count("?") for _, _, t in o) > len(o) / 6; SS = sentences(o) if pt else []; G = [(e, s) for e, s in SS if good(s) and full.count(" " + norm(s) + " ") == 1]
    first, last = max(8, o[0][0] + 6), min(sec * .95, o[-1][1]); out, used, tl = [], set(), 0
    def near(t, w): return lambda x: abs(x[0] - t) <= w and x[0] > tl + min(12, sec / 9) and first < x[0] <= last + 1
    for j in range(n):
        t = first + (last - first) * (j + 1) / n - (last - first) * .04; w = max(9, sec / n * .42); q = None
        c = sorted([x for x in G if near(t, w)(x) and x[1] not in used], key=lambda x: (-min(len(W.findall(x[1])), 8), abs(x[0] - t)))[:4]; c.sort(key=lambda x: abs(x[0] - t))
        for want in (["s", "g"] if (j % 2 == 0) == (k == "manual") else ["g", "s"]):
            for e, s in c:
                if want == "s":
                    later = [y for f, y in G if f > e + 15 and y not in used]; other = [y for y in POOL[LV[i]] if " " + norm(y) + " " not in full]; sw = set(norm(s).split())
                    P = sorted([y for y in later if len(sw & set(norm(y).split())) < len(sw) * .6], key=lambda y: abs(len(y) - len(s)))[:4]; R.shuffle(P); P = P[:2]
                    if len(P) < 2: Z = sorted([y for y in other if y not in P], key=lambda y: abs(len(y) - len(s)))[:12]; R.shuffle(Z); P += Z[:2 - len(P)]
                    if len(P) == 2 and len(s) < 1.7 * max(map(len, P)): q = [round(e + .7, 1), "s", [s, *P]]; used.update([s, *P]); break
                else:
                    ws = [x for x in W.findall(s)[1:] if len(x) >= 5 and known[x.lower()] > 1 and s.count(x) == 1 and re.search(rf"(?<![A-Za-zÄÖÜäöüß-]){x}(?![A-Za-zÄÖÜäöüß-])", s)]; ws.sort(key=lambda x: (x[0].islower(), -len(x)))
                    for x in ws[:2]:
                        same = [y for y in {z for _, y in G for z in W.findall(y)[1:]} | ({e[0] for e in LEXN} if x[0].isupper() and len(G) < 12 else set()) if y[0].isupper() == x[0].isupper() and len(y) >= 4 and y.lower() not in norm(s).split() and y.lower()[:4] != x.lower()[:4] and y[-1:] == x[-1:] and not NO.search(y) and known[y.lower()] > 1]
                        same = sorted(same, key=lambda y: (abs(len(y) - len(x)), y))[:8]; R.shuffle(same)
                        if len(same) >= 2: q = [round(e + .7, 1), "g", [x, *same[:2]], re.sub(rf"(?<![A-Za-zÄÖÜäöüß-]){x}(?![A-Za-zÄÖÜäöüß-])", "___", s, count=1)]; used.add(s); break
                    if q: break
            if q: break
        if not q:   # a word of our word list that was just said
            E = [(b, z) for a, b, tx in o for z in LEXN if near(t, w)((b, 0)) and z[0] not in used and (f" {z[0].lower()} " in f" {norm(tx)} " if k == "manual" and re.search(rf"\b{z[0]}\b", tx) else k != "manual" and z[0] not in VERBS and f" {z[0].lower()} " in f" {norm(tx)} ")]
            E.sort(key=lambda x: (abs(x[0] - t), x[1][0]))
            if E:
                b, z = E[0]; P = [y[0] for y in LEXN if y[0].lower()[:5] not in full and abs(len(y[0]) - len(z[0])) <= 2 and y[1][:3] == z[1][:3] and y[0] != z[0]]; P = sorted(set(P)); R.shuffle(P); q = [round(b + 1.2, 1), "w", [z[0], *P[:2]]]; used.add(z[0])
        if q and q[0] < sec - 1 and len(set(q[2])) == 3 and (not out or q[0] > out[-1][0]): out.append(q); tl = q[0]
    return out if len(out) >= 2 else None


if __name__ == "__main__":
    H = {i: q for i in sorted(SEC) if (q := build(i))}
    open(os.path.join(ROOT, "content/learn/heard.json"), "w", encoding="utf-8").write("{\n" + ",\n".join(json.dumps(i) + ": " + json.dumps(q, ensure_ascii=False) for i, q in H.items()) + "\n}\n")
    c = collections.Counter(x[1] for q in H.values() for x in q); print(len(SEC), "videos,", len(H), "with questions,", sum(c.values()), dict(c))
