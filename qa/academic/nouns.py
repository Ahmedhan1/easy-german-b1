"""Article and plural of every noun the platform teaches, against the open german-nouns list (Wiktionary, CC BY-SA).
   <venv>/bin/python qa/academic/nouns.py [-v]     needs german-nouns==1.2.5 (qa/tooling/SETUP.md)
A word the list does not hold is reported as "not in list", never as right."""
import glob, os, re, sys
from german_nouns.lookup import Nouns
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../10_platform/content/learn"); N = Nouns(); G = {"der": "m", "die": "f", "das": "n"}
ok = pl_ok = 0; missing, wrong, plw, seen = [], [], [], set()
OKAY = {l.split("#")[0].strip() for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "nouns_ok.txt"), encoding="utf-8") if l.split("#")[0].strip()} if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), "nouns_ok.txt")) else set()
def expand(w, p):
    p = p.strip()
    if p in ("-", "–"): return {w}
    if p.startswith("¨"):
        e = p[1:].lstrip("-"); m = [i for i, c in enumerate(w) if c in "aouAOU"]
        out = set()
        for i in m:
            j = i - 1 if w[i] == "u" and i and w[i - 1] in "aA" else i
            out.add(w[:j] + {"a": "ä", "o": "ö", "u": "ü", "A": "Ä", "O": "Ö", "U": "Ü"}[w[j]] + w[j + 1:] + e)
        return out
    if p == "-(s)": return {w, w + "s"}
    if p.startswith("-") and re.search("[äöü]|zentren|firmen|praxen|konten|länder", p) and len(p) > 4: return {"*" + p[1:]}   # "-plätze": the end of the plural
    if p.startswith("-"): return {w + p[1:]}
    return set(p.split("/"))
for f in sorted(glob.glob(R + "/lex*.tsv")):
    for ln in open(f, encoding="utf-8"):
        p = ln.rstrip("\n").split("\t")
        if len(p) != 5: continue
        m = re.match(r"(der|die|das) (\S+?)(?:, (\S+))?(?: \(.*\))?$", p[2].strip())
        if not m or p[0] in seen or p[0] in OKAY: continue
        seen.add(p[0]); art, w, plural = m[1], m[2].rstrip(","), m[3]
        if "(Pl" in p[2]: continue
        e = N[w]; real = [x for x in e if x.get("lemma") == w]
        if not real: missing.append(w); continue
        gen = {x.get(k) for x in real for k in ("genus", "genus 1", "genus 2", "genus 3") if x.get(k)}
        if G[art] in gen or (not gen and (art == "die" or (art == "das" and re.search("(sch|isch)$", w)))): ok += 1   # languages are neuter
        else: wrong.append(f"{art} {w} (list: {'/'.join(sorted(gen)) or '?'})")
        if plural:
            pls = {v for x in real for k, v in x.get("flexion", {}).items() if k.startswith("nominativ plural")}
            if not pls: continue
            want = expand(w, plural)
            if want & pls or any(a[0] == "*" and b.endswith(a[1:]) for a in want for b in pls): pl_ok += 1
            else: plw.append(f"{w}, {plural} (list: {', '.join(sorted(pls))})")
# every other word card: "der/die/das Noun" as a whole string anywhere in the served learning files
import json
def walk(o):
    if isinstance(o, str): yield o
    elif isinstance(o, dict):
        for k, v in o.items():
            if k not in ("quiz", "q", "o", "x"): yield from walk(v)   # question options hold wrong forms on purpose
    elif isinstance(o, list):
        for v in o: yield from walk(v)
cards = {}
for f in glob.glob(R + "/../../public/learn/*.json") + glob.glob(R + "/../../public/learn/kids/*.json") + glob.glob(R + "/../../public/learn/daily/*.en.json"):   # reading, listening, speaking, jobs, day plans
    if f.endswith(("voice.json", "grammar.json", "exams.json")): continue   # their options hold wrong forms on purpose
    for s in walk(json.load(open(f, encoding="utf-8"))):
        m = re.fullmatch(r"(der|die|das) ([A-ZÄÖÜ][a-zäöüß-]+)", s.strip())
        if m: cards.setdefault((m[1], m[2]), os.path.basename(f))
cok = 0; cmiss = []
for (art, w), f in sorted(cards.items(), key=lambda x: x[0][1]):
    real = [x for x in N[w] if x.get("lemma") == w]; forms = [x for x in N[w] if w in {v for k, v in x.get("flexion", {}).items() if k.startswith("nominativ plural")}]
    gen = {x.get(k) for x in real for k in ("genus", "genus 1", "genus 2", "genus 3") if x.get(k)}
    if G[art] in gen or (art == "die" and forms) or (real and not gen): cok += 1
    elif not real and not forms: cmiss.append(f"{art} {w}")
    elif w not in OKAY: wrong.append(f"{art} {w} in {f} (list: {'/'.join(sorted(gen)) or '?'})")
print(f"{len(cards)} word cards in the served files: article right {cok}, not in list {len(cmiss)}")
print(f"{len(seen)} nouns in the dictionary: article right {ok}, different {len(wrong)}, not in list {len(missing)}; plural right {pl_ok}, different {len(plw)}")
for t, l in (("ARTICLE", wrong), ("PLURAL", plw)) : print(*[f"{t} {x}" for x in l], sep="\n")
if "-v" in sys.argv: print("NOT IN LIST", ", ".join(missing), "\nCARDS NOT IN LIST", ", ".join(cmiss))
print("0 failed" if not wrong and not plw else f"{len(wrong) + len(plw)} failed"); sys.exit(1 if wrong or plw else 0)
