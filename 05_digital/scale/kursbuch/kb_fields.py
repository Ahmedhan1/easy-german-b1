#!/usr/bin/env python3
# EXPERIMENTAL (not used by the build yet; detection still needs tuning: light grey lines, header stripes).
"""Answer fields on the original pages of library books: finds the write-in lines printed on a page (solid, dashed or
dotted, with empty paper above them) and stores their position, so the reader can put an input field exactly there.
Nothing of the page is re-typed or changed: the page image stays the publisher's page; only coordinates are added.

  python3 kb_fields.py detect IMG_DIR OUT.json            {page: [[x, y, w, h], ...]} in % of the page
  python3 kb_fields.py preview IMG_DIR OUT.json PNG_DIR   draws the found fields on the pages (to check by eye)
  python3 kb_fields.py merge OUT.json BAND.json BOOK      adds pg.f to the pages of the band file
"""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw


def runs(row, gap):
    """[start, end) of dark runs in a boolean row, small gaps (dotted/dashed lines) closed"""
    idx = np.flatnonzero(row)
    if not idx.size: return []
    out, s, p = [], idx[0], idx[0]
    for i in idx[1:]:
        if i - p > gap + 1: out.append((s, p + 1)); s = i
        p = i
    out.append((s, p + 1)); return out


def detect(path):
    rgb = np.asarray(Image.open(path).convert("RGB")).astype(np.int16); H, W = rgb.shape[:2]
    g = rgb.mean(axis=2); sat = rgb.max(axis=2) - rgb.min(axis=2)
    a = (g < 205) & (sat < 45)          # grey/black ink only: coloured stripes and pictures are not write-in lines
    minw, maxw = int(W * 0.035), int(W * 0.62)
    segs = {}
    for y in range(int(H * 0.09), int(H * 0.95)):
        for s, e in runs(a[y], gap=4):
            if minw <= e - s <= maxw and a[y, s:e].mean() > 0.45: segs.setdefault(y, []).append((s, e))
    # join the rows of one line (lines are 1–4 px thick)
    lines = []
    for y in sorted(segs):
        for s, e in segs[y]:
            for L in lines:
                if y - L[3] <= 2 and abs(s - L[0]) < 6 and abs(e - L[1]) < 6: L[3] = y; break
            else: lines.append([s, e, y, y])
    out = []
    for s, e, y0, y1 in lines:
        if y1 - y0 > 3: continue                       # a bar or a box edge, not a write-in line
        h = max(14, int(H * 0.017))
        above = a[max(0, y0 - h):y0 - 2, s + 2:e - 2]
        below = a[y1 + 2:min(H, y1 + 6), s + 2:e - 2]
        if not above.size or above.mean() > 0.02: continue   # text right above: an underline, not a gap
        if below.size and below.mean() > 0.25: continue      # part of a box or a table
        out.append([round(100 * s / W, 2), round(100 * (y0 - h) / H, 2), round(100 * (e - s) / W, 2), round(100 * h / H, 2)])
    # rows of a ruled box (several lines with the same span stacked closely) stay: each is a line to write on
    return out


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "detect":
        d, res = sys.argv[2], {}
        for f in sorted(os.listdir(d)):
            if f.endswith(".webp"): res[f[:-5]] = detect(os.path.join(d, f))
        json.dump(res, open(sys.argv[3], "w")); print(len(res), "pages,", sum(map(len, res.values())), "fields,", sum(1 for v in res.values() if v), "pages with fields")
    elif cmd == "preview":
        d, res, out = sys.argv[2], json.load(open(sys.argv[3])), sys.argv[4]; os.makedirs(out, exist_ok=True)
        for p in sys.argv[5:] or list(res)[:12]:
            im = Image.open(os.path.join(d, p + ".webp")).convert("RGB"); W, H = im.size; dr = ImageDraw.Draw(im)
            for x, y, w, h in res[p]: dr.rectangle([x * W / 100, y * H / 100, (x + w) * W / 100, (y + h) * H / 100], outline=(230, 0, 90), width=3)
            im.save(os.path.join(out, p + ".png"))
    elif cmd == "merge":
        res, band, book = json.load(open(sys.argv[2])), json.load(open(sys.argv[3])), sys.argv[4]; n = 0
        for u in band["units"]:
            for pg in u["pages"]:
                f = res.get("p%03d" % pg["n"])
                if u.get("book", book) == book and f: pg["f"] = f; n += len(f)
        json.dump(band, open(sys.argv[3], "w"), ensure_ascii=False); print("fields:", n)
    else:
        print(__doc__)
