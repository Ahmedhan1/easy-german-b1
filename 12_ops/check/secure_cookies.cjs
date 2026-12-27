// Loaded by full_check.sh before every suite when SITE=platform. The suites copy the cookies of a sign-in into a browser as
// { name, value, url }. The new site also hands out «__Secure-» cookies; those need the Secure flag, which Playwright refuses
// together with an http address. Real browsers accept them on 127.0.0.1, so they are passed on in the form Playwright takes.
let pw; try { pw = require(require.resolve('playwright', { paths: [process.cwd(), ...(require('module').globalPaths || [])] })); } catch { return; }
const fit = (c) => (c.url && c.name.startsWith('__Secure-') ? { ...c, url: undefined, domain: new URL(c.url).hostname, path: '/', secure: true } : c);
const after = (o, name, change) => { const f = o[name].bind(o); o[name] = async (...a) => change(await f(...a)); };
const inContext = (c) => { const add = c.addCookies.bind(c); c.addCookies = (list) => add(list.map(fit)); return c; };
after(pw.chromium, 'launchPersistentContext', inContext);
after(pw.chromium, 'launch', (b) => { after(b, 'newContext', inContext); return b; });
