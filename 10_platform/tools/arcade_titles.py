#!/usr/bin/env python3
"""Clear Arabic for the lists of the story games: season names, titles and one-line summaries (content/arcade/titles_ar.txt)
are written into arcade_media/<game>/index.json and every episode.json.  Run from 10_platform: python3 tools/arcade_titles.py
Upload afterwards: python3 tools/arcade_r2_sync.py upload --only '\\.json$' --overwrite-changed"""
import json, pathlib
R = pathlib.Path(__file__).resolve().parents[1]; T = {}; season = {}; g = None
for l in (R / "content/arcade/titles_ar.txt").read_text().splitlines():
    if l.startswith("@"): g = l[1:].strip()
    elif l.startswith("#"): a, b = [x.strip() for x in l[1:].split("|")]; season[(g, b)] = a
    elif l.strip(): i, a, b = [x.strip() for x in l.split("|")]; T[(g, i)] = (a, b)
n = 0
for g in ("germanlife", "last60"):
    f = R / f"arcade_media/{g}/index.json"; d = json.loads(f.read_text())
    def put(e, i):
        t, p = T[(g, i)]; e["title"]["ar"] = t
        if isinstance(e.get("premise"), dict): e["premise"]["ar"] = p
        if isinstance(e.get("season_title"), dict): e["season_title"]["ar"] = season[(g, e["season_title"]["de"])]
    for e in d["episodes"]:
        put(e, e["id"]); n += 1; q = R / f"arcade_media/{g}/{e['id']}/episode.json"; raw = q.read_text(); x = json.loads(raw); put(x, e["id"]); q.write_text(json.dumps(x, ensure_ascii=False, separators=(",", ":") if '", "' not in raw[:300] else None))
    f.write_text(json.dumps(d, ensure_ascii=False))
print(n, "episodes")
