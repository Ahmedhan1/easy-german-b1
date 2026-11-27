"""Contact sheets for reviewing stock photos: each tile shows the photo + file id + German word + query.
Usage: python3 photo_sheets.py <first_ep> <last_ep> <out_dir>   → sheet_XX.png (30 tiles each)"""
import json, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
ROOT = Path(__file__).resolve().parents[2]
a, b, out = int(sys.argv[1]), int(sys.argv[2]), Path(sys.argv[3]); out.mkdir(parents=True, exist_ok=True)
font = ImageFont.truetype(str(ROOT / "04_design/fonts/SourceSans3-SemiBold.ttf"), 15)
tiles = []
for ep in range(a, b + 1):
    pf = ROOT / f"02_content/B1/photo_plan/ep{ep:03d}.json"
    if not pf.exists(): continue
    plan = json.load(open(pf)); ch = json.load(open(ROOT / f"02_content/B1/ep{ep:03d}.json"))
    voc = {v["id"]: v for v in ch["vocabulary"]}
    items = [(f"ep{ep:03d}_{v['id']}", voc.get(v["id"], {}).get("de", "?"), v["query"]) for v in plan.get("vocab", [])]
    items += [(f"ep{ep:03d}_dlg{d['index']}", "DIALOG: " + ch["real_life"][d["index"]]["title"], d["query"]) for d in plan.get("dialogues", []) if d["index"] < len(ch.get("real_life", []))]
    if plan.get("culture"): items.append((f"ep{ep:03d}_culture", "KULTUR: " + (ch.get("culture_note") or {}).get("title", ""), plan["culture"]))
    for fid, de, q in items:
        p = ROOT / "03_assets/photos" / f"{fid}.jpg"
        tiles.append((fid, de, q, p if p.exists() else None))
W, H = 300, 255
for s in range(0, len(tiles), 30):
    sheet = Image.new("RGB", (W * 6, H * 5), "white"); d = ImageDraw.Draw(sheet)
    for i, (fid, de, q, p) in enumerate(tiles[s:s + 30]):
        x, y = (i % 6) * W, (i // 6) * H
        if p:
            im = Image.open(p).convert("RGB"); im.thumbnail((W - 10, 170)); sheet.paste(im, (x + 5, y + 5))
        else: d.rectangle([x + 5, y + 5, x + W - 5, y + 170], outline="red", width=3); d.text((x + 20, y + 80), "MISSING", fill="red", font=font)
        d.text((x + 5, y + 178), fid, fill="#2F6B26", font=font); d.text((x + 5, y + 196), de[:34], fill="black", font=font)
        d.text((x + 5, y + 214), q[:38], fill="#666", font=font)
    sheet.save(out / f"sheet_{s // 30 + 1:02d}.png")
print(len(tiles), "tiles,", (len(tiles) + 29) // 30, "sheets in", out)
