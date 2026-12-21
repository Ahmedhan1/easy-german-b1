const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const baseURL=process.env.BASE || 'http://127.0.0.1:8824';
if (!['localhost','127.0.0.1'].includes(new URL(baseURL).hostname)) throw Error('Local mock only');
(async()=>{
  const browser=await chromium.launch(),errors=[];
  const make=async(country,width=390)=>{
    const p=await browser.newPage({baseURL,viewport:{width,height:844},locale:'en-US',extraHTTPHeaders:{'X-Test-Market':country}});
    p.setDefaultTimeout(12000);
    p.on('pageerror',e=>errors.push(e.message));
    await p.route('**/*',r=>new URL(r.request().url()).origin===baseURL?r.continue():r.abort());
    await p.addInitScript(()=>{sessionStorage.setItem('dd_wl','1');localStorage.setItem('dd_test_skip','1');});
    await p.goto('/');await p.waitForSelector('#pkGrid .pk');return p;
  };
  const api=(p,url,d)=>p.evaluate(([url,d])=>fetch('/api/'+url,d?{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(d)}:{}).then(async r=>({status:r.status,...await r.json()})),[url,d]);
  const fit=async p=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow on '+p.url());
  const shot=async(p,key)=>{if(process.env.OUT)await p.screenshot({path:process.env.OUT+'/'+key+'.png',mask:[p.locator('#bankTransfer bdi:not(:first-child),#bankTransfer [data-copy],#bankTransfer div div bdi')],maskColor:'#718597'});};
  try {
    const e=await make('EG'),g=await make('DE'),p=await make('CA',1280);
    const readLang=x=>x.locator('html').getAttribute('lang');
    assert.deepEqual(await Promise.all([e,g,p].map(readLang)),['ar','de','en']);
    const local=await api(e,'config'),foreign=await api(p,'config');
    assert.equal(local.currency.en,'EGP');assert.equal(foreign.currency.en,'USD');
    // the owner's ratio (2026-12): 1 USD per 40 EGP, rounded up; plans up to the next 5 USD (Pro 2999 EGP → 75 USD)
    const price=n=>n>0?Math.max(1,Math.ceil(n/40-1e-9)):0;
    const PLAN_USD={a1:25,a2:30,b1:40,b2:45,pro:75,ziel:200,komplett:250,exam:45,club:15,private:90};
    const EGP={a1:999,a2:1199,b1:1599,b2:1799,pro:2999,ziel:7999,komplett:9999,exam:1699,club:599,private:3500};
    for(const product of foreign.packages){
      const eg=local.packages.find(x=>x.id===product.id);
      if(product.id in EGP)assert.equal(eg.price_new,EGP[product.id],'EGP price unchanged for '+product.id);
      assert.equal(product.price_new,eg.price_new>0?PLAN_USD[product.id]??Math.ceil(price(eg.price_new)/5)*5:0,'USD plan price '+product.id);
      assert.equal(product.price_old,price(eg.price_old));
      if(!product.coming_soon)for(const l of ['ar','en','de'])assert(product.features[l].length && product.tagline[l]);
    }
    const books=await api(p,'shop/catalog'),home=await api(e,'shop/catalog');
    for(const key of ['books','bundles'])books[key].forEach((item,i)=>assert.equal(item.price,price(home[key][i].price)));
    assert(books.books.length>0 && books.bundles.length>0);
    assert(!JSON.stringify([foreign,books]).includes('"iban"'));
    for(const a of foreign.builder.addons)assert.equal(a.price,price(local.builder.addons.find(x=>x.id===a.id).price));
    console.log('PASS all products, builder, bundles and books use whole USD, public catalogue excludes bank fields');
    await g.click('#langsw > button');await g.click('#langsw a[data-l=ar]');await g.waitForSelector('html[lang=ar]');await g.goto('/shop/');await g.waitForSelector('#hPr:has-text("USD")');assert.equal(await readLang(g),'ar');
    console.log('PASS Egypt Arabic, Germany German, Canada English, Arabic choice persists with USD');
    const register=async x=>{
      const ts=String(Date.now()).slice(-7);
      assert((await api(x,'auth/register',{first_name:'Demo',last_name:'Learner',email:'world'+ts+'@example.com',phone:'0109'+ts,password:'local-test-5678',country:'Canada',city:'Toronto',birth_date:'1995-01-01',birth_place:'Toronto',lang:'en'})).ok);
    };
    await register(p);
    await p.click('[data-c=bundle]');await p.waitForSelector('a[href*="plan=pro"]');await shot(p,'packages');
    await p.click('a[href*="plan=pro"]');await p.waitForSelector('[data-pk=pro] [data-pklv]');
    await p.selectOption('[data-pk=pro] [data-pklv]','A2');
    await p.click('[data-pk=pro] [data-pkgo]');await p.waitForSelector('#bankTransfer');
    const id=new URL(p.url()).searchParams.get('id');assert(id);
    const order=(await api(p,'shop/orders')).orders.find(x=>x.id===id);
    assert.equal(order.total,75);assert.equal(order.method,'whatsapp');assert.deepEqual(order.items[0].levels,['A2']);
    assert(order.bank && order.bank.iban.length===29 && order.bank.iban.endsWith(order.bank.account));
    assert.equal((await api(p,'shop/package',{id:'pro',level:'A2',quote:{currency:'EGP',total:75}})).status,409);
    for(const [l,word,w] of [['en','Beneficiary',1280],['de','Kontoinhaber',360],['ar','اسم المستفيد',390]]) {
      await p.setViewportSize({width:w,height:844});
      await p.goto('/shop/orders/?id='+id+'&lang='+l);await p.waitForSelector('#bankTransfer');
      const body=await p.innerText('body');
      assert(body.includes(word)&&body.includes('75 USD')&&!/InstaPay/i.test(body));
      const link=new URL(await p.getAttribute('#usdReceipt','href')), text=link.searchParams.get('text');
      assert(link.hostname==='wa.me' && /^\/\d{8,15}$/.test(link.pathname) && text.includes(id) && text.includes('A2') && text.includes('75 USD') && !text.includes(order.bank.account));
      await fit(p);await p.locator('#bankTransfer').evaluate(el=>el.scrollIntoView({behavior:'instant',block:'start'}));await shot(p,'transfer-'+l);
    }
    assert.equal((await api(p,'shop/package',{id:'pro',level:'A2',quote:{currency:'USD',total:80}})).status,409,'the old 80 USD quote is refused');
    console.log('PASS signed-in home to Pro A2 order, 75 USD, language, masked bank screenshots, receipt links, stale quote blocked');
    await register(g);
    assert(!(await api(g,'shop/orders')).orders.length);
    const report=x=>api(x,'shop/transfer',{id,confirm:true});
    assert.equal((await report(g)).status,409);
    await g.goto('/shop/orders/?id='+id+'&lang=en');await g.waitForLoadState('networkidle');
    {const other=await g.innerText('body');assert(!other.includes('75 USD')&&!other.includes('Beneficiary')&&!(await g.$('#bankTransfer')),'another student must not see this order');}
    p.once('dialog',d=>d.accept());
    await Promise.all([p.waitForRequest(r=>r.url().startsWith('https://wa.me/')),p.click('#usdReceipt',{noWaitAfter:true})]);
    await p.goto('/shop/orders/?id='+id);await p.waitForSelector('#usdReceipt');
    const tracked=(await api(p,'shop/orders')).orders.find(x=>x.id===id);
    assert.equal(tracked.status,'review');assert.equal(tracked.bank,null);
    assert.equal((await report(p)).status,409);assert(!(await api(p,'me')).ent.paid);
    console.log('PASS WhatsApp handoff intercepted locally, review only, wrong owner and duplicate denied, no entitlement');
    if (books.books.some(x=>x.available)) {
      const book=books.books.find(x=>x.available);
      await g.evaluate(id=>localStorage.setItem('dd_cart',JSON.stringify([{t:'b',id}])),book.band);
      await g.goto('/shop/checkout/');await g.waitForSelector('#place');
      assert(!(await g.innerText('body')).includes('InstaPay'));
      await g.click('#place');await g.waitForSelector('#bankTransfer');
      const invoice=(await api(g,'shop/orders')).orders[0];
      assert.equal(invoice.total,book.price);assert.equal(invoice.currency,'USD');assert.equal(invoice.method,'whatsapp');
      assert(invoice.bank);await fit(g);
      console.log('PASS book checkout in whole USD with bank transfer, WhatsApp and no local payment instructions');
    }
    assert.deepEqual(errors,[]);console.log('PASS no browser exceptions');
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
