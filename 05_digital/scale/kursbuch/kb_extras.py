#!/usr/bin/env python3
"""Library books: the publisher's companion material turned into interactive parts of each unit (no page OCR needed).

  python3 kb_extras.py parse SRC_DIR OUT.json      parse the companion PDFs (Lernwortschatz, Transkriptionen, Lösungen)
  python3 kb_extras.py merge OUT.json BAND.json    add them to a band file (dabei:kb:/band<N>), print what was added
  CLOUDFLARE_API_TOKEN=… python3 kb_extras.py live [--drive-id ID]
                                                  download the source from Drive, parse, merge into the live band (KV)

Per unit (Lektion) it adds
  voc   [{"g": topic, "w": entry, "a": der|die|das|"", "pl": plural, "k": "n"|"v"|"x"}]   the publisher's word list
  red   [{"g": topic, "t": phrase}]                                                     Redemittel ("Kommunikation")
  tx    {"<track>": {"a": "Aufgabe 3", "l": [lines]}}                                    the transcript of every recording
  keys  [{"a": "2a", "t": solution}]                                                     the solutions, per exercise
The reader (reader/kursbuch.js) shows them as: word list + article trainer + flashcards, transcript under the player,
"check" per exercise. Everything is the publisher's own text (licensed, kept out of git: the PDFs come from the Drive
folder, the result goes only to the books KV behind the licence)."""
import json, os, re, subprocess, sys, tempfile

BOOKS = {   # book id -> band, Drive file (archive) and the files inside it
    "MIB-P": {"band": 109, "drive": "Menschen im Beruf pflege B1.rar", "drive_id": "1UH-k66lSnnq0ySyUkfnoPNIrVoICEGlC",
              "voc": "lernwortschatz.pdf", "tx": "transkriptionen.pdf", "keys": "l*sungen.pdf"},
}
FOOT = re.compile(r"Menschen im Beruf – Pflege B1,.*(Hueber|Seite)|^\s*Seite \d+\s*$")


def pdftext(f):
    return subprocess.run(["pdftotext", "-layout", f, "-"], capture_output=True, text=True, check=True).stdout


def by_lesson(txt):
    """{lesson: [lines]} from a text whose pages carry 'Lektion N' in the header (pages without one continue)"""
    out, cur = {}, None
    for ln in txt.splitlines():
        m = re.search(r"Pflege B1\s+Lektion (\d+)\s*$", ln)
        if m: cur = int(m[1]); continue
        if cur is None or FOOT.search(ln): continue
        out.setdefault(cur, []).append(ln.rstrip())
    return out


NOUN = re.compile(r"^(?P<w>.+?) (?P<a>der|die|das)(?:, (?P<pl>[^()]+?))?(?: \((?P<x>[^)]*)\))?$")


def parse_voc(txt):
    res = {}
    for les, lines in by_lesson(txt).items():
        voc, red, grp, sec, pend = [], [], "", "w", ""
        for ln in lines:
            s = ln.strip()
            if not s or s.startswith(("Wie heißen", "Welche Wörter")): continue
            if s == "KOMMUNIKATION": sec = "r"; continue
            if "___" in s:
                e = (pend + " " + s.split("___")[0]).strip(); pend = ""
                e = re.sub(r"\s+", " ", e).rstrip(" _")
                if not e: continue
                if sec == "r": red.append({"g": grp, "t": e}); continue
                m = NOUN.match(e)
                if m: voc.append({"g": grp, "w": m["w"], "a": m["a"], "pl": (m["pl"] or "").strip(), "k": "n", **({"x": m["x"]} if m["x"] else {})})
                elif re.match(r"^[a-zäöüß(][^,]*, [^,]+, (hat|ist) ", e): voc.append({"g": grp, "w": e, "a": "", "pl": "", "k": "v"})
                else: voc.append({"g": grp, "w": e, "a": "", "pl": "", "k": "x"})
            elif len(s) < 60 and not pend and not re.search(r"[.…,;]$", s):
                grp = s
            else:
                pend = (pend + " " + s).strip()   # a phrase that runs on to the next line
        res[les] = {"voc": voc, "red": red}
    return res


def parse_tx(txt):
    """{track: {"les": n, "a": "Lektion 1, Aufgabe 3", "l": [turns]}}. A track starts with its number in the first column;
    the label column ("Lektion 4," / "Aufgabe 3" / "Gespräch 2", the lesson carries over) sits left of the text column.
    Speaker marks (private-use glyphs) start a turn; lines without one continue it."""
    res, cur, les, col = {}, None, None, 26
    for ln in txt.splitlines():
        if FOOT.search(ln) or ln.strip() in ("Menschen im Beruf – Pflege B1", "Transkriptionen") or not ln.strip(): continue
        m = re.match(r"^(\d{2})\s{2,}(\S.*?)(?:\s{2,}(\S.*))?$", ln)
        if m:
            lab, rest = m[2], m[3] or ""
            ml = re.match(r"Lektion (\d+),?\s*(.*)", lab)
            if ml: les = int(ml[1]); lab = ml[2]
            cur = {"les": les, "a": lab.strip(), "l": []}; res[m[1]] = cur
            col = ln.index(rest) if rest else col
            if rest: add(cur, rest)
            continue
        if not cur: continue
        lab = ln[:col].strip() if len(ln) > col else ln.strip() if len(ln) - len(ln.lstrip()) < col - 6 else ""
        if lab and len(ln) - len(ln.lstrip()) < col - 6:
            cur["a"] = (cur["a"] + " " + lab).strip(); ln = ln[col:] if len(ln) > col else ""
        if ln.strip(): add(cur, ln.strip())
    for t in res.values(): t["a"] = re.sub(r"\s+", " ", re.sub(r"\s*\d{8} //.*", "", t["a"])).strip(" ,")
    return res


SPK = re.compile(r"^[\ue000-\uf8ff]\s*")


def add(cur, s):
    """a speaker mark (or a numbered step) starts a new turn, anything else continues the last one"""
    if SPK.match(s) or not cur["l"] or re.match(r"^\d+ ", s): cur["l"].append(SPK.sub("– ", s))
    else: cur["l"][-1] = join(cur["l"][-1], s)


def join(a, b):
    if a.endswith("-") and b[:1].islower() and not a.endswith(" -"): return a[:-1] + b
    return a + " " + b


def parse_keys(txt):
    res, les, cur = {}, None, None
    for ln in txt.splitlines():
        s = ln.strip()
        if not s or FOOT.search(ln) or s in ("Menschen im Beruf – Pflege B1", "Lösungen") or re.match(r"^Modul \d+$", s): continue
        m = re.match(r"^Lektion (\d+)$", s)
        if m: les = int(m[1]); res[les] = []; cur = None; continue
        m = re.match(r"^((?:Ü)?\d+[a-z]?)\s+(\S.*)$", s)
        if les and m and len(ln) - len(ln.lstrip()) < 2:
            cur = {"a": m[1], "t": m[2]}; res[les].append(cur); continue
        if cur: cur["t"] = join(cur["t"], s)
    return res


def parse(src, book="MIB-P"):
    B = BOOKS[book]
    def f(pat):
        import glob
        hit = glob.glob(os.path.join(src, "**", pat), recursive=True)
        if not hit: raise SystemExit(f"{pat} not found under {src}")
        return hit[0]
    voc, tx, keys = parse_voc(pdftext(f(B["voc"]))), parse_tx(pdftext(f(B["tx"]))), parse_keys(pdftext(f(B["keys"])))
    out = {}
    for les in sorted(set(voc) | set(keys) | {t["les"] for t in tx.values()}):
        out[les] = {**voc.get(les, {"voc": [], "red": []}), "keys": keys.get(les, []),
                    "tx": {k: {"a": v["a"], "l": v["l"]} for k, v in tx.items() if v["les"] == les}}
    return out


def merge(extra, band):
    n = 0
    for u in band["units"]:
        x = extra.get(str(u["k"])) or extra.get(u["k"])
        if not u["k"] or not x: continue
        for k in ("voc", "red", "keys", "tx"):
            if x.get(k): u[k] = x[k]
        n += 1
    return n


def report(extra):
    for les, x in sorted(extra.items(), key=lambda kv: int(kv[0])):
        print(f"Lektion {les}: {len(x['voc'])} words ({sum(1 for v in x['voc'] if v['k'] == 'n')} nouns), {len(x['red'])} phrases, "
              f"{len(x['keys'])} solutions, transcripts {sorted(x['tx'])}")


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "parse":
        ex = parse(sys.argv[2]); json.dump(ex, open(sys.argv[3], "w"), ensure_ascii=False); report(ex)
    elif cmd == "merge":
        ex = json.load(open(sys.argv[2])); b = json.load(open(sys.argv[3])); print("units:", merge(ex, b)); json.dump(b, open(sys.argv[3], "w"), ensure_ascii=False)
    elif cmd == "live":
        BOOKS_NS = "300c649da8424f6e86522549cb0b89f4"
        did = sys.argv[sys.argv.index("--drive-id") + 1] if "--drive-id" in sys.argv else BOOKS["MIB-P"]["drive_id"]
        wr = ["npx", "--yes", "wrangler@4.176.0"]
        with tempfile.TemporaryDirectory() as t:
            arc = os.path.join(t, "src.rar")
            subprocess.run(["curl", "-sL", "--fail", "-o", arc, f"https://drive.usercontent.google.com/download?id={did}&export=download&confirm=t"], check=True)
            subprocess.run(["unrar", "x", "-o+", "-inul", arc, t + "/x/"], check=True)
            ex = parse(t + "/x"); report(ex)
            key = f"dabei:kb:/band{BOOKS['MIB-P']['band']}"
            raw = subprocess.run(wr + ["kv", "key", "get", key, "--namespace-id", BOOKS_NS, "--remote", "--text"], capture_output=True, text=True, check=True).stdout
            band = json.loads(raw); n = merge({str(k): v for k, v in ex.items()}, band); print("units with extras:", n)
            if n < 20: raise SystemExit("fewer units matched than expected – nothing written")
            bf = os.path.join(t, "band.json"); json.dump(band, open(bf, "w"), ensure_ascii=False)
            subprocess.run(wr + ["kv", "key", "put", key, "--path", bf, "--namespace-id", BOOKS_NS, "--remote"], check=True)
            print("written", key)
    else:
        print(__doc__)
