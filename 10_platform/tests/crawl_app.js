// Run from 10_platform: node tests/crawl_app.js [gate|open|trial|hire] [ar|en|de] [levels]   (needs the site on :8788)
// Opens every section and every lesson of the student app on a phone screen (390 px) the way a tap does and reports: a page
// that could not be drawn (data-crash), JavaScript errors, failed own requests, broken pictures, sideways scrolling, texts
// like «undefined». CK=<cookie> walks an account that exists already (its real state) instead of a new one. gate = a paying student at the start of the course, open = a student who may open everything.
const { chromium } = require('playwright'); const fs = require('fs'); const { sql } = require('./fixture');
const L = process.env.BASE || 'http://127.0.0.1:8788', kind = process.argv[2] || 'open', lang = process.argv[3] || 'ar', LVS = (process.argv[4] || 'A1,A2,B1,B2,C1').split(',');
const J = (f) => JSON.parse(fs.readFileSync(__dirname + '/../public/learn/' + f + '.json', 'utf8')), h = { 'content-type': 'application/json' };
(async () => {
  const T = String(Date.now()).slice(-7) + process.pid % 10, post = async (p, b, c) => fetch(L + p, { method: 'POST', headers: { ...h, ...(c ? { Cookie: c } : {}) }, body: JSON.stringify(b) }), ck = (r) => (r.headers.get('set-cookie') || '').split(';')[0];
  const A = ck(await post('/api/admin/login', { password: process.env.ADMIN_PW || 'local-test-pass-123' })), email = `crawl${T}@example.com`;
  const S = process.env.CK || ck(await post('/api/auth/register', { first_name: 'Crawl', last_name: 'Test', phone: '010' + T, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1999-01-02', birth_place: 'Cairo', lang }));
  const uid = process.env.CK ? 0 : sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id;
  if (kind !== 'trial' && uid) { const en = await (await post('/api/admin/students', { id: uid, action: 'enroll', levels: ['A1', 'A2', 'B1', 'B2', 'C1'], package: kind === 'hire' ? 'hire' : 'komplett', months: 6, sessions: 3, trainer_id: '', course_gate: kind === 'gate' }, A)).json(); if (!en.ok) throw new Error('enrol: ' + JSON.stringify(en)); }
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 390, height: 800 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), i = S.indexOf('=');
  await c.addCookies([{ name: S.slice(0, i), value: S.slice(i + 1), url: L }]); await c.addInitScript((l) => { try { localStorage.setItem('dd_lang', l); } catch {} }, lang);
  await c.route((u) => !u.href.startsWith(L), (r) => r.abort());
  const jobs = [], G = J('grammar'), R = J('reading'), H = J('listening'), W = J('writing'), P = J('speaking'), F = J('fun'), E = J('exams');
  for (const v of ['home', 'learn', 'hw', 'msgs', 'sess', 'exam', 'certs', 'files', 'mybooks', 'rank', 'placement', 'germany', 'watch', 'shop', 'acct', 'profile', 'kids', 'hire', 'interview', 'beruf']) jobs.push([v]);
  for (const lv of LVS) { for (const v of ['learn', 'read', 'write', 'prep', 'fun', 'words', 'gram', 'speak', 'hear', 'dict']) jobs.push([v, lv]);
    const add = (v, l, m = (x) => x.id) => l.filter((x) => x.lv === lv).forEach((x) => jobs.push([v, lv, m(x)]));
    add('gram', G.topics); add('read', R.texts); add('dict', R.texts); add('words', R.texts, (x) => 't:' + x.id); add('hear', H.items); add('write', W.tasks); add('speak', P.units); add('speak', R.texts); add('fun', F.items);
    ((E.tests || {})[lv] || []).forEach((t) => jobs.push(['prep', lv, t.id])); for (const m of ['mock1', 'mock2', 'mock3', 'mock4']) jobs.push(['prep', lv, m]); }
  const total = jobs.length, bad = new Map(), note = (m, w) => { if (!bad.has(m)) bad.set(m, []); bad.get(m).push(w); };
  const run = async () => { const p = await c.newPage(); let at = 'start'; p.on('pageerror', (e) => note('js error: ' + e.message.slice(0, 160), at)); p.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(L) && !/\/learn\/img\/gen\//.test(r.url()) && !(r.status() === 429 && /\/api\/activity$/.test(r.url())))   /* the limit for one account: a person does not open 700 pages in two minutes */
      note(`request ${r.status()} ${r.url().slice(L.length).split('?')[0]}`, at); });
    p.on('dialog', (d) => d.dismiss().catch(() => {})); await p.goto(L + '/app/'); await p.waitForSelector('#nav [data-v]', { state: 'attached' }); 
    for (let j; (j = jobs.shift());) { at = j.join('/');
      const r = await p.evaluate(async (j) => { const el = document.createElement('button'), one = j.length === 1; if (one) el.dataset.go = j[0]; else el.dataset.lgo = JSON.stringify(j); const dlg = document.getElementById('seqDlg'); if (dlg) dlg.remove(); { const V0 = document.querySelector('main'); if (V0 && V0.querySelector('[data-crash]')) V0.querySelector('[data-crash]').removeAttribute('data-crash'); } document.body.appendChild(el); el.click(); el.remove();
        const V = document.querySelector('main') || document.body, t0 = Date.now(); let last = '', same = 0; while (Date.now() - t0 < 9000) { await new Promise((r) => setTimeout(r, 60)); const busy = V.querySelector('[aria-busy="true"]'), n = V.innerHTML.length + ''; same = !busy && n === last ? same + 1 : 0; last = n; if (same >= 4) break; }
        const o = [], x = V.querySelector('[data-crash]'), t = V.innerText; if (x) o.push('CRASH ' + x.dataset.crash); if (V.querySelector('[aria-busy="true"]')) o.push('still loading after 9 s'); if (t.trim().length < 25 && !document.getElementById('seqDlg')) o.push('empty page');
        const m = t.match(/.{0,25}(\bundefined\b|\bNaN\b|\[object ).{0,25}/); if (m) o.push('text: ' + m[0]);
        // counted things in Arabic: 3–10 with the plural, 11 and more with the singular («168 كلمة», «3 صفحات»)
        if (document.documentElement.lang === 'ar') { const ONE = 'كلمة|صفحة|درس|درسًا|يوم|يومًا|خطوة|سؤال|سؤالًا|تمرين|تمرينًا|فصل|فصلًا|واجب|واجبًا|دقيقة|ساعة|حصة|جلسة|رسالة|نقطة|محاولة|جملة|بطاقة|شهر|شهرًا|أسبوع|أسبوعًا|كتاب|كتابًا|صورة|نص|نصًا|ثانية', MANY = 'كلمات|صفحات|دروس|أيام|خطوات|أسئلة|تمارين|فصول|واجبات|دقائق|ساعات|حصص|جلسات|رسائل|نقاط|محاولات|جمل|بطاقات|أشهر|شهور|أسابيع|كتب|صور|نصوص|ثوانٍ';
          for (const e of V.querySelectorAll('*')) { const tx = [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join(' '); if (!/\d/.test(tx) || !e.offsetParent) continue; for (const m of tx.matchAll(new RegExp(`(?<![\\d.:/٪%–-])(\\d+) (${ONE}|${MANY})(?![\\u0600-\\u06FF])`, 'g'))) { const n = +m[1] % 100, few = n > 2 && n < 11, pl = MANY.split('|').includes(m[2]); if (+m[1] > 0 && (few !== pl)) o.push('count: ' + m[0]); } } }
        const w = document.documentElement.scrollWidth - document.documentElement.clientWidth; if (w > 1) o.push('wider than the screen by ' + w);
        for (const im of V.querySelectorAll('img')) if (im.complete && !im.naturalWidth && im.src.startsWith(location.origin)) o.push('broken picture ' + new URL(im.src).pathname);
        // a text column squeezed to one word a line
        for (const e of V.querySelectorAll('button,a,h2,h3,p,.ct')) if (e.offsetWidth && e.offsetWidth < 90 && e.offsetHeight > 150 && e.innerText.length > 25 && !e.querySelector('img')) o.push('squeezed text: ' + e.innerText.slice(0, 40).replace(/\s+/g, ' '));
        return o; }, j).catch((e) => ['evaluate ' + e.message.slice(0, 120)]);
      r.forEach((x) => note(x, at)); if (r.some((x) => x.startsWith('evaluate'))) { await p.goto(L + '/app/').catch(() => {}); await p.waitForSelector('#nav [data-v]', { state: 'attached' }).catch(() => {}); } }
    await p.close(); };
  await Promise.all([run(), run(), run()]); await b.close();
  for (const [m, w] of bad) console.log(`FAIL ${m} — ${w.length}× ${[...new Set(w)].slice(0, 5).join(', ')}`);
  console.log(`\n${total - new Set([...bad.values()].flat()).size} passed, ${bad.size} failed  (${kind} ${lang} ${LVS}: ${total} pages)`); process.exit(bad.size ? 1 : 0);
})().catch((e) => { console.log('FAIL crashed — ' + (e.stack || e)); process.exit(1); });
