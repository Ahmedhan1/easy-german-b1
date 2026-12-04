#!/usr/bin/env python3
"""Builds the static learning content of the student app (all texts written by hand, nothing generated):

  content/learn/reading.txt + content/learn/lex.tsv  ->  public/learn/reading.json
  content/learn/*.json (exams, writing, fun, listening)         ->  checked and copied to public/learn/
  content/learn/beruf/*.txt (Ausbildung centre, format in pflege.txt) ->  public/learn/beruf.json

  python3 tools/learn_build.py            build; stops if a word of a reading text has no dictionary entry
  python3 tools/learn_build.py --missing  only list the words that still need an entry in lex.tsv

lex*.tsv: lemma <TAB> other forms (comma separated) <TAB> grammar (article/plural, verb forms) <TAB> Arabic <TAB> English
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = os.path.join(ROOT, "content", "learn"), os.path.join(ROOT, "public", "learn")
WORD = re.compile(r"[A-Za-zÄÖÜäöüßé]+(?:-[A-Za-zÄÖÜäöüßé0-9]+)*")


def read_lex():
    lex, forms = [], {}
    lines = [ln for f in sorted(x for x in os.listdir(SRC) if x.startswith("lex") and x.endswith(".tsv")) for ln in open(os.path.join(SRC, f), encoding="utf-8")]
    for n, ln in enumerate(lines, 1):
        if not ln.strip() or ln.startswith("#"): continue
        p = ln.rstrip("\n").split("\t")
        if len(p) != 5: sys.exit(f"lex.tsv line {n}: 5 columns expected, got {len(p)}: {ln!r}")
        lemma, other, gram, ar, en = (x.strip() for x in p)
        i = len(lex); lex.append([lemma, gram, ar, en])
        for f in [lemma] + [x.strip() for x in other.split(",") if x.strip()]:
            for k in {f, f.lower()}:
                if k in forms and lex[forms[k]][0] != lemma and k == f: pass   # same form, two words: the first one wins
                forms.setdefault(k, i)
    return lex, forms


def read_texts():
    texts, cur, part = [], None, None
    for ln in open(os.path.join(SRC, "reading.txt"), encoding="utf-8"):
        ln = ln.rstrip("\n")
        if ln.startswith("#") and part != "body": continue
        if ln.startswith("@text "):
            cur = {"id": ln.split()[1], "paras": [], "q": []}; texts.append(cur); part = "head"; body = []; continue
        if cur is None: continue
        if ln == "---":
            if part == "head": part = "body"; body = []
            else: cur["paras"] = [" ".join(x.split("\n")).strip() for x in "\n".join(body).split("\n\n") if x.strip()]; part = "q"
            continue
        if part == "head" and ln.strip():
            k, v = ln.split(" ", 1); cur[k] = int(v) if k == "min" else v.strip()
        elif part == "body": body.append(ln)
        elif part == "q" and ln.startswith("Q "):
            t, rest = ln[2:].split(" | ", 1); f = [x.strip() for x in rest.split(" | ")]
            if t == "mc":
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
        for p in t["paras"] + [q["q"] for q in t["q"]] + [o for q in t["q"] for o in q.get("o", [])]:
            for w in WORD.findall(p):
                if w not in forms and w.lower() not in forms: missing.setdefault(w, t["id"])
    if missing or "--missing" in sys.argv:
        for w, i in sorted(missing.items(), key=lambda x: (x[1], x[0].lower())): print(i, w)
        print(len(missing), "words without an entry"); sys.exit(1 if missing else 0)
    used = sorted({forms.get(w, forms.get(w.lower())) for t in texts for p in t["paras"] + [q["q"] for q in t["q"]] + [o for q in t["q"] for o in q.get("o", [])] for w in WORD.findall(p)})
    remap = {old: new for new, old in enumerate(used)}
    out = {"lex": [lex[i] for i in used], "forms": {f: remap[i] for f, i in sorted(forms.items()) if i in remap}, "texts": texts}
    os.makedirs(OUT, exist_ok=True)
    json.dump(out, open(os.path.join(OUT, "reading.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    for t in texts: print(f'{t["lv"]} {t["id"]}: {t["words"]} words, {len(t["q"])} questions')
    print(len(out["lex"]), "dictionary entries,", len(out["forms"]), "forms")
    L = json.load(open(os.path.join(SRC, "listening.json"), encoding="utf-8"))
    for d in L["items"]:   # listening: every line by a known speaker, every question with one right answer among 3 options
        assert all(w in d["who"] and t.strip() for w, t in d["lines"]), d["id"]
        assert all(len(o) == 3 and 0 <= a < 3 for _, o, a, *_ in d["q"]), d["id"]
    for name in ("exams", "writing", "fun", "listening"):
        f = os.path.join(SRC, name + ".json")
        if os.path.exists(f):
            d = json.load(open(f, encoding="utf-8")); json.dump(d, open(os.path.join(OUT, name + ".json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":")); print(name + ".json ok")
    B = read_beruf(); json.dump(B, open(os.path.join(OUT, "beruf.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("beruf.json ok:", len(B["fields"]), "fields,", sum(len(f["units"]) for f in B["fields"]), "dialogues,", sum(len(f["w"]) for f in B["fields"]), "words")


def read_beruf():
    """content/learn/beruf/*.txt -> {"fields": [...]}; stops on a malformed line (the format is described in pflege.txt)."""
    d, fields, cur, obj = os.path.join(SRC, "beruf"), [], None, None
    order = ["bewerbung", "pflege", "mfa", "it", "hotel", "koch", "handel", "logistik", "kfz"]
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


if __name__ == "__main__":
    main()
