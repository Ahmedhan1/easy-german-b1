// k6 load test of the Arcade read paths (status + chapter files) on a LOCAL copy (wrangler pages dev).
// k6 run -e BASE=http://127.0.0.1:8790 -e COOKIE="…" docs/arcade/qa/k6_arcade.js
// The local dev server is one process on this machine: the numbers show that the code paths hold up, not Cloudflare capacity.
import http from 'k6/http';
import { check, sleep } from 'k6';
const B = __ENV.BASE || 'http://127.0.0.1:8790', H = { headers: { Cookie: __ENV.COOKIE || '' } };
export const options = {
  scenarios: { players: { executor: 'ramping-vus', startVUs: 1, stages: [{ duration: '15s', target: 20 }, { duration: '30s', target: 20 }, { duration: '5s', target: 0 }] } },
  thresholds: { http_req_failed: ['rate<0.01'], 'http_req_duration{kind:status}': ['p(95)<800'], 'http_req_duration{kind:media}': ['p(95)<800'] },
};
export default function () {
  const s = http.get(`${B}/api/me/arcade?day=2026-12-06`, { ...H, tags: { kind: 'status' } });
  check(s, { 'status 200': (r) => r.status === 200, 'arcade open': (r) => r.json('arcade.open') === true });
  const c = http.get(`${B}/arcade/media/last60/c1/chapter.json`, { ...H, tags: { kind: 'media' } });
  check(c, { 'chapter 200': (r) => r.status === 200 });
  const a = http.get(`${B}/arcade/media/last60/c1/amb_rain.mp3`, { headers: { ...H.headers, Range: 'bytes=0-65535' }, tags: { kind: 'media' } });
  check(a, { 'audio 206': (r) => r.status === 206 });
  const g = http.get(`${B}/arcade/media/last60/c1/chapter.json`, { tags: { kind: 'guest' }, responseCallback: http.expectedStatuses(403) });
  check(g, { 'guest refused 403': (r) => r.status === 403 });
  sleep(1);
}
