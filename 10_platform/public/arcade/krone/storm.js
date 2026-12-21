// Isolated sky duel. Timers advance on simulation time only, including on slow devices.
export const cries=[
 ["Flieg nach links!","طير شمال","Fly left"],
 ["Weich nach rechts aus!","انحرف يمين","Dodge right"],
 ["Steig höher!","اطلع فوق","Climb higher"],
 ["Tauch nach unten!","انزل تحت","Dive down"],
 ["Links, dann nach oben!","شمال ثم فوق","Left then up"],
 ["Rechts, dann nach unten!","يمين ثم تحت","Right then down"],
 ["Nach oben, dann nach rechts!","فوق ثم يمين","Up then right"],
 ["Nach unten, dann nach links!","تحت ثم شمال","Down then left"]
];
export const paths=[[0],[1],[2],[3],[0,2],[1,3],[2,1],[3,0]];
export const arrows=["←","→","↑","↓"];
export function loadout(d){
 const sum=id=>d.lots.reduce((n,b)=>n+(b?.[0]===id?b[1]:0),0);
 return {armor:100+Math.min(40,8*sum(2)),power:24+Math.min(12,3*sum(3))+(d.breed===2?6:0),
   repair:24+(d.breed===1?12:0),support:Math.min(6,sum(1)*2),time:[.4,0,0,.85][d.breed]};
}
export function duel(d,hard){
 const kit=loadout(d),total=hard?360:240;
 const f={...kit,total,hp:kit.armor,boss:total,hard,turn:0,phase:1,mode:"warn",left:0,span:0,
   cue:-1,steps:[],chain:0,perfect:0,charge:0,shot:0,hit:0,heal:0,age:0,x:0,y:0,dx:0,dy:0,roll:0};
 next(f);return f;
}
function stage(f,mode,span){
 f.mode=mode;f.left=f.span=span;
}
function next(f){
 f.phase=f.boss>f.total*.67?1:f.boss>f.total*.33?2:3;
 const offset=f.phase===3||f.phase===2&&f.turn%2?4:0;
 let cue=offset+Math.floor(Math.random()*4);
 if(cue===f.cue)cue=offset+(cue+1)%4;
 f.cue=cue;f.steps=[];f.turn++;f.dx=f.dy=0;
 stage(f,"warn",(offset?5.2:4.3)-.32*(f.phase-1)+f.time-(f.hard?.85:0));
}
export function command(f,n){
 if(f.mode==="warn"&&n>=0&&n<4){
   if(f.steps.length===paths[f.cue].length){f.steps=[];f.dx=f.dy=0}
   f.steps.push(n);
   if(n<2)f.dx=n?1:-1;else f.dy=n===2?1:-1;
   return "move";
 }
 if(f.mode!=="open"||!["fire","heal","burst"].includes(n))return;
 if(n==="heal"){
   if(f.hp>=f.armor)return;
   f.hp=Math.min(f.armor,f.hp+f.repair);f.heal=.8;
 }else{
   if(n==="burst"&&f.charge<3)return;
   const big=n==="burst";
   f.boss=Math.max(0,f.boss-f.power*(big?3:1)-f.support);
   f.shot=big?.95:.62;if(big)f.charge=0;
 }
 stage(f,"recover",1);return n;
}
export function step(f,dt){
 f.age+=dt;f.left-=dt;
 for(const k of ["shot","heal","hit"])f[k]=Math.max(0,f[k]-dt);
 f.roll+=(f.dx-f.x-f.roll)*(1-Math.exp(-dt*12));
 f.x+=(f.dx-f.x)*(1-Math.exp(-dt*6));f.y+=(f.dy-f.y)*(1-Math.exp(-dt*6));
 if(f.left>0)return;
 if(f.mode==="warn"){
   const good=paths[f.cue].every((d,i)=>f.steps[i]===d);
   if(good){
     f.chain++;f.perfect++;f.charge=Math.min(3,f.charge+1);
   }else{
     f.hp=Math.max(0,f.hp-(f.hard?32:21)-f.phase*3);f.chain=0;f.hit=.7;
   }
   stage(f,"strike",.77);return good?"dodge":"hit";
 }
 if(f.hp===0||f.boss===0)return f.hp?"win":"loss";
 if(f.mode==="strike"&&f.chain){stage(f,"open",f.hard?1.9:3.25);return "open"}
 if(f.mode==="open"){stage(f,"recover",.5);return "miss"}
 next(f);return "warn";
}

// Short synthetic effects, activated from the user's click only.
let context;
export function sound(event,on){
 if(!on||!window.AudioContext)return;
 try{
   context??=new AudioContext();
   if(context.state==="suspended")context.resume().catch(()=>{});
   const [a,b,length,volume]=({hit:[120,22,.65,.18],fire:[170,36,.5,.1],burst:[260,25,.9,.15],
     move:[480,640,.09,.045],dodge:[320,870,.33,.06],heal:[330,660,.63,.08],
     win:[392,1046,1,.08],loss:[152,38,1,.1],warn:[94,56,.4,.05]})[event]||[];
   if(!a)return;
   const osc=context.createOscillator(),amp=context.createGain(),start=context.currentTime;
   osc.type=b<70?"triangle":"sine";osc.frequency.value=a;
   osc.frequency.exponentialRampToValueAtTime(b,start+length);
   amp.gain.setValueAtTime(.001,start);amp.gain.linearRampToValueAtTime(volume,start+.018);
   amp.gain.exponentialRampToValueAtTime(.001,start+length);
   osc.connect(amp).connect(context.destination);osc.start();osc.stop(start+length);
 }catch{/* Silent mode for browsers without audio output. */}
}
