// The level exam of a real (local) student, phone size: the speaking recording survives a reload and a closed browser, an empty part is
// named before the hand-in, one hand-in, the repetition brings the second form, readiness for the official exam; and a children's plan
// has neither the course nor the exam for adults.   BASE=http://127.0.0.1:8788 node tests/exam_forms.js   (from 10_platform, local D1)
const { chromium } = require('playwright'), fs = require('fs'), os = require('os'), path = require('path'), { sql } = require('./fixture'), { appReady, openTab } = require('./_nav');
const L = process.env.BASE || 'http://127.0.0.1:8788', PW = process.env.ADMIN_PW || 'local-test-pass-123', st = String(Date.now()).slice(-8), J = JSON.stringify;
let pass = 0, fail = 0; const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c || x == null ? '' : ' — ' + (typeof x === 'string' ? x : J(x)).slice(0, 300))); };
const W = fs.readFileSync(path.join(__dirname, '../public/_worker.js'), 'utf8'), tab = (n) => require('vm').runInNewContext('(' + new RegExp('\\nconst ' + n + ' = (\\{[\\s\\S]*?\\n\\});\\n').exec(W)[1] + ')'), F = [tab('EXAM'), tab('EXAM2'), tab('EXAM3')];
(async () => {
  for (const lv of Object.keys(F[0])) { const f = F.map((x) => x[lv]), n = (x) => J([x.g.length, x.r.items.length, x.h.map((h) => h.items.length)]); ok(`${lv}: three forms of the same length`, f.every((x) => x && n(x) === n(f[0])));
    for (const [i, k] of [[0, 1], [0, 2], [1, 2]]) { const a = f[i], b = f[k]; ok(`${lv}: forms ${i + 1} and ${k + 1} share no question, text or recording`, !a.g.some((x) => b.g.some((y) => y[0] === x[0])) && a.r.text !== b.r.text && a.w !== b.w && a.s !== b.s && !a.h.some((x) => b.h.some((y) => J(x.lines) === J(y.lines)))); }
    for (const k of [1, 2]) { const b = f[k], pos = [0, 0, 0]; [...b.g, ...b.r.items, ...b.h.flatMap((h) => h.items)].filter((x) => x[1].length === 3).forEach((x) => pos[x[2]]++); ok(`${lv}: form ${k + 1}, right answers are spread over the options`, pos.every((x) => x >= 2), pos); } }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'examf-')), open = () => chromium.launchPersistentContext(dir, { viewport: { width: 390, height: 844 }, permissions: ['microphone'], args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
  let c = await open(), errs = []; const SEEN = [];
  try {
    // own cookies (they are «Secure», which only a browser keeps on localhost)
    let A = '', S = ''; const call = async (m, p, d, ck) => { const r = await fetch(L + p, { method: m, headers: { origin: L, 'content-type': 'application/json', 'CF-Connecting-IP': '192.0.2.' + (1 + Date.now() % 250), ...(ck ? { cookie: ck } : {}) }, ...(d ? { body: J(d) } : {}) }); return { s: r.status, j: await r.json().catch(() => ({})), c: (r.headers.getSetCookie() || []).map((x) => x.split(';')[0]).join('; ') }; }, post = (p, d) => call('POST', p, d, S), get = (p) => call('GET', p, null, S);
    const student = async (k, pkg, levels) => { const email = `${k}${st}@example.com`; A = (await call('POST', '/api/admin/login', { password: PW })).c; const r = await call('POST', '/api/auth/register', { first_name: 'QA', last_name: 'Student', email, phone: (k === 'xk' ? '011' : '010') + st, password: 'Local-test-123', country: 'Egypt', city: 'Cairo', birth_date: '1999-09-09', birth_place: 'Cairo', lang: 'en' }); S = r.c;
      const id = sql(`SELECT id FROM users WHERE email='${email}'`)[0].id, e = await call('POST', '/api/admin/students', { id, action: 'enroll', package: pkg, levels, months: 6, sessions: 0, trainer_id: '', course_gate: false }, A); ok(`${k}: student with ${pkg}`, r.j.ok && e.j.ok, [r, e]);
      await c.addCookies(S.split('; ').map((x) => ({ name: x.split('=')[0], value: x.slice(x.indexOf('=') + 1), url: L, expires: Date.now() / 1000 + 864e3 }))); return id; };
    const id = await student('xf', 'a1', ['A1']); await get('/api/me/assignments');
    sql(`INSERT INTO submissions (user_id,assignment_id,created,text,status,grade) SELECT ${id},id,strftime('%Y-%m-%dT%H:%M:%fZ','now'),'done','reviewed',90 FROM assignments WHERE level='A1' AND required=1`);
    let p; const page = async () => { p = c.pages()[0] || await c.newPage(); p.on('pageerror', (e) => { if (!/gis is not defined/.test(e.message)) errs.push(e.message); }); await p.route((u) => u.origin !== L, (r) => r.abort()); }, exam = async () => { await p.goto(L + '/app/?lang=en'); await appReady(p); await openTab(p, 'exam'); await p.waitForSelector('#exGo, #exAsk'); if (await p.isVisible('#exGo')) await p.click('#exGo'); await p.waitForSelector('#exAsk'); }, there = () => p.waitForFunction(() => { const a = document.querySelector('#exPb'); return a && !a.classList.contains('hide') && /^blob:/.test(a.src); }, null, { timeout: 8000 }).then(() => true, () => false);
    await page(); await exam();
    ok('first exam: first form', (await p.textContent('#teil2')).includes(F[0].A1.r.text.split('\n').pop().slice(0, 40)));
    await p.click('#exAsk'); const w0 = await p.textContent('#exConfT'); ok('empty writing and speaking are named before the hand-in', /Writing and speaking are empty and count as 0/.test(w0) && /cannot change/.test(w0), w0); await p.click('#exBack');
    await p.click('#exRec'); await p.waitForTimeout(2100); await p.click('#exRec'); ok('recording can be played', await there()); await p.waitForFunction(() => /saved/.test(document.querySelector('#exRs').textContent), null, { timeout: 8000 }).catch(() => {}); ok('the page says that it is saved', /saved/.test(await p.textContent('#exRs')), await p.textContent('#exRs'));
    await p.fill('#exW', 'Hallo Tom, am Samstag habe ich Zeit. Ich komme um acht Uhr.');
    const at0 = (await get('/api/me/exam')).j.attempt.id; await exam(); ok('reload: the recording is still there', await there()); ok('reload: the same attempt', (await get('/api/me/exam')).j.attempt.id === at0);
    await c.close(); c = await open(); await page(); await exam(); ok('browser closed and opened again: recording and text are there', (await there()) && /Samstag/.test(await p.inputValue('#exW')));
    ok('the recording has sound length', await p.evaluate(async () => { const a = document.querySelector('#exPb'); a.muted = true; await a.play().catch(() => {}); await new Promise((f) => setTimeout(f, 700)); return a.currentTime > 0.3 && !a.error; }));
    const all = async (f) => { for (const [k, items] of [['g', f.g], ['r', f.r.items], ...f.h.map((h, i) => [`h${i}_`, h.items])]) for (let i = 0; i < items.length; i++) await p.check(`input[name="${k}${i}"][value="${items[i][2]}"]`); }; await all(F[0].A1);
    await p.click('#exAsk'); const w1 = await p.textContent('#exConfT'); ok('all parts filled: no warning', !/empty/.test(w1), w1);
    let sent = 0; p.on('request', (r) => { if (r.method() === 'POST' && /\/api\/me\/exam(\?|$)/.test(r.url())) sent++; else if (r.method() === 'POST') SEEN.push(r.url()); });
    await p.evaluate(() => { const b = document.querySelector('#exSend'); b.click(); b.click(); }); await p.waitForFunction(() => !document.querySelector('#exSend'), null, { timeout: 60000 });
    const E1 = sql(`SELECT id, passed, score, detail FROM exams WHERE user_id = ${id}`).map((x) => ({ ...x, d: JSON.parse(x.detail) })); ok('one hand-in, with the recording', E1.length === 1 && sent === 1 && E1[0].d.audio_key, [E1.length, sent, SEEN, E1[0] && Object.keys(E1[0].d)]);
    ok('every right answer counted', E1[0].d.detail.Lesen === 100 && E1[0].d.detail['Hören'] === 100, E1[0].d.detail); ok('the form is noted', E1[0].d.form === 1);
    ok('nothing left on the device', await p.evaluate(() => new Promise((f) => { const q = indexedDB.open('dd_rec'); q.onsuccess = () => { try { const k = q.result.transaction('r').objectStore('r').getAllKeys(); k.onsuccess = () => f(!k.result.length); } catch { f(true); } }; q.onerror = () => f(true); })));
    ok('a second hand-in is refused', !(await post('/api/me/exam', { answers: {}, writing: 'x' })).j.ok && sql(`SELECT COUNT(*) n FROM exams WHERE user_id = ${id}`)[0].n === 1);
    // not passed four days ago → the second form
    sql(`UPDATE exams SET passed = 0, score = 40, created = '${new Date(Date.now() - 4 * 864e5).toISOString()}' WHERE user_id = ${id}`); await exam();
    ok('repetition: the second form', (await p.textContent('#teil2')).includes(F[1].A1.r.text.split('\n').pop().slice(0, 40)) && !(await p.textContent('#teil1')).includes(F[0].A1.g[0][0]) && (await p.textContent('#teil4')).includes(F[1].A1.w.slice(0, 40)));
    ok('no recording of the first exam in the second', !(await p.isVisible('#exPb'))); ok('the answer keys are not sent', !/"a":|"k":|answer/.test(J((await get('/api/me/exam')).j.exam)));
    await all(F[1].A1); await p.fill('#exW', 'Hallo Ali, wir spielen am Samstag um drei Uhr im Park. Bring bitte den Ball mit.');
    await p.click('#exAsk'); const w2 = await p.textContent('#exConfT'); ok('only speaking is empty: said so', /Speaking has no recording/.test(w2), w2); await p.click('#exSend'); await p.waitForFunction(() => !document.querySelector('#exSend'), null, { timeout: 60000 });
    const E2 = sql(`SELECT id, detail FROM exams WHERE user_id = ${id} ORDER BY id DESC LIMIT 1`)[0], d2 = JSON.parse(E2.detail); ok('second form graded with its own answers', d2.form === 2 && d2.detail.Lesen === 100 && d2.detail['Hören'] === 100 && d2.detail.Sprechen === 0, d2.detail);
    // failed twice → the third form, not the first one again
    sql(`UPDATE exams SET passed = 0, score = 40, created = '${new Date(Date.now() - 8 * 864e5).toISOString()}' WHERE user_id = ${id}`); await exam(); const t3 = await p.textContent('#teil2');
    ok('second repetition: the third form', t3.includes(F[2].A1.r.text.split('\n').pop().slice(0, 40)) && !t3.includes(F[0].A1.r.text.split('\n').pop().slice(0, 40)) && (await p.textContent('#teil4')).includes(F[2].A1.w.slice(0, 40)));
    // passed the course exam with a weak skill: the certificate is one thing, the official exam another
    sql(`UPDATE exams SET passed = 1, score = 70, detail = '${J({ ...d2, detail: { ...d2.detail, Schreiben: 45, Sprechen: 62 } }).replace(/'/g, "''")}' WHERE id = ${E2.id}`);
    ok('server names the weak skill', J((await get('/api/me/exam')).j.status.weak) === '["Schreiben"]', (await get('/api/me/exam')).j.status);
    await p.goto(L + '/app/?lang=en'); await appReady(p); await openTab(p, 'exam'); await p.waitForSelector('#exReady', { timeout: 8000 }).catch(() => {}); const rd = await p.textContent('#exReady').catch(() => ''); ok('student sees which skill is not ready for the official exam', /below 60%/.test(rd) && /Schreiben/.test(rd) && !/Lesen/.test(rd) && /conversation with another person/.test(rd), rd);
    if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT });
    // children
    const kid = await student('xk', 'kids', ['A1', 'A2']); for (const u of ['/api/me/course?lv=A1', '/api/me/exam']) { const r = await get(u); ok(`children's plan: ${u.split('?')[0]} has no adult course`, r.s === 403 && r.j.error === 'kids', r); }
    await p.goto(L + '/app/?lang=en'); await appReady(p); const errN = errs.length; await p.waitForTimeout(1200); ok('children: the start page opens', (await p.textContent('#view')).trim().length > 100 && errs.length === errN); void kid;
    ok('no JS errors', !errs.length, errs.join(' | '));
  } finally { await c.close(); fs.rmSync(dir, { recursive: true, force: true }); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
