// Local Pages only. Exercise the public listening sample, interview rehearsal and arcade reviews.
const { chromium } = require('playwright');
const { appReady, openTab } = require('./_nav');
const assert = require('node:assert/strict');
const base = process.env.BASE || 'http://127.0.0.1:8788';
assert(['localhost','127.0.0.1'].includes(new URL(base).hostname));
const shot = (p, name) => process.env.SHOTS && p.screenshot({ path: process.env.SHOTS + '/' + name + '.png' });
(async () => {
  const b = await chromium.launch();
  try {
    const errors = [];
    for (const [lang, width] of [['ar',390],['de',360],['en',1366]]) {
      const p = await b.newPage({ viewport: { width, height: 854 }, locale: lang });
      p.on('pageerror', e => errors.push(e.message));
      const voices = [];
      p.on('request', r => { if (r.url().includes('/voice/')) voices.push(r.url()); });
      await p.goto(base + '/?lang=' + lang);
      assert.equal(voices.length, 0);
      const seen = new Set();
      for (let n=0; n<3; n++) {
        seen.add(await p.innerText('#sampleText'));
        await p.click('#samplePlay');
        await p.waitForFunction(() => parseFloat(document.querySelector('#sampleProgress').style.width) > 0);
        await p.click('#sampleNext');
        assert.equal(await p.getAttribute('#samplePlay','aria-pressed'), 'false');
      }
      assert.equal(seen.size, 3);
      assert.equal(new Set(voices).size, 3);
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
      await p.close();
      console.log('PASS', lang, 'three recordings, deferred loads, playback, stop and screen width');
    }
    const c = await b.newContext({ viewport:{ width:390,height:844 },locale:'en' });
    await c.addInitScript(() => localStorage.setItem('dd_lang','en'));
    const p = await c.newPage();
    await p.goto(base+'/admin/');
    const statuses = await p.evaluate(async()=>{
      const login = await fetch('/api/admin/login',{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ password:'local-test-pass-123' }) });
      const preview = await fetch('/api/admin/preview',{ method:'POST' });
      return [login.status, preview.status];
    });
    assert.deepEqual(statuses,[200,200]);
    p.on('pageerror', e => errors.push(e.message));
    p.setDefaultTimeout(15000);
    await p.goto(base+'/app/');
    await appReady(p);
    await openTab(p,'interview');
    await p.locator('[data-ivgo*="visum"]').first().click();
    await p.click('.ivDrill summary');
    const draft=p.locator('.ivDrill textarea'), select=p.locator('.ivDrill select');
    const draftText = 'Ich möchte in Berlin arbeiten, weil ich dort Familie habe.';
    const uploads = [];
    p.on('request',r=>{if (r.method()==='POST' && (r.postData()?.includes(draftText) || /interview|upload/.test(r.url()))) uploads.push(r.url());});
    await draft.fill('Ich möchte gerne nach Deutschland reisen.');
    await p.click('.ivCheck');
    await p.waitForSelector('.ivFollow');
    assert.match(await p.innerText('.ivDrill [role=status]'),/warum genau/i);
    assert.equal(await p.locator('.ivDrill fieldset input').count(),3);
    await draft.fill(draftText);
    await p.click('.ivCheck');
    await p.waitForSelector('.ivDrill [role=status] details');
    await shot(p,'rehearsal');
    await p.click('.ivNext');
    assert.equal(await draft.inputValue(),'');
    await select.selectOption('0');
    assert.equal(await draft.inputValue(),draftText);
    assert.deepEqual(uploads,[]);
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
    console.log('PASS private rehearsal advice, separate drafts and phone width');
    await p.goto(base+'/arcade/');
    await p.waitForFunction(()=>typeof window.arcadeRecall === 'function');
    await p.evaluate(()=>{
      const host=document.body.prepend.bind(document.body), div=document.createElement('section');
      div.id='testReview'; host(div);
      window.arcadeRecall(div,['eins','zwei','drei'].map((de,i)=>({de,en:String(i+1)})));
    });
    const review=p.locator('#testReview'), prompt=review.locator('[role=status]');
    await review.locator('summary').click();
    const first=await prompt.textContent();
    for(let i=0;i<4;i++){
      const word=await prompt.textContent();
      if(i===3)assert.equal(word,first);
      const value={eins:1,zwei:2,drei:3}[word];
      await review.getByRole('button',{name:String(i ? value : value%3+1),exact:true}).click();
      await review.locator('button').click();
    }
    assert.match(await prompt.textContent(),/^2\/3/);
    console.log('PASS incorrect word repeats and first-try score is preserved');
    await p.evaluate(()=>localStorage.setItem('dd_kurier_v1',JSON.stringify({repair:{'der Tisch':2}})));
    await p.goto(base+'/arcade/kurier/');
    await p.click('#repair');
    for(const a of ['der','die','der','der']){
      await p.click('[data-article="'+a+'"]');
      await p.click('#repairNext');
    }
    const save=await p.evaluate(()=>JSON.parse(localStorage.dd_kurier_v1));
    assert.deepEqual(save.repair,{});
    assert.deepEqual(save.stars,{});
    console.log('PASS two consecutive answers repair a word without unlocking districts');
    assert.deepEqual(errors,[]);
  } finally { await b.close(); }
})().catch(e=>{ console.error(e); process.exitCode=1; });
