#!/usr/bin/env python3
"""Draws the pictures of the kids' course once, offline (nothing is generated while children use the app).

  python tools/kids_draw.py MODEL.safetensors [id ...]     (venv: torch CPU + diffusers)

Scenes: content/learn/kids_pics.txt. Model: DreamShaper XL Lightning, SFW edition (CreativeML OpenRAIL++-M, commercial use allowed).
Result: public/learn/img/kids/<id>.webp; existing files are kept unless named. SEED=… draws another version.
Every picture is looked at before it is published."""
import os, re, sys, time
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = os.path.join(ROOT, "public", "learn", "img", "kids")
WHO = {"L": "a little girl with short brown bob hair in yellow sweater and blue trousers", "O": "a little boy with black curly hair in green sweater and trousers",
       "M": "a mother with long blue dress and hijab", "F": "a father in a blue shirt", "T": "a teacher woman in a long blue cardigan and trousers"}
STYLE = "cute 3D animated film style children's picture book, bright happy colours, "
NEG = "text, letters, watermark, logo, extra fingers, deformed hands, extra limbs, fused bodies, extra children, scary, short skirt, shorts, bare shoulders, alcohol, cross"

def main():
    only = set(sys.argv[2:]); todo = []
    for l in open(os.path.join(ROOT, "content", "learn", "kids_pics.txt"), encoding="utf-8"):
        if l.strip() and l[0] != "#":
            i, p = [x.strip() for x in l.split(" | ", 1)]
            if (i in only) or (not only and not os.path.exists(os.path.join(OUT, i + ".webp"))): todo.append((i, p))
    todo.sort(key=lambda x: 0 if re.fullmatch(r"k\d-[a-z]+", x[0]) else 2 if re.search(r"-s\d$", x[0]) else 1)
    import torch
    from diffusers import DPMSolverSinglestepScheduler, StableDiffusionXLPipeline
    torch.set_num_threads(os.cpu_count())
    p = StableDiffusionXLPipeline.from_single_file(sys.argv[1], torch_dtype=torch.bfloat16, config="Lykon/dreamshaper-xl-lightning")
    p.scheduler = DPMSolverSinglestepScheduler.from_config(p.scheduler.config, use_karras_sigmas=True, lower_order_final=True); p.vae.to(torch.float32); p.set_progress_bar_config(disable=True)
    for n, (i, s) in enumerate(todo, 1):
        cover = re.fullmatch(r"k\d-[a-z]+", i); word = not cover and not re.search(r"-s\d$", i); w, h = (1024, 768) if cover else (640, 640) if word else (768, 592); t = time.time()
        q = "single object centred, plain light blue background, " + s[4:] if s.startswith("OBJ") else re.sub(r"\{(\w)\}", lambda m: WHO[m[1]], s.replace(", nobody", "").replace("{L} and {O}", "two separate children side by side, {L}, and {O},"))
        with torch.inference_mode():
            lat = p(prompt=STYLE + q, negative_prompt=NEG + (", people, person, child" if "nobody" in s or s.startswith("OBJ") else ""), num_inference_steps=5, guidance_scale=2.0, width=w, height=h, generator=torch.Generator().manual_seed(int(os.environ.get("SEED", "7"))), output_type="latent").images
            im = p.image_processor.postprocess(p.vae.decode(lat.float() / p.vae.config.scaling_factor, return_dict=False)[0])[0]
        im = im.resize((900, 675) if cover else (400, 400) if word else (640, 492)); im.save(os.path.join(OUT, i + ".webp"), "WEBP", quality=80); print(f"{n}/{len(todo)} {i} {time.time() - t:.0f}s", flush=True)

if __name__ == "__main__": main()
