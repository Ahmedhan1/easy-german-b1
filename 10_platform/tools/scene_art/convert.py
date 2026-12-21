#!/usr/bin/env python3
"""PNG renders of tools/scene_art (render.mjs) -> WebP for the app.
  python3 tools/scene_art/convert.py <render dir>
Scenes keep the topic's file name in public/learn/img/gen/<id>.webp (the app already loads that path); picture-description
scenes («bild-<name>») go to public/learn/img/scene/<name>.webp. WebP q85: flat art, about 11 KB per picture."""
import glob, os, sys
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src, before, after = sys.argv[1], 0, 0
os.makedirs(os.path.join(ROOT, "public/learn/img/scene"), exist_ok=True)
for f in sorted(glob.glob(os.path.join(src, "*.png"))):
    i = os.path.basename(f)[:-4]
    out = os.path.join(ROOT, "public/learn/img", "scene/" + i[5:] if i.startswith("bild-") else "gen/" + i) + ".webp"
    before += os.path.getsize(out) if os.path.exists(out) else 0
    Image.open(f).convert("RGB").save(out, "WEBP", quality=85, method=6)
    after += os.path.getsize(out)
print(f"{len(glob.glob(os.path.join(src, '*.png')))} pictures, replaced files {before/1024:.0f} KB -> all files {after/1024:.0f} KB")
