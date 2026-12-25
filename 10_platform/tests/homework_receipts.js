// Run from 10_platform: node tests/homework_receipts.js  (site on :8788). A hand-in sent twice (lost answer, double tap) is stored once.
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const {enrolEmail,sql} = require('./fixture');
const {openTab} = require('./_nav');
const url = process.env.BASE || 'http://127.0.0.1:8788';
assert(['localhost','127.0.0.1'].includes(new URL(url).hostname));
(async()=>{
  const b = await chromium.launch();
  try {
    const p = await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    await p.addInitScript(()=>localStorage.setItem('dd_lang','en'));
    await p.goto(url+'/account/');
    const tag = String(Date.now()).slice(-8), email = 'receipt'+tag+'@example.com';
    const post = (path,body) => p.evaluate(async ([path,body])=>{
      const response=await fetch(path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
      return [response.status,await response.json()];
    },[path,body]);
    assert.equal((await post('/api/auth/register',{first_name:'Draft',last_name:'Fixture',phone:'012'+tag,email,password:'fixture-password'}))[0],200);
    await enrolEmail(url,email,['A1']);
    await p.goto(url+'/app/');
    await openTab(p,'hw');
    const a = await p.evaluate(()=>fetch('/api/me/assignments').then(r=>r.json()).then(j=>j.receipts && j.items.find(x=>x.kind==='text'&&x.required&&!x.lock)));
    assert(a?.id,'receipt-enabled assignment is required');
    const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id;
    const getRows = () => sql(`SELECT id, award FROM submissions WHERE user_id = ${uid} AND assignment_id = ${a.id}`);
    const draft = p.locator('[data-t="'+a.id+'"]'), send=p.locator('[data-send="'+a.id+'"]');
    const openDraft=async()=>{
      await draft.evaluate(el=>{ for (let node=el;node;node=node.parentElement) if(node.tagName==='DETAILS') node.open=true; });
      await draft.waitFor();
    };
    const text='Ich würde gern morgen kommen. Welche Uhrzeit passt Ihnen?';
    await openDraft();
    await draft.fill(text);
    await p.reload();
    await openDraft();
    assert.equal(await draft.inputValue(),text);
    let first, requestBody;
    await p.route('**/api/me/submit*',async route=>{
      requestBody=route.request().postDataJSON();
      const saved=await route.fetch();
      first=await saved.json();
      await route.abort();
    },{times:1});
    await send.click();
    await p.waitForFunction(()=>document.querySelector('.hw .msg.err')?.textContent.includes('draft'));
    assert(first.ok && first.id);
    if(process.env.SHOTS) await p.screenshot({path:process.env.SHOTS+'/homework-offline-mobile.png'});
    await p.reload();
    await openDraft();
    const seen=p.waitForResponse(r=>new URL(r.url()).pathname === '/api/me/submit');
    await send.click();
    const retry=await seen;
    assert.equal(retry.request().postDataJSON().request_id,requestBody.request_id);
    assert.deepEqual(await retry.json(),first);
    assert.equal(getRows().length,1);
    assert.equal((await post('/api/me/submit',{...requestBody,text:text+' Geändert.'}))[0],409);
    assert.equal((await post('/api/me/submit',{...requestBody,request_id:crypto.randomUUID(),audio_key:'hw/another-account.webm'}))[0],403);
    const parallel={...requestBody,request_id:crypto.randomUUID(),text:text+' Vielen Dank.'};
    const [left,right]=await Promise.all([post('/api/me/submit',parallel),post('/api/me/submit',parallel)]);
    assert.equal(left[0],200);
    assert.deepEqual(left,right);
    assert.equal(getRows().length,2);
    assert.equal(getRows().filter(r=>r.award>0).length,1);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth));
    console.log('PASS draft survives reload and lost response, safe retry, changed body conflict, unauthorized audio denied and concurrent replay stored once');
  }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
