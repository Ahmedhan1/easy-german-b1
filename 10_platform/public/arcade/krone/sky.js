import * as T from "../drache/three.mjs";
import {beast,knight,group,rock,cone,pi,cos,sin,V,batch} from "./models.js";

// A dedicated sky scene keeps the valley, settlement and terrain out of this render pass.
export function skyDuel(renderer){
 const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(50,1,.2,160);
 const sky=new T.TextureLoader().load("./tempest.webp");sky.colorSpace=T.SRGBColorSpace;
 scene.background=sky;scene.fog=new T.FogExp2(0x53758a,.012);
 const lead=beast(scene),king=beast(scene),rider=knight(scene);
 king.tint(3);
 const light=new T.DirectionalLight(0xffd196,3.2);
 light.position.set(-24,17,6);scene.add(light,new T.HemisphereLight(0xbbeeff,0x686089,1.8));
 const rim=new T.DirectionalLight(0x40cfff,4);rim.position.set(8,11,-18);scene.add(rim);
 const magic=new T.PointLight(0x28e8ff,0,24),breath=new T.PointLight(0xff6300,0,15);
 scene.add(magic,breath);
 const ice=new T.MeshBasicMaterial({color:0x90ffff}),amber=new T.MeshBasicMaterial({color:0xf7b549});
 for(let j=-3;j<=3;j++){
   const tooth=cone(king.head,j%2?0xffd887:ice,j*.17,.54,-.01,.094,.53+.72/(1+Math.abs(j)),.1);
   tooth.rotation.z=-j*.19;tooth.rotation.x=.56;
 }
 for(const sign of [-1,1]){
   rock(king.head,ice,sign*.396,.21,-.63,.13,.084,.16);
   for(let j=0;j<5;j++)cone(king.body,0xc8e8f1,sign*(.6+j*.2),.56,.12,.14,1.35-j*.12,.11).rotation.z=-sign*(.3+j*.18);
 }
 // Moving, layered basalt spires with glowing mineral seams.
 const cliffs=group(scene);
 for(let i=0;i<22;i++){
   const peak=group(cliffs,(i%2?1:-1)*(13+(i%5)*4),-18,0);
   for(let j=0;j<7;j++){
     const h=4+10*(.5+.5*sin(7*i+j*32));
     rock(peak,0x233546,cos(j)*3,0,sin(j)*2,3,h,3).rotation.z=.21*cos(i);
     rock(peak,j%3?0x6b8791:amber,cos(j)*3,h*.8,sin(j)*2,.6,1.6,.7);
   }
   batch(peak);
 }
 const rain=new Float32Array(420*6);
 function line(array,color,opacity){
   const geo=new T.BufferGeometry();
   geo.setAttribute("position",new T.BufferAttribute(array,3));
   const obj=new T.LineSegments(geo,new T.LineBasicMaterial({color,transparent:true,opacity,depthWrite:false}));
   obj.frustumCulled=false;scene.add(obj);return obj;
 }
 const streaks=line(rain,0xcafaff,.38),arc=new Float32Array(6*30*6),bolts=line(arc,0x8dffff,.96);
 const halo=new T.Mesh(new T.SphereGeometry(1,24,16),new T.MeshBasicMaterial({
   color:0x52fff1,transparent:true,wireframe:true,opacity:.19,depthWrite:false,blending:T.AdditiveBlending}));
 scene.add(halo);
 const plume=new T.Mesh(new T.ConeGeometry(1,1,24,1,true),new T.MeshBasicMaterial({
   color:0xff7210,transparent:true,opacity:.44,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}));
 scene.add(plume);
 const motes=Array.from({length:80},(_,i)=>rock(scene,i%2?amber:ice,0,0,0,.17));
 const from=new V(),to=new V(),mid=new V();
 function draw(f,breed){
   const t=f.age,w=renderer.domElement.clientWidth,h=renderer.domElement.clientHeight;
   const aspect=w/h,narrow=aspect<1,scale=narrow?.65:1;
   cam.aspect=aspect;cam.fov=narrow?66:49;cam.updateProjectionMatrix();
   sky.repeat.set(Math.min(1,aspect/1.7),Math.min(1,1.7/aspect));
   sky.offset.set((1-sky.repeat.x)/2,(1-sky.repeat.y)/2);
   const shift=4.8*f.x*scale,alt=(narrow?2.45:1.7)*f.y,shock=!calm&&f.hit>0;
   cam.position.set(.24*shift+(shock?.16*sin(t*50):0),(narrow?4:3.05)+alt*.3,narrow?13:12.8);
   cam.lookAt(shift*.25,(narrow?3.65:3.88)+alt*.26,-16);
   lead.tint(breed);
   lead.body.position.set(shift,1.46+alt+.15*sin(t*4),0);
   lead.body.rotation.set(f.y*.13,-shift*.035,-.92*f.roll-.13*f.x,"YXZ");
   lead.pose(t,true,f.roll,f.shot>0);
   rider.body.position.copy(lead.body.position);rider.body.rotation.copy(lead.body.rotation);rider.pose(t,0,0,true);
   const strike=f.mode==="strike",charge=f.mode==="warn"?1-f.left/f.span:0;
   king.body.scale.setScalar((2.55+f.phase*.19)*scale);
   king.body.position.set(4*sin(t*.82)*scale,(narrow?8:6.38)+.65*sin(t*2),-27+charge*6-4*f.shot);
   king.body.rotation.set(-.14,pi-.19*sin(t*.82),.13*cos(t),"YXZ");
   king.pose(t*.79,true,-.28*sin(t),charge>.58||strike);
   king.head.localToWorld(from.set(0,-.12,-1.45));
   lead.head.localToWorld(to.set(0,-.12,-1.32));
   magic.position.copy(from);magic.intensity=18+charge**3*410+(strike?420:0);
   breath.position.copy(to);breath.intensity=190*f.shot;
   cliffs.children.forEach((a,i)=>a.position.z=((i*17+t*(calm?1:9+f.phase))%93)-80);
   for(let i=0;i<rain.length;i+=6){
     const x=24*sin(i*1.72),y=22-((i*1.17+t*16)%30),z=(i*1.32+t*21)%45-36;
     rain.set([x,y,z,x+.09,y-.49,z+.62],i);
   }
   streaks.visible=!calm;streaks.geometry.attributes.position.needsUpdate=true;
   bolts.visible=strike||charge>.63;
   if(bolts.visible){
     let k=0;
     for(let r=0;r<6;r++){
       const end=strike?(f.chain?mid.set(0,1,1):to):mid.set(from.x+5*cos(r*2),from.y+4*sin(r*2),from.z-4);
       let prev=from;
       for(let j=1;j<=30;j++){
         const p=from.clone().lerp(end,j/30);
         p.x+=sin(j*pi/30)*.59*sin(7*j+r*32+t*23);p.y+=.37*cos(j*31+t*27+r);
         prev.toArray(arc,k);p.toArray(arc,k+3);k+=6;prev=p;
       }
     }
     bolts.geometry.attributes.position.needsUpdate=true;
   }
   halo.visible=f.heal>0||strike&&!!f.chain;
   halo.position.copy(lead.body.position);halo.scale.setScalar(3.4+.18*cos(t*9));halo.rotation.y=t;
   plume.visible=f.shot>0;
   if(plume.visible){
     plume.position.lerpVectors(to,from,.5);
     plume.scale.set(.85+f.shot,to.distanceTo(from),.85+f.shot);
     plume.quaternion.setFromUnitVectors(new V(0,1,0),to.clone().sub(from).normalize());
     plume.material.color.set(breed===3?0x48ceff:0xff7210);
     plume.material.opacity=Math.min(.46,f.shot*1.3);
   }
   motes.forEach((m,i)=>{
     const fire=f.shot>0,u=(i/80+t*2.2)%1;
     m.visible=fire||charge>.24;
     if(!m.visible)return;
     m.material=fire&&breed!==3?amber:ice;
     if(fire)m.position.lerpVectors(to,from,u);
     else m.position.copy(from);
     const radius=fire?.27+u*.64:charge*1.19;
     m.position.x+=radius*sin(i*15+t*7);m.position.y+=radius*cos(i*23+t*5);
     m.position.z+=radius*cos(i*9+t*5);m.scale.setScalar(fire?.12+f.shot*.29:.11*charge);
   });
   renderer.render(scene,cam);
 }
 return draw;
}
