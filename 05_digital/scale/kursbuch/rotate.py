#!/usr/bin/env python3
"""Kursbuch step 1b: a scan whose pages lie on their side (landscape images of portrait pages).
  python3 rotate.py BOOK WORK
Finds the right turn of every page with tesseract's orientation detection (osd), turns WORK/BOOK/img/pNNN.webp upright and
reads the text again (deu) so the page JSON matches the turned image. Run once after extract.py; pages already upright are left alone."""
import json, os, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
BOOK, WORK = sys.argv[1], sys.argv[2]
OUT = os.path.join(WORK, BOOK)


def fix(n):
    img = f"{OUT}/img/p{n:03d}.webp"; jf = f"{OUT}/pages/p{n:03d}.json"
    im = Image.open(img).convert("RGB")
    if im.width <= im.height: return 0
    with tempfile.TemporaryDirectory() as t:
        big = im.resize((im.width * 2, im.height * 2)); big.save(f"{t}/a.png")
        osd = subprocess.run(["tesseract", f"{t}/a.png", "-", "--psm", "0"], capture_output=True, text=True).stdout
        m = re.search(r"Rotate: (\d+)", osd); rot = int(m.group(1)) if m else 270
        up = im.rotate(-rot, expand=True)                    # tesseract: rotate the image clockwise by this many degrees
        up.save(img, "WEBP", quality=72, method=6)
        up.resize((up.width * 2, up.height * 2)).save(f"{t}/b.png")
        import extract_ocr
        blocks = extract_ocr.ocr_blocks(f"{t}/b.png", 72 / 300)
    W, H = up.width * 72 / 150, up.height * 72 / 150
    json.dump({"page": n, "w": W, "h": H, "src": "ocr", "rot": rot, "blocks": blocks}, open(jf, "w"), ensure_ascii=False)
    return 1


if __name__ == "__main__":
    pages = sorted(int(f[1:4]) for f in os.listdir(f"{OUT}/img") if f.endswith(".webp"))
    with ThreadPoolExecutor(os.cpu_count()) as ex: done = sum(ex.map(fix, pages))
    print(BOOK, "turned upright:", done, "of", len(pages))
