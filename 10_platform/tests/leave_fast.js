// Run from 10_platform: node tests/leave_fast.js [ar|en|de] [rounds]   (needs the site on :8788)
// An impatient student: opens a page, taps a few of its buttons (play, record, check …) and is on the next page before the
// first one has finished, with slow answers from the server. Nothing may throw, and the page asked for last is the one shown.
const { chromium } = require('playwright'); const fs = require('fs'); const { sql } = require('./fixture');
const L = process.env.BASE || 'http://127.0.0.1:8788', lang = process.argv[2] || 'ar', ROUNDS = +(process.argv[3] || 1); let seed = +(process.env.SEED || 7);
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648, J = (f) => JSON.parse(fs.readFileSync(__dirname + '/../public/learn/' + f + '.json', 'utf8')), h = { 'content-type': 'application/json' };
(async () => {
  const T = String(Date.now()).slice(-7) + process.pid % 10, post = async (p, b, c) => fetch(L + p, { method: 'POST', headers: { ...h, ...(c ? { Cookie: c } : {}) }, body: JSON.stringify(b) }), ck = (r) => (r.headers.get('set-cookie') || '').split(';')[0];
  const A = ck(await post('/api/admin/login', { password: process.env.ADMIN_PW || 'local-test-pass-123' })), email = `leave${T}@example.com`;
  const S = ck(await post('/api/auth/register', { first_name: 'Lea', last_name: 'Test', phone: '010' + T, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1999-01-02', birth_place: 'Cairo', lang }));
  const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id; await post('/api/admin/students', { id: uid, action: 'enroll', levels: ['A1', 'A2', 'B1', 'B2', 'C1'], package: 'hire', months: 6, sessions: 3, trainer_id: '', course_gate: false }, A);
  const b = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--autoplay-policy=no-user-gesture-required'] }), i = S.indexOf('=');
  const c = await b.newContext({ viewport: { width: 390, height: 800 }, isMobile: true, hasTouch: true, permissions: ['microphone', 'camera'], serviceWorkers: 'block' });
  await c.addCookies([{ name: S.slice(0, i), value: S.slice(i + 1), url: L }]); await c.addInitScript((l) => { try { localStorage.setItem('dd_lang', l); } catch {} }, lang);
  await c.route((u) => !u.href.startsWith(L), (r) => r.abort());
  const jobs = [], pick = (l) => l[Math.floor(rnd() * l.length)], G = J('grammar').topics, R = J('reading').texts, H = J('listening').items, W = J('writing').tasks, P = J('speaking').units, F = J('fun').items, E = J('exams');
  for (const v of ['home', 'learn', 'hw', 'msgs', 'sess', 'exam', 'certs', 'files', 'mybooks', 'rank', 'placement', 'germany', 'watch', 'shop', 'acct', 'profile', 'kids', 'hire', 'interview', 'beruf']) jobs.push([v]);
  for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1']) { for (const v of ['learn', 'read', 'write', 'prep', 'fun', 'words', 'gram', 'speak', 'hear']) jobs.push([v, lv]); const one = (v, l, m = (x) => x.id) => { const x = l.filter((x) => x.lv === lv); if (x.length) for (let k = 0; k < 2; k++) jobs.push([v, lv, m(pick(x))]); };
    one('gram', G); one('read', R); one('dict', R); one('words', R, (x) => 't:' + x.id); one('hear', H); one('write', W); one('speak', P); one('fun', F); const X = ((E.tests || {})[lv] || []); if (X.length) jobs.push(['prep', lv, pick(X).id]); jobs.push(['prep', lv, 'mock1']); }
  const bad = new Map(), note = (m, w) => { if (!bad.has(m)) bad.set(m, []); bad.get(m).push(w); }, title = {};
  const boot = async (slow) => { const p = await c.newPage(); p.at = 'start'; p.on('pageerror', (e) => e.message === 'gis is not defined' || note('js error: ' + e.message.slice(0, 170) + ' ' + ((e.stack || '').match(/\/([\w.-]+\.js)[^:]*:(\d+)/) || []).slice(1).join(':'), p.at)); p.on('dialog', (d) => d.dismiss().catch(() => {}));
    if (slow) await p.route('**/api/**', async (r) => { await new Promise((x) => setTimeout(x, 80 + 700 * rnd())); r.continue().catch(() => {}); });
    await p.goto(L + '/app/'); await p.waitForSelector('#nav [data-v]', { state: 'attached' }); await p.waitForFunction(() => { const V = document.querySelector('main'); return V && V.querySelector('h1,h2,h3') && !V.querySelector('[aria-busy="true"]'); }, null, { timeout: 20000 }).catch(() => {}); return p; };
  // a lesson that is still closed opens a small dialog over the page and stays there: that answer counts as «locked»
  const go = (p, j) => p.evaluate((j) => { const dl = document.getElementById('seqDlg'); if (dl) dl.remove(); const el = document.createElement('button'); if (j.length === 1) el.dataset.go = j[0]; else el.dataset.lgo = JSON.stringify(j); document.body.append(el); el.click(); el.remove(); }, j);
  const settled = (p, ms = 9000) => p.evaluate(async (ms) => { const V = document.querySelector('main') || document.body, t0 = Date.now(); let last = -1, same = 0; while (Date.now() - t0 < ms) { await new Promise((r) => setTimeout(r, 120)); const n = V.innerHTML.length; same = !V.querySelector('[aria-busy="true"]') && n === last ? same + 1 : 0; last = n; if (same > 6) break; }
    const x = V.querySelector('h1,h2,h3'); return [document.getElementById('seqDlg') ? 'locked' : (x ? x.textContent : '').replace(/[\d٠-٩]+/g, '#').trim().slice(0, 60), V.innerText.trim().length, !!V.querySelector('[data-crash]')]; }, ms);
  const calm = await boot(false), Q = [...jobs]; for (const j of Q) { calm.at = 'calm ' + j.join('/'); await go(calm, j); const r = await settled(calm); if (r[0] !== 'locked') title[j.join('/')] = r[0]; } await calm.close();
  const N = jobs.length * ROUNDS; let n = 0;
  const run = async () => { let p = await boot(true); while (n < N) { const a = jobs[n++ % jobs.length], z = pick(jobs); p.at = `${a.join('/')} → ${z.join('/')}`;
      try { await go(p, a); await p.waitForTimeout(rnd() < .35 ? 60 + 500 * rnd() : 1300 + 900 * rnd());
        const did = await p.evaluate((q) => { const V = document.querySelector('main') || document.body, l = [...V.querySelectorAll('button')].filter((x) => x.offsetWidth && !x.disabled && !x.matches('[data-go],[data-lgo],[data-v]') && !/log ?out|sign out|خروج|abmelden|حفظ ومتابعة|Speichern & weiter|Save (&|and) continue/i.test(x.id + x.textContent)), o = []; for (const f of q) { const x = l[Math.floor(f * l.length)]; if (x && x.isConnected) { o.push(x.id || x.className.split(' ')[0] + ':' + x.textContent.trim().slice(0, 18)); x.click(); } } return o; }, [rnd(), rnd(), rnd()]).catch(() => []);
        p.at += ' [' + did.join(' | ') + ']'; await p.waitForTimeout(1100 * rnd()); if (!p.url().startsWith(L + '/app/')) { await p.close(); p = await boot(true); continue; }
        await go(p, z); const r = await settled(p), want = title[z.join('/')]; if (r[2]) note('page crashed', p.at); if (r[1] < 25) note('empty page', p.at); if (want && r[0] !== want && r[0] !== 'locked') note('another page is shown than the one asked for', p.at + ` «${r[0]}» instead of «${want}»`);
        if (rnd() < .25) await p.waitForTimeout(1500);
      } catch (e) { note('evaluate ' + e.message.slice(0, 100), p.at); await p.close().catch(() => {}); p = await boot(true); } } await p.waitForTimeout(3000); await p.close(); };
  await Promise.all([run(), run(), run()]); await b.close();
  for (const [m, w] of bad) console.log(`FAIL ${m} — ${w.length}× ${w.slice(0, 4).join('  ;  ')}`);
  console.log(`\n${N} passed, ${bad.size} failed  (${jobs.length} pages, ${ROUNDS} rounds, ${lang})`); process.exit(bad.size ? 1 : 0);
})().catch((e) => { console.log('FAIL crashed — ' + e.stack); process.exit(1); });
