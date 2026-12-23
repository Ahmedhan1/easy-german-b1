import {atlas} from "./letters.js";
const $ = s=>document.querySelector(s), game=$("#game"), sound=$("#sound");
let lang=new URLSearchParams(location.search).get("lang");
try {lang ||= localStorage.dd_lang;}catch{}
const ar=lang==="ar", de=lang==="de", t=(a,e,d)=>ar?a:de?d:e;
document.documentElement.lang=t("ar","en","de");
document.documentElement.dir=ar?"rtl":"ltr";
const title=t("بريد النجوم","Star Mail","Sternpost"), home=t("الخريطة","Map","Karte");
const button=(action,text,cls="")=>`<button class="${cls}" data-act="${action}">${text}</button>`;
const deck=atlas.flatMap(([level,name,arabic,english,rule,rows],port)=>rows.map(([gap,answer,b,c,a,e],i)=>({
 id:port*6+i,port,rule,gap,answer,choices:[answer,b,c],meaning:t(a,e,""),
 line:gap.replace("…",answer).replace(" .",".")
})));
const day=()=>new Date().toISOString().slice(0,10);
const key="dd.sternpost.1";
let save={paint:0,medals:{},best:{},errors:[],mute:false},volatile=false;
try {
 const v=JSON.parse(localStorage.getItem(key));
 if(v && Array.isArray(v.errors)&&v.best && typeof v.best==="object"){
   save.errors=[...new Set(v.errors.filter(id=>Number.isInteger(id)&&deck[id]))];
   save.medals=v.medals && typeof v.medals==="object"?v.medals:{};save.paint=Number.isInteger(v.paint)?v.paint:0;save.best=v.best;save.mute=!!v.mute;
 }
}catch{volatile=true;}
function persist(){
 try{localStorage.setItem(key,JSON.stringify(save));}catch{volatile=true;}
}
let ctx;
function tone(n){
 if(save.mute||!window.AudioContext)return;
 try{
 ctx ||= new AudioContext();
 const o=ctx.createOscillator(),g=ctx.createGain();
 o.frequency.value=n;g.gain.setValueAtTime(.06,ctx.currentTime);
 g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.26);
 o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.27);
 }catch{}
}
function soundLabel(){
 sound.textContent=t("صوت","Sound","Ton")+(save.mute?" −":" +");
 sound.setAttribute("aria-pressed",String(!save.mute));
}
sound.onclick=()=>{save.mute=!save.mute;soundLabel();persist();tone(600);if(save.mute)window.speechSynthesis?.cancel();};
const ship=`<img class="ship" src="ship.svg" alt="">`;
const routeName=i=>atlas[i][ar?2:de?1:3];
const daily=t("رحلة اليوم","Daily flight","Tagesflug");
const review=t("راجع أخطاءك","Retry mistakes","Fehlertraining");
const guide=t("غيّر ارتفاعك لجمع النجوم وتفادي البرق. عند التوقف، اختر ما يكمل الجملة. لا يوجد وقت محدد للإجابة.","Switch lanes to collect stars and dodge lightning. At each stop, complete the message. Take your time.","Wechsle die Spur, sammle Sterne und weiche Blitzen aus. Ergänze an jedem Halt den Satz. Kein Zeitdruck.");
const best=k=>Number(save.best[k])||0;
function stamps(i){
 const n=Number(save.medals[i])||0;
 return [1,2,4].map(bit=>n&bit?"★":"☆").join("");
}
let run,phase="menu",frame,lane,elapsed,last,paused,targets,current,choices,helped;
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
function render(html){
 game.innerHTML=html;
 game.focus({preventScroll:true});
 window.scrollTo(0,0);
}
const paint=[
 [0,0,t("شروق","Sunrise","Morgenrot")],
 [1,180,t("بحيرة","Lagoon","Lagune")],
 [5,260,t("بنفسج","Violet","Veilchen")],
 [10,90,t("زمرد","Emerald","Smaragd")],
 [18,325,t("شفق","Aurora","Polarlicht")]
];
function paintShop(){
 const count=atlas.map((_,i)=>stamps(i)).join("").split("★").length-1;
 if(!paint[save.paint]||paint[save.paint][0]>count)save.paint=0;
 document.body.style.setProperty("--paint",paint[save.paint][1]+"deg");
 $("#paint").innerHTML=`<b>${t("ألوان المنطاد","Airship colours","Luftschiff-Farben")} · ★ ${count}/18</b>
 ${paint.map(([cost,hue,name],i)=>`<button style="--hue:${hue}deg" data-act="paint${i}" aria-pressed="${i===save.paint}" ${count<cost?"disabled":""}>${name} ${count<cost?"★ "+cost:""}</button>`).join("")}`;
}
function menu(){
 cancelAnimationFrame(frame);phase="menu";run=null;
 document.body.dataset.zone=0;
 render(`<section class="poster"><div><b dir="ltr">DABEI ARCADE　/　A1 – B2</b><h1>${title}</h1>
 <p>${guide}</p>${button("daily","✦ "+daily+" · "+best(day()),"gold")} ${save.errors.length?button("review",review+" · "+save.errors.length):""}</div>${ship}</section>
 <div class="ports">${atlas.map(([level,name],i)=>button("port"+i,`<small>${level}　 /　0${i+1}</small><strong>${routeName(i)}</strong><span dir="ltr">${atlas[i][4].split(" · ")[0]}<br>${stamps(i)} · ${best(i)}</span>`,"port")).join("")}</div>
 <section id="paint"></section>
 <p>${volatile?t("الحفظ غير متاح","Saving unavailable","Speichern nicht möglich"):t("أفضل نتيجة لكل رحلة على هذا الجهاز · يتغير التحدّي يوميًا بتوقيت UTC","Personal records on this device · Daily route resets at midnight UTC","Bestwerte auf diesem Gerät · Neue Route um 00:00 UTC")}</p>`);
 paintShop();
}
function shuffle(arr,rng){
 const a=arr.slice();
 for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
 return a;
}
function start(mode){
 const date=day();
 let seed=Number(date.replaceAll("-",""));
 const rng=mode==="daily"?()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296):Math.random;
 const port=Number(mode.slice(4));
 const ids=mode==="daily"?atlas.map((_,i)=>i*6+Math.floor(rng()*6)):
 mode==="review"?shuffle(save.errors,rng).slice(0,6):shuffle(deck.filter(x=>x.port===port).map(x=>x.id),rng);
 run={mode,ids,rng,record:mode==="daily"?date:port,i:0,points:0,combo:0,hits:0,stars:0};
 launch();
}
const hud=()=>`<div class="hud">${button("home","‹ "+home)}<b>${routeName(current.port)} · ${run.i+1}/${run.ids.length}</b><strong id="score" dir="ltr">★ ${run.points}　✓${run.combo}</strong></div>`;
const sentence=()=>`<h1 lang="de" dir="ltr">${current.gap.replace("…","<mark>…</mark>").replace(" .",".")}</h1><p>${current.meaning}</p>`;
const labels=[t("فوق","High","Oben"),t("وسط","Middle","Mitte"),t("تحت","Low","Unten")];
const track=()=>`<div class="sky" dir="ltr">
 ${labels.map((label,i)=>`<button data-act="lane${i}" aria-label="${label}" class="lane"></button>`).join("")}
 <div id="pilot">${ship}</div></div>`;
function launch(){
 phase="fly";lane=1;elapsed=0;paused=false;last=0;helped=false;
 current=deck[run.ids[run.i]];choices=shuffle(current.choices,run.rng);
 document.body.dataset.zone=current.port;
 targets=[];
 for(let i=0;i<3;i++){
 const [star,bolt]=shuffle([0,1,2],run.rng);
 targets.push({row:star,at:i+1,star:true},{row:bolt,at:i+1,star:false});
 }
 if(calm||run.mode==="review")return ask();
 render(`${hud()}${track()}<section class="panel">${sentence()}
 <div class="controls" dir="ltr">${button("up","↑ "+labels[0])}${button("down","↓ "+labels[2])}
 ${button("pause","Ⅱ","pause")}${button("skip",t("للسؤال","Skip flight","Zum Satz"))}</div>
 <small>${t("المس مسارًا أو استخدم ↑ ↓ · النجمة +٢ والبرق −٢","Tap a lane or use ↑ ↓ · Star +2 / Lightning −2","Spur antippen oder ↑ ↓ · Stern +2 / Blitz −2")}</small></section>`);
 $(".pause").ariaLabel=t("إيقاف","Pause","Pause");
 targets.forEach(o=>{
   const node=document.createElement("i");node.className=o.star?"star":"bolt";
   node.textContent=o.star?"★":"ϟ";node.style.top=(o.row*100/3+100/6)+"%";
   $(".sky").append(node);o.el=node;
 });
 move(1);frame=requestAnimationFrame(fly);
}
function move(to){
 if(paused||phase!=="fly")return;
 lane=Math.max(0,Math.min(2,to));
 $("#pilot").style.top=(lane*100/3+100/6)+"%";
 document.querySelectorAll(".lane").forEach((el,i)=>el.setAttribute("aria-pressed",String(i===lane)));
}
function fly(now){
 if(phase!=="fly"||paused)return;
 if(last)elapsed+=Math.min(now-last,80);
 last=now;
 const time=elapsed/(1850-current.port*110);
 for(const o of targets){
   if(o.done)continue;
   o.el.style.left=18+(o.at-time)*76+"%";
   if(time>=o.at){
     o.done=true;o.el.remove();
     if(o.row===lane){
       run.points=Math.max(0,run.points+(o.star?2:-2));
       if(o.star)run.stars++;
       tone(o.star?820:135);
       $("#score").textContent="★ "+run.points+"　✓"+run.combo;
       $("#pilot").animate?.([{filter:o.star?"brightness(2)":"sepia(1) saturate(6)"},{filter:"none"}],400);
     }
   }
 }
 if(time>3.12)return ask();
 frame=requestAnimationFrame(fly);
}
function pause(){
 if(phase!=="fly")return;
 paused=!paused;cancelAnimationFrame(frame);
 $(".pause").textContent=paused?"▶":"Ⅱ";
 $(".pause").ariaLabel=paused?t("تابع","Resume","Weiter"):t("إيقاف","Pause","Pause");
 $(".sky").classList.toggle("paused",paused);
 if(!paused){last=0;frame=requestAnimationFrame(fly);}
}
function ask(){
 phase="ask";cancelAnimationFrame(frame);
 render(`${hud()}<section class="gate" dir="ltr"><div class="cloud">${ship}</div>
 <div class="answers" dir="ltr">${choices.map((word,i)=>button("pick"+i,`<small>${i+1}</small> <b lang="de">${word}</b>`)).join("")}</div></section>
 <section class="panel">${sentence()}${button("hint",t("تلميح · نصف النقاط","Hint · half points","Tipp · halbe Punkte"))}<p id="rule" lang="de" dir="ltr"></p></section>`);
}
function answer(i){
 const yes=choices[i]===current.answer;
 run.combo=yes?run.combo+1:0;
 const points=yes?Math.round((10+Math.min(5,run.combo-1))/(helped?2:1)):0;
 run.points+=points;if(yes)run.hits++;
 save.errors=save.errors.filter(id=>id!==current.id);
 if(!yes||helped)save.errors.push(current.id);
 persist();tone(yes?680:165);phase="feedback";
 render(`${hud()}<section class="gate dock">${ship}<b>${yes?"✓ +"+points:"↻ "+t("للمراجعة","Saved for review","Zum Üben gespeichert")}</b></section>
 <section class="panel"><h1 dir="ltr" lang="de">${current.gap.replace("…","<mark>"+current.answer+"</mark>").replace(" .",".")}</h1>
 <p>${current.meaning}</p><p dir="ltr" lang="de">${current.rule}</p>
 ${window.speechSynthesis?button("hear","▷ "+t("اسمع","Listen","Anhören")):""}
 ${button("next",t("التالي","Next","Weiter")+" ›","gold")}<small id="audio"></small></section>`);
}
// Last delivery: reproduce the specific telegram heard on this flight.
// Keep punctuation out of the tiles and compare words, not their indices.
function decode(){
 if(run.mode==="review")return finish();
 phase="decode";
 const letter=deck[run.ids[Math.floor(run.rng()*run.ids.length)]];
 const words=letter.line.replace(/[.,?]/g,"").split(" ");
 const order=shuffle(words.map((_,i)=>i),run.rng);
 if(order.every((n,i)=>n===i))order.push(order.shift());
 run.puzzle={letter,words,order,chosen:[],assist:false,message:""};
 drawPuzzle();
}
function drawPuzzle(){
 const {letter,words,chosen,order,assist,message}=run.puzzle;
 const tiles=order.filter(i=>!chosen.includes(i));
 render(`<div class="hud">${button("home","‹ "+home)}<b>✦ ${t("فك الشفرة","Decode","Entschlüsseln")}</b><strong>+${assist?0:20}</strong></div>
 <section class="panel decoder"><h1>${t("رتّب كلمات الرسالة بنفس ترتيب الرحلة","Rebuild the exact message from your flight","Setze die Nachricht wie im Flug zusammen")}</h1>
 <p>${letter.meaning}</p>
 <div class="slots" dir="ltr" lang="de">${words.map((_,i)=>`<span>${words[chosen[i]]||"…"}</span>`).join("")}</div>
 <div class="tiles" dir="ltr" lang="de">${tiles.map(i=>button("word"+i,words[i],"gold")).join("")}</div>
 <p>${message}</p>
 ${assist?`<p lang="de" dir="ltr">${letter.line}</p>`:button("show",t("اعرض النص · بدون مكافأة","Reveal · no bonus","Lösung · ohne Bonus"))}
 ${chosen.length?button("undo",t("تراجع","Undo","Zurück")):""}
 ${tiles.length?"":button("check",t("أرسل","Send","Senden"),"gold")}
 ${button("finish",t("تخطي","Skip","Überspringen"))}</section>`);
}
function puzzleAction(a){
 const q=run.puzzle;
 q.message="";
 if(a==="finish")return finish();
 if(a==="check"){
   if(q.chosen.length===q.words.length && q.chosen.every((n,i)=>q.words[n]===q.words[i])){
     if(!q.assist){run.points+=20;run.decoded=true;}
     tone(920);return finish();
   }
   q.chosen=[];q.assist=true;tone(180);
   q.message=t("الترتيب مختلف. حاول مرة أخرى.","Different order. Try again.","Andere Reihenfolge. Versuch es noch einmal.");
 }
 if(a==="undo")q.chosen.pop();
 if(a==="show")q.assist=true;
 if(a.startsWith("word"))q.chosen.push(Number(a.slice(4)));
 drawPuzzle();
}

function finish(){
 phase="end";
 const {mode,record,points,hits,stars,ids}=run;
 if(mode!=="review"){
 for(const k of Object.keys(save.best))if(k.includes("-")&&k!==day())delete save.best[k];
 if(Number.isInteger(record)){
   const earned=1|(hits===ids.length?2:0)|(run.decoded?4:0);
   save.medals[record]=(Number(save.medals[record])||0)|earned;
 }
 save.best[record]=Math.max(best(record),points);persist();
 }
 render(`<section class="poster"><div><b>${t("وصل البريد","Mail delivered","Post zugestellt")}</b><h1>★ ${points}</h1>
 ${Number.isInteger(record)?`<strong dir="ltr">${stamps(record)}</strong><p>${t("أختام الوجهة · إكمال الرحلة، كل الإجابات صحيحة، فك الشفرة بدون مساعدة","Port stamps · finish, all answers correct, decode unaided","Stempel · Ziel erreicht, alle Antworten richtig, ohne Hilfe entschlüsselt")}</p>`:""}
 <p>✓ ${hits}/${ids.length}　✦ ${stars}</p>
 ${save.errors.length?button("review",review+" · "+save.errors.length,"gold"):""}
 ${button("again",t("رحلة أخرى","Fly again","Nochmal"))} ${button("home",home)}</div>${ship}</section>
 <section class="panel">${ids.map(id=>`<p><b lang="de" dir="ltr">${deck[id].line}</b><br>${deck[id].meaning}</p>`).join("")}</section>`);
}
function act(a){
 if(!a)return;
 if(a==="home"){window.speechSynthesis?.cancel();return menu();}
 if(phase==="menu"||phase==="end"){
   if(a.startsWith("paint")){
     save.paint=Number(a.slice(5));paintShop();persist();tone(520);
     document.querySelector('[data-act="'+a+'"]').focus({preventScroll:true});
     return;
   }
   if(a==="again")return start(run.mode==="review"?"port"+current.port:run.mode);
   return start(a);
 }
 if(phase==="fly"){
   if(a==="pause")return pause();
   if(a==="skip")return ask();
   if(a.startsWith("lane"))return move(+a.slice(-1));
   if(a==="up"||a==="down")move(lane+(a==="up"?-1:1));
 }else if(phase==="ask"){
   if(a==="hint"){helped=true;$("#rule").textContent=current.rule+" · "+current.answer[0]+"…";}
   if(a.startsWith("pick"))answer(+a.slice(-1));
 }else if(phase==="decode"){
   puzzleAction(a);
 }else if(phase==="feedback"){
   if(a==="hear"){
     speechSynthesis.cancel();
     const voice=new SpeechSynthesisUtterance(current.line),label=$("#audio");
     voice.lang="de-DE";voice.rate=.87;
     voice.onerror=()=>label.textContent=t("الصوت غير متاح","Voice unavailable","Stimme nicht verfügbar");
     speechSynthesis.speak(voice);
   }
   if(a==="next"){window.speechSynthesis?.cancel();run.i++;run.i===run.ids.length?decode():launch();}
 }
}
game.onclick=e=>act(e.target.closest("button")?.dataset.act);
document.onkeydown=e=>{
 if(e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;
 const a=phase==="fly"?{ArrowUp:"up",ArrowDown:"down",Escape:"pause"}[e.key]:
 phase==="ask"&&/^[123]$/.test(e.key)?"pick"+(Number(e.key)-1):null;
 if(a){e.preventDefault();act(a);}
};
document.addEventListener("visibilitychange",()=>{if(document.hidden&&!paused)pause();});
async function boot(){
 try{
   const res=await fetch("/api/me/arcade",{cache:"no-store"});
   if(res.status===401)return location.replace("/account/?next=/arcade/sternpost/");
   const data=await res.json();
   if(!res.ok||!data.ok)throw Error();
   if(!data.arcade?.open){
     game.textContent=t("اللعبة متاحة للمشتركين في الألعاب","Available with Arcade access","Mit Arcade-Zugang verfügbar");return;
   }
   sound.hidden=false;soundLabel();menu();
 }catch{
   game.innerHTML=button("",t("إعادة المحاولة","Retry","Erneut versuchen"));
   game.querySelector("button").onclick=boot;
 }
}
boot();
