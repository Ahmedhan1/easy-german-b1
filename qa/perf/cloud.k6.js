// Load on a SEPARATE copy in the cloud with made-up people (its own project and its own database), never on the live site.
//   k6 run -e BASE=https://<name>-load-test.pages.dev -e V=250 -e HOLD=12s qa/perf/cloud.k6.js
// What a learner does in the first minute: the page, the account with the day, the words, a pack of lessons, one save. Trainers open their work list.
// The daily quota of the account is shared with the live site: ONCE=1 lets every person do this exactly once (all at the same moment).
import http from 'k6/http'; import { check, sleep } from 'k6'; import { Trend, Counter } from 'k6/metrics';
const B = __ENV.BASE, V = +__ENV.V; if (!/^https:\/\/[a-z0-9-]+-load-test\.pages\.dev$/.test(B)) throw new Error('only a copy made for load tests');
const T = Math.max(1, Math.round(V / 20)), S = __ENV.SPREAD || 0;
export const options = { scenarios: { learners: { executor: 'per-vu-iterations', vus: V, iterations: 1, maxDuration: '60s', exec: 'learner' }, trainers: { executor: 'per-vu-iterations', vus: T, iterations: 1, maxDuration: '60s', exec: 'trainer' } }, summaryTrendStats: ['med', 'p(75)', 'p(95)', 'p(99)', 'max'] };
const pg = new Trend('page_ms'), rd = new Trend('home_ms'), pk = new Trend('pack_ms'), wr = new Trend('save_ms'), tr = new Trend('trainer_ms'), lost = new Counter('failed_saves'), bad = new Counter('failed_reads');
export function setup() { return http.get(B + '/qa-users.json').json(); }
const st = {}; const no = (x, w) => { const k = w + ' ' + x.status; if (!st[k]) { st[k] = 1; console.log('NOT OK ' + k + ' ' + String(x.body || x.error).replace(/["{}]/g, "").slice(0, 160)); } };
export function learner(D) { sleep(Math.random() * S); const h = { headers: { cookie: D.s[__VU % D.s.length], origin: B, 'content-type': 'application/json' }, timeout: '30s' };
  const a = http.get(B + '/app/', h); pg.add(a.timings.duration); const r = http.get(B + '/api/me?pre=1&l=ar&c=1', h); rd.add(r.timings.duration); if (!check(r, { home: (x) => x.status === 200 })) { bad.add(1); no(r, 'home'); } if (__VU === 1) console.log('PLACED ' + (r.headers['Cf-Placement'] || 'near the visitor'));
  const q = http.get(B + '/learn/pack/grammar,reading.json?b=common,A1,A2,B1,B2,C1', h); pk.add(q.timings.duration); if (!check(q, { pack: (x) => x.status === 200 })) { bad.add(1); no(q, 'pack'); }
  const w = http.post(B + '/api/me/learn', JSON.stringify({ data: { gram: { 'a1-praesens': 60 + (__VU % 40) } } }), h); wr.add(w.timings.duration); if (!check(w, { saved: (x) => x.status === 200 })) { lost.add(1); no(w, 'save'); } }
export function trainer(D) { const h = { headers: { cookie: D.t[__VU % D.t.length], origin: B }, timeout: '30s' }; for (const u of ['desk', 'queue']) { const x = http.get(B + '/api/admin/' + u, h); tr.add(x.timings.duration); if (!check(x, { 'work list': (y) => y.status === 200 })) { bad.add(1); no(x, u); } } }
export function handleSummary(D) { const m = D.metrics, f = (k) => { const v = (m[k] || {}).values || {}; return [v.med, v['p(95)'], v['p(99)'], v.max].map((x) => Math.round(x || 0)).join('/'); }, c = (k) => ((m[k] || {}).values || {}).count || 0;
  return { stdout: `\nRESULT learners=${V} spread=${S}s requests=${c('http_reqs')} ms(median/p95/p99/max) page=${f('page_ms')} home=${f('home_ms')} pack=${f('pack_ms')} save=${f('save_ms')} trainer=${f('trainer_ms')} failed_reads=${c('failed_reads')} failed_saves=${c('failed_saves')}\n` }; }
