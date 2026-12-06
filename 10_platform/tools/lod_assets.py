# LIE OR DIE: source stills (owner's renders, /opt/arcade_src/drive/g2/Sxx-yy-SCnn-X_*.webp) -> game files
#   arcade_media/lieordie/<sxx-yy>/<scnn><x>.webp   1600x900 WebP q72
#   arcade_media/lieordie/<sxx-yy>/<scnn><x>_d.webp 800x450 depth map (near = white), Depth-Anything-V2-Small (Apache-2.0), CPU
# Run with the venv that has torch + transformers:  python -I tools/lod_assets.py SRC_DIR OUT_DIR [stage-prefix]
import os, re, sys, time, torch
from PIL import Image, ImageFilter
from transformers import pipeline
SRC, OUT = sys.argv[1], sys.argv[2]; ONLY = sys.argv[3] if len(sys.argv) > 3 else ""
torch.set_num_threads(4)
pipe = pipeline("depth-estimation", model="depth-anything/Depth-Anything-V2-Small-hf", device="cpu")
rx = re.compile(r"^S(\d\d)-(\d\d)-SC(\d\d)-([A-D])_[A-Z_]+\.webp$")
files = sorted(f for f in os.listdir(SRC) if rx.match(f) and f.startswith(ONLY))
t0 = time.time()
for i, f in enumerate(files):
    s, e, sc, x = rx.match(f).groups(); d = os.path.join(OUT, f"s{s}-{e}"); os.makedirs(d, exist_ok=True)
    img, dep = os.path.join(d, f"sc{sc}{x.lower()}.webp"), os.path.join(d, f"sc{sc}{x.lower()}_d.webp")
    if os.path.exists(img) and os.path.exists(dep): continue
    im = Image.open(os.path.join(SRC, f)).convert("RGB")
    w, h = im.size; tw = round(h * 16 / 9)                       # centre-crop to 16:9 if needed
    if tw < w: im = im.crop(((w - tw) // 2, 0, (w - tw) // 2 + tw, h))
    elif tw > w: th = round(w * 9 / 16); im = im.crop((0, (h - th) // 2, w, (h - th) // 2 + th))
    im.resize((1600, 900), Image.LANCZOS).save(img, "WEBP", quality=72, method=6)
    small = im.resize((1024, 576), Image.LANCZOS)
    dm = pipe(small)["depth"].convert("L").resize((800, 450), Image.BICUBIC).filter(ImageFilter.GaussianBlur(1.2))
    dm.save(dep, "WEBP", quality=82, method=6)
    if i % 20 == 0: print(f"{i+1}/{len(files)} {f} {time.time()-t0:.0f}s", flush=True)
print("DONE", len(files), f"{time.time()-t0:.0f}s")
