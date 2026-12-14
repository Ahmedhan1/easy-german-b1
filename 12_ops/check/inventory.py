#!/usr/bin/env python3
"""System inventory, generated from the code (not written by hand), and the route coverage matrix.

  python3 12_ops/check/inventory.py            -> docs/audit/FULL_SYSTEM_INVENTORY.md + docs/audit/ROUTE_COVERAGE_MATRIX.csv
  python3 12_ops/check/inventory.py --check    -> exit 1 if a route has no test that names it (prints them)

Sources: 10_platform/public/_worker.js (site API), 10_platform/public/**.html (pages), app/app.js (student views),
admin/index.html (admin views), 05_digital/scale/src/worker.js (books Worker), schema.sql + migrations + CREATE TABLE in
the workers (D1 tables), wrangler.toml files (bindings), .github/workflows (pipelines), 10_platform/tests (which test names
which route). Results of the sweeps (apisweep / pagesweep) are joined from docs/audit/evidence/*.tsv when present.
"""
import csv, os, re, sys, glob, json
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = lambda *a: os.path.join(ROOT, *a)
rd = lambda p: open(p, encoding="utf-8", errors="ignore").read()
W = rd(P("10_platform/public/_worker.js")); BW = rd(P("05_digital/scale/src/worker.js"))
TESTS = {os.path.basename(f): rd(f) for f in glob.glob(P("10_platform/tests/*.*js"))}
# the five QA journey suites and the read-only production check (qa/) count as tests too
TESTS.update({"qa/" + os.path.relpath(f, P("qa")): rd(f) for f in glob.glob(P("qa/suites/*.js")) + glob.glob(P("qa/prod/*.js"))})

def tests_naming(*needles):
    return sorted(n for n, s in TESTS.items() if any(x in s for x in needles))

def methods_on(line):
    m = sorted(set(re.findall(r'Mth === "([A-Z]+)"', line)))
    return "/".join(m) if m else "any"

# ---- site API -------------------------------------------------------------------------------------------------------
api = {}
for ln in W.split("\n"):
    for r in re.findall(r'p === "(/api/[^"]+)"', ln):
        api.setdefault(r, set()).add(methods_on(ln))
    for r in re.findall(r'p\.startsWith\("(/api/[^"]+)"\)', ln):
        api.setdefault(r + "*", set()).add(methods_on(ln))
# sub-routes of prefix handlers: p === "/api/ai/assess" inside an /api/ai/ block are already exact; regex routes:
for r in re.findall(r"/\^\\/api\\/([\w\\/-]+?)(?:\\/\(|\$)", W):
    api.setdefault("/api/" + r.replace("\\/", "/") + "/:id", set()).add("any")
# ---- pages ----------------------------------------------------------------------------------------------------------
pages = []
for f in sorted(glob.glob(P("10_platform/public/**/*.html"), recursive=True)):
    rel = "/" + os.path.relpath(f, P("10_platform/public")).replace("index.html", "")
    pages.append(rel)
# ---- student and admin views ----------------------------------------------------------------------------------------
A = rd(P("10_platform/public/app/app.js"))
i = A.index("const views = {"); body = A[i:i + 400000]
views = set(re.findall(r"\n    (?:async )?(\w+)\s*\([^)]{0,20}\)\s*\{", body)) | set(re.findall(r"views\.(\w+) = ", A))
LJ = rd(P("10_platform/public/app/learn.js")); j = max(LJ.find("views: {"), LJ.find("views = {"))
if j >= 0: views |= set(re.findall(r"\n\s{4,6}(?:async )?(\w+)\([^)]{0,12}\) \{", LJ[j:]))
views = sorted(v for v in views if v not in ("if", "for", "while", "switch", "catch", "function"))
AD = rd(P("10_platform/public/admin/index.html"))
aviews = sorted(set(re.findall(r'data-v="([\w-]+)"', AD)))
# ---- books Worker ---------------------------------------------------------------------------------------------------
broutes = sorted(set(re.findall(r'p === "(/[^"]*)"', BW)) | {x + "*" for x in re.findall(r'p\.startsWith\("(/[^"]*)"\)', BW)})
# ---- D1 tables ------------------------------------------------------------------------------------------------------
sql = rd(P("10_platform/schema.sql")) + "".join(rd(f) for f in sorted(glob.glob(P("10_platform/migrations/*.sql")))) + W + BW
tables = sorted(set(re.findall(r"CREATE TABLE IF NOT EXISTS (\w+)|CREATE TABLE (\w+)", sql)))
tables = sorted({a or b for a, b in tables})
def tcols(t):
    m = re.search(r"CREATE TABLE (?:IF NOT EXISTS )?" + t + r"\s*\((.*?)\);?\s*(?:\n|\"|')", sql, re.S)
    return len(re.findall(r",", m.group(1))) + 1 if m else "?"
idx = sorted(set(re.findall(r"CREATE (?:UNIQUE )?INDEX (?:IF NOT EXISTS )?(\w+) ON (\w+)", sql)))
# ---- bindings, workflows, content -----------------------------------------------------------------------------------
def bindings(p):
    s = rd(p); return re.findall(r'binding\s*=\s*"(\w+)"', s)
wf = []
for f in sorted(glob.glob(P(".github/workflows/*.yml"))):
    s = rd(f); n = re.search(r"^name:\s*(.+)$", s, re.M)
    wf.append((os.path.basename(f), n.group(1).strip() if n else "", ", ".join(sorted(set(re.findall(r"^\s{2}(workflow_dispatch|workflow_call|push|schedule|pull_request):", s, re.M))))))
learn = sorted(os.path.relpath(f, P("10_platform/public")) for f in glob.glob(P("10_platform/public/learn/**/*.json"), recursive=True))

# ---- sweep results (optional) ---------------------------------------------------------------------------------------
def load_tsv(name):
    f = P("docs/audit/evidence", name)
    if not os.path.exists(f): return {}
    out = {}
    for row in csv.reader(open(f, encoding="utf-8"), delimiter="\t"):
        if row and not row[0].startswith("#"): out.setdefault(row[0], []).append(row[1:])
    return out
AS, PS = load_tsv("apisweep.tsv"), load_tsv("pagesweep.tsv")

rows = []
for r in sorted(api):
    base = r.rstrip("*").replace("/:id", "")
    t = tests_naming(base)
    sw = AS.get(r.rstrip("*"), [])
    rows.append(["site API", r, "/".join(sorted(api[r])), "yes", ", ".join(t) or "—", "apisweep: " + ("; ".join(" ".join(x) for x in sw) if sw else "not swept"), "yes" if (t or sw) else "NO"])
SITEMAP = {re.sub(r'^https://dabeideutsch\.com', '', u) for u in re.findall(r'<loc>([^<]+)</loc>', rd(P('10_platform/public/sitemap.xml')))}
for pg in pages:
    t = tests_naming(pg if pg != "/" else "L + '/'", pg.rstrip("/") + "'", pg.rstrip("/") + "/") if pg != "/" else tests_naming("L + '/'", "BASE + '/'", "+ '/')")
    sw = PS.get(pg, [])
    if pg in SITEMAP: t = t + ["qa/prod/readonly.js (opens every sitemap page, desktop + phone, axe, links)", "lang_crawl.js (crawls every page and language)"]
    rows.append(["site page", pg, "GET", "yes", ", ".join(t) or "—", "pagesweep: " + ("; ".join(" ".join(x) for x in sw) if sw else "not swept"), "yes" if (t or sw) else "NO"])
for v in views:
    t = tests_naming("#" + v + "'", "#" + v + "`", "#" + v + "\"", "'" + v + "'")
    sw = PS.get("/app/#" + v, [])
    rows.append(["student view", "/app/#" + v, "GET", "yes", ", ".join(t) or "—", "pagesweep: " + ("; ".join(" ".join(x) for x in sw) if sw else "not swept"), "yes" if (t or sw) else "NO"])
for v in aviews:
    t = tests_naming('data-v="' + v + '"', "#" + v + "'", "'" + v + "'")
    sw = PS.get("/admin/#" + v, [])
    rows.append(["admin view", "/admin/#" + v, "GET", "yes", ", ".join(t) or "—", "pagesweep: " + ("; ".join(" ".join(x) for x in sw) if sw else "not swept"), "yes" if (t or sw) else "NO"])
for r in broutes:
    t = tests_naming(r.rstrip("*")) if len(r) > 1 else tests_naming("BK + '/'")
    sw = AS.get("books 127.0.0.1:8797" + r.rstrip("*"), [])
    rows.append(["books Worker", r, "any", "yes", ", ".join(t) or "—", ("apisweep: " + "; ".join(" ".join(x) for x in sw)) if sw else "", "yes" if (t or sw) else "NO"])

if "--check" in sys.argv:
    miss = [r for r in rows if r[-1] == "NO"]
    for r in miss: print("untested:", r[0], r[1])
    sys.exit(1 if miss else 0)

with open(P("docs/audit/ROUTE_COVERAGE_MATRIX.csv"), "w", encoding="utf-8", newline="") as f:
    w = csv.writer(f, lineterminator="\n")
    w.writerow(["kind", "route", "methods", "discovered", "tests that exercise it (10_platform/tests)", "sweep result", "tested"])
    w.writerows(rows)

cnt = lambda k: sum(1 for r in rows if r[0] == k)
untested = [r for r in rows if r[-1] == "NO"]
md = [f"# Full system inventory (generated by `12_ops/check/inventory.py`, do not edit by hand)", "",
      "Everything below is read from the code. Re-run the script after a change. Route-by-route test coverage: ROUTE_COVERAGE_MATRIX.csv.", "",
      "## 1. Applications", "",
      "| Application | Code | Runs on | Hosts |", "|---|---|---|---|",
      "| Website + student app + admin | `10_platform/public` (static) + `_worker.js` (API, gated content) | Cloudflare Pages `dabeideutsch` (advanced mode) | dabeideutsch.com |",
      "| Interactive books | `05_digital/scale/src/worker.js` + book app from KV | Cloudflare Worker `easygerman-a1` (+ Pages `easydeutsch` for static files) | books.dabeideutsch.com, easygerman.eu.org |",
      "| Self-host fallback | `12_ops/selfhost` (Miniflare) | own server, not in use | — |", "",
      "## 2. Counts", "",
      f"| Item | Count |", "|---|---|",
      f"| Site API routes (exact + prefix + pattern) | {cnt('site API')} |",
      f"| Static pages | {cnt('site page')} |",
      f"| Student app views (`/app/#…`) | {cnt('student view')} |",
      f"| Admin views (`/admin/#…`) | {cnt('admin view')} |",
      f"| Books Worker routes | {cnt('books Worker')} |",
      f"| D1 tables | {len(tables)} |", f"| D1 indexes | {len(idx)} |",
      f"| Learning content files (`public/learn`) | {len(learn)} |",
      f"| CI/CD workflows | {len(wf)} |", f"| Test files (`10_platform/tests`) | {len(TESTS)} |",
      f"| **Routes no test names** | **{len(untested)}** |", "",
      "## 3. User roles", "",
      "| Role | How it is identified | Where enforced |", "|---|---|---|",
      "| Visitor | no cookie | public pages; `/api/config`, `/api/lead`, `/api/placement`, `/api/trial` |",
      "| Student (free / trial) | `dds` session cookie, no active enrolment | `userSession()`; content buckets refuse paid files |",
      "| Student (paid) | `dds` + active `enrollments` row (levels, until, grace) | `enrollment()`, `pkgEnt()`, content gate, exam attempts |",
      "| Preview account | flagged user | read-only, refused on writes (e.g. shadow hand-in) |",
      "| Trainer | `dda` admin cookie, role trainer | `mineOnly` / `canSee`, `trainer_perms` |",
      "| Admin | `dda` admin cookie, role admin (or ADMIN_PASSWORD) | admin routes |",
      "| Book licence holder | licence key in KV `LIC` (books Worker), devices | `/api/activate`, `/api/check`, SSO from the platform |", "",
      "## 4. Bindings and Cloudflare services", "",
      f"- Site: {', '.join(bindings(P('10_platform/wrangler.toml')))} (D1 `dabei`, R2 `dabei-uploads`, KV licences); Turnstile, Web Analytics; Email (Resend/Brevo/Cloudflare, mocked in tests); AI providers (free tiers, mocked in tests).",
      f"- Books Worker: {', '.join(bindings(P('05_digital/scale/wrangler.toml')))} (same D1 as `PDB`, KV `BOOKS` with the book apps and audio, KV `LIC`).", "",
      "## 5. D1 tables", "", "| Table | Columns (approx.) | Indexes |", "|---|---|---|"]
for t in tables:
    md.append(f"| `{t}` | {tcols(t)} | {', '.join(n for n, tb in idx if tb == t) or '—'} |")
md += ["", "## 6. Site API routes", "", "| Route | Methods | Tests that name it |", "|---|---|---|"]
md += [f"| `{r[1]}` | {r[2]} | {r[4]} |" for r in rows if r[0] == "site API"]
md += ["", "## 7. Pages and views", "", "| Kind | Route | Tests that name it |", "|---|---|---|"]
md += [f"| {r[0]} | `{r[1]}` | {r[4]} |" for r in rows if r[0] in ("site page", "student view", "admin view")]
md += ["", "## 8. Books Worker routes", "", "| Route | Tests |", "|---|---|"]
md += [f"| `{r[1]}` | {r[4]} |" for r in rows if r[0] == "books Worker"]
md += ["", "## 9. Learning content files", ""] + [f"- `{x}`" for x in learn]
md += ["", "## 10. Workflows", "", "| File | Name | Triggers |", "|---|---|---|"] + [f"| `{a}` | {b} | {c} |" for a, b, c in wf]
md += ["", "## 11. Routes no test names", ""] + ([f"- {r[0]} `{r[1]}`" for r in untested] or ["none"])
open(P("docs/audit/FULL_SYSTEM_INVENTORY.md"), "w", encoding="utf-8").write("\n".join(md) + "\n")
print(f"api {cnt('site API')} pages {cnt('site page')} views {cnt('student view')} admin {cnt('admin view')} books {cnt('books Worker')} tables {len(tables)} untested {len(untested)}")
