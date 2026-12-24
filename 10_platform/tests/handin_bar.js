// a student hands in speaking on the homework page, then opens the lesson: the lesson, its step bar and the day page all know it
const P = require('path').join(__dirname, '../'), { chromium } = require('playwright'), fs = require('fs'), F = require('./fixture'), L = process.env.BASE || 'http://127.0.0.1:8788', S = process.env.SHOTS || '';
const q0=F.sql; const sql=(x)=>{for(let i=0;;i++)try{return q0(x)}catch(e){if(i>5)throw e}};
let ok=0,bad=0; const t=(n,c,x='')=>{c?ok++:bad++;console.log((c?'ok   ':'FAIL ')+n+(c&&!x?'':' — '+(typeof x==='string'?x:JSON.stringify(x)).slice(0,300)))};
const ip='192.0.2.'+(1+Date.now()%250);
const call=async(u,b,ck='')=>{for(let i=0;;i++)try{const r=await fetch(L+u,{method:b?'POST':'GET',headers:{'content-type':'application/json','CF-Connecting-IP':ip,cookie:ck},body:b?JSON.stringify(b):undefined});return{s:r.status,j:await r.clone().json().catch(()=>({})),ck:(r.headers.getSetCookie()||[]).map(x=>x.split(';')[0]).join('; ')}}catch(e){if(i>3)throw e}};
const setup=async(o={})=>{const ts=String(Date.now()).slice(-8);const A=(await call('/api/admin/login',{password:process.env.ADMIN||'local-test-pass-123'})).ck;
 let T=null; if(o.trainer!==false){const e=`dtr${ts}@example.com`;await call('/api/admin/trainers',{name:'Trainer D',email:e,password:'trainer-pass-1',phone:'012'+ts},A);T={id:sql(`SELECT id FROM users WHERE email='${e}'`)[0].id,ck:(await call('/api/admin/login',{email:e,password:'trainer-pass-1'})).ck,email:e};}
 const email=`dst${ts}@example.com`;const ck=(await call('/api/auth/register',{first_name:'Dana',last_name:'Test'+ts.slice(-3),phone:'010'+ts,email,password:'secret123',country:'Egypt',city:'Cairo',birth_date:'1997-01-01',birth_place:'Cairo',lang:o.lang||'ar'})).ck;const id=sql(`SELECT id FROM users WHERE email='${email}'`)[0].id;
 const en=await call('/api/admin/students',{id,action:'enroll',levels:o.levels||['A1'],package:o.pkg||'ziel',months:6,sessions:o.sessions??8,trainer_id:T?T.id:'',course_gate:true},A); if(!en.j.ok)throw Error('enrol '+JSON.stringify(en.j));
 return{A,T,ck,id,email}};
const at=async(U,n)=>{const d=(await call('/api/me/day?l=ar',null,U.ck)).j,D=JSON.parse(fs.readFileSync(P+`public/learn/daily/${d.v}.ar.json`)),pl={},rows=[];for(const x of D.d){if(x.n>=n)break;pl[d.v+'/'+x.n]=1;for(const k of x.tasks)if(k.p&&['gram','read','hear','voc','test','fun','dict'].includes(k.p[1]))rows.push(`(${U.id},'${k.p[0]}','${k.p[1]}','${k.p[2]}',90,1,'2026-12-01','2026-12-01')`)}
 if(rows.length)sql(`INSERT OR IGNORE INTO course_progress (user_id,level,k,item,best,tries,passed,last) VALUES ${rows.join(',')}`);await call('/api/me/learn',{data:{plan:pl}},U.ck);return D};
const errs=[];const page=async(b,ck,vp={width:390,height:844},lang='ar')=>{const c=await b.newContext({viewport:vp,locale:'ar',timezoneId:'Africa/Cairo',permissions:['microphone'],serviceWorkers:'block',...(vp.width<500?{isMobile:true,hasTouch:true}:{})});await c.addCookies(ck.split('; ').map(x=>{const i=x.indexOf('=');return{name:x.slice(0,i),value:x.slice(i+1),url:L}}));await c.addInitScript((l)=>{try{localStorage.setItem('dd_lang',l)}catch{}},lang);const p=await c.newPage();p.setDefaultTimeout(15000);p.on('pageerror',e=>/gis is not|solveSimple/.test(e.message)||errs.push(e.message));return p};
const launch=()=>chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
const X={fs,sql,t,call,setup,at,page,launch,L,S,P,errs,end:(b)=>b.close().then(()=>{t('no page errors',!errs.length,errs.join('|'));console.log(`${ok} ok, ${bad} failed`);process.exit(bad?1:0)}),die:(e)=>{console.log('CRASH',String(e.stack||e).slice(0,900));process.exit(1)}};
(async()=>{const U=await X.setup({pkg:'ziel',sessions:8});await X.at(U,4);
 const b=await X.launch(),p=await page(b,U.ck);const day=async()=>(await call('/api/me/day?l=ar',null,U.ck)).j;
 let d=await day();console.log(d.v,d.pos,d.day.tasks.map(x=>x.k+(x.ok?'✓':'')).join(' '));
 await p.goto(L+'/app/?lang=ar#home');await p.waitForSelector('#tdSteps');await p.waitForTimeout(800);
 const spA=sql("SELECT id FROM assignments WHERE level='A1' AND ref LIKE '%s-a1-vorstellen%'")[0].id, wrA=sql("SELECT id FROM assignments WHERE level='A1' AND ref LIKE '%\"a1-w1\"%'")[0].id;
 // hand in speaking in the HOMEWORK tab, from the home page, without a reload
 await p.evaluate(()=>{location.hash='#hw'});await p.waitForSelector(`#a${spA}`);await p.locator(`#a${spA} > summary`).click();await p.locator(`[data-rec="${spA}"]`).click();await p.waitForTimeout(5500);await p.locator(`[data-rec="${spA}"]`).click();
 await p.waitForFunction((i)=>/وصل لمدرّبك/.test(document.querySelector('#a'+i)?.innerText||''),spA,{timeout:20000}).then(()=>t('homework tab: speaking shows «arrived» right after recording',true),()=>t('homework tab: speaking shows «arrived»',false));
 
 d=await day();t('server day: speaking step ticked',d.day.tasks.find(x=>x.k==='speak').ok);
 // open the lesson itself from the homework tab
 await p.locator(`#a${spA}`).evaluate(e=>{e.open=true});await p.locator(`#a${spA} [data-lgo]`).first().click();await p.waitForSelector('#stepEnd');await p.waitForTimeout(1800);
 const end=await p.innerText('#stepEnd');t('the lesson page knows it too (no «still has to be handed in»)',!/بقي تسليم/.test(end),end.replace(/\n/g,' | '));console.log('BAR',(await p.innerText('#stepBar')).replace(/\n/g,' '),'| RS',(await p.innerText('#spRs')).slice(0,120));await p.locator('#stepEnd').scrollIntoViewIfNeeded();
 // go on: must reach the next step
 await p.evaluate(()=>{location.hash='#home'});await p.waitForSelector('#tdSteps,#tdEnd');await p.waitForTimeout(700);t('day page: speaking has a tick',await p.locator('#tdSteps li.ok',{hasText:'كلام'}).count()>0||/✓/.test(await p.innerText('#tdSteps')),(await p.innerText('#tdSteps')).replace(/\n/g,' ').slice(0,250));
 await X.end(b)})().catch(X.die);
