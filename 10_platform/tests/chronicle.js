// Deterministic input simulation. Uses the actual campaign UI, physics and saves,
// replacing only the renderer and access response. Run tests/drache.js for WebGL.
const {chromium}=require("playwright");
const assert=require("node:assert/strict");
const baseURL=process.env.BASE||"http://127.0.0.1:8788";
assert(["localhost","127.0.0.1"].includes(new URL(baseURL).hostname));
(async()=>{
 const b=await chromium.launch();
 try{
 const p=await b.newPage({baseURL,viewport:{width:390,height:844}});
 const errors=[];
 p.on("pageerror",e=>errors.push(e.message));p.setDefaultTimeout(10000);
 await p.route("**/api/me/arcade",r=>r.fulfill({json:{ok:true,arcade:{open:true,staff:true}}}));
 await p.route("**/drache/world.js",r=>r.fulfill({contentType:"text/javascript",body:
 'export function world(){return {zone(){},burst(){},draw(s){window.frameData=structuredClone({...s,objects:s.objects.map(({label,...o})=>o)})}}}'}));
 await p.addInitScript(()=>{
   HTMLCanvasElement.prototype.hasPointerCapture=()=>true;
   window.answers={'Mond':'☾','Sonne':'☀','Stern':'★','Herz':'♥','Blitz':'ϟ','Blume':'✿','Schneeflocke':'❄','Krone':'♛','Durst':'Wasser','friere':'Jacke','lesen':'Buch','schreiben':'Stift','Hunger':'Brot','schlafen':'Bett','regnet':'Schirm','bezahlen':'Geld','Drachen':'einen','Wind':'dem','schneller':'bist','Insel':'eine','Kind':'dem','gewonnen':'haben','geflogen':'ist','weil':'frei bin'};
   let now=0,callback;
   window.requestAnimationFrame=f=>{callback=f;return 1};
   window.advance=()=>callback(now+=80);
 });
 await p.goto('/arcade/drache/?lang=en');
 // DOM clicks avoid Playwright's real-time actionability waits on a manual frame clock.
 await p.waitForFunction(()=>document.querySelector("#map"),null,{polling:50});
 for(let n=0;n<36;n++){
 const info=await p.evaluate(async run=>{
   const n=run%18;
   const el=s=>document.querySelector(s),ok=(pass,msg)=>{if(!pass)throw Error(n+" "+msg)};
   const hit=id=>{const button=el("#"+id);ok(button&&!button.disabled,id);button.click()};
   const {circuit}=await import('/arcade/drache/chronicle.js');
   hit("map");if(run>=18)hit("chapter"+Math.floor(n/6));
   const c=Math.floor(n/6),kind=n%6;
   if(run<18&&kind!==5)ok(el("#stage"+(n+1)).disabled,"locked");
   hit("stage"+n);
   if(kind===1){
     hit("glyph0");hit("verify");ok(!el("#glyph0").disabled,"reset on wrong");
     hit("glyph0");hit("undo");hit("clue");
     for(let i=0;i<c+3;i++)hit("glyph"+((i+2)%(c+3)));
     hit("verify");
   }else if(kind===4){
     const {turns,path}=circuit(c);
     for(const i of path){
       for(let j=turns[i];j<4&&el("#pipe"+i);j++)hit("pipe"+i);
     }
   }else{
     hit("hero"+(kind===3?1:kind===5?2:0));hit("begin");if(kind===5)hit("choice"+(run<18?c%2:1-c%2));hit("focus");
     for(let i=0;i<900&&el("#pause");i++){
       window.advance();
       const s=window.frameData;if(!el("#pause"))break;
       const keys=s.objects;
       const gate=keys.find(o=>o.kind==="gate");
       if(gate){

         const q=el('.task').textContent;
         const entries=Object.entries(window.answers);
         const answer=entries.find(([text])=>q.includes(text));
         ok(answer,q);
         const index=keys.findIndex(o=>o.name===answer[1]);
         document.querySelector('[data-gate="'+index+'"]').click();
       }else{
         const target=keys.find(o=>o.kind===(kind===2?"crystal":"ring"));
         const x=target?.x??-4,y=target?.y??5;
         el('canvas').onpointermove({clientX:(.5+x/14)*innerWidth,clientY:(.5-(y-3.3)/10)*innerHeight,pointerId:1});
         if(!el("#flare").disabled&&keys.some(o=>o.kind==="mine"&&o.z>-20))hit("flare");
         else if(!el("#shield").disabled&&keys.some(o=>o.kind==="mine"&&o.z>-6))hit("shield");
       }
     }
   }
   ok(el("#repeat"),document.body.innerText.slice(0,100));
   if(kind===5)ok(JSON.parse(localStorage.getItem("dd.drache.chronicle.v1.story"))[c]===(run<18?c%2:1-c%2),"decision not saved");
   const ranks=JSON.parse(localStorage.getItem("dd.drache.chronicle.v1"));
   ok(ranks[n]>0,document.body.innerText.slice(0,150));
   if(n<17)ok(el("#nextStage"),"next");
   return ranks[n];
 },n);
 console.log("PASS stage",n+1,info);
 if(n%6===5){await p.reload();await p.waitForFunction(()=>document.querySelector("#map"),null,{polling:50});}
 }
 assert.deepEqual(errors,[]);
 console.log("36 passed, 0 failed");
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
