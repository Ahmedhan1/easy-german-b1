#!/usr/bin/env python3
"""Library books (bands 101+): further licensed books shown page by page (original page image) with the publisher's audio.

  python3 kb_lib.py upload DRIVE        re-encode (mono 48 kbit/s) and write dabei:kbaud:<BOOK>:<track> to the live KV
  python3 kb_lib.py check WORK          print where every track lands (page or list), nothing is written
build_kursbuch.py calls attach() itself.

DRIVE is the folder with the publisher's audio as delivered (see 08_documentation/DRIVE_INVENTORY_AR.md).
How a track finds its place:
  ocr     the book prints the track number at the exercise ("1.17"): the track goes to that page (numbers read in page order;
          a track whose number was not read is placed evenly between the pages of its neighbours)
  lesson  the file name carries the lesson (…_L07_06.mp3): the track goes to the unit of that lesson
  list    neither: all tracks are listed in one unit "Hörtexte" at the end of the book, by their CD and track number
Track ids follow the reader's form "1.17" (CD.track) or "17"."""
import glob, json, os, re, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
SETS = {   # book: (folder under DRIVE, file pattern, file -> track id, mode)
    "NW-A1": ("x/Net__a1/netzwerk audio", r"_KB_Audio_(\d)-(\d{3})\.mp3$", lambda m: f"{m[1]}.{int(m[2]):02d}", "ocr"),
    "NW-A2": ("x/Net__A2/Netzwerk Neu A2 audio/audio KB", r"_KB_Audio_(\d)-(\d{3})\.mp3$", lambda m: f"{m[1]}.{int(m[2]):02d}", "ocr"),
    "NWU-A2": ("x/Net__A2/Netzwerk Neu A2 audio/audio UB", r"_UeB_Audio_(\d)-(\d{3})\.mp3$", lambda m: f"{m[1]}.{int(m[2]):02d}", "ocr"),
    "MIB-P": ("x/Menschen_im_Beruf_pflege_B1/Menschen im Beruf - Pflege B1/audio", r"_L(\d{2})_(\d{2})\.mp3$", lambda m: f"{int(m[2]):02d}", "lesson"),
    "FIT-A1": ("A1/Goethe", r"/(\d{2})\.MP3$", lambda m: m[1], "list"),
    "SP-B1": ("x/Spektrum_B1/Spektrum B1", r"spektrum_b1_cd(\d)/(\d{2})_spektrum_b1-\d\.mp3$", lambda m: f"{m[1]}.{m[2]}", "list"),
    "SP-B2": ("x/Spektrum_Deutsch_B2_2021/Spektrum Deutsch B2 2021/audio", r"(\d{2})_spektrum_b2\.mp3$", lambda m: m[1], "list"),
}


def tracks(book, drive=None):
    """[(track id, lesson or None, file)] in track order; without DRIVE the ids come from audio/lib/<BOOK>.txt (kept in git)"""
    lst = os.path.join(HERE, "audio", "lib", book + ".txt")
    if drive is None:
        if not os.path.exists(lst): return []
        return [tuple(None if x == "-" else x for x in ln.rstrip("\n").split("\t")) for ln in open(lst, encoding="utf-8") if ln.strip()]
    folder, pat, tid, _ = SETS[book]; out = []
    for f in sorted(glob.glob(os.path.join(drive, folder, "**", "*"), recursive=True)):
        m = re.search(pat, f.replace(os.sep, "/"))
        if not m or os.path.basename(f).startswith("backup_"): continue
        les = re.search(r"_L(\d{2})_", f)
        out.append((tid(m), str(int(les[1])) if les else None, os.path.relpath(f, drive)))
    out.sort(key=lambda r: [int(x) for x in r[0].split(".")])
    os.makedirs(os.path.dirname(lst), exist_ok=True)
    with open(lst, "w", encoding="utf-8") as fh:
        for r in out: fh.write("\t".join(x or "-" for x in r) + "\n")
    return out


def _ocr_pages(units, work, book, ids):
    """track id -> PDF page where the book prints it (page order must follow track order)"""
    want = set(ids); seen = []
    for u in units:
        for pg in u["pages"]:
            jf = os.path.join(work, book, "pages", f"p{pg['n']:03d}.json")
            if not os.path.exists(jf): continue
            t = " ".join(l for b in json.load(open(jf, encoding="utf-8"))["blocks"] for l in b["lines"])
            for m in re.finditer(r"(?<![\d.,/])(\d)[.,](\d{2})(?![\d.,])", t):
                tr = f"{m[1]}.{m[2]}"
                if tr in want: seen.append((pg["n"], tr))
    order = {t: i for i, t in enumerate(ids)}
    seen.sort(key=lambda x: (x[0], order[x[1]]))
    # longest chain where both page and track order rise: misread numbers drop out
    best, prev = [], {}
    import bisect
    tails, tail_idx = [], []
    for i, (n, tr) in enumerate(seen):
        k = bisect.bisect_left(tails, order[tr])
        if k == len(tails): tails.append(order[tr]); tail_idx.append(i)
        else: tails[k] = order[tr]; tail_idx[k] = i
        prev[i] = tail_idx[k - 1] if k else None
    i = tail_idx[-1] if tail_idx else None
    while i is not None: best.append(seen[i]); i = prev[i]
    return {tr: n for n, tr in reversed(best)}


def attach(units, work):
    """units: Kursbuch units of library books (their pages already listed). Sets pg["aud"] = [track ids]; returns (report lines,
    new «Hörtexte» units for the books in list mode)."""
    by = {}
    for u in units: by.setdefault(u["book"], []).append(u)
    report, extra = [], []
    for book, us in by.items():
        if book not in SETS: continue
        rows = tracks(book)
        if not rows: report.append(f"{book}: no track list (run kb_lib.py upload DRIVE once)"); continue
        mode = SETS[book][3]; ids = [r[0] for r in rows]
        import kb_sync
        if kb_sync.attach_places(us, book): report.append(f"{book}: tracks at their printed place (audio/lib/{book}.at.tsv)"); continue
        for u in us:
            u.pop("aud", None)
            for pg in u["pages"]: pg.pop("aud", None)
        if mode == "ocr":
            at = _ocr_pages(us, work, book, ids)
            pages = sorted(pg["n"] for u in us for pg in u["pages"] if u["k"])        # chapter pages (not front matter)
            page_of = {pg["n"]: pg for u in us for pg in u["pages"]}
            anchors = [(-1, pages[0])] + [(ids.index(t), n) for t, n in sorted(at.items(), key=lambda x: ids.index(x[0]))] + [(len(ids), pages[-1])]
            for (i0, p0), (i1, p1) in zip(anchors, anchors[1:]):
                span = [n for n in pages if p0 <= n <= p1] or [p0]
                for i in range(i0 + 1, i1):           # tracks whose number was not read: spread evenly between their neighbours
                    k = (i - i0) / (i1 - i0)
                    page_of[span[min(len(span) - 1, int(k * len(span)))]].setdefault("aud", []).append(ids[i])
                if 0 <= i1 < len(ids): page_of[p1].setdefault("aud", []).append(ids[i1])
            for pg in page_of.values():
                if pg.get("aud"): pg["aud"].sort(key=ids.index)
            report.append(f"{book}: {len(ids)} tracks, {len(at)} found at their page, the others spread between them")
        elif mode == "lesson":
            n = 0
            for tr, les, _ in rows:
                u = next((x for x in us if str(x["k"]) == les), None)
                if u: u["pages"][0].setdefault("aud", []).append(tr); n += 1
            report.append(f"{book}: {n} of {len(ids)} tracks at their lesson")
        else:
            extra.append({"id": f"{book}-audio", "book": book, "bt": us[0]["bt"], "k": 0, "teil": "-", "title": "Hörtexte",
                       "pages": [], "aud": [{"tr": tr, "label": ("CD " + tr.replace(".", " · Track ") if "." in tr else "Track " + tr)} for tr in ids]})
            report.append(f"{book}: {len(ids)} tracks listed in «Hörtexte»")
    return report, extra


def upload(drive):
    sys.path.insert(0, HERE); import build_kursbuch as bk
    for book in SETS:
        for tr, _, f in tracks(book, drive):
            with tempfile.TemporaryDirectory() as t:     # speech: mono 48 kbit/s
                out = os.path.join(t, "a.mp3")
                subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", os.path.join(drive, f), "-ac", "1", "-ar", "44100", "-b:a", "48k", out], check=True)
                bk.kv_put(f"dabei:kbaud:{book}:{tr}", open(out, "rb").read(), "audio/mpeg")
        print(book, "audio uploaded", flush=True)


if __name__ == "__main__":
    if sys.argv[1] == "upload": upload(sys.argv[2])
    elif sys.argv[1] == "lists":
        for b in SETS: print(b, len(tracks(b, sys.argv[2])), "tracks")
