"""Import the photo kit result (EasyGerman_photos.zip) into 03_assets/photos and the credits register.
Usage: python3 import_photos.py <EasyGerman_photos.zip>"""
import shutil, sys, zipfile
from pathlib import Path
from PIL import Image
ROOT = Path(__file__).resolve().parents[2]; DST = ROOT / "03_assets" / "photos"; DST.mkdir(parents=True, exist_ok=True)
n = 0
with zipfile.ZipFile(sys.argv[1]) as z:
    for i in z.infolist():
        name = i.filename.replace("\\", "/")
        if name.startswith("photos/") and name.lower().endswith((".jpg", ".jpeg", ".png")):
            out = DST / Path(name).with_suffix(".jpg").name
            with z.open(i) as fh:
                try:
                    im = Image.open(fh).convert("RGB"); im.thumbnail((900, 900)); im.save(out, quality=86); n += 1
                except Exception as e: print("skip", name, e)
        elif name.endswith("photos_meta.tsv"):
            (DST / "photos_meta.tsv").write_bytes(z.read(i))
print(n, "photos imported to", DST)
