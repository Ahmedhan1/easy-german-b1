// QA harness for the five journey suites (qa/suites/*.js).
// Every check is a real browser or HTTP action; each result is Passed / Failed / Blocked / Skipped with evidence:
//   qa/evidence/<suite>/<route>/<nn>-<step>-before|after.jpg   screenshots (public screens; see PRIVATE below)
//   qa/evidence/<suite>/results.json + results.md               every step with its status, reason and evidence files
//   qa/evidence/<suite>/console.json, network.json              console errors, page errors, failed requests (per route)
//   qa/evidence-private/<suite>/traces/*.zip, videos/*.webm     Playwright traces and videos of failed or marked journeys
// PRIVATE: screens that show paid content (book pages, lessons, exams, arcade media) and ALL traces and videos (they hold
// page snapshots, request bodies and session cookies) are written to qa/evidence-private/<suite>/ – git-ignored while the
// repository is public; their paths are listed in results.json all the same.
// Target: BASE (default the local copy http://127.0.0.1:8788). ENV_NAME says where it ran: local | production.
const { chromium, devices } = require('playwright');
const fs = require('fs'), path = require('path');
// student-app navigation: side menu on desktop; bottom bar + «Menu» sheet on phones (recovery P1). Same helper as tests/.
const { appReady, openTab } = require('../../10_platform/tests/_nav');
const ROOT = path.resolve(__dirname, '..', '..');
const BASE = process.env.BASE || 'http://127.0.0.1:8788';
const ENV_NAME = process.env.ENV_NAME || (/127\.0\.0\.1|localhost/.test(BASE) ? 'local' : 'production');
const VIEW = {
  desktop: { viewport: { width: 1366, height: 860 } },
  tablet: { viewport: { width: 820, height: 1180 }, isMobile: true, hasTouch: true },
  phone: { ...devices['Pixel 5'] },
};
// requests that may fail on purpose (third-party scripts blocked offline, expected 4xx of negative tests are marked per step)
const NOISE = /google|gstatic|cloudflareinsights|challenges\.cloudflare|turnstile|doubleclick|favicon/i;
// a page asks /api/me (or the panel /api/admin/whoami) to see whether someone is signed in: 401 is the normal answer for a visitor
const PROBE = /\/api\/(me|admin\/whoami)(\?|$)/, PROBE_MSG = /status of 401 \(Unauthorized\)/;
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'x';

function suite(name, { title } = {}) {
  const EVR = process.env.QA_EVIDENCE || path.join(ROOT, 'qa');   // QA_EVIDENCE: write the evidence elsewhere (local trial runs), default qa/
  const EV = path.join(EVR, 'evidence', name), PV = path.join(EVR, 'evidence-private', name);
  fs.rmSync(EV, { recursive: true, force: true }); fs.rmSync(PV, { recursive: true, force: true });
  fs.mkdirSync(EV, { recursive: true });
  const results = [], consoleLog = [], network = [];
  let browser, n = 0, route = 'start';
  const S = {
    BASE, ENV_NAME, EV, results,
    async start() { browser = await chromium.launch(); return S; },
    // a browser context for one person on one device; keep=true keeps trace and video even when everything passes
    async person(who, device = 'desktop', { keep = false } = {}) {
      const vdir = path.join(PV, 'videos', '_tmp');
      const ctx = await browser.newContext({ ...VIEW[device], recordVideo: { dir: vdir, size: { width: 800, height: 600 } }, locale: 'de-DE' });
      await ctx.tracing.start({ screenshots: true, snapshots: true });
      const page = await ctx.newPage();
      const tag = `${who}@${device}`;
      page.on('console', (m) => { if (m.type() === 'error' && !NOISE.test(m.text()) && !NOISE.test((m.location() || {}).url || '') && !PROBE_MSG.test(m.text()) && !(page.__expect4xx && /Failed to load resource: the server responded with a status of 4\d\d/.test(m.text()))) consoleLog.push({ who: tag, route, type: 'console', text: m.text().slice(0, 400) }); });
      page.on('pageerror', (e) => { if (!NOISE.test(e.message)) consoleLog.push({ who: tag, route, type: 'pageerror', text: e.message.slice(0, 400) }); });
      page.on('requestfailed', (r) => { if (!NOISE.test(r.url()) && !/ERR_ABORTED/.test(r.failure()?.errorText || '')) network.push({ who: tag, route, url: r.url().replace(BASE, ''), status: 'failed', err: r.failure()?.errorText }); });
      page.on('response', (r) => { const s = r.status(); if (s >= 400 && !NOISE.test(r.url())) network.push({ who: tag, route, url: r.url().replace(BASE, ''), method: r.request().method(), status: s, expected: !!page.__expect4xx || (s === 401 && PROBE.test(r.url())) }); });
      const P = { who: tag, ctx, page, failed: false, keep,
        async close() {
          const v = page.video(); const keepIt = P.failed || P.keep;
          if (keepIt) { fs.mkdirSync(path.join(PV, 'traces'), { recursive: true }); await ctx.tracing.stop({ path: path.join(PV, 'traces', slug(tag) + '.zip') }); } else await ctx.tracing.stop();
          await ctx.close();
          if (v) { const f = await v.path().catch(() => null); if (f && fs.existsSync(f)) { if (keepIt) { fs.mkdirSync(path.join(PV, 'videos'), { recursive: true }); fs.renameSync(f, path.join(PV, 'videos', slug(tag) + '.webm')); } else fs.rmSync(f); } }
        } };
      return P;
    },
    // one checked step: before/after screenshots, status, reason; fn returns true/false or a string (failure reason)
    async step(P, label, fn, { at, private: priv = false, shots = true } = {}) {
      if (at) route = at; n++; const id = String(n).padStart(3, '0');
      const dir = path.join(priv ? PV : EV, slug(route)); fs.mkdirSync(dir, { recursive: true });
      const shot = async (k) => { if (!P || !shots) return null; const f = path.join(dir, `${id}-${slug(label)}-${k}.jpg`); try { await P.page.screenshot({ path: f, type: 'jpeg', quality: 55 }); return path.relative(ROOT, f); } catch { return null; } };
      const before = shots === 'after' ? null : await shot('before'); const t0 = Date.now(); let status = 'Passed', reason = '';
      try { const r = await fn(); if (r === false || typeof r === 'string') { status = 'Failed'; reason = r || 'check returned false'; } else if (r && r.skip) { status = 'Skipped'; reason = r.skip; } else if (r && r.blocked) { status = 'Blocked'; reason = r.blocked; } }
      catch (e) { status = 'Failed'; reason = (e.message || String(e)).split('\n')[0].slice(0, 300); }
      const after = await shot('after');
      if (status === 'Failed' && P) P.failed = true;
      results.push({ id, suite: name, route, who: P ? P.who : '-', step: label, status, reason, ms: Date.now() - t0, evidence: [before, after].filter(Boolean), private: priv });
      console.log(`${status.toUpperCase().padEnd(7)} ${route} | ${label}${reason ? ' — ' + reason : ''}`);
      return status === 'Passed';
    },
    skip(label, why, at) { results.push({ id: String(++n).padStart(3, '0'), suite: name, route: at || route, who: '-', step: label, status: 'Skipped', reason: why, evidence: [] }); console.log(`SKIPPED ${label} — ${why}`); },
    blocked(label, why, at) { results.push({ id: String(++n).padStart(3, '0'), suite: name, route: at || route, who: '-', step: label, status: 'Blocked', reason: why, evidence: [] }); console.log(`BLOCKED ${label} — ${why}`); },
    async end() {
      await browser.close();
      fs.rmSync(path.join(PV, 'videos', '_tmp'), { recursive: true, force: true });
      const count = (s) => results.filter((r) => r.status === s).length;
      const sum = { suite: name, title: title || name, env: ENV_NAME, base: ENV_NAME === 'local' ? 'local copy (wrangler pages dev, local D1/KV/R2)' : BASE, finished: new Date().toISOString(),
        passed: count('Passed'), failed: count('Failed'), blocked: count('Blocked'), skipped: count('Skipped'),
        console_errors: consoleLog.length, failed_requests: network.filter((x) => !x.expected).length };
      fs.writeFileSync(path.join(EV, 'results.json'), JSON.stringify({ summary: sum, results }, null, 1));
      fs.writeFileSync(path.join(EV, 'console.json'), JSON.stringify(consoleLog, null, 1));
      fs.writeFileSync(path.join(EV, 'network.json'), JSON.stringify(network, null, 1));
      const md = [`# ${sum.title}`, '', `Environment: **${sum.env}** (${sum.base}) · finished ${sum.finished}`, '',
        `Passed ${sum.passed} · Failed ${sum.failed} · Blocked ${sum.blocked} · Skipped ${sum.skipped} · console errors ${sum.console_errors} · failed requests ${sum.failed_requests}`, '',
        '| # | route | who | step | status | reason | evidence |', '|---|---|---|---|---|---|---|',
        ...results.map((r) => `| ${r.id} | ${r.route} | ${r.who} | ${r.step.replace(/\|/g, '/')} | ${r.status} | ${(r.reason || '').replace(/\|/g, '/').replace(/\n/g, ' ')} | ${r.evidence.map((e) => `[${e.endsWith('before.jpg') ? 'before' : 'after'}](../../../${e})`).join(' ')}${r.private ? ' (private)' : ''} |`)];
      if (consoleLog.length) md.push('', '## Console / page errors', '', ...consoleLog.slice(0, 200).map((c) => `- ${c.who} · ${c.route} · ${c.type}: ${c.text.replace(/\n/g, ' ')}`));
      const unexpected = network.filter((x) => !x.expected);
      if (unexpected.length) md.push('', '## Failed requests (not expected by the step)', '', ...unexpected.slice(0, 200).map((c) => `- ${c.who} · ${c.route} · ${c.method || ''} ${c.url} → ${c.status}${c.err ? ' ' + c.err : ''}`));
      fs.writeFileSync(path.join(EV, 'results.md'), md.join('\n') + '\n');
      console.log(`${sum.passed} passed, ${sum.failed} failed, ${sum.blocked} blocked, ${sum.skipped} skipped`);
      return sum;
    },
  };
  return S;
}

// plain HTTP with a cookie jar per person (API checks next to the browser journeys)
function http(base = BASE) {
  let cookie = '';
  const call = async (p, body, method) => {
    const r = await fetch(base + p, { method: method || (body !== undefined ? 'POST' : 'GET'), redirect: 'manual', headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body !== undefined ? JSON.stringify(body) : undefined });
    const sc = r.headers.get('set-cookie'); if (sc) cookie = sc.split(';')[0];
    let j = null; const t = await r.text(); try { j = JSON.parse(t); } catch {}
    return { s: r.status, j, t };
  };
  return { call, get cookie() { return cookie; }, set cookie(c) { cookie = c; } };
}

// local database (only for the local copy: read results, clear the rate counter, never production)
function sql(q) {
  if (ENV_NAME !== 'local') throw new Error('sql() is for the local copy only');
  const { execSync } = require('child_process');
  return JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: path.join(ROOT, '10_platform'), stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
}
const stamp = () => String(Date.now()).slice(-8) + Math.floor(Math.random() * 90 + 10);
const ADMIN_PW = process.env.ADMIN_PW || 'local-test-pass-123';   // the local copy's .dev.vars value, never a real one

// synthetic accounts on the local copy: registered through the real API; enrolment as the admin does it
async function student(tag, { enrol = ['A1'], pkg = 'test' } = {}) {
  const t = stamp(), email = `qa_${tag}_${t}@example.com`, password = 'QaPass-' + t;
  const u = http(); const r = await u.call('/api/auth/register', { first_name: 'Qa', last_name: tag, phone: '010' + t.slice(-8), email, password, lang: 'de' });
  if (!r.j || !r.j.ok) throw new Error('register failed: ' + r.t.slice(0, 200));
  if (enrol && enrol.length) {
    const a = http(); await a.call('/api/admin/login', { password: ADMIN_PW });
    const id = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id;
    const e = await a.call('/api/admin/students', { id, action: 'enroll', levels: enrol, package: pkg, months: 3, sessions: 4, trainer_id: '' });
    if (!e.j || !e.j.ok) throw new Error('enrol failed: ' + e.t.slice(0, 200));
  }
  return { email, password, http: u };
}
async function login(P, email, password) {
  await P.page.goto(BASE + '/account/?lang=de');
  await P.page.fill('#fL [name=login]', email); await P.page.fill('#fL [name=password]', password);
  await Promise.all([P.page.waitForURL(/\/app\//, { timeout: 20000 }), P.page.click('#fL button[type=submit], #bL')]);
  await appReady(P.page, { timeout: 20000 });
}
module.exports = { suite, http, sql, stamp, student, login, appReady, openTab, BASE, ENV_NAME, ADMIN_PW, ROOT };
