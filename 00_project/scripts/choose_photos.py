"""Photo selection.
  sheets:  python3 choose_photos.py sheets <first_ep> <last_ep> <out_dir>   → review sheets (8 items × 3 candidates)
  apply:   python3 choose_photos.py apply <choices.json> [...]             → copies the chosen candidate to 03_assets/photos
choices.json = {"ep01_v13": 0, "ep01_v10": null, ...}   (null = no suitable photo → card stays text-only)"""
import json, shutil, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
ROOT = Path(__file__).resolve().parents[2]
CAND = ROOT / "03_assets/photo_candidates"; OUT = ROOT / "03_assets/photos"
db = json.loads((CAND / "candidates.json").read_text())
def label(fid):
    ep = int(fid[2:5]); ch = json.load(open(ROOT / f"02_content/B1/ep{ep:03d}.json")); plan = json.load(open(ROOT / f"02_content/B1/photo_plan/ep{ep:03d}.json"))
    kind = fid.split("_", 1)[1]
    if kind.startswith("dlg"):
        i = int(kind[3:]); return "DIALOG: " + ch["real_life"][i]["title"] + " – " + ch["real_life"][i].get("context", ""), next(d["query"] for d in plan["dialogues"] if d["index"] == i)
    if kind == "culture": return "KULTUR: " + (ch.get("culture_note") or {}).get("title", ""), plan["culture"]
    v = next(x for x in ch["vocabulary"] if x["id"] == kind)
    return f"{(v.get('article') or '')} {v['de']} = {v['en']}".strip(), next(x["query"] for x in plan["vocab"] if x["id"] == kind)
if sys.argv[1] == "sheets":
    a, b, out = int(sys.argv[2]), int(sys.argv[3]), Path(sys.argv[4]); out.mkdir(parents=True, exist_ok=True)
    font = ImageFont.truetype(str(ROOT / "04_design/fonts/SourceSans3-SemiBold.ttf"), 17)
    import os
    seen = set()
    for cf in os.environ.get("REVIEWED", "").split(":"):
        if cf: seen |= set(json.load(open(cf)))           # skip items already decided in earlier review rounds
    items = [f for f in db if a <= int(f[2:5]) <= b and db[f] and f not in seen]
    for s in range(0, len(items), 8):
        sheet = Image.new("RGB", (1500, 8 * 190), "white"); d = ImageDraw.Draw(sheet)
        for r, fid in enumerate(items[s:s + 8]):
            y = r * 190; lab, q = label(fid)
            d.text((8, y + 10), fid, fill="#2F6B26", font=font)
            for i, line in enumerate([lab[i:i + 30] for i in range(0, min(len(lab), 120), 30)]): d.text((8, y + 34 + i * 22), line, fill="black", font=font)
            d.text((8, y + 130), q[:32], fill="#777", font=font)
            for c in db[fid]:
                im = Image.open(CAND / f"{fid}_{c['k']}.jpg").convert("RGB"); im.thumbnail((370, 175))
                x = 300 + c["k"] * 400; sheet.paste(im, (x, y + 6)); d.rectangle([x, y + 6, x + 34, y + 34], fill="#0E3909"); d.text((x + 10, y + 8), str(c["k"]), fill="white", font=font)
            d.line([0, y + 188, 1500, y + 188], fill="#ccc", width=2)
        sheet.save(out / f"review_{s // 8 + 1:03d}.png")
    print(len(items), "items,", (len(items) + 7) // 8, "sheets in", out)
else:
    OUT.mkdir(parents=True, exist_ok=True); meta = []
    for cf in sys.argv[2:]:
        for fid, k in json.load(open(cf)).items():
            if k is None: continue
            c = next((x for x in db.get(fid, []) if x["k"] == int(k)), None)
            if not c: print("no candidate", fid, k); continue
            shutil.copy(CAND / f"{fid}_{c['k']}.jpg", OUT / f"{fid}.jpg")
            meta.append(f"photos/{fid}.jpg\tPixabay\t{c['user']}\tPixabay Content License\t{c['page']}")
    mf = OUT / "photos_meta.tsv"; old = mf.read_text().splitlines() if mf.exists() else []
    keep = {l.split("\t")[0]: l for l in old}; keep.update({l.split("\t")[0]: l for l in meta})
    mf.write_text("\n".join(keep.values()) + "\n"); print(len(meta), "photos chosen;", len(list(OUT.glob('*.jpg'))), "in", OUT)
