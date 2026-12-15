#!/usr/bin/env python3
"""Timed transcripts for the Train to Hire videos: the YouTube caption files (json3, downloaded once with yt-dlp:
--skip-download --write-subs --write-auto-subs --sub-langs "de,de-orig,de-DE,de-de" --sub-format json3) of the
segment each unit uses -> content/hire/video/<id>.json. Run from 10_platform:

    python3 tools/hire_video.py <dir with <id>.<lang>.json3>

Only the segment a unit names (video: id | start | end) is kept: a short excerpt next to the embedded video, so the
cursor can follow the speaker. Captions the creator wrote (de-de / de-DE) are preferred; otherwise YouTube's automatic
captions are used and marked «auto». Each line: t start s, e end s, x text, w start of each word in ms after t.
"""
import glob, json, os, re, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
UNITS = os.path.join(ROOT, 'content', 'hire', 'units')
OUT = os.path.join(ROOT, 'content', 'hire', 'video')
NOISE = re.compile(r'^\[(musik|music|lachen|applaus|beifall)\]$', re.I)


def segments():
    seg = {}
    for f in sorted(glob.glob(os.path.join(UNITS, '*.txt'))):
        for line in open(f, encoding='utf-8'):
            m = re.match(r'^video:\s*([\w-]{11})\s*\|\s*(\d+)\s*\|\s*(\d+)', line)
            if m:
                i, a, b = m.group(1), int(m.group(2)), int(m.group(3))
                lo, hi = seg.get(i, (a, b)); seg[i] = (min(lo, a), max(hi, b))
    return seg


def pick(src, vid):
    fs = sorted(glob.glob(os.path.join(src, vid + '.*.json3')))
    man = [f for f in fs if re.search(r'\.de-(de|DE)\.json3$', f)]
    # a «de» track without word timings is the creator's own too
    for f in fs:
        if f.endswith('.de.json3') and not timed(json.load(open(f, encoding='utf-8'))): man.append(f)
    if man: return man[0], False
    auto = [f for f in fs if f.endswith('.de-orig.json3')] or [f for f in fs if f.endswith('.de.json3')]
    return (auto[0], True) if auto else (None, None)


def timed(d):
    return any(len(e.get('segs', [])) > 1 and 'tOffsetMs' in e['segs'][1] for e in d.get('events', [])[:60])


def clean(s):
    s = re.sub(r'\s+', ' ', s.replace('\n', ' ')).strip()
    return '' if NOISE.match(s) else s


def from_cues(d, a, b):
    """creator's captions: one line per cue; word starts spread over the cue by length (no word timings)."""
    out = []
    for e in d['events']:
        if not e.get('segs'): continue
        t, dur = e['tStartMs'] / 1000, e.get('dDurationMs', 2000) / 1000
        if not (a <= t < b): continue
        x = clean(''.join(s.get('utf8', '') for s in e['segs']))
        if not x: continue
        words = x.split(' '); total = sum(len(w) + 1 for w in words); acc = 0; w = []
        for wd in words: w.append(round(acc / total * dur * 1000)); acc += len(wd) + 1
        out.append({'t': round(t, 2), 'e': round(t + dur, 2), 'x': x, 'w': w})
    for i in range(len(out) - 1): out[i]['e'] = min(out[i]['e'], out[i + 1]['t'])
    return out


def from_words(d, a, b):
    """automatic captions: real word timings; a new line after a pause, a sentence end or 12 words."""
    words = []
    for e in d['events']:
        if not e.get('segs') or 'wWinId' not in e and len(e['segs']) == 1 and e['segs'][0].get('utf8') == '\n': continue
        t0 = e['tStartMs']
        for s in e['segs']:
            x = s.get('utf8', '').replace('\n', ' ').strip()
            if not x or NOISE.match(x): continue
            # a caption piece can hold several words ("nicht gelesen?"): one entry per word, so every word has a time
            for k, part in enumerate(x.split()): words.append([(t0 + s.get('tOffsetMs', 0)) / 1000 + k * 0.12, part])
    words.sort(key=lambda w: w[0])
    words = [w for w in words if a <= w[0] < b]
    lines, cur = [], []
    for i, (t, x) in enumerate(words):
        gap = t - words[i - 1][0] if i else 0
        if cur and (gap > 1.2 or len(cur) >= 12 or (cur[-1][1][-1:] in '.?!' and len(cur) >= 4)):
            lines.append(cur); cur = []
        cur.append([t, x])
    if cur: lines.append(cur)
    out = []
    for i, ln in enumerate(lines):
        t = ln[0][0]; e = lines[i + 1][0][0] if i + 1 < len(lines) else ln[-1][0] + 1.5
        out.append({'t': round(t, 2), 'e': round(min(e, ln[-1][0] + 2.5), 2), 'x': ' '.join(w[1] for w in ln), 'w': [round((w[0] - t) * 1000) for w in ln]})
    return out


def main():
    if len(sys.argv) < 2: sys.exit(__doc__)
    src = sys.argv[1]; os.makedirs(OUT, exist_ok=True); missing = []
    for vid, (a, b) in sorted(segments().items()):
        f, auto = pick(src, vid)
        if not f: missing.append(vid); continue
        d = json.load(open(f, encoding='utf-8'))
        lines = from_words(d, a, b) if auto else from_cues(d, a, b)
        json.dump({'id': vid, 'auto': auto, 'track': os.path.basename(f).split('.')[1], 'a': a, 'b': b, 'lines': lines},
                  open(os.path.join(OUT, vid + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
        print(f'{vid}: {len(lines)} lines {"(auto)" if auto else ""}')
    if missing: print('no captions for', ', '.join(missing)); sys.exit(1)


if __name__ == '__main__':
    main()
