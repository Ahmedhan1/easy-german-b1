// UI resilience under external service failure. No Google or Cloudflare traffic.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base = process.env.BASE || 'http://127.0.0.1:8788';
assert.equal(new URL(base).hostname,'127.0.0.1');
(async()=>{
 const b=await chromium.launch();
 try{
  for(const lang of ['ar','de','en']){
   const p=await b.newPage({viewport:{width:360,height:800},locale:lang});
   const errors=[];
   p.on('pageerror',err=>errors.push(err.message));
   await p.addInitScript(lang=>localStorage.setItem('dd_lang',lang),lang);
   await p.route('https://**/*',r=>r.abort());
   await p.route('**/api/config*',async r=>{
    const response=await r.fetch();
    await r.fulfill({response,json:{...await response.json(),turnstile:'qa-only',google:'qa-only'}});
   });
   const check=async name=>{
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth));
    if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+name+'-'+lang+'.png'});
   };
   await p.route('**/shop/img/*',r=>r.abort());   // the covers are our own files now: the drawn cover must still stand in when one does not load
   await p.goto(base+'/shop/');
   await p.waitForFunction(()=>[...document.querySelectorAll('img[data-fallback]')].some(im=>im.complete && im.naturalWidth>0));
   await check('shop');
   await p.goto(base+'/account/');
   await p.waitForSelector('#gbox[role=status]');
   assert(await p.isVisible('#fL'));
   await check('login');
   await p.goto(base+'/contact');
   await p.waitForSelector('#ts1 :is(button, input[type=button])');
   await p.route('https://challenges.cloudflare.com/**',r=>r.fulfill({contentType:'application/javascript',body:'window.turnstile={render(el){el.textContent="loaded";return "test"},getResponse(){return ""}}'}));
   await p.click('#ts1 :is(button, input[type=button])');
   await p.waitForFunction(()=>document.querySelector('#ts1').textContent==='loaded');
   assert.deepEqual(errors,[]);
   await p.close();
   console.log('PASS',lang,'local covers, password login available, verification retry, mobile fit');
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
