// k6 load profile for BUILD YOUR GERMAN LIFE – LOCAL or STAGING ONLY (refuses production hosts).
//   k6 run -e BASE=http://127.0.0.1:8788 tests/life_load.k6.js
// Phases: baseline → ramp → spike → stress → recovery (+ short soak). Each virtual player loads the life (server
// state), the episode file, one phone-size picture and one voice line – what a player's device asks for per beat.
// Writes go to ONE preview life (the only staff account locally), so they are not part of this profile;
// write latency and races are measured in tests/life_perf.js and tests/life_api.js.
import http from 'k6/http';
import { check, sleep } from 'k6';
const B = __ENV.BASE || 'http://127.0.0.1:8788';
if (/dabeideutsch\.com/.test(B)) throw new Error('not against production');
const S = (start, stages) => ({ executor: 'ramping-vus', startVUs: 0, startTime: start, stages, gracefulRampDown: '5s' });
export const options = {
  scenarios: {
    baseline: S('0s', [{ duration: '5s', target: 5 }, { duration: '25s', target: 5 }]),
    ramp: S('30s', [{ duration: '60s', target: 50 }]),
    spike: S('95s', [{ duration: '5s', target: 150 }, { duration: '15s', target: 150 }, { duration: '5s', target: 0 }]),
    stress: S('125s', [{ duration: '20s', target: 100 }, { duration: '40s', target: 100 }, { duration: '5s', target: 0 }]),
    recovery: S('195s', [{ duration: '5s', target: 5 }, { duration: '25s', target: 5 }]),
    soak: S('225s', [{ duration: '5s', target: 20 }, { duration: '115s', target: 20 }]),
  },
  thresholds: { 'http_req_failed': ['rate<0.01'], 'http_req_duration{kind:life}': ['p(95)<800'], 'http_req_duration{kind:media}': ['p(95)<800'],
    // one line per phase in the summary (percentiles per phase)
    ...Object.fromEntries(['baseline', 'ramp', 'spike', 'stress', 'recovery', 'soak'].map((n) => [`http_req_duration{scenario:${n}}`, ['p(95)<2000']])) },
  summaryTrendStats: ['avg', 'p(50)', 'p(90)', 'p(95)', 'p(99)', 'max'],
};
export function setup() {
  const j = http.cookieJar();
  check(http.post(B + '/api/admin/login', JSON.stringify({ password: __ENV.ADMIN_PASS || 'local-test-pass-123' }), { headers: { 'content-type': 'application/json', origin: B } }), { login: (r) => r.status === 200 });
  http.post(B + '/api/admin/preview', '{}', { headers: { 'content-type': 'application/json', origin: B } });
  const c = j.cookiesForURL(B); const ep = JSON.parse(http.get(B + '/arcade/media/germanlife/s01e01/episode.json').body);
  return { cookie: Object.keys(c).map((k) => k + '=' + c[k][0]).join('; '), pics: Object.keys(ep.assets), voices: [...new Set(JSON.stringify(ep.beats).match(/v_[0-9a-f]{12}\.mp3/g))] };
}
export default function (d) {
  const h = { headers: { cookie: d.cookie, origin: B } };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const r = http.batch([
    ['GET', B + '/api/me/arcade/life', null, { ...h, tags: { kind: 'life' } }],
    ['GET', B + '/arcade/media/germanlife/s01e01/episode.json', null, { ...h, tags: { kind: 'media' } }],
    ['GET', `${B}/arcade/media/germanlife/s01e01/${pick(d.pics)}_s.webp`, null, { ...h, tags: { kind: 'media' } }],
    ['GET', `${B}/arcade/media/germanlife/s01e01/${pick(d.voices)}`, null, { ...h, tags: { kind: 'media' } }],
  ]);
  check(r[0], { 'life 200': (x) => x.status === 200 }); check(r[2], { 'picture 200': (x) => x.status === 200 });
  sleep(1 + Math.random() * 2);   // a player reads / listens for a few seconds per beat
}
