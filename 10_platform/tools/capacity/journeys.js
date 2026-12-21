// Local capacity measurement (never against production). Needs the local server with AI_MOCK=1 and D1_METER=1 in
// .dev.vars, its log in $WRLOG. Drives real pages in a browser for four journeys and adds up, per journey: Worker
// invocations, static requests, D1 statements / rows read / rows written, KV and R2 operations, and the workerd CPU time.
// node tools/capacity/journeys.js > report.json      (BASE defaults to http://127.0.0.1:8824)
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const { execSync } = require('child_process');
const L = process.env.BASE || 'http://127.0.0.1:8824', LOG = process.env.WRLOG;
if (!['localhost', '127.0.0.1'].includes(new URL(L).hostname)) throw Error('local only');
const fixture = require(path.resolve(__dirname, '../../tests/fixture'));
const cpu = () => { try { return execSync("for p in $(pgrep -f workerd); do awk '{print $14+$15}' /proc/$p/stat; done", { encoding: 'utf8' }).trim().split('\n').reduce((a, b) => a + +b, 0) * 10; } catch { return 0; } };   // ms (clock ticks of 10 ms)
const at = () => fs.statSync(LOG).size;
const read = (from) => fs.readFileSync(LOG, 'utf8').slice(from).split('\n').filter((l) => l.startsWith('[meter] ')).map((l) => l.split(' '));
const sum = (rows) => { const o = { worker: 0, d1: 0, rows_read: 0, rows_written: 0, kv: 0, kv_write: 0, r2: 0, r2_write: 0, by_path: {} };
  for (const [, p, k, rr, rw] of rows) { const b = (o.by_path[p] = o.by_path[p] || { n: 0, d1: 0, rr: 0, rw: 0 });
    if (k === 'req') { o.worker++; b.n++; } else if (k.startsWith('d1')) { o.d1++; o.rows_read += +rr; o.rows_written += +rw; b.d1++; b.rr += +rr; b.rw += +rw; }
    else if (k.startsWith('kv.')) { o.kv++; if (/put|delete/.test(k)) o.kv_write++; } else if (k.startsWith('r2.')) { o.r2++; if (/put|delete|list/.test(k)) o.r2_write++; } }
  return o; };
const view = async (p, r) => { await p.evaluate((r) => { const b = document.createElement('button'); b.dataset.lgo = JSON.stringify(r); document.body.appendChild(b); b.click(); b.remove(); }, r); await p.waitForTimeout(700); await p.waitForLoadState('networkidle').catch(() => {}); };
(async () => {
  const b = await chromium.launch(), out = {};
  const run = async (name, fn) => {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, locale: 'ar' }), p = await ctx.newPage(); let stat = 0, all = 0;
    p.on('request', (r) => { if (r.url().startsWith(L)) all++; });
    await ctx.addInitScript(() => { try { localStorage.setItem('dd_test_skip', String(Date.now())); sessionStorage.setItem('dd_wl', '1'); } catch (e) {} });
    await p.route('**/*', (r) => (r.request().url().startsWith(L) ? r.continue() : r.abort()));
    await p.waitForTimeout(300); const c0 = cpu(), f0 = at();
    await fn(p, ctx); await p.waitForTimeout(1500);
    const s = sum(read(f0)); s.requests = all; s.static = all - s.worker; s.cpu_ms_total = cpu() - c0; s.cpu_ms_per_invocation = s.worker ? +(s.cpu_ms_total / s.worker).toFixed(1) : 0;
    out[name] = s; await ctx.close(); console.error(name, JSON.stringify({ ...s, by_path: undefined }));
  };
  const ts = String(Date.now()).slice(-7), reg = async (p, tag) => { await p.goto(L + '/account/'); const email = tag + ts + '@example.com';
    await p.evaluate(([ts, email, tag]) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Cap', last_name: tag, phone: '010' + (tag === 'free' ? '1' : '2') + ts, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'ar' }) }), [ts, email, tag]); return email; };
  // guest: landing page, a course page, the shop, the placement test page
  await run('guest', async (p) => { for (const u of ['/', '/courses/a1/', '/shop/', '/test/']) { await p.goto(L + u); await p.waitForLoadState('networkidle').catch(() => {}); } });
  // free: registered, no plan: dashboard, learning area (locked), shop
  await run('free', async (p) => { await reg(p, 'free'); for (const u of ['/app/', '/app/#learn', '/app/#shop', '/shop/']) { await p.goto(L + u); await p.waitForLoadState('networkidle').catch(() => {}); } });
  // paid: a typical study session (A1): dashboard, grammar topic, listening item, speaking unit, reading text, writing task
  const email = await (async () => { const c = await b.newContext(), p = await c.newPage(); const e = await reg(p, 'paid'); await c.close(); return e; })();
  await fixture.enrolEmail(L, email, ['A1']);
  await run('paid', async (p) => {
    await p.goto(L + '/account/'); await p.evaluate((email) => fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ login: email, password: 'secret123' }) }), email);
    await p.goto(L + '/app/'); await p.waitForLoadState('networkidle').catch(() => {});
    await p.goto(L + '/app/#learn'); await p.waitForSelector('.lw', { timeout: 15000 }).catch(() => {});
    const H = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../public/learn/listening.json'))).items.find((x) => x.lv === 'A1');
    for (const r of [['gram', 'A1'], ['hear', 'A1'], ['hear', 'A1', H.id], ['speak', 'A1'], ['speak', 'A1', 's-a1-vorstellen'], ['read', 'A1'], ['write', 'A1']]) await view(p, r);
    await p.goto(L + '/app/#home'); await p.waitForLoadState('networkidle').catch(() => {});
  });
  // admin: overview, students, orders
  await run('admin', async (p) => { await p.goto(L + '/admin/'); await p.fill('#pw', 'local-test-pass-123'); await p.click('#lf button'); await p.waitForSelector('.kpi');
    for (const v of ['students', 'shop', 'overview']) { await p.click(`button[data-v=${v}]`).catch(() => {}); await p.waitForTimeout(1200); } });
  await b.close(); console.log(JSON.stringify(out, null, 1));
})();
