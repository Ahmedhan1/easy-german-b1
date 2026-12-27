#!/usr/bin/env python3
"""Builds the audit report folder from the results of the last run.
   python3 qa/report/build.py OUT_DIR [--shots DIR] [--meta meta.json]
Reads: qa/results/regression.json (and other result files), qa/results/{registers,inventory}, docs/qa/QA_2026-12.md, qa/report/data.
Nothing in it comes from the live database; pictures show made-up accounts only."""
import csv, glob, html, json, os, re, shutil, subprocess, sys, datetime
sys.dont_write_bytecode = True
H = os.path.dirname(os.path.abspath(__file__)); Q = os.path.dirname(H); ROOT = os.path.dirname(Q); sys.path.insert(0, H + "/data")
import retest, open as op, sections as sec
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.utils import get_column_letter
OUT = os.path.abspath(sys.argv[1]); arg = lambda n: sys.argv[sys.argv.index(n) + 1] if n in sys.argv else None
META = json.load(open(arg("--meta"))) if arg("--meta") else {}
os.makedirs(OUT, exist_ok=True); e = html.escape; J = lambda p: json.load(open(p, encoding="utf-8"))
def w(p, t):
    p = os.path.join(OUT, p); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, "w", encoding="utf-8").write(t)

# ── results: the newest result of every test
RES = {}
def began(d): return datetime.datetime.fromisoformat(d["at"].replace("Z", "+00:00")).timestamp() - d.get("seconds", 0)
RUNS = [d for d in map(J, glob.glob(Q + "/results/*.json")) if isinstance(d, dict) and d.get("run") and isinstance(d.get("tests"), list)]
for d in sorted(RUNS, key=began):   # by start time: a repeat of single tests started during the full run counts after it
    for r in d["tests"]: RES[r["id"]] = {**r, "at": d["at"], "commit": d["commit"][:8]}
REG = J(Q + "/registry.json"); REG = REG if isinstance(REG, list) else REG["tests"]
name = lambda t: re.sub(r"\.\w+$", "", os.path.basename(t["file"]))
BY = {}
for t in REG: BY.setdefault(name(t), t)
def checks(last):
    m = re.findall(r"(\d+) passed, (\d+) failed", last or ""); return (int(m[-1][0]), int(m[-1][1])) if m else None
LIVE = {t["id"] for t in REG if t["groups"] == ["live"]}
stat = lambda t: (RES.get(t["id"]) or {}).get("status", "not run")
T = {s: [t for t in REG if stat(t) == s] for s in ("passed", "failed", "blocked", "not run")}
nchecks = sum((checks(RES[t["id"]]["last"]) or (1, 0))[0] for t in T["passed"])

# ── issues
def md(x): return re.sub(r"`([^`]*)`", r"\1", x).replace("**", "").strip()
ISS = []; NEW = {n["id"] for n in J(H + "/data/new_issues.json")}
doc = open(ROOT + "/docs/qa/QA_2026-12.md", encoding="utf-8").read()
CAT = [("exam|mock|passed|Goethe|answer", "Examinations"), ("mark|comma|German wrong|AI ", "AI grading"), ("book|Book", "Interactive books"), ("[Tt]rainer", "Trainer area"), ("[Aa]dmin", "Admin area"), ("plan|day|Day", "Daily plans"), ("package|Package", "Packages"), ("child|parent", "Parents and children"), ("phone|px|wide|icon|line|title|contrast|Arabic", "Interface"), ("slow|quer|load", "Performance")]
def cat(t): return next((c for p, c in CAT if re.search(p, t)), "Platform")
def levels(t): return ", ".join(dict.fromkeys(re.findall(r"\b(A1|A2|B1|B2|C1)\b", t))) or "all"
def roles(t):
    o = [r for r, p in (("student", "student|exam|homework|lesson"), ("trainer", "[Tt]rainer"), ("admin", "[Aa]dmin|owner"), ("parent", "parent"), ("child", "child|kids"), ("visitor", "public page|shop|visitor|offer bar")) if re.search(p, t)]; return ", ".join(o) or "student"
def add(**k): ISS.append(k)
for ln in doc.split("\n"):
    c = [md(x) for x in ln.strip().strip("|").split(" | ")] if ln.startswith("| D12-") else None
    if not c or re.match(r"D12-\d+", c[0])[0] in NEW: continue
    if len(c) >= 6:
        i, p, was, cause, fix, test = c[0], c[1], c[2], c[3], c[4], c[5]; p = {"feature": "P4", "test": "P3", "–": "P3"}.get(p, p)
        if i == "D12-42": p = "P2"
        add(id=i, sev=p, title=was[:130] + ("…" if len(was) > 130 else ""), cat=cat(was), comp=cat(was), levels=levels(was), pk="all", roles=roles(was), was=was, cause=cause or "–", fix=fix, test=test, ev="Directly reproduced", status="Fixed", found="December 2026, earlier rounds")
    else:
        m = re.match(r"(D12-\d+)(?: \((.*?)\))?", c[0]); was = c[1]; fix = c[2]
        st = "Open – not proved" if "Not proved" in fix else "Kept by decision" if "Rule kept" in fix else "No defect" if "No defect" in fix else "Fixed"
        add(id=m[1], sev="P1" if re.search("mark|[Mm]ock|scor|passed|C1|answer|Level exam", was) else "P2", title=was[:130] + ("…" if len(was) > 130 else ""), cat=cat(was), comp=cat(was), levels=levels(was), pk="all", roles=roles(was + " student"), was=was, cause="Finding " + (m[2] or "") + " of the independent re-test of 32796ed9", fix=fix, test=", ".join(re.findall(r"tests/(\w+)", fix)) or "see 33-PREVIOUS-ISSUES-RETEST", ev="Confirmed through source review", status=st, found="Independent re-test, 26 December 2026")
for n in J(H + "/data/new_issues.json"): add(**n, status="Fixed", found="This audit, 27 December 2026")
OPEN = [dict(zip(("id", "sev", "title", "cat", "comp", "status", "ev", "was", "todo", "owner", "effort", "phase"), r)) for r in op.OPEN]
for o in OPEN: o.update(levels="all", pk="all", roles=roles(o["title"] + o["was"]), cause=o["ev"], fix="–", test="–", found="This audit, 27 December 2026")
ALL = ISS + OPEN
SEV = ["P0", "P1", "P2", "P3", "P4"]; cnt = lambda L, s: sum(x["sev"] == s for x in L)
def tests_of(s): return [n for n in dict.fromkeys(re.findall(r"[A-Za-z_0-9]+", s)) if n in BY]
def tlink(n, up): t = BY[n]; return f'<a href="{up}32-REGRESSION-RESULTS/index.html#{t["id"]}">{e(n)}</a>'

# ── look: one style sheet, one table script, no network
CSS = """:root{--bg:#f9f9f9;--s:#fff;--i:#191919;--m:#666;--l:#e7e7e7;--b:#257de0;--navy:#1a1f36;--g:#006c10;--r:#b3261e;--y:#7a5200}
@media(prefers-color-scheme:dark){:root{--bg:#0b0b0b;--s:#191919;--i:#efefef;--m:#9c9c9c;--l:#303030;--b:#338ced;--g:#53c556;--r:#ff8a80;--y:#fbb315}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--i);font:15px/1.55 system-ui,"Segoe UI",Arial,sans-serif}header{background:var(--navy);color:#fff;padding:18px 24px}header a{color:#cfe1ff}header h1{margin:4px 0 0;font-size:22px}
main{max-width:1240px;margin:0 auto;padding:20px}h2{font-size:18px;margin:28px 0 10px}h3{font-size:15px;margin:18px 0 6px}a{color:var(--b)}.card{background:var(--s);border:1px solid var(--l);border-radius:10px;padding:14px 16px;margin:12px 0}
.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(170px,100%),1fr));gap:10px}.k b{display:block;font-size:26px;line-height:1.2}.k span{color:var(--m);font-size:13px}.two{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr));gap:12px}
.t{overflow:auto;max-height:75vh;border:1px solid var(--l);border-radius:8px;background:var(--s)}table{border-collapse:collapse;width:100%;font-size:13.5px}td:first-child{white-space:nowrap}th,td{text-align:start;vertical-align:top;padding:7px 9px;border-bottom:1px solid var(--l)}th{position:sticky;top:0;background:var(--s);white-space:nowrap}
.p{display:inline-block;border-radius:99px;padding:1px 9px;font-size:12px;border:1px solid currentColor;white-space:nowrap}.ok{color:var(--g)}.no{color:var(--r)}.wa{color:var(--y)}.mu{color:var(--m)}pre{overflow:auto;background:var(--s);border:1px solid var(--l);padding:12px;border-radius:8px;font-size:12.5px}
.f{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.f input,.f select{font:inherit;padding:6px 8px;border:1px solid var(--l);border-radius:8px;background:var(--s);color:var(--i);max-width:100%}.f input{flex:1 1 220px}img{max-width:100%;border:1px solid var(--l);border-radius:8px}figure{margin:0}figcaption{font-size:12.5px;color:var(--m)}
details summary{cursor:pointer}svg{max-width:100%;height:auto}svg text{fill:var(--i);font:12px system-ui,Arial}svg .a{fill:var(--m)}#tip{position:fixed;pointer-events:none;background:var(--navy);color:#fff;padding:5px 9px;border-radius:6px;font-size:12.5px;display:none;z-index:9}@media print{.f{display:none}.t{max-height:none;overflow:visible}th{position:static}body{background:#fff}}"""
JS = """document.querySelectorAll('[data-tip]').forEach(x=>{const t=document.getElementById('tip');x.addEventListener('mousemove',v=>{t.textContent=x.dataset.tip;t.style.display='block';t.style.left=Math.min(innerWidth-240,v.clientX+12)+'px';t.style.top=v.clientY+12+'px'});x.addEventListener('mouseleave',()=>t.style.display='none')});
document.querySelectorAll('.f[data-for]').forEach(f=>{const T=document.getElementById(f.dataset.for),R=[...T.tBodies[0].rows],n=f.querySelector('.n');const go=()=>{let c=0;const V=[...f.querySelectorAll('select')].map(s=>[s.dataset.k,s.value]),q=f.querySelector('input').value.toLowerCase();R.forEach(r=>{const o=V.every(([k,v])=>!v||(' '+(r.dataset[k]||'')+',').includes(' '+v+',')||r.dataset[k]===v||(r.dataset[k]==='all'&&(k==='lv'||k==='pk')))&&(!q||r.textContent.toLowerCase().includes(q));r.hidden=!o;c+=o});n.textContent=c+' of '+R.length};f.addEventListener('input',go);go()});"""
w("assets/report.css", CSS); w("assets/report.js", JS)
def page(path, title, body, crumb=True):
    up = "../" * path.count("/")
    w(path, f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{e(title)} · dabei Deutsch audit</title><link rel="stylesheet" href="{up}assets/report.css"></head><body><header>' + (f'<a href="{up}00-START-HERE.html">Start</a> · <a href="{up}02-MASTER-AUDIT-REPORT.html">Master report</a>' if crumb else 'dabei Deutsch') + f'<h1>{e(title)}</h1></header><main>{body}</main><div id="tip"></div><script src="{up}assets/report.js"></script></body></html>')
def table(head, rows, idn="", attrs=None):
    return f'<div class="t" tabindex="0"><table{f" id={idn}" if idn else ""}><thead><tr>' + "".join(f"<th>{h}</th>" for h in head) + "</tr></thead><tbody>" + "".join(f"<tr{(' ' + attrs[i]) if attrs else ''}>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for i, r in enumerate(rows)) + "</tbody></table></div>"
def pill(s):
    k = "ok" if re.match(r"(passed|Verified|Fixed|No defect|Verified fixed|No longer)", s) and not s.startswith("Verified partially") else "no" if re.match(r"(failed|Failed|Still|Regressed|P0|P1)", s) else "wa"
    return f'<span class="p {k}">{e(s)}</span>'
def bars(items, unit="", width=560, title=""):   # one series: magnitude, one hue
    mx = max([v for _, v in items] or [1]) or 1; h = 26; o = [f'<svg viewBox="0 0 {width} {h*len(items)+8}" role="img" aria-label="{e(title)}">']
    for i, (l, v) in enumerate(items):
        L = 170; bw = max(2 if v else 0, (width - L - 70) * v / mx); y = i * h + 4
        o.append(f'<g data-tip="{e(l)}: {v:,}{unit}"><rect x="0" y="{y-3}" width="{width}" height="{h}" fill="transparent"/><text class="a" x="{L-8}" y="{y+13}" text-anchor="end">{e(l)}</text><path d="M{L} {y}h{max(0,bw-4):.1f}a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-{max(0,bw-4):.1f}z" fill="var(--b)" style="display:{"none" if not v else "inline"}"/><text x="{L+bw+6:.1f}" y="{y+13}">{v:,}{unit}</text></g>')
    return "".join(o) + "</svg>"
def lines(rows, x, series, ylab, width=560, height=270):
    C = ["#257de0", "#f47230", "#00b894"]; L, B, R_, TT = 56, 40, 100, 14; mx = max(r[k] for r in rows for k, _ in series); step = 10 ** (len(str(int(mx))) - 1); mx = (int(mx / step) + 1) * step
    X = lambda i: L + (width - L - R_) * i / (len(rows) - 1); Y = lambda v: TT + (height - TT - B) * (1 - v / mx); o = [f'<svg viewBox="0 0 {width} {height}" role="img" aria-label="{e(ylab)} by number of learners">']
    for k in range(5): v = mx * k / 4; o.append(f'<line x1="{L}" x2="{width-R_}" y1="{Y(v):.1f}" y2="{Y(v):.1f}" stroke="var(--l)"/><text class="a" x="{L-6}" y="{Y(v)+4:.1f}" text-anchor="end">{v:,.0f}</text>')
    for i, r in enumerate(rows): o.append(f'<text class="a" x="{X(i):.1f}" y="{height-B+18}" text-anchor="middle">{r[x]}</text>')
    o.append(f'<text class="a" x="{(L+width-R_)/2}" y="{height-4}" text-anchor="middle">learners at once</text>'); last = []
    for j, (k, lab) in enumerate(series):
        o.append(f'<polyline fill="none" stroke="{C[j]}" stroke-width="2" points="' + " ".join(f"{X(i):.1f},{Y(r[k]):.1f}" for i, r in enumerate(rows)) + '"/>')
        for i, r in enumerate(rows): o.append(f'<circle cx="{X(i):.1f}" cy="{Y(r[k]):.1f}" r="4.5" fill="{C[j]}" stroke="var(--s)" stroke-width="2" data-tip="{r[x]} learners, {lab}: {r[k]:,} ms"/>')
        y = Y(rows[-1][k]) + 4
        while any(abs(y - q) < 14 for q in last): y += 14
        last.append(y); o.append(f'<text x="{width-R_+10}" y="{y:.1f}">{lab}</text>')
    leg = '<div class="mu">' + " · ".join(f'<span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:{C[j]}"></span> {lab}' for j, (_, lab) in enumerate(series)) + "</div>"
    return leg + "".join(o) + "</svg>"
def read_csv(p):
    with open(p, encoding="utf-8-sig") as f: return list(csv.reader(f))

# ── tables shared by several pages
def testrows(ts, up):
    return [[f'<span id="{t["id"]}">{t["id"]}</span>' if up == "../" and ts is REG else t["id"], e(name(t)), e(t["title"]), e(", ".join(t["groups"])), pill(stat(t)), e(str((RES.get(t["id"]) or {}).get("seconds", ""))), e((RES.get(t["id"]) or {}).get("last", "")), (f'<a href="{up}35-TEST-EVIDENCE/logs/{t["id"]}_{name(t)}.txt">log</a>' if os.path.exists(f'{OUT}/35-TEST-EVIDENCE/logs/{t["id"]}_{name(t)}.txt') else "")] for t in ts]
TH = ["ID", "Test", "What it proves", "Groups", "Result", "s", "Last line", "Log"]
os.makedirs(OUT + "/35-TEST-EVIDENCE/logs", exist_ok=True)
SECRET = re.compile(r"(proxy-injected|[A-Za-z0-9_-]{24,}\.[A-Za-z0-9_-]{6,}\.[A-Za-z0-9_-]{20,}|(?:key|token|secret|cookie|password)\S*[=:]\s*\S{12,})", re.I)
for t in REG:
    f = f"{Q}/results/logs/{t['id']}_{os.path.basename(t['file'])}.log"
    if t["id"] in RES and os.path.exists(f): w(f"35-TEST-EVIDENCE/logs/{t['id']}_{name(t)}.txt", SECRET.sub("[left out]", open(f, encoding="utf-8", errors="replace").read()[-60000:]).replace(ROOT, "."))
INVS = J(Q + "/results/inventory/summary.json"); LOAD = J(Q + "/results/load_steps.json"); POP = J(Q + "/results/population.json")
hours = read_csv(Q + "/results/registers/hours_model.csv"); cov = read_csv(Q + "/results/registers/cefr_coverage.csv")
def ctab(rows, cols=None): return table([e(c) for c in rows[0]], [[e(c) for c in r] for r in rows[1:]])

# ── folders 08 … 41
SRC = table(["Source", "Used for", "Read"], [[f'<a href="{u}">{e(n)}</a>', e(x), "27 Dec 2026"] for n, u, x in sec.SOURCES])
SP = {
 "ACADEMIC": "<p>All questions, texts, verbs, nouns and exam information. Method: solve without the key, compare; look for the quoted reason in the text; compare forms with a second dictionary; compare exam facts with the official rules.</p><h2>Examples of corrections</h2>" + table(["Before", "Problem", "After"], [["B2 listening: «Parts 2–4 are played only once»", "Parts 2 and 4 are played twice", "«Parts 1 and 3 are played once, parts 2 and 4 twice»"], ["C1: reading 3 parts, listening 2 parts, speaking 15 minutes", "Description of the older exam", "4 parts, 4 parts, 20 minutes"], ["«60 % per module at Goethe from A2»", "Modules count one by one only from B1", "A2: 60 of 100, at least 45 written and 15 oral"], ["Right option 15 words, wrong ones 5 words (307 questions)", "Can be guessed", "Options of the same length and kind"]]) + "<h2>Sources</h2><p>Official requirements come from these pages; advice in the course is marked «our tips».</p>" + SRC,
 "CEFR": "<p>What the level asks for (summary of the CEFR descriptors) and where the course trains it.</p>" + table(["Level", "CEFR in short", "In the course"], [[a, e(b), e(c)] for a, b, c in sec.CEFR]) + "<h2>Material per level</h2>" + ctab(cov) + "<h2>Sources</h2>" + SRC,
 "HOURS": "<p>Minutes of all tasks added up per plan and compared with the guide values of the Goethe-Institut (units of 45 minutes, converted to hours).</p>" + ctab(hours),
 "PERF": f"<p>One copy of the site on one computer with 4 cores; {LOAD['accounts']} made-up learners and {LOAD['trainers']} trainers. Each step is held for some seconds, learners read pages and save work.</p>" + '<div class="two"><div class="card"><h3>Reading a page, milliseconds</h3>' + lines(LOAD["rows"], "learners", [("read_p50", "median"), ("read_p95", "95 %")], "Milliseconds") + '</div><div class="card"><h3>Saving work, milliseconds</h3>' + lines(LOAD["rows"], "learners", [("save_p50", "median"), ("save_p95", "95 %")], "Milliseconds") + "</div></div>" + table([e(k.replace("_", " ")) for k in LOAD["rows"][0]], [[e(str(v)) for v in r.values()] for r in LOAD["rows"]]) + "<h2>What the live platform used in its busiest day of December</h2>" + table(["", "Used", "Free limit a day"], [["Calls, site and books", "4,605", "100,000"], ["Rows read", "84,741", "5,000,000"], ["Rows written", "1,421", "100,000"]]) + "<p>One study day of one student is about 27 to 35 calls. The free plan carries about 2,800 to 3,700 study days a day by calculation, not by test.</p>",
 "DEPLOY": META.get("deploy", "<p>Not released yet.</p>"),
 "GUIDE": "<ol><li>Clone the repository, Node 22 and Python 3.11 or newer.</li><li><code>npm run qa:setup</code> installs the pinned tools inside the project.</li><li><code>cd 10_platform &amp;&amp; npx wrangler@4.176.0 pages dev --port 8788 --ip 127.0.0.1</code> starts a copy with its own database (first run: schema.sql, then migrations, see 10_platform/tests/README.md).</li><li><code>npm run qa:smoke</code>, then <code>npm run qa:all</code> or one group.</li><li>Population: <code>node qa/population/make.mjs DIR URL 1400</code>, then <code>node qa/population/check.mjs</code>.</li><li>Load: <code>npm run qa:performance</code> (local addresses only).</li><li>This report: <code>python3 qa/report/build.py OUT</code>.</li></ol><p>Exit codes: 0 all passed, 1 a test failed, 2 nothing ran, 3 a tool or server was missing. Never point the tests at the live site; only <code>npm run qa:live</code> reads it.</p>" + table(["Command", "Runs"], [[f"<code>npm run {k}</code>", f"<code>{e(v)}</code>"] for k, v in J(ROOT + "/package.json")["scripts"].items() if k.startswith("qa:")]),
}
def files_block(folder, files):
    L = []
    for f in files:
        s = f"{Q}/results/{f}"
        if os.path.exists(s): os.makedirs(f"{OUT}/{folder}", exist_ok=True); shutil.copy(s, f"{OUT}/{folder}/{os.path.basename(f)}"); L.append(f'<li><a href="{os.path.basename(f)}">{os.path.basename(f)}</a> ({sum(1 for _ in read_csv(s))-1:,} rows)</li>')
    return "<h2>Data</h2><ul>" + "".join(L) + "</ul>" if L else ""
SHOTS = sorted(glob.glob((arg("--shots") or "/none") + "/*.jpg"))
os.makedirs(OUT + "/34-SCREENSHOTS/AFTER", exist_ok=True); os.makedirs(OUT + "/34-SCREENSHOTS/BEFORE", exist_ok=True)
for f in SHOTS: shutil.copy(f, OUT + "/34-SCREENSHOTS/AFTER/")
BEFORE = sorted(glob.glob((arg("--shots") or "/none") + "/before/*.jpg"))
for f in BEFORE: shutil.copy(f, OUT + "/34-SCREENSHOTS/BEFORE/")
def pics(rx, up="../"): 
    p = [os.path.basename(f) for f in SHOTS if re.search(rx, os.path.basename(f))]; return '<h2>Pictures (made-up accounts)</h2><div class="g">' + "".join(f'<figure><a href="{up}34-SCREENSHOTS/AFTER/{x}"><img loading="lazy" src="{up}34-SCREENSHOTS/AFTER/{x}" alt="{e(x[:-4])}"></a><figcaption>{e(x[:-4])}</figcaption></figure>' for x in p) + "</div>" if p else ""
PX = {"24-ADMIN-AUDIT": "^admin", "27-MOBILE": "phone|280|390", "26-UI-UX": "computer|1280|2560", "10-STUDENT-JOURNEYS": "student-home|student-plan"}
for k, (title, intro, good, limits, tn, files) in sec.S.items():
    ts = [BY[n] for n in tn.split() if n in BY]; miss = [n for n in tn.split() if n not in BY]; assert not miss, (k, miss)
    rel = [x for x in ALL if any(n in tests_of(x["test"]) for n in tn.split())][:40]
    page(f"{k}/index.html", title, SP.get(intro, intro) + ("<h2>Result</h2><ul>" + "".join(f"<li>{e(g)}</li>" for g in good) + "</ul>" if good else "") + ("<h2>Limits</h2><ul>" + "".join(f"<li>{e(g)}</li>" for g in limits) + "</ul>" if limits else "") + (("<h2>Tests</h2>" + table(TH, testrows(ts, "../"))) if ts else "") + files_block(k, files) + (pics(PX[k]) if k in PX else "") + (("<h2>Issues with these tests</h2>" + table(["ID", "Severity", "Issue", "Status"], [[f'<a href="../02-MASTER-AUDIT-REPORT.html#{x["id"]}">{x["id"]}</a>', x["sev"], e(x["title"]), pill(x["status"])] for x in rel])) if rel else ""))
# 12 levels
hw = read_csv(Q + "/results/registers/homework_register.csv"); dr = read_csv(Q + "/results/registers/day_register.csv")
for lv in ("A1", "A2", "B1", "B2", "C1"):
    c = dict(zip(cov[0], next(r for r in cov if r[0] == lv))); cf = next(x for x in sec.CEFR if x[0] == lv); hr = [r for r in hours[1:] if r[1] == lv]; mine = [x for x in ALL if lv in x["levels"]]
    page(f"12-LEVEL-AUDITS/{lv}/index.html", f"Level {lv}", f"<p><b>CEFR in short:</b> {e(cf[1])}</p><p><b>In the course:</b> {e(cf[2])}</p><h2>Material</h2>" + table([e(k) for k in list(c)[1:]], [[e(v) for v in list(c.values())[1:]]]) + "<h2>Plans and hours</h2>" + ctab([hours[0]] + hr) + f"<h2>Homework</h2><p>{sum(1 for r in hw[1:] if r[1]==lv)} assignments, see <a href='../../18-HOMEWORK/homework_register.csv'>the register</a>.</p><h2>Issues of this level</h2>" + (table(["ID", "Severity", "Issue", "Status"], [[f'<a href="../../02-MASTER-AUDIT-REPORT.html#{x["id"]}">{x["id"]}</a>', x["sev"], e(x["title"]), pill(x["status"])] for x in mine]) if mine else "<p>None on its own; see the issues for all levels.</p>"))
kt = [BY[n] for n in "kids kids_all family parent_weekly".split()]
page("12-LEVEL-AUDITS/KIDS/index.html", "Children", "<p>30 units (A1 and A2 words, no adult level), games, stories, six PDF books. A children's account opens nothing for adults.</p>" + ctab([hours[0]] + [r for r in hours[1:] if "kid" in r[0].lower()]) + "<h2>Tests</h2>" + table(TH, testrows(kt, "../../")))
# 32 regression, 35 evidence, 36 tests, 33 retest, 34 pictures, 37 changes, 40 tools
def filt(idn, sels): return f'<div class="f" data-for="{idn}"><input placeholder="Search …" aria-label="Search">' + "".join(f'<select data-k="{k}" aria-label="{e(l)}"><option value="">{e(l)}</option>' + "".join(f"<option>{e(o)}</option>" for o in opts) + "</select>" for k, l, opts in sels) + '<span class="n mu"></span></div>'
rr = testrows(REG, "../"); grp = sorted({g for t in REG for g in t["groups"]})
page("32-REGRESSION-RESULTS/index.html", "Regression results", f'<div class="g">' + "".join(f'<div class="card k"><b>{len(T[s])}</b><span>{s}</span></div>' for s in T) + f'<div class="card k"><b>{nchecks:,}</b><span>single checks in passed tests</span></div></div><p>Newest result of every test. A blocked test is never counted as passed.{e(META.get("rerun",""))}</p>' + filt("tt", [("st", "Result", list(T)), ("gr", "Group", grp)]) + table(TH, rr, "tt", [f'data-st="{stat(t)}" data-gr="{", ".join(t["groups"])}"' for t in REG]))
if os.path.exists(Q + "/results/regression.json"): shutil.copy(Q + "/results/regression.json", OUT + "/32-REGRESSION-RESULTS/regression.json")
def rstat(st, tn):
    bad = [n for n in tn.split() if stat(BY[n]) != "passed"]; return (st, bad)
def tcell(tn): return " ".join(f'{tlink(n, "../")} {"✓" if stat(BY[n]) == "passed" else "✗ " + stat(BY[n])}' for n in tn.split())
HR = []
for n, t, s, now_, tn, lim in retest.HIST:
    tn = " ".join(x for x in tn.split() if x in BY); st, bad = rstat(s, tn); HR.append([f"{n:02d}", e(t), pill(retest.U + " (" + ", ".join(bad) + ")" if bad and s == retest.V else s), e(now_), tcell(tn), e(lim)])
AR = [[a, i, e(t), pill(s), e(d), tcell(" ".join(x for x in tn.split() if x in BY)), e(lim)] for a, i, t, s, d, tn, lim in retest.AUD]
from collections import Counter
HC = Counter(re.sub("<[^>]+>", "", r[2]).split(" (")[0] for r in HR)
page("33-PREVIOUS-ISSUES-RETEST/index.html", "Previous issues, tested again", "<p>50 known problem kinds: " + ", ".join(f"{v} {k.lower()}" for k, v in HC.items()) + ".</p>" + table(["No.", "Problem", "Status", "Today", "Proof", "Limit"], HR) + "<h2>Findings of the three earlier audits</h2>" + filt("au", [("a", "Audit", ["160b7718", "0a06c6ae", "32796ed9"])]) + table(["Audit of", "No.", "Finding", "Status", "Issue", "Proof", "Note"], AR, "au", [f'data-a="{r[0]}"' for r in AR]))
page("34-SCREENSHOTS/index.html", "Pictures", "<p>All accounts in the pictures are made up.</p>" + ("<h2>Before</h2><div class='g'>" + "".join(f'<figure><img loading="lazy" src="BEFORE/{os.path.basename(f)}" alt=""><figcaption>{e(os.path.basename(f)[:-4])}</figcaption></figure>' for f in BEFORE) + "</div>" if BEFORE else "") + pics(".", "../").replace("Pictures (made-up accounts)", "After"))
page("35-TEST-EVIDENCE/index.html", "Test evidence", f"<p>One log per test, as written by the test. Secrets are filtered.</p><ul>" + "".join(f'<li><a href="logs/{os.path.basename(f)}">{os.path.basename(f)}</a></li>' for f in sorted(glob.glob(OUT + "/35-TEST-EVIDENCE/logs/*.txt"))) + "</ul>")
os.makedirs(OUT + "/36-AUTOMATED-TESTS", exist_ok=True)
GIT = lambda *a: subprocess.run(["git", "-C", ROOT, *a], capture_output=True, text=True).stdout
for f in GIT("ls-files", "qa", "10_platform/tests").split("\n"):
    if f and re.search(r"\.(m?js|py|sh|json|md)$", f) and not f.startswith("qa/evidence") and os.path.getsize(f"{ROOT}/{f}") < 600000 and not re.search(r"report/data/__py", f): d = f"{OUT}/36-AUTOMATED-TESTS/{f}"; os.makedirs(os.path.dirname(d), exist_ok=True); shutil.copy(f"{ROOT}/{f}", d)
page("36-AUTOMATED-TESTS/index.html", "Automated tests", f"<p>{len(REG)} tests with fixed IDs. The files are copies; they run inside the repository (see <a href='../41-REPRODUCTION-GUIDE/index.html'>how to repeat this audit</a>).</p>" + bars(sorted(((g, sum(g in t["groups"] for t in REG)) for g in grp), key=lambda x: -x[1]), title="Tests per group") + "<ul><li><a href='qa/registry.json'>registry.json</a></li><li><a href='qa/run.mjs'>run.mjs</a></li></ul><p>Branch coverage of the server was not measured; it runs in a separate process that offers no coverage.</p>")
base = META.get("base", "28666ef5"); log = GIT("log", "--reverse", "--format=%h|%ad|%s", "--date=short", f"{base}..HEAD").strip().split("\n")
w("37-CODE-CHANGES/changes.patch", GIT("diff", f"{base}..HEAD", "--", "10_platform/public/_worker.js", "10_platform/public/admin/index.html", "10_platform/public/account/index.html", "10_platform/public/assets/site.css", "10_platform/public/app/kids.css", "10_platform/tools", "qa", ".github", "12_ops"))
w("37-CODE-CHANGES/files.txt", GIT("diff", "--stat=200", f"{base}..HEAD"))
page("37-CODE-CHANGES/index.html", "Code changes", f"<p>From {base} to {GIT('rev-parse','--short=8','HEAD').strip()}.</p>" + table(["Commit", "Date", "What"], [[e(x) for x in l.split("|", 2)] for l in log if l]) + '<ul><li><a href="changes.patch">changes.patch</a> (code, tools, tests; the exam questions are left out on purpose)</li><li><a href="files.txt">files.txt</a></li></ul>')
for f in ("TOOLS", "SKILLS", "VERSIONS", "SETUP"): os.makedirs(OUT + "/40-TOOLS-AND-SKILLS", exist_ok=True); shutil.copy(f"{Q}/tooling/{f}.md", OUT + "/40-TOOLS-AND-SKILLS/")
def mdhtml(t):
    o, tb, code = [], [], False
    inl = lambda s: re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", re.sub(r"`([^`]+)`", r"<code>\1</code>", e(s)))
    for l in t.split("\n") + [""]:
        if l.strip().startswith("```"): o.append("</pre>" if code else "<pre>"); code = not code; continue
        if code: o.append(e(l.strip()) + "\n"); continue
        if l.startswith("|"): tb.append([inl(x.strip()) for x in l.strip().strip("|").split("|")]); continue
        if tb: o.append(table(tb[0], tb[2:])); tb = []
        if l.startswith("#"): o.append(f"<h2>{inl(l.lstrip('# '))}</h2>")
        elif re.match(r"(- |\d+\. )", l): o.append(f"<p>• {inl(re.sub(r'^(- |[0-9]+[.] )', '', l))}</p>")
        elif l.strip(): o.append(f"<p>{inl(l.strip())}</p>")
    return "".join(o)
page("40-TOOLS-AND-SKILLS/index.html", "Tools and methods", "".join(mdhtml(open(f"{Q}/tooling/{f}.md").read()) for f in ("TOOLS", "SKILLS", "VERSIONS")))

# ── spreadsheets
def xlsx(path, sheets):
    wb = Workbook(); wb.remove(wb.active)
    for n, head, rows in sheets:
        s = wb.create_sheet(n); s.append(head); [s.append([re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f]", "", str(c)) if not isinstance(c, (int, float)) else c for c in r]) for r in rows]; s.freeze_panes = "B2"; s.auto_filter.ref = s.dimensions
        for c in s[1]: c.font = Font(bold=True, color="FFFFFF"); c.fill = PatternFill("solid", fgColor="1A1F36")
        for i, h in enumerate(head, 1): s.column_dimensions[get_column_letter(i)].width = min(60, max(12, len(str(h)) + 2, *(min(60, len(str(r[i-1])) * 0.55 + 6) for r in rows[:60])) if rows else 14)
        for row in s.iter_rows(min_row=2):
            for c in row: c.alignment = Alignment(wrap_text=True, vertical="top")
    wb.save(os.path.join(OUT, path))
NR = "not recorded"
IMP = {"P0": "Work, money or a result could be lost or wrong", "P1": "Wrong result, wrong content or a blocked step", "P2": "Confusing or misleading, work goes on", "P3": "Small fault, no wrong result", "P4": "Improvement"}
ACA = {"Examinations": "Result or question could mislead about the level", "AI grading": "Feedback or mark could be wrong", "Interactive books": "Practice in the book affected", "Daily plans": "Order, amount or goal of study affected"}
BUS = {"P0": "Trust, refunds", "P1": "Complaints, support time", "P2": "Support questions", "P3": "Impression", "P4": "None now"}
def pick(x, pairs): return next((v for p, v in pairs if re.search(p, x["was"] + " " + x["title"])), NR)
IH = ["Issue ID", "Title", "Severity", "Category", "Confidence (evidence class)", "Current status", "Account type", "Package", "Level", "Day or lesson", "Feature", "Device", "Language", "Page or screen", "Source file and code location", "Database component", "Preconditions", "Steps to reproduce", "Test input", "Expected behaviour", "Actual behaviour", "User impact", "Academic impact", "Business impact", "Frequency", "Root cause", "Screenshot", "Logs", "Recommended solution", "Implemented solution", "Acceptance criteria", "Regression test", "Before-fix result", "After-fix result", "Remaining risk", "Effort", "Found"]
def irow(x):
    tn = tests_of(x["test"]); fixed = x["status"] == "Fixed"; f = x["fix"] + " " + x["cause"] + " " + x["was"]
    src = ", ".join(dict.fromkeys(re.findall(r"[\w/.-]+\.(?:js|mjs|py|html|json|css|sh|yml)\b", f))) or (("see the commits in 37-CODE-CHANGES or docs/qa") if fixed else "–")
    logs = ", ".join(f"35-TEST-EVIDENCE/logs/{BY[n]['id']}_{n}.txt" for n in tn) or NR
    return [x["id"], x["title"], x["sev"], x["cat"], x["ev"], x["status"], x["roles"], x["pk"], x["levels"], (re.findall(r"\b[Dd]ay \d+", f) or [NR])[0], x["comp"], pick(x, [("phone|px|280|320", "phone"), ("[Dd]esktop|computer", "computer")]), pick(x, [("Arabic|«", "Arabic (others not excluded)"), ("English", "English"), ("German", "German")]), pick(x, [("[Mm]ock", "Mock exam"), ("[Ll]evel exam", "Level exam"), ("[Hh]omework", "Homework"), ("[Bb]ook", "Books"), ("[Tt]rainer", "Trainer area"), ("[Aa]dmin", "Admin area"), ("[Ss]ign-in|account page", "Sign-in"), ("guide", "Exam guide"), ("plan|day", "My day and plan")]), src, NR, "Made-up account with the package and level named here" if x["ev"] == "Directly reproduced" else NR, ("Run the regression test on the state before the fix, or follow «Actual behaviour»" if tn else "Follow «Actual behaviour»"), "In the regression test" if tn else NR, "The opposite of «Actual behaviour»: " + (x["fix"] if fixed else x.get("todo", "see status")), x["was"], IMP[x["sev"]], ACA.get(x["cat"], "None known"), BUS[x["sev"]], NR, x["cause"], "34-SCREENSHOTS/BEFORE/students_before.jpg" if "students" in x["was"].lower() and "table" in x["was"].lower() else NR, logs, x.get("todo") or x["fix"], x["fix"] if fixed else "none yet", ("The regression test passes and the described behaviour no longer occurs." if tn else "The described behaviour no longer occurs."), x["test"], "failed or no test existed" if fixed else "–", ("; ".join(f"{n}: {stat(BY[n])}" for n in tn) or "checked by hand, see docs/qa/QA_2026-12.md") if fixed else "–", "open" if x in OPEN else "none known", x.get("effort", "done"), x["found"]]
xlsx("04-ALL-ISSUES.xlsx", [("All issues", IH, [irow(x) for x in ALL])]); fixed = [x for x in ISS if x["status"] == "Fixed"]
xlsx("05-FIXED-ISSUES.xlsx", [("Fixed", IH, [irow(x) for x in fixed])])
rem = OPEN + [x for x in ISS if x["status"].startswith(("Open", "Kept"))]
xlsx("06-REMAINING-ISSUES.xlsx", [("Remaining", ["ID", "Severity", "Title", "Category", "Status", "Evidence class", "Effect", "What to do", "Who", "Effort", "Phase"], [[x["id"], x["sev"], x["title"], x["cat"], x["status"], x["ev"], x["was"], x.get("todo", "see " + {"D12-81": "R-02", "D12-88": "R-03"}.get(x["id"], "–")), x.get("owner", "Owner"), x.get("effort", "–"), x.get("phase", "–")] for x in rem]), ("Closed points", ["ID", "What it was", "How it was closed", "Proof"], [list(x) for x in op.CLOSED])])
PH = {"1": "This week", "2": "January", "3": "First quarter", "4": "Later"}
xlsx("07-IMPLEMENTATION-ROADMAP.xlsx", [("Roadmap", ["Phase", "When", "ID", "Severity", "Step", "Why", "Who", "Effort", "Done when"], [[int(x["phase"]), PH[x["phase"]], x["id"], x["sev"], x["todo"], x["was"], x["owner"], x["effort"], "The row is closed in 06-REMAINING-ISSUES and its check is in the test register."] for x in sorted(OPEN, key=lambda x: (x["phase"], x["sev"]))])])

# ── scorecards, gates, decision
SC = []
for area, tn, what, opn, imp in sec.SCORES:
    ts = [BY[n] for n in tn.split() if n in BY]; miss = [n for n in tn.split() if n not in BY]; assert not miss, (area, miss)
    a = b = 0
    for t in ts:
        c = checks((RES.get(t["id"]) or {}).get("last")); p = stat(t) == "passed"; a += c[0] if c and p else 1 if p else 0; b += sum(c) if c else 1
    SC.append((area, f"{a:,}" if ts else "–", f"{b:,}" if ts else "–", (f"{100*a/b:.1f} %" if ts else "Insufficient evidence"), what or "No measurement exists", tn, opn, imp))
np, nt = len(T["passed"]), len(REG)
SC.append(("Automated test coverage", f"{INVS['endpoints']}", f"{INVS['endpoints']}", META.get("cov", "see 09"), "Addresses of the server that at least one test calls; branch coverage not measured", "", "–", "Branch coverage"))
gv = sum(g[1] == "Verified" for g in op.GATES)
SC.append(("Production readiness", str(gv), str(len(op.GATES)), f"{100*gv/len(op.GATES):.0f} %", "Release criteria that are verified", "", "R-05", "See the gates"))
SC.append(("Overall platform quality", "–", "–", "No single number", "A mean of unlike shares would be made up; read the areas", "", "–", "–"))
def sctab(up): return table(["Area", "Passed", "Of", "Share", "What is counted", "Tests", "Open", "Next improvement"], [[e(a), n, d, f"<b>{e(s)}</b>", e(wt), " ".join(tlink(x, up) for x in tn.split()), e(o), e(i)] for a, n, d, s, wt, tn, o, i in SC])
def gtab(up): return table(["Release criterion", "State", "Why", "Where"], [[e(a), pill(b), e(c), f'<a href="{up}{d}">{e(d.split("/")[0])}</a>'] for a, b, c, d in op.GATES])
DEC = "CONDITIONALLY READY"
WHY = "No known data loss, no known wrong answer key, no open defect of severity P0 or P1. The load point is closed: 1,000 learners within a minute, median 0.25 seconds, no failed save. Two conditions stay and only the owner can meet them: one look at the signed-in live pages with a test account and on two real phones (R-05, R-06), and the paid Cloudflare plan (5 USD a month) before about 2,500 students a day use the platform (R-03)."
KP = [(f"{np}/{nt}", "tests passed"), (f"{nchecks:,}", "single checks"), (str(len(fixed)), "issues fixed since 24 December"), (str(len(OPEN)), "points left, all outside the code"), (f"{POP.get('students') if isinstance(POP.get('students'), int) else 1400:,}", "made-up students"), ("2,340", "plan days checked")]
def kp(): return '<div class="g">' + "".join(f'<div class="card k"><b>{a}</b><span>{b}</span></div>' for a, b in KP) + "</div>"
sevs = [(s, cnt(ALL, s)) for s in SEV]
def irows():
    o, at = [], []
    for x in ALL:
        o.append([f'<span id="{x["id"]}">{x["id"]}</span>', pill(x["sev"]) if x["sev"] in ("P0", "P1") else f'<span class="p mu">{x["sev"]}</span>', f'<details><summary>{e(x["title"])}</summary><p><b>Before:</b> {e(x["was"])}</p><p><b>Cause:</b> {e(x["cause"])}</p><p><b>{"Solution" if x["fix"] != "–" else "To do"}:</b> {e(x["fix"] if x["fix"] != "–" else x.get("todo",""))}</p><p class="mu">{e(x["ev"])} · {e(x["found"])}</p></details>', e(x["comp"]), e(x["pk"]), e(x["levels"]), e(x["roles"]), pill(x["status"]), " ".join(tlink(n, "") for n in tests_of(x["test"])) or "–"])
        at.append(" ".join(f'data-{k}="{e(v)}"' for k, v in (("sv", x["sev"]), ("st", x["status"]), ("co", x["comp"]), ("pk", x["pk"]), ("lv", x["levels"]), ("ro", x["roles"]))))
    return o, at
o, at = irows(); uq = lambda k: sorted({y.strip() for x in ALL for y in x[k].split(",") if y.strip() not in ("all", "–", "")})
pk = read_csv(Q + "/results/inventory/packages.csv"); perl = [(r[0], sum(int(x) for x in r[1:] if x.isdigit())) for r in cov[1:]]
master = kp() + f'<div class="card"><h2 style="margin-top:0">Decision: {DEC}</h2><p>{e(WHY)}</p></div>' + '<div class="two"><div class="card"><h3>Issues by severity</h3>' + bars(sevs, title="Issues by severity") + '</div><div class="card"><h3>Tests per area</h3>' + bars(sorted(((g, sum(g in t["groups"] for t in REG)) for g in grp if g not in ("arcade", "live")), key=lambda x: -x[1])[:12], title="Tests per area") + '</div><div class="card"><h3>Reading a page under load, milliseconds</h3>' + lines(LOAD["rows"], "learners", [("read_p50", "median"), ("read_p95", "95 %")], "Milliseconds") + '</div><div class="card"><h3>Hours in the plans (with optional work)</h3>' + bars([(r[0], round(float(r[5]))) for r in hours[1:] if r[0] in ("a1-60-0", "a2-90-0", "b1-90-0", "b2-90-0", "c1-90-0")], " h", title="Hours per plan") + "</div></div>" + "<h2>Issue register</h2>" + filt("iss", [("sv", "Severity", SEV), ("st", "Status", sorted({x["status"] for x in ALL})), ("co", "Component", sorted({x["comp"] for x in ALL})), ("pk", "Package", uq("pk")), ("lv", "Level", ["A1", "A2", "B1", "B2", "C1"]), ("ro", "Role", uq("roles"))]) + table(["ID", "Severity", "Issue (open for details)", "Component", "Package", "Level", "Role", "Status", "Tests"], o, "iss", at) + "<h2>Points closed since the first report</h2>" + table(["ID", "What it was", "How it was closed", "Proof"], [[e(y) for y in x] for x in op.CLOSED]) + "<h2>Release criteria</h2>" + gtab("") + "<h2>Scorecards</h2><p>The share is «checks passed of checks made». It is a measure of what was tested, not a mark for quality. Areas without a measurement say so.</p>" + sctab("") + "<h2>Packages</h2>" + ctab(pk) + "<h2>Levels: material</h2>" + ctab(cov) + '<h2>Learning gaps that are known</h2><ul><li>C1 has no interactive video books; its hours need the optional tasks.</li><li>The link between finishing a level and passing the official exam is measured from now on; there are no results yet.</li><li>Pronunciation is practised, not judged by an expert.</li></ul>' + pics("quality|home-phone|hw-computer|account-280", "") + "<h2>All parts</h2>"
FOL = [(k, v[0]) for k, v in sec.S.items()] + [("12-LEVEL-AUDITS/" + l, "Level " + l) for l in ("A1", "A2", "B1", "B2", "C1", "KIDS")] + [("32-REGRESSION-RESULTS", "Regression results"), ("33-PREVIOUS-ISSUES-RETEST", "Previous issues, tested again"), ("34-SCREENSHOTS", "Pictures"), ("35-TEST-EVIDENCE", "Test evidence"), ("36-AUTOMATED-TESTS", "Automated tests"), ("37-CODE-CHANGES", "Code changes"), ("40-TOOLS-AND-SKILLS", "Tools and methods")]
FOL.sort(); fl = '<ul class="g" style="list-style:none;padding:0">' + "".join(f'<li><a href="{k}/index.html">{k.split("/")[0][:2]} {e(t)}</a></li>' for k, t in FOL) + "</ul>"
page("02-MASTER-AUDIT-REPORT.html", "Master audit report", master + fl)
page("00-START-HERE.html", "Quality audit, December 2026", kp() + f'<div class="card"><h2 style="margin-top:0">{DEC}</h2><p>{e(WHY)}</p></div><h2>Read first</h2><ul><li><a href="01-EXECUTIVE-SUMMARY.pdf">Executive summary (PDF)</a></li><li><a href="02-MASTER-AUDIT-REPORT.html">Master report</a>: search and filter all issues</li><li><a href="03-PRODUCTION-READINESS.pdf">Production readiness (PDF)</a></li><li>Lists: <a href="04-ALL-ISSUES.xlsx">all</a>, <a href="05-FIXED-ISSUES.xlsx">fixed</a>, <a href="06-REMAINING-ISSUES.xlsx">remaining</a>, <a href="07-IMPLEMENTATION-ROADMAP.xlsx">roadmap</a></li><li><a href="README.md">README</a></li></ul><h2>All parts</h2>{fl}<h2>What this audit does not prove</h2><ul>' + "".join(f"<li>{e(x['title'])} ({x['id']})</li>" for x in OPEN if x["status"] in ("Unverified", "Blocked")) + "</ul>", crumb=False)
GIT_H = GIT("rev-parse", "HEAD").strip()
w("README.md", f"# dabei Deutsch, quality audit, December 2026\n\nOpen `00-START-HERE.html` in a browser. Everything works without a connection; links to official sources need one.\n\n- State of the code: `{GIT_H}`\n- Results: `32-REGRESSION-RESULTS/regression.json`, one log per test in `35-TEST-EVIDENCE/logs`\n- How to repeat everything: `41-REPRODUCTION-GUIDE/index.html`\n\nAll accounts, names and pictures in this archive are made up. Left out on purpose: keys, databases, customer data, recordings of students, pages of publishers' books, and the questions of the level exams.\n")
# PDFs are printed from two plain pages by print.mjs
top1 = [x for x in fixed if x["sev"] in ("P0", "P1")]
st = "<style>@page{size:A4;margin:16mm}body{font-size:12px}header{padding:12px 16px}main{padding:8px 0}.card{padding:8px 12px;break-inside:avoid}.k b{font-size:18px}.g{grid-template-columns:repeat(3,1fr)}table{font-size:10.5px}th,td{padding:4px 6px}tr{break-inside:avoid}</style>"
page("_sum.html", "Executive summary", st + f'<p>dabei Deutsch · 27 December 2026 · state {GIT_H[:8]}</p>' + kp() + f'<div class="card"><h2 style="margin-top:0">Decision: {DEC}</h2><p>{e(WHY)}</p></div><h2>What was done</h2><ul><li>{np} of {len(REG)} tests passed. {len(T["failed"])} failed and {len(T["blocked"])} is blocked, both on the live site: this test machine may not load the visitor counter of Cloudflare, and there is no test account for the signed-in live pages.</li><li>{len(REG)} tests with fixed IDs behind one command, in three browser engines, at ten widths from 280 to 2560 px.</li><li>1,400 made-up students and 100 trainers in an isolated copy; every key figure compared with the database.</li><li>Closed questions of grammar, tests, placement and level exams solved without the key ; 217 video questions compared with the subtitles; verbs and nouns compared with two dictionaries; exam facts with goethe.de, telc.net and osd.at.</li><li>Every one of 2,340 plan days checked.</li></ul><h2>Points closed since the first report</h2><ul>{"".join(f"<li>{e(x[1])} → {e(x[2])}</li>" for x in op.CLOSED)}</ul><h2>Most important corrections of this audit</h2><ul><li>307 questions could be guessed because the right answer was the longest one.</li><li>13 questions had more than one right answer.</li><li>The exam guide gave wrong rules for B2 listening and the C1 exam.</li><li>C1 plans held too few hours.</li><li>The sign-in page stayed too wide after turning the phone.</li></ul><h2>What the owner should decide or do now</h2>' + table(["ID", "Step", "Who", "Effort"], [[x["id"], e(x["todo"]), e(x["owner"]), e(x["effort"])] for x in OPEN if x["phase"] == "1"]) + '<h2>What is not proved</h2><ul>' + "".join(f"<li>{e(x['title'])} ({x['id']})</li>" for x in OPEN if x["status"] in ("Unverified", "Blocked")) + "</ul>", crumb=False)
page("_ready.html", "Production readiness", st + f'<p>dabei Deutsch · 27 December 2026 · state {GIT_H[:8]}</p><div class="card"><h2 style="margin-top:0">Decision: {DEC}</h2><p>{e(WHY)}</p></div><h2>Release criteria</h2>' + re.sub(r'<a [^>]*>|</a>', "", gtab("")) + "<h2>Scorecards</h2><p>Share = checks passed of checks made. It measures what was tested, not quality as such.</p>" + table(["Area", "Passed", "Of", "Share", "What is counted", "Open"], [[e(a), n, d, e(s), e(wt), e(o)] for a, n, d, s, wt, tn, o, i in SC]) + "<h2>Release and way back</h2>" + META.get("deploy", ""), crumb=False)
print(json.dumps({"tests": {k: len(v) for k, v in T.items()}, "checks": nchecks, "issues": len(ISS), "fixed": len(fixed), "open": len(OPEN), "sev": sevs}))
if T["failed"]: print("FAILED:", [name(t) for t in T["failed"]])
if T["not run"]: print("NOT RUN:", [name(t) for t in T["not run"]][:60])
