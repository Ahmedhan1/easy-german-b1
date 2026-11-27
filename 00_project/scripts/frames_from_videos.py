"""Extract authentic stills from locally supplied episode videos (any file names: videos are identified by duration).
For each episode:
  * vocab_frames/epNN_<vocabid>.jpg  – the frame at the moment the word's video example is spoken (subtitle area cropped)
  * scene_frames/epNN_<segid>.jpg    – about 3 scenes per printed transcript page (with the burned-in subtitles)
  * scene_frames/scenes.json         – {video_id: [{"seg", "t", "file"}]}
Usage: python3 frames_from_videos.py <folder with .mp4/.mkv/.webm files>"""
import json, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
A = ROOT / "03_assets"; VF = A / "vocab_frames"; SF = A / "scene_frames"
VF.mkdir(exist_ok=True); SF.mkdir(exist_ok=True)
pl = json.load(open(ROOT / "01_sources/playlist_metadata/playlist.json"))["entries"]
def dur(f):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)], capture_output=True, text=True)
    try: return float(r.stdout.strip())
    except ValueError: return -1
def grab(video, t, out, crop_subs):
    vf = "crop=iw:ih*0.74:0:0,scale=960:-2" if crop_subs else "scale=1280:-2"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{max(0, t):.2f}", "-i", str(video), "-frames:v", "1", "-vf", vf, "-q:v", "3", str(out)], check=False)
    return out.exists()
scenes_db = json.loads((SF / "scenes.json").read_text()) if (SF / "scenes.json").exists() else {}
files = [f for f in Path(sys.argv[1]).iterdir() if f.suffix.lower() in (".mp4", ".mkv", ".webm", ".mov")]
for f in files:
    d = dur(f)
    ep = min(range(len(pl)), key=lambda i: abs((pl[i].get("duration") or 0) - d)) + 1
    if abs((pl[ep - 1].get("duration") or 0) - d) > 3: print("?? unmatched", f.name, d); continue
    ch = json.load(open(ROOT / f"02_content/B1/ep{ep:03d}.json")); vid = ch["video_id"]; nv = ns = 0
    # (per-word video frames disabled on request – vocabulary cards use real stock photos instead)
    seen, last, last_i = [], -999, -99
    for i, s in enumerate(ch["transcript"]):
        if i - last_i >= 11 and s["t"] - last >= 12 and s.get("kind") != "keyword":   # ≈ 3 scenes per printed transcript page
            last_i = i
            out = SF / f"ep{ep:03d}_{s['id']}.jpg"
            if grab(f, s["t"] + 1.0, out, False): seen.append({"seg": s["id"], "t": s["t"], "file": out.name}); last = s["t"]; ns += 1
    scenes_db[vid] = seen
    print(f"ep{ep:03d} ({f.name}): {nv} vocab frames, {ns} scene frames")
(SF / "scenes.json").write_text(json.dumps(scenes_db, indent=1))
