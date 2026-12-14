// Production smoke, READ-ONLY and tiny: anonymous visitors open public pages (no sign-in, no writes, no API calls).
// 1 → 5 virtual visitors over 60 s, ≤ ~3 requests per second in total. It shows response times from this test machine;
// it is NOT a capacity test (that would be a load test against production, which the rules forbid).
//   k6 run qa/perf/prod_smoke.k6.js
import http from 'k6/http'; import { check, sleep } from 'k6';
const B = 'https://dabeideutsch.com', PAGES = ['/', '/account/', '/courses/b1/', '/shop/', '/test/', '/en/german-for-work/', '/assets/site.css'];
export const options = { stages: [{ duration: '20s', target: 2 }, { duration: '30s', target: 5 }, { duration: '10s', target: 0 }], thresholds: { http_req_failed: ['rate<0.01'], http_req_duration: ['p(95)<2000'] }, summaryTrendStats: ['avg', 'p(50)', 'p(95)', 'p(99)', 'max'] };
export default function () { const r = http.get(B + PAGES[Math.floor(Math.random() * PAGES.length)], { headers: { 'user-agent': 'dabei-qa-smoke (read-only)' } }); check(r, { 200: (x) => x.status === 200 }); sleep(2 + Math.random() * 2); }
