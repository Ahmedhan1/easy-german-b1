import {world} from "./world.js";
const $=s=>document.querySelector(s),ui=$("#ui"),labels=$("#labels"),canvas=$("canvas");
let lang=new URLSearchParams(location.search).get("lang");
try{lang ||= localStorage.dd_lang;}catch{}
const t=(a,e,d)=>lang==="en"?e:lang==="de"?d:a;
document.documentElement.dir=t("rtl","ltr","ltr");document.documentElement.lang=t("ar","en","de");
const home=t("البداية","Home","Start"),play=t("ابدأ المغامرة","Take flight","Losfliegen"),training=t("تدريب هادي","Calm practice","Ruhig üben");
const practice=`<a href="/arcade/sternpost/?lang=${document.documentElement.lang}">${training}</a>`;
const btn=(id,text,css="")=>`<button id="${id}" class="${css}">${text}</button>`;
const zones=[t("وادي الشمس","Sun Valley","Sonnental"),t("جزر الجمر","Ember Isles","Glutinseln"),t("عرش العاصفة","Storm Throne","Sturmthron")];
const missions=[
 [
 ["Finde den Mond.","☾","القمر","moon"],["Finde die Sonne.","☀","الشمس","sun"],
 ["Finde den Stern.","★","النجمة","star"],["Finde das Herz.","♥","القلب","heart"],
 ["Finde den Blitz.","ϟ","البرق","lightning"],["Finde die Blume.","✿","الزهرة","flower"],
 ["Finde die Schneeflocke.","❄","ندفة الثلج","snowflake"],["Finde die Krone.","♛","التاج","crown"]
 ],[
 ["Ich habe Durst.","Wasser","أنا عطشان","I'm thirsty"],["Ich friere.","Jacke","أشعر بالبرد","I'm cold"],
 ["Ich will lesen.","Buch","أريد القراءة","I want to read"],["Ich will schreiben.","Stift","أريد الكتابة","I want to write"],
 ["Ich habe Hunger.","Brot","أنا جائع","I'm hungry"],["Ich möchte schlafen.","Bett","أريد النوم","I want to sleep"],
 ["Es regnet.","Schirm","تمطر","It's raining"],["Ich muss bezahlen.","Geld","عليّ الدفع","I need to pay"]
 ],[
 ["Ich sehe … Drachen.","einen","أرى تنينًا","I see a dragon",["eine","ein"]],
 ["Wir fliegen mit … Wind.","dem","نطير مع الريح","We fly with the wind",["den","der"]],
 ["Du … schneller als ich.","bist","أنت أسرع مني","You're faster than me",["bin","sind"]],
 ["Er sucht … Insel.","eine","يبحث عن جزيرة","He's looking for an island",["ein","einen"]],
 ["Ich helfe … Kind.","dem","أساعد الطفل","I help the child",["das","den"]],
 ["Wir … gewonnen.","haben","لقد فزنا","We won",["sind","hat"]],
 ["Sie … nach Hause geflogen.","ist","طارت إلى المنزل","She flew home",["hat","warst"]],
 ["Ich fliege, weil ich … .","frei bin","أطير لأنني حر","I fly because I'm free",["bin frei","frei bist"]]
 ]
];
let scene,mode="loading",last=0,clock=0,step=0,round,level,deck,hearts,energy,combo,total,marks,needed,score,perks,mistakes,slow=false,muted=false,high=0,seed=1,daily=false;
const state={menu:true,fight:false,bank:0,pitch:0,distance:0,x:0,y:3,guard:0,beam:0,objects:[]};
const held=new Set(),aim={x:0,y:3};
let timer,ctx,charge=0,attack=false,rings=0;
function notify(msg,duration=1550){
 clearTimeout(timer);$("#toast").dir="auto";$("#toast").textContent=msg;
 timer=setTimeout(()=>$("#toast").textContent="",duration);
}
function note(f){
 if(muted||!window.AudioContext)return;
 try{
 ctx ||= new AudioContext();
 const o=ctx.createOscillator(),g=ctx.createGain();o.type="triangle";
 o.frequency.setValueAtTime(f,ctx.currentTime);o.frequency.exponentialRampToValueAtTime(f*1.45,ctx.currentTime+.2);
 g.gain.setValueAtTime(.13,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.36);
 o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.37);
 }catch{}
}
function speak(line){
 if(muted||!window.speechSynthesis)return;
 speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(line);u.lang="de-DE";u.rate=.9;
 speechSynthesis.speak(u);
}
const rng=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
function mix(a){
 const list=a.slice();
 for(let i=list.length-1;i;i--){const j=Math.floor(rng()*(i+1));[list[i],list[j]]=[list[j],list[i]];}
 return list;
}
function panel(html){
 held.clear();ui.className="front";labels.hidden=true;notify("");ui.innerHTML=html;ui.scrollTop=0;
}
const help=t("اسحب للتوجيه أو استخدم الأسهم. مرّ بالحلقات الذهبية واشحن الدرع من البلورات. اختار البوابة اللي بتنقل معنى النداء الألماني.","Drag or steer with the arrows. Fly through rings and collect crystals to charge your shield. Choose the gate that matches the German call.","Ziehe oder nutze die Pfeile. Fliege durch Ringe und lade deinen Schild mit Kristallen. Wähle das passende Tor.");
function menu(){
 mode="menu";state.menu=true;state.objects=[];state.guard=state.beam=0;scene.zone(0);labels.replaceChildren();
 panel(`<section class="hero"><small>✦ DABEI ARCADE　 /　 3D</small>
 <h1 dir="ltr">Drachen<span>flug</span></h1>
 <p>${t("تلات ممالك، تنين واحد. اتبع النداءات الألمانية واكسر سيطرة تنين العاصفة.","Three realms. One dragon. Follow the German calls and break the storm dragon’s hold.","Drei Reiche. Ein Drache. Folge den Rufen und besiege den Sturmdrachen.")}</p>
 <small>★ ${high}　·　${t("أفضل رحلة","Best flight","Bester Flug")}</small>
 <div class="row">${btn("play",play,"gold")}${btn("daily",t("تحدي اليوم","Daily run","Tagesflug"))}</div>
 <div class="row">${practice}<a href="/arcade/">‹ Arcade</a></div></section>`);
}
function briefing(isDaily){
 daily=isDaily;mode="brief";
 panel(`<section class="card"><small>01　/　03</small><h1>${zones[0]}</h1><p>${help}</p>
 <p>${t("اختار المسار باللمس أو 1، 2، 3. اختراق ٣ بوابات صح يفتح المنطقة التالية. احمِ نفسك بالدرع أو فجّر الألغام بالنار F.","Tap a gate or press 1, 2, 3. Clear three calls per realm. Shield with Space or destroy mines with F.","Tippe auf ein Tor oder drücke 1, 2, 3. Löse drei Aufgaben pro Reich. Schild: Leertaste. Feuer: F.")}</p>
 ${btn("go",play,"gold")}${isDaily?"":btn("easy",t("سرعة هادئة","Easy pace","Langsam"))}
 ${btn("home",home)}</section>`);
}
function start(easy){
 slow=easy;seed=daily?Number(new Date().toISOString().slice(0,10).replaceAll("-","")):Date.now()>>>0;
 level=score=combo=total=0;perks=[];mistakes=[];charge=0;rings=0;energy=2;hearts=easy?6:4;
 state.fall=0;state.menu=false;state.distance=0;state.bank=state.pitch=0;
 newZone();note(400);
}
function newZone(){
 marks=0;needed=3;state.fight=level===2;scene.zone(level);
 deck=mix(missions[level]);state.x=aim.x=0;state.y=aim.y=3;state.guard=state.beam=0;
 hud();wave();notify(zones[level]);
}
function hud(){
 mode="fly";ui.className="";labels.hidden=false;
 ui.innerHTML=`<div class="hud"><div class="info"><strong class="hp"></strong><br><small id="points"></small></div>
 <div class="info" id="progress"></div>${btn("pause","II")}</div>
 <div class="task" dir="ltr"></div>
 <div class="controls">${btn("voice",muted?"♪ ×":"♪")}${btn("flare",t("نار","Fire","Feuer"))}<span class="hint" dir="auto"></span>${btn("shield","")}</div>`;
 $("#pause").ariaLabel=t("توقف","Pause","Pause");$("#voice").ariaLabel=t("الصوت","Sound","Ton");
 refresh();
}
function refresh(){
 $(".hp").textContent="♥".repeat(Math.max(0,hearts));
 $("#points").textContent="✦ "+score+"　×"+(combo+1);
 $("#progress").textContent=(level===2?"♛ ":"0"+(level+1)+"　")+"◆".repeat(marks)+"◇".repeat(needed-marks);
 $("#shield").textContent=(state.guard>0?"✦ ": "⬡ ")+energy+"/3";
 $("#flare").disabled=step===1||charge>0||energy===0;
 $("#flare").textContent=charge>0?Math.ceil(charge)+"s":t("نار","Fire","Feuer");
 $("#shield").disabled=!energy||state.guard>0;
 $(".task").innerHTML=step===1?`<b lang="de">${round[0]}</b>`:`<b>${zones[level]}</b>`;
 $(".hint").textContent=step===1?t(round[2],round[3],level===2?"Ergänze den Satz":"Wähle das passende Tor"):t("اسحب للتوجيه · اجمع الطاقة","Drag to steer · Gather energy","Ziehen · Energie sammeln");
}
function spawn(kind,x,y,z){
 const o={kind,x,y,z};state.objects.push(o);return o;
}
function wave(){
 step=0;state.objects=[];labels.replaceChildren();if(!deck.length)deck=mix(missions[level]);round=deck.pop();clock=0;
 attack=false;
 const side=rng()>.5?1:-1,curve=.74+.61*rng(),rise=rng()>.5?1:-1;
 for(let i=0;i<5;i++){
   const x=side*4*Math.sin(i*curve),y=3+rise*1.9*Math.sin(i*1.4);
   spawn(i===2?"crystal":"ring",x,y,-15-10*i);
   if(i>0){
     const mine=spawn("mine",i===1||i===4?0:(x>0?-2.9:2.9),i===1||i===4?3:y,-15-10*i);
     mine.drift=level*.78;
     if(state.fight&&i===3)spawn("mine",0,1,-15-10*i);
     if(state.fight)spawn("mine",x>0?-5.6:5.6,5-y*.36,-15-10*i);
   }
 }
 refresh();
}
function gates(){
 step=1;clock=0;state.objects=[];
 const foils=round[4]||mix(missions[level].filter(r=>r!==round)).slice(0,2).map(r=>r[1]);
 mix([...foils,round[1]]).forEach((name,i)=>{
   const o=spawn("gate",(i-1)*5,3+Math.sin(i*3.6+total)*1.3,-33);
   o.name=name;o.label=document.createElement("button");o.label.textContent=name;o.label.lang="de";
   if(level===0)o.label.className="symbol";o.label.dataset.gate=i;labels.append(o.label);
 });
 refresh();if(level<2)speak(round[0]);
}
function steer(x,y){
 aim.x=Math.max(-5.7,Math.min(5.7,x));aim.y=Math.max(.85,Math.min(5.9,y));
}
function lock(i){
 if(step!==1||mode!=="fly")return;
 const o=state.objects[i];if(o)steer(o.x,o.y);
}
function fire(){
 if(mode!=="fly"||step===1||charge>0||energy===0)return;
 energy--;charge=3.5;state.beam=.34;
 let broken=0;
 state.objects=state.objects.filter(o=>{
   if(o.kind!=="mine"||o.z< -30)return true;
   broken++;scene.burst(o.x,o.y,true);return false;
 });
 score+=broken*35;note(175);
 if(broken)notify("✦ +"+broken*35,850);
 refresh();
}
function guard(){
 if(energy<=0||state.guard>0||mode!=="fly")return;
 energy--;state.guard=perks.includes(1)?4:2.2;note(553);refresh();
}
function result(win){
 mode="result";
 high=Math.max(high,score);try{localStorage.setItem("dd.drache.high",String(high));}catch{}
 panel(`<section class="card"><small>✦ ${score}　·　◆ ${level*3+marks}/9</small>
 <p>◎ ${rings}　·　${t("سلسلة صحيحة","Correct streak","Serie")} ×${combo}</p>
 <h1>${win?t("حرّرت الممالك!","Realms restored!","Reiche befreit!"):t("هبوط اضطراري","Emergency landing","Notlandung")}</h1>
 ${mistakes.length?`<p>${t("راجع النداءات","Review calls","Rückblick")}</p>${mistakes.map(s=>`<p lang="de" dir="ltr">${s}</p>`).join("")}`:""}
 ${btn("retry",t("رحلة جديدة","Fly again","Nochmal"),"gold")}${btn("home",home)}</section>`);
}
const upgrades=[
 [t("قلب العنقاء","Phoenix heart","Phönixherz"),t("استعد قلبين فورًا","Restore two hearts","Zwei Herzen zurück")],
 [t("درع الجليد","Ice shield","Eisschild"),t("درع ٤ ثوانٍ وطاقة كاملة","Four-second shield and full charge","Vier Sekunden Schutz und volle Energie")],
 [t("جاذبية النجوم","Star magnet","Sternmagnet"),t("مدى أوسع للحلقات والبلورات","Wider ring and crystal collection","Größerer Sammelradius")]
];
function upgrade(){
 mode="upgrade";
 panel(`<section class="card"><small>✦ ${score}　 /　${zones[level+1]}</small>
 <h1>${t("اختار قوة","Choose your power","Wähle eine Kraft")}</h1>
 ${upgrades.map(([a,b],i)=>perks.includes(i)?"":btn("perk"+i,`<b>${a}</b>${b}`,"pick")).join("")}</section>`);
}
function resolve(){
 const hit=state.objects.find(o=>Math.hypot(o.x-state.x,o.y-state.y)<2.18);
 const correct=hit?.name===round[1];
 total++;labels.replaceChildren();state.objects=[];
 const line=level===2?round[0].replace("…",round[1]).replace(" .","."):round[0]+" → "+round[1];
 if(correct){
   marks++;combo++;score+=50*combo;energy=Math.min(3,energy+1);
   if(state.fight)state.beam=.48;
   note(740);
 }else{hearts--;combo=0;mistakes.push(line);note(114);}
 scene.burst(state.x,state.y,!correct);
 if(level===2)speak(line);
 if(hearts<=0)return result(false);
 if(marks===needed){
   if(level!==2)return upgrade();
   mode="victory";clock=0;state.beam=.7;
   return;
 }
 wave();notify((correct?"✓ ":"↻ ")+line,2300);
}
function update(dt){
 const s=state;
 clock+=dt;s.beam=Math.max(0,s.beam-dt);
 if(charge>0){const n=Math.ceil(charge);charge=Math.max(0,charge-dt);if(n!==Math.ceil(charge))refresh();}
 if(s.guard>0){s.guard=Math.max(0,s.guard-dt);if(!s.guard)refresh();}
 const dx=Number(held.has("ArrowRight"))-Number(held.has("ArrowLeft"));
 const dy=Number(held.has("ArrowUp"))-Number(held.has("ArrowDown"));
 if(dx||dy)steer(aim.x+dx*dt*10,aim.y+dy*dt*7);
 s.bank=(aim.x-s.x)*-.11;s.pitch=(aim.y-s.y)*.085;
 s.x+=(aim.x-s.x)*(1-Math.exp(-7*dt));s.y+=(aim.y-s.y)*(1-Math.exp(-7*dt));
 const speed=(step===1?7.5:12+level*2.1)*(slow?.65:1);
 s.distance+=speed*dt;
 if(!step&&level===2&&!attack&&clock>1.05){
   attack=true;
   spawn("mine",0,9,-28).target={x:s.x,y:s.y};
   notify(t("⚠ غيّر مكانك أو اضرب بالنار","⚠ Dodge or use fire","⚠ Ausweichen oder feuern"),1350);
   note(95);
 }
 for(const o of s.objects){
   o.z+=speed*dt;
   if(o.drift)o.y=3+o.drift*Math.sin(clock*2.8+o.z*.08);
   if(o.target){
     const u=Math.max(0,-o.z/28);
     o.x=o.target.x*(1-u);
     o.y=o.target.y*(1-u)+9*u;
   }
   const dist=Math.hypot(o.x-s.x,o.y-s.y);
   if(step===1){
     o.label.classList.toggle("chosen",Math.hypot(o.x-aim.x,o.y-aim.y)<2.18);
     if(o.z>=0)return resolve();
   }else if(o.z>=0&&!o.done){
     o.done=true;
     const bad=o.kind==="mine";
     if(dist<(bad?1.08:perks.includes(2)?2.55:1.55)){
       if(bad&&!s.guard){hearts--;s.guard=1;combo=0;notify("−1 ♥",700);note(96);}
       else{if(!bad)rings++;score+=bad?25:10*(1+combo);if(o.kind==="crystal")energy=Math.min(3,energy+1);note(560);}
       scene.burst(o.x,o.y,bad);refresh();
       if(hearts<=0)return result(false);
     }
   }
 }
 s.objects=s.objects.filter(o=>!o.done);
 if(!s.objects.length)gates();
}
function pause(){
 if(mode!=="fly")return;
 mode="pause";window.speechSynthesis?.cancel();
 panel(`<section class="card"><h1>${zones[level]}</h1><p>${help}</p>${btn("resume",t("كمّل","Resume","Weiter"),"gold")}${btn("home",home)}</section>`);
}
document.addEventListener("visibilitychange",()=>{if(document.hidden)pause();});
window.onblur=()=>{held.clear();pause();};
document.onkeydown=e=>{
 if(e.repeat&&!e.key.startsWith("Arrow"))return;
 if(mode==="pause"&&e.key==="Escape")return hud();
 if(mode!=="fly")return;
 if(e.key==="Escape")return pause();
 if(e.code==="KeyF")fire();
 if(e.key===" "&&e.target.tagName!=="BUTTON"){e.preventDefault();guard();}
 if(e.key.startsWith("Arrow")){e.preventDefault();held.add(e.key);}
 if(/^[123]$/.test(e.key))lock(+e.key-1);
};
document.onkeyup=e=>held.delete(e.key);
function point(e){
 if(mode!=="fly")return;
 steer((e.clientX/innerWidth-.5)*14,3.3-(e.clientY/innerHeight-.5)*10);
}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);point(e);};
canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))point(e);};
document.onclick=e=>{
 const b=e.target.closest("button");if(!b)return;
 const a=b.id;
 if(b.dataset.gate!=null)return lock(+b.dataset.gate);
 if(a==="play"||a==="daily")briefing(a==="daily");
 if(a==="go"||a==="easy")start(a==="easy");
 if(a==="retry")start(slow);
 if(a==="pause")pause();
 if(a==="resume")hud();
 if(a==="home")menu();
 if(a==="shield")guard();
 if(a==="flare")fire();
 if(a==="voice"){muted=!muted;b.textContent=muted?"♪ ×":"♪";if(muted)window.speechSynthesis?.cancel();}
 if(a.startsWith("perk")&&mode==="upgrade"){
   const id=Number(a.slice(-1));perks.push(id);if(id===0)hearts+=2;if(id===1)energy=3;
   level++;newZone();
 }
};
function animate(now){
 const dt=Math.min(.09,(now-last)*.001);last=now;
 if(mode==="fly")update(dt);
 if(mode==="victory"){
   clock+=dt;state.beam=Math.max(0,.7-clock);
   state.fall=clock;
   if(clock>=1.65){state.fall=0;return result(true);}
 }
 if(mode==="fly"||mode==="menu"||mode==="victory"){
   if(mode==="menu")state.distance+=dt*2;
   scene.draw(state,dt);
 }
 requestAnimationFrame(animate);
}
async function boot(){
 try{
   const res=await fetch("/api/me/arcade",{cache:"no-store"});
   if(res.status===401)return location.replace("/account/?next=/arcade/drache/");
   const {arcade,ok}=await res.json();
   if(!ok||!arcade?.open||!arcade.staff){panel('<section class="card">Staff preview · <a href="/arcade/">Arcade</a></section>');return;}
 }catch{panel('<section class="card"><a href="">↻ Retry</a></section>');return;}
 try{high=Number(localStorage.getItem("dd.drache.high"))||0;}catch{}
 try{scene=world(canvas);}catch{panel(`<section class="card">WebGL 2 · ${practice}</section>`);return;}
 menu();requestAnimationFrame(animate);
}
boot();
