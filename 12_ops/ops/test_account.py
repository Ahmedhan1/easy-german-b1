#!/usr/bin/env python3
"""One test student in PRODUCTION (the owner asked for it on 2026-12-05), for checking the signed-in pages live.

  CLOUDFLARE_API_TOKEN=… python3 test_account.py <email> <password hash "salt:pbkdf2"> [label]

  label (optional, one word, e.g. "Demo"): a second account for the marketing team (screen recordings); default "QA".

- Only this one account is touched: created if missing, otherwise its password, status and enrolment are refreshed.
  No other user, licence or progress is read or changed.
- The password itself is never passed here, only its hash (made like the platform makes it: PBKDF2-SHA256, 20 000 rounds).
- Enrolled in A1–B2 for one year; a books licence (note "dabei:user:<id>", all 23 books, 3 devices) in the licence store,
  exactly as the admin's «enrol» button does. The admin can pause or delete it like any student."""
import json, os, secrets, subprocess, sys, datetime

EMAIL, HASH = sys.argv[1].strip().lower(), sys.argv[2].strip()
LABEL = (sys.argv[3] if len(sys.argv) > 3 else "QA").strip()
assert LABEL.isalnum() and len(LABEL) <= 20, "label: one word, letters/digits"
FIRST, LAST = ("dabei", "Demo") if LABEL != "QA" else ("QA", "Test")
assert "@" in EMAIL and ":" in HASH and len(HASH) > 40, "usage: test_account.py <email> <salt:hash>"
LIC_NS = "17a4d70090de4f6ebdebd0bcf622b5d2"
PLAT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "10_platform")
WR = ["npx", "--yes", "wrangler@4.176.0"]
WHERE = os.environ.get("WHERE", "--remote")   # WHERE=--local to try it on the local copy
LEVELS = ["A1", "A2", "B1", "B2"]
BANDS = [*range(1, 17), *range(21, 28)]
q = lambda s: "'" + str(s).replace("'", "''") + "'"


def d1(sql):
    r = subprocess.run(WR + ["d1", "execute", "dabei", WHERE, "--json", "--command", sql], cwd=PLAT, capture_output=True, text=True)
    if r.returncode: sys.exit("D1 failed: " + r.stderr[-800:])
    return json.loads(r.stdout)[0]["results"]


now = datetime.datetime.now(datetime.timezone.utc).isoformat().replace("+00:00", "Z")
end = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(days=365)).isoformat().replace("+00:00", "Z")
row = d1(f"SELECT id, role, lic_key FROM users WHERE email = {q(EMAIL)}")
if row and row[0]["role"] != "student": sys.exit("this e-mail belongs to a non-student account – not touched")
if not row:
    d1(f"""INSERT INTO users (created, role, name, email, pass, status, lang, email_verified, first_name, last_name, birth_date, birth_place, country, city, note)
           VALUES ({q(now)}, 'student', {q(FIRST + ' ' + LAST)}, {q(EMAIL)}, {q(HASH)}, 'active', 'ar', 1, {q(FIRST)}, {q(LAST)}, '2000-01-01', 'Kairo', 'Egypt', 'Cairo',
           {q('dabei: ' + LABEL + ' account (owner approved 2026-12-05)')})""")
    row = d1(f"SELECT id, role, lic_key FROM users WHERE email = {q(EMAIL)}")
else:
    d1(f"UPDATE users SET pass = {q(HASH)}, status = 'active', pw_changed = NULL WHERE id = {row[0]['id']}")
uid, lic = row[0]["id"], row[0]["lic_key"]
d1(f"UPDATE enrollments SET status = 'ended' WHERE user_id = {uid} AND status = 'active'")
d1(f"""INSERT INTO enrollments (user_id, created, package, levels, current_level, start, end, sessions_total)
       VALUES ({uid}, {q(now)}, {q(LABEL + ' account')}, {q(json.dumps(LEVELS))}, 'A1', {q(now)}, {q(end)}, 12)""")
if not lic:
    alpha = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
    lic = "-".join("".join(secrets.choice(alpha) for _ in range(4)) for _ in range(4))
    d1(f"UPDATE users SET lic_key = {q(lic)} WHERE id = {uid}")
value = json.dumps({"key": lic, "name": FIRST + " " + LAST, "email": EMAIL, "note": f"dabei:user:{uid}", "books": BANDS, "maxDevices": 3,
                    "expires": end, "active": True, "created": now, "devices": []})
import tempfile
with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as f: f.write(value)
r = subprocess.run(WR + ["kv", "key", "put", "lic:" + lic, "--path", f.name, "--namespace-id", LIC_NS, WHERE], cwd=PLAT, capture_output=True, text=True)
os.unlink(f.name)
if r.returncode: sys.exit("licence write failed: " + r.stderr[-500:])
print(f"test account ready: user {uid}, levels {LEVELS}, books licence for {len(BANDS)} books until {end[:10]}")
