#!/usr/bin/env python3
"""Paths of every file of one live book (read-only; download cache of 12_ops/check/kvread.py). Prints a JSON list.
   python3 qa/lib/books_index.py 12   ->  ["/band12/index.html", "/band12/img/photos/ep001_v01.jpg", ...]"""
import json, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '12_ops', 'check'))
import kvread as K
n = int(sys.argv[1]); names = set()
names |= {k[len('asset:'):] for k in (K.keys(f'asset:/band{n}/') or [])}
try: names |= set(json.loads(K.get(f'pack:/band{n}/index'))) - {'__v'}
except Exception: pass
print(json.dumps(sorted(names)))
