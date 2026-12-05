#!/usr/bin/env python3
"""Pictures for reading texts that have no fitting licensed photo: drawn once, offline, with an open model
(LCM Dreamshaper v7, MIT licence) and saved as WebP in public/learn/img/gen/<id>.webp. Nothing is generated while students use the app.

  /opt/sd/bin/python tools/learn_photo.py [id ...]      (venv: torch CPU + diffusers)
Prompts are in content/learn/photos.tsv (id <TAB> scene description); PHOTOS=photos_more.tsv for listening, writing,
speaking, grammar and job topics. Existing files are kept unless named on the command line."""
import os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.environ.get("OUT") or os.path.join(ROOT, "public", "learn", "img", "gen")   # OUT/W/H env: other uses (e.g. marketing photos)
STYLE = ", editorial photograph, natural light, realistic, sharp focus, Germany, no text, no letters"


def main():
    rows = [l.rstrip("\n").split("\t") for l in open(os.path.join(ROOT, "content", "learn", os.environ.get("PHOTOS", "photos.tsv")), encoding="utf-8") if l.strip() and not l.startswith("#")]
    only = set(sys.argv[1:]); os.makedirs(OUT, exist_ok=True)
    todo = [(i, p) for i, p in rows if (i in only) or (not only and not os.path.exists(os.path.join(OUT, i + ".webp")))]
    if not todo: return print("nothing to draw")
    import torch
    from diffusers import DiffusionPipeline
    torch.set_num_threads(os.cpu_count())
    pipe = DiffusionPipeline.from_pretrained("SimianLuo/LCM_Dreamshaper_v7", torch_dtype=torch.float32, safety_checker=None)
    for n, (i, p) in enumerate(todo, 1):
        g = torch.Generator().manual_seed(int(os.environ.get("SEED", "7")))
        img = pipe(prompt=p + STYLE, num_inference_steps=6, guidance_scale=8.0, width=int(os.environ.get("W", "768")), height=int(os.environ.get("H", "512")), generator=g).images[0]
        img.save(os.path.join(OUT, i + ".webp"), "WEBP", quality=78)
        print(f"{n}/{len(todo)} {i}", flush=True)


if __name__ == "__main__":
    main()
