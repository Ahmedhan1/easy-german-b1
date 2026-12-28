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
 await p.route("**/build/valley-*.js",r=>r.fulfill({contentType:"text/javascript",
   body:"export class Valley{build(){}duel(){}draw(world){window.snap=structuredClone(world)}}"}));
 await p.addInitScript(()=>{
   let next,ms=0;
   window.requestAnimationFrame=f=>{next=f;return 1};
   window.tick=(n=1)=>{for(let i=0;i<n;i++)next(ms+=50)};
 });
 const go=()=>p.goto("/arcade/krone/?lang=en");
 const ready=()=>p.waitForFunction(()=>!!document.querySelector("#name"),null,{polling:50});
 await go();await p.waitForFunction(()=>document.body.innerText.includes('Available with Arcade access'),null,{polling:50});
 open=true;await go();await ready();
 const out=await p.evaluate(async()=>{
   const $=id=>document.getElementById(id);
   const press=a=>{const b=$(a)||document.querySelector('[data-do="'+a+'"]');if(!b||b.disabled)throw Error(a);b.click();return drawn()};
   // React draws after the press, so everything that changes the page is awaited
   const drawn=()=>new Promise(done=>{const c=new MessageChannel();c.port1.onmessage=()=>done();c.port2.postMessage(0)});
   const tick=n=>{window.tick(n);return drawn()};
   const ok=(yes,name)=>{if(!yes)throw Error(name)};
   async function key(code,n){document.dispatchEvent(new KeyboardEvent("keydown",{code}));await tick(n);document.dispatchEvent(new KeyboardEvent("keyup",{code}));await tick(12)}
   const read=()=>JSON.parse(localStorage.getItem('dd.krone.save.1'));
   $("name").value="<World>";await press("enter");await tick();
   ok($("realm").textContent.includes("<World>")&&!$("realm").children.length,"name");
   await press("learn");await press("gather");ok(read().known.includes(16),"learn");
   await press("learn");ok(document.querySelector('[data-do="gather"]').disabled,"cooldown");await press("back");
   await press("mount");await tick();ok(!snap.isMounted,"walk");await press("attack");await tick();ok(snap.attack>0,"sword");
   await press("mount");await press("land");await tick();ok(snap.isMounted&&snap.y>6,"mount");
   const start=snap.z;await key("KeyW",13);ok(snap.z<start-5,"forward");await key("KeyS",13);ok(Math.abs(snap.z-start)<.5,"reverse");
   await key("KeyQ",35);ok(snap.y>23,"climb");await key("KeyD",31);ok(Math.abs(snap.heading-3.1)<.12,"turn");
   await press("land");await tick();ok(snap.y===2,"landing");
   await press("build");for(const i of [0,1,6]){await press("lot"+i);await press("buy1")}
   ok(read().lots.filter(Boolean).length===3,"placement");
   ok(document.querySelector('[data-do="upgrade"]').disabled,"insufficient funds");
   await press("back");await press("raid");await press("invade");await tick(900);
   ok(read().wave===1&&snap.enemies.length===0,"automated defence");
   await press("build");await press("lot0");await press("upgrade");ok(read().lots[0][1]===2,"upgrade");
   await press("lot1");await press("remove");await press("delete");ok(!read().lots[1],"remove");
   await press("lot2");await press("buy0");await press("back");const food=read().bag[2];await tick(620);
   ok(read().bag[2]>food,"farm output");
   await press("target");await press("to1");ok($("target").textContent.includes("Westwood"),"waypoint");
   // Navigate through real steering and altitude inputs, with no state injection.
   async function travel(i,x,z){
     await press("target");await press("to"+i);
     await key("KeyQ",90);
     document.dispatchEvent(new KeyboardEvent("keydown",{code:"KeyW"}));
     for(let j=0;j<300&&Math.hypot(snap.x-x,snap.z-z)>2.35;j++)await tick();
     document.dispatchEvent(new KeyboardEvent("keyup",{code:"KeyW"}));await tick(20);
     ok(Math.hypot(snap.x-x,snap.z-z)<3,"reach "+i);
     await press("land");await tick(4);await press("learn");
   }
   for(const [i,x,z] of [[1,-55,0],[2,55,0],[3,0,-66],[4,0,67]]){
      await travel(i,x,z);await press("gather");ok(read().visits.includes(i),"collect "+i);
   }
   for(const [i,x,z] of [[5,-6,5],[6,7,11],[7,-4,27]]){
      await travel(i,x,z);await press("claim");ok(read().quests.includes(i),"complete "+i);
   }
   await press("target");await press("warp2");await tick();ok(snap.x===55&&snap.isMounted,"fast travel reward");
   await press("saga");
   ok(document.querySelector('[data-do="breed1"]').disabled,"locked dragon");
   await press("reward");await press("reward");await press("sell");await press("reward");
   ok(read().chapter===3,"supply chain");
   async function fly(n){
     await press("fly"+n);await tick(410);
     ok(snap.mode==="lesson"&&document.querySelector('[data-do="gather"]'),"arrived "+n);
   }
   await fly(11);await press("restore");await press("saga");await press("reward");
   ok(read().levels[3]===1,"port");
   async function campaign(n){
     await fly(n);await press("fight");
     if(n===9){ok($("learn").textContent.includes("Steig"),"climb signal");await key("KeyQ",14);ok($("learn").textContent.includes("Lande"),"landing signal");await press("land");await tick(4);ok(!$("learn").textContent.includes("Lande"),"landing bonus")}
     for(let j=0;j<18&&!read().free[n-8];j++){
       await press("target");await press("attack");await tick(15);
     }
     ok(read().free[n-8],"free "+n);
     await press("saga");await press("reward");await press("back");await press("learn");await press("restore");
     await press("saga");await press("reward");await press("breed"+(n-7));ok(read().breed===n-7,"ride "+n);
   }
   await campaign(8);await press("reward");await press("reward");
   await campaign(9);await campaign(10);
   ok(read().chapter===12,"three cities");
   await press("back");await tick(3400);await press("saga");
   for(const n of [8,9,10,11]){
     await fly(n);await press("restore");await press("saga");
   }
   await press("reward");ok(read().chapter===13&&read().levels.every(v=>v===2),"trade alliance");
   // Voltar uses the real combat logic and a renderer double on the accelerated clock.
   await press("storm");ok(document.querySelector('[data-do=elite]').disabled,"elite initially locked");
   const gold=read().gold;
   await press("normal");await tick(10);await press("hold");await tick(900);await press("resume");
   await press("call");ok($("cue").innerText.length>2,"translation");
   await tick(1100);ok(read().wins===0&&read().gold===gold&&!$("panel").hidden,"defeat without penalty");
   const actions={
     "Flieg nach links!":[0],"Weich nach rechts aus!":[1],"Steig höher!":[2],"Tauch nach unten!":[3],
     "Links, dann nach oben!":[0,2],"Rechts, dann nach unten!":[1,3],
     "Nach oben, dann nach rechts!":[2,1],"Nach unten, dann nach links!":[3,0]
   };
   async function flyBattle(level){
     await press("storm");await press(level);
     let dodges=0,bursts=0,healed=false;
     for(let n=0;n<3000&&$("panel").hidden;n++){
       if(!$("maneuver").hidden){
         const seq=actions[$("call").textContent.slice(2)];
         ok(seq,"German combat prompt");
         if(dodges++)for(const j of seq)await press("dir"+j);
         while(!$("maneuver").hidden&&$("panel").hidden)await tick();
       }else if(!$("counter").hidden){
         if(!healed){await press("heal");healed=true}
         else if(!$("burst").disabled){await press("burst");bursts++}
         else await press("fire");
       }
       await tick();
     }
     ok(healed&&bursts&&dodges>4&&!$("panel").hidden,"healing, fury and result");
   }
   await flyBattle("normal");ok(read().wins===1&&read().gold===gold+14,"normal reward");
   await press("storm");await press("relic1");await press("relic3");await press("back");
   ok(read().relic===3,"one equipped relic");
   const before=read().gold;await tick(605);ok(read().gold>=before+3,"realm income");
   await flyBattle("elite");ok(read().wins===2&&read().best>0,"elite reward");
   await press("back");await press("storm");await press("normal");await press("hold");await press("retreat");await tick();
   ok(snap.mode==="play"&&read().wins===2,"safe retreat");
   async function put(tile,kind){
     const code=tile>snap.tile?"ArrowRight":"ArrowLeft";
     for(let i=0;i<50&&snap.tile!==tile;i++)await key(code,1);
     ok(snap.tile===tile,"select tile");
     await press("tool"+kind);await press("place");await tick();
   }
   const plans=[[1,2,1,3,2,3,5],[4,8,4,5,1,4,5],[6,4,6,1,8,6,1],[5,6,5,2,8,5,8]];
   for(let i=0;i<4;i++){
     await press("atlas");await press("island"+i);await press("fly"+(12+i));await tick(980);
     await press("finish"+i);
     const [kind,a,b,c,d,e,f]=plans[i];
     const setup=async()=>{await press("design"+i);await tick()};
     const claim=async n=>{await press("finish"+i);ok(read().towns[i].stage===n,"island "+i+" stage "+n)};
     await setup();await put(24,kind);await press("rotate");ok(read().towns[i].tiles[24]===kind+8,"rotation");
     await press("undo");ok(read().towns[i].tiles[24]===kind,"undo");
     await put(25,kind);if(i===2)await put(26,kind);await claim(2);
     await setup();await put(24,a);await put(25,b);await claim(3);
     await press("runes"+i);await key("KeyQ",30);
     for(let n=0;n<3;n++){
       await press("target");
       document.dispatchEvent(new KeyboardEvent("keydown",{code:"KeyW"}));
       for(let j=0;j<140&&snap.run?.count===n;j++)await tick();
       document.dispatchEvent(new KeyboardEvent("keyup",{code:"KeyW"}));await tick(14);
     }
     ok(read().towns[i].stage===4,"spire circuit "+i);
     await setup();await put(24,c);await put(25,d);await claim(5);
     await setup();await put(24,e);await put(25,0);await put(26,f);
     ok(!document.querySelector('[data-do="finish'+i+'"]'),"disconnected road rejected");
     await put(25,7);await claim(6);await setup();await put(24,5);await put(26,8);await put(18,3);
     await press("dock"+i);await tick();
   }
   const income=read().gold;await tick(601);ok(read().gold>=income+15,"four trade routes plus crown");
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
