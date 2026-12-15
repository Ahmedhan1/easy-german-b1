// Train to Hire as print books: the student workbook (Arbeitsbuch) and the trainer handbook (Trainerhandbuch), A4 PDFs.
// Everything comes from public/learn/lv/paid/hire.json (built by hire_build.py) – change a unit file, rebuild, print again.
// usage: node tools/hire_book.js [outdir] [--licensee "Name of the trainer or school"]      (outdir default: ../out/hire, not in git)
// The books contain paid content: keep them out of public/ and out of git; give them only to buyers (the licensee name is on every page).
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), PUB = path.join(ROOT, 'public');
const argv = process.argv.slice(2), li = argv.indexOf('--licensee'), LIC = li >= 0 ? argv.splice(li, 2)[1] || '' : '';
const OUT = path.resolve(argv[0] || path.join(ROOT, '..', 'out', 'hire'));
const D = JSON.parse(fs.readFileSync(path.join(PUB, 'learn', 'lv', 'paid', 'hire.json'), 'utf8')), C = D.course, U = D.units;
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const fnv = (s) => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0; return h; };
// the same seeded order in both books, so the letters in the trainer's key match the student's page
const order = (seed, n) => { const a = [...Array(n).keys()]; let h = fnv(seed); for (let i = n - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const mc = (seed, o) => { const p = order(seed, o.length); return { opts: p.map((i) => o[i]), right: 'abcdef'[p.indexOf(0)] }; };
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
const yt = (id, a) => `https://www.youtube.com/watch?v=${id}${a ? `&t=${Math.floor(a)}s` : ''}`;
const ar = (s, tag = 'div', cls = '') => s ? `<${tag} class="ar ${cls}" dir="rtl" lang="ar">${esc(s)}</${tag}>` : '';
const LVC = { B1: '#1D4ED8', B2: '#7C3AED', C1: '#C2410C' };
const PH = (u) => C.phases.find((p) => p.units.split('..')[0].slice(0, 2) === u.id.slice(0, 2)) || {};
const lines = (n) => `<div class="wl" style="height:${n * 9}mm"></div>`;
const words = (s) => String(s).split(/\s+/).filter(Boolean).length;
const STEPS = [['Video und Fragen', 'الفيديو والأسئلة'], ['Wortschatz-Test (70 %)', 'اختبار الكلمات'], ['Dialog hören und Fragen', 'الحوار والأسئلة'], ['Redemittel', 'الجمل الجاهزة'], ['Grammatik (70 %)', 'القواعد'], ['Übersetzung', 'الترجمة'], ['Diktat', 'الإملاء'], ['Shadowing', 'الشادوينج'], ['Anruf-Simulation', 'محاكاة المكالمة'], ['Schreiben → Trainer', 'الكتابة للترينر'], ['Sprachnachricht → Trainer', 'الرسالة الصوتية للترينر'], ['Wochentest (70 %)', 'اختبار الأسبوع']];

const CSS = `
:root{--navy:#0B1F3A;--gold:#F2B705;--ink:#141B2D;--mut:#5D6678;--line:#E3E6EE;--soft:#F4F6FA;--paper:#FBFAF7}
*{box-sizing:border-box}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font:400 10.2pt/1.45 Inter,"IBM Plex Sans Arabic",sans-serif;color:var(--ink)}
@page{size:A4;margin:16mm 15mm 18mm}@page cover{margin:0}
.ar{font-family:"IBM Plex Sans Arabic",Inter,sans-serif;direction:rtl;text-align:right}
.mut{color:var(--mut)}small,.sm{font-size:8.6pt}
h1,h2,h3,h4{margin:0;line-height:1.2;break-after:avoid}
h2{font:800 15pt Inter;color:var(--navy);margin:16px 0 8px;display:flex;align-items:center;gap:9px}
h2 .n{width:25px;height:25px;border-radius:50%;background:var(--navy);color:var(--gold);display:inline-grid;place-items:center;font-size:10.5pt;flex:none}
h2 .ar{font:600 10.5pt "IBM Plex Sans Arabic";color:var(--mut);margin-inline-start:auto}
h3{font:700 11.5pt Inter;color:var(--navy);margin:10px 0 6px}
p{margin:4px 0}ul,ol{margin:4px 0;padding-inline-start:18px}
.cover{page:cover;height:297mm;width:210mm;background:var(--navy);color:#fff;position:relative;overflow:hidden;padding:30mm 22mm;break-after:page;display:flex;flex-direction:column}
.cover:before{content:"";position:absolute;inset:0;background:radial-gradient(130mm 90mm at 105% -5%,rgba(242,183,5,.35),transparent 60%),radial-gradient(120mm 120mm at -15% 110%,rgba(255,255,255,.08),transparent 60%)}
.cover>*{position:relative}.cover .k{font:700 11pt Inter;letter-spacing:.2em;color:var(--gold);text-transform:uppercase}
.cover h1{font:900 44pt/1.02 Inter;margin:10mm 0 4mm}.cover .s{font:500 14pt/1.4 Inter;color:#D5DBE7;max-width:150mm}
.cover .ar{font:600 16pt/1.6 "IBM Plex Sans Arabic";color:#fff;margin-top:6mm}
.cover .lv{display:flex;gap:4mm;margin-top:14mm}.cover .lv span{font:800 18pt Inter;padding:4mm 7mm;border-radius:4mm;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25)}
.cover .bot{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;font:500 10pt Inter;color:#AEB7CA}
.cover .bot b{display:block;color:#fff;font-size:12pt}.cover img{height:16mm;filter:brightness(0) invert(1)}
.page{break-before:page}
.band{border-radius:5mm;background:var(--navy);color:#fff;padding:7mm 8mm;position:relative;overflow:hidden;margin-bottom:5mm}
.band:after{content:"";position:absolute;right:-20mm;top:-25mm;width:70mm;height:70mm;border-radius:50%;background:rgba(242,183,5,.18)}
.band .k{font:700 9pt Inter;letter-spacing:.14em;text-transform:uppercase;color:var(--gold)}
.band h1{font:800 22pt/1.1 Inter;margin:2mm 0}.band .ar{font:600 13pt "IBM Plex Sans Arabic";color:#D5DBE7}
.chip{display:inline-block;font:700 8.5pt Inter;padding:1.2mm 3mm;border-radius:10mm;color:#fff;margin-inline-end:2mm}
.box{border:1px solid var(--line);border-radius:3.5mm;padding:4mm 5mm;margin:3mm 0;break-inside:avoid;background:#fff}
.box.soft{background:var(--soft);border-color:transparent}.box.gold{background:#FFF8E1;border-color:#F5D77A}.box.red{background:#FDECEC;border-color:#F3B4B4}
.two{display:grid;grid-template-columns:1fr 1fr;gap:4mm}.row{display:flex;gap:5mm;align-items:flex-start}
table{width:100%;border-collapse:collapse;margin:2mm 0;font-size:9.4pt}th,td{border-bottom:1px solid var(--line);padding:1.8mm 2mm;text-align:start;vertical-align:top}
th{background:var(--soft);font-weight:700;color:var(--navy)}tr{break-inside:avoid}
td.ar,th.ar{text-align:right}
.q{margin:2.5mm 0;break-inside:avoid}.q .o{display:flex;flex-wrap:wrap;gap:1mm 6mm;margin-top:1mm;padding-inline-start:5mm}.q .o span:before{content:"☐ ";color:var(--mut)}
.q b.nr{display:inline-block;min-width:6mm;color:var(--navy)}
.wl{background:repeating-linear-gradient(to bottom,transparent 0,transparent 8.5mm,#C9CED8 8.5mm,#C9CED8 9mm);margin:1mm 0 3mm}
.dl{display:grid;grid-template-columns:7mm 1fr 62mm;gap:2mm 3mm;align-items:start;font-size:9.6pt}.dl .w{font-weight:800}.dl .ar{font-size:8.8pt;color:var(--mut)}
.dl>div{padding:1mm 0;border-bottom:1px dashed var(--line)}
.ck{list-style:none;padding:0;columns:2;column-gap:8mm}.ck li{break-inside:avoid;margin:0 0 1.5mm}.ck li:before{content:"☐";margin-inline-end:2mm;color:var(--navy);font-size:11pt}
.qr{width:24mm;height:24mm;flex:none}.qr canvas,.qr img{width:24mm!important;height:24mm!important}
.wrong{color:#B42318;text-decoration:line-through}.right{color:#1f7a4d;font-weight:600}
.key{font-size:9.2pt}.key td{padding:1.2mm 2mm}
.toc td{padding:1.3mm 2mm}.toc .lv{font-weight:800}
.lic{font:600 8pt Inter;color:var(--mut);text-align:center;margin-top:3mm}
.sheet td{height:11mm}
`;

const cover = (kind, ar_, sub) => `<section class="cover"><div class="k">Dabei Deutsch · ${esc(kind)}</div><h1>Train to Hire</h1>
<div class="s">${esc(C.title.de.split('·')[1] || '')} – ${esc(sub)}</div>${ar(ar_)}
<div class="lv"><span style="background:${LVC.B1}">B1</span><span style="background:${LVC.B2}">B2</span><span style="background:${LVC.C1}">C1</span></div>
<div class="bot"><div><b>24 Einheiten · 48 Live-Sessions · Abschluss-Assessment</b>dabeideutsch.com${LIC ? `<br>Lizenziert für: ${esc(LIC)}` : ''}</div><img src="/assets/logo.svg" alt=""></div></section>`;

const courseMap = () => `<h2><span class="n">◎</span>Der Kurs auf einen Blick<span class="ar">الكورس في صفحة</span></h2>
<div class="two">${C.facts.map(([k, de, a]) => `<div class="box soft"><b>${esc(k)}</b><br>${esc(de)}${ar(a, 'div', 'sm mut')}</div>`).join('')}</div>
${C.phases.map((p) => `<h3>${esc(p.id)} · ${esc(p.lv)} · ${esc(p.de)} <span class="mut">– ${esc(p.ar)}</span></h3><p>${esc(p.goal.de)}</p>
<table class="toc"><tr><th>Woche</th><th>Einheit</th><th>Thema</th><th class="ar">الموضوع</th><th>Grammatik</th></tr>${U.filter((u) => PH(u).id === p.id).map((u) => `<tr><td>${u.n}</td><td class="lv" style="color:${LVC[u.lv]}">${esc(u.id)}</td><td>${esc(u.t.de)}</td><td class="ar">${esc(u.t.ar)}</td><td>${esc(u.g.de)}</td></tr>`).join('')}</table>`).join('')}`;

const rules = () => `<h2><span class="n">!</span>Regeln<span class="ar">قواعد الكورس</span></h2>
<div class="box red"><b>Ohne Hausaufgabe keine nächste Session.</b> Die Plattform öffnet die Buchung der nächsten Woche erst, wenn alle Pflichtteile fertig und Text und Sprachnachricht beim Trainer sind.${ar('من غير واجب مفيش سيشن جاية. المنصة مش بتفتح حجز الأسبوع اللي بعده غير لما كل الأجزاء الإجبارية تخلص والكتابة والرسالة الصوتية توصل للترينر.')}</div>
<ol>${C.rules.map(([de, a]) => `<li>${esc(de)}${ar(a, 'div', 'sm mut')}</li>`).join('')}</ol>
<h3>Der Wochenrhythmus</h3><table><tr><th>Session</th><th>Min.</th><th>Inhalt</th></tr>${C.week.map((w) => `<tr><td><b>${esc(w.s)}</b></td><td>${w.min}</td><td>${esc(w.de)}${ar(w.ar, 'div', 'sm mut')}</td></tr>`).join('')}</table>
<h3>Ehrlich gesagt</h3>${C.honest.map(([de, a]) => `<div class="box gold">${esc(de)}${ar(a, 'div', 'sm')}</div>`).join('')}`;

const rubric = (sheet) => `<h2><span class="n">★</span>Bewertungsraster (7 Kriterien · 35 Punkte)<span class="ar">معايير التقييم</span></h2>
<table><tr><th>Kriterium</th><th class="ar">المعيار</th><th>5 Punkte =</th>${sheet ? '<th>1</th><th>2</th><th>3</th><th>4</th><th>5</th>' : ''}</tr>${C.assess.map(([de, a, d]) => `<tr><td><b>${esc(de)}</b></td><td class="ar">${esc(a)}</td><td>${esc(d.replace(/^5 = /, ''))}</td>${sheet ? '<td>☐</td><td>☐</td><td>☐</td><td>☐</td><td>☐</td>' : ''}</tr>`).join('')}</table>
<div class="box soft">${esc(C.pass[0])}${ar(C.pass[1], 'div', 'sm')}</div>
<h3>Empfehlung an Partnerfirmen – alle Bedingungen</h3><ul class="ck" style="columns:1">${C.refer.map(([de, a]) => `<li>${esc(de)} <span class="mut sm">· ${esc(a)}</span></li>`).join('')}</ul>`;

const listen = () => `<h2><span class="n">♫</span>Jeden Tag hören<span class="ar">اسمع كل يوم</span></h2>
<table>${C.listen.map(([n, url, a]) => `<tr><td style="width:26mm"><div class="qr" data-q="${esc(url)}"></div></td><td><b>${esc(n)}</b><br><span class="sm mut">${esc(url)}</span>${ar(a, 'div', 'sm')}</td></tr>`).join('')}</table>`;

const videoBox = (u, teacher) => { const v = u.video; return `<div class="box soft row"><div class="qr" data-q="${esc(yt(v.id, v.a))}"></div><div style="flex:1"><b>${esc(v.t)}</b><br><span class="sm mut">${esc(v.ch)} · Ausschnitt ${mmss(v.a)}–${mmss(v.b)} · youtu.be/${esc(v.id)}</span>
<p>${esc(u.vpre.de)}</p>${ar(u.vpre.ar, 'div', 'sm mut')}${teacher ? '' : '<p class="sm mut">Auf der Plattform läuft das Transkript mit dem Video mit; tippen Sie auf eine Zeile, um dorthin zu springen.</p>'}</div></div>`; };

const mcList = (u, key, list, start = 1) => list.map((x, i) => { const m = mc(`${u.id}:${key}:${i}`, x.o); return `<div class="q"><b class="nr">${start + i}.</b> ${esc(x.q)}<div class="o">${m.opts.map((o, j) => `<span><b>${'abcdef'[j]})</b> ${esc(o)}</span>`).join('')}</div></div>`; }).join('');
const mcKey = (u, key, list) => list.map((x, i) => `${i + 1} ${mc(`${u.id}:${key}:${i}`, x.o).right}`).join(' · ');
const matchSet = (u) => { const pick = u.w.filter((_, i) => i % 2 === 0).slice(0, 8), p = order(`${u.id}:match`, pick.length); return { pick, p }; };

// ------------------------------------------------------------------ student workbook: one unit
const sUnit = (u) => { const ph = PH(u), { pick, p } = matchSet(u), nLines = Math.ceil(u.write.max / 11) + 2;
  return `<section class="page"><div class="band"><div class="k">Woche ${u.n} · Einheit ${esc(u.id)} · ${esc(ph.id)} ${esc(ph.de)}</div>
<h1>${esc(u.t.de)}</h1>${ar(u.t.ar)}<div style="margin-top:3mm"><span class="chip" style="background:${LVC[u.lv]}">${esc(u.lv)}</span><span class="chip" style="background:rgba(255,255,255,.15)">${esc(u.g.de)}</span></div></div>
<div class="two"><div class="box"><h3 class="mt0">Nach dieser Einheit können Sie …</h3><ul>${u.goal.map((g) => `<li>${esc(g.de)}${ar(g.ar, 'div', 'sm mut')}</li>`).join('')}</ul></div>
<div class="box gold"><h3>Thema der Woche</h3><ul>${u.warm.map((g) => `<li>${esc(g.de)}${ar(g.ar, 'div', 'sm mut')}</li>`).join('')}</ul></div></div>
<div class="box red"><b>Pflicht vor der nächsten Session</b> <span class="sm">– ohne diese Liste keine Buchung</span><ul class="ck" style="margin-top:2mm">${STEPS.map(([de, a]) => `<li>${esc(de)} <span class="mut sm">${esc(a)}</span></li>`).join('')}</ul></div>

<h2><span class="n">1</span>Video<span class="ar">الفيديو</span></h2>${videoBox(u)}${mcList(u, 'vq', u.vq)}

<h2><span class="n">2</span>Wortschatz<span class="ar">الكلمات</span></h2>
<table><tr><th>#</th><th>Wort</th><th class="ar">المعنى</th><th>Beispiel</th></tr>${u.w.map((w, i) => `<tr><td class="mut">${i + 1}</td><td><b>${esc(w[0])}</b></td><td class="ar">${esc(w[1])}</td><td>${esc(w[3])}</td></tr>`).join('')}</table>
<div class="box"><h3>Zuordnen <span class="mut sm">· وصّل الكلمة بمعناها</span></h3><div class="two"><ol>${pick.map((w) => `<li>${esc(w[0])} ____</li>`).join('')}</ol><ol type="a" class="ar" dir="rtl">${p.map((i) => `<li>${esc(pick[i][1])}</li>`).join('')}</ol></div>
<h3>Drei eigene Sätze mit neuen Wörtern</h3>${lines(3)}</div>

<h2><span class="n">3</span>Redemittel<span class="ar">جمل جاهزة</span></h2>
${[...new Set(u.r.map((r) => r[0]))].map((g) => `<div class="q"><b style="color:var(--navy)">${esc(g)}</b>${u.r.filter((r) => r[0] === g).map(([, de, a]) => `<div class="row" style="justify-content:space-between;gap:4mm"><span>${esc(de)}</span>${ar(a, 'span', 'sm mut')}</div>`).join('')}</div>`).join('')}

<h2><span class="n">4</span>Dialog<span class="ar">الحوار</span></h2>
<div class="box soft"><b>Situation:</b> ${esc(u.sit.de)}${ar(u.sit.ar, 'div', 'sm mut')}<p class="sm">${Object.entries(u.who).map(([k, w]) => `<b>${k}</b> = ${esc(w.de)}`).join(' · ')}</p>
<p class="sm"><b>Erst hören, dann lesen:</b> Hören Sie den Dialog auf der Plattform einmal ohne Text und beantworten Sie die Fragen. Danach lesen Sie mit.</p></div>
${mcList(u, 'q', u.q)}
<table><tr><th>Richtig oder falsch?</th><th style="width:12mm">R</th><th style="width:12mm">F</th></tr>${u.rf.map((x) => `<tr><td>${esc(x.q)}</td><td>☐</td><td>☐</td></tr>`).join('')}</table>
<div class="dl" style="margin-top:3mm">${u.lines.map(([w, de, a], i) => `<div class="mut">${i + 1}</div><div><span class="w" style="color:${{ A: '#C2410C', B: '#1D4ED8', C: '#7C3AED', D: '#047857' }[w]}">${w}:</span> ${esc(de)}</div>${ar(a)}`).join('')}</div>

<h2><span class="n">5</span>Grammatik: ${esc(u.g.de)}<span class="ar">${esc(u.g.ar)}</span></h2>
${u.gr.map((g) => `<div class="box soft">${ar(g.ar)}<div class="sm mut" style="margin-top:1mm">${esc(g.en)}</div></div>`).join('')}
${u.gt.length ? `<table><tr>${u.gt[0].map((h) => `<th>${esc(h)}</th>`).join('')}</tr>${u.gt.slice(1).map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table>` : ''}
<h3>Beispiele</h3><ul>${u.gx.map(([de, a]) => `<li>${esc(de)} <span class="ar sm mut" dir="rtl">– ${esc(a)}</span></li>`).join('')}</ul>
<h3>Typische Fehler</h3><table>${u.mist.map(([w, r, x]) => `<tr><td class="wrong">✗ ${esc(w)}</td><td class="right">✓ ${esc(r)}</td><td class="ar sm">${esc(x)}</td></tr>`).join('')}</table>
<h3>Übungen</h3>${mcList(u, 'gq', u.gq)}

<h2><span class="n">6</span>Übersetzung<span class="ar">ترجم للألماني</span></h2>
${u.tr.map((t, i) => `<div class="q"><b class="nr">${i + 1}.</b> ${ar(t.ar, 'span')}${lines(1)}</div>`).join('')}

<h2><span class="n">7</span>Diktat und Shadowing<span class="ar">الإملاء والشادوينج</span></h2>
<div class="two"><div class="box"><h3>Diktat</h3><p class="sm">Hören Sie auf der Plattform und schreiben Sie genau (mit Groß- und Kleinschreibung).</p>${u.dict.map((n, i) => `<div><b>${i + 1}.</b> (Dialogsatz ${n})${lines(2)}</div>`).join('')}</div>
<div class="box"><h3>Shadowing</h3><p class="sm">Hören, gleichzeitig mitsprechen, aufnehmen. Dreimal pro Satz.</p>${u.shadow.map((n) => `<div class="q"><span class="mut">${n}.</span> ${esc(u.lines[n - 1][1])}<div class="sm">☐ ☐ ☐</div></div>`).join('')}</div></div>

<h2><span class="n">8</span>Rollenspiel<span class="ar">رول بلاي</span></h2>
<div class="two">${u.role.map((r) => `<div class="box gold"><b>Rolle ${esc(r.r)}: ${esc(r.t)}</b><p>${esc(r.de)}</p>${ar(r.ar, 'div', 'sm')}</div>`).join('')}</div>

<h2><span class="n">9</span>Schreiben → Trainer<span class="ar">الكتابة</span></h2>
<div class="box"><p>${esc(u.write.de)}</p>${ar(u.write.ar, 'div', 'sm mut')}<p class="sm"><b>${u.write.min}–${u.write.max} Wörter.</b> Abgabe auf der Plattform; das Muster sehen Sie nach dem Senden.</p>${lines(nLines)}</div>

<h2><span class="n">10</span>Sprachnachricht → Trainer<span class="ar">رسالة صوتية</span></h2>
<div class="box"><p>${esc(u.speak.de)}</p>${ar(u.speak.ar, 'div', 'sm mut')}<p class="sm"><b>${u.speak.sec} Sekunden.</b> Notizen (keine ganzen Sätze):</p>${lines(3)}</div>

<h2><span class="n">+</span>Zusätzlich<span class="ar">زيادة</span></h2>
<div class="box soft"><ul>${u.hw.map((h) => `<li>${esc(h.de)}${ar(h.ar, 'div', 'sm mut')}</li>`).join('')}${u.listen.map((l) => `<li><b>${esc(l.n)}</b> <span class="sm mut">${esc(l.url)}</span>${ar(l.ar, 'div', 'sm mut')}</li>`).join('')}${u.more.map((m) => `<li><b>${esc(m.t)}</b> <span class="sm mut">${esc(m.ch)} · youtu.be/${esc(m.id)}</span>${ar(m.ar, 'div', 'sm mut')}</li>`).join('')}</ul></div>
<div class="box"><h3>Selbstcheck</h3><ul class="ck" style="columns:1">${u.goal.map((g) => `<li>${esc(g.de)}</li>`).join('')}</ul><p class="sm mut">Unterschrift Trainer/in: ____________________ Datum: __________</p></div></section>`; };

// ------------------------------------------------------------------ trainer handbook: one unit
const plan = (u, s) => { let t = 0; const rows = u.plan.filter((p) => p.s === s); return `<table><tr><th style="width:18mm">Zeit</th><th style="width:11mm">Min.</th><th style="width:30mm">Phase</th><th>Aktivität</th></tr>${rows.map((p) => { const a = t; t += p.min; return `<tr><td>${mmss(a * 60).replace(/:00$/, '')}–${mmss(t * 60).replace(/:00$/, '')}</td><td>${p.min}</td><td><b>${esc(p.ph)}</b></td><td>${esc(p.de)}</td></tr>`; }).join('')}</table>`; };
const tUnit = (u) => { const ph = PH(u), { pick, p } = matchSet(u);
  return `<section class="page"><div class="band"><div class="k">Woche ${u.n} · Einheit ${esc(u.id)} · ${esc(ph.id)} ${esc(ph.de)} · Trainer</div><h1>${esc(u.t.de)}</h1>${ar(u.t.ar)}
<div style="margin-top:3mm"><span class="chip" style="background:${LVC[u.lv]}">${esc(u.lv)}</span><span class="chip" style="background:rgba(255,255,255,.15)">${esc(u.g.de)}</span></div></div>
<div class="two"><div class="box"><h3>Lernziele</h3><ul>${u.goal.map((g) => `<li>${esc(g.de)}</li>`).join('')}</ul></div><div class="box gold"><h3>Warm-up-Fragen</h3><ul>${u.warm.map((g) => `<li>${esc(g.de)}</li>`).join('')}</ul></div></div>
<h2><span class="n">▶</span>Material</h2>${videoBox(u, true)}
${u.more.length ? `<p class="sm"><b>Mehr:</b> ${u.more.map((m) => `${esc(m.t)} (${esc(m.ch)}, youtu.be/${esc(m.id)})`).join(' · ')}</p>` : ''}
<p class="sm"><b>Hören:</b> ${u.listen.map((l) => `${esc(l.n)} – ${esc(l.url)}`).join(' · ')}</p>
<h2><span class="n">S1</span>Session 1 · 120 Minuten</h2>${plan(u, 'S1')}
<h2><span class="n">S2</span>Session 2 · 120 Minuten</h2>${plan(u, 'S2')}
<div class="box red sm"><b>Vor Session 1 und 2 prüfen:</b> Hausaufgaben der Vorwoche komplett? Die Plattform sperrt die Buchung sonst automatisch; im Zweifel zählt die Liste im Trainerbereich. Wer ohne Hausaufgabe erscheint, hört zu, spricht aber nicht in Rollenspielen mit.</div>
<h2><span class="n">✎</span>Hinweise</h2>${u.tip.map((t) => `<div class="box gold">${esc(t)}</div>`).join('')}
<h2><span class="n">☎</span>Rollenkarten</h2><div class="two">${u.role.map((r) => `<div class="box"><b>${esc(r.r)}: ${esc(r.t)}</b><p class="sm">${esc(r.de)}</p></div>`).join('')}</div>
<h2><span class="n">✓</span>Lösungen</h2>
<table class="key"><tr><th style="width:36mm">Teil</th><th>Lösung</th></tr>
<tr><td>Video</td><td><b>${mcKey(u, 'vq', u.vq)}</b>${u.key.length ? `<br><span class="sm">${esc(u.key.join(' '))}</span>` : ''}</td></tr>
<tr><td>Zuordnen</td><td><b>${pick.map((_, i) => `${i + 1} ${'abcdefgh'[p.indexOf(i)]}`).join(' · ')}</b></td></tr>
<tr><td>Dialog</td><td><b>${mcKey(u, 'q', u.q)}</b><br>${u.q.map((x, i) => `<span class="sm">${i + 1}: ${esc(x.o[0])}</span>`).join('<br>')}</td></tr>
<tr><td>Richtig/falsch</td><td><b>${u.rf.map((x, i) => `${i + 1} ${x.a === 0 ? 'R' : 'F'}`).join(' · ')}</b> ${u.rf.map((x) => ar(x.x, 'span', 'sm')).join(' · ')}</td></tr>
<tr><td>Grammatik</td><td>${u.gq.map((x, i) => `<div><b>${i + 1} ${mc(`${u.id}:gq:${i}`, x.o).right}</b> – ${esc(x.o[0])} <span class="ar sm mut" dir="rtl">${esc(x.x)}</span></div>`).join('')}</td></tr>
<tr><td>Übersetzung (Muster)</td><td>${u.tr.map((t, i) => `<div>${i + 1}. ${esc(t.de)}</div>`).join('')}</td></tr>
<tr><td>Diktat</td><td>${u.dict.map((n, i) => `<div>${i + 1}. ${esc(u.lines[n - 1][1])}</div>`).join('')}</td></tr></table>
<h3>Schreiben: Musterlösung (${words(u.model.join(' '))} Wörter; verlangt ${u.write.min}–${u.write.max})</h3>
<div class="box soft">${u.model.map((m) => `<p>${esc(m)}</p>`).join('')}</div>
<p class="sm"><b>Bewertung Schreiben:</b> Aufgabe vollständig (alle Punkte) · Register (Sie-Form, Anrede, Gruß) · Struktur und Absätze · Grammatik dieser Einheit richtig angewendet · Wortzahl. Rückmeldung auf der Plattform innerhalb von 48 Stunden.</p>
<p class="sm"><b>Sprachnachricht (${u.speak.sec} s):</b> ${esc(u.speak.de)} – Bewertung nach den Kriterien Aussprache/Flüssigkeit, Sprache, Struktur des Rasters.</p>
<h3>Dialog mit Übersetzung</h3><div class="dl">${u.lines.map(([w, de, a], i) => `<div class="mut">${i + 1}</div><div><span class="w">${w}:</span> ${esc(de)}</div>${ar(a)}`).join('')}</div></section>`; };

const curTable = () => `<h2><span class="n">≡</span>Curriculum: 24 Wochen, 48 Sessions<span class="ar">تقسيم المنهج</span></h2>
<table class="toc"><tr><th>Wo.</th><th>Einheit</th><th>Thema</th><th>Grammatik</th><th>Video (Ausschnitt)</th><th>Schreiben</th></tr>${U.map((u) => `<tr><td>${u.n}</td><td style="color:${LVC[u.lv]};font-weight:800">${esc(u.id)}</td><td>${esc(u.t.de)}</td><td>${esc(u.g.de)}</td><td class="sm">${esc(u.video.ch)}, ${mmss(u.video.a)}–${mmss(u.video.b)}</td><td class="sm">${u.write.min}–${u.write.max} W.</td></tr>`).join('')}</table>
<p class="sm mut">Pro Einheit: ${Math.round(U.reduce((s, u) => s + u.w.length, 0) / U.length)} Wörter, ${Math.round(U.reduce((s, u) => s + u.r.length, 0) / U.length)} Redemittel, ${Math.round(U.reduce((s, u) => s + u.lines.length, 0) / U.length)} Dialogzeilen, ${Math.round(U.reduce((s, u) => s + u.gq.length, 0) / U.length)} Grammatikübungen, Video mit Transkript, Übersetzung, Diktat, Shadowing, Rollenspiel, Schreiben, Sprachnachricht, Wochentest.
Gesamt: ${U.reduce((s, u) => s + u.w.length, 0)} Wörter · ${U.reduce((s, u) => s + u.r.length, 0)} Redemittel · ${U.reduce((s, u) => s + u.lines.length, 0)} Dialogzeilen · ${U.reduce((s, u) => s + u.gq.length + u.vq.length + u.q.length + u.rf.length, 0)} Aufgaben mit Lösung · ${U.reduce((s, u) => s + u.tr.length, 0)} Übersetzungssätze.</p>`;

const tracker = () => `<section class="page"><h2><span class="n">☐</span>Hausaufgaben-Tracker (pro Teilnehmer/in)<span class="ar">متابعة الواجبات</span></h2>
<p>Name: ______________________________ Gruppe: __________ Start: __________</p>
<table class="sheet"><tr><th>Wo.</th>${STEPS.map((s) => `<th style="font-size:6.6pt;writing-mode:vertical-rl;transform:rotate(180deg);height:30mm">${esc(s[0])}</th>`).join('')}<th style="font-size:7pt">Anw. S1</th><th style="font-size:7pt">Anw. S2</th></tr>${U.map((u) => `<tr><td style="height:7.2mm">${u.n}</td>${STEPS.map(() => '<td></td>').join('')}<td></td><td></td></tr>`).join('')}</table></section>
<section class="page">${rubric(true)}<p>Teilnehmer/in: __________________________ Datum: __________ Teil: ☐ Anruf ☐ E-Mail ☐ Interview</p><p>Summe: ______ / 35 · Bestanden ☐ · Empfehlung (≥ 28 + Zustimmung) ☐</p>${lines(6)}</section>`;

const studentHTML = () => `${cover('Arbeitsbuch', 'كتاب الطالب – خدمة العملاء بالألماني من B1 لحد C1', 'Arbeitsbuch für Teilnehmende')}
<section>${courseMap()}</section><section class="page">${rules()}</section><section class="page">${listen()}${rubric(false)}</section>${U.map(sUnit).join('')}`;
const trainerHTML = () => `${cover('Trainerhandbuch', 'دليل المدرّب – كل الخطط والحلول والتقييم', 'Handbuch für Trainerinnen und Trainer')}
<section><h2><span class="n">i</span>So benutzen Sie dieses Handbuch</h2><div class="box soft">Jede Einheit = eine Woche = zwei Sessions à 120 Minuten. Die Teilnehmenden arbeiten zwischen den Sessions etwa sechs Stunden auf der Plattform (Video mit Transkript, Wörter, Dialog mit Aufnahme, Grammatik, Übersetzung, Diktat, Shadowing, Simulation, Schreiben, Sprachnachricht, Wochentest) und im Arbeitsbuch. Session 1 bringt Input und erstes Training, Session 2 Anwendung und Prüfung. Die Zeitpläne sind auf die Minute geplant; die Summe jeder Session ist 120.</div>
<div class="box gold">Die Lösungsbuchstaben im Handbuch passen zu den Antwortbuchstaben im Arbeitsbuch (gleiche Reihenfolge). Die Videos sind kurze, verlinkte Ausschnitte öffentlicher YouTube-Kanäle; zeigen Sie sie über YouTube und nennen Sie immer den Kanal.</div></section>
${courseMap()}<section class="page">${rules()}${rubric(false)}</section><section class="page">${curTable()}</section>${U.map(tUnit).join('')}${tracker()}`;

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch(); const pg = await b.newPage();
  let html = '';
  await pg.route('**/*', (r) => { const u = new URL(r.request().url()); if (u.hostname !== 'local.test') return r.abort();
    if (u.pathname === '/') return r.fulfill({ contentType: 'text/html', body: html });
    const f = path.join(PUB, u.pathname); if (!f.startsWith(PUB) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
    r.fulfill({ body: fs.readFileSync(f), contentType: f.endsWith('.css') ? 'text/css' : f.endsWith('.svg') ? 'image/svg+xml' : f.endsWith('.js') ? 'text/javascript' : 'font/woff2' }); });
  const foot = (name) => `<div style="font:7.5px Inter,Arial,sans-serif;color:#8A93A6;width:100%;padding:0 15mm;display:flex;justify-content:space-between"><span>Train to Hire · ${name}</span><span>${LIC ? `Lizenziert für ${esc(LIC)} · ` : ''}© Dabei Deutsch · nicht zur Weitergabe</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;
  for (const [file, name, body] of [['Train_to_Hire_Arbeitsbuch.pdf', 'Arbeitsbuch', studentHTML()], ['Train_to_Hire_Trainerhandbuch.pdf', 'Trainerhandbuch', trainerHTML()]]) {
    html = `<!doctype html><html lang="de"><head><meta charset="utf-8"><link rel="stylesheet" href="/assets/fonts/main.css"><script src="/assets/vendor/qrcode.min.js"></script><style>${CSS}</style></head><body>${body}</body></html>`;
    await pg.goto('http://local.test/'); await pg.evaluate(() => document.fonts.ready);
    const nq = await pg.evaluate(() => { const q = document.querySelectorAll('.qr[data-q]'); q.forEach((el) => new window.QRCode(el, { text: el.dataset.q, width: 192, height: 192, correctLevel: window.QRCode.CorrectLevel.M })); return q.length; });
    await pg.pdf({ path: path.join(OUT, file), format: 'A4', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: foot(name) });
    console.log(`${file}: ${(fs.statSync(path.join(OUT, file)).size / 1e6).toFixed(1)} MB, ${nq} QR codes`);
  }
  await b.close();
})();
