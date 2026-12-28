// Run from 10_platform: node tests/adminmobile.js  (needs the site on :8788; makes its own student)
// Audit #45/#44/#30: the admin panel works from a phone – one menu button opens the sections as big buttons, every table
// becomes labelled cards (nothing cut off, no sideways scrolling), menu names are not duplicated. Desktop keeps the side menu.
const { chromium, devices } = require('playwright');
const L = process.env.BASE || 'http://127.0.0.1:8788', PW = process.env.ADMIN_PW || 'local-test-pass-123';
let pass = 0, fail = 0; const ok = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
(async () => {
  await require('./fixture').ensureStudent(L);   // the students table needs somebody in it, also when this test is the first of its run
  const b = await chromium.launch(), errs = [];
  try {
    for (const [tag, opt] of [['phone', devices['Pixel 7']], ['desktop', { viewport: { width: 1366, height: 860 } }]]) {
      const c = await b.newContext(opt), p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(tag + ': ' + e.message));
      await p.goto(L + '/admin/'); await p.waitForSelector('#pw', { state: 'visible' }); await p.fill('#pw', PW); await p.click('#lf button:not(#lts button)'); await p.waitForSelector('.kpi');
      const labels = await p.$$eval('.side button[data-v]', (bs) => bs.map((x) => x.childNodes[0].textContent.trim()));
      ok(`${tag} #30 no two menu entries with the same name, PDF entries say what they are`, new Set(labels).size === labels.length && labels.some((l) => /ملفات المستويات/.test(l)) && labels.some((l) => /طلبات متجر الكتب/.test(l)), labels.join(' | '));
      const fits = () => p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1);
      if (tag === 'phone') {
        ok('phone #45 one menu button, the sections are folded away', await p.isVisible('#mMenu') && !(await p.isVisible('.side button[data-v=students]')));
        await p.click('#mMenu');
        ok('phone #45 the menu opens as big buttons', await p.isVisible('.side button[data-v=students]') && (await p.$eval('.side button[data-v=students]', (e) => e.getBoundingClientRect().height)) >= 44);
        await p.click('.side button[data-v=students]'); await p.waitForSelector('#stT', { timeout: 15000 }); await p.waitForTimeout(400);
        ok('phone #45 picking a section closes the menu and names the section', !(await p.isVisible('.side button[data-v=trainers]')) && /الطلاب/.test(await p.textContent('#mMenu')));
        const card = await p.evaluate(() => { const td = document.querySelector('#stT tr td[data-label]'); if (!td) return null; const r = td.closest('tr').getBoundingClientRect(); return { lab: td.getAttribute('data-label'), w: r.width, disp: getComputedStyle(td.closest('tr')).display }; });
        ok('phone #30 students table: each student is a card with column labels', !!card && card.disp === 'block' && !!card.lab && card.w <= 420, JSON.stringify(card));
        ok('phone #30 nothing sticks out sideways (students)', await fits());
        await p.click('#mMenu'); await p.click('.side button[data-v=trainers]'); await p.waitForTimeout(1500);
        ok('phone #44 trainers page fits the screen', await fits());
        for (const v of ['queue', 'shop', 'packages', 'slots', 'placements', 'overview']) {
          if (!(await p.$(`.side button[data-v=${v}]`))) continue;
          await p.click('#mMenu'); await p.click(`.side button[data-v=${v}]`); await p.waitForTimeout(1300);
          ok(`phone #45 «${v}» fits the screen`, await fits());
        }
      } else {
        ok('desktop keeps the side menu, no menu button', !(await p.isVisible('#mMenu')) && await p.isVisible('.side button[data-v=students]'));
        await p.click('.side button[data-v=students]'); await p.waitForSelector('#stT', { timeout: 15000 });
        ok('desktop students stay a normal table', (await p.$eval('#stT tr:nth-child(2)', (e) => getComputedStyle(e).display).catch(() => 'table-row')) === 'table-row');
      }
      await c.close();
    }
    ok('no page errors', !errs.length, errs.join(' | '));
  } catch (e) { console.log('FAIL ' + (e && e.stack || e)); fail++; }
  await b.close();
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
