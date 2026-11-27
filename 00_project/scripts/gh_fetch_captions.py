"""Run on a GitHub Actions runner: download German caption tracks (manual de first, else auto de) for the B1 playlist,
one video at a time, with pauses. Resumable via 01_sources/captions_raw/_gh_state.json. No cookies, no proxies."""
import json, os, subprocess, sys, time, hashlib
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, "01_sources/captions_raw"); ST = os.path.join(OUT, "_gh_state.json")
vids = json.load(open(os.path.join(ROOT, "01_sources/playlist_metadata/playlist.json")))["videos"]
st = json.load(open(ST)) if os.path.exists(ST) else {}
def ta_fetch(vid):
    """Fallback: youtube-transcript-api (German manual first, then generated). Saves <id>.yta.json."""
    try:
        from youtube_transcript_api import YouTubeTranscriptApi
        tl = YouTubeTranscriptApi().list(vid)
        try: t = tl.find_manually_created_transcript(["de"]); kind = "manual"
        except Exception: t = tl.find_generated_transcript(["de"]); kind = "asr"
        segs = [{"start": s.start, "dur": s.duration, "text": s.text} for s in t.fetch()]
        if not segs: return False
        json.dump({"video_id": vid, "kind": kind, "segments": segs}, open(os.path.join(OUT, vid + ".yta.json"), "w"), ensure_ascii=False)
        return True
    except Exception as e:
        print("  yta:", type(e).__name__, str(e)[:120], flush=True); return False
limit = int(sys.argv[1]) if len(sys.argv) > 1 else 999; done = blocked = 0
for v in vids:
    vid = v["video_id"]
    if st.get(vid, {}).get("status") in ("ok", "no_de") or done >= limit: continue
    have = lambda: [f for f in os.listdir(OUT) if f.startswith(vid + ".") and f.endswith(".json3")]
    r = subprocess.run(["yt-dlp", "--js-runtimes", "node", "--ignore-no-formats-error", "--skip-download",
                        "--write-subs", "--write-auto-subs", "--sub-langs", "de,de-orig,en", "--sub-format", "json3",
                        "--sleep-requests", "1.5", "-o", os.path.join(OUT, "%(id)s.%(ext)s"), v["url"]], capture_output=True, text=True)
    err = (r.stderr or "")[-300:]; files = have()
    if any(".de" in f for f in files):
        st[vid] = {"status": "ok", "files": {f: hashlib.sha256(open(os.path.join(OUT, f), "rb").read()).hexdigest() for f in files}}; blocked = 0
    elif ta_fetch(vid):
        st[vid] = {"status": "ok", "via": "youtube-transcript-api"}; blocked = 0
    elif "not a bot" in err or "429" in err:
        blocked += 1; st[vid] = {"status": "blocked", "err": err[-150:]}
        print("blocked", vid, flush=True)
        if blocked >= 4: print("STOP: repeated blocks", flush=True); json.dump(st, open(ST, "w"), indent=1); sys.exit(0)
        time.sleep(120 * blocked)
    elif "no subtitles" in (r.stdout + err): st[vid] = {"status": "no_de"}
    else: st[vid] = {"status": "error", "err": err[-150:]}
    done += 1; print(v["order"], vid, st[vid]["status"], flush=True)
    json.dump(st, open(ST, "w"), indent=1); time.sleep(20)
print("ok total:", sum(1 for s in st.values() if s["status"] == "ok"))
