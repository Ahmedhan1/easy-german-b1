// k6 race test: 20 virtual users press «Play» at the same moment for ONE paid account (entry plan, 2 sessions a day).
// Expected: exactly 2 starts succeed, every other answer is 429 «limit», and the ledger says used = 2.
// k6 run -e BASE=http://127.0.0.1:8790 -e ADMIN_PW=local-test-pass-123 docs/arcade/qa/k6_race.js   (LOCAL copy only)
import http from 'k6/http';
import { check } from 'k6';
import { Counter } from 'k6/metrics';
const B = __ENV.BASE || 'http://127.0.0.1:8790', J = { 'Content-Type': 'application/json' };
const won = new Counter('starts_won'), limit = new Counter('starts_limit'), other = new Counter('starts_other');
export const options = { scenarios: { race: { executor: 'per-vu-iterations', vus: 20, iterations: 1, maxDuration: '60s' } }, thresholds: { starts_won: ['count==2'], starts_other: ['count==0'] } };
const ck = (r) => Object.entries(r.cookies).map(([k, v]) => `${k}=${v[0].value}`).join('; ');
const day = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export function setup() {
  const jar = http.cookieJar(); const a = http.post(`${B}/api/admin/login`, JSON.stringify({ password: __ENV.ADMIN_PW || 'local-test-pass-123' }), { headers: J });
  const A = ck(a); jar.clear(B);
  http.put(`${B}/api/admin/settings`, JSON.stringify({ arcade: { enabled: true, staff_only: false } }), { headers: { ...J, Cookie: A } });
  const t = String(Date.now()).slice(-7), email = `k6race${t}@example.com`;
  const r = http.post(`${B}/api/auth/register`, JSON.stringify({ first_name: 'K6', last_name: 'Race', phone: '0107' + t, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'en' }), { headers: J });
  const S = ck(r), me = http.get(`${B}/api/me`, { headers: { Cookie: S } }).json(); jar.clear(B);
  http.post(`${B}/api/admin/students`, JSON.stringify({ id: me.user ? me.user.id : me.id, action: 'enroll', levels: ['A1'], package: 'a1', months: 1, sessions: 0, trainer_id: '' }), { headers: { ...J, Cookie: A } });
  http.post(`${B}/api/me/learn`, JSON.stringify({ data: { goal: 3, days: { [day()]: 3 } } }), { headers: { ...J, Cookie: S } });
  jar.clear(B); return { S, A };
}
export default function (d) {
  http.cookieJar().clear(B);
  const r = http.post(`${B}/api/me/arcade/start`, JSON.stringify({ game: 'last60', chapter: 'c1', idem: `k6-${__VU}-${Date.now()}`, day: day(), fresh: true }), { headers: { ...J, Cookie: d.S }, responseCallback: http.expectedStatuses(200, 429) });
  if (r.status === 200 && r.json('ok')) won.add(1); else if (r.status === 429 && r.json('error') === 'limit') limit.add(1); else other.add(1);
  check(r, { '200 or 429 limit': (x) => x.status === 200 || (x.status === 429 && x.json('error') === 'limit') });
}
export function teardown(d) {
  const s = http.get(`${B}/api/me/arcade?day=${day()}`, { headers: { Cookie: d.S } }).json('arcade');
  console.log(`ledger: used=${s.used} of ${s.daily}`);
  http.put(`${B}/api/admin/settings`, JSON.stringify({ arcade: {} }), { headers: { ...J, Cookie: d.A } });
}
