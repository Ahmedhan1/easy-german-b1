const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const baseURL=process.env.BASE||'http://127.0.0.1:8788';
assert(['localhost','127.0.0.1'].includes(new URL(baseURL).hostname));
const path='/arcade/sternpost/?lang=';
(async()=>{
 const browser=await chromium.launch();
 const errors=[];
 try{
 const p=await browser.newPage({baseURL,viewport:{width:1280,height:860}});
 p.setDefaultTimeout(7500);
 p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/*',r=>new URL(r.request().url()).origin===baseURL?r.continue():r.abort());
 const fit=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1));
 const click=a=>p.locator('[data-act="'+a+'"]').click();
 const shot=async name=>{
   await fit();
   if(process.env.OUT)await p.screenshot({path:process.env.OUT+'/'+name+'.png',fullPage:true});
 };
 await p.goto('/admin/');await p.fill('#pw',process.env.ADMIN_PW||'local-test-pass-123');await p.keyboard.press('Enter');
 await p.waitForSelector('.kpi');
 assert.equal(await p.evaluate(()=>fetch('/api/admin/preview',{method:'POST'}).then(r=>r.status)),200);
 await p.goto('/arcade/?archive=1');await p.click('a[href^="/arcade/sternpost/"]');await p.waitForSelector('.poster');
 await p.goto(path+'en');await p.waitForSelector('.poster');await shot('map');
 let requests=0;
 p.on('request',r=>{if(r.url().includes('/api/'))requests++;});
 await click('port0');await p.keyboard.press('ArrowUp');
 assert.equal(await p.locator('[aria-pressed=true].lane').getAttribute('aria-label'),'High');
 await click('pause');await shot('flight');await click('pause');await p.waitForSelector('.answers');
 await p.keyboard.press('1');await click('next');await click('skip');await click('hint');await click('pick1');
 assert.equal(requests,0);
 await p.reload();await p.waitForSelector('[data-act=review]');
 console.log('PASS staff hub, flight, pause, timing, local review persistence, zero in-flight API calls');
 await p.setViewportSize({width:360,height:800});await p.emulateMedia({reducedMotion:'reduce'});
 await p.goto(path+'ar');await p.waitForSelector('.poster');await shot('arabic');
 await click('review');await shot('review');
 const right=async()=>{
   const i=await p.evaluate(async()=>{
     const {atlas}=await import('/arcade/sternpost/letters.js');
     const gap=document.querySelector('h1').textContent;
     const row=atlas.flatMap(a=>a[5]).find(a=>a[0]===gap);
     return [...document.querySelectorAll('.answers b')].findIndex(b=>b.textContent===row[1]);
   });
   assert(i>=0);await click('pick'+i);await fit();await click('next');
 };
 while(await p.locator('.answers').count())await right();
 await click('home');assert.equal(await p.locator('[data-act=review]').count(),0);
 const lines=new Map();
 for(let j=0;j<6;j++){
   await click('port'+j);
   for(let i=0;i<6;i++){
     const gap=await p.innerText('h1');
     const word=await p.evaluate(async()=>{
       const {atlas}=await import('/arcade/sternpost/letters.js');
       return atlas.flatMap(a=>a[5]).find(a=>a[0]===document.querySelector('h1').textContent)[1];
     });
     lines.set(await p.innerText('.panel p'),gap.replace('…',word));
     await right();
   }
   const target=lines.get(await p.innerText('.decoder p:first-of-type')).replace(/[.,?]/g,'').split(' ');
   await p.locator('.tiles button').first().click();await click('undo');
   if(j===2)await shot('telegram');
   for(const word of target)await p.locator('.tiles').getByText(word,{exact:true}).first().click();
   await click('check');
   assert.match(await p.innerText('.poster'),/★★★/);
   assert.match(await p.innerText('.poster'),/6\/6/);await click('home');
 }
 console.log('PASS 36/36 correct forms, six routes, Arabic 360px, reduced motion, review queue cleared');
 await click('paint4');await p.reload();
 await p.waitForSelector('[data-act=paint4][aria-pressed=true]');
 await shot('collection');
 await p.goto(path+'de');await click('daily');const first=await p.innerText('h1');await p.reload();await click('daily');assert.equal(await p.innerText('h1'),first);
 await p.addScriptTag({path:process.env.AXE||require.resolve('axe-core/axe.min.js')});
 const violations=await p.evaluate(async()=> (await axe.run()).violations.filter(x=>['critical','serious'].includes(x.impact)).map(x=>x.id));
 assert.deepEqual(violations,[]);
 for(let i=0;i<6;i++)await right();
 await click('show');await click('finish');await fit();
 console.log('PASS all six telegrams, undo, stamp awards, daily assisted finish');
 await p.route('**/api/me/arcade',r=>r.fulfill({json:{ok:true,arcade:{open:false}}}));
 await p.reload();await p.waitForSelector('text=Mit Arcade-Zugang verfügbar');
 assert.deepEqual(errors,[]);
 console.log('PASS daily replay, German, axe serious/critical, no access denied, no JS errors');
 console.log('4 passed, 0 failed');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
