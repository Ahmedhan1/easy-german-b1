#!/usr/bin/env python3
"""Kursbuch step 1b (scanned books): exercise numbers printed in a coloured circle ("A12") -> WORK/BOOK/marks/pNNN.json.
  python3 marks.py BOOK PDF WORK
OCR skips the circled numbers, so they are found as shapes: a hollow red ellipse about one text line high, and the
characters inside are read on their own (A–D, 0–9). Numbers the OCR cannot read completely are repaired later from
the order of the exercises (see fix_numbers in segment.py). Needs numpy, scipy, Pillow, tesseract."""
import json, os, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
from scipy import ndimage

BOOK, PDF, WORK = sys.argv[1], sys.argv[2], sys.argv[3]
OUT = os.path.join(WORK, BOOK, "marks"); os.makedirs(OUT, exist_ok=True)
N = int(re.search(r"Pages:\s+(\d+)", subprocess.run(["pdfinfo", PDF], capture_output=True, text=True).stdout).group(1))
K = 72 / 300


def read_inner(inner, t):
    H, W = inner.shape
    canvas = Image.new("L", (W + 40, H + 40), 255)
    canvas.paste(Image.fromarray(np.where(ndimage.binary_dilation(inner), 0, 255).astype("uint8")), (20, 20))
    canvas = canvas.resize(((W + 40) * 3, (H + 40) * 3), Image.LANCZOS)
    f = os.path.join(t, "c.png"); canvas.save(f)
    out = subprocess.run(["tesseract", f, "-", "--psm", "7", "-c", "tessedit_char_whitelist=ABCD0123456789"], capture_output=True, text=True).stdout.strip()
    return out.replace(" ", "")


def read_gray(rgb, comp, t):
    """second try for numbers the colour mask breaks up (thin italic digits): the darkest channel of the scan, several
    cut-offs, the most frequent reading wins (two digits preferred, the second digit is the one that gets lost)"""
    from collections import Counter
    votes = Counter()
    H, W = comp.shape; yy, xx = np.mgrid[0:H, 0:W]; rr = ((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2
    for lim, it in ((0.8, 3), (0.9, 2), (0.95, 1)):
        g = rgb.min(2).astype(float); g[(rr > lim) | ndimage.binary_dilation(comp, iterations=it)] = 255
        for thr in (120, 150):
            c = Image.new("L", (W + 60, H + 60), 255); c.paste(Image.fromarray(np.where(g < thr, 0, 255).astype("uint8")), (30, 30))
            c = c.resize(((W + 60) * 3, (H + 60) * 3), Image.LANCZOS); f = os.path.join(t, "g.png"); c.save(f)
            o = subprocess.run(["tesseract", f, "-", "--psm", "7", "-c", "tessedit_char_whitelist=ABCD0123456789"], capture_output=True, text=True).stdout
            m = re.match(r"^([A-D])\1?\s?(\d{1,2})$", o.strip())
            if m: votes[m.group(1) + m.group(2)] += 1
    if not votes: return ""
    best = max(votes.items(), key=lambda kv: (kv[1] + (0.5 if len(kv[0]) == 3 else 0)))
    return best[0]


def page(n):
    jf = os.path.join(OUT, f"p{n:03d}.json")
    if os.path.exists(jf): return
    with tempfile.TemporaryDirectory() as t:
        subprocess.run(["pdftoppm", "-r", "300", "-f", str(n), "-l", str(n), "-png", PDF, f"{t}/p"], check=True)
        png = [f for f in os.listdir(t) if f.startswith("p")][0]
        im = np.asarray(Image.open(f"{t}/{png}").convert("RGB")).astype(int)
        r, g, b = im[..., 0], im[..., 1], im[..., 2]
        col = ((r > 130) & (r - g > 50) & (r - b > 40)) | ((g - r > 18) & (g - b > 8) & (r + g + b < 560))   # red (A2, B1) or pale green (B2) print
        gray = False
        if (im.max(2) - im.min(2) > 40).mean() < 0.002:      # page scanned in black and white: rings of dark ink at the margin
            gray = True; col = im.sum(2) < 3 * 150
            col[:, int(0.2 * im.shape[1]):] = False
        lab, _ = ndimage.label(col)
        marks = []
        for i, sl in enumerate(ndimage.find_objects(lab), 1):
            h, w = sl[0].stop - sl[0].start, sl[1].stop - sl[1].start
            if not (45 <= h <= 150 and 0.9 <= w / h <= 2.8): continue
            comp = lab[sl] == i
            if comp.mean() > 0.32: continue
            # the characters inside: printed in the same colour, often fainter than the ring -> a looser colour test
            loose = col[sl] if gray else (col | ((g - r > 6) & (g - b > 0) & (r + g + b < 620)) | ((r - g > 30) & (r - b > 20)))[sl]
            inner = loose & ~ndimage.binary_dilation(comp, iterations=2)
            H, W = inner.shape; yy, xx = np.mgrid[0:H, 0:W]
            inner &= ((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2 < 0.85
            if inner.mean() < 0.03: continue
            txt = read_inner(inner, t)
            if not re.match(r"^[A-D]\d", txt):
                txt = read_gray(im[sl], comp, t) or txt
            m = re.match(r"^([A-D])(\d{0,2})", txt)
            if not m:
                # unreadable, but a ring with ink inside at the left margin is an exercise number all the same
                rr = ((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2
                ring = ((rr[comp] > 0.6) & (rr[comp] < 1.15)).mean()         # the ink of the shape lies on an ellipse
                if sl[1].start < 0.2 * im.shape[1] and inner.mean() < 0.35 and ring > 0.85: m = re.match(r"()()", "")
                else: continue
            marks.append({"x": round(sl[1].start * K, 1), "y": round(sl[0].start * K, 1), "x2": round(sl[1].stop * K, 1), "y2": round(sl[0].stop * K, 1),
                          "teil": m.group(1) or None, "num": int(m.group(2)) if m.group(2) else None, "raw": txt})
    json.dump(sorted(marks, key=lambda m: (m["y"], m["x"])), open(jf, "w"))


with ThreadPoolExecutor(os.cpu_count()) as ex:
    for i, _ in enumerate(ex.map(page, range(1, N + 1)), 1):
        if i % 50 == 0: print(BOOK, "marks", i, "/", N, flush=True)
print(BOOK, "marks done")
