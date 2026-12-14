// Progressive load as students use the platform – LOCAL COPY ONLY (refuses dabeideutsch.com).
//   node qa/perf/make_users.js 200 && k6 run -e BASE=http://127.0.0.1:8788 qa/perf/platform_load.k6.js
// Each virtual student, per iteration (≈ one minute of real use compressed into a few seconds): opens the dashboard shell,
// asks who they are, loads their progress, a learning file of their level and their homework list, saves progress
// (a small write, like the app does), and asks for the arcade state. Steps: 10 → 25 → 50 → 100 → 200 virtual students,
// 45 s each, then 30 s cool-down. Results per step via the stage tag.
// The local copy runs in ONE workerd process with a local SQLite file: its limits are this machine's, not Cloudflare's.
import http from 'k6/http'; import { check, sleep } from 'k6'; import { Trend, Rate } from 'k6/metrics';
const B = __ENV.BASE || 'http://127.0.0.1:8788';
if (/dabeideutsch\.com/.test(B)) throw new Error('not against production');
const USERS = JSON.parse(open('./.users.json'));
const STEPS = (__ENV.STEPS || '10,25,50,100,200').split(',').map(Number), HOLD = __ENV.HOLD || '45s';
export const options = {
  scenarios: Object.fromEntries(STEPS.map((v, i) => [`s${String(v).padStart(3, '0')}`, { executor: 'constant-vus', vus: v, duration: HOLD, startTime: `${i * (parseInt(HOLD) + 5)}s`, gracefulStop: '5s', tags: { step: String(v) } }])),
  thresholds: Object.fromEntries(STEPS.flatMap((v) => [[`http_req_duration{step:${v}}`, ['p(95)<1500']], [`http_req_failed{step:${v}}`, ['rate<0.01']]])),
  summaryTrendStats: ['avg', 'p(50)', 'p(90)', 'p(95)', 'p(99)', 'max'],
};
const write = new Trend('progress_write_ms'); const writeOk = new Rate('progress_write_ok');
export default function () {
  const c = USERS[(__VU - 1) % USERS.length], h = { headers: { cookie: c, origin: B, 'content-type': 'application/json' } };
  const r = http.batch([['GET', B + '/app/', null, h], ['GET', B + '/api/me', null, h], ['GET', B + '/api/me/learn', null, h], ['GET', B + '/learn/lv/A1/grammar.json', null, h], ['GET', B + '/api/me/assignments', null, h], ['GET', B + '/api/me/arcade', null, h]]);
  check(r, { 'all reads 200': (x) => x.every((y) => y.status === 200) });
  const d = new Date().toISOString().slice(0, 10), w = http.post(B + '/api/me/learn', JSON.stringify({ data: { days: { [d]: 1 + (__ITER % 5) } } }), h);
  write.add(w.timings.duration); writeOk.add(w.status === 200);
  sleep(1 + Math.random());
}
