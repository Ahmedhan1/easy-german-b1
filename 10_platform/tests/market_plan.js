// Local Pages + AI_MOCK only. Disposable local D1: the published articles in it are taken back first (only the daily practice text is tested here).
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const baseURL = process.env.BASE || 'http://127.0.0.1:8788';
if(!['127.0.0.1','localhost'].includes(new URL(baseURL).hostname)) throw Error('Local fixtures only');
(async()=>{
  const browser=await chromium.launch(), errors=[];
  const page=async(width)=>{
    const p=await browser.newPage({baseURL, viewport:{width,height:865}});
    p.setDefaultTimeout(10000);p.on('pageerror',e=>errors.push(e.message));return p;
  };
  const a=await page(1280), s=await page(390), ts=String(Date.now()).slice(-7), email='region'+ts+'@example.com';
  const shot=async(p,name)=>{if(process.env.OUT)await p.screenshot({path:process.env.OUT+'/'+name+'.png'});};
  const api=(p,url,data,method)=>p.evaluate(([u,d,m])=>fetch('/api/'+u,{method:m||(d?'POST':'GET'),headers:{'Content-Type':'application/json'},body:d?JSON.stringify(d):undefined}).then(r=>r.json()),[url,data,method]);
  const set=body=>api(a,'admin/settings',body,'PUT');
  let saved, published=[];
  try {
    await a.goto('/admin/'); await a.fill('#pw',process.env.ADMIN_PW||'local-test-pass-123');await a.click('#lf button:not(#lts button)');
    await a.waitForSelector('#activityToday');saved=await api(a,'admin/settings');
    await a.click('[data-v=settings]');await a.waitForSelector('#paPlan');
    await a.selectOption('#paPlan','pro'); assert.equal(await a.isChecked('[data-sec=interview]'),true);
    await a.uncheck('[data-sec=write]');await a.selectOption('#paTier','top');await a.selectOption('#paPlan','a1');assert.equal(await a.isChecked('[data-sec=write]'),true);
    await a.selectOption('#paPlan','pro');await shot(a,'settings');await a.setViewportSize({width:375,height:820});
    assert(await a.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1));await shot(a,'settings-mobile');
    await a.click('#saveS');await a.waitForSelector('#sm:has-text("✓")');
    assert(!(await api(a,'admin/settings')).plan_access.sections.write.pkgs.includes('pro'));
    assert.equal((await api(a,'admin/settings')).arcade.plan_tier.pro,'top');
    console.log('PASS mobile settings, named plan split, persistence');
    published=(require('./fixture').sql("SELECT id FROM reading_articles WHERE status = 'published'")||[]).map(r=>r.id);
    require('./fixture').sql("UPDATE reading_articles SET status = 'archived' WHERE id > 0");
    await set({reading:{enabled:true,who:'enrolled',daily:false,practice:true,mag:false}});
    await s.goto('/test/?lang=ar');await s.click('#follow summary');await s.fill('#callback [name=name]','Demo QA');await s.fill('#callback [name=phone]','0107'+ts);
    await s.check('#callback input[type=checkbox]');await s.click('#callback button');await s.waitForSelector('#callback:has-text("وصل طلبك")');
    await s.selectOption('#goal',{index:1});await Promise.all([s.waitForResponse(r=>r.url().includes('/api/activity')&&r.request().postData().includes('start')),s.click('#go')]);
    assert((await api(a,'admin/overview')).activity.started>0);
    assert((await api(a,'admin/questions')).some(q=>q.phone==='0107'+ts && q.topic==='تحديد المستوى'));
    console.log('PASS consent callback and start counter');
    assert((await api(s,'auth/register',{first_name:'Plan',last_name:'Demo',email,phone:'0106'+ts,password:'secret123',country:'Egypt',city:'Cairo',birth_date:'1995-01-01',birth_place:'Cairo',lang:'en'})).ok);
    const student=(await api(a,'admin/students')).students.find(x=>x.email===email),id=student.id;
    const invalid={id,action:'enroll',catalog:true,package:'pro',levels:['A1','B1']};
    assert(!(await api(s,'admin/students',invalid)).ok);assert(!(await api(a,'admin/students',invalid)).ok);
    await a.click('#mMenu');await a.click('[data-v=students]');await a.fill('#flt',email);
    const row=a.locator('#stT tr').filter({has:a.locator('[data-sfile="'+id+'"]')});
    await row.locator('summary').first().click();await row.locator('[data-plan]').selectOption('pro');
    await row.locator('[data-lv][value=A2]').check();assert.equal(await row.locator('[data-se]').inputValue(),'12');
    await row.locator('[data-plan]').scrollIntoViewIfNeeded();await shot(a,'activate');
    await Promise.all([a.waitForResponse(r=>r.url().endsWith('/admin/students')&&r.request().method()==='POST'),row.locator('[data-enroll]').click()]);
    const me=await api(s,'me');assert.equal(me.ent.pkg,'pro');assert.deepEqual(me.ent.levels,['A2']);assert(!me.ent.sec.includes('write'));assert.equal(me.ent.secAt.interview,'B1');
    await s.goto('/app/?lang=en#stats');await s.reload();await s.waitForSelector('#activePlan');await shot(s,'badge');
    assert.equal(await s.locator('[data-included=write]').count(),0);await s.waitForSelector('[data-later=interview]:has-text("B1")');
    assert.equal(await s.evaluate(()=>fetch('/learn/lv/A2/writing.json').then(r=>r.status)),403);
    const result=await api(s,'placement',{goal:'Arbeit',level:'A2',scores:{label:'A2'}});
    assert(result.ok);assert((await api(a,'admin/placements')).some(r=>r.id===result.id && r.email===email));
    assert(!(await api(s,'placement',{goal:'Arbeit',level:'A2'})).ok);
    console.log('PASS submitted placement visible to admin and pending duplicate rejected');
    console.log('PASS admin activation, invalid selection and student denial, badge and permissions');
    await s.goto('/app/?lang=en#mag');await s.waitForSelector('#rdRewards');await s.waitForSelector('[data-rid]');await shot(s,'daily');
    const article=(await api(s,'me/reading')).items.find(r=>r.id<0);assert(article,'use a clean local DB');
    const q=await api(s,'me/reading/a?id='+article.id);assert(!q.a.quiz[0].a);
    const ans=q.a.quiz.map((x,i)=>x.o[(Math.abs(article.id)+i)%3]);
    const grade=()=>api(s,'me/reading/done',{id:article.id,ans});
    assert.equal((await grade()).xp,55);assert.equal((await grade()).xp,0);
    await s.reload();await s.waitForSelector('#rdRewards:has-text("55 XP")');await s.waitForSelector('[data-rid]:has-text("100%")');await shot(s,'score');
    await set({reading:{enabled:false}});assert.equal(await s.evaluate(()=>fetch('/api/me/reading').then(r=>r.status)),403);
    console.log('PASS practice, answers hidden, 55 XP, replay 0, score retained, explicit off');
    const eg=await api(s,'config');assert.equal(eg.currency.en,'EGP');
    for(const [country,code,pro] of [['SA','SAR',260],['DE','USD',75],['US','USD',75]]){
      await s.context().setExtraHTTPHeaders({'X-Test-Market':country});
      const cfg=await s.evaluate(()=>fetch('/api/config').then(r=>r.json()));assert.equal(cfg.currency.en,code);
      assert.equal(cfg.packages.find(x=>x.id==='pro').price_new,pro);
      assert(cfg.builder.levels.A1>=cfg.packages.find(x=>x.id==='a1').price_new,'a level in the builder is not cheaper than its plan: '+country);
    }
    await s.goto('/shop/?lang=en');await s.waitForSelector('#hPr:has-text("USD")');await shot(s,'shop-usd');
    const order=await s.evaluate(()=>fetch('/api/shop/package',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:'pro',level:'B1',currency:'EGP',total:1})}).then(r=>r.json()));
    assert.equal(order.order.total,75);assert.equal(order.order.currency,'USD');
    await s.context().setExtraHTTPHeaders({'X-Test-Market':'EG'});await s.goto('/shop/orders/?lang=en&id='+order.order.id);await s.waitForSelector('body:has-text("75 USD")');
    console.log('PASS regional catalogue, custom builder, USD price enforcement and order currency after travel');
    assert.deepEqual(errors,[]);console.log('PASS no JS errors');
  }finally{
    if(saved)await set({plan_access:saved.plan_access,reading:saved.reading||{enabled:true},arcade:saved.arcade});
    // the suites after this one read them
    if(published.length)require('./fixture').sql(`UPDATE reading_articles SET status = 'published' WHERE id IN (${published.join()})`);
    await browser.close();
  }
})().catch(e=>{console.error(e);process.exitCode=1;});
