"""Convert YouTube json3 ASR captions into timed plain-text lines for editorial work.
Usage: python3 asr_to_timed.py <playlist.json> <asr_dir> <out_dir>"""
import json, sys, os
pl, asr, out = sys.argv[1:4]
os.makedirs(out, exist_ok=True)
entries = json.load(open(pl))['entries']
for n, e in enumerate(entries, 1):
    vid = e['id']; src = os.path.join(asr, f"{vid}.de-orig.json3")
    if not os.path.exists(src):
        print("MISSING", n, vid); continue
    d = json.load(open(src))
    lines = []
    for ev in d['events']:
        if 'segs' not in ev: continue
        txt = ''.join(s.get('utf8', '') for s in ev['segs']).replace('\n', ' ').strip()
        if not txt: continue
        t = ev['tStartMs'] // 1000
        lines.append(f"[{t//60:02d}:{t%60:02d}] {txt}")
    hdr = f"# EP{n:02d} | {vid} | {e['title']} | duration {e.get('duration')}s\n# SOURCE: YouTube automatic German captions (ASR). NOT audio-verified.\n"
    open(os.path.join(out, f"ep{n:02d}_{vid}.txt"), 'w').write(hdr + '\n'.join(lines) + '\n')
