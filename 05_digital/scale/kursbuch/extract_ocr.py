"""Shared OCR reader for extract.py and rotate.py: tesseract (deu) TSV -> text blocks in PDF points (k = 72 / dpi)."""
import subprocess


def ocr_blocks(png, k=72 / 300):
    tsv = subprocess.run(["tesseract", png, "-", "-l", "deu", "--psm", "3", "tsv"], capture_output=True, text=True).stdout
    pars = {}
    for row in tsv.splitlines()[1:]:
        c = row.split("\t")
        if len(c) < 12 or c[0] != "5" or not c[11].strip() or float(c[10]) < 30: continue
        key = (int(c[2]), int(c[3])); line = int(c[4]); x, y, w, h = map(int, c[6:10])
        p = pars.setdefault(key, {"x": 9e9, "y": 9e9, "x2": 0, "y2": 0, "ln": {}})
        p["x"], p["y"], p["x2"], p["y2"] = min(p["x"], x), min(p["y"], y), max(p["x2"], x + w), max(p["y2"], y + h)
        p["ln"].setdefault(line, []).append(c[11])
    return [{"x": round(p["x"] * k, 1), "y": round(p["y"] * k, 1), "x2": round(p["x2"] * k, 1), "y2": round(p["y2"] * k, 1),
             "lines": [" ".join(v) for _, v in sorted(p["ln"].items())]} for _, p in sorted(pars.items())]
