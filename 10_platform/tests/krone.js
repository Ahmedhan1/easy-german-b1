// Local kingdom simulation. The presentation-only WebGL renderer is replaced by a frame observer.
const {chromium}=require("playwright"),assert=require("node:assert/strict");
const baseURL=process.env.BASE||"http://127.0.0.1:8788";
assert(["localhost","127.0.0.1"].includes(new URL(baseURL).hostname));
(async()=>{
 const browser=await chromium.launch();
 try{
 const p=await browser.newPage({baseURL,viewport:{width:360,height:780}});
 const errors=[];p.on("pageerror",e=>errors.push(e.message));
 let open=false;
 await p.route("**/api/me/arcade",r=>r.fulfill({json:{ok:true,arcade:{open,staff:false}}}));
 await p.route("**/krone/valley.js",async r=>{
   const res=await r.fetch();
   const src=(await res.text()).split("export function valley(")[0];
   await r.fulfill({response:res,body:src+"export function valley(){return {build(){},duel(){},draw(s){window.snap=structuredClone(s)}}}"});
 });
 await p.addInitScript(()=>{
   let next,ms=0;
   window.requestAnimationFrame=f=>{next=f;return 1};
   window.tick=(n=1)=>{for(let i=0;i<n;i++)next(ms+=50)};
 });
 const go=()=>p.goto("/arcade/krone/?lang=en");
 const ready=()=>p.waitForFunction(()=>!!document.querySelector("#name"),null,{polling:50});
 await go();await p.waitForFunction(()=>document.body.innerText.includes('Available with Arcade access'),null,{polling:50});
 open=true;await go();await ready();
 const out=await p.evaluate(()=>{
   const $=id=>document.getElementById(id);
   const press=a=>{const b=$(a)||document.querySelector('[data-do="'+a+'"]');if(!b||b.disabled)throw Error(a);b.click()};
   const ok=(yes,name)=>{if(!yes)throw Error(name)};
   function key(code,n){document.dispatchEvent(new KeyboardEvent("keydown",{code}));tick(n);document.dispatchEvent(new KeyboardEvent("keyup",{code}));tick(12)}
   const read=()=>JSON.parse(localStorage.getItem('dd.krone.save.1'));
   $("name").value="<World>";press("enter");tick();
   ok($("realm").textContent.includes("<World>")&&!$("realm").children.length,"name");
   press("learn");press("gather");ok(read().known.includes(16),"learn");
   press("learn");ok(document.querySelector('[data-do="gather"]').disabled,"cooldown");press("back");
   press("mount");tick();ok(!snap.mounted,"walk");press("attack");tick();ok(snap.fx>0,"sword");
   press("mount");press("land");tick();ok(snap.mounted&&snap.y>6,"mount");
   const start=snap.z;key("KeyW",13);ok(snap.z<start-5,"forward");key("KeyS",13);ok(Math.abs(snap.z-start)<.5,"reverse");
   key("KeyQ",35);ok(snap.y>23,"climb");key("KeyD",31);ok(Math.abs(snap.heading-3.1)<.12,"turn");
   press("land");tick();ok(snap.y===2,"landing");
   press("build");for(const i of [0,1,6]){press("lot"+i);press("buy1")}
   ok(read().lots.filter(Boolean).length===3,"placement");
   ok(document.querySelector('[data-do="upgrade"]').disabled,"insufficient funds");
   press("back");press("raid");press("invade");tick(900);
   ok(read().wave===1&&snap.enemies.length===0,"automated defence");
   press("build");press("lot0");press("upgrade");ok(read().lots[0][1]===2,"upgrade");
   press("lot1");press("remove");press("delete");ok(!read().lots[1],"remove");
   press("lot2");press("buy0");press("back");const food=read().bag[2];tick(620);
   ok(read().bag[2]>food,"farm output");
   press("target");press("to1");ok($("target").textContent.includes("Westwood"),"waypoint");
   // Navigate through real steering and altitude inputs, with no state injection.
   function travel(i,x,z){
     press("target");press("to"+i);
     key("KeyQ",90);
     document.dispatchEvent(new KeyboardEvent("keydown",{code:"KeyW"}));
     for(let j=0;j<300&&Math.hypot(snap.x-x,snap.z-z)>2.35;j++)tick();
     document.dispatchEvent(new KeyboardEvent("keyup",{code:"KeyW"}));tick(20);
     ok(Math.hypot(snap.x-x,snap.z-z)<3,"reach "+i);
     press("land");tick(4);press("learn");
   }
   for(const [i,x,z] of [[1,-55,0],[2,55,0],[3,0,-66],[4,0,67]]){
      travel(i,x,z);press("gather");ok(read().visits.includes(i),"collect "+i);
   }
   for(const [i,x,z] of [[5,-6,5],[6,7,11],[7,-4,27]]){
      travel(i,x,z);press("claim");ok(read().quests.includes(i),"complete "+i);
   }
   press("target");press("warp2");tick();ok(snap.x===55&&snap.mounted,"fast travel reward");
   press("saga");
   ok(document.querySelector('[data-do="breed1"]').disabled,"locked dragon");
   press("reward");press("reward");press("sell");press("reward");
   ok(read().chapter===3,"supply chain");
   function fly(n){
     press("fly"+n);tick(410);
     ok(snap.mode==="lesson"&&document.querySelector('[data-do="gather"]'),"arrived "+n);
   }
   fly(11);press("restore");press("saga");press("reward");
   ok(read().levels[3]===1,"port");
   function campaign(n){
     fly(n);press("fight");
     if(n===9){ok($("learn").textContent.includes("Steig"),"climb signal");key("KeyQ",14);ok($("learn").textContent.includes("Lande"),"landing signal");press("land");tick(4);ok(!$("learn").textContent.includes("Lande"),"landing bonus")}
     for(let j=0;j<18&&!read().free[n-8];j++){
       press("target");press("attack");tick(15);
     }
     ok(read().free[n-8],"free "+n);
     press("saga");press("reward");press("back");press("learn");press("restore");
     press("saga");press("reward");press("breed"+(n-7));ok(read().breed===n-7,"ride "+n);
   }
   campaign(8);press("reward");press("reward");
   campaign(9);campaign(10);
   ok(read().chapter===12,"three cities");
   press("back");tick(3400);press("saga");
   for(const n of [8,9,10,11]){
     fly(n);press("restore");press("saga");
   }
   press("reward");ok(read().chapter===13&&read().levels.every(v=>v===2),"trade alliance");
   // Voltar uses the real combat logic and a renderer double on the accelerated clock.
   press("storm");ok(document.querySelector('[data-do=elite]').disabled,"elite initially locked");
   const gold=read().gold;
   press("normal");tick(10);press("hold");tick(900);press("resume");
   press("call");ok($("cue").innerText.length>2,"translation");
   tick(1100);ok(read().wins===0&&read().gold===gold&&!$("panel").hidden,"defeat without penalty");
   const actions={
     "Flieg nach links!":[0],"Weich nach rechts aus!":[1],"Steig höher!":[2],"Tauch nach unten!":[3],
     "Links, dann nach oben!":[0,2],"Rechts, dann nach unten!":[1,3],
     "Nach oben, dann nach rechts!":[2,1],"Nach unten, dann nach links!":[3,0]
   };
   function flyBattle(level){
     press("storm");press(level);
     let dodges=0,bursts=0,healed=false;
     for(let n=0;n<3000&&$("panel").hidden;n++){
       if(!$("maneuver").hidden){
         const seq=actions[$("call").textContent.slice(2)];
         ok(seq,"German combat prompt");
         if(dodges++)for(const j of seq)press("dir"+j);
         while(!$("maneuver").hidden&&$("panel").hidden)tick();
       }else if(!$("counter").hidden){
         if(!healed){press("heal");healed=true}
         else if(!$("burst").disabled){press("burst");bursts++}
         else press("fire");
       }
       tick();
     }
     ok(healed&&bursts&&dodges>4&&!$("panel").hidden,"healing, fury and result");
   }
   flyBattle("normal");ok(read().wins===1&&read().gold===gold+14,"normal reward");
   press("storm");press("relic1");press("relic3");press("back");
   ok(read().relic===3,"one equipped relic");
   const before=read().gold;tick(605);ok(read().gold>=before+3,"realm income");
   flyBattle("elite");ok(read().wins===2&&read().best>0,"elite reward");
   press("back");press("storm");press("normal");press("hold");press("retreat");tick();
   ok(snap.mode==="play"&&read().wins===2,"safe retreat");
   function put(tile,kind){
     const code=tile>snap.tile?"ArrowRight":"ArrowLeft";
     for(let i=0;i<50&&snap.tile!==tile;i++)key(code,1);
     ok(snap.tile===tile,"select tile");
     press("tool"+kind);press("place");tick();
   }
   const plans=[[1,2,1,3,2,3,5],[4,8,4,5,1,4,5],[6,4,6,1,8,6,1],[5,6,5,2,8,5,8]];
   for(let i=0;i<4;i++){
     press("atlas");press("island"+i);press("fly"+(12+i));tick(980);
     press("finish"+i);
     const [kind,a,b,c,d,e,f]=plans[i];
     const setup=()=>{press("design"+i);tick()};
     const claim=n=>{press("finish"+i);ok(read().towns[i].stage===n,"island "+i+" stage "+n)};
     setup();put(24,kind);press("rotate");ok(read().towns[i].tiles[24]===kind+8,"rotation");
     press("undo");ok(read().towns[i].tiles[24]===kind,"undo");
     put(25,kind);if(i===2)put(26,kind);claim(2);
     setup();put(24,a);put(25,b);claim(3);
     press("runes"+i);key("KeyQ",30);
     for(let n=0;n<3;n++){
       press("target");
       document.dispatchEvent(new KeyboardEvent("keydown",{code:"KeyW"}));
       for(let j=0;j<140&&snap.rune?.count===n;j++)tick();
       document.dispatchEvent(new KeyboardEvent("keyup",{code:"KeyW"}));tick(14);
     }
     ok(read().towns[i].stage===4,"spire circuit "+i);
     setup();put(24,c);put(25,d);claim(5);
     setup();put(24,e);put(25,0);put(26,f);
     ok(!document.querySelector('[data-do="finish'+i+'"]'),"disconnected road rejected");
     put(25,7);claim(6);setup();put(24,5);put(26,8);put(18,3);
     press("dock"+i);tick();
   }
   const income=read().gold;tick(601);ok(read().gold>=income+15,"four trade routes plus crown");
   return read().wave;
 });
 assert.equal(out,1);
 await go();await ready();assert.equal(await p.inputValue("#name"),"<World>");
 await p.evaluate(()=>{
   const key="dd.krone.save.1",d=JSON.parse(localStorage.getItem(key));
   if(!d.towns.every(v=>v.stage===6&&v.tiles[25]===7)||d.wins!==2||d.relic!==3||d.chapter!==13||d.breed!==3||!d.levels.every(l=>l===2))throw Error("realm progress");
   for(const key of ["chapter","breed","levels","free"])delete d[key];
   Object.assign(d,{gold:"invalid",spent:null,known:[0,888]});
   localStorage.setItem(key,JSON.stringify(d));
 });
 await go();await ready();
 await p.click('[data-do="enter"]');await p.click("#book");
 assert.equal(await p.locator(".entry").count(),1);
 await p.click('[data-do="back"]');await p.click("#saga");
 assert.equal(await p.locator('[data-do="breed1"]').isDisabled(),true);
 assert.deepEqual(errors,[]);
 console.log("PASS access, name escaping, journal, cooldown, sword, mount, climb, reverse, turning, land, plots, price guard, defence, upgrade, demolition, production, waypoint, all four gates, three quests, fast travel, market, port, four dragons, three sieges, production, upgrades, all 13 orders, Voltar defeat, normal and elite victory, fury, healing, retreat, relics, all 24 island objectives, rotation, undo, disconnected roads, spire circuits, four active trade routes and reload");
 console.log("1 passed, 0 failed");
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
