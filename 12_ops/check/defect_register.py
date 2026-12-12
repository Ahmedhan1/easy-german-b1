#!/usr/bin/env python3
"""Build docs/audit/DEFECT_REGISTER.csv in the audit format.

Sources (all in docs/audit/evidence/):
  defect_register_prev.csv   the register of the earlier rounds (old columns, kept unchanged as history)
  defects_e2e_cycle.json     defects found in the end-to-end audit
  defect_status.tsv          id <TAB> status <TAB> retest evidence   (later lines win; written after each run)
  defect_updates.json        later fixes of earlier defects: {id: {fix, regression_test, limits, ...}}

Statuses: Open, Reproduced, Fixed, Retested locally, CI verified, Staging verified,
Production verified, Blocked, Not applicable.  A changed line of code alone is "Fixed",
never more: "Retested locally" needs a named test run, "Production verified" a live check.
"""
import csv, json, os, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
EV = os.path.join(ROOT, "docs", "audit", "evidence")
OUT = os.path.join(ROOT, "docs", "audit", "DEFECT_REGISTER.csv")
STATUSES = ["Open", "Reproduced", "Fixed", "Retested locally", "CI verified", "Staging verified",
            "Production verified", "Blocked", "Not applicable"]
COLS = ["id", "page", "role", "severity", "reproduction", "expected", "actual", "evidence", "root_cause",
        "fix", "regression_test", "retest", "status", "status_history", "limits", "commit"]
# fixes that were checked by reading the code only: no test proves them, so they stay "Fixed"
CODE_ONLY = {"ONB-04", "A11Y-08", "BA-01", "BA-02"}


def old_status(sid, s):
    s0 = s.upper()
    if sid in CODE_ONLY:
        return "Fixed"
    if s0.startswith("VERIFIED (CI)"):
        return "CI verified"
    if "BLOCKED" in s0 and not s0.startswith("FIXED"):
        return "Blocked"
    if s0.startswith(("INFO", "RECLASSIFIED", "ACCEPTED", "VERIFIED – CONTENT GAP")):
        return "Not applicable"
    if s0.startswith(("OPEN", "PLANNED", "MANUAL CHECK", "PARTLY")):
        return "Open"
    if s0.startswith("FIXED"):
        return "Retested locally"
    sys.exit(f"unknown earlier status for {sid}: {s}")


def main():
    rows = []
    for r in csv.DictReader(open(os.path.join(EV, "defect_register_prev.csv"), encoding="utf-8")):
        rows.append({
            "id": r["id"], "page": r["feature"], "role": "see reproduction", "severity": r["severity"],
            "reproduction": r["reproduction"], "expected": "the problem in 'actual' does not occur",
            "actual": r["title"], "evidence": r["result"], "root_cause": r["root_cause"], "fix": r["fix"],
            "regression_test": r["tests"], "retest": r["result"], "status": old_status(r["id"], r["status"]),
            "status_history": r["status"], "limits": r["limitations"], "commit": r["commit"]})
    for d in json.load(open(os.path.join(EV, "defects_e2e_cycle.json"), encoding="utf-8")):
        rows.append({**{k: d.get(k, "") for k in COLS}, "retest": "", "status": "Fixed" if d.get("fix") else "Open",
                     "status_history": "found in the end-to-end audit", "commit": ""})
    st = os.path.join(EV, "defect_status.tsv")
    by = {r["id"]: r for r in rows}
    if os.path.exists(st):
        for line in open(st, encoding="utf-8"):
            if not line.strip() or line.startswith("#"):
                continue
            sid, status, retest = (line.rstrip("\n").split("\t") + ["", ""])[:3]
            if sid not in by:
                sys.exit(f"defect_status.tsv: unknown id {sid}")
            if status not in STATUSES:
                sys.exit(f"defect_status.tsv: unknown status {status!r} for {sid}")
            by[sid]["status"] = status
            if retest:
                by[sid]["retest"] = retest
    # later fixes of earlier defects: defect_updates.json {id: {column: new text}} (the earlier text stays in git history)
    up = os.path.join(EV, "defect_updates.json")
    if os.path.exists(up):
        for sid, cols in json.load(open(up, encoding="utf-8")).items():
            if sid not in by:
                sys.exit(f"defect_updates.json: unknown id {sid}")
            bad = set(cols) - set(COLS) - {"_note"}
            if bad or "status" in cols:
                sys.exit(f"defect_updates.json: {sid}: columns {bad or {'status'}} cannot be set here (status goes in defect_status.tsv)")
            by[sid].update({k: v for k, v in cols.items() if k != "_note"})
    ids = [r["id"] for r in rows]
    if len(ids) != len(set(ids)):
        sys.exit("duplicate defect ids")
    with open(OUT, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, COLS)
        w.writeheader()
        w.writerows(rows)
    from collections import Counter
    print(f"{OUT}: {len(rows)} defects", dict(Counter(r["status"] for r in rows)))


if __name__ == "__main__":
    main()
