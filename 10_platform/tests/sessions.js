// Run from 10_platform: BASE=http://127.0.0.1:8788 node tests/sessions.js  (local copy only; see tests/README.md)
//   SEC-08  «sign out on all devices»: every session of the account ends, a copied cookie included; signing in again works;
//           another student's session is not touched; the normal sign-out still ends only this browser's session
//   SEC-02  Google sign-in is rate limited like the password sign-in (from a test address only, so no real address is locked)
const L = (process.env.BASE || 'http://127.0.0.1:8788').replace(/\/$/, '');
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const call = async (p, { cookie, body, ip } = {}) => {
  const r = await fetch(L + p, { method: body ? 'POST' : 'GET', redirect: 'manual', headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}), ...(ip ? { 'CF-Connecting-IP': ip } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const set = (r.headers.getSetCookie ? r.headers.getSetCookie() : [r.headers.get('set-cookie') || '']).map((c) => c.split(';')[0]).find((c) => c.startsWith('dds=')) || '';
  return { status: r.status, set, j: await r.json().catch(() => null) };
};
const me = async (cookie) => (await call('/api/me', { cookie })).status;
(async () => {
  const ts = String(Date.now()).slice(-7), pw = 'secret-' + ts;
  const mk = async (tag) => { const email = `sess${tag}${ts}@example.com`;
    const r = await call('/api/auth/register', { body: { first_name: 'Sess', last_name: tag, phone: '0107' + tag.charCodeAt(0) + ts, email, password: pw, lang: 'en' } });
    return { email, ok: r.status === 200 && r.j && r.j.ok }; };
  const A = await mk('A'), B = await mk('B');
  ok('two test students registered', A.ok && B.ok);
  const login = async (who) => (await call('/api/auth/login', { body: { login: who.email, password: pw } })).set;
  const a1 = await login(A), a2 = await login(A), b1 = await login(B);
  ok('student A signed in on two devices, B on one', [await me(a1), await me(a2), await me(b1)].every((s) => s === 200));
  // normal sign-out: the server clears this browser's cookie; the other device stays signed in
  const lo = await call('/api/auth/logout', { cookie: a2, body: {} });
  ok('normal sign-out clears this browser\'s cookie', lo.status === 200 && lo.set === 'dds=');
  ok('normal sign-out leaves the other device signed in', await me(a1) === 200);
  // sign out on all devices, from device 1: device 2's cookie (a copy) stops working too
  const all = await call('/api/auth/logout-all', { cookie: a1, body: {} });
  ok('«sign out on all devices» answers and clears the cookie', all.status === 200 && all.set === 'dds=', String(all.status));
  ok('SEC-08: after «sign out on all devices» a copied session cookie is refused', await me(a1) === 401 && await me(a2) === 401, `${await me(a1)} ${await me(a2)}`);
  ok('SEC-08: another student stays signed in', await me(b1) === 200);
  const a3 = await login(A);
  ok('SEC-08: the student can sign in again afterwards', !!a3 && await me(a3) === 200);
  ok('«sign out on all devices» needs a session', (await call('/api/auth/logout-all', { body: {} })).status === 401);
  const g = await call('/api/auth/logout-all', { cookie: a3 });
  ok('«sign out on all devices» ignores GET (a link cannot sign anyone out)', await me(a3) === 200, 'GET answered ' + g.status);
  // SEC-02: 40 Google sign-in tries per address in 15 minutes, then 429 (a documentation address, never a real one)
  const ip = `198.51.100.${(+ts % 200) + 20}`; let first429 = 0;
  for (let i = 1; i <= 45 && !first429; i++) { const r = await call('/api/auth/google', { ip, body: { credential: 'not-a-token' } }); if (r.status === 429) first429 = i; if (r.status === 503) { console.log('SKIP SEC-02: Google sign-in is not configured here'); break; } }
  if (first429 || !process.env.NO_GOOGLE) ok('SEC-02: Google sign-in refuses the 41st try from one address within 15 minutes', first429 === 41, `first 429 at try ${first429 || 'never'}`);
  const other = await call('/api/auth/google', { ip: '198.51.100.250', body: { credential: 'not-a-token' } });
  ok('SEC-02: another address is not blocked', other.status !== 429, String(other.status));
  console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
