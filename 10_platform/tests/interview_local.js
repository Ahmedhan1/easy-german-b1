const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const {openTab} = require('./_nav');
const base = process.env.BASE || 'http://127.0.0.1:8794';
assert(['localhost','127.0.0.1'].includes(new URL(base).hostname));
(async()=>{
  const browser = await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
  try {
    const page = await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    await page.addInitScript(()=>localStorage.setItem('dd_lang','en'));
    await page.goto(base+'/admin/');
    const staff = await page.evaluate(async () => {
      const auth = await fetch('/api/admin/login',{method:'POST',headers:{'Content-Type':'application/json','CF-Connecting-IP':'192.0.2.203'},body:JSON.stringify({password:'local-test-pass-123'})});
      const preview = await fetch('/api/admin/preview',{method:'POST'});
      return [auth.status,preview.status];
    });
    assert.deepEqual(staff,[200,200]);
    const audioRequests=[];
    page.on('request',r=>{ if(r.method()==='POST' && /\/api\/(upload|me\/interview)/.test(r.url())) audioRequests.push(r.url()); });
    await page.evaluate(()=>localStorage.setItem('dd_iv_lw','1'));
    await page.route('**/learn/lv/paid/interview.json*', async route=>{
      const response=await route.fetch(), json=await response.json();
      const v=json.tracks.find(t=>t.id==='visum');
      v.q=v.q.slice(0,1);
      await route.fulfill({response,json});
    });
    await page.goto(base+'/app/');
    await openTab(page,'interview');
    await page.locator('[data-ivgo*="visum"]').first().click();
    await page.click('.ivDrill summary');
    const draft=page.locator('.ivDrill textarea');
    await draft.fill('Ich möchte gerne nach Deutschland reisen.');
    await page.click('.ivCheck');
    await page.waitForSelector('.ivFollow');
    if(process.env.SHOTS) await page.screenshot({path:process.env.SHOTS+'/interview-rehearsal-mobile.png'});
    assert.equal((await page.locator('.ivDrill [role=status]').innerText()).includes('warum genau'),true);
    assert.equal(await page.isChecked('#ivSendAudio'),false);
    if(await page.locator('#ivLW').count()) assert.equal(await page.isChecked('#ivLW'),false);
    await page.check('#ivDress');
    await page.click('#ivCam');
    await page.waitForSelector('#ivPrev video');
    await page.click('#ivGo');
    await page.click('#ivSkip');
    await page.waitForSelector('#ivHear');
    assert(await page.evaluate(()=>DSpeak.el.paused));
    await page.click('#ivHear');
    await page.waitForSelector('#ivDone');
    await page.waitForFunction(()=>document.getElementById('ivSum') || document.getElementById('ivDone'));
    for (let i=0;i<4 && !(await page.$('#ivSum'));i++) {
      await page.waitForFunction(()=>document.getElementById('ivSum') || document.getElementById('ivDone'));
      if (await page.$('#ivSum')) break;
      await page.waitForTimeout(2200);
      await page.evaluate(()=>document.getElementById('ivDone')?.click());
    }
    await page.waitForSelector('#ivCoverage');
    assert.match(await page.innerText('#ivSum'),/Practice without AI feedback/);
    assert.match(await page.innerText('#ivCoverage'),/0 \/ 1/);
    assert.equal(await page.locator('#ivList audio').count(),1);
    assert.equal(await page.locator('.ivScore').count(),0);
    if(process.env.SHOTS) await page.screenshot({path:process.env.SHOTS+'/local-replay.png'});
    assert.deepEqual(audioRequests,[]);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth));
    console.log('PASS mobile typed rehearsal, manual audio interruption, and no upload without consent');
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
