#!/usr/bin/env python3
"""Kursbuch step 1: every page of a licensed course book -> page image (webp) + text blocks with positions.
  python3 extract.py BOOK PDF WORK [--ocr]      e.g. extract.py A1 /tmp/bg/A1.pdf /tmp/kb
Text PDFs are read with pdftotext -bbox-layout; scanned PDFs (no text layer) with tesseract (deu), 300 dpi.
Writes WORK/BOOK/img/pNNN.webp (150 dpi) and WORK/BOOK/pages/pNNN.json:
  {"page": n, "w": pt, "h": pt, "src": "pdf"|"ocr", "blocks": [{"x","y","x2","y2","lines":[str]}]}   (PDF points)
Book content stays in WORK (outside git) and in KV behind the licence."""
import html, json, os, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

BOOK, PDF, WORK = sys.argv[1], sys.argv[2], sys.argv[3]
FORCE = "--ocr" in sys.argv[4:]   # the PDF has an old text layer without umlauts: read the page image instead
OUT = os.path.join(WORK, BOOK); os.makedirs(OUT + "/img", exist_ok=True); os.makedirs(OUT + "/pages", exist_ok=True)
info = subprocess.run(["pdfinfo", PDF], capture_output=True, text=True).stdout
N = int(re.search(r"Pages:\s+(\d+)", info).group(1))
W, H = map(float, re.search(r"Page size:\s+([\d.]+) x ([\d.]+)", info).groups())


def pdf_blocks(n):
    x = subprocess.run(["pdftotext", "-f", str(n), "-l", str(n), "-bbox-layout", PDF, "-"], capture_output=True, text=True).stdout
    out = []
    for b in re.finditer(r'<block xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</block>', x, re.S):
        lines = [html.unescape(" ".join(re.findall(r">([^<]+)</word>", l))) for l in re.findall(r"<line[^>]*>(.*?)</line>", b.group(5), re.S)]
        lines = [l.strip() for l in lines if l.strip()]
        if lines: out.append({"x": round(float(b.group(1)), 1), "y": round(float(b.group(2)), 1), "x2": round(float(b.group(3)), 1), "y2": round(float(b.group(4)), 1), "lines": lines})
    return out


from extract_ocr import ocr_blocks


def page(n):
    jf = f"{OUT}/pages/p{n:03d}.json"
    if os.path.exists(jf) and os.path.exists(f"{OUT}/img/p{n:03d}.webp"): return
    with tempfile.TemporaryDirectory() as t:
        blocks = pdf_blocks(n); src = "pdf"
        if FORCE or sum(len(" ".join(b["lines"])) for b in blocks) < 40:   # no (usable) text layer: OCR at 300 dpi
            subprocess.run(["pdftoppm", "-r", "300", "-f", str(n), "-l", str(n), "-png", PDF, f"{t}/o"], check=True)
            png = [f for f in os.listdir(t) if f.startswith("o")][0]
            b2 = ocr_blocks(f"{t}/{png}")
            if b2: blocks, src = b2, "ocr"
        subprocess.run(["pdftoppm", "-r", "150", "-f", str(n), "-l", str(n), "-png", PDF, f"{t}/i"], check=True)
        png = [f for f in os.listdir(t) if f.startswith("i")][0]
        Image.open(f"{t}/{png}").convert("RGB").save(f"{OUT}/img/p{n:03d}.webp", "WEBP", quality=72, method=6)
    json.dump({"page": n, "w": W, "h": H, "src": src, "blocks": blocks}, open(jf, "w"), ensure_ascii=False)


with ThreadPoolExecutor(os.cpu_count()) as ex:
    for i, _ in enumerate(ex.map(page, range(1, N + 1)), 1):
        if i % 25 == 0: print(BOOK, i, "/", N, flush=True)
print(BOOK, "pages", N, "done")
