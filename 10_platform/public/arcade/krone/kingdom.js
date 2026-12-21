import {exportsOf,islands,islandAt,spires,routes,restoreIsles,tileType,tileNames,plotXY,journeys,goal} from "./isles.js";
import {cries,paths,arrows,loadout,duel,step,command,sound} from "./storm.js";
import {ports,orders,companions,channel,calls} from "./frontier.js";
import {valley,positions,ground} from "./valley.js";
import {V,pi,sin,cos} from "./models.js";
const $=id=>document.getElementById(id),canvas=$("world"),panel=$("panel"),hud=$("hud");
let lang=new URLSearchParams(location.search).get("lang");
try{lang ||=localStorage.dd_lang}catch{}
const t=(a,e,d)=>lang==="de"?d:lang==="en"?e:a;
document.documentElement.lang=t("ar","en","de");document.documentElement.dir=t("rtl","ltr","ltr");
const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const btn=(a,text,gold=false,off=false)=>`<button data-do="${a}" class="${gold?"gold":""}" ${off?"disabled":""}>${text}</button>`;
const back=()=>btn("back",t("رجوع للعالم","Return","Zurück"));
const costs=[[5,1,1],[5,6,2],[2,4,0],[4,7,3],[5,2,1],[3,5,1]];
const titles=[t("مزرعة","Farm","Bauernhof"),t("برج رماة","Tower","Turm"),t("سور","Wall","Mauer"),t("حدّاد","Forge","Schmiede"),t("منشرة","Sawmill","Sägewerk"),t("محجر","Quarry","Steinbruch")];
const effects=[t("ينتج الطعام","Produces food","Nahrung"),t("يطلق سهامًا تلقائيًا","Auto-fires at invaders","Schießt automatisch"),t("يصد الغزاة القريبين","Delays nearby invaders","Hält Angreifer auf"),t("يزيد ضرر السيف والنار","Boosts sword and fire","Verstärkt Schwert und Feuer"),t("ينتج الخشب","Produces timber","Holz"),t("ينتج الحجر","Produces stone","Stein")];
const words=[
 ["die Burg","القلعة","castle","Die Burg schützt das Dorf.","القلعة تحمي القرية.","The castle protects the village."],
 ["der Baum","الشجرة","tree","Der Baum wächst am Weg.","الشجرة تنمو بجانب الطريق.","The tree grows by the path."],
 ["der Stein","الحجر","stone","Ich brauche einen Stein.","أحتاج حجرًا.","I need a stone."],
 ["das Feuer","النار","fire","Das Feuer wärmt uns.","النار تدفئنا.","The fire keeps us warm."],
 ["das Wasser","الماء","water","Das Wasser ist klar.","الماء صافٍ.","The water is clear."],
 ["das Holz","الخشب","wood","Wir sammeln Holz.","نجمع الخشب.","We collect wood."],
 ["das Schwert","السيف","sword","Mein Schwert ist scharf.","سيفي حاد.","My sword is sharp."],
 ["der Drache","التنين","dragon","Ich fliege auf einem Drachen.","أطير على ظهر تنين.","I ride a dragon."],
 ["der Bauernhof","المزرعة","farm","Hier ist unser Bauernhof.","هنا مزرعتنا.","Here is our farm."],
 ["der Turm","البرج","tower","Der Turm steht am Tor.","البرج عند البوابة.","The tower stands at the gate."],
 ["die Mauer","السور","wall","Die Mauer ist hoch.","السور مرتفع.","The wall is high."],
 ["die Schmiede","الحدادة","forge","In der Schmiede ist es heiß.","الجو حار في ورشة الحدادة.","It is hot in the forge."],
 ["das Sägewerk","المنشرة","sawmill","Wir bringen Holz zum Sägewerk.","نأخذ الخشب للمنشرة.","We take wood to the sawmill."],
 ["der Steinbruch","المحجر","quarry","Im Steinbruch arbeiten drei Leute.","يعمل في المحجر ثلاثة أشخاص.","Three people work in the quarry."],
 ["die Karte","الخريطة","map","Lina zeigt mir die Karte.","لينا تريني الخريطة.","Lina shows me the map."],
 ["der Ritter","الفارس","knight","Der Ritter bewacht die Burg.","الفارس يحرس القلعة.","The knight guards the castle."],
 ["die Reise","الرحلة","journey","Unsere Reise beginnt hier.","رحلتنا تبدأ هنا.","Our journey starts here."],
 ["der Flügel","الجناح","wing","Der Drache breitet seine Flügel aus.","يفرد التنين جناحيه.","The dragon spreads its wings."],
 ["das Dorf","القرية","village","Wir bauen das Dorf wieder auf.","نعيد بناء القرية.","We rebuild the village."],
 ["die Schmiede","الحدادة","forge","Das Feuer brennt in der Schmiede.","النار مشتعلة في ورشة الحدادة.","The fire burns in the forge."],
 ["das Eis","الجليد","ice","Unter dem Eis schläft ein Drache.","ينام تنين تحت الجليد.","A dragon sleeps beneath the ice."],
 ["der Hafen","المرفأ","harbour","Am Hafen verkaufen wir Fisch.","نبيع السمك عند المرفأ.","We sell fish at the harbour."]
];
const meaning=i=>t(words[i][1],words[i][2],words[i][0]);
const stories=[
 ["Bring mir Holz und Stein.",t("هات خشب وحجر من بوابتي الغرب والشرق. هعلّم تنينك يطير أسرع.","Bring wood and stone from the west and east gates. I’ll teach your dragon to fly faster.","Sammle Holz und Stein im Westen und Osten. Dein Drache fliegt dann schneller.")],
 ["Wir brauchen Feuer und Wasser.",t("اجمع موارد بوابتي الشمال والجنوب. هضيف حارسًا للقلعة.","Gather supplies at the north and south gates. I’ll guard the castle.","Sammle Vorräte im Norden und Süden. Ich verteidige die Burg.")],
 ["Finde alle vier Tore.",t("اجمع موارد البوابات الأربعة. هفتح لك سفر سريع بينها.","Claim supplies at all four gates to unlock fast travel.","Hol an allen vier Toren Vorräte, um die Schnellreise freizuschalten.")]
];
const jobs=[[1,2],[3,4],[1,2,3,4]];
const sites=[[0,-7,0],[-55,0,1],[55,0,2],[0,-66,3],[0,67,4],[-6,5,14],[7,11,15],[-4,27,16]];
const rewards=[[1,2,0],[7,0,0],[0,7,0],[3,3,1],[1,0,6],[2,1,0],[0,3,0],[0,0,3]];
const names=[t("القلعة","Keep","Burg"),t("غابة الغرب","Westwood","Westwald"),t("منجم الشرق","East mine","Ostmine"),t("نار الشمال","North flame","Nordfeuer"),t("عين الجنوب","South spring","Südquelle"),"Lina","Bruno","Astra"];
ports.forEach(([x,z],j)=>{sites.push([x,z,18+j]);rewards.push([1,1,2])});
names.push(t("غابة الزمرد","Emerald Grove","Smaragdwald"),t("حصن الرماد","Ash Keep","Ascheburg"),t("مدينة الجليد","Ice City","Eisstadt"),t("الجسر الغربي","West Bridge","Westbrücke"));
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const key="dd.krone.save.1",base={relic:0,wins:0,best:0,name:"",bag:[20,18,10],lots:Array(9).fill(null),known:[],visits:[],wave:0,health:100,quests:[],spent:{},chapter:0,levels:[0,0,0,0],free:[false,false,false,true],sold:false,breed:0,gold:8};
let data=structuredClone(base),saved=true;
try{
 const d=JSON.parse(localStorage.getItem(key));
 if(d&&typeof d.name==="string"&&Array.isArray(d.lots)&&d.lots.length===9&&d.lots.every(b=>!b||Number.isInteger(b[0])&&titles[b[0]]&&[1,2,3].includes(b[1]))&&d.bag?.length===3&&d.bag.every(Number.isFinite)&&[d.known,d.visits,d.quests].every(Array.isArray))data={...base,...d};
}catch{saved=false}
// Saves predate the campaign. Keep valid progress when optional fields are missing or damaged.
for(const field of ["gold","health","wave","wins","best"]){
 if(!Number.isSafeInteger(data[field])||data[field]<0)data[field]=base[field];
}
data.known=[...new Set(data.known.filter(i=>Number.isInteger(i)&&words[i]))];
if(!data.spent||typeof data.spent!=="object"||Array.isArray(data.spent))data.spent={};
if(!Array.isArray(data.levels)||data.levels.length!==4||data.levels.some(l=>![0,1,2].includes(l)))data.levels=[0,0,0,0];
if(!Array.isArray(data.free)||data.free.length!==4)data.free=[false,false,false,true];
data.free=data.free.map((v,i)=>i===3||v===true||data.levels[i]>0);
if(![0,1,2,3].includes(data.breed)||data.breed&&!data.levels[data.breed-1])data.breed=0;
if(!Number.isInteger(data.chapter)||data.chapter<0||data.chapter>orders.length)data.chapter=0;
if(!data.wins||![0,1,2,3].includes(data.relic))data.relic=0;
data.towns=restoreIsles(data.towns);
const s={towns:data.towns,tile:24,land:0,rune:null,relic:data.relic,breed:data.breed,x:0,z:21,y:2,heading:0,bank:0,pitch:0,orbit:0,zoom:1,speed:0,mode:"loading",mounted:true,
 dragon:{x:0,y:2,z:21,heading:0},blocks:[],enemies:[],fx:0,aim:new V(),bolt:0,from:new V(),to:new V()};
const keys=new Set(),stick={x:0,y:0};
let view,now=0,last=0,dt=0,cool=0,raid=false,notice,production=0,word=7,nearest=null,destination=0,plot=0,voice=true;
let guardTimer=0,towerTimers=[],pointed=false,syncClock=0;
const air=()=>s.mounted&&s.y>ground(s.x,s.z)+.3;
const hp=()=>100+data.lots.reduce((a,b)=>a+(b?.[0]===2?25*b[1]:0),0);
const bag=values=>`🪵 ${values[0]}　◆ ${values[1]}　🌾 ${values[2]}`;
function toast(text){
 $("notice").textContent=text;clearTimeout(notice);notice=setTimeout(()=>$("notice").textContent="",2800);
}
function save(){
 try{localStorage.setItem(key,JSON.stringify(data));saved=true}catch{saved=false}
}
function earn(v){data.bag=data.bag.map((x,i)=>Math.min(9999,x+v[i]));save()}
const afford=v=>data.bag.every((x,i)=>x>=v[i]);
function pay(v){if(!afford(v))return false;data.bag=data.bag.map((x,i)=>x-v[i]);return true}
function updateTown(){
 view.build(data.lots,data.levels);s.blocks=[{x:0,z:-7,r:8,h:21}];
 data.lots.forEach((b,i)=>{
   if(!b)return;
   const [x,z]=positions[i];
   s.blocks.push({x,z,lot:i,r:b[0]===1?2.4:4.45,h:b[0]===1?14+2*b[1]:10});
 });
 data.towns.forEach((v,i)=>v.tiles.forEach((value,k)=>{
   if(!value||[2,7].includes(tileType(value)))return;
   const [x,z]=islands[i],[dx,dz]=plotXY(k);
   s.blocks.push({x:x+dx,z:z+dz,r:3.7,h:20,custom:true});
 }));
 ports.slice(0,3).forEach(([x,z],i)=>{
   const level=data.levels[i];
   s.blocks.push({x,z:z-15,r:4,h:13+2*i+level*5,district:i});
   for(const side of [-1,1]){
     s.blocks.push({x:x+side*7,z:z-13,r:2.6,h:level?18+level*3:11,district:i});
     if(level)for(let j=0;j<=level;j++)s.blocks.push({x:x+side*15,z:z-8+9*j,r:3.6,h:9,district:i});
     if(level===2)s.blocks.push({x:x+side*9,z:z+16,r:2.6,h:18,district:i});
   }
 });
}
const isleTitle=t("الجزر","Islands","Inseln"),pieces=tileNames(t);
const islandNames=[t("تلال الزمرّد","Emerald Hills","Smaragdhügel"),t("ساحل الرماد","Cinder Coast","Aschenküste"),t("جزيرة البلّور","Crystal Isle","Kristallinsel"),t("خليج التجّار","Merchant Bay","Händlerbucht")];
islands.forEach(([x,z],i)=>{sites.push([x,z+39,21]);names.push(islandNames[i])});
let undo=[],brush=1;
const voyageIndex=words.length+orders.length+calls.length+cries.length;
function atlas(){
 if(raid)return;
 show("atlas",`<div class="row">${back()}<strong>${isleTitle} · ${data.towns.reduce((a,b)=>a+b.stage,0)}/24</strong></div>
 <p>${t("اختار جزيرة. حلّق بنفسك أو استخدم الطيران المساعد. بعد أول هبوط هيفتح السفر الفوري والبناء الحر.","Fly yourself or use assisted flight. First landing unlocks instant travel and free building.","Fliege selbst oder mit Flugassistent. Nach der Landung kannst du frei bauen und schnellreisen.")}</p>
 <div class="atlas">${data.towns.map((v,i)=>btn("island"+i,`<i style="background-position:${i%2*100}% ${i>1?100:0}%"></i>${islandNames[i]} · ${v.stage}/6`)).join("")}</div>
 <details><summary>${t("طرق التجارة","Trade routes","Handelswege")}</summary><p>${t("وصّل السوق والمنارة بنفس الطريق. كل ٣٠ ثانية هتكسب ذهب واحد، أو ٣ لكل جزيرة لو فتحت طريقين. وصل البستان للخشب والبرج للحجر والطاحونة للطعام.","Link a market and beacon to one road. Earn one gold per 30 seconds, or three per island with two or more routes. Add gardens for wood, towers for stone and mills for food.","Verbinde Markt und Leuchtturm mit einem Weg. Alle 30 Sekunden gibt es ein Gold, ab zwei Inseln je drei. Gärten liefern Holz, Türme Stein, Mühlen Nahrung.")}</p></details>
 <div class="row">${btn("home",t("القلعة","Keep","Burg"))}</div>`);
}
function shipping(i){
 const v=exportsOf(data.towns[i].tiles),count=data.towns.filter(d=>exportsOf(d.tiles).active).length;
 return v.active?`⚓ +${count>1?3:1} 🪙 · ${bag(v.goods)} / 30 s`:t("وصّل السوق بالمنارة بطريق لتصدير المنتجات.","Connect market and beacon by road for exports.","Verbinde Markt und Leuchtturm mit einem Weg für den Export.");
}
function card(i){
 const v=data.towns[i],n=6*i+v.stage,line=journeys[n];
 const here=islandAt(s.x,s.z)===i;
 const arrived=here&&!air()&&Math.hypot(s.x-islands[i][0],s.z-islands[i][1]-39)<12;
 const ok=v.stage===0?arrived:goal(i,v);
 show("island",`<div class="row">${btn("atlas","‹ "+isleTitle)}${back()}</div>
 <div class="panorama" style="background-position:${i%2*100}% ${i>1?100:0}%"></div>
 <small>${islandNames[i]}　${v.stage}/6</small>
 ${v.stage===6?`<h2>${t("ازدهرت المدينة!","City flourishing!","Die Stadt blüht!")}</h2>`:`<h2 dir="ltr" lang="de">${line[0]}</h2><p>${t(line[1],line[2],"")}</p>
 ${btn("say"+(voyageIndex+n),"▷ Deutsch")}
 ${ok?btn("finish"+i,"✓ +5 🪙",true):""}`}
 <div class="row">${btn("to"+(12+i),t("اتجاه","Heading","Richtung"))}${btn("fly"+(12+i),t("رحلة","Fly","Flug"),!v.stage&&!arrived,!s.mounted)}
 ${v.stage?btn("dock"+i,t("سفر فوري","Warp","Sofort")):""}</div>
 ${v.stage?`<p>${shipping(i)}</p><div class="row">${btn("design"+i,t("بناء حر","Free build","Frei bauen"),true)}${v.stage===3?btn("runes"+i,t("سباق الأبراج","Spire run","Runenflug"),true):""}</div>`:""}`);
 if(v.stage<6)speak(voyageIndex+n);
}
function finish(i){
 const v=data.towns[i];
 if(v.stage>=6)return;
 v.stage++;data.gold+=5;save();card(i);
}
function dock(i){
 const [x,z]=islands[i];
 Object.assign(s,{x,z:z+39,y:4,mounted:true,heading:0,speed:0,rune:null});
 destination=i+12;enter();
}
function designer(i){
 const v=data.towns[i];
 s.land=i;
 show("design",`<div class="planTop"><div class="row">${btn("island"+i,islandNames[i]+"　"+v.stage+"/6")}${btn("dock"+i,t("تجوّل","Explore","Erkunden"))}${back()}</div>
 <div id="blueprint"></div></div>
 <div class="planBottom"><div class="palette">${pieces.map((p,n)=>btn("tool"+n,p)).join("")}</div>
 <div class="row">${btn("rotate","↻ 90°")}${btn("undo",t("تراجع","Undo","Zurück"))}${btn("place",t("وضع","Place","Setzen"),true)}<b id="cell" dir="ltr"></b></div></div>`,"planning");
 syncDesign();
}
function syncDesign(){
 const v=data.towns[s.land],j=v.stage;
 $("blueprint").innerHTML=goal(s.land,v)?btn("finish"+s.land,"✓ +5 🪙",true):j<6?esc(t(journeys[s.land*6+j][1],journeys[s.land*6+j][2],journeys[s.land*6+j][0])):shipping(s.land);
 $("cell").textContent=String.fromCharCode(65+s.tile%7)+(1+Math.floor(s.tile/7));
 document.querySelectorAll(".palette button").forEach((b,n)=>b.classList.toggle("selected",brush===n));
 panel.querySelector('[data-do="undo"]').disabled=!undo.length;
 panel.querySelector('[data-do="rotate"]').disabled=!v.tiles[s.tile];
}
function edit(a){
 const i=s.land,v=data.towns[i],k=s.tile;
 if(a==="undo"&&undo.length)v.tiles=undo.pop();
 else if(a==="rotate"||a==="place"){
   const old=v.tiles[k],next=a==="rotate"?old?(old-1+8)%32+1:0:brush;
   if(next===old)return;
   const [x,z]=islands[i],[dx,dz]=plotXY(k);
   if(next&&next!==7&&[s,...(s.mounted?[]:[s.dragon])].some(p=>Math.hypot(p.x-x-dx,p.z-z-dz)<4.8&&p.y<20))
     return toast(t("ابعد عن مكان البناء","Clear the plot","Platz freimachen"));
   undo.push(v.tiles);if(undo.length>60)undo.shift();
   v.tiles=v.tiles.slice();v.tiles[k]=next;
 }
 save();updateTown();syncDesign();
}
function chart(a,i){
 if(raid)return;
 if(a==="atlas")return atlas();
 if(a==="place"||a==="rotate"||a==="undo"){if(s.mode==="design")edit(a);return}
 if(a.startsWith("tool")&&s.mode==="design"){brush=i;syncDesign();return}
 if(!/^(island|finish|design|dock|runes)\d+$/.test(a)||!islands[i])return;
 const v=data.towns[i],[x,z]=islands[i];
 if(a==="island"+i){s.rune=null;card(i)}
 if(a==="finish"+i&&(goal(i,v)||!v.stage&&!air()&&Math.hypot(s.x-x,s.z-z-39)<12))finish(i);
 if(!v.stage)return;
 if(a==="design"+i){undo=[];s.tile=24;brush=1;designer(i)}
 if(a==="dock"+i)dock(i);
 if(a==="runes"+i&&v.stage===3){
   dock(i);s.y=22;
   s.rune={island:i,count:0,next:routes[i][0],last:-1,hint:false};
   orientRune();speak(voyageIndex+i*6+3);refresh();
 }
}
function orientRune(){
 const r=s.rune,[x,z]=islands[r.island],[dx,dz]=spires[r.next];
 s.heading=Math.atan2(x+dx-s.x,s.z-z-dz);s.orbit=0;
}
function checkRune(){
 const r=s.rune,[x,z]=islands[r.island];
 if(Math.hypot(s.x-x,s.z-z)>100){s.rune=null;return}
 const k=spires.findIndex(([dx,dz])=>Math.hypot(s.x-x-dx,s.z-z-dz)<7.5);
 if(k===r.last)return;
 if(!air()){r.last=-1;return}r.last=k;if(k<0)return;
 if(k===r.next)r.count++;else{r.count=0;toast(t("جرّب الترتيب تاني","Try the order again","Reihenfolge wiederholen"))}
 if(r.count===3){s.rune=null;finish(r.island);return}
 r.next=routes[r.island][r.count];
 if(r.hint)orientRune();
}


function show(mode,html,cls=""){
 if(!["pause","lesson"].includes(mode))s.rune=null;
 cruise=false;s.mode=mode;keys.clear();stick.x=stick.y=0;s.speed=0;$("stick").firstChild.style.translate="0px 0px";
 hud.hidden=true;panel.hidden=false;panel.className=cls;panel.innerHTML=`<section class="card">${html}</section>`;
 panel.scrollTop=0;toast("");
}
function intro(){
 show("intro",`<small dir="ltr">DABEI　/　DRACHENREICH　✦</small><h1>${t("مملكة التنانين","Dragon Realm","Drachenreich")}</h1>
 <p>${t("حراس الرماد قطعوا طريق النهر. افتح «العهد» واسمع نداء التنين بالألماني عشان توحّد الممالك.","The Ash Guard cut the river route. Open Saga and follow your dragon’s German calls to reunite the realms.","Die Aschewache blockiert den Fluss. Öffne die Saga und folge den Rufen deines Drachen, um die Reiche zu vereinen.")}</p>
 <label>${t("اسم المملكة","Realm name","Name des Reichs")}<input maxlength="24" id="name" dir="auto" value="${esc(data.name||"Falkenstein")}"></label>
 <div class="row">${btn("enter",data.name?t("كمّل","Continue","Weiter"):t("ادخل العالم","Enter","Betreten"),true)}
 ${btn("help",t("التحكم","Controls","Steuerung"))}</div>
 <div class="row"><a href="/arcade/">Arcade</a><a href="/arcade/drache/?lang=${document.documentElement.lang}">Legends</a></div>`,"intro");
}
function enter(){
 panel.hidden=true;hud.hidden=false;s.mode="play";s.orbit=0;s.pitch=0;keys.clear();s.bank=0;
 silence();scan();refresh();
}
const instructions=t("حرّك العصا أو استخدم W و S للتقدم والرجوع و A و D للّف. اسحب المشهد للنظر حولك. ↑ و ↓ أو Q و E للارتفاع والانخفاض. L هبوط، R نزول أو استدعاء أو ركوب، F هجوم. اضغط اسم المكان لاختيار وجهة. اضغط كلمة ألماني عشان تسمعها وتشوف مثال وتجمع موارد بعد الهبوط.","Drag the stick or use W/S to move and reverse. A/D to turn. Drag the view to look around. Q/E climb and descend, L land, R dismount, call or mount. F attacks. Choose a waypoint above. Open a German word to hear it, then collect supplies on landing.","Stick oder W/S zum Fliegen und Zurücksetzen, A/D zum Drehen. Ziehe die Ansicht, um dich umzusehen. Q/E Höhe, L landen, R absteigen, rufen oder aufsteigen. F Angriff. Wähle oben ein Ziel. Öffne ein Wort und sammle nach der Landung Vorräte.");
function help(){
 show("pause",`<h2>${esc(data.name||"Drachenreich")}</h2><p>${instructions}</p><p>${t("الموارد بالترتيب: خشب، حجر، طعام. الإنتاج كل ٣٠ ثانية لعب.","Resources: wood, stone, food. Production every 30 seconds of play.","Holz, Stein, Nahrung. Produktion alle 30 Spielsekunden.")}</p>
 <div class="row">${btn(data.name?"back":"intro",t("رجوع","Back","Zurück"),true)}${btn("voice",voice?"♪ ON":"♪ OFF")}</div>
 ${data.name?`<div class="row">${btn("intro",t("تغيير الاسم","Rename","Umbenennen"))}${btn("home",t("العودة للقلعة","Return to castle","Zur Burg"),false,raid)}</div>`:""}
 <p><small>${saved?t("الحفظ على الجهاز","Device save","Lokaler Spielstand"):t("الحفظ متعذّر","Storage blocked","Speichern gesperrt")}</small></p>`);
}
function town(){
 s.plot=plot;
 const b=data.lots[plot];
 const cards=titles.map((v,i)=>btn("buy"+i,`${v}<br><small>${effects[i]}</small><br>${bag(costs[i])}`,false,!afford(costs[i]))).join("");
 const next=b?costs[b[0]].map(x=>x*b[1]):[];
 show("build",`<h2>${t("تخطيط المملكة","Construction","Bauplan")}</h2><small>${bag(data.bag)}</small>
 <div class="grid" dir="ltr">${[4,5,2,3,0,1,7,6,8].map(i=>btn("lot"+i,(i+1)+" · "+(data.lots[i]?titles[data.lots[i][0]]+" "+data.lots[i][1]:"+"),plot===i)).join("")}</div>
 <p>${t("قطعة","Plot","Bauplatz")} ${plot+1} · X ${positions[plot][0]} / Z ${positions[plot][1]}</p>
 ${b?`<p>${effects[b[0]]}</p><div class="row">${b[1]<3?btn("upgrade",t("طوّر","Upgrade","Ausbau")+" "+bag(next),true,!afford(next)):"MAX"}${btn("remove",t("إزالة","Remove","Abbau"))}</div>`:`<div class="grid">${cards}</div>`}
 <div class="row">${back()}${btn("repair",t("إصلاح","Repair","Reparatur")+" ◆ 2",false,data.health>=hp()||data.bag[1]<2)}</div>`,"building");
}
function construct(type){
 const old=data.lots[plot],lv=old?old[1]+1:1,[x,z]=positions[plot];
 if(lv>3||old&&type!==old[0]||raid)return;
 if([s,...(s.mounted?[]:[s.dragon])].some(o=>Math.hypot(o.x-x,o.z-z)<5&&o.y<22))return toast(t("ابتعد عن الأرض أولًا","Clear the plot first","Bauplatz freimachen"));
 if(!pay(costs[type].map(n=>n*Math.max(1,lv-1))))return;
 data.lots[plot]=[type,lv];if(type===2)data.health+=25;save();updateTown();town();toast(t("تم البناء","Built","Gebaut")+" · "+words[8+type][0]);
}
function scan(){
 nearest=null;let best=13;
 function check(x,z,index,site){
   const d=Math.hypot(s.x-x,s.z-z);
   if(d<best){best=d;nearest={index,site,x,z}}
 }
 sites.forEach(([x,z,i],k)=>check(x,z,i,k));
 data.lots.forEach((b,i)=>{if(b)check(...positions[i],8+b[0],-1)});
 word=nearest?.index??(air()?17:s.mounted?7:6);
}
// Original example sentences, fallback narration synthesized locally with SVOX Pico.
const audioPath=i=>"./speech/"+i+".mp3";
let clip=null,soundId=0;
function silence(){
 soundId++;window.speechSynthesis?.cancel();
 if(clip){clip.pause();clip=null;}
}
function speak(i){
 if(!voice)return;
 silence();
 const id=soundId;
 const fallback=()=>{
   if(id!==soundId||!voice)return;
   clip=new Audio(audioPath(i));clip.play().catch(()=>{if(id===soundId)toast(t("اضغط Deutsch لإعادة الصوت","Tap Deutsch to replay","Zum Anhören Deutsch drücken"))});
 };
 const local=window.speechSynthesis?.getVoices().find(v=>v.localService&&v.lang.startsWith("de"));
 if(!local)return fallback();
 const u=new SpeechSynthesisUtterance(words[i]?words[i][0]+". "+words[i][3]:[...orders,...calls,...cries,...journeys][i-words.length][0]);
 u.voice=local;u.lang="de-DE";u.rate=.84;u.onerror=fallback;speechSynthesis.speak(u);
}
function lesson(i,collect=false){
 const [name,,,line,a,e]=words[i],j=nearest?.site??-1;
 if(collect&&j>=12&&!raid)return card(j-12);
 if(!data.known.includes(i)){data.known.push(i);earn([1,1,1])}

 let story=collect&&j>=8&&j<12?province(j-8):"";
 if(collect&&j>=5&&j<=7){
   const active=jobs[j-5],done=data.quests.includes(j);
   story=`<div class="speaker"><i style="background-position:${(j-5)*50}% center"></i><div><b>${names[j]}</b> · <span lang="de" dir="ltr">${stories[j-5][0]}</span><br>${stories[j-5][1]}</div></div><p>${names[j]} · ${t("استكشف","Visit","Erkunde")} ${active.map(n=>names[n]).join(" + ")}</p>${done?"✓":btn("claim",t("استلم المكافأة","Claim","Abholen")+" "+bag([8,8,4]),true,!active.every(n=>data.visits.includes(n)))}`;
 }
 show("lesson",`<small>${meaning(i)}</small><p class="letter" dir="ltr" lang="de">${name}</p>
 <h2 dir="ltr" lang="de">${line}</h2><p>${t(a,e,"")}</p>${story}
 ${collect&&j>=0&&j<12?btn("gather",air()?t("اهبط أولًا","Land first","Zuerst landen"):Date.now()<data.spent[j]?t("بيتجدّد خلال دقيقة","Refills in one minute","In einer Minute wieder bereit"):t("اجمع","Gather","Sammeln")+" "+bag(rewards[j]),true,!!air()||Date.now()<data.spent[j]):""}
 <div class="row">${btn("say"+i,"▷ Deutsch")}${back()}</div>`);speak(i);
}
function journal(){
 show("journal",`<h2>${t("دفتر الرحلة","Journal","Reisebuch")} · ${data.known.length}/${words.length}</h2>
 <div class="row">${back()}${btn("nav",t("الوجهات","Destinations","Ziele"))}</div>
 ${data.known.map(i=>`<div class="entry">${btn("read"+i,words[i][0])} ${meaning(i)}</div>`).join("")}`);
}
function nav(){
 show("nav",`<h2>${t("حدد وجهتك","Set waypoint","Ziel wählen")}</h2><p>${instructions}</p>
 ${data.quests.includes(7)&&!raid?`<h3>${t("سفر سريع","Fast travel","Schnellreise")}</h3><div class="grid">${[1,2,3,4].map(i=>btn("warp"+i,names[i],true)).join("")}</div>`:""}
 <div class="grid">${sites.map(([x,z],i)=>btn("to"+i,`${names[i]} ${data.visits.includes(i)?"✓":""}<br>${Math.round(Math.hypot(x-s.x,z-s.z))} m`,i===destination)).join("")}</div><div class="row">${back()}</div>`);
}
const dragons=companions(t);
let siege=-1,shield=100,cruise=false;
const purse=()=>`🪙 ${data.gold} · ${bag(data.bag)}`;
const portrait=i=>`<i class="wyrm" style="background-position:${i%2*100}% ${i>1?100:0}%"></i>`;
const endow=()=>{data.gold+=6;data.chapter++;earn([3,3,2])};
function saga(){
 const i=data.chapter,o=orders[i],done=o&&o[4](data);
 show("saga",`<div class="row">${back()}<b>${purse()}</b></div>
 <div class="order">${portrait(data.breed)}<div><small>${dragons[data.breed][0]} · ${Math.min(i+1,orders.length)} / ${orders.length}</small>
 ${o?`<h2 dir="ltr" lang="de">${o[0]}</h2>
 <details><summary>${t("المعنى","Hint","Hinweis")}</summary>${t(o[1],o[2],o[0])}</details>`:`<h2>${t("اتّحدت الممالك!","The realms stand united!","Das Reich ist vereint!")}</h2>`}</div></div>
 ${o?`<div class="row">${btn("say"+(words.length+i),"▷ Deutsch")}${done?btn("reward","✓ +6 🪙 "+bag([3,3,2]),true):o[3]>=0?btn("fly"+o[3],"➤ "+names[o[3]],true,raid||!s.mounted):o[3]===-2?"":btn(o[3]===-1?"build":"raid",o[3]===-1?$("build").textContent:$("raid").textContent,true,raid)}</div>`:""}
 <h3>${t("التنانين","Dragons","Drachen")}</h3><div class="brood">${dragons.map(([n,e],j)=>btn("breed"+j,portrait(j)+`<b>${n} ${j===data.breed?"✓":""}</b><br>${j&&!data.levels[j-1]?"🔒 "+names[7+j]:e}`,false,raid||j>0&&!data.levels[j-1])).join("")}</div>
 <h3>${t("سوق القوافل","Caravan exchange","Karawanenmarkt")}</h3>
 <div class="row">${btn("sell","🌾 3 → 🪙 5",false,data.bag[2]<3)}${btn("wood","🪙 4 → 🪵 5",false,data.gold<4)}${btn("stone","🪙 4 → ◆ 5",false,data.gold<4)}</div>
 <p>${t("اركب تنينك للرحلة التلقائية. حرّكه لإلغاء الرحلة. افتح الكلمة عند الوصول.","Mount to fly automatically. Steer to cancel. Open the word on arrival.","Aufsteigen für den Autoflug. Lenken zum Abbrechen. Öffne am Ziel das Wort.")}</p>
 <div class="grid">${ports.map((_,j)=>btn("fly"+(8+j),names[j+8]+" · "+data.levels[j]+"/2",false,raid||!s.mounted)).join("")}</div>${back()}`);
}
function province(j){
 const lv=data.levels[j],price=lv?[10,9,4]:[5,4,1],fee=lv?10:4;
 const line=j===3?t("مرفأ صيد · غذاء وذهب","Fishing harbour · food and gold","Fischereihafen · Nahrung und Gold"):
 [t("قرية الحطابين · خشب","Logging village · wood","Holzfällerdorf · Holz"),t("حصن الرماد · حجر","Ash fortress · stone","Ascheburg · Stein"),t("مدينة الجليد · ذهب","Ice city · gold","Eisstadt · Gold")][j];
 return `<div class="order">${portrait((j+1)%4)}<div>${names[j+8]} · ${lv}/2<br>${line}<br>${purse()}</div></div>
 ${!data.free[j]?btn("fight",t("حرّر المنطقة · استهدف بالزر العلوي واضرب","Liberate · tap target and attack","Befreien · Ziel antippen und angreifen"),true,raid||air()):lv===2?"✓":btn("restore",t("تشييد","Build","Bauen")+" "+bag(price)+" 🪙 "+fee,true,raid||air()||!afford(price)||data.gold<fee)}`;
}
let signal=-1,expires=0,boost=0;
function sendCall(i){
 signal=i;expires=now+7;refresh();
 speak(words.length+orders.length+i);
}
function heed(i){
 if(signal!==i||now>expires)return;
 signal=-1;boost=now+5;
 shield=Math.min(100,shield+25);
 toast(t("أحسنت! قوة مضاعفة ٥ ثوانٍ","Great! Double power for 5s","Stark! Doppelte Kraft für 5s"));
}
function challenge(j){
 siege=j;raid=true;shield=100;
 const [x,z]=ports[j];
 s.enemies=Array.from({length:j+3},(_,i)=>{
   const boss=i===j+2;
   return {x:x+(i-j/2-1)*4,z:z-9,tx:s.x,tz:s.z,hp:(boss?135:61)+25*j,boss,hit:0};
 });
 enter();faceTarget();sendCall(j===1&&s.mounted?1:0);
}
function skirmish(){
 const [x,z]=ports[siege];
 const retreat=Math.hypot(s.x-x,s.z-z)>46||shield<=0;
 if(retreat||!s.enemies.length){
   if(!retreat){data.free[siege]=true;data.gold+=12;earn([6,5,3])}
   signal=-1;boost=0;siege=-1;raid=false;s.enemies=[];
   toast(retreat?t("انسحاب · تقدر تحاول تاني","Retreat · try again","Rückzug · versuch es erneut"):t("تحررت! افتح الكلمة للبناء","Free! Open the word to rebuild","Befreit! Wort zum Aufbau öffnen"));return;
 }
 if(signal===1&&s.y>7){heed(1);sendCall(2)}
 if(signal===2&&!air())heed(2);
 if(now>expires)signal=-1;
 for(const e of s.enemies){
   const d=distance(s,e),step=dt*(e.boss?2.6:3.6)*(data.breed===3?.48:1);
   e.tx=s.x;e.tz=s.z;e.hit-=dt;
   if(d>2){e.x+=(s.x-e.x)*step/d;e.z+=(s.z-e.z)*step/d}
   if(e.hit<=0&&d<(e.boss?18:3)){
     e.hit=1.7;shield=Math.max(0,shield-(e.boss?10:5));
     s.bolt=.24;s.from.set(e.x,3.7,e.z);s.to.set(s.x,s.y+1,s.z);
   }
 }
}
function council(a,i){
 const j=(nearest?.site??0)-8;
 if(a==="saga"){saga();if(orders[data.chapter])speak(words.length+data.chapter)}
 if(a==="reward"&&orders[data.chapter]?.[4](data)){endow();council("saga")}
 if(a==="sell"&&pay([0,0,3])){data.sold=true;data.gold+=5;save();saga()}
 if(["wood","stone"].includes(a)&&data.gold>=4){data.gold-=4;earn(a==="wood"?[5,0,0]:[0,5,0]);saga()}
 if(raid)return;
 if(a.startsWith("breed")&&dragons[i]&&(!i||data.levels[i-1])){data.breed=s.breed=i;save();saga()}
 if(a.startsWith("fly")&&s.mounted&&sites[i]){destination=i;enter();faceTarget();cruise=true}
 if(j<0||j>3||air())return;
 if(a==="fight"&&!data.free[j])challenge(j);
 if(a==="restore"&&data.free[j]&&data.levels[j]<2){
   const upgrade=data.levels[j],fee=upgrade?10:4;
   if(data.gold>=fee&&pay(upgrade?[10,9,4]:[5,4,1])){
     data.gold-=fee;data.levels[j]++;save();updateTown();enter();toast(names[j+8]+" ★ "+data.levels[j]);
   }
 }
}

function action(a){
 if(s.mode!=="play")return;
 cruise=false;
 const y=ground(s.x,s.z);
 if(a==="mount"){
   if(air())return toast(t("اهبط أولًا","Land first","Zuerst landen"));
   if(!s.mounted){
     if(distance(s,s.dragon)>6.8){s.dragon={x:s.x,y,z:s.z,heading:s.heading};toast(t("وصل التنين","Dragon summoned","Drache gerufen"));return}
     Object.assign(s,s.dragon);s.mounted=true;
   }else{
     const spots=[0,2,-1,1].map(i=>({x:s.x+5.95*cos(s.heading+i*pi/2),z:s.z+5.95*sin(s.heading+i*pi/2)}));
     const spot=spots.find(u=>!s.blocks.some(b=>distance(u,b)<b.r)&&ground(u.x,u.z)>.5);
     if(!spot)return toast(t("جرّب مكان أوسع","Find open ground","Mehr Platz nötig"));
     s.dragon={x:s.x,y,z:s.z,heading:s.heading};s.mounted=false;
     Object.assign(s,spot,{y:ground(spot.x,spot.z)});
   }
   s.speed=0;
 }
 if(a==="land"&&s.mounted){
   if(air()&&(y<.5||s.blocks.some(b=>distance(b,s)<b.r)))return toast(t("اختار أرض فاضية","Find open ground","Freie Fläche suchen"));
   s.y=air()?y:y+8;s.speed=0;
 }
 if(a==="attack"&&cool<=0){
   cool=s.mounted?(data.relic===2?.45:.66):.49;s.fx=.46;
   const f=new V(sin(s.heading),0,-cos(s.heading)),range=s.mounted?24:4.6;
   s.aim.set(s.x+f.x*range,s.y+1,s.z+f.z*range);
   const strength=data.lots.reduce((v,b)=>v+(b?.[0]===3?b[1]:0),0);
   let first=true;
   for(const e of s.enemies){
     const dir=new V(e.x-s.x,0,e.z-s.z),d=dir.length();
     if(Math.hypot(d,s.y-ground(e.x,e.z))>range||d>2&&dir.normalize().dot(f)<(s.mounted?.65:.1))continue;
     heed(0);
     e.hp-=(boost>now?2:1)*(s.mounted?(36+strength*9)*(data.breed===2?2:1):48+strength*12);
     if(first)s.aim.set(e.x,ground(e.x,e.z)+1,e.z);
     first=false;
   }
   if(first&&!raid&&nearest&&cool>0){toast(words[word][0]+(lang==="de"?"":" · "+meaning(word)));speak(word)}
 }
 refresh();
}
function faceTarget(){
 const [x,z]=sites[destination];
 const target=raid?s.enemies.slice().sort((a,b)=>distance(s,a)-distance(s,b))[0]:{x,z};
 if(!target)return;
 s.heading=Math.atan2(target.x-s.x,s.z-target.z);
 s.orbit=0;s.pitch=0;
}
function invade(){
 raid=true;guardTimer=0;s.enemies=[];towerTimers=[];
 const n=Math.min(14,4+data.wave),angle=(data.wave%4)*pi/2;
 for(let i=0;i<n;i++){
   const a=angle+(i%5-2)*.34,r=53+i*2.3;
   s.enemies.push({x:sin(a)*r,z:cos(a)*r,tx:0,tz:-7,hit:0,hp:65+data.wave*5+(i===n-1?70:0),boss:i===n-1});
 }
 enter();faceTarget();toast(t("احمِ القلعة","Protect the keep","Verteidige die Burg"));
}
function battle(){
 s.enemies=s.enemies.filter(e=>e.hp>0);
 if(siege>=0)return skirmish();
 if(!s.enemies.length||data.health<=0){
   const won=data.health>0;raid=false;s.enemies=[];
   if(won){data.wave++;data.gold+=10;earn([6,7,4])}else{data.health=Math.ceil(hp()/2);save()}
   toast(won?t("انتصار!","Victory!","Sieg!"):t("سقطت القلعة. تحصيناتك باقية.","Keep lost. Buildings retained.","Burg gefallen. Gebäude bleiben."));return;
 }
 if(data.quests.includes(6)&&guardTimer<=now){
   const e=s.enemies.find(e=>Math.hypot(e.x,e.z+7)<29);
   if(e){guardTimer=now+1.25;e.hp-=32;s.bolt=.26;s.from.set(7,3.5,11);s.to.set(e.x,ground(e.x,e.z)+1,e.z)}
 }
 for(const e of s.enemies){
   const d=distance(e,{x:0,z:-7});let speed=e.boss?2.35:3.16;
   if(data.breed===3)speed*=.55;
   for(const b of s.blocks.slice(1))if(distance(b,e)<b.r+1)speed*=.56;
   data.lots.forEach((b,i)=>{
     if(b?.[0]!==2)return;
     const [x,z]=positions[i];if(Math.hypot(e.x-x,e.z-z)<7){speed*=.4;e.hp-=dt*b[1]*5}
   });
   e.hit-=dt;
   if(d>8){e.x-=speed*dt*e.x/d;e.z-=speed*dt*(e.z+7)/d}
   else if(e.hit<=0){data.health=Math.max(0,data.health-(e.boss?9:4));e.hit=1.65}
 }
 data.lots.forEach((b,i)=>{
   if(b?.[0]!==1||towerTimers[i]>now)return;
   const [x,z]=positions[i],e=s.enemies.filter(e=>e.hp>0&&Math.hypot(e.x-x,e.z-z)<20+5*b[1]).sort((a,b)=>a.hp-b.hp)[0];
   if(!e)return;
   e.hp-=16+8*b[1];towerTimers[i]=now+1.05;s.bolt=.19;s.from.set(x,7+1.5*b[1],z);s.to.set(e.x,ground(e.x,e.z)+1,e.z);
 });
}

function refresh(){
 $("atlas").textContent="✦ "+isleTitle;$("atlas").disabled=raid;
 $("storm").textContent="ϟ "+t("العاصفة","Storm","Sturm");$("storm").disabled=raid;
 $("saga").textContent="♛ "+t("العهد","Saga","Saga")+(orders[data.chapter]?.[4](data)?" ✓":"");
 $("realm").textContent="♜ "+data.name;
 $("stock").textContent=bag(data.bag);
 const [x,z]=sites[destination],r=Math.round(Math.hypot(s.x-x,s.z-z)),dir=Math.atan2(x-s.x,s.z-z)-s.heading;
 $("target").innerHTML=`<span style="display:inline-block;transform:rotate(${dir}rad)">↑</span> ${names[destination]} · ${r} m`;
 if(s.rune)$("target").textContent="▷ "+t("دليل الأبراج","Spire hint","Runenhilfe")+" "+s.rune.count+"/3";
 if(raid)$("target").textContent=t("واجه أقرب عدو","Face nearest foe","Gegner anvisieren");
 $("status").textContent=`${siege>=0?"🛡 "+shield:"♥ "+data.health+"/"+hp()}　${raid?"⚔ "+s.enemies.length:(air()?Math.round(s.y-ground(s.x,s.z))+" m":s.mounted?t("على الأرض","Ground","Boden"):t("فارس","Rider","Ritter"))}`;
 $("learn").textContent=signal>=0?"▷ "+calls[signal][0]+" · "+Math.ceil(expires-now):"▷ "+words[word][0]+(lang==="de"?"":" · "+meaning(word));
 $("mount").textContent=s.mounted?t("انزل","Dismount","Absteigen"):distance(s,s.dragon)>6.8?t("نادِ","Call","Rufen"):t("اركب","Ride","Reiten");
 $("land").textContent=air()?t("اهبط","Land","Landen"):t("طير","Fly","Fliegen");
 $("attack").textContent=s.mounted?t("نار","Fire","Feuer"):t("سيف","Sword","Schwert");
 if(nearest?.site>=12&&!raid)$("learn").textContent="✦ "+names[nearest.site];
 if(s.rune)$("learn").textContent="▷ "+journeys[s.rune.island*6+3][0];
 for(const id of ["land","rise","lower"])$(id).disabled=!s.mounted;
 $("mount").disabled=!!air();$("build").disabled=raid;$("raid").disabled=raid;
 $("raid").textContent="⚔ "+t("غارة","Raid","Angriff")+" "+(data.wave+1);
 const scale=Math.hypot(s.x,s.z)>235||destination>=12?.267:.47;
 const c=$("map").getContext("2d");c.clearRect(0,0,260,260);c.fillStyle="#0c253ae0";c.fillRect(0,0,260,260);
 function dot(x,z,r,color){
   c.beginPath();c.arc(x*scale+130,z*scale+130,r,0,2*pi);c.fillStyle=color;c.fill();
 }
 dot(0,0,228*scale,"#49634b");dot(0,0,40*scale,"#796d46");
 for(const [a,b] of islands)dot(a,b,64*scale,"#5f805d");
 if(s.rune){
   const [a,b]=islands[s.rune.island];
   spires.forEach(([u,v],i)=>dot(a+u,b+v,5,s.rune.hint&&s.rune.next===i?"#ffd452":"#abedff"));
 }
 for(let z=-210;z<210;z+=5)for(const sign of [-1,1])dot(sign*channel(z),z,4,"#316882");
 sites.forEach(([x,z],i)=>dot(x,z,i===destination?9:5,i===destination?"#ffdc65":"#d4edef"));
 data.lots.forEach((b,i)=>{if(b)dot(...positions[i],4,"#fff0b7")});
 s.enemies.forEach(e=>dot(e.x,e.z,6,"#ff4545"));
 if(!s.mounted)dot(s.dragon.x,s.dragon.z,6,"#7ae2ed");
 c.save();c.translate(130+s.x*scale,130+s.z*scale);c.rotate(s.heading);c.fillStyle="white";c.beginPath();c.moveTo(0,-14);c.lineTo(-8,8);c.lineTo(8,8);c.fill();c.restore();
}
function update(){
 const down=(...a)=>a.some(k=>keys.has(k))?1:0;
 const turn=clamp(stick.x+down("KeyD","ArrowRight")-down("KeyA","ArrowLeft"),-1,1);
 let dir=clamp(stick.y+down("KeyW","ArrowUp")-down("KeyS","ArrowDown"),-1,1);
 let lift=down("KeyQ","rise")-down("KeyE","lower");
 if(turn||dir||lift)cruise=false;
 if(cruise){
   const [tx,tz]=sites[destination];
   faceTarget();
   if(Math.hypot(tx-s.x,tz-s.z)<1.6){
     Object.assign(s,{x:tx,z:tz,y:ground(tx,tz),speed:0});
     // Frame the waterfront or the city as the rider touches down.
     if(destination>=8)s.heading=destination===11?-2.62:0;
     cruise=false;
     scan();lesson(word,true);return;
   }
   if(s.y<33)lift=1;
   if(s.y>29)dir=1;
 }
 s.heading+=turn*dt*(s.mounted?2:2.8);s.bank+=(turn-s.bank)*(1-Math.exp(-dt*6));
 let speed=(s.mounted?(air()?(data.quests.includes(5)?26:19)*(data.breed===0?1.18:1)*(data.relic===1?1.25:1):6):5)*dir*(down("ShiftLeft")?1.6:1);
 if(cruise&&destination>=12){
   const [gx,gz]=sites[destination];
   if(Math.hypot(gx-s.x,gz-s.z)>31)speed*=2.2;
 }
 s.speed+=(speed-s.speed)*(1-Math.exp(-dt*8));
 const x=s.x+sin(s.heading)*s.speed*dt,z=s.z-cos(s.heading)*s.speed*dt;
 const floor=ground(x,z),flying=air()||s.mounted&&lift>0;
 const y=flying?Math.min(47,Math.max(floor,1.12,s.y+lift*dt*10)):floor;
 const blocked=s.blocks.some(b=>Math.hypot(x-b.x,z-b.z)<b.r&&y<b.h);
 if(!blocked&&Math.hypot(x,z)<467&&(flying||floor>.52)){
   s.x=x;s.z=z;s.y=y;
 }else{
   s.speed=0;
   if(s.mounted&&lift>0)s.y=Math.min(47,s.y+lift*dt*10);
 }
 if(!pointed)s.orbit*=Math.exp(-dt*4);
 s.fx=Math.max(0,s.fx-dt);cool-=dt;s.bolt-=dt;
 if(down("KeyF","Space","attack"))action("attack");
 if(s.rune)checkRune();
 if(raid)battle();
 production+=dt;
 if(production>=30){
   production=0;const [forest,ash,ice,dock]=data.levels,inc=[2*forest,2*ash,2*dock];
   const trade=data.towns.map(v=>exportsOf(v.tiles)).filter(v=>v.active);
   for(const {goods} of trade)goods.forEach((n,k)=>inc[k]+=n);
   data.gold+=trade.length*(trade.length>1?3:1)+ice*3+dock+(data.relic===3?3:0);if(trade.length||ice||dock||data.relic===3)save();
   for(const b of data.lots)if(b&&[0,4,5].includes(b[0]))inc[b[0]===0?2:b[0]-4]+=2*b[1];
   if(inc.some(Boolean)){earn(inc);toast("+ "+bag(inc))}
 }
 syncClock+=dt;if(syncClock>.13){syncClock=0;scan();refresh()}
}
const skyTitle=t("عرش العاصفة","Storm Throne","Sturmthron");
const voiceIndex=words.length+orders.length+calls.length;
let fight=null,hint=false;
const skyHUD=$("duel");
function relics(){
 if(!data.wins)return "";
 const choices=[t("الريح · سرعة الطيران +٢٥٪","Wind · +25% flight","Wind · +25% Flugtempo"),
 t("الجمر · نار كل ٠٫٤٥ ثانية","Ember · fire every 0.45 s","Glut · Feuer alle 0,45 s"),
 t("التاج · ٣ ذهب كل ٣٠ ثانية","Crown · 3 gold per 30 s","Krone · 3 Gold je 30 s")];
 return `<h3>${t("اختار أثر واحد للمملكة","Equip one realm relic","Ein Reichsrelikt wählen")}</h3>
 <div class="grid">${choices.map((label,i)=>btn("relic"+(i+1),(data.relic===i+1?"✓ ":"")+label,data.relic===i+1)).join("")}</div>`;
}
function briefing(){
 if(raid)return;
 const kit=loadout(data);
 show("brief",`<small>DRACHENREICH　✦　VOLTAR</small><h1>${skyTitle}</h1>
 <p>${t("فولتار بيحاصر قوافل النهر. نفّذ اتجاهات الألماني بالترتيب قبل البرق. اضغط الجملة للترجمة. تقدر تعيد الحركة قبل انتهاء الوقت.","Voltar hunts the river caravans. Enter each German direction in order before lightning strikes. Tap the sentence for a hint. Re-enter to correct.","Voltar jagt die Flusskarawanen. Gib die Richtungen vor dem Blitz der Reihe nach ein. Tippe für Hilfe. Erneute Eingabe korrigiert.")}</p>
 <p>${t("بعد التفادي اختار نار أو علاج. ٣ مراوغات بتشحن ضربة ثلاثية. الحدّاد والأبراج بيزوّدوا الضرر والأسوار بتقوّي درعك.","After dodging, fire or heal. Three dodges charge triple damage. Forges and towers add damage. Walls add armour.","Nach dem Ausweichen feuern oder heilen. Dreimal ausweichen lädt den Dreifachschlag. Schmieden und Türme stärken Angriffe, Mauern den Schutz.")}</p>
 <b dir="ltr">${dragons[data.breed][0]}　🛡 ${kit.armor}　⚔ ${kit.power}+${kit.support}　✚ ${kit.repair}</b>
 <div class="row">${btn("normal",t("ابدأ المواجهة","Challenge","Kampf"),true)}${btn("elite",t("النخبة","Elite","Elite")+(data.wins?"":" 🔒"),false,!data.wins)}</div>
 ${relics()}<div class="row">${back()}<span>♛ ${data.wins}　★ ${data.best}</span></div>`,"intro tempest");
}
function renderDuel(){
 const f=fight,warn=f.mode==="warn",open=f.mode==="open",c=cries[f.cue];
 $("throne").textContent=`VOLTAR　${["I","II","III"][f.phase-1]}　${f.boss} / ${f.total}`;
 $("foe").style.width=100*f.boss/f.total+"%";
 $("shield").textContent=`🛡 ${f.hp}　${"◆".repeat(f.charge)}${"◇".repeat(3-f.charge)}　×${f.chain}`;
 $("call").textContent=warn?"▷ "+c[0]:open?t("اضرب أو اتعافى","Fire or heal","Feuern oder heilen"):f.mode==="strike"?f.chain?"✓":"−"+((f.hard?32:21)+3*f.phase):f.heal?"✚":"⚡";
 $("cue").textContent=warn?(hint?t(c[1],c[2],paths[f.cue].map(i=>arrows[i]).join(" "))+"　":"")+paths[f.cue].map((_,i)=>arrows[f.steps[i]]||"·").join(" "):"";
 $("maneuver").hidden=!warn;$("counter").hidden=!open;
 $("burst").disabled=f.charge<3;$("heal").disabled=f.hp>=f.armor;
}
function duelEvent(event){
 if(!event)return;
 sound(event,voice);
 if(event==="warn"){hint=false;speak(voiceIndex+fight.cue)}
 if(event==="win"||event==="loss"){
   silence();skyHUD.hidden=true;
   const won=event==="win",f=fight,value=f.hard?32:14;
   if(won){data.gold+=value;data.wins++;data.best=Math.max(data.best,Math.round(1000*f.perfect/f.turn)+f.hp+(f.hard?500:0));save()}
   show("verdict",`<small>VOLTAR　/　${skyTitle}</small>
    <h2>${won?t("الطريق آمن!","The route is safe!","Der Weg ist frei!"):t("انسحبت القافلة","The caravan withdrew","Die Karawane floh")}</h2>
    <p>${t("مراوغات ناجحة","Dodges","Ausgewichen")}　${f.perfect}/${f.turn}　${won?"🪙 +"+value:""}</p>
    <div class="row">${btn("storm",won?t("اختار أثر","Choose relic","Relikt wählen"):t("جولة جديدة","New run","Neue Runde"),true)}${back()}</div>`);
   fight=null;return;
 }
 renderDuel();
}
function duelPause(){
 silence();skyHUD.hidden=true;
 show("break",`<h2>${skyTitle}</h2><div class="row">${btn("resume",t("كمّل","Resume","Weiter"),true)}${btn("retreat",t("انسحاب","Withdraw","Rückzug"))}</div>`);
}
function duelAction(a){
 if(a==="storm"){briefing();return}
 if(s.mode==="brief"&&data.wins&&/^relic[123]$/.test(a)){
   s.relic=data.relic=Number(a.at(-1));save();briefing();return;
 }
 if(s.mode==="brief"&&(a==="normal"||a==="elite"&&data.wins)){
   fight=duel(data,a==="elite");
   $("fire").textContent=t("نار","Fire","Feuer")+" · F";$("heal").textContent=t("علاج","Heal","Heilen")+" · H";
   $("burst").textContent=t("غضب","Fury","Wut")+" ×3 · X";
   panel.hidden=true;skyHUD.hidden=false;s.mode="duel";duelEvent("warn");return;
 }
 if(s.mode==="break"){
   if(a==="retreat"){fight=null;enter()}
   if(a==="resume"){panel.hidden=true;skyHUD.hidden=false;s.mode="duel";if(fight.mode==="warn")speak(voiceIndex+fight.cue)}
   return;
 }
 if(s.mode!=="duel")return;
 if(a==="hold")return duelPause();
 if(a==="call"&&fight.mode==="warn"){hint=true;speak(voiceIndex+fight.cue);renderDuel();return}
 duelEvent(command(fight,a.startsWith("dir")?Number(a.slice(3)):a));
}


function animate(ms){
 dt=Math.min(.094,(ms-last)*.001);last=ms;
 if(s.mode==="duel"){
   duelEvent(step(fight,dt));
   if(fight){$("timer").style.width=100*fight.left/fight.span+"%";view.duel(fight,data.breed)}
 }
 if(["play","build","design"].includes(s.mode)){
   now+=dt;if(s.mode==="play")update();
   view.draw(s,now,dt);
 }
 requestAnimationFrame(animate);
}
function raidMenu(){
 show("defend",`<h2>${t("دافع عن مملكتك","Defend the realm","Burg verteidigen")}</h2>
 <p>${t("الغزاة بيتحركوا نحو القلعة. واجههم بالنار أو بالسيف. الأبراج تضرب تلقائيًا، والأسوار تبطّئ الغزاة وتؤذيهم.","Raiders advance on the castle. Use fire or sword. Towers fire automatically and walls slow and damage raiders.","Angreifer ziehen zur Burg. Türme schießen automatisch. Mauern bremsen und verletzen sie.")}</p>
 <p>♥ ${data.health} / ${hp()}　 ⚔ ${Math.min(14,data.wave+4)}　 ${["↓ S","→ E","↑ N","← W"][data.wave%4]}</p>
 <div class="row">${btn("invade",t("ابدأ الدفاع","Call wave","Angriff starten"),true)}${back()}</div>`);
}
document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b||b.disabled)return;
 const a=b.dataset.do||b.id,i=Number(a.replace(/^[a-z]+/,""));
 if(a==="storm"||["duel","brief","break"].includes(s.mode)&&a!=="back")return duelAction(a);
 if(a==="target"&&s.rune){s.rune.hint=true;orientRune();speak(voyageIndex+s.rune.island*6+3);return}
 if(a==="home"){s.rune=null;destination=0}
 if(/^(atlas|island|design|finish|runes|dock|tool|place|rotate|undo)/.test(a))return chart(a,i);
 council(a,i);
 if(a==="enter"){
   data.name=$("name").value.trim().slice(0,24)||"Falkenstein";save();enter();toast(saved?instructions.slice(0,instructions.indexOf(".")+1):"⚠ Storage");return;
 }
 if(a==="intro"||a==="realm"){if(!data.name||s.mode==="play"||s.mode==="pause")intro()}
 if(a==="back")enter();
 if(a==="rise"&&s.mounted){cruise=false;s.y=Math.min(47,s.y+1.2)}
 if(a==="lower"&&air()){cruise=false;s.y=Math.max(ground(s.x,s.z),1.12,...s.blocks.filter(b=>distance(b,s)<b.r).map(b=>b.h),s.y-1.2)}
 if(a==="help"||a==="pause")help();
 if(a==="voice"){silence();voice=!voice;help()}
 if(a==="home"){Object.assign(s,{mounted:true,x:0,y:2,z:21,heading:0});enter()}
 if(a==="build"&&!raid){const i=islandAt(s.x,s.z);if(i>=0)card(i);else town()}
 if(a.startsWith("lot")){plot=i;town()}
 if(a.startsWith("buy"))construct(i);
 if(a==="upgrade")construct(data.lots[plot][0]);
 if(a==="remove")show("remove",`<h2>${t("إزالة المبنى بدون استرداد الموارد؟","Remove without refund?","Ohne Erstattung entfernen?")}</h2><div class="row">${btn("delete",t("إزالة","Remove","Entfernen"))}${btn("build",t("إلغاء","Cancel","Abbrechen"))}</div>`);
 if(a==="delete"){data.lots[plot]=null;data.health=Math.min(data.health,hp());save();updateTown();town()}
 if(a==="repair"&&pay([0,2,0])){data.health=Math.min(hp(),data.health+35);save();town()}
 if(a==="book")journal();
 if(a==="target"&&raid)faceTarget();else if(["target","nav"].includes(a))nav();
 if(a.startsWith("to")){destination=i;enter();faceTarget()}
 if(a==="learn"&&s.rune){speak(voyageIndex+s.rune.island*6+3);return}
 if(a==="learn"){
   if(signal>=0){speak(words.length+orders.length+signal);toast(t(calls[signal][1],calls[signal][2],calls[signal][0]))}
   else{scan();lesson(word,true)}
 }
 if(a.startsWith("read"))lesson(i);
 if(a.startsWith("say"))speak(i);
 if(a==="gather"&&nearest?.site>=0&&!air()){
   const n=nearest.site;if(Date.now()<data.spent[n])return;
   data.spent[n]=Date.now()+60000;if(!data.visits.includes(n))data.visits.push(n);
   if(n===1&&!data.known.includes(5))data.known.push(5);
   const loot=rewards[n].map(x=>x*(data.breed===1?2:1));data.gold+=2;earn(loot);enter();toast("+ "+bag(loot)+" +2 🪙");
 }
 if(a.startsWith("warp")&&!raid&&data.quests.includes(7)&&i>=1&&i<=4){
   const [x,z]=sites[i];destination=i;
   Object.assign(s,{x,z,y:ground(x,z)+6,mounted:true,heading:Math.atan2(-x,z)});enter();
 }
 if(a==="claim"&&nearest?.site>=5&&nearest.site<=7&&!data.quests.includes(nearest.site)&&jobs[nearest.site-5].every(n=>data.visits.includes(n))){
   data.quests.push(nearest.site);earn([8,8,4]);enter();toast("+ "+bag([8,8,4]));
 }
 if(a==="raid"&&!raid)raidMenu();
 if(a==="invade")invade();
 if(["land","mount","attack"].includes(a))action(a);
});
document.onkeydown=e=>{
 if(s.mode==="design"){
   const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.code];
   if(delta){e.preventDefault();s.tile=clamp(s.tile+delta,0,48);syncDesign()}
   if(e.code==="Space"){e.preventDefault();edit("place")}
   if(e.code==="Escape")card(s.land);
   return;
 }
 if(s.mode==="duel"){
   const action={ArrowLeft:"dir0",ArrowRight:"dir1",ArrowUp:"dir2",ArrowDown:"dir3",KeyA:"dir0",KeyD:"dir1",KeyW:"dir2",KeyS:"dir3",KeyH:"heal",KeyF:"fire",KeyX:"burst",Escape:"hold",KeyG:"call"}[e.code];
   if(action){e.preventDefault();if(!e.repeat)duelAction(action)}
   return;
 }
 if(s.mode!=="play"){if(e.key==="Enter"&&e.target.id==="name")panel.querySelector("button").click();return}
 if(e.key==="Escape")return help();
 if(e.code==="Space"||e.key.startsWith("Arrow"))e.preventDefault();
 keys.add(e.code);
 if(!e.repeat){
   if(e.code==="KeyR")action("mount");if(e.code==="KeyL")action("land");
   if(e.code==="KeyB"&&!raid)town();if(e.code==="KeyG")$("learn").click();
 }
};
document.onkeyup=e=>keys.delete(e.code);
window.onblur=()=>{keys.clear();pointed=false;stick.x=stick.y=0;if(s.mode==="duel")duelPause();else if(s.mode==="play")help()};
const pad=$("stick");
function move(e){
 const r=pad.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
 const n=Math.max(r.width*.34,Math.hypot(x,y));
 stick.x=x/n;stick.y=-y/n;pad.firstChild.style.translate=`${stick.x*r.width*.32}px ${-stick.y*r.width*.32}px`;
}
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);move(e)};
pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))move(e)};
pad.onlostpointercapture=()=>{stick.x=stick.y=0;pad.firstChild.style.translate="0 0"};
for(const id of ["rise","lower","attack"]){
 $(id).onpointerdown=e=>{if(!$(id).disabled){$(id).setPointerCapture(e.pointerId);keys.add(id);if(id==="attack")action(id)}};
 $(id).onlostpointercapture=()=>keys.delete(id);
}
canvas.onpointerdown=e=>{
 if(s.mode==="design"){
   const id=view.pick(e.clientX,e.clientY,s.land);
   if(id!==null){s.tile=id;syncDesign()}
   return;
 }
 canvas.setPointerCapture(e.pointerId);pointed=true};
canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){
   s.orbit+=e.movementX*.008;s.pitch=clamp(s.pitch+e.movementY*.004,-.19,.74);
 }};
canvas.onlostpointercapture=()=>{pointed=false};
canvas.onwheel=e=>s.zoom=clamp(s.zoom+e.deltaY*.001,.65,1.65);
async function boot(){
 try{
 const res=await fetch("/api/me/arcade",{cache:"no-store"});
 if(res.status===401)return location.replace("/account/?next=/arcade/krone/");
 const j=await res.json();
 if(!j.ok||!j.arcade?.open){panel.innerHTML=t("اللعبة متاحة للمشتركين في الألعاب","Available with Arcade access","Mit Arcade-Zugang verfügbar")+' · <a href="/arcade/">Arcade</a>';return}
 }catch{panel.innerHTML='<a href="">↻ Retry</a>';return}
 $("build").textContent=t("بناء","Build","Bauen");$("book").textContent=t("دفتر","Journal","Buch");
 $("pause").ariaLabel=t("إيقاف","Pause","Pause");$("rise").ariaLabel=t("ارتفاع","Climb","Höher");$("lower").ariaLabel=t("انخفاض","Descend","Sinken");
 try{view=valley(canvas)}catch(err){panel.textContent="WebGL 2 required";console.error(err);return}
 updateTown();intro();requestAnimationFrame(animate);
}
boot();
