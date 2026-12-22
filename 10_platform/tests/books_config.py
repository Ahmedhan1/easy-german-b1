"""The books Worker keeps its bindings: run from 10_platform: python3 tests/books_config.py   (no server)
A key written below a [table] header in wrangler.toml belongs to that table; the Worker then deploys without its databases
and every sign-in on the books site fails. This reads the file the way wrangler does and checks what the Worker uses."""
import pathlib, sys, tomllib
c = tomllib.loads((pathlib.Path(__file__).resolve().parents[2] / "05_digital/scale/wrangler.toml").read_text())
kv = {b["binding"] for b in c.get("kv_namespaces", [])}; d1 = {b["binding"] for b in c.get("d1_databases", [])}
t = [("KV BOOKS and LIC are bound", kv == {"BOOKS", "LIC"}), ("D1 PDB is bound", d1 == {"PDB"}), ("static files directory is set", c.get("assets", {}).get("directory") == "./dist"),
     ("the canonical host and the main site are set", {"CANONICAL_HOST", "MAIN_URL"} <= set(c.get("vars", {}))), ("[triggers] holds only the schedule", set(c.get("triggers", {})) <= {"crons"})]
for n, ok in t: print("PASS" if ok else "FAIL", n)
f = sum(not ok for _, ok in t); print(f"\n{len(t) - f} passed, {f} failed"); sys.exit(1 if f else 0)
