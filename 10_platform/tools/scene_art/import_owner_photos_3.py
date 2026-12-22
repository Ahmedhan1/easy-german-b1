#!/usr/bin/env python3
"""Import the owner's pictures of list 3 (docs/photos/IMAGES_NEEDED_3.xlsx). They are found by file name in any sub-folder.
  c1-<text>            -> public/learn/img/read/      768x512
  <level>-w<n>, s-<level>-*  -> public/learn/img/gen/ 768x512 (list 5)
  l-c1-*, s-c1-*, b-*, bf-*  -> public/learn/img/gen/ 768x512
  b-c1-*               -> content/pics/c1-book/       1200 px wide, only printed in the C1 books (tools/c1_book.py)
  k1-*/k2-*            -> public/learn/img/kids/      cover 900x675, sentence 800x640, story panel (-c1..3) 800x600, word 400x400
Names imported here leave docs/photos/temporary_pictures.json. Run from 10_platform: python3 -I tools/scene_art/import_owner_photos_3.py <folder>"""
import io, json, os, re, sys
from pathlib import Path
from PIL import Image
P = Path(__file__).resolve().parents[2]; I = P / "public" / "learn" / "img"
CUT = {"s-c1-bewerbung": (.2, .06, 1, .86)}   # left part shows the emblem of the United Nations, which may not be used
n, kb, seen = 0, 0, set()
for f in sorted(Path(sys.argv[1]).rglob("*.webp")) + sorted(Path(sys.argv[1]).rglob("*.png")) + sorted(Path(sys.argv[1]).rglob("*.jp*g")):
    s = re.sub(r"^f-", "bf-", f.stem)
    if s.startswith("b-c1-"): d, w, h, lim = P / "content" / "pics" / "c1-book", 1200, 1600 if "cover" in s else 800, 260
    elif re.fullmatch(r"[abc]\d-w\d+|s-[ab]\d-[a-z-]+", s): d, w, h, lim = I / "gen", 768, 512, 60   # writing tasks, speaking A1-B2 (list 5)
    elif s.startswith("c1-"): d, w, h, lim = I / "read", 768, 512, 70
    elif re.match(r"[ls]-c1-|b-|bf-", s): d, w, h, lim = I / "gen", 768, 512, 70
    elif re.match(r"k[12]-", s): d = I / "kids"; w, h, lim = (900, 675, 110) if re.fullmatch(r"k\d-[a-z]+", s) else (800, 600, 90) if re.search(r"-c\d$", s) else (800, 640, 90) if re.search(r"-s\d$", s) else (400, 400, 40)
    else: print("no place for", f.name); continue
    im = Image.open(f).convert("RGB")
    if s in CUT: a = CUT[s]; W, H = im.size; im = im.crop((int(a[0] * W), int(a[1] * H), int(a[2] * W), int(a[3] * H)))
    W, H = im.size; r = w / h
    if W / H > r: x = round((W - H * r) / 2); im = im.crop((x, 0, W - x, H))
    else: y = round((H - W / r) / 2); im = im.crop((0, y, W, H - y))
    im = im.resize((w, h), Image.LANCZOS)
    for q in range(84, 39, -4):
        b = io.BytesIO(); im.save(b, "WEBP", quality=q, method=6)
        if b.tell() <= lim * 1024: break
    d.mkdir(parents=True, exist_ok=True); (d / (s + ".webp")).write_bytes(b.getvalue()); n += 1; kb += b.tell() // 1024; seen.add(s)
T = P.parent / "docs" / "photos" / "temporary_pictures.json"; t = json.loads(T.read_text()); T.write_text(json.dumps([x for x in t if x not in seen], indent=1))
print(n, "pictures,", kb // 1024, "MB; still temporary:", len([x for x in t if x not in seen]))
