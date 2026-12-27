#!/usr/bin/env python3
"""Database integrity checks for the site database (D1 "dabei"). READ-ONLY: every statement is a SELECT and the
script refuses anything else, so it is safe against production.

  python3 12_ops/check/db_integrity.py --local  [--out DIR]   # local test copy (10_platform/.wrangler/state)
  python3 12_ops/check/db_integrity.py --remote [--out DIR]   # production, needs CLOUDFLARE_API_TOKEN (D1 read)

Writes DIR/db_integrity_<target>.tsv with: check, rows found, meaning. Only counts and ids, never names, e-mails,
phone numbers or texts (no personal data in the report). Tables that do not exist yet (created lazily) are reported
as "table not created yet". Exit 1 when a check that must be 0 is not 0.
"""
import argparse, json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__)); PLAT = os.path.join(HERE, "..", "..", "10_platform")
# (name, SQL returning one row with n, must_be_zero, meaning)
CHECKS = [
    ("orphan enrollments", "SELECT COUNT(*) n FROM enrollments e LEFT JOIN users u ON u.id = e.user_id WHERE u.id IS NULL", 1, "enrollment of a user that does not exist"),
    ("orphan submissions (user)", "SELECT COUNT(*) n FROM submissions s LEFT JOIN users u ON u.id = s.user_id WHERE u.id IS NULL", 1, "homework of a user that does not exist"),
    ("orphan submissions (assignment)", "SELECT COUNT(*) n FROM submissions s LEFT JOIN assignments a ON a.id = s.assignment_id WHERE a.id IS NULL", 1, "homework for an assignment that does not exist"),
    ("orphan bookings", "SELECT COUNT(*) n FROM bookings b LEFT JOIN slots s ON s.id = b.slot_id WHERE s.id IS NULL", 1, "booking of a slot that does not exist"),
    ("overbooked slots", "SELECT COUNT(*) n FROM slots s WHERE (SELECT COUNT(*) FROM bookings b WHERE b.slot_id = s.id AND COALESCE(b.status,'booked') = 'booked') > COALESCE(s.capacity,1)", 1, "more active bookings than places"),
    ("slot counter drift", "SELECT COUNT(*) n FROM slots s WHERE COALESCE(s.booked,0) <> (SELECT COUNT(*) FROM bookings b WHERE b.slot_id = s.id AND COALESCE(b.status,'booked') = 'booked')", 0, "slots.booked differs from the active bookings (display only; the booking rule counts bookings)"),
    ("orphan certificates", "SELECT COUNT(*) n FROM certificates c LEFT JOIN users u ON u.id = c.user_id WHERE u.id IS NULL", 0, "certificate of a deleted account (kept on purpose: certificates stay verifiable)"),
    ("orphan exam results", "SELECT COUNT(*) n FROM exams x LEFT JOIN users u ON u.id = x.user_id WHERE u.id IS NULL", 1, "exam result of a user that does not exist"),
    ("orphan messages", "SELECT COUNT(*) n FROM messages m LEFT JOIN users u ON u.id = m.user_id WHERE u.id IS NULL", 1, "message thread of a user that does not exist"),
    ("orphan points", "SELECT COUNT(*) n FROM points p LEFT JOIN users u ON u.id = p.user_id WHERE u.id IS NULL", 1, "points of a user that does not exist"),
    ("orphan downloads", "SELECT COUNT(*) n FROM downloads d LEFT JOIN files f ON f.id = d.file_id WHERE f.id IS NULL", 0, "download counter of a removed file (harmless)"),
    ("orphan learn progress", "SELECT COUNT(*) n FROM learn_progress l LEFT JOIN users u ON u.id = l.user_id WHERE u.id IS NULL", 1, "learning progress of a user that does not exist"),
    ("orphan shop orders", "SELECT COUNT(*) n FROM shop_orders o LEFT JOIN users u ON u.id = o.user_id WHERE u.id IS NULL", 0, "order of a deleted account (kept for the accounts)"),
    ("orphan pdf grants", "SELECT COUNT(*) n FROM pdf_grants g LEFT JOIN users u ON u.id = g.user_id WHERE u.id IS NULL", 1, "PDF right of a user that does not exist"),
    ("trainer link to a non-trainer", "SELECT COUNT(*) n FROM users s LEFT JOIN users t ON t.id = s.trainer_id WHERE s.trainer_id IS NOT NULL AND (t.id IS NULL OR t.role NOT IN ('trainer','admin'))", 1, "student assigned to a trainer account that is missing or not a trainer"),
    ("duplicate e-mails", "SELECT COUNT(*) n FROM (SELECT lower(email) e FROM users WHERE email IS NOT NULL AND email <> '' GROUP BY lower(email) HAVING COUNT(*) > 1)", 1, "two accounts with the same e-mail"),
    ("duplicate Google accounts", "SELECT COUNT(*) n FROM (SELECT google_sub FROM users WHERE google_sub IS NOT NULL AND google_sub <> '' GROUP BY google_sub HAVING COUNT(*) > 1)", 1, "two accounts linked to the same Google account"),
    ("students with two active enrollments", "SELECT COUNT(*) n FROM (SELECT user_id FROM enrollments WHERE status = 'active' GROUP BY user_id HAVING COUNT(*) > 1)", 0, "more than one active plan (the newest one counts)"),
    ("enrollment ends before it starts", "SELECT COUNT(*) n FROM enrollments WHERE end IS NOT NULL AND end <> '' AND end < start", 1, "impossible dates"),
    ("enrollment levels not JSON", "SELECT COUNT(*) n FROM enrollments WHERE json_valid(levels) = 0", 1, "levels must be a JSON list"),
    ("learn progress not JSON", "SELECT COUNT(*) n FROM learn_progress WHERE json_valid(data) = 0", 1, "unreadable progress"),
    ("book progress not JSON", "SELECT COUNT(*) n FROM book_progress WHERE json_valid(data) = 0", 1, "unreadable book progress"),
    ("book progress rows", "SELECT COUNT(*) n FROM book_progress", 0, "licence × book copies (information)"),
    ("open exam attempts", "SELECT COUNT(*) n FROM exam_attempts WHERE submitted IS NULL", 0, "attempts not handed in (information; running now = deadline in the future)"),
    ("exam attempts running now", "SELECT COUNT(*) n FROM exam_attempts WHERE submitted IS NULL AND deadline > strftime('%Y-%m-%dT%H:%M:%fZ','now')", 0, "students inside a level exam right now: do not deploy while > 0"),
    ("exam attempts of unknown users", "SELECT COUNT(*) n FROM exam_attempts a LEFT JOIN users u ON u.id = a.user_id WHERE u.id IS NULL", 1, "attempt of a user that does not exist"),
    ("two open attempts for one level", "SELECT COUNT(*) n FROM (SELECT user_id, level FROM exam_attempts WHERE submitted IS NULL GROUP BY user_id, level HAVING COUNT(*) > 1)", 1, "EX-08: one open attempt per student and level"),
    ("e-mail tokens past expiry, unused", "SELECT COUNT(*) n FROM email_tokens WHERE used IS NULL AND expires < strftime('%Y-%m-%dT%H:%M:%fZ','now')", 0, "stale links (they are refused; cleanup only)"),
    ("arcade runs of unknown users", "SELECT COUNT(*) n FROM arcade_runs r LEFT JOIN users u ON u.id = r.user_id WHERE u.id IS NULL", 1, "game run of a user that does not exist"),
    ("users", "SELECT COUNT(*) n FROM users", 0, "accounts (information)"),
    ("active enrollments", "SELECT COUNT(*) n FROM enrollments WHERE status = 'active'", 0, "information"),
]


def run(sql, remote, plat=PLAT):
    if not sql.lstrip().upper().startswith("SELECT"): raise SystemExit("refused: only SELECT statements")
    cmd = ["npx", "wrangler@4.176.0", "d1", "execute", "dabei", "--json", "--command", sql, "--remote" if remote else "--local"]
    r = subprocess.run(cmd, cwd=plat, capture_output=True, text=True)
    if r.returncode:
        msg = (r.stdout + r.stderr)
        if "no such table" in msg: return None
        raise RuntimeError(msg.strip().splitlines()[-1][:200] if msg.strip() else "wrangler failed")
    return json.loads(r.stdout)[0]["results"]


def main():
    ap = argparse.ArgumentParser(); g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--local", action="store_true"); g.add_argument("--remote", action="store_true"); ap.add_argument("--out", default=None)
    ap.add_argument("--plat", default=PLAT, help="10_platform folder whose .wrangler/state is the local copy (with --local)")
    a = ap.parse_args(); tgt = "production" if a.remote else "local"; out = a.out or os.path.join(HERE, "..", "..", "docs", "audit", "evidence")
    os.makedirs(out, exist_ok=True); rows, bad = [("check", "rows", "must_be_0", "result", "meaning")], 0
    for name, sql, must, meaning in CHECKS:
        try:
            r = run(sql, a.remote, a.plat); n = "table not created yet" if r is None else r[0]["n"]
        except Exception as e:
            n = "error: " + str(e)
        res = "ok" if (not must or n == 0 or n == "table not created yet") else "FAIL"
        if res == "FAIL": bad += 1
        rows.append((name, str(n), "yes" if must else "no", res, meaning)); print(f"{res:4} {name}: {n}")
    p = os.path.join(out, f"db_integrity_{tgt}.tsv"); open(p, "w").write("\n".join("\t".join(r) for r in rows) + "\n")
    print(f"{len(CHECKS)} checks on {tgt}, {bad} failed → {p}"); sys.exit(1 if bad else 0)


if __name__ == "__main__": main()
