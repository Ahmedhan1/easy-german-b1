#!/usr/bin/env python3
"""New pictures of the owner into the platform. Run from 10_platform: python3 -I tools/art_import.py DIR [DIR …]
DIR holds *.webp / *.png / *.jpg named as in the picture list:
  <lesson id>        grammar, listening, speaking, writing -> public/learn/img/gen/<id>.webp (768x512); the lesson stops borrowing (practiceArt)
  <C1 text id>       c1-pflege, c1-ankommen, c1-verkehr    -> public/learn/img/read/<id>.webp, content/learn/reading_c1.txt
  <kids unit>-m      picture of the second story           -> public/learn/img/kids/<unit>-m.webp (800x600), content/learn/kids_more.txt needs nothing
  w-<word>           picture dictionary                    -> 05_digital/scale/words/<word>.webp (480x360), served by the books host for books and platform
At the end the lists of pictures are written into public/app/learn.js (WP), public/app/kids.js (MP) and 05_digital/scale/reader/reader.js (WP).
Afterwards: reading build + tools/c1_ebook.py when a C1 text got its picture, stamp_assets.py, tools_stamp_reader.py."""
import glob, os, re, sys
from PIL import Image
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); IMG = os.path.join(ROOT, "public", "learn", "img"); SC = os.path.join(ROOT, "..", "05_digital", "scale")
rd = lambda p: open(p, encoding="utf-8").read()
def wr(p, s): open(p, "w", encoding="utf-8").write(s)
def fit(src, dst, w, h):
    im = Image.open(src).convert("RGB"); r = max(w / im.width, h / im.height); im = im.resize((round(im.width * r), round(im.height * r)), Image.LANCZOS)
    x, y = (im.width - w) // 2, (im.height - h) // 2; os.makedirs(os.path.dirname(dst), exist_ok=True); im = im.crop((x, y, x + w, y + h))
    for q in (80, 74, 68, 60, 52, 46, 40):   # 80 KB is the budget of a photo (tests/learn_images.mjs)
        im.save(dst, "WEBP", quality=q, method=6)
        if os.path.getsize(dst) <= 80000: break
def one(p, rx, new):
    s = rd(p); t, n = re.subn(rx, lambda m: new, s, count=1); assert n == 1, (p, rx); wr(p, t)

learn = os.path.join(ROOT, "public", "app", "learn.js"); js = rd(learn); n = {}
for d in sys.argv[1:]:
    for f in sorted(glob.glob(os.path.join(d, "*"))):
        i, e = os.path.splitext(os.path.basename(f))
        if e.lower() not in (".webp", ".png", ".jpg", ".jpeg"): continue
        if i.startswith("w-"): k = "words"; fit(f, os.path.join(SC, "words", i[2:] + ".webp"), 480, 360)
        elif re.fullmatch(r"k\d-[a-z]+-m", i): k = "kids"; fit(f, os.path.join(IMG, "kids", i + ".webp"), 800, 600)
        elif i in ("c1-pflege", "c1-ankommen", "c1-verkehr"):
            k = "read"; fit(f, os.path.join(IMG, "read", i + ".webp"), 768, 512); p = os.path.join(ROOT, "content", "learn", "reading_c1.txt")
            wr(p, re.sub(r"(@text " + i + r"\n(?:(?!@text).*\n)*?img )\S+", r"\1read/" + i + ".webp", rd(p), count=1))
        else: k = "lessons"; fit(f, os.path.join(IMG, "gen", i + ".webp"), 768, 512); js = re.sub(r'[ \t]*"' + re.escape(i) + r'": "[\w-]+",?', "", js, count=1)
        n[k] = n.get(k, 0) + 1
wr(learn, js)
words = " ".join(sorted(os.path.basename(f)[:-5] for f in glob.glob(os.path.join(SC, "words", "*.webp"))))
for p in (learn, os.path.join(SC, "reader", "reader.js")): one(p, r'WP = "[a-z -]*"', f'WP = "{words}"')
one(os.path.join(ROOT, "public", "app", "kids.js"), r'MP = "[a-z0-9 -]*"', 'MP = "' + " ".join(sorted(os.path.basename(f)[:-7] for f in glob.glob(os.path.join(IMG, "kids", "*-m.webp")))) + '"')
print(n, "words:", len(words.split()))
