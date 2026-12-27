"""The homework of the weekly plan that is already stored in the database gets the current texts (title, task, model).
hwPlan() in _worker.js only adds missing rows, so a better text in content/ would never reach them. A row somebody edited in
the admin panel (its text matches no published version of hwplan.json) is left alone and listed.

  npx wrangler@4.176.0 d1 execute dabei --remote --json --command "SELECT id, ref, title, task, model FROM assignments WHERE src='plan'" > live.json
  python3 tools/hw_sync.py live.json out.sql      then, after reading out.sql:  npx wrangler@4.176.0 d1 execute dabei --remote --file out.sql"""
import json, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]; KEYS = ("title", "task", "model")
text = Path(sys.argv[1]).read_text(encoding="utf-8"); rows = json.loads(text[text.index("["):])[0]["results"]
key = lambda r: json.dumps(r, ensure_ascii=False, separators=(",", ":"))
plan = lambda t: {key(x["ref"]): x for v in json.loads(t).values() for x in v}
git = lambda *a: subprocess.run(["git", *a], cwd=ROOT, capture_output=True, text=True).stdout
new = plan((ROOT / "public/learn/hwplan.json").read_text(encoding="utf-8")); seen = {}
for c in git("log", "--format=%H", "--", "public/learn/hwplan.json").split():
    try: old = plan(git("show", f"{c}:./public/learn/hwplan.json"))
    except ValueError: continue
    for r, x in old.items():
        for k in KEYS: seen.setdefault((r, k), set()).add(x.get(k) or "")
q = lambda s: "'" + s.replace("'", "''") + "'"; out = []; left = 0
for r in rows:
    x = new.get(r["ref"]); ch = {}
    for k in KEYS if x else ():
        a, b = r[k] or "", x.get(k) or ""
        if a == b: continue
        if a in seen.get((r["ref"], k), ()): ch[k] = b
        else: left += 1; print("edited by the team, left alone:", r["id"], r["ref"], k)
    if ch: out.append(f"UPDATE assignments SET {', '.join(f'{k} = {q(v)}' for k, v in ch.items())} WHERE id = {int(r['id'])} AND ref = {q(r['ref'])};")
Path(sys.argv[2]).write_text("\n".join(out) + "\n", encoding="utf-8"); print(len(rows), "rows,", len(out), "to update,", left, "left alone")
