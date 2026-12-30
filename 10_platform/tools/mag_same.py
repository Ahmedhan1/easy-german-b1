#!/usr/bin/env python3
"""Is every article of content/magazine/bank.json in the database as it is in the repository? Exit 0: yes, 1: no.
Input: the JSON that `wrangler d1 execute --json --command "SELECT key, lv, data FROM magazine_bank"` prints."""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
there = {(r["key"], r["lv"]): json.loads(r["data"]) for r in json.load(open(sys.argv[1], encoding="utf-8"))[0]["results"]}
changed = []
for a in json.load(open(os.path.join(HERE, "..", "content", "magazine", "bank.json"), encoding="utf-8")):
    a.pop("words", None)   # not stored (tools/mag_load.py)
    if there.get((a["key"], a["lv"])) != a: changed.append(f"{a['key']} {a['lv']}")
print(f"{len(changed)} articles new or changed", *changed[:5])
sys.exit(1 if changed else 0)
