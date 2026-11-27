"""Align an editorially edited transcript (list of {speaker, text}) to the raw caption source
(01_sources/captions_raw/<id>.panel.json) and assign start times t (seconds).
Times are interpolated within each caption block (blocks are ~7-9 s), so they are approximate (+/- 2 s).
Usage (library): from align_transcript import align; segs = align(video_id, utterances, skip=[(start,end),...])"""
import json, re, difflib
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]

def _norm(w):
    return re.sub(r"[^a-zäöüß0-9]", "", w.lower())

def asr_words(video_id, skip=()):
    d = json.loads((ROOT / "01_sources/captions_raw" / f"{video_id}.panel.json").read_text())
    segs = d["segments"]; out = []
    for i, s in enumerate(segs):
        if any(a <= s["start"] < b for a, b in skip): continue
        end = segs[i + 1]["start"] if i + 1 < len(segs) else s["start"] + 6
        ws = [w for w in s["text"].split() if not w.startswith("[")]
        for j, w in enumerate(ws):
            n = _norm(w)
            if n: out.append((n, s["start"] + (end - s["start"]) * j / max(1, len(ws))))
    return out

def align(video_id, utterances, skip=()):
    A = asr_words(video_id, skip)
    E = []
    for k, u in enumerate(utterances):
        for w in u["text"].split():
            n = _norm(w)
            if n: E.append((n, k))
    sm = difflib.SequenceMatcher(None, [a for a, _ in A], [e for e, _ in E], autojunk=False)
    e2a = {}
    for blk in sm.get_matching_blocks():
        for x in range(blk.size): e2a[blk.b + x] = blk.a + x
    first = {}
    for ei, (_, k) in enumerate(E):
        if k in first: continue
        # first token of utterance k that is matched (look at the first 6 tokens)
        for ej in range(ei, min(ei + 6, len(E))):
            if E[ej][1] != k: break
            if ej in e2a: first[k] = A[e2a[ej]][1]; break
    times, last = [], 0.0
    for k in range(len(utterances)):
        t = first.get(k)
        if t is None or t < last: t = last
        times.append(t); last = t
    ratio = sum(b.size for b in sm.get_matching_blocks()) / max(1, len(E))
    return [int(t) for t in times], round(ratio, 3)
