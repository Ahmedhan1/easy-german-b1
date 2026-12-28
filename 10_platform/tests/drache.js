const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch();
try{
const baseURL=process.env.BASE||"http://127.0.0.1:8788";
assert(["localhost","127.0.0.1"].includes(new URL(baseURL).hostname));
const p=await browser.newPage({baseURL,viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1});
await p.route('**/*',r=>new URL(r.request().url()).origin===baseURL?r.continue():r.abort());
p.setDefaultTimeout(6000);
await p.goto('/admin/');await p.fill('#pw','local-test-pass-123');await p.click('#lf button:not(#lts button)');await p.waitForSelector('.kpi');
assert.equal(await p.evaluate(()=>fetch('/api/admin/preview',{method:'POST'}).then(r=>r.status)),200);
const errs=[];
p.on("pageerror",e=>errs.push(e.message));
const delay=ms=>p.waitForTimeout(ms);
await p.goto("/arcade/?lang=ar");await p.click('a[href^="/arcade/drache/"]');await p.waitForSelector("#play");
const snap=async name=>{
 if(process.env.OUT)await p.screenshot({path:process.env.OUT+'/dragon-'+name+'.jpg'});
};
await delay(1200);await snap("intro");await p.tap("#play");await delay(1150);await p.tap("#go");
await p.keyboard.press('Escape');await p.waitForSelector('#resume');await p.tap('#resume');
let calls=0;p.on("request",r=>{if(r.url().includes('/api/'))calls++});
const actions={'Mond':'☾','Sonne':'☀','Stern':'★','Herz':'♥','Blitz':'ϟ','Blume':'✿','Schneeflocke':'❄','Krone':'♛','Durst':'Wasser','friere':'Jacke','lesen':'Buch','schreiben':'Stift','Hunger':'Brot','schlafen':'Bett','regnet':'Schirm','bezahlen':'Geld','Drachen':'einen','Wind':'dem','schneller':'bist','Insel':'eine','Kind':'dem','gewonnen':'haben','geflogen':'ist','weil':'frei bin'};
for(let i=0;i<9;i++){
 if(i===3||i===6){await snap('choice'+i);await delay(900);await p.tap(i===3?'#perk1':'#perk0')}
 await delay(700);if(i===0)await p.tap('#flare');
 if(i===3||i===6)await p.tap('#shield');
 await p.touchscreen.tap(i%2?58:334,201);
 await delay(520);await snap('zone'+i);
 if(i>=7){
   await delay(280);
   await p.touchscreen.tap(i%2?334:58,210);
 }
 await p.waitForSelector('[data-gate]',{timeout:60000});
 const q=await p.innerText('.task'),word=actions[Object.keys(actions).find(w=>q.includes(w))];
 assert(word,q);
 assert.equal(await p.locator('[data-gate]').count(),3);
 await delay(450);
 const index=await p.locator('#labels button').evaluateAll((nodes,w)=>nodes.findIndex(el=>el.textContent===w),word);
 assert(index>=0);
 if(i%2)await p.keyboard.press(String(index+1));
 else await p.locator('#labels').getByText(word,{exact:true}).tap({force:true});
 await p.waitForSelector('#labels .chosen');
 assert.equal(await p.innerText('#labels .chosen'),word);
 await delay(540);await snap("q"+i);
 await p.waitForSelector('[data-gate]',{state:'detached',timeout:45000});
}
await p.waitForSelector('#retry',{timeout:13000});await snap("win");assert.match(await p.innerText('.card'),/9\/9/);
assert.equal(calls,0);assert.deepEqual(errs,[]);console.log('PASS 9 calls, final boss, upgrades, touch steering, zero API during run, no JS errors');
await p.reload();await p.waitForSelector('#play');assert(+await p.evaluate(()=>localStorage.getItem('dd.drache.high'))>0);
console.log('1 passed, 0 failed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1})
