#!/usr/bin/env python3
"""Kursbuch answer keys: the publisher's Lösungsschlüssel (free PDFs, schubert-verlag.de/loesungen.php) split per
exercise and attached to the exercise as  e.key = "…"  (the reader shows it folded, under «Check / الحل»).
The keys of the listening exercises contain the Hörtexte, so the student can read along. The key of the practice test
in the Anhang goes to the test unit as  u.key.

  python3 kb_keys.py score  KEYS_DIR BANDS.json    which edition fits our pages best (word overlap per book)
  python3 kb_keys.py patch-live KEYS_DIR [--dry]   attach to the dabei:kb:/band<N> keys in the live KV
build_kursbuch.py calls attach() when it is given --keys KEYS_DIR.

The PDFs are downloaded to a scratch folder (never into git):
  curl -sLO https://www.schubert-verlag.de/loesungen/Begegnungen_A1_LS_03_2020.pdf   (and the files in FILES)"""
import json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
# our book id -> the key file of the same edition as our pages (checked with `score`)
FILES = {"A1": "Begegnungen_A1_LS_03_2020.pdf", "A2": "Begegnungen_A2_LS.pdf", "B1-1": "Begegnungen_B1_LS.pdf",
         "B1-2": "Begegnungen_B1_LS.pdf", "B2": "Erkundungen_B2_LS.pdf"}
KAP = re.compile(r"^\s?Kapitel\s+(\d+)\s*$")
LAB = re.compile(r"^([A-D])\s?(\d{1,2})(?=\s|$)\s*(.*)$")
ANH = re.compile(r"^\s{0,8}Anhang\s*$")                     # the practice test at the end: one key for the test unit
HEAD = re.compile(r"^\s?(Gesamtwiederholung|LESEN|SCHREIBEN|HÖREN|SPRECHEN)\s*$")
TEST = re.compile(r"test|Zertifikat|Übungssatz", re.I)
MARGIN = re.compile(r"^\s{20,}(Kapitel|\d{1,3})\s*$|^\d{1,3}\s*$|^\s*$")


def parse(pdf):
    """-> {Kapitel: {"A9": text}}"""
    txt = subprocess.run(["pdftotext", "-layout", pdf, "-"], capture_output=True, text=True, check=True).stdout
    out, k, cur = {}, None, None
    for ln in txt.split("\n"):
        ln = ln.replace("\f", "")
        m = KAP.match(ln)
        if m: k = int(m.group(1)); cur = None; continue
        if ANH.match(ln): k = 0; cur = "test"; out.setdefault(0, {})["test"] = []; continue
        if k == 0:
            if ln.strip() and not MARGIN.match(ln) and "SCHUBERT" not in ln: out[0]["test"].append(ln.strip())
            continue
        if HEAD.match(ln): cur = None; continue
        if MARGIN.match(ln) or k is None: continue
        m = LAB.match(ln)
        if m:
            cur = f"{m.group(1)}{m.group(2)}"
            out.setdefault(k, {})[cur] = [m.group(3).strip()] if m.group(3).strip() else []
            continue
        if cur: out[k][cur].append(ln.strip())
    for k in out:
        for c, lines in out[k].items(): out[k][c] = "\n".join(lines) if k == 0 else tidy(lines)
    return out


def tidy(lines):
    s = ""
    for ln in lines:
        if not ln: continue
        if re.match(r"^(Hörtexte?|Hörtext \d|[a-e]\))[: ]", ln) and s: s += "\n" + ln; continue
        if s.endswith("-") and ln[:1].islower() and not s.endswith(" -"): s = s[:-1] + ln
        elif s: s += " " + ln
        else: s = ln
    return re.sub(r"[ \t]+", " ", s).strip()


def keys_for(keys_dir):
    cache, res = {}, {}
    for book, f in FILES.items():
        p = os.path.join(keys_dir, f)
        if not os.path.exists(p): continue
        if f not in cache: cache[f] = parse(p)
        res[book] = cache[f]
    return res


def attach(units, keys):
    """keys: keys_for(); returns the number of exercises that got a key."""
    n = 0
    for u in units:
        u.pop("key", None)
        if not u.get("k") and TEST.search(u["title"]) and not re.search(r"Lösungen", u["title"]):
            t = keys.get(u["book"], {}).get(0, {}).get("test")
            if t: u["key"] = t[:20000]; n += 1
        kk = keys.get(u["book"], {}).get(u["k"]) if u.get("k") else None
        for pg in u["pages"]:
            for e in pg["els"]:
                if e.get("t") != "ex": continue
                e.pop("key", None)
                if kk and e.get("no") in kk and kk[e["no"]]: e["key"] = kk[e["no"]][:6000]; n += 1
    return n


def _words(s): return {w.lower() for w in re.findall(r"[A-Za-zÄÖÜäöüß]{5,}", s)}


def score(keys_dir, bands_json):
    """for every key file and book: how many keys find their exercise, and how well the words of the key fit the page"""
    bands = json.load(open(bands_json))
    units = [u for b in bands.values() for u in b["units"]]
    for f in sorted(x for x in os.listdir(keys_dir) if x.endswith(".pdf")):
        kp = parse(os.path.join(keys_dir, f))
        for book in sorted({u["book"] for u in units}):
            hit = tot = 0; fit = []
            for u in units:
                if u["book"] != book or not u.get("k"): continue
                kk = kp.get(u["k"], {})
                for pg in u["pages"]:
                    page = _words(" ".join(json.dumps(e, ensure_ascii=False) for e in pg["els"]))
                    for e in pg["els"]:
                        if e.get("t") != "ex" or not e.get("no"): continue
                        tot += 1
                        if e["no"] in kk:
                            hit += 1; w = _words(kk[e["no"]])
                            if len(w) >= 3: fit.append(len(w & page) / len(w))
            if hit: print(f"{f:40s} {book:5s} exercises with a key {hit}/{tot}  word fit {sum(fit) / max(1, len(fit)):.2f}")


def live_bands():
    """all dabei:kb:/band<N> keys of the live KV -> {key: band}"""
    sys.path.insert(0, HERE)
    import build_kursbuch as bk, urllib.request, urllib.parse
    hdr = {"Authorization": "Bearer " + os.environ["CLOUDFLARE_API_TOKEN"]}
    base = f"https://api.cloudflare.com/client/v4/accounts/{bk.ACCOUNT}/storage/kv/namespaces/{bk.NS}"
    names = json.loads(urllib.request.urlopen(urllib.request.Request(base + "/keys?prefix=" + urllib.parse.quote("dabei:kb:/band"), headers=hdr)).read())["result"]
    return {k["name"]: json.loads(urllib.request.urlopen(urllib.request.Request(base + "/values/" + urllib.parse.quote(k["name"], safe=""), headers=hdr)).read()) for k in names}


def put_bands(bands):
    sys.path.insert(0, HERE)
    import build_kursbuch as bk
    for k, v in bands.items(): bk.kv_put(k, json.dumps(v, ensure_ascii=False).encode("utf-8"), "application/json")
    print("bands patched:", len(bands))


def patch_live(keys_dir):
    bands = live_bands()
    print("exercises with a key:", attach([u for b in bands.values() for u in b["units"]], keys_for(keys_dir)))
    if "--dry" not in sys.argv: put_bands(bands)


if __name__ == "__main__":
    if sys.argv[1] == "score": score(sys.argv[2], sys.argv[3])
    elif sys.argv[1] == "patch-live": patch_live(sys.argv[2])
