#!/usr/bin/env python3
"""Build the dabei Deutsch extra layer for the books (private: this folder is NOT copied to the public deploy repo).

Outputs (JSON), uploaded to KV BOOKS only under NEW keys (never pack:* or asset:*):
  dabei:/band<N>        explanations of one book in Arabic (ar) and German (de), and in English (en) where the book itself explains in German (B2), map grammar point -> Grammar Compass
                        topic (k), the compass text of those topics as fallback (kx) and the native-speaker videos (vids)
  dabei:videos          all videos per compass topic (the admin can override them in the platform: settings "videos")
  dabei:kompass:<LEVEL> Grammar Compass of one level (A1, A2, B1, B2), with the chapters that use each topic

Sources:
  ar/band<N>.txt   lines "T kap ¦ title", "O kap:i ¦ goal", "G kap:gid ¦ title ¦ explanation ¦ pitfall"
  ar/vocab_<L>.tsv "de<TAB>en<TAB>ar" (word meanings in Arabic, keyed by the German word and its English meaning)
  de/band<N>.txt   same format as ar/ (German explanations; T and O lines are optional: the book has title_de and goals in German)
  en/band<N>.txt   G lines only, for the B2 books (their own explanations are German; words and titles have English in the book)
  de/vocab_<L>.tsv "de<TAB>en<TAB>Erklärung auf Deutsch"
  videos.txt       "topic ¦ YouTube id ¦ channel ¦ title ¦ length" (videos by native German teachers, checked: embeddable)
  kompass/<L>.txt  topics (see the header of A1.txt); kompass/<L>.de.txt the German explanation of each topic
  book data        window.BOOK of every book (read from KV with --fetch, kept only in a temporary folder)

Usage:
  CLOUDFLARE_API_TOKEN=… python3 build_i18n.py --books /tmp/bk --fetch           # download book data, build, check
  CLOUDFLARE_API_TOKEN=… python3 build_i18n.py --books /tmp/bk --upload          # … and upload the dabei:* keys
  python3 build_i18n.py --books DIR --out DIR2                                     # write the JSON files locally
"""
import argparse, json, os, re, sys, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ACCOUNT = os.environ.get("CF_ACCOUNT_ID", "4679bb21f13d7a85e83c68ea96972c34")
NS_BOOKS = os.environ.get("CF_KV_BOOKS", "300c649da8424f6e86522549cb0b89f4")
LEVELS = ["A1", "A2", "B1", "B2"]
SEP = " ¦ "


def kv_url(key):
    return f"https://api.cloudflare.com/client/v4/accounts/{ACCOUNT}/storage/kv/namespaces/{NS_BOOKS}/values/" + urllib.parse.quote(key, safe="")


def kv_get(key):
    req = urllib.request.Request(kv_url(key), headers={"Authorization": "Bearer " + os.environ["CLOUDFLARE_API_TOKEN"]})
    try:
        return urllib.request.urlopen(req, timeout=120).read()
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return None
        raise


def kv_put(key, value):
    if not key.startswith("dabei:"):
        raise SystemExit("refusing to write a key outside dabei:* – " + key)
    req = urllib.request.Request(kv_url(key), data=value.encode("utf-8"), method="PUT",
                                 headers={"Authorization": "Bearer " + os.environ["CLOUDFLARE_API_TOKEN"], "Content-Type": "application/json"})
    r = json.loads(urllib.request.urlopen(req, timeout=120).read())
    if not r.get("success"):
        raise SystemExit("KV write failed: " + key + " " + json.dumps(r.get("errors")))


def fetch_books(d):
    os.makedirs(d, exist_ok=True)
    books = json.loads(kv_get("pack:/_meta/books.json"))
    for b in books:
        n, out = b["no"], os.path.join(d, f"band{b['no']}.js")
        if os.path.exists(out):
            continue
        data = kv_get(f"asset:/band{n}/book-data.js")
        if data is None:
            idx = json.loads(kv_get(f"pack:/band{n}/index"))
            e = idx.get(f"/band{n}/book-data.js")
            if not e:
                print("  no book data for band", n); continue
            chunk = kv_get(f"pack:/band{n}/{idx['__v']}/{e[0]}")
            data = chunk[e[1]:e[1] + e[2]]
        open(out, "wb").write(data)
        print(f"  fetched band {n} ({b['code']}, {len(data)} bytes)")


def load_books(d):
    out = {}
    for f in os.listdir(d):
        m = re.match(r"band(\d+)\.js$", f)
        if not m:
            continue
        s = open(os.path.join(d, f), encoding="utf-8").read()
        B = json.loads(s[s.index("{"):s.rindex("}") + 1])
        out[int(m.group(1))] = B
    return out


def grammar(ch):
    return ch["grammar"] if isinstance(ch.get("grammar"), list) else []


# ---------- Arabic overlay per book ----------
def parse_band(path):
    t, o, g = {}, {}, {}
    for ln, line in enumerate(open(path, encoding="utf-8"), 1):
        line = line.rstrip("\n")
        if not line.strip() or line.startswith("#"):
            continue
        kind, rest = line[0], line[2:]
        parts = rest.split(SEP)
        key = parts[0].strip()
        if kind == "T" and len(parts) == 2:
            t[key] = parts[1].strip()
        elif kind == "O" and len(parts) == 2:
            o[key] = parts[1].strip()
        elif kind == "G" and len(parts) == 4:
            g[key] = {"t": "" if parts[1].strip() == "=" else parts[1].strip(), "x": parts[2].strip(), "p": parts[3].strip()}   # "=" = keep the German title
        else:
            raise SystemExit(f"{path}:{ln}: cannot read line: {line[:80]}")
    return t, o, g


def parse_vocab(path):
    v = {}
    if not os.path.exists(path):
        return v
    for line in open(path, encoding="utf-8"):
        p = line.rstrip("\n").split("\t")
        if len(p) == 3 and p[2].strip():
            v[p[0] + "|" + p[1]] = p[2].strip()
    return v


def check_overlay(n, B, t, o, g):
    """Every key must exist in the book, and every grammar point / goal / title of the book must be covered."""
    errs, miss = [], []
    chs = {str(c["kap"]): c for c in B["chapters"]}
    for k in t:
        if k not in chs: errs.append("T " + k)
    for k in o:
        kap, i = k.split(":")
        if kap not in chs or int(i) >= len(chs[kap].get("outcomes") or []): errs.append("O " + k)
    for k in g:
        kap, gid = k.split(":")
        if kap not in chs or gid not in [x.get("id") for x in grammar(chs[kap])]: errs.append("G " + k)
    for kap, c in chs.items():
        if kap not in t: miss.append("T " + kap)
        for i in range(len(c.get("outcomes") or [])):
            if f"{kap}:{i}" not in o: miss.append(f"O {kap}:{i}")
        for x in grammar(c):
            if f"{kap}:{x.get('id')}" not in g: miss.append(f"G {kap}:{x.get('id')}")
    if errs:
        raise SystemExit(f"band {n}: keys not in the book: {errs[:10]}")
    return miss


# ---------- Grammar Compass ----------
def parse_kompass(path):
    topics, cur = [], None
    for ln, line in enumerate(open(path, encoding="utf-8"), 1):
        line = line.rstrip("\n")
        if not line.strip() or line.startswith("#"):
            continue
        if line.startswith("@ "):
            p = [x.strip() for x in line[2:].split(SEP)]
            if len(p) != 6:
                raise SystemExit(f"{path}:{ln}: topic header needs 6 fields")
            cur = {"id": p[0], "de": p[1], "en": p[2], "ar": p[3], "_re": p[4], "_pri": int(p[5] or 0), "table": None, "ex": [], "q": []}
            topics.append(cur); continue
        tag, _, val = line.partition(" ")
        val = val.strip()
        if cur is None:
            raise SystemExit(f"{path}:{ln}: line before first topic")
        if tag == "EN": cur["x_en"] = val
        elif tag == "AR": cur["x_ar"] = val
        elif tag == "TH": cur["table"] = {"head": [c.strip() for c in val.split("¦")], "rows": []}
        elif tag == "TR": cur["table"]["rows"].append([c.strip() for c in val.split("¦")])
        elif tag == "EX": cur["ex"].append(val)
        elif tag == "DE": cur["x_de"] = val
        elif tag in ("TIP_EN", "TIP_AR", "TIP_DE", "NOTE_EN", "NOTE_AR", "NOTE_DE"): cur[tag.lower()] = val
        elif tag == "Q":
            q, _, a = val.partition(SEP)
            cur["q"].append({"q": q.strip(), "a": a.strip()})
        else:
            raise SystemExit(f"{path}:{ln}: unknown tag {tag}")
    ids = [x["id"] for x in topics]
    if len(ids) != len(set(ids)):
        raise SystemExit(f"{path}: duplicate topic ids")
    for x in topics:
        for f in ("x_en", "x_ar"):
            if not x.get(f): raise SystemExit(f"{path}: topic {x['id']} has no {f}")
        if x["table"]:
            w = len(x["table"]["head"])
            for r in x["table"]["rows"]:
                if len(r) != w: raise SystemExit(f"{path}: topic {x['id']}: table row has {len(r)} cells, head has {w}: {r}")
    return topics


def parse_videos(path):
    v = {}
    if not os.path.exists(path):
        return v
    for ln, line in enumerate(open(path, encoding="utf-8"), 1):
        line = line.rstrip("\n")
        if not line.strip() or line.startswith("#"):
            continue
        p = [x.strip() for x in line.split(SEP)]
        if len(p) < 4 or not re.fullmatch(r"[\w-]{11}", p[1]):
            raise SystemExit(f"{path}:{ln}: need topic ¦ id ¦ channel ¦ title")
        v.setdefault(p[0], []).append({"id": p[1], "c": p[2], "t": p[3], "d": p[4] if len(p) > 4 else ""})
    return v


def map_chapters(topics, books, level):
    """Each grammar point of the level goes to the first matching topic (highest priority first)."""
    order = sorted(topics, key=lambda x: -x["_pri"])
    res = [(x, re.compile(x["_re"])) for x in order]
    kmap, unmatched = {}, []
    for x in topics:
        x["ch"] = []
    for n in sorted(books, key=lambda n: books[n]["book"]["code"]):
        B = books[n]
        if not B["book"]["code"].startswith(level):
            continue
        for c in B["chapters"]:
            for g in grammar(c):
                title = g.get("title_de") or ""
                hit = next((x for x, r in res if r.search(title)), None)
                if not hit:
                    unmatched.append(title); continue
                kmap.setdefault(n, {})[f"{c['kap']}:{g.get('id')}"] = hit["id"]
                ent = {"b": n, "k": c["kap"], "code": B["book"]["code"], "t": c.get("title_de") or ""}
                if ent not in hit["ch"]:
                    hit["ch"].append(ent)
    return kmap, unmatched


ENGLISH = re.compile(r"(to|the|a|an|I|I'm|you|it|we|he|she|they|not|very|for|with|of|what|how|when|where|by|from|if|so|as|no|too|my|your|noise|parking|ten|or) ", re.I)
def answers_ar(B, voc, path):
    """Arabic meanings for the English answers of «match» and «choose the meaning»: {exercise id: {english: arabic}}"""
    ex_de, ex_en = {}, {}
    for l in open(path, encoding="utf-8"):
        if l.startswith("#") or l.count("\t") < 2: continue
        d, e, x = l.rstrip("\n").split("\t")[:3]
        if d: ex_de[(d, e)] = x
        ex_en.setdefault(e, x)
    by_en = {}
    for k, v in voc.items(): by_en.setdefault(k.split("|", 1)[1].strip().lower(), v)
    out = {}
    for c in B["chapters"]:
        st = [c]
        while st:
            x = st.pop()
            if isinstance(x, list): st += x; continue
            if not isinstance(x, dict): continue
            ins, m = str(x.get("instruction_en", "")), {}
            if x.get("type") == "match" and ("eaning" in ins or "English" in ins):
                for d, e in x["pairs"]:
                    v = ex_de.get((d, e)) or voc.get(d + "|" + e) or by_en.get(e.strip().lower()) or ex_en.get(e)
                    if v: m[e] = v
                if len(m) < len(x["pairs"]) or len(set(m.values())) < len(m): m = {}
            elif x.get("type") == "mc":
                for it in x["items"]:
                    o = it.get("options") or []
                    if "eaning" not in ins and not any(ENGLISH.match(t) for t in o): continue
                    t = {e: by_en.get(e.strip().lower()) or ex_en.get(e) for e in o}
                    if all(t.values()) and len(set(t.values())) == len(o): m.update(t)
            if m:
                i = str(x.get("id")); out[f"{c['kap']}:" + (i if i[0] in "wq" else "e" + i)] = m
            st += [v for v in x.values() if isinstance(v, (dict, list))]
    return out
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--books", required=True, help="folder with band<N>.js (book data; keep it out of git)")
    ap.add_argument("--fetch", action="store_true", help="download the book data from KV into --books first")
    ap.add_argument("--out", help="write the JSON files into this folder")
    ap.add_argument("--upload", action="store_true", help="upload dabei:* keys to KV BOOKS")
    ap.add_argument("-v", action="store_true", help="list grammar points without a compass topic")
    a = ap.parse_args()
    if a.fetch:
        fetch_books(a.books)
    books = load_books(a.books)
    if not books:
        raise SystemExit("no book data in " + a.books)
    out = {}
    kmaps = {}
    all_topics = []
    vids = parse_videos(os.path.join(HERE, "videos.txt"))
    if vids:
        out["dabei:videos"] = vids
        print(f"videos: {sum(len(x) for x in vids.values())} for {len(vids)} topics")
    for L in LEVELS:
        p = os.path.join(HERE, "kompass", L + ".txt")
        if not os.path.exists(p):
            continue
        topics = parse_kompass(p)
        pde = os.path.join(HERE, "kompass", L + ".de.txt")
        if os.path.exists(pde):
            byid = {x["id"]: x for x in topics}
            for ln, line in enumerate(open(pde, encoding="utf-8"), 1):
                line = line.rstrip("\n")
                if not line.strip() or line.startswith("#"):
                    continue
                q = [x.strip() for x in line.split(SEP)]
                if q[0] not in byid or len(q) < 3:
                    raise SystemExit(f"{pde}:{ln}: unknown topic or missing fields: {line[:60]}")
                byid[q[0]].update({"x_de": q[1], "tip_de": q[2]})
                if len(q) > 3: byid[q[0]]["note_de"] = q[3]
        for x in topics:
            if not x.get("x_de"): raise SystemExit(f"{L}: topic {x['id']} has no German explanation ({L}.de.txt)")
        all_topics += topics
        for x in topics:
            if vids.get(x["id"]): x["vids"] = vids[x["id"]]
            elif not x.get("note_en"): print(f"   ! topic {x['id']} has no video")
        km, un = map_chapters(topics, books, L)
        for n, m in km.items():
            kmaps.setdefault(n, {}).update(m)
        tot = sum(len(m) for m in km.values())
        print(f"Kompass {L}: {len(topics)} topics, {tot} grammar points linked, {len(un)} without topic")
        if a.v and un:
            print("   " + " | ".join(sorted(set(un))))
        for x in topics:
            if not x["ch"] and not x.get("note_en"):
                print(f"   ! topic {x['id']} has no chapter and no note")
        out["dabei:kompass:" + L] = {"level": L, "topics": [{k: v for k, v in x.items() if not k.startswith("_")} for x in topics]}
    for n in sorted(books):
        B = books[n]
        L = B["book"]["code"][:2]
        ov = {"v": 2}
        for lg in ("ar", "de", "en"):
            p = os.path.join(HERE, lg, f"band{n}.txt")
            if not os.path.exists(p):
                continue
            t, o, g = parse_band(p)
            miss = check_overlay(n, B, t, o, g)
            if lg != "ar":   # titles and goals exist in German and English in the book itself
                miss = [x for x in miss if x[0] == "G"]
            if lg == "en":
                if t or o or miss: raise SystemExit(f"band {n} en: only G lines, one for every grammar point: {miss[:6]}")
                ov["en"] = {"g": g}
                print(f"band {n} ({B['book']['code']}) en: {len(g)} grammar"); continue
            voc_all = parse_vocab(os.path.join(HERE, lg, f"vocab_{L}.tsv"))
            voc = {}
            vmiss = 0
            for c in B["chapters"]:
                for v in c.get("vocabulary") or []:
                    k = (v.get("de") or "") + "|" + (v.get("en") or "")
                    if k in voc_all: voc[k] = voc_all[k]
                    else: vmiss += 1
            ov[lg] = {"t": t, "o": o, "g": g, "v": voc}
            print(f"band {n} ({B['book']['code']}) {lg}: {len(t)} titles, {len(o)} goals, {len(g)} grammar, {len(voc)} words" + (f" – missing {len(miss)}: {miss[:6]}" if miss else "") + (f" – {vmiss} words without meaning" if vmiss else ""))
        # exercise instructions in Arabic: only the ones this book uses (German stays above; without an entry the English line stays)
        ip = os.path.join(HERE, "ar", "instructions.tsv")
        if "ar" in ov and os.path.exists(ip):
            ins = dict(l.rstrip("\n").split("\t")[:2] for l in open(ip, encoding="utf-8") if "\t" in l and not l.startswith("#"))
            seen, st = {}, [B]
            while st:
                x = st.pop()
                if isinstance(x, list): st += x
                elif isinstance(x, dict):
                    for k, v in x.items():
                        if isinstance(v, str) and k in ("instruction_en", "instruction"):
                            if v in ins: seen[v] = ins[v]
                        elif isinstance(v, (dict, list)): st.append(v)
            ov["ar"]["i"] = seen
            ov["ar"]["a"] = answers_ar(B, ov["ar"]["v"], os.path.join(HERE, "ar", "answers.tsv"))
        if n in kmaps:
            ov["k"] = kmaps[n]
            used = set(kmaps[n].values())
            # fallback per grammar point: the compass text of its topic (every book has AR and DE from day one)
            ov["kx"] = {x["id"]: {f: x[f] for f in ("de", "en", "ar", "x_en", "x_ar", "x_de", "tip_en", "tip_ar", "tip_de") if x.get(f)} for x in all_topics if x["id"] in used}
            ov["vids"] = {tid: vids[tid] for tid in used if tid in vids}
        if len(ov) > 1:
            out[f"dabei:/band{n}"] = ov
    # public list for the platform (topic names and YouTube ids only – no book content): student app «grammar videos»
    # and the admin page where the videos can be changed
    plat = os.path.normpath(os.path.join(HERE, "..", "..", "..", "10_platform", "public", "app"))
    if os.path.isdir(plat) and all_topics:
        lv = lambda tid: tid[:2].upper()
        pub = {"v": 1, "topics": [{"id": x["id"], "level": lv(x["id"]), "de": x["de"], "en": x["en"], "ar": x["ar"], "vids": vids.get(x["id"], [])} for x in all_topics]}
        open(os.path.join(plat, "videos.json"), "w", encoding="utf-8").write(json.dumps(pub, ensure_ascii=False, separators=(",", ":")))
        print("wrote", os.path.join(plat, "videos.json"))
    if a.out:
        os.makedirs(a.out, exist_ok=True)
        for k, v in out.items():
            open(os.path.join(a.out, re.sub(r"[^A-Za-z0-9]+", "_", k).strip("_") + ".json"), "w", encoding="utf-8").write(json.dumps(v, ensure_ascii=False))
    if a.upload:
        for k, v in out.items():
            kv_put(k, json.dumps(v, ensure_ascii=False, separators=(",", ":")))
            print("  uploaded", k)
    print(f"{len(out)} keys ready" + (" and uploaded" if a.upload else ""))


if __name__ == "__main__":
    main()
