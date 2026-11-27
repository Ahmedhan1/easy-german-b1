"""Build the one-click MEDIA KIT that runs on the publisher's own computer (YouTube blocks cloud servers):
  frames.tsv  – video_id, second, output file  (≈3 frames per transcript page: one every ~11 transcript lines)
  photos.tsv  – output file, search query       (small real stock photos for vocabulary / dialogues / culture notes)
plus the Windows and macOS launchers. Output: 06_exports/MEDIA_KIT/ and MEDIA_KIT.zip"""
import json, shutil, zipfile
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
C = ROOT / "02_content" / "B1"; KIT = ROOT / "06_exports" / "PHOTO_KIT"
STEP = 11
if KIT.exists(): shutil.rmtree(KIT)
KIT.mkdir(parents=True)
frames, photos, nf = [], [], 0
for f in sorted(C.glob("ep*.json")):
    d = json.load(open(f)); ep = d["episode"]; vid = d["video_id"]
    segs = [s for s in d["transcript"] if s.get("kind") != "keyword"]
    last_i, last_t = -STEP, -99
    for i, s in enumerate(segs):
        if i == 0: continue
        if i - last_i >= STEP and s["t"] - last_t >= 12 and s["t"] + 2 < d["duration_s"]:
            frames.append((vid, round(s["t"] + 1.6, 1), f"frames/ep{ep:03d}_{s['id']}.jpg")); last_i, last_t = i, s["t"]
    pp = C / "photo_plan" / f"ep{ep:03d}.json"
    if pp.exists():
        p = json.load(open(pp))
        for v in p.get("vocab", []): photos.append((f"photos/ep{ep:03d}_{v['id']}.jpg", v["query"]))
        for dl in p.get("dialogues", []): photos.append((f"photos/ep{ep:03d}_dlg{dl['index']}.jpg", dl["query"]))
        if p.get("culture"): photos.append((f"photos/ep{ep:03d}_culture.jpg", p["culture"]))
(KIT / "photos.tsv").write_text("\n".join(f"{a}\t{b}" for a, b in photos) + "\n")
for name in ("kit.ps1", "START_WINDOWS.bat", "START_MAC.command", "kit.sh", "LIES_MICH_README.txt", "config.txt"):
    shutil.copy(ROOT / "05_digital" / "media_kit" / name, KIT / name)
z = ROOT / "06_exports" / "EasyGerman_PHOTO_KIT.zip"
with zipfile.ZipFile(z, "w", zipfile.ZIP_DEFLATED) as zz:
    for p in KIT.rglob("*"):
        info = zipfile.ZipInfo(str(Path("EasyGerman_PHOTO_KIT") / p.relative_to(KIT)))
        info.external_attr = (0o755 if p.suffix in (".command", ".sh") else 0o644) << 16
        info.compress_type = zipfile.ZIP_DEFLATED
        zz.writestr(info, p.read_bytes())
print(len(photos), "photos →", z)
