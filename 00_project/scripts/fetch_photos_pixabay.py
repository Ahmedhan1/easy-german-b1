"""Fetch candidate stock photos from Pixabay (free for commercial use) for every item of 02_content/B1/photo_plan.
For each item the top 3 results are saved as 03_assets/photo_candidates/<id>_<k>.jpg (+ candidates.json with credits);
a visual review then picks the best one (choose_photos.py). The Pixabay key is injected by the secure credential proxy
as header X-Pixabay-Key into requests to the project's relay Worker; it never appears in code.
Throttled to stay under Pixabay's 100 requests/minute; waits and retries on 429. Resumable.
Usage: python3 fetch_photos_pixabay.py"""
import io, json, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path
from PIL import Image
ROOT = Path(__file__).resolve().parents[2]
PLAN = ROOT / "02_content/B1/photo_plan"; CAND = ROOT / "03_assets/photo_candidates"; CAND.mkdir(parents=True, exist_ok=True)
import os
RELAY = "https://eg-pixabay.gymio-lic.workers.dev/api/"
DIRECT_KEY = os.environ.get("PIXABAY_KEY")   # external machines: call pixabay.com directly with the key from the environment (never commit it)
DB = CAND / "candidates.json"; db = json.loads(DB.read_text()) if DB.exists() else {}
jobs = []
for f in sorted(PLAN.glob("ep*.json")):
    p = json.load(open(f)); ep = f.stem
    jobs += [(f"{ep}_{v['id']}", v["query"]) for v in p.get("vocab", [])]
    jobs += [(f"{ep}_dlg{d['index']}", d["query"]) for d in p.get("dialogues", [])]
    if p.get("culture"): jobs.append((f"{ep}_culture", p["culture"]))
if os.environ.get("ONLY_CULTURE"): jobs = [j for j in jobs if j[0].endswith("_culture")]
last = 0.0
import threading as _th
_pl = _th.Lock()
def pace():
  global last
  with _pl:
    wait = 0.4 - (time.time() - last)          # ≤ 88 requests/minute for ALL Pixabay requests (search + images)
    if wait > 0: time.sleep(wait)
    last = time.time()
def search(q):
    for attempt in range(6):
        pace()
        params = {"q": q, "image_type": "photo", "orientation": "horizontal", "per_page": 5, "safesearch": "true", "min_width": 640}
        if DIRECT_KEY: url = "https://pixabay.com/api/?" + urllib.parse.urlencode({**params, "key": DIRECT_KEY}); hdr = {"User-Agent": "EasyGermanBook/1.0"}
        else: url = RELAY + "?" + urllib.parse.urlencode(params); hdr = {"X-Pixabay-Key": "proxy-injected", "User-Agent": "EasyGermanBook/1.0"}
        req = urllib.request.Request(url, headers=hdr)
        try:
            with urllib.request.urlopen(req, timeout=90) as r: return json.loads(r.read()).get("hits", [])
        except urllib.error.HTTPError as e:
            if e.code == 429: print("rate limit – waiting 20 s", flush=True); time.sleep(20); continue
            print("HTTP", e.code, q, flush=True); return []
        except Exception as e: print("error", e, flush=True); time.sleep(5)
    return []
import threading
lock = threading.Lock(); n = 0
def work(job):
    global n
    fid, q = job
    hits = search(q) or search(" ".join(q.split()[:3]))
    saved = []
    for k, h in enumerate(hits[:3]):
        for attempt in range(4):
            try:
                pace(); time.sleep(1.2)
                req = urllib.request.Request(h["webformatURL"], headers={"User-Agent": "EasyGermanBook/1.0"})
                im = Image.open(io.BytesIO(urllib.request.urlopen(req, timeout=30).read())).convert("RGB"); im.thumbnail((900, 900))
                im.save(CAND / f"{fid}_{k}.jpg", quality=86)
                saved.append({"k": k, "user": h.get("user", ""), "page": h.get("pageURL", ""), "tags": h.get("tags", "")}); break
            except urllib.error.HTTPError as e:
                if e.code == 429: print("image rate limit – waiting 30 s", flush=True); time.sleep(30); continue
                print("download error", fid, k, e, flush=True); break
            except Exception as e: print("download error", fid, k, e, flush=True); break
    with lock:
        db[fid] = saved; n += 1
        if n % 10 == 0:
            DB.write_text(json.dumps(db, indent=1)); print(f"{len([x for x in db.values() if x])}/{len(jobs)} items", flush=True)
todo = [j for j in jobs if len(db.get(j[0]) or []) < 2]
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(3) as ex: list(ex.map(work, todo))   # 4 in flight: the relay is slow (~12 s per search), well under 100 requests/min
DB.write_text(json.dumps(db, indent=1))
print("done:", len([x for x in db.values() if x]), "of", len(jobs), "items have candidates", flush=True)
