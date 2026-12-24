// Run from 10_platform: node tests/a11y.js  (site on :8788; axe-core next to playwright, as in CI)
// Accessibility (axe-core, WCAG 2.1 A/AA rules) of the pages a paying student goes through: home, shop, placement test,
// account (sign-in / registration), the student dashboard, exam training with the mock exams, admin sign-in.
// Phone and desktop. Gate: no «critical» or «serious» violation. «moderate»/«minor» are listed, not failed.
const { chromium } = require('playwright'); const fs = require('fs');
const { ensureStudent } = require('./fixture');
const L = process.env.BASE || 'http://127.0.0.1:8788';
let AXE = null; for (const f of [process.env.AXE, '/opt/qa/node_modules/axe-core/axe.min.js', (() => { try { return require.resolve('axe-core/axe.min.js'); } catch { return null; } })()]) { if (!AXE && f) try { AXE = fs.readFileSync(f, 'utf8'); } catch {} }
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
if (!AXE) { console.log('FAIL axe-core not found (npm i axe-core): the accessibility checks cannot run'); console.log('0 passed, 1 failed'); process.exit(1); }
const audit = async (p) => { await p.addScriptTag({ content: AXE });
  return p.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] }, resultTypes: ['violations'] })).violations
    .map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, help: v.help, where: v.nodes.slice(0, 3).map((x) => x.target.join(' ')).join(' ; ') }))); };
(async () => {
  const ST = await ensureStudent(L);
  const b = await chromium.launch(); const minor = new Set();
  try {
    for (const vp of [{ width: 390, height: 844, tag: 'phone' }, { width: 1366, height: 900, tag: 'desktop' }]) {
      const c = await b.newContext({ viewport: { width: vp.width, height: vp.height } }), p = await c.newPage();
      const check = async (name) => { const v = await audit(p), bad = v.filter((x) => x.impact === 'critical' || x.impact === 'serious');
        v.filter((x) => !bad.includes(x)).forEach((x) => minor.add(`${name}: ${x.id} (${x.impact}, ${x.n}×)`));
        ok(`${vp.tag} ${name}: no critical/serious accessibility violation`, !bad.length, bad.map((x) => `${x.id} [${x.impact}] ${x.n}× ${x.help} → ${x.where}`).join(' | ')); };
      for (const u of ['/', '/shop/', '/test/', '/account/', '/admin/']) { await p.goto(L + u, { waitUntil: 'load' }); await p.waitForTimeout(1800); await check(u); }
      // signed in as the enrolled test student
      await p.goto(L + '/account/'); const r = await p.evaluate((s) => fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(s) }).then((x) => x.json()), ST);
      if (!r.ok) throw new Error('student login ' + JSON.stringify(r));
      await p.goto(L + '/app/?lang=en#home'); await p.waitForSelector('#view .card, #tdHead', { timeout: 20000 }); await p.waitForTimeout(1500); await check('/app/ dashboard'); await p.goto(L + '/app/?lang=en#plan'); await p.waitForSelector('.dpT', { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(600); await check('/app/ daily plan');
      await p.goto(L + '/app/?lang=en#prep'); await p.waitForSelector('#mockCard', { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(800); await check('/app/ exam training');
      await c.close();
    }
  } finally { await b.close(); }
  if (minor.size) console.log('moderate/minor (not failed):\n  ' + [...minor].join('\n  '));
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
