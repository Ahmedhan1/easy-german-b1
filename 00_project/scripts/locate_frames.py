"""Locate each authentic video frame (03_assets/video_frames/<id>_<n>.jpg) in its transcript.
Reads the burned-in German subtitle with OCR (RapidOCR, open source) and fuzzy-matches it to the chapter transcript,
giving the exact timestamp + segment. Also writes a subtitle-free crop (<id>_<n>_clean.jpg) for banners.
Output: 03_assets/video_frames/frames.json"""
import json, re, difflib
from pathlib import Path
from PIL import Image
from rapidocr_onnxruntime import RapidOCR
ROOT = Path(__file__).resolve().parents[2]
FR = ROOT / "03_assets" / "video_frames"
ocr = RapidOCR()
def norm(s): return re.sub(r"[^a-zäöüß0-9 ]", "", s.lower().replace("ö", "o").replace("ä", "a").replace("ü", "u")).strip()
out = {}
for f in sorted((ROOT / "02_content" / "B1").glob("ep*.json")):
    d = json.load(open(f)); vid = d["video_id"]; segs = d["transcript"]; res = []
    for n in (1, 2, 3):
        p = FR / f"{vid}_{n}.jpg"
        if not p.exists(): continue
        im = Image.open(p); w, h = im.size
        sub = im.crop((0, int(h * .70), w, h)); tmp = FR / "_ocr.png"; sub.save(tmp)
        r, _ = ocr(str(tmp)); lines = [x[1] for x in (r or []) if float(x[2]) > .6]
        de = lines[0] if lines else ""
        en = lines[1] if len(lines) > 1 else ""
        best, score = None, 0.0
        if len(norm(de)) >= 6:
            for i, s in enumerate(segs):
                st = norm(s["text"])
                if norm(de) in st: sc = 1.0
                else: sc = difflib.SequenceMatcher(None, norm(de), st).find_longest_match(0, len(norm(de)), 0, len(st)).size / max(1, len(norm(de)))
                if sc > score: best, score = i, sc
        if best is not None and score >= .6:
            t, sid, approx = segs[best]["t"], segs[best]["id"], False
        else:   # no readable subtitle: YouTube's auto-frames sit roughly at 1/4, 1/2, 3/4
            t = int(d["duration_s"] * n / 4); approx = True
            sid = min(segs, key=lambda s: abs(s["t"] - t))["id"]
        im.crop((0, 0, w, int(h * .74))).save(FR / f"{vid}_{n}_clean.jpg", quality=88)
        res.append({"n": n, "t": t, "seg": sid, "approx": approx, "ocr_de": de, "ocr_en": en, "match": round(score, 2)})
    out[vid] = res
    print(f.name, [(r["t"], r["approx"]) for r in res])
(FR / "_ocr.png").unlink(missing_ok=True)
json.dump(out, open(FR / "frames.json", "w"), ensure_ascii=False, indent=1)
