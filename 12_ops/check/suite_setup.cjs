// Loaded by full_check.sh before every suite when SITE=platform. The suites copy the cookies of a sign-in into a browser as
// { name, value, url }. The new site also hands out «__Secure-» cookies; those need the Secure flag, which Playwright refuses
// together with an http address. Real browsers accept them on 127.0.0.1, so they are passed on in the form Playwright takes.
//
// For the same reason the requests a suite sends through the browser context itself (context.request) carry the cookies as a header.
//
// The suites run database commands that stop their whole process for seconds. The server closes a connection that was quiet
// for 15 seconds; a stopped process does not notice and sends its next request into the closed one ("fetch failed
// UND_ERR_SOCKET"). Every request of a suite therefore gets its own connection.
const request = globalThis.fetch;
globalThis.fetch = (url, options = {}) => {
  const headers = new Headers(options.headers ?? (url instanceof Request ? url.headers : undefined));
  headers.set('connection', 'close');
  return request(url, { ...options, headers });
};
// The suites look into the database file with wrangler while the server writes to it. Now and then that ends in «internal error»
// although nothing is wrong; a question (SELECT) or a DELETE, which does the same when it runs twice, is sent again then,
// up to three times. Anything else that writes is never repeated.
// Statements for the local database go straight into its file (local_db.cjs); wrangler gets what does not work there.
const child = require('child_process'), exec = child.execSync, local = require('./local_db.cjs');
child.execSync = (command, options) => {
  const direct = local.answer(command);
  if (direct !== null) return options?.encoding && options.encoding !== 'buffer' ? direct : Buffer.from(direct);
  for (let left = /d1 execute .*--command "\s*(SELECT|DELETE)\b/is.test(command) ? 3 : 0; ; left--) {
    try { return exec(command, options); } catch (error) { if (!left || !/internal error/.test(String(error.stdout))) throw error; }
  }
};
let pw; try { pw = require(require.resolve('playwright', { paths: [process.cwd(), ...(require('module').globalPaths || [])] })); } catch { return; }
const fit = (c) => (c.url && c.name.startsWith('__Secure-') ? { ...c, url: undefined, domain: new URL(c.url).hostname, path: '/', secure: true } : c);
const after = (o, name, change) => { const f = o[name].bind(o); o[name] = async (...a) => change(await f(...a)); };
// A script of the new site that is missing would leave a page half drawn, which a suite might not notice.
const lost = new Set();
// The suites know the voice of the student app as DSpeak: what is recorded, the player, and a stand-in that says nothing.
const { readFileSync } = require('fs'), { join } = require('path');
const VOICE = `(${readFileSync(join(__dirname, 'voice_of_the_app.js'), 'utf8').replace(/^\/\/.*$/gm, '').trim().replace(/;$/, '')})((window) => {${readFileSync(join(__dirname, '../../10_platform/public/test/speak.js'), 'utf8')}\n})`;
const inContext = (c) => {
  c.addInitScript({ content: VOICE }).catch(() => {});
  c.on('response', (r) => { if (r.status() >= 400 && /\/build\//.test(r.url()) && !lost.has(r.url())) { lost.add(r.url()); console.log(`NEW SITE NOT TESTED: ${r.status()} ${r.url()}`); } });
  const add = c.addCookies.bind(c); c.addCookies = (list) => add(list.map(fit));
  for (const name of ['get', 'post', 'fetch']) {
    const send = c.request[name].bind(c.request);
    c.request[name] = async (url, options = {}) => {
      const host = new URL(url).hostname, cookies = (await c.cookies()).filter((k) => k.domain.replace(/^\./, '') === host);
      return send(url, { ...options, headers: { cookie: cookies.map((k) => `${k.name}=${k.value}`).join('; '), ...options.headers } });
    };
  }
  return c;
};
after(pw.chromium, 'launchPersistentContext', inContext);
after(pw.chromium, 'launch', (b) => { after(b, 'newContext', inContext); return b; });
