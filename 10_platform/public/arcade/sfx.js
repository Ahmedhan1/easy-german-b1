// Sound effects for the arcade games, made in the browser (Web Audio): no files, no service. Works as a module and as a script.
(()=>{
 let c,out,buf,wind;
 const start=()=>{
  if(!c){const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;c=new C();
   const lim=c.createDynamicsCompressor();lim.threshold.value=-14;out=c.createGain();out.gain.value=.7;out.connect(lim).connect(c.destination);
   buf=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=buf.getChannelData(0);let b=0;for(let i=0;i<d.length;i++){b=.97*b+.03*(Math.random()*2-1);d[i]=b*6;}}
  if(c.state==="suspended")c.resume().catch(()=>{});return true;};
 const env=(g,t,peak,at,len)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+len);};
 // air: filtered noise that sweeps from f0 to f1 (fire, wings, impacts)
 const air=(f0,f1,len,v,q=.7,type="lowpass",dt=0)=>{const t=c.currentTime+dt,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=buf;s.loop=true;f.type=type;f.Q.value=q;
  f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+len);env(g,t,v,len*.15,len);s.connect(f).connect(g).connect(out);s.start(t,Math.random());s.stop(t+len+.05);};
 // bell: a soft struck tone with two overtones
 const bell=(f,v=.16,len=.7,dt=0)=>[[1,1],[2.01,.35],[3.9,.12]].forEach(([m,k])=>{const t=c.currentTime+dt,o=c.createOscillator(),g=c.createGain();o.frequency.value=f*m;env(g,t,v*k,.008,len/m**.4);o.connect(g).connect(out);o.start(t);o.stop(t+len+.05);});
 // growl: the dragon – two detuned saws with a throat flutter through a moving filter
 const growl=(f0,f1,len,v)=>{const t=c.currentTime,f=c.createBiquadFilter(),g=c.createGain(),am=c.createGain(),lfo=c.createOscillator(),lg=c.createGain();f.type="lowpass";f.Q.value=3;
  f.frequency.setValueAtTime(260,t);f.frequency.exponentialRampToValueAtTime(900,t+len*.3);f.frequency.exponentialRampToValueAtTime(180,t+len);lfo.frequency.value=27;lg.gain.value=.45;am.gain.value=.55;lfo.connect(lg).connect(am.gain);env(g,t,v,len*.18,len);
  [1,1.013,.5].forEach(m=>{const o=c.createOscillator();o.type="sawtooth";o.frequency.setValueAtTime(f0*m,t);o.frequency.exponentialRampToValueAtTime(f1*m,t+len);o.connect(f);o.start(t);o.stop(t+len);});
  f.connect(am).connect(g).connect(out);lfo.start(t);lfo.stop(t+len);};
 const FX={
  fire(){air(500,2400,.5,.5);air(1800,240,1,.4,.7,"lowpass",.15);growl(95,60,.7,.12);},
  burst(){air(700,3200,.5,.6);air(2600,160,1.4,.55,.7,"lowpass",.2);growl(120,48,1.1,.2);},
  roar(){growl(130,55,1.5,.3);air(700,200,1.4,.2);},
  warn(){growl(85,70,.7,.17);},
  hit(){air(1200,70,.45,.9);growl(70,38,.4,.2);},
  loss(){growl(110,34,1.6,.25);[392,330,262].forEach((f,i)=>bell(f,.1,.9,i*.22));},
  win(){[523,659,784,1047].forEach((f,i)=>bell(f,.15,1.1,i*.13));},
  good(){bell(784,.15,.6);bell(1175,.12,.8,.09);},
  ring(){bell(1319,.09,.5);},
  crystal(){bell(1568,.08,.6);bell(2093,.06,.7,.06);},
  shield(){bell(440,.12,1);bell(660,.1,1.1,.06);air(300,1500,.6,.15,2,"bandpass");},
  heal(){[440,554,659].forEach((f,i)=>bell(f,.1,.9,i*.1));},
  move(){air(420,1300,.28,.28,1,"bandpass");},
  dodge(){air(350,2200,.42,.4,1,"bandpass");bell(988,.07,.4,.1);},
  tap(){bell(620,.07,.25);},
  start(){air(300,1600,.9,.35,.8,"bandpass");bell(523,.1,.8,.1);bell(784,.1,1,.25);}
 };
 window.ASFX={
  play(k){try{if(FX[k]&&start())FX[k]();}catch{}},
  // soft wind while flying: on/off with a slow fade
  wind(on){try{if(!on){if(wind){wind.g.gain.setTargetAtTime(.0001,c.currentTime,.3);const w=wind;wind=null;setTimeout(()=>w.s.stop(),1500);}return;}
   if(wind||!start())return;const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain();s.buffer=buf;s.loop=true;f.type="bandpass";f.frequency.value=420;f.Q.value=.6;l.frequency.value=.17;lg.gain.value=190;l.connect(lg).connect(f.frequency);
   g.gain.value=.0001;g.gain.setTargetAtTime(.1,c.currentTime,.8);s.connect(f).connect(g).connect(out);s.start();l.start();wind={s,g};}catch{}}
 };
 document.addEventListener("visibilitychange",()=>{if(c)document.hidden?c.suspend():c.resume();});
})();
