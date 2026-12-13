#!/usr/bin/env python3
"""Our own interviewer for the interview simulator: a generated (fictional) portrait that talks in the browser.

  /opt/cb/bin/python tools/avatar_build.py      (needs mediapipe, scipy, numpy, pillow; ffmpeg; the face model below)

For each interviewer (A = woman, B = man):
  - content/arcade/../avatar/<who>.png: the portrait, drawn once with LCM Dreamshaper v7 (MIT; tools/avatar_build.py
    --draw, venv /opt/sd). It shows a person who does not exist.
  - MediaPipe Face Landmarker (Apache-2.0, face_landmarker.task in $FACE_MODEL) finds the face points once, here.
  - We keep the points around the eyes, mouth and jaw plus a ring around the face, triangulate them (Delaunay) and
    store how far each point moves when the mouth opens (jaw drop) and when the eyes close.
  -> public/app/avatar/<who>.webp + <who>.json   (the browser warps only these triangles: public/app/interview.js)
Lip sync: for every line the interviewer speaks (content/learn/interview.json) the loudness of its recording
(public/voice/<key>.mp3) every 40 ms -> public/app/avatar/env.json {key: "0-9 digits"}. Lines without a recording
move the mouth with a generic rhythm in the browser.
Nothing here runs while a student uses the site."""
import json, os, subprocess, sys
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "content", "avatar")
OUT = os.path.join(ROOT, "public", "app", "avatar")
VOICE = os.path.join(ROOT, "public", "voice")
MODEL = os.environ.get("FACE_MODEL", "/opt/face_landmarker.task")
sys.path.insert(0, os.path.join(ROOT, "tools"))

# MediaPipe face mesh indices
LIP_UP_OUT = [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291]
LIP_LO_OUT = [291, 375, 321, 405, 314, 17, 84, 181, 91, 146, 61]
LIP_UP_IN = [78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308]
LIP_LO_IN = [308, 324, 318, 402, 317, 14, 87, 178, 88, 95, 78]
EYE = {"l": ([33, 246, 161, 160, 159, 158, 157, 173, 133], [33, 7, 163, 144, 145, 153, 154, 155, 133]),
       "r": ([263, 466, 388, 387, 386, 385, 384, 398, 362], [263, 249, 390, 373, 374, 380, 381, 382, 362])}
OVAL = [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109]
CHEEK = [50, 280, 205, 425, 187, 411, 207, 427, 216, 436, 192, 416, 214, 434, 135, 364, 138, 367, 169, 394, 170, 395, 140, 369, 171, 396, 32, 262, 194, 418, 201, 421, 200, 199, 175, 18, 83, 313, 182, 406, 106, 335, 43, 273, 57, 287, 186, 410, 92, 322, 165, 391, 167, 393, 164, 2, 98, 327, 1, 4, 5, 195, 197, 6, 168,
         70, 63, 105, 66, 107, 336, 296, 334, 293, 300, 46, 53, 52, 65, 55, 285, 295, 282, 283, 276, 247, 30, 29, 27, 28, 56, 190, 467, 260, 259, 257, 258, 286, 414, 130, 25, 110, 24, 23, 22, 26, 112, 243, 359, 255, 339, 254, 253, 252, 256, 341, 463,
         226, 31, 228, 229, 230, 231, 232, 233, 446, 261, 448, 449, 450, 451, 452, 453, 117, 118, 119, 120, 121, 128, 346, 347, 348, 349, 350, 357, 36, 266, 142, 371, 203, 423, 206, 426, 212, 432, 202, 422, 204, 424, 210, 430, 211, 431, 208, 428]


def draw():
    """The two portraits (fictional people), once. Seeds chosen by looking at the candidates."""
    import torch
    from diffusers import DiffusionPipeline
    torch.set_num_threads(os.cpu_count())
    P = json.load(open(os.path.join(SRC, "portraits.json"), encoding="utf-8"))
    pipe = DiffusionPipeline.from_pretrained("SimianLuo/LCM_Dreamshaper_v7", torch_dtype=torch.float32, safety_checker=None)
    for who, p in P.items():
        g = torch.Generator().manual_seed(p["seed"])
        pipe(prompt=p["prompt"], negative_prompt=p["neg"], num_inference_steps=8, guidance_scale=8.0, width=640, height=768, generator=g).images[0].save(os.path.join(SRC, who + ".png"))


def face(who):
    import mediapipe as mp
    from PIL import Image
    from scipy.spatial import Delaunay
    img = Image.open(os.path.join(SRC, who + ".png")).convert("RGB"); W, H = img.size
    opt = mp.tasks.vision.FaceLandmarkerOptions(base_options=mp.tasks.BaseOptions(model_asset_path=MODEL), num_faces=1)
    with mp.tasks.vision.FaceLandmarker.create_from_options(opt) as det:
        r = det.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=np.asarray(img)))
    if not r.face_landmarks: raise SystemExit(f"{who}: no face found")
    L = np.array([[p.x * W, p.y * H] for p in r.face_landmarks[0]])
    ids = sorted(set(LIP_UP_OUT + LIP_LO_OUT + LIP_UP_IN + LIP_LO_IN + OVAL + CHEEK + sum([a + b for a, b in EYE.values()], [])))
    P = [L[i].tolist() for i in ids]; idx = {i: k for k, i in enumerate(ids)}
    # a fixed ring around the face (beyond the jaw) so the warp fades into the unchanged picture
    c = L[OVAL].mean(0); ring = [(c + (L[i] - c) * 1.28).tolist() for i in OVAL[::2]]
    P += ring
    pts = np.array(P)
    tri = Delaunay(pts).simplices.tolist()
    # how far each point moves (in multiples of the jaw drop) when the mouth opens
    mouth = L[[13, 14]].mean(0); mw = np.linalg.norm(L[291] - L[61]); chin = L[152]
    fw = np.linalg.norm(L[454] - L[234])
    jaw = []
    for k, (x, y) in enumerate(pts):
        if k >= len(ids): jaw.append(0); continue
        i = ids[k]
        if i in (61, 291, 78, 308): jaw.append(0.22); continue   # the corners move a little
        u = min(1.0, abs(x - mouth[0]) / (mw * 0.5)); arc = 0.3 + 0.7 * (1 - u * u)   # round opening: most in the middle
        if i in LIP_UP_IN: jaw.append(round(-0.12 * arc, 3)); continue
        if i in LIP_UP_OUT: jaw.append(round(-0.08 * arc, 3)); continue
        if i in LIP_LO_IN: jaw.append(round(arc, 3)); continue
        if i in LIP_LO_OUT: jaw.append(round(0.96 * arc, 3)); continue
        if y <= mouth[1]: jaw.append(0); continue
        h = float(np.exp(-1.6 * ((x - mouth[0]) / (fw * 0.5)) ** 2))   # less towards the sides of the jaw
        v = 1.0 if y <= chin[1] + 2 else 0.6
        jaw.append(round(h * v, 3))
    eyes = {}
    for s, (up, lo) in EYE.items():
        for a, b in zip(up[1:-1], lo[1:-1]): eyes[idx[a]] = round(float(L[b][1] - L[a][1]) * 0.92, 2)
    D = {"w": W, "h": H, "p": [[round(x, 1), round(y, 1)] for x, y in P], "t": tri, "jaw": jaw, "eye": eyes,
         "drop": round(float(np.linalg.norm(chin - mouth)) * 0.3, 1), "mw": round(float(mw), 1),
         "inUp": [idx[i] for i in LIP_UP_IN], "inLo": [idx[i] for i in LIP_LO_IN]}
    os.makedirs(OUT, exist_ok=True)
    img.save(os.path.join(OUT, who + ".webp"), quality=86)
    json.dump(D, open(os.path.join(OUT, who + ".json"), "w"), separators=(",", ":"))
    print(f"{who}: {len(P)} points, {len(tri)} triangles, jaw drop {D['drop']} px")


def envelopes():
    import voice_build as vb
    I = os.path.join(ROOT, "content", "learn", "interview.json")
    if not os.path.exists(I): return print("envelopes: content/learn/interview.json missing - kept the old env.json")
    iv = json.load(open(I, encoding="utf-8")); lines = []
    for who, xs in iv["fillers"].items(): lines += [(who, x) for x in xs]
    lines += list(iv["nudge"].items())
    for t in iv["tracks"]:
        w = t["iv"]["voice"]; lines += [(w, t["open"]), (w, t["close"])] + [(w, q["de"]) for q in t["q"]]
    env = {}
    for who, txt in lines:
        for s in vb.split(txt):
            k = vb.key(vb.VO[who], s); f = os.path.join(VOICE, k + ".mp3")
            if k in env or not os.path.exists(f): continue
            a = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", f, "-f", "s16le", "-ac", "1", "-ar", "8000", "-"], capture_output=True, check=True).stdout, np.int16).astype(np.float32)
            n = 320   # 40 ms at 8 kHz
            r = np.sqrt([np.mean(a[i:i + n] ** 2) for i in range(0, len(a) - n + 1, n)]) if len(a) >= n else np.zeros(1)
            r = r / (np.percentile(r, 95) + 1e-6)
            env[k] = "".join(str(int(min(9, max(0, v * 9)))) for v in r)
    json.dump(env, open(os.path.join(OUT, "env.json"), "w"), separators=(",", ":"))
    print(f"envelopes: {len(env)} recordings")


if __name__ == "__main__":
    if "--draw" in sys.argv: draw()
    for who in ("A", "B"):
        if os.path.exists(os.path.join(SRC, who + ".png")): face(who)
    envelopes()
