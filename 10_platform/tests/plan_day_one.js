// Run from 10_platform: node tests/plan_day_one.js  (site on :8788, local D1, synthetic accounts, no real payment)
// Day one of every plan on sale: a new student orders the plan in the shop, uploads a (fake) receipt, the admin approves,
// and what the account then opens is compared with what the plan is sold with (/api/config: levels, months, sessions,
// trainer, sections, daily games). One line per plan and promise; a FAIL is a conflict between what is sold and given.
const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const jar = (r, c = '') => { const m = {}; for (const p of c.split('; ').filter(Boolean)) { const [k, ...v] = p.split('='); m[k] = v.join('='); }
  for (const h of r.headers.getSetCookie()) { const [kv] = h.split(';'); const [k, ...v] = kv.split('='); if (k) m[k.trim()] = v.join('='); }
  return Object.entries(m).filter(([, v]) => v).map(([k, v]) => k + '=' + v).join('; '); };
const call = async (path, body, cookie = '', method, type) => {
  const r = await fetch(L + path, { redirect: 'manual', method: method || (body ? 'POST' : 'GET'), headers: { 'content-type': type || 'application/json', 'X-Test-Market': 'EG', ...(cookie ? { Cookie: cookie } : {}) },
    body: body == null ? undefined : type ? body : JSON.stringify(body) });
  return { r, c: jar(r, cookie), j: await r.json().catch(() => null) }; };
const PNG = Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), Buffer.alloc(3000, 7)]);
// the level a «choose one level» plan is bought with, and the one the admin sets for plans agreed with the team
const PICK = { pro: 'B1', exam: 'B2' }, MANUAL = { club: 'A2', private: 'B1' };

(async () => {
  sql('DELETE FROM hits');
  const A = (await call('/api/admin/login', { password: 'local-test-pass-123' })).c;
  const cfg = (await call('/api/config')).j, plans = (cfg.packages || []).filter((p) => p.active !== 0 && !p.coming_soon && p.price_new > 0);
  const admin = await call('/api/admin/packages', null, A), raw = Object.fromEntries((admin.j || []).map((p) => [p.id, p]));
  ok('every plan on sale is known to the admin', plans.every((p) => raw[p.id]), plans.map((p) => p.id).join(','));
  for (const p of plans) {
    const e = raw[p.id].ent, ts = String(Date.now()).slice(-7), email = `d1${p.id}${ts}@example.com`;
    let U = (await call('/api/auth/register', { first_name: 'Day', last_name: p.id, phone: '0107' + ts, email, password: 'secret123', country: 'Egypt', city: 'Cairo', terms: true })).c;
    const ord = await call('/api/shop/package', { id: p.id, level: PICK[p.id], phone: '0107' + ts, method: 'instapay' }, U);
    if (!ord.j || !ord.j.ok) { ok(`${p.id}: order`, false, JSON.stringify(ord.j)); continue; }
    const id = ord.j.order.id;
    await call('/api/shop/receipt?id=' + id + '&ref=IPN' + ts, PNG, U, 'POST', 'image/png');
    const ap = await call('/api/admin/shop/order', { id, action: 'approve', ...(MANUAL[p.id] ? { levels: [MANUAL[p.id]] } : {}) }, A);
    ok(`${p.id}: approved and enrolled`, ap.j && ap.j.ok && !ap.j.already, JSON.stringify(ap.j).slice(0, 160));
    const me = (await call('/api/me', null, U)).j || {}, ent = me.ent || {};
    const want = e.pick ? [PICK[p.id]] : e.levels.length ? e.levels : [MANUAL[p.id]];
    ok(`${p.id}: levels open on day one = sold (${want.join('+')})`, JSON.stringify(ent.levels) === JSON.stringify(want), JSON.stringify(ent.levels));
    const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id, en = sql(`SELECT * FROM enrollments WHERE user_id = ${uid} AND status = 'active'`)[0] || {};
    const days = Math.round((Date.parse(en.end) - Date.now()) / 864e5);
    // a double click / second admin on the same order: no second enrolment, the end date does not move
    const again = await call('/api/admin/shop/order', { id, action: 'approve', ...(MANUAL[p.id] ? { levels: [MANUAL[p.id]] } : {}) }, A);
    const rows = sql(`SELECT COUNT(*) n, MAX(end) e FROM enrollments WHERE user_id = ${uid}`)[0];
    ok(`${p.id}: approving the same order again changes nothing`, again.j && again.j.already && rows.n === 1 && rows.e === en.end, JSON.stringify({ again: again.j, rows }));
    const dup = await call('/api/shop/package', { id: p.id, level: PICK[p.id], phone: '0107' + ts, method: 'instapay' }, U);
    ok(`${p.id}: a second order while the first is open/approved does not touch the active plan`, sql(`SELECT COUNT(*) n FROM enrollments WHERE user_id = ${uid} AND status = 'active'`)[0].n === 1, JSON.stringify(dup.j).slice(0, 80));
    ok(`${p.id}: access length = ${e.months * 30 + 5 * Math.floor(e.months / 12)} days sold`, Math.abs(days - e.months * 30 - 5 * Math.floor(e.months / 12)) <= 1, days + ' days');
    ok(`${p.id}: sessions = ${e.sessions} sold`, +(en.sessions_total ?? en.sessions ?? 0) === e.sessions, JSON.stringify({ total: en.sessions_total, s: en.sessions }));
    if (e.trainer) { const tid = sql(`SELECT trainer_id FROM users WHERE id = ${uid}`)[0].trainer_id;
      ok(`${p.id}: personal trainer sold → a trainer is assigned on day one`, !!tid && ap.j.trainer && ap.j.trainer.id === tid, 'trainer_id=' + tid + ' ' + JSON.stringify(ap.j.trainer)); }
    else ok(`${p.id}: no trainer sold → the approval says nothing about one`, !('trainer' in (ap.j || {})));
    // sections: the sales card lists the skills the plan opens; the account must open exactly those
    const feat = (p.features && p.features.en || []).join(' | ');
    ok(`${p.id}: sections open (${(ent.sec || []).length})`, (ent.sec || []).length > 0, (ent.sec || []).join(','));
    const ar = (await call('/api/me/arcade', null, U)).j || {}, m = feat.match(/daily game sessions[^×]*× (\d+)/);
    if (m) ok(`${p.id}: daily games sold ×${m[1]} = given`, +ar.daily === +m[1], 'daily=' + ar.daily);
    const bk = await call('/api/me/books?to=' + encodeURIComponent('/band1/'), null, U);
    if (['level', 'bundle'].includes(p.category)) ok(`${p.id}: interactive books sold → book link works`, bk.r.status === 302, 'status ' + bk.r.status);
    console.log(`   ${p.id} sold: ${feat.slice(0, 220)}`);
  }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
