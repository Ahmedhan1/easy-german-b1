#!/usr/bin/env python3
"""Recordings in step with the books: every track on the page where the book prints it, a play button at that spot, and the
sentences of the recording with their start and end in seconds.

  python3 kb_sync.py show                      where every track of the library books goes
  python3 kb_sync.py patch IN_DIR OUT_DIR CUES_DIR   IN_DIR: dabei__kb___band<N> files as read from the KV; writes the changed ones to OUT_DIR

audio/lib/<BOOK>.at.tsv  (in git, no book content): track, PDF page, x %, y %, place in a printed range ("1.4-6": 0, 1, 2), size of
                         the range. A second line of a track: the book prints it again there. x/y "-" = the page is known, the printed number was not found on it.
CUES_DIR/<BOOK>__<track>.json  {"c": [[start, end, sentence], …], "p": 1 if the text is exact (the publisher's, or the script of our recording), "o": 1 = recorded by us with voice_tracks.py}  – transcripts of paid
                         recordings, never in git; they live only in dabei:kb:/band<N> (unit field "cu", "cup", "own")."""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))

def places(book):
    f = os.path.join(HERE, "audio", "lib", book + ".at.tsv")
    if not os.path.exists(f): return []
    out = []
    for ln in open(f, encoding="utf-8"):
        if ln.startswith("#") or not ln.strip(): continue
        t, n, x, y, o, l = ln.rstrip("\n").split("\t")
        out.append((t, int(n), None if x == "-" else float(x), None if y == "-" else float(y), int(o), int(l)))
    return out


def attach_places(units, book):
    """units of one library book: page fields aud (tracks) and at (track -> [x %, y %]); True when the book has a place list"""
    P = places(book)
    if not P: return False
    page = {pg["n"]: pg for u in units for pg in u["pages"]}
    for pg in page.values(): pg.pop("aud", None); pg.pop("at", None)
    seen = set()
    for t, n, x, y, o, l in P:
        pg = page[n]
        if t not in seen: pg.setdefault("aud", []).append(t); seen.add(t)      # one player per track; printed again further on = only a button
        if x is None: continue
        pg.setdefault("at", {})[t] = [round(min(97, max(3, x)), 1), round(min(98, y), 1)]     # one printed range = one spot = one button in the reader
    return True


def attach_cues(units, book, cues):
    """u["cu"] = {track: sentences with times} for the tracks of the unit, u["cup"] = tracks whose text is the publisher's"""
    n = 0
    for u in units:
        tr = [t for pg in u["pages"] for t in pg.get("aud", [])] + [e["aud"] for pg in u["pages"] for e in pg.get("els", []) if e.get("aud")] + [a["tr"] for a in u.get("aud", [])]
        cu, pub, own = {}, [], []
        for t in dict.fromkeys(tr):
            f = os.path.join(cues, f"{book}__{t}.json")
            if not os.path.exists(f): continue
            j = json.load(open(f, encoding="utf-8"))
            if j["c"]: cu[t] = j["c"]; n += 1
            if j.get("p"): pub.append(t)
            if j.get("o"): own.append(t)
        for k, v in (("cu", cu), ("cup", pub), ("own", own)):
            if v: u[k] = v
            else: u.pop(k, None)
    return n


def patch(src, out, cues):
    os.makedirs(out, exist_ok=True)
    for f in sorted(os.listdir(src)):
        if not f.startswith("dabei__kb___band"): continue
        raw = open(os.path.join(src, f), encoding="utf-8").read(); d = json.loads(raw); by = {}
        for u in d["units"]: by.setdefault(u["book"], []).append(u)
        for book, us in by.items():
            if attach_places(us, book):
                d["units"] = [u for u in d["units"] if u["pages"]]     # the old list «Hörtexte»: its tracks now stand at their exercises
                us = [u for u in us if u["pages"]]
            n = attach_cues(us, book, cues)
            print(f, book, sum(len(pg.get("aud", [])) for u in us for pg in u["pages"]), "tracks on pages,", n, "with text")
        new = json.dumps(d, ensure_ascii=False, separators=(",", ":"))
        if new != raw: open(os.path.join(out, f), "w", encoding="utf-8").write(new)


if __name__ == "__main__":
    if sys.argv[1:2] == ["patch"]: patch(*sys.argv[2:5])
    else:
        for f in sorted(os.listdir(os.path.join(HERE, "audio", "lib"))):
            if f.endswith(".at.tsv"):
                P = places(f[:-7]); print(f[:-7], len({r[0] for r in P}), "tracks,", len({r[0] for r in P if r[2] is not None}), "with their spot on the page")
