#!/usr/bin/env python3
"""External data pipeline for Easy German B1 (runs on a machine with normal, fast internet).
Public access only: no cookies, no proxies, no bot-check bypass. Sequential YouTube requests with pauses;
everything is resumable (finished files are skipped).

Steps (run in order, or all at once with `all`):
  playlist   refresh 01_sources/playlist_metadata/playlist.json from the playlist (only adds missing metadata)
  captions   German captions as json3 (manual preferred, ASR fallback) -> captions_json3/ + captions_raw/<id>.panel.json (+words)
  sponsor    SponsorBlock segments -> 01_sources/sponsorblock/<id>.json
  audio      bestaudio (m4a) for videos without manual captions -> media/audio/
  whisper    faster-whisper large-v3 (de, word timestamps, VAD) -> 01_sources/whisper/<id>.json; videos w/o captions get a panel.json from it
  video      720p mp4 -> media/video/  (local only, never zipped)
  frames     candidate stills (scene change + every 20 s, ads/intro/outro excluded) -> scoring -> best 8–12 per video
             -> 03_assets/video_frames/<id>_<n>.jpg (+ _clean.jpg), authentic_stills/<id>.jpg, ad_check.tsv, contact sheets
  zip        pack deliverables into out/ (+ MANIFEST.json, secret scan)
Usage:  python3 tools/external/ext_pipeline.py <step|all> [--from N] [--to N] [--workers K]
Requirements: yt-dlp, ffmpeg, faster-whisper, rapidocr_onnxruntime, opencv-python-headless, pillow, numpy"""
import argparse, concurrent.futures as cf, hashlib, json, os, re, subprocess, sys, time, urllib.error, urllib.parse, urllib.request, zipfile
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
PL_FILE = ROOT / "01_sources/playlist_metadata/playlist.json"
PLAYLIST_URL = "https://www.youtube.com/playlist?list=PLk1fjOl39-53yooogv6RaJAK29mx7nz1d"
J3 = ROOT / "01_sources/captions_json3"; RAW = ROOT / "01_sources/captions_raw"; SB = ROOT / "01_sources/sponsorblock"
WH = ROOT / "01_sources/whisper"; AUD = ROOT / "media/audio"; VID = ROOT / "media/video"
FR = ROOT / "03_assets/video_frames"; ST = ROOT / "03_assets/authentic_stills"; SHEETS = ROOT / "07_qa/frame_sheets"; OUT = ROOT / "out"
for d in (J3, RAW, SB, WH, AUD, VID, FR, ST, SHEETS, OUT): d.mkdir(parents=True, exist_ok=True)
AD_WORDS = ["werbung", "anzeige", "rabatt", "gutschein", "code", "italki", "nordvpn", "lingopie", "seedlang", "incogni", "babbel", "membership", "mitglied", "patreon", "sponsor", "link in der beschreibung", "go.italki"]

def videos(a):
    vs = json.load(open(PL_FILE))["videos"]
    return [v for v in vs if a.frm <= v["order"] <= a.to]

def run(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, **kw)

def ytdlp(args, url, tries=4):
    """yt-dlp with polite pauses; backs off on 429 / bot check instead of trying to bypass it."""
    for k in range(tries):
        r = run(["yt-dlp", "--sleep-requests", "2", "--retries", "3", *args, url])
        if r.returncode == 0: return r
        err = (r.stderr or "")[-400:]
        if "429" in err or "Sign in to confirm" in err:
            wait = 120 * (k + 1); print(f"   rate limit / bot check – waiting {wait} s", flush=True); time.sleep(wait); continue
        print("   yt-dlp error:", err.strip().splitlines()[-1] if err.strip() else r.returncode, flush=True); return r
    return r

# ---------------------------------------------------------------- playlist
def step_playlist(a):
    r = run(["yt-dlp", "--flat-playlist", "-J", PLAYLIST_URL])
    if r.returncode: print("playlist fetch failed:", r.stderr[-300:]); return
    pl = json.loads(r.stdout); cur = json.load(open(PL_FILE)); known = {v["video_id"] for v in cur["videos"]}
    new = [e for e in pl.get("entries", []) if e["id"] not in known]
    print(f"playlist: {len(pl.get('entries', []))} entries online, {len(cur['videos'])} in project, {len(new)} new (NOT added automatically – report them)")
    (ROOT / "07_qa/playlist_check.json").write_text(json.dumps({"online": [e["id"] for e in pl["entries"]], "new": [e["id"] for e in new]}, indent=1))

# ---------------------------------------------------------------- captions
def json3_to_panel(vid, path, source, duration):
    d = json.load(open(path)); segs, words = [], []
    for ev in d.get("events", []):
        if "segs" not in ev: continue
        t0 = ev.get("tStartMs", 0) / 1000
        txt = "".join(s.get("utf8", "") for s in ev["segs"]).replace("\n", " ").strip()
        if not txt: continue
        segs.append({"start": round(t0, 2), "text": txt})
        for s in ev["segs"]:
            w = s.get("utf8", "").strip()
            if w: words.append({"t": round(t0 + s.get("tOffsetMs", 0) / 1000, 2), "w": w})
    return {"video_id": vid, "source": source, "tracks": [], "duration_s": duration, "storyboard_spec": None, "segments": segs, "words": words}

def step_captions(a):
    """Manual German subtitles and auto captions are downloaded into separate folders, so we always know which is which."""
    (J3 / "manual").mkdir(exist_ok=True); (J3 / "auto").mkdir(exist_ok=True)
    for v in videos(a):
        vid = v["video_id"]
        if (J3 / f"{vid}.done").exists(): continue
        print(f"[{v['order']:03d}] captions {vid}", flush=True)
        ytdlp(["--skip-download", "--write-subs", "--no-write-auto-subs", "--sub-langs", "de,de-DE", "--sub-format", "json3", "-o", str(J3 / "manual" / "%(id)s.%(ext)s")], v["url"]); time.sleep(2)
        ytdlp(["--skip-download", "--write-auto-subs", "--no-write-subs", "--sub-langs", "de,de-orig", "--sub-format", "json3", "-o", str(J3 / "auto" / "%(id)s.%(ext)s")], v["url"]); time.sleep(2)
        (J3 / f"{vid}.done").write_text("")
    for v in videos(a):
        vid = v["video_id"]
        man = sorted((J3 / "manual").glob(f"{vid}.*.json3")); auto = sorted((J3 / "auto").glob(f"{vid}.*.json3"))
        if not (man or auto): continue
        f, source = (man[0], "yt-dlp manual") if man else (auto[0], "yt-dlp asr")
        panel = json3_to_panel(vid, f, source, v["duration_s"]); dst = RAW / f"{vid}.panel.json"
        if dst.exists():
            old = json.load(open(dst))
            if old.get("source") == source: continue                        # already converted
            if source == "yt-dlp asr" and old.get("source", "").startswith(("yt-dlp manual", "whisper")): continue
            dst.rename(RAW / f"{vid}.panel.old.json")                        # keep the earlier version
        dst.write_text(json.dumps(panel, ensure_ascii=False, indent=1))
    n_man = len({p.name.split(".")[0] for p in (J3 / "manual").glob("*.json3")})
    print(f"captions done – manual German subtitles for {n_man} videos")

# ---------------------------------------------------------------- sponsorblock
def step_sponsor(a):
    for v in videos(a):
        vid = v["video_id"]; dst = SB / f"{vid}.json"
        if dst.exists(): continue
        url = "https://sponsor.ajay.app/api/skipSegments?" + urllib.parse.urlencode({"videoID": vid, "categories": json.dumps(["sponsor", "selfpromo", "interaction", "intro", "outro"])})
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "EasyGermanBook/1.0"}), timeout=30) as r: data = json.loads(r.read())
        except urllib.error.HTTPError as e: data = [] if e.code == 404 else None
        except Exception: data = None
        if data is None: print("sponsorblock failed", vid); continue
        dst.write_text(json.dumps([{"start": s["segment"][0], "end": s["segment"][1], "category": s["category"]} for s in data], indent=1)); time.sleep(0.5)
    print("sponsorblock done")

def ad_ranges(vid, duration):
    rng = []
    f = SB / f"{vid}.json"
    if f.exists(): rng += [(s["start"], s["end"]) for s in json.load(open(f))]
    p = RAW / f"{vid}.panel.json"          # text-based detection as a second signal
    if p.exists():
        segs = json.load(open(p))["segments"]
        for i, s in enumerate(segs):
            if any(w in s["text"].lower() for w in AD_WORDS):
                rng.append((max(0, s["start"] - 5), (segs[i + 1]["start"] if i + 1 < len(segs) else s["start"] + 10) + 5))
    rng += [(0, 8), (max(0, duration - 25), duration + 1)]   # intro logo / outro membership screen
    return sorted(rng)

# ---------------------------------------------------------------- audio + whisper
def needs_whisper(vid):
    p = RAW / f"{vid}.panel.json"
    return (not p.exists()) or (not json.load(open(p)).get("source", "").startswith("yt-dlp manual"))

def step_audio(a):
    for v in videos(a):
        vid = v["video_id"]
        if not needs_whisper(vid) or any(AUD.glob(f"{vid}.*")): continue
        print(f"[{v['order']:03d}] audio {vid}", flush=True)
        ytdlp(["-f", "bestaudio", "-x", "--audio-format", "m4a", "-o", str(AUD / "%(id)s.%(ext)s")], v["url"]); time.sleep(3)

def step_whisper(a):
    from faster_whisper import WhisperModel
    import torch  # noqa – only to pick the device
    dev = "cuda" if torch.cuda.is_available() else "cpu"
    model = WhisperModel("large-v3", device=dev, compute_type="float16" if dev == "cuda" else "int8")
    for v in videos(a):
        vid = v["video_id"]; dst = WH / f"{vid}.json"; media = next(iter(AUD.glob(f"{vid}.*")), None)
        if dst.exists() or media is None: continue
        print(f"[{v['order']:03d}] whisper {vid} ({dev})", flush=True)
        segs, info = model.transcribe(str(media), language="de", word_timestamps=True, vad_filter=True, beam_size=5)
        out = {"video_id": vid, "model": "faster-whisper large-v3", "segments": [], "words": []}
        for s in segs:
            out["segments"].append({"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text.strip()})
            out["words"] += [{"t": round(w.start, 2), "w": w.word.strip()} for w in (s.words or [])]
        dst.write_text(json.dumps(out, ensure_ascii=False, indent=1))
        if not (RAW / f"{vid}.panel.json").exists():   # the 8 videos without captions
            (RAW / f"{vid}.panel.json").write_text(json.dumps({"video_id": vid, "source": "whisper-large-v3", "tracks": [], "duration_s": v["duration_s"], "storyboard_spec": None,
                "segments": [{"start": s["start"], "text": s["text"]} for s in out["segments"]], "words": out["words"]}, ensure_ascii=False, indent=1))

# ---------------------------------------------------------------- video + frames
def step_video(a):
    for v in videos(a):
        vid = v["video_id"]
        if any(VID.glob(f"{vid}.*")): continue
        print(f"[{v['order']:03d}] video {vid}", flush=True)
        ytdlp(["-f", "bv*[height<=720][ext=mp4]+ba[ext=m4a]/b[height<=720]", "--merge-output-format", "mp4", "-o", str(VID / "%(id)s.%(ext)s")], v["url"])
        ytdlp(["--skip-download", "--write-thumbnail", "--convert-thumbnails", "jpg", "-o", str(ST / "%(id)s")], v["url"]); time.sleep(3)

_ocr = None
def ocr_text(img_bgr):
    global _ocr
    if _ocr is None:
        from rapidocr_onnxruntime import RapidOCR; _ocr = RapidOCR()
    r, _ = _ocr(img_bgr); return " ".join(x[1] for x in (r or []) if float(x[2]) > .5)

def frames_for(v):
    import cv2, numpy as np
    vid = v["video_id"]; media = next(iter(VID.glob(f"{vid}.*")), None)
    if media is None or list(FR.glob(f"{vid}_*.jpg")): return vid, "skip"
    cap = cv2.VideoCapture(str(media)); fps = cap.get(cv2.CAP_PROP_FPS) or 25; n = int(cap.get(cv2.CAP_PROP_FRAME_COUNT)); dur = n / fps
    ads = ad_ranges(vid, dur); in_ad = lambda t: any(a0 <= t <= a1 for a0, a1 in ads)
    try: face = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")   # opencv 4.x
    except AttributeError: face = None                                                                 # opencv 5 dropped it -> sharpness only
    cands, prev = [], None
    for t in np.arange(2, dur - 2, 1.0):           # 1 fps scan: scene changes + every 20 s
        cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000); ok, img = cap.read()
        if not ok: continue
        small = cv2.resize(img, (160, 90)); hist = cv2.calcHist([small], [0, 1, 2], None, [8, 8, 8], [0, 256] * 3); cv2.normalize(hist, hist)
        change = 1 - cv2.compareHist(prev, hist, cv2.HISTCMP_CORREL) if prev is not None else 1; prev = hist
        if (change > 0.3 or int(t) % 20 == 0) and not in_ad(t): cands.append((t, img))
    rej, scored = [], []
    for t, img in cands:
        h, w = img.shape[:2]; top = img[: int(h * .68)]
        g = cv2.cvtColor(top, cv2.COLOR_BGR2GRAY); sharp = cv2.Laplacian(g, cv2.CV_64F).var()
        faces = face.detectMultiScale(g, 1.2, 5, minSize=(60, 60)) if face is not None else ()
        txt = ocr_text(img).lower()
        bad = next((wd for wd in AD_WORDS if wd in txt), None)
        if bad: rej.append((t, f"ad text: {bad}")); continue
        if sharp < 60: rej.append((t, "blurred")); continue
        bright = g.mean()
        if bright < 35 or bright > 225: rej.append((t, "too dark/bright")); continue
        scored.append((sharp ** .5 + 40 * min(len(faces), 2), t, img))
    scored.sort(reverse=True); chosen = []
    for s, t, img in scored:                       # spread over the video: at least 25 s apart
        if all(abs(t - t2) >= 25 for _, t2, _ in chosen): chosen.append((s, t, img))
        if len(chosen) == 12: break
    chosen.sort(key=lambda x: x[1]); meta = []
    for k, (s, t, img) in enumerate(chosen, 1):
        cv2.imwrite(str(FR / f"{vid}_{k}.jpg"), cv2.resize(img, (1280, 720)), [cv2.IMWRITE_JPEG_QUALITY, 88])
        cv2.imwrite(str(FR / f"{vid}_{k}_clean.jpg"), cv2.resize(img, (1280, 720))[: int(720 * .68)], [cv2.IMWRITE_JPEG_QUALITY, 88])
        meta.append({"n": k, "t": round(float(t), 1), "score": round(float(s), 1)})
    (FR / f"{vid}.candidates.json").write_text(json.dumps({"chosen": meta, "rejected": [{"t": float(t), "reason": r} for t, r in rej], "ads": ads}, indent=1))
    with open(FR / "ad_check.tsv", "a") as f:
        for t, r in rej:
            if r.startswith("ad"): f.write(f"{vid}\tt={t:.0f}\trejected\t{r}\n")
    # contact sheet for the visual review
    from PIL import Image, ImageDraw
    ims = [Image.open(FR / f"{vid}_{m['n']}.jpg") for m in meta]
    if ims:
        sh = Image.new("RGB", (4 * 400, ((len(ims) + 3) // 4) * 240), "white"); d = ImageDraw.Draw(sh)
        for i, im in enumerate(ims):
            im = im.copy(); im.thumbnail((390, 220)); sh.paste(im, ((i % 4) * 400, (i // 4) * 240 + 18)); d.text(((i % 4) * 400 + 4, (i // 4) * 240 + 2), f"{vid}_{meta[i]['n']}  t={meta[i]['t']}", fill="red")
        sh.save(SHEETS / f"{v['order']:03d}_{vid}.jpg", quality=80)
    return vid, f"{len(meta)} stills, {len(rej)} rejected"

def step_frames(a):
    with cf.ProcessPoolExecutor(a.workers) as ex:
        for vid, msg in ex.map(frames_for, videos(a)): print(vid, msg, flush=True)
    print("Now look at every sheet in 07_qa/frame_sheets/ and delete bad stills (then renumber), before running locate_frames.py.")

# ---------------------------------------------------------------- zip
def step_zip(a):
    packs = {"EGB1_A_transcripts.zip": ["01_sources/captions_raw", "01_sources/captions_json3", "01_sources/whisper", "01_sources/sponsorblock", "02_content/B1/clean"],
             "EGB1_B_frames.zip": ["03_assets/video_frames", "03_assets/authentic_stills"],
             "EGB1_C_photos.zip": ["02_content/B1/photo_plan", "03_assets/photos", "03_assets/photo_candidates/candidates.json", "07_qa/photo_choices"],
             "EGB1_D_chapters.zip": ["02_content/B1/src", "02_content/B1", "00_project/grammar_library.json"],
             "EGB1_E_qa.zip": ["07_qa/EXTERNAL_QA_REPORT.md", "07_qa/frame_sheets", "07_qa/photo_sheets", "06_exports/screen_pdf"]}
    secret = re.compile(rb"(PIXABAY_KEY\s*=\s*\w|[?&]key=[0-9a-f-]{20,}|cookie|Authorization:|ghp_[A-Za-z0-9]{20,})", re.I)
    manifest = {}
    for name, paths in packs.items():
        with zipfile.ZipFile(OUT / name, "w", zipfile.ZIP_DEFLATED) as z:
            for p in paths:
                base = ROOT / p; files = [base] if base.is_file() else sorted(base.rglob("*")) if base.exists() else list(ROOT.glob(p + "*"))
                for f in files:
                    if not f.is_file() or f.suffix in (".mp4", ".m4a", ".webm") or ".env" in f.name: continue
                    if name == "EGB1_D_chapters.zip" and p == "02_content/B1" and f.parent != base and "src" not in f.parts: continue
                    data = f.read_bytes()
                    if f.suffix in (".json", ".md", ".py", ".tsv", ".txt") and secret.search(data): sys.exit(f"SECRET-LIKE CONTENT in {f} – stopped, nothing published")
                    z.write(f, f.relative_to(ROOT))
        manifest[name] = {"bytes": (OUT / name).stat().st_size, "sha256": hashlib.sha256((OUT / name).read_bytes()).hexdigest()}
        print(name, round(manifest[name]["bytes"] / 1e6, 1), "MB")
    (OUT / "MANIFEST.json").write_text(json.dumps(manifest, indent=1))

if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("step"); ap.add_argument("--from", dest="frm", type=int, default=1); ap.add_argument("--to", type=int, default=218); ap.add_argument("--workers", type=int, default=max(1, (os.cpu_count() or 2) - 1))
    a = ap.parse_args()
    steps = ["playlist", "captions", "sponsor", "audio", "whisper", "video", "frames"] if a.step == "all" else [a.step]
    for s in steps: print(f"== {s} =="); globals()[f"step_{s}"](a)
