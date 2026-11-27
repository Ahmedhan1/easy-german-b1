"""Sequential, resumable German caption fetcher. No cookies, no proxies.
State: 01_sources/captions_raw/_state.json. Stops after repeated 429/bot-check and records the stop."""
import json, subprocess, time, os, sys, hashlib, datetime
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PL = os.path.join(ROOT, '01_sources/playlist_metadata/playlist.json')
OUT = os.path.join(ROOT, '01_sources/captions_raw'); ST = os.path.join(OUT, '_state.json')
state = json.load(open(ST)) if os.path.exists(ST) else {}
def save(): json.dump(state, open(ST,'w'), indent=1)
vids = json.load(open(PL))['videos']; blocked = 0; delay = int(os.environ.get('DELAY', 20))
for v in vids:
    vid = v['video_id']
    if state.get(vid, {}).get('status') in ('ok', 'no_de_captions'): continue
    r = subprocess.run(['yt-dlp','--skip-download','--write-subs','--write-auto-subs','--sub-langs','de,de-orig,en',
        '--sub-format','json3','--sleep-requests','2','-o',os.path.join(OUT,'%(id)s.%(ext)s'), v['url']],
        capture_output=True, text=True)
    files = [f for f in os.listdir(OUT) if f.startswith(vid+'.') and f.endswith('.json3')]
    err = r.stderr[-400:]
    if any('.de' in f for f in files):
        state[vid] = {'status':'ok','files':{f: hashlib.sha256(open(os.path.join(OUT,f),'rb').read()).hexdigest() for f in files},
                      'at': datetime.datetime.utcnow().isoformat()}; blocked = 0
    elif r.returncode == 0:
        state[vid] = {'status':'no_de_captions','at': datetime.datetime.utcnow().isoformat()}
    elif '429' in err or 'not a bot' in err:
        blocked += 1; state[vid] = {'status':'blocked','err':err[-200:]}
        save(); print('BLOCKED', vid, 'backoff', 300*blocked, flush=True)
        if blocked >= 3: print('STOP: repeated rate-limit; retry later', flush=True); sys.exit(2)
        time.sleep(300*blocked); continue
    else:
        state[vid] = {'status':'error','err':err[-200:]}
    save(); print(v['order'], vid, state[vid]['status'], flush=True); time.sleep(delay)
print('DONE', sum(1 for s in state.values() if s['status']=='ok'))
