#!/usr/bin/env python3
"""Import the owner's photos (Drive folders named after docs/photos/photo_list*.csv) into the site as WebP.
  list 1 (<name> in gen/ or scene/)  -> public/learn/img/<folder>/<name>.webp   768x512, <= 60 KB
  r-<id>                             -> public/learn/img/read/<id>.webp         768x512, <= 60 KB
  rd-practice-<place>, rd-<cat>      -> public/learn/img/rd/<...>.webp          768x512, <= 60 KB
  web-home-hero                      -> public/assets/photo/home.webp (1008x732, home hero) + city.webp (1200x800, backgrounds)
  web-shop / web-signin              -> public/assets/photo/shop.webp (1200x800) / signin.webp (720x1080)
Every picture is cropped to the target ratio around its centre and saved at the highest quality that fits the budget.
Run from 10_platform: python3 -I tools/scene_art/import_owner_photos.py <list-1 folder> <list-2 folder>"""
import csv, glob, io, os, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PUB = os.path.join(ROOT, "public")

def save(src, dst, w, h, kb):
    im = Image.open(src).convert("RGB")
    r = w / h; W, H = im.size
    if W / H > r: nw = round(H * r); im = im.crop(((W - nw) // 2, 0, (W - nw) // 2 + nw, H))
    else: nh = round(W / r); im = im.crop((0, (H - nh) // 2, W, (H - nh) // 2 + nh))
    im = im.resize((w, h), Image.LANCZOS)
    for q in range(76, 39, -4):
        b = io.BytesIO(); im.save(b, "WEBP", quality=q, method=6)
        if b.tell() <= kb * 1024: break
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    open(dst, "wb").write(b.getvalue())
    return b.tell() // 1024, q

def find(folder, name):
    f = [p for p in glob.glob(os.path.join(folder, name + ".*")) if not p.endswith(".csv")]
    if len(f) != 1: raise SystemExit(f"{name}: expected one picture in {folder}, found {len(f)}")
    return f[0]

def rows(folder):
    c = glob.glob(os.path.join(folder, "*.csv"))
    with open(c[0], encoding="utf-8-sig") as fh: return list(csv.DictReader(fh))

p1, p2 = sys.argv[1], sys.argv[2]
done = []
for r in rows(p1):
    n, d = r["اسم الملف"], r["الفولدر"]
    if d not in ("gen", "scene"): raise SystemExit(f"{n}: unknown folder {d}")
    done.append((n, *save(find(p1, n), os.path.join(PUB, "learn", "img", d, n + ".webp"), 768, 512, 60)))
for r in rows(p2):
    n = r["اسم الملف"]; s = find(p2, n)
    if n.startswith("r-"): out = [("learn/img/read/" + n[2:], 768, 512, 60)]
    elif n.startswith("rd-"): out = [("learn/img/rd/" + n[3:], 768, 512, 60)]
    elif n == "web-home-hero": out = [("assets/photo/home", 1008, 732, 110), ("assets/photo/city", 1200, 800, 110)]
    elif n == "web-shop": out = [("assets/photo/shop", 1200, 800, 110)]
    elif n == "web-signin": out = [("assets/photo/signin", 720, 1080, 110)]
    else: raise SystemExit(f"{n}: no target")
    for o, w, h, kb in out: done.append((o, *save(s, os.path.join(PUB, o + ".webp"), w, h, kb)))
tot = sum(k for _, k, _ in done)
print(f"{len(done)} pictures, {tot // 1024} MB, largest {max(k for _, k, _ in done)} KB, lowest quality {min(q for *_, q in done)}")
