#!/usr/bin/env python3
"""Kursbuch audio: the publisher's MP3s (schubert-verlag.de/medien.php, track lists in audio/<SET>.tsv) attached to the
exercises they belong to.

  python3 kb_audio.py upload MP3_DIR [--as-is]   re-encode (mono 48 kbit/s) and write dabei:kbaud:<BOOK>:<track> to the live KV
  python3 kb_audio.py patch-live            attach the tracks to the dabei:kb:/band<N> keys already in the live KV
build_kursbuch.py calls attach() itself, so a new build keeps the audio.

Element field  e.aud = "1.02"  (player under the exercise); unit field  u.aud = [{"tr","label"}]  for tracks whose
exercise number could not be found on the pages (and the listening parts of the practice tests), so no track is lost."""
import json, os, re, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
# audio set -> our book ids (B1+ is one CD set for both parts: Kapitel 1–4 = B1-1, 5–8 = B1-2)
SETS = {"A1": lambda k: "A1", "A2": lambda k: "A2", "B1": lambda k: "B1-1" if k <= 4 else "B1-2", "B2": lambda k: "B2"}
TEST = re.compile(r"test|Zertifikat|Übungssatz", re.I)


def load(set_id):
    rows = []
    for ln in open(os.path.join(HERE, "audio", set_id + ".tsv"), encoding="utf-8"):
        if ln.startswith("#") or not ln.strip(): continue
        tr, k, what, f = ln.rstrip("\n").split("\t")
        m = re.match(r"^(?:Übung|Aufgabe)\s*([A-D])\s*(\d+)", what)
        rows.append({"tr": tr, "k": int(k), "label": what, "file": f, "book": SETS[set_id](int(k)),
                     "teil": m.group(1) if m else None, "num": int(m.group(2)) if m else None})
    return rows


def all_rows():
    return [r for s in SETS for r in load(s)]


def attach(units, rows=None):
    """units: Kursbuch units (any bands, any books). Returns (attached to an exercise, attached to a unit)."""
    rows = rows if rows is not None else all_rows()
    by_book = {}
    for u in units:
        by_book.setdefault(u["book"], []).append(u)
        u.pop("aud", None)
        for pg in u["pages"]:
            for e in pg["els"]:
                if e.get("t") == "ex": e.pop("aud", None)
    n_ex = n_u = 0
    for r in rows:
        us = by_book.get(r["book"])
        if not us: continue
        hit = None
        if r["teil"]:
            for u in us:
                if u["k"] != r["k"]: continue
                for pg in u["pages"]:
                    for e in pg["els"]:
                        # only where our edition prints a track at the exercise: the newer edition (where the MP3s come from) has
                        # more listening exercises, and the same number can be a different task in our pages
                        if e.get("t") == "ex" and e.get("no") == f'{r["teil"]}{r["num"]}' and e.get("track") and not e.get("aud"): hit = e; break
                    if hit: break
                if hit: break
        if hit:
            hit["aud"] = r["tr"]; hit["track"] = r["tr"]
            n_ex += 1; continue
        if r["teil"]:
            cand = [u for u in us if u["k"] == r["k"] and u["teil"] == r["teil"]] or [u for u in us if u["k"] == r["k"]]
        else:   # listening part of a practice test in the appendix
            cand = [u for u in us if not u["k"] and TEST.search(u["title"])] or [u for u in us if u["k"] == r["k"]]
        if not cand: continue
        u = cand[0]
        if r["teil"]:     # the unit whose exercise numbers come closest below the missing one
            best = -1
            for c in cand:
                for pg in c["pages"]:
                    for e in pg["els"]:
                        m = re.match(r"^([A-D])(\d+)$", e.get("no", "")) if e.get("t") == "ex" else None
                        if m and m.group(1) == r["teil"] and best < int(m.group(2)) <= r["num"]: best, u = int(m.group(2)), c
        u.setdefault("aud", []).append({"tr": r["tr"], "label": r["label"], "new": bool(r["teil"])})
        n_u += 1
    return n_ex, n_u


def _kv():
    sys.path.insert(0, HERE)
    import build_kursbuch
    return build_kursbuch


def upload(mp3_dir):
    bk = _kv()
    for r in all_rows():
        src = os.path.join(mp3_dir, r["file"])
        if not os.path.exists(src): print("missing", r["file"]); continue
        if "--as-is" in sys.argv:                    # already re-encoded
            data = open(src, "rb").read()
        else:
            with tempfile.TemporaryDirectory() as t:     # speech: mono 48 kbit/s is plenty and a quarter of the size
                out = os.path.join(t, "a.mp3")
                subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", src, "-ac", "1", "-ar", "44100", "-b:a", "48k", out], check=True)
                data = open(out, "rb").read()
        bk.kv_put(f'dabei:kbaud:{r["book"]}:{r["tr"]}', data, "audio/mpeg")
    print("audio uploaded")


def patch_live():
    bk = _kv()
    import urllib.request, urllib.parse
    hdr = {"Authorization": "Bearer " + os.environ["CLOUDFLARE_API_TOKEN"]}
    base = f"https://api.cloudflare.com/client/v4/accounts/{bk.ACCOUNT}/storage/kv/namespaces/{bk.NS}"
    dry = "--dry" in sys.argv
    names = json.loads(urllib.request.urlopen(urllib.request.Request(base + "/keys?prefix=" + urllib.parse.quote("dabei:kb:/band"), headers=hdr)).read())["result"]
    bands = {}
    for k in names:
        bands[k["name"]] = json.loads(urllib.request.urlopen(urllib.request.Request(base + "/values/" + urllib.parse.quote(k["name"], safe=""), headers=hdr)).read())
    units = [u for b in bands.values() for u in b["units"]]
    print("attached to exercises %d, to units %d" % attach(units))
    if dry:
        for u in units:
            if u.get("aud"): print(" unit", u["id"], u["title"][:40], [a["label"] for a in u["aud"]])
        return
    for k, v in bands.items(): bk.kv_put(k, json.dumps(v, ensure_ascii=False).encode("utf-8"), "application/json")
    print("bands patched:", len(bands))


if __name__ == "__main__":
    if sys.argv[1] == "upload": upload(sys.argv[2])
    elif sys.argv[1] == "patch-live": patch_live()
