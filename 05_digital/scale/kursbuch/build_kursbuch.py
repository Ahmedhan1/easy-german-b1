#!/usr/bin/env python3
"""Kursbuch step 3: licensed course books (Begegnungen A1–B2) -> one Kursbuch per dabei band, in KV behind the licence.

  python3 build_kursbuch.py --work WORK --out DIR          build into files (DIR/kv_kursbuch.json = bulk file for a local KV)
  python3 build_kursbuch.py --work WORK --upload           … and write the dabei:kb* keys to the live BOOKS KV
WORK is the folder of extract.py (WORK/<BOOK>/pages/*.json, WORK/<BOOK>/img/*.webp). Plans: plan/<BOOK>.txt.
Fixes: fixes/<BOOK>.json  {"pNNN": [elements]} replaces the automatic elements of one page (hand-checked text).

Keys (only dabei:*):
  dabei:kb:/band<N>            {"v", "units": [{"id","book","bt","k","teil","title","pages":[{"n","p","els"}]}]}
  dabei:kbimg:<BOOK>:index     {"__v": version, "p009": [chunk, offset, length], …}
  dabei:kbimg:<BOOK>:<v>:<c>   page images (webp), packed ~1 MB per value
Book text and images never go into git or the public repository."""
import argparse, hashlib, json, os, re, sys, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import segment

ACCOUNT = os.environ.get("CF_ACCOUNT_ID", "4679bb21f13d7a85e83c68ea96972c34")
NS = os.environ.get("CF_KV_BOOKS", "300c649da8424f6e86522549cb0b89f4")
CHUNK = 1_000_000


def kv_put(key, data, ctype):
    if not key.startswith("dabei:"): raise SystemExit("refusing to write a key outside dabei:* – " + key)
    url = f"https://api.cloudflare.com/client/v4/accounts/{ACCOUNT}/storage/kv/namespaces/{NS}/values/" + urllib.parse.quote(key, safe="")
    for _ in range(5):
        try:
            req = urllib.request.Request(url, data=data, method="PUT", headers={"Authorization": "Bearer " + os.environ["CLOUDFLARE_API_TOKEN"], "Content-Type": ctype})
            r = json.loads(urllib.request.urlopen(req, timeout=300).read())
            if r.get("success"): return
        except Exception as e: err = e
    raise SystemExit("KV write failed: " + key)


def read_plan(f):
    meta, units, end, off, extra = {}, [], None, None, []
    for ln in open(f, encoding="utf-8"):
        ln = ln.rstrip("\n")
        if not ln.strip() or ln.startswith("#"): continue
        if ln.startswith("BOOK "):
            parts = ln.split(" ", 2); meta["id"] = parts[1]
            for kv in re.findall(r"(\w+)=(\S+(?: [^=]+?)?)(?= \w+=|$)", parts[2]): meta[kv[0]] = kv[1]
            off = int(meta.get("offset", 0))
        elif ln.startswith("OFFSET "): off = int(ln.split()[1])          # a page missing in the scan: the PDF shifts from here on
        elif ln.startswith("U "):
            _, p, band, k, teil, title = ln.split(" ", 5)
            units.append({"p": int(p), "off": off, "band": int(band), "k": int(k), "teil": teil, "title": title})
        elif ln.startswith("L "):                                          # L <band> <Kapitel> <pdf from>-<pdf to> <title>: answer key pages
            _, band, k, rng, title = ln.split(" ", 4); a, b = rng.split("-")
            extra.append({"band": int(band), "k": int(k), "teil": "-", "title": title, "pdf": (int(a), int(b))})
        elif ln.startswith("END "): end = int(ln.split()[1])
    for i, u in enumerate(units):
        u["pdf"] = (u["p"] + u["off"], units[i + 1]["p"] + units[i + 1]["off"] - 1 if i + 1 < len(units) else end + u["off"])
    return meta, units + extra


def page_img(f, small):
    """library books: pages 1100 px wide at webp quality 62 (readable on a phone, half the size); course books as extracted"""
    if not small: return open(f, "rb").read()
    import io
    from PIL import Image
    im = Image.open(f).convert("RGB")
    if im.width > 1100: im = im.resize((1100, round(im.height * 1100 / im.width)), Image.LANCZOS)
    b = io.BytesIO(); im.save(b, "WEBP", quality=62, method=6); return b.getvalue()


def load_instr():
    """kursbuch/instr/*.tsv: German instruction sentence -> English, Arabic (written by hand, one sentence per line)"""
    tr, d = {}, os.path.join(HERE, "instr")
    for f in sorted(os.listdir(d)) if os.path.isdir(d) else []:
        for ln in open(os.path.join(d, f), encoding="utf-8"):
            p = ln.rstrip("\n").split("\t")
            if len(p) == 3: tr[p[0].strip()] = (p[1].strip(), p[2].strip())
    return tr


def translate(e, tr):
    parts = [x.strip(" –") for x in re.split(r"\s+–\s+|(?<=[.!?])\s+", e.get("instr", "")) if x.strip(" –")]
    got = [tr[x] for x in parts if x in tr]
    if got: e["tr"] = {"en": " ".join(g[0] for g in got), "ar": " ".join(g[1] for g in got)}


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--work", required=True); ap.add_argument("--out"); ap.add_argument("--upload", action="store_true")
    ap.add_argument("--books", help="only these books, e.g. A1,B1-1")
    ap.add_argument("--keys", help="folder with the publisher's Lösungsschlüssel PDFs (see kb_keys.py)")
    a = ap.parse_args()
    bands, img_keys, report, LIB = {}, {}, [], {}
    TR = load_instr()
    for pf in sorted(os.listdir(os.path.join(HERE, "plan"))):
        meta, units = read_plan(os.path.join(HERE, "plan", pf))
        B = meta["id"]
        if a.books and B not in a.books.split(","): continue
        pdir = os.path.join(a.work, B, "pages")
        if not os.path.isdir(pdir): print("skip", B, "(not extracted)"); continue
        fx = os.path.join(HERE, "fixes", B + ".json"); fixes = json.load(open(fx, encoding="utf-8")) if os.path.exists(fx) else {}
        used = []
        for i, u in enumerate(units):
            pages = []
            for n in range(u["pdf"][0], u["pdf"][1] + 1):
                p = n - u["off"] if "off" in u else "L" + str(n - u["pdf"][0] + 1); jf = os.path.join(pdir, f"p{n:03d}.json")
                if not os.path.exists(jf): continue
                pg = json.load(open(jf, encoding="utf-8"))
                mf = os.path.join(a.work, B, "marks", f"p{n:03d}.json")
                mk = json.load(open(mf)) if os.path.exists(mf) else []
                if meta.get("lib"): els = []      # library book: the original page is shown, the scanned text is not good enough
                elif f"p{n:03d}" in fixes: els = fixes[f"p{n:03d}"]
                elif mk: els = segment.elements_marked(pg, mk)
                else: els = segment.elements(pg)
                if u["teil"] in "ABCD" and len(u["teil"]) == 1 and f"p{n:03d}" not in fixes:
                    for e in els:
                        if e["t"] == "ex": e["_teil"] = u["teil"]
                pages.append({"n": n, "p": p, "src": pg["src"], "fix": f"p{n:03d}" in fixes, "els": els}); used.append(n)
            if "off" not in u:   # answer key: the exercise numbers there are references, not exercises
                for pg in pages: pg["els"] = [{"t": "p", "lines": [(e["no"] + " " + e["instr"]).strip()]} if e["t"] == "ex" else e for pg in [pg] for e in pg["els"]]
            uid = f"{B}-{i + 1:03d}"
            bands.setdefault(u["band"], []).append({"id": uid, "book": B, "bt": meta.get("title", B), "k": u["k"], "teil": u["teil"], "title": u["title"], "pages": pages})
            if meta.get("lib"): LIB[u["band"]] = meta["lib"]
        # exercise numbers in order, per Kapitel (circle readings repaired; hand-checked pages kept as they are)
        byk = {}
        for us in bands.values():
            for u in us:
                if u["book"] != B: continue
                for pg in u["pages"]:
                    for e in pg["els"]:
                        if e["t"] == "ex" and "_teil" in e: byk.setdefault(u["k"], []).append(e)
        for k, seq in byk.items():
            if k: segment.fix_numbers(seq, lambda e: e["_teil"])
            for e in seq: e.pop("_teil", None)
        for us in bands.values():
            for u in us:
                if u["book"] == B:
                    for pg in u["pages"]:
                        for e in pg["els"]:
                            if e["t"] == "ex" and "tr" not in e: translate(e, TR)
        ntr = sum(1 for b in bands.values() for u in b if u["book"] == B for pg in u["pages"] for e in pg["els"] if e.get("tr"))
        nex = sum(1 for b in bands.values() for u in b if u["book"] == B for pg in u["pages"] for e in pg["els"] if e["t"] == "ex")
        report.append(f"{B}: {len(units)} units, {len(used)} pages, {nex} exercises ({ntr} with en/ar instructions), {len(fixes)} hand-checked pages")
        # page images, packed
        files = [(f"p{n:03d}", page_img(os.path.join(a.work, B, "img", f"p{n:03d}.webp"), bool(meta.get("lib")))) for n in sorted(set(used))]
        ver = hashlib.sha1(b"".join(d for _, d in files)).hexdigest()[:10]
        idx, chunks, cur = {"__v": ver}, [], bytearray()
        for name, d in files:
            if cur and len(cur) + len(d) > CHUNK: chunks.append(bytes(cur)); cur = bytearray()
            idx[name] = [len(chunks), len(cur), len(d)]; cur += d
        if cur: chunks.append(bytes(cur))
        img_keys[f"dabei:kbimg:{B}:index"] = json.dumps(idx).encode()
        for c, d in enumerate(chunks): img_keys[f"dabei:kbimg:{B}:{ver}:{c}"] = d
    import kb_audio      # the publisher's recordings: player at the exercise, the rest listed per unit
    print("audio: to exercises %d, to units %d" % kb_audio.attach([u for us in bands.values() for u in us]))
    import kb_online     # the publisher's free online exercises per Kapitel (online/<BOOK>.json, see kb_online.py)
    print("online exercises:", kb_online.attach([u for us in bands.values() for u in us]), "units")
    import kb_lib        # library books: the publisher's audio per page / lesson / list
    rep, extra = kb_lib.attach([u for n, us in bands.items() if n in LIB for u in us], a.work)
    for ln in rep: print("lib audio:", ln)
    for x in extra: next(us for n, us in bands.items() if any(u["book"] == x["book"] for u in us)).append(x)
    if a.keys:
        import kb_keys
        print("answer keys:", kb_keys.attach([u for us in bands.values() for u in us], kb_keys.keys_for(a.keys)))
    out = {f"dabei:kb:/band{n}": json.dumps({"v": 1, **({"lib": LIB[n]} if n in LIB else {}), "units": us}, ensure_ascii=False).encode("utf-8") for n, us in sorted(bands.items())}
    print("\n".join(report)); print("bands:", ", ".join(f"{n} ({len(us)} units)" for n, us in sorted(bands.items())))
    print(f"{len(out)} Kursbuch keys, {len(img_keys)} image keys, {sum(len(v) for v in img_keys.values()) / 1e6:.0f} MB images")
    if a.out:
        os.makedirs(a.out, exist_ok=True); import base64
        bulk = [{"key": k, "value": v.decode("utf-8")} for k, v in out.items()]
        bulk += [{"key": k, "value": v.decode()} if k.endswith(":index") else {"key": k, "value": base64.b64encode(v).decode(), "base64": True} for k, v in img_keys.items()]
        json.dump(bulk, open(os.path.join(a.out, "kv_kursbuch.json"), "w"), ensure_ascii=False)
    if a.upload:
        for k, v in img_keys.items():
            if not k.endswith(":index"): kv_put(k, v, "application/octet-stream")
        for k, v in img_keys.items():
            if k.endswith(":index"): kv_put(k, v, "application/json")   # index last: readers never see a half upload
        for k, v in out.items(): kv_put(k, v, "application/json")
        print("uploaded")


if __name__ == "__main__":
    main()
