#!/usr/bin/env python3
"""Build docs/audit/BUTTON_AND_FORM_AUDIT.csv from test evidence (no browser here):
  docs/audit/evidence/controls.tsv      tests/pagesweep.js: per page/view and role the visible buttons, links, fields,
                                        forms and the controls without an accessible name
  docs/audit/evidence/clickall_*.tsv    tests/clickall.js: every button it clicked and what the click did
Usage: python3 12_ops/check/controls_report.py [EVIDENCE_DIR] [OUT_CSV]
"""
import csv, glob, os, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
EV = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "docs", "audit", "evidence")
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(ROOT, "docs", "audit", "BUTTON_AND_FORM_AUDIT.csv")
pages = {}
for r in csv.reader(open(os.path.join(EV, "controls.tsv"), encoding="utf-8"), delimiter="\t"):
    if not r or r[0].startswith("#"): continue
    route, role, kind, vis, unnamed = (r + [""] * 5)[:5]
    pages.setdefault((route, role), {})[kind] = (vis, unnamed)
clicks = {}
for f in sorted(glob.glob(os.path.join(EV, "clickall_*.tsv"))):
    for r in csv.reader(open(f, encoding="utf-8"), delimiter="\t"):
        if len(r) >= 3: clicks.setdefault(r[0], []).append((r[1], r[2]))
rows = [["section", "where", "role", "buttons", "links", "fields", "forms", "unnamed_controls", "clicked_by_clickall", "click_outcomes", "buttons_that_did_nothing", "verdict"]]
for (route, role), k in sorted(pages.items()):
    un = ";".join(x for x in (k.get(t, ("", ""))[1] for t in ("button", "link", "field", "form")) if x)
    rows.append(["page sweep", route, role, *(k.get(t, ("", ""))[0] for t in ("button", "link", "field", "form")), un or "0", "", "", "", "FAIL" if un else "ok"])
for tag, cs in sorted(clicks.items()):
    out = {}
    for _, o in cs: out[o.split(" (")[0]] = out.get(o.split(" (")[0], 0) + 1
    dead = sorted({l for l, o in cs if o == "nothing happened"}); err = [l for l, o in cs if o == "error note"]
    rows.append(["clickall", tag, tag.split("/")[0], "", "", "", "", "", len(cs), "; ".join(f"{a} {b}" for a, b in sorted(out.items())),
                 " | ".join(dead), "FAIL" if err else ("check by hand" if dead else "ok")])
os.makedirs(os.path.dirname(OUT), exist_ok=True)
csv.writer(open(OUT, "w", newline="", encoding="utf-8")).writerows(rows)
n = len(rows) - 1; print(f"{n} rows ({len(pages)} page/role pairs, {len(clicks)} clickall units, {sum(len(c) for c in clicks.values())} clicks) → {OUT}")
