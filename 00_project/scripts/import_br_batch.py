"""Import a Browser-Rendering transcript batch (tool-result file) into 01_sources/captions_raw/<id>.panel.json.
Raw data is never overwritten; state kept in captions_raw/_state.json."""
import json, sys, hashlib, datetime, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, '01_sources/captions_raw'); ST = os.path.join(OUT, '_state.json')
state = json.load(open(ST)) if os.path.exists(ST) else {}
raw = open(sys.argv[1]).read(); raw = raw[raw.index('['):raw.rindex(']') + 1]
for v in json.loads(raw):
    vid = v['id']; rec = {'status': v['status'], 'at': datetime.datetime.utcnow().isoformat() + 'Z', 'method': 'cf-browser-rendering:transcript-panel', 'ms': v.get('ms')}
    if v['status'] == 'ok':
        segs = json.loads(v['data']); f = os.path.join(OUT, vid + '.panel.json')
        body = {'video_id': vid, 'source': 'YouTube transcript panel (hl=en UI)', 'tracks': v.get('tracks'), 'duration_s': v.get('len'), 'storyboard_spec': v.get('sb'), 'segments': [{'start': s, 'text': t} for s, t in segs]}
        data = json.dumps(body, ensure_ascii=False, indent=0).encode()
        if not os.path.exists(f): open(f, 'wb').write(data)
        rec.update(n=len(segs), last=segs[-1][0], duration=v.get('len'), kinds=sorted({t['kind'] for t in v.get('tracks') or [] if t['lang'].startswith('de')}), sha256=hashlib.sha256(open(f,'rb').read()).hexdigest())
        if v.get('len') and segs[-1][0] < 0.8 * v['len']: rec['status'] = 'partial'
    else: rec['err'] = v.get('err')
    if state.get(vid, {}).get('status') in ('ok',) and rec['status'] != 'ok': continue
    state[vid] = rec; print(vid, rec['status'], rec.get('n'), rec.get('last'), '/', rec.get('duration'), rec.get('kinds'), rec.get('ms'))
json.dump(state, open(ST, 'w'), indent=1)
print('total ok:', sum(1 for s in state.values() if s['status'] == 'ok'))
