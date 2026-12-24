// Shared helpers for the student app navigation.
// Desktop (>900px): every destination is a visible item in the side menu.
// Phone (<=900px): up to five destinations sit in the bottom bar (#bnav [data-bv]);
// the rest live in the menu sheet (#navSheet), opened with the bar's Menu button.
// openTab() uses the same path a student would take on the current viewport.

/** Wait until the app has drawn its navigation (the items exist; on phones most are inside the closed sheet). */
exports.appReady = (p, o = {}) => p.waitForSelector('#nav [data-v]', { state: 'attached', timeout: o.timeout || 20000 });

// some destinations sit in a folded group of the menu (details.ngd): open the group first, like a student does
const unfold = async (side) => { const g = side.locator('xpath=ancestor::details[1]'); if (await g.count() && !(await g.evaluate((d) => d.open))) await g.locator('summary').first().click(); };

/** Open destination v the way a student would on this viewport. */
exports.openTab = async (p, v, o = {}) => {
  const side = p.locator(`#nav button[data-v="${v}"]`);
  await side.waitFor({ state: 'attached', timeout: o.timeout || 20000 });
  // pages that belong together have one entry in the menu: open its first page, then the tab at the top (#famRow)
  if (await side.evaluate((b) => b.hidden)) { const lead = await side.evaluate((b) => { let x = b; while (x && x.hidden) x = x.previousElementSibling; return x && x.dataset.v; }); await exports.openTab(p, lead, o); await p.waitForSelector(`#famRow [data-fam="${v}"]`, { timeout: 20000 }); return p.click(`#famRow [data-fam="${v}"]`); }
  if (!(await p.locator('#bnav').isVisible())) { await unfold(side); return side.click(); }   // desktop: the side menu
  const bar = p.locator(`#bnav button[data-bv="${v}"]`);
  if (await bar.count()) return bar.click();
  // phone: Menu, wait until the sheet has slid in, then the item
  if (!(await p.locator('#nav.mopen').count())) await p.click('#bnav button[data-menu]');
  await p.waitForFunction(() => { const s = document.getElementById('navSheet'); return s && getComputedStyle(s).visibility === 'visible' && Math.abs(new DOMMatrix(getComputedStyle(s).transform).m42) < 1; }, null, { timeout: 5000 });
  await unfold(side); return side.click();
};

/** All destinations in menu order (side menu on desktop, bar + sheet on phones). */
exports.tabs = (p) => p.$$eval('#nav button[data-v]', (x) => x.map((e) => e.dataset.v));
