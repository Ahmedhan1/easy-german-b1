"""Caption source loader. Prefers human-made (manual) YouTube captions
(01_sources/captions_json3/<id>.de.json3, supplied by the owner) over the auto-generated
transcript-panel text (01_sources/captions_raw/<id>.panel.json).
Returns (segments, kind) with segments = [{"start": sec, "text": str}], kind = "manual" | "auto"."""
import json
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
J3 = ROOT / "01_sources/captions_json3"

def _json3(p):
    d = json.loads(p.read_text()); out = []
    for e in d.get("events", []):
        s = "".join(x.get("utf8", "") for x in (e.get("segs") or [])).replace("\n", " ").strip()
        if s: out.append({"start": e.get("tStartMs", 0) // 1000, "text": s})
    return out

def load_segments(vid):
    m = J3 / f"{vid}.de.json3"
    if m.exists(): return _json3(m), "manual"
    p = ROOT / "01_sources/captions_raw" / f"{vid}.panel.json"
    if p.exists():
        segs = json.loads(p.read_text()).get("segments", [])
        if segs: return segs, "auto"
    a = J3 / f"{vid}.de-orig.json3"
    if a.exists(): return _json3(a), "auto"
    return [], "none"
