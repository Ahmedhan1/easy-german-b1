#!/usr/bin/env python3
"""content/magazine/bank.json → magazine_bank (D1). Prints a SQL file; new and changed topics only replace rows that were
not published yet. Run: python3 tools/mag_load.py > x.sql && npx wrangler d1 execute dabei --local|--remote --file x.sql"""
import json, os, datetime
B = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "content", "magazine", "bank.json"), encoding="utf-8")); q = lambda s: "'" + str(s).replace("'", "''") + "'"; at = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")
for a in B:
    a.pop("words", None); print(f"INSERT INTO magazine_bank (key, lv, cat, data, by, created) VALUES ({q(a['key'])},{q(a['lv'])},{q(a['cat'])},{q(json.dumps(a, ensure_ascii=False))},'editor',{q(at)}) ON CONFLICT(key, lv) DO UPDATE SET data = excluded.data, cat = excluded.cat;")
