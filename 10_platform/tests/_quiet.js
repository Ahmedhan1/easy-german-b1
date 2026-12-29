// Waiting for a page to come to rest instead of for a fixed time.
const open = new WeakMap();   // page → requests without an answer
const watchRequests = (page) => {
  if (open.has(page)) return open.get(page);
  const running = new Set(); open.set(page, running);
  page.on('request', (r) => running.add(r));
  // answered is enough: a body that the page never reads would keep a request «running» for good
  page.on('response', (r) => running.delete(r.request())); page.on('requestfailed', (r) => running.delete(r));
  page.on('framenavigated', (f) => { if (f === page.mainFrame()) running.clear(); });
  return running;
};
exports.watchRequests = watchRequests;

/** Ends when no request waits for its answer and the page has stayed the same for a moment, after `max` ms at the latest: never later than
 * the fixed pause it replaces. With `before` (length of the page|address) it also waits until something has changed at all, so
 * «nothing happened» is only ever said after the whole time. */
exports.quiet = async (page, max, before) => {
  const running = watchRequests(page), until = Date.now() + max; let last = null, same = 0;
  while (Date.now() < until) {
    await page.waitForTimeout(Math.min(80, Math.max(1, until - Date.now())));
    const now = await page.evaluate(() => document.body.innerHTML.length + '|' + location.href).catch(() => null);
    same = now !== null && now === last && now !== before && !running.size && !(await page.locator('[aria-busy="true"]').count().catch(() => 1)) ? same + 1 : 0;
    last = now; if (same >= 2) return;
  }
};
