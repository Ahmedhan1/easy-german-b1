// The trainer's book: every session of every package has questions with answers, speaking, a goal and the days of the
// student's plan; the trainer area lists them, a student's page opens the next session; students have no access.
const { chromium } = require('playwright'); const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process'); const F = require('./fixture'); const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = path.join(__dirname, '..');
let ok = 0, bad = 0; const t = (n, c, x = '') => { c ? ok++ : bad++; console.log((c ? 'ok   ' : 'FAIL ') + n + (c ? '' : ' ' + JSON.stringify(x).slice(0, 400))); };
const call = async (u, b, ck = '') => { const r = await fetch(L + u, b ? { method: 'POST', headers: { 'content-type': 'application/json', cookie: ck }, body: JSON.stringify(b) } : { headers: { cookie: ck } }); return { s: r.status, r, ck: (r.headers.get('set-cookie') || '').split(';')[0], j: await r.clone().json().catch(() => ({})) }; };
(async () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'tbook')); const S = JSON.parse(execFileSync('python3', ['-c', `
import sys, json; sys.path.insert(0, 'tools/milestones'); import trainer_book as t; from pathlib import Path
bad = []; T = [t.X('ar'), t.X('en')]; cnt = {}
for pk, vs in t.PK.items():
    for v in vs:
        S = t.sessions(v); cnt[pk + '/' + v] = len(S); W = sorted({w for s in S for w in s['weeks']}); days = t.DY.cover(v, 'en')['days']
        if W != list(range(1, len(W) + 1)): bad.append([v, 'weeks', W])
        for s in S:
            if not (1 <= s['days'][0] <= s['days'][1] <= days): bad.append([v, s['n'], 'days', s['days']])
            for x in T:
                g = t.guide_kids(x, s) if s.get('kids') else t.guide_session(x, s, pk); sc = t.screen_session(x, s)
                for w in ('None', 'undefined', '{{', 'KeyError', '~'):
                    if '>' + w in g or w + '<' in g or '>' + w in sc: bad.append([v, s['n'], x.l, w])
                if not s.get('kids') and (len(t.quests(s)) < 3 or not s['speak'] or len(sc.split('class="s')) < 9): bad.append([v, s['n'], 'thin'])
                if x.l == 'en' and t.re.search('[\\u0600-\\u06ff]', t.re.sub(r'<bdi.*?</bdi>|<a .*?</a>', '', g)): bad.append([v, s['n'], 'arabic in English', t.re.search('.{20}[\\u0600-\\u06ff].{20}', g).group(0)])
q = [l for l in open('content/trainer_questions.txt', encoding='utf-8') if ' | ' in l and l[0] != '#']
o = Path(sys.argv[1]); (o / 'index.json').write_text(json.dumps({f'{k}.{l}.pdf': {str(n): n * 5 for n in range(1, 13)} for pk, vs in t.PK.items() for v in vs for l in ('ar', 'en') for k in (f'guide-{pk}-{v}', f'screen-{v}')})); t.web(o)
print(json.dumps({'bad': bad[:12], 'cnt': cnt, 'q': len(q), 'qbad': [l for l in q if not l.split(' | ')[0].endswith('?') and not l.split(' | ')[0].endswith('.')]}))`, out], { cwd: ROOT, maxBuffer: 1e8 }).toString());
  t('every session of every package is complete, in Arabic and English', !S.bad.length, S.bad); t('all packages with live sessions', JSON.stringify(Object.values(S.cnt)) === JSON.stringify([12, 12, 12, 12, 12, 8, 12, 12, 4, 8, 10, 10, 10, 10, 4, 4, 4, 4, 4, 4, 4, 10, 10, 10, 10, 10, 12]), S.cnt); t('the question bank', S.q > 260 && !S.qbad.length, [S.q, S.qbad.slice(0, 5)]);
  const pdf = path.join(out, 'x.pdf'); fs.writeFileSync(pdf, '%PDF-1.7 test'); const put = (k, f, m) => execFileSync('npx', ['wrangler@4.176.0', 'r2', 'object', 'put', 'dabei-uploads/' + k, '--file', f, '--local', '--persist-to', path.join(ROOT, '.wrangler/state'), '--content-type', m], { cwd: ROOT, stdio: 'ignore' }); put('staff/book/web.json', path.join(out, 'web.json'), 'application/json'); put('staff/book/guide-ziel-a1-60-8.ar.pdf', pdf, 'application/pdf');
  // a trainer with a student of the Ziel package who has had 9 sessions: the next one is session 2 of A2
  F.sql('DELETE FROM hits'); const ts = String(Date.now()).slice(-8), AC = (await call('/api/admin/login', { password: process.env.ADMIN_PW || 'local-test-pass-123' })).ck, em = `tb${ts}@example.com`, tm = `tbt${ts}@example.com`;
  await call('/api/admin/trainers', { name: 'Trainer Buch', email: tm, password: 'trainer-pass-1', phone: '0108' + ts.slice(1) }, AC); const tid = F.sql(`SELECT id FROM users WHERE email = '${tm}'`)[0].id;
  const st = await call('/api/auth/register', { first_name: 'Buch', last_name: 'Test', phone: '0109' + ts.slice(1), email: em, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1998-05-04', birth_place: 'Cairo', lang: 'ar' }), uid = F.sql(`SELECT id FROM users WHERE email = '${em}'`)[0].id;
  await call('/api/admin/students', { id: uid, action: 'enroll', levels: ['A1', 'A2', 'B1'], package: 'ziel', months: 9, sessions: 36, trainer_id: tid }, AC);
  F.sql(`UPDATE enrollments SET start = '2026-01-01T00:00:00.000Z' WHERE user_id = ${uid}`);
  const base = 9e6 + (+ts % 9e5) * 10, nine = [1, 2, 3, 4, 5, 6, 7, 8, 9]; F.sql(`INSERT INTO slots (id, starts_at, kind) VALUES ${nine.map((i) => `(${base + i}, '2026-02-0${i}T10:00:${ts.slice(-2) % 60 < 10 ? '0' : ''}${ts.slice(-2) % 60}.${ts.slice(-5, -2)}Z', 'session')`).join()}`);
  F.sql(`INSERT INTO bookings (user_id, slot_id, status, created) VALUES ${nine.map((i) => `(${uid}, ${base + i}, 'booked', '2026-02-01T00:00:00Z')`).join()}`);
  const TC = (await call('/api/admin/login', { email: tm, password: 'trainer-pass-1' })).ck;
  const fo = await call(`/api/admin/follow?user=${uid}&days=30`, null, TC); t('volumes and held sessions of the student', (fo.j.vols || []).join() === 'a1-60-8,a2-90-12,b1-90-12,career' && fo.j.sessions_used === 9, [fo.s, fo.j.vols, fo.j.sessions_used]);
  t('the trainer opens a file', (await call('/api/admin/staff-file?f=book/guide-ziel-a1-60-8.ar.pdf', null, TC)).s === 200); for (const u of ['trainer-book', 'staff-file?f=book/guide-ziel-a1-60-8.ar.pdf']) for (const [w, c] of [['a student', st.ck], ['signed out', '']]) t(`${w}: no ${u.split('?')[0]}`, [401, 403].includes((await call('/api/admin/' + u, null, c)).s));
  t('the general file list stays short', !(await call('/api/admin/library', null, TC)).j.files.some((f) => /^book\//.test(f.key)));
  const b = await chromium.launch(); for (const [w, h] of [[390, 844], [1280, 900]]) { const c = await b.newContext({ viewport: { width: w, height: h } }), i = TC.indexOf('='); await c.addCookies([{ name: TC.slice(0, i), value: TC.slice(i + 1), url: L }]); const p = await c.newPage(), errs = []; p.on('pageerror', (e) => errs.push(e.message)); const nav = async (v) => { if (w < 900) await p.click('#mMenu'); await p.evaluate(() => document.querySelectorAll('.sdMore').forEach((d) => { d.open = true; })); await p.click(`.side button[data-v="${v}"]`); };
    await p.goto(L + '/admin/'); await p.waitForSelector('.side button[data-v="tbook"]', { state: 'attached' }); await nav('tbook'); await p.waitForSelector('[data-tp]'); t(`${w}: 12 sessions of Pro`, await p.locator('#view table.t tr').count() === 13);
    await p.click('[data-tp="komplett"]'); await p.click('[data-tv="c1-75-10"]'); t(`${w}: another package and level`, await p.locator('#view table.t tr').count() === 11 && /guide-komplett-c1-75-10\.ar\.pdf#page=5$/.test(decodeURIComponent(await p.locator('#view table.t a').first().getAttribute('href')))); await p.click('[data-tl="en"]'); t(`${w}: English`, /\.en\.pdf/.test(decodeURIComponent(await p.locator('#view table.t a').first().getAttribute('href')))); await p.click('[data-tl="ar"]');
    t(`${w}: fits`, await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 1); if (process.env.SHOT) await p.screenshot({ path: `${process.env.SHOT}/tb${w}.png` });
    await nav('follow'); await p.click(`[data-fu="${uid}"]`); await p.waitForSelector('#fwBook:not([hidden])'); const x = await p.locator('#fwBook').innerText(), hr = decodeURIComponent(await p.locator('#fwBook a').first().getAttribute('href')); t(`${w}: the student's next session`, /2 من 12/.test(x) && /A2/.test(x) && /guide-ziel-a2-90-12\.ar\.pdf#page=10$/.test(hr), [x, hr]); if (process.env.SHOT) await p.screenshot({ path: `${process.env.SHOT}/tbs${w}.png` });
    await p.click('#tbAll'); await p.waitForSelector('[data-tp="ziel"][aria-pressed="true"]'); t(`${w}: all sessions from there`, await p.locator('[data-tv="a2-90-12"][aria-pressed="true"]').count() === 1); t(`${w}: no page error`, !errs.length, errs); await c.close(); }
  await b.close(); F.sql(`DELETE FROM bookings WHERE user_id = ${uid}`); F.sql(`DELETE FROM slots WHERE id BETWEEN ${base + 1} AND ${base + 9}`); console.log(`${ok} passed, ${bad} failed`); process.exit(bad ? 1 : 0);
})().catch((e) => { console.log('FAIL crashed: ' + (e.stack || e)); console.log(`${ok} passed, ${bad + 1} failed`); process.exit(1); });
