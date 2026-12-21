import * as T from "./three.mjs";
const pi=Math.PI, {sin,cos}=Math;
const rock=new T.DodecahedronGeometry(), jewel=new T.OctahedronGeometry(), cube=new T.BoxGeometry(), cone=new T.ConeGeometry(1,1,7), drum=new T.CylinderGeometry(1,1,1,10);
const shapes=new Map();
function paint(color){
 if(!shapes.has(color))shapes.set(color,new T.MeshStandardMaterial({color,flatShading:true,roughness:.76}));
 return shapes.get(color);
}
function add(parent,o,x=0,y=0,z=0){parent.add(o);o.position.set(x,y,z);return o;}
const group=(...args)=>add(args[0],new T.Group(),...args.slice(1));
function mesh(p,g,c,x,y,z,w=1,h=w,d=w){
 const o=add(p,new T.Mesh(g,typeof c==="object"?c:paint(c)),x,y,z);
 o.scale.set(w,h,d);return o;
}
function limb(p,a,b,r,c){
 const v=new T.Vector3(...a),u=new T.Vector3(...b),m=v.clone().lerp(u,.5);
 const rod=mesh(p,drum,c,m.x,m.y,m.z,r,u.distanceTo(v),r);
 rod.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),u.sub(v).normalize());
}
// Bake fixed details into a single vertex-colour mesh per moving part.
const solid=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
function bake(p){
 const pos=[],col=[];
 for(const o of p.children){
   o.updateMatrix();
   const g=o.geometry,pts=g.attributes.position,v=new T.Vector3();
   for(let i=0;i<(g.index||pts).count;i++){
     v.fromBufferAttribute(pts,g.index?g.index.getX(i):i).applyMatrix4(o.matrix);
     pos.push(v.x,v.y,v.z);col.push(...o.material.color.toArray());
   }
 }
 const g=new T.BufferGeometry();
 g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
 g.setAttribute("color",new T.Float32BufferAttribute(col,3));
 g.computeVertexNormals();p.clear();mesh(p,g,solid,0,0,0);
}
const hide=new T.IcosahedronGeometry(1,3);
function dragon(scene,enemy=false){
 const body=group(scene),core=group(body),wings=[],tail=[];
 const skin=enemy?0x302158:0x0c6274,fin=enemy?0xf33758:0xffa345,belly=enemy?0xb050ad:0xffdd85;
 mesh(core,hide,skin,0,0,0,.56,.56,1.12);
 mesh(core,hide,belly,0,-.24,-.17,.45,.42,.83);
 mesh(core,hide,skin,0,.32,-.88,.42,.59,.5);
 mesh(core,hide,skin,0,.63,-1.31,.68,.57,.63);
 mesh(core,hide,skin,0,.47,-1.78,.52,.32,.44);
 mesh(core,hide,belly,0,.32,-1.74,.45,.22,.4);
 for(let i=0;i<5;i++)mesh(core,cone,fin,0,.65-i*.048,-.52+i*.34,.16,.46,.22).rotation.x=.5;
 for(const s of [-1,1]){
   mesh(core,cone,belly,.39*s,1.15,-1.04,.16,.96,.15).rotation.set(.67,0,-.45*s);
   mesh(core,hide,0x071830,.415*s,.71,-1.65,.215,.236,.157);
   mesh(core,hide,0xffffec,.45*s,.78,-1.76,.069);
   mesh(core,hide,0x133245,.22*s,.61,-2.11,.068);
   mesh(core,hide,skin,.41*s,-.32,.46,.22,.3,.4);
   mesh(core,cone,belly,.47*s,-.44,.86,.105,.4,.12).rotation.x=1.85;
   // Overlapping dorsal scales, cheek spines, ridged ivory horns and talons.
   mesh(core,hide,0xfdb836,.46*s,.705,-1.758,.14,.15,.078);
   mesh(core,hide,0x0b1114,.466*s,.705,-1.827,.042,.129,.025);
   mesh(core,hide,0xc4f9fe,.493*s,.775,-1.84,.029);
   mesh(core,hide,skin,.46*s,.882,-1.57,.25,.104,.34).rotation.z=.32*s;
   for(let j=0;j<4;j++){
     mesh(core,cone,j%2?fin:belly,s*(.55+j*.036),.38+j*.151,-1.05,.123,.59,.138).rotation.set(1.1,0,-s*.55);
     mesh(core,cone,belly,.36*s,.29,-1.6-j*.11,.043,.16,.05).rotation.x=3;
     mesh(core,hide,0x593027,s*(.42+j*.047),1+j*.082,-1.14+j*.076,.184-j*.029,.062,.163-j*.022).rotation.x=.67;
   }
   for(let row=0;row<4;row++)for(let j=0;j<10;j++){
     const z=-.79+j*.158+row*.04,r=Math.sqrt(1-z*z/1.36)*.568,a=.24+row*.39;
     mesh(core,jewel,row===0?0xe69739:(j+row)%2?0x158795:0x15445c,s*r*sin(a),r*cos(a),z,.16,.059,.214).rotation.z=-s*a;
   }
   for(let j=-1;j<=1;j++)mesh(core,cone,0xffd488,.43*s+.103*j,-.52,.91,.062,.32,.078).rotation.x=1.53;
   const w=group(body,s*.33,.16,-.31);
   const nodes=[[0,0,0],[1,.53,-.42],[2.75,.36,-.82],[2.2,.22,.1],[2.41,.17,.69],[1.66,.19,.52],[1.52,.05,1.04],[.9,.14,.74],[.44,0,1.23],[0,0,.76]];
   const faces=[[0,1,9],[1,2,3],[1,3,4],[1,4,5],[1,5,6],[1,6,7],[1,7,9],[7,8,9]];
   for(const [i,f] of faces.entries()){
     const g=new T.BufferGeometry();
     g.setAttribute("position",new T.Float32BufferAttribute(f.flatMap(j=>nodes[j]),3));
     mesh(w,g,i%2?fin:enemy?0x9f1f72:0xac301e,0,0,0);
   }
   for(const i of [0,2,4,6,8])limb(w,nodes[1],nodes[i],i===0?.108:.048,skin);
   mesh(w,cone,belly,1,.68,-.48,.08,.42,.08).rotation.x=-.45;
   for(const k of [2,4,6,8]){
     const tip=nodes[k];
     mesh(w,cone,belly,tip[0],tip[1],tip[2],.066,.39,.07).rotation.set(k===2?-.8:1,0,-1.2);
     for(let j=1;j<8;j++){
       const point=n=>nodes[1].map((v,i)=>v+(nodes[n][i]-v)*j/8);
       limb(w,point(k),point(k===2?3:k-1),.009,0xfda96b);
     }
   }
   bake(w);w.scale.x=s;wings.push(w);
   const g=w.children[0].geometry;
   w.userData.rest=g.attributes.position.array.slice();
 }
 bake(core);
 for(let i=0;i<8;i++){
   const p=group(body,0,0,.82+i*.26);
   mesh(p,hide,skin,0,0,0,.31-i*.031,.29-i*.029,.39);
   mesh(p,jewel,fin,0,.27-i*.025,0,.095,i===7?.31:.18,.19);bake(p);tail.push(p);
 }
 return {body,animate(t){
   wings.forEach((w,i)=>{
     w.rotation.z=(i?1:-1)*(.08+.46*sin(t*4));
     const v=w.children[0].geometry.attributes.position,rest=w.userData.rest;
     for(let j=0;j<v.count;j++){
       const span=rest[j*3]/2.75;
       v.setY(j,rest[j*3+1]+span*span*(.52*sin(t*4-1.2)-.21)+.11*rest[j*3+2]*cos(t*4));
     }
     v.needsUpdate=true;
   });
   tail.forEach((p,i)=>{p.position.x=.057*i*sin(t*3-i*.4);p.position.y=.041*i*cos(t*3-i*.35);});
 }};
}
// Each companion has an individual silhouette, harness and articulated cape.
function rider(body,index){
 const seat=group(body,0,.47,-.13),kit=group(seat);
 const cloth=[0x9f2023,0x432f23,0x363476][index];
 const hair=[0x26171d,0x8c4a34,0xd9dded][index];
 const metal=index===2?0xc4e3ff:0xfdb555;
 const face=[0xa46845,0xc3896b,0xe0a584][index];
 mesh(kit,rock,0x4e2221,0,.025,.05,.45,.15,.51);
 mesh(kit,hide,cloth,0,.36,0,index===1?.255:.21,.34,.17);
 mesh(kit,hide,face,0,.76,-.12,.185,.222,.172);
 mesh(kit,hide,hair,0,.84,-.07,.205,.19,.179);
 mesh(kit,drum,metal,0,.89,-.076,.21,.045,.19);
 mesh(kit,drum,0x593322,0,.19,.01,.23,.095,.19);
 mesh(kit,drum,index===0?0x1e7157:metal,0,.58,-.08,.2,.09,.2);
 if(index===1)mesh(kit,rock,hair,0,.61,-.203,.164,.219,.1);
 for(const side of [-1,1]){
   mesh(kit,rock,metal,.205*side,.5,-.046,.14,.096,.178);
   limb(kit,[.2*side,.51,-.045],[.28*side,.3,-.33],.078,cloth);
   limb(kit,[.28*side,.3,-.33],[.23*side,.32,-.52],.06,metal);
   limb(kit,[.12*side,.18,.08],[.45*side,-.05,-.21],.104,0x462739);
   limb(kit,[.45*side,-.05,-.21],[.55*side,-.31,.015],.077,0x291e29);
   limb(kit,[.23*side,.32,-.52],[.48*side,.01,-1.33],.016,0x653322);
   if(index===0||index===1&&side===1)mesh(kit,hide,0x276875,side*.092,.823,-.246,.073,.056,.036);
   if(index===2)mesh(kit,cone,metal,.133*side,.995,-.147,.046,.26,.043);
   if(index!==1)for(let i=0;i<6;i++)mesh(kit,rock,hair,side*.147,.79-i*.055,.05+i*.054,.053,.093,.084);
 }
 bake(kit);
 const cape=group(seat,0,.54,.06);
 for(let i=0;i<7;i++){
   mesh(cape,cube,i===0||i===6?metal:cloth,(i-3)*.056,-.07,(i%2)*.04+.4,.066,.022,.82).rotation.x=.17;
 }
 bake(cape);return {seat,cape};
}
function island(type){
 const p=new T.Group(),stone=0x514763,grassy=0x389676;
 mesh(p,rock,stone,0,-2.2,0,4,3.7,3.6);
 mesh(p,rock,grassy,0,.06,0,4.2,1.27,3.7);
 for(let i=0;i<9;i++){
   const x=sin(i*2.4)*2.8,z=cos(i*2.4)*2.45;
   mesh(p,rock,i%2?0x75617b:0x43445e,x,-2,z,1,1+i%4,1.1);
   if(i%3!==1){
     mesh(p,cone,i%2?0x136359:0x1c5060,x,1.6,z,.8,2.7+i%3,.8);
     mesh(p,cone,0x61b782,x,2.35,z,.6,2,.6);
   }
 }
 if(type!==1){
   for(let i=0;i<5;i++){
     const x=i*.19-.43;
     mesh(p,cube,i%2?0x90faff:0x4dbad9,x,-3.5,3.12,.196,9.29, .23);
     mesh(p,rock,0xddffff,x,-7.77,3.22,.64,.42+i%2*.31,.69);
   }
 }
 if(type===0){
   for(const s of [-1,0,1]){
     const h=s===0?6:3;
     mesh(p,cone,0xffbe61,s*1.45,h+2.45,0,.12,1.3,.12);
     mesh(p,drum,0xffdea1,s*1.45,h/2,0,.83,h,.83);
     mesh(p,cone,0xc73449,s*1.45,h+1.05,0,1.21,2.35,1.21);
     for(let k=0;k<5;k++){
       mesh(p,cube,0x443159,s*1.45+sin(k*1.25)*.82,h-.64,cos(k*1.25)*.82,.29,.72,.12).rotation.y=k*1.25;
     }
     mesh(p,jewel,0xffc453,s*1.45,h+2.4,0,.18,.4,.18);
   }
 }else if(type===1){
   for(let i=-1;i<2;i++)mesh(p,jewel,0x63ddef,i,2,.2,.83,i===0?3.7:2,.8).rotation.z=-i*.33;
 }else{
   for(let i=0;i<4;i++){
     mesh(p,cube,0xffe1b3,0,1+i*1.25,0,2.6-i*.39,1.25,2.3-i*.38);
     mesh(p,cone,0x245365,0,1.96+i*1.25,0,2.7-i*.38,1.3,2.7-i*.38);
   }
 }
 bake(p);return p;
}
const palettes=[
 [0x167acf,0xfff1c7,0x2caaba,0xffda77],
 [0x572994,0xff986d,0x492873,0xffdd87],
 [0x08123f,0x3768ae,0x0a3059,0x92faff]
];
export function world(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:"high-performance"});
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(60,1,.2,245);
 scene.fog=new T.FogExp2(0xffefd7,.015);
 scene.add(new T.HemisphereLight(0xfffaff,0xc5a1db,2.32));
 const light=add(scene,new T.DirectionalLight(0xffefc6,2.15),-8,14,6);
 add(scene,new T.DirectionalLight(0xaaffff,1.12),7,1,-6);
 const horizon=new T.TextureLoader().load("./fjord.webp");
 horizon.colorSpace=T.SRGBColorSpace;
 const sky=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
 uniforms:{photo:{value:horizon},tint:{value:new T.Color()},time:{value:0}},
 vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 dir;uniform sampler2D photo;uniform vec3 tint;uniform float time;
 void main(){
   vec3 d=normalize(dir);
   vec2 uv=vec2(.5+atan(d.x,-d.z)*.39,.55+asin(d.y)*.54);
   float lake=1.-smoothstep(.31,.35,uv.y);
   uv.x+=lake*.003*sin(uv.y*580.+time*2.);
   vec3 col=texture2D(photo,clamp(uv,.001,.999)).rgb;
   col*=tint;
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
 }`});
 mesh(scene,new T.SphereGeometry(180,48,32),sky,0,0,0);
 const sparkle=new T.BufferGeometry(),dust=[];
 for(let i=0;i<900;i++)dust.push(sin(i*1.34)*47,cos(i*23)*33,-i%80);
 sparkle.setAttribute("position",new T.Float32BufferAttribute(dust,3));
 const specks=add(scene,new T.Points(sparkle,new T.PointsMaterial({size:.107,color:0xfffac3})));
 const rocks=[0,1,2].map(island);
 const land=Array.from({length:24},(_,i)=>{
   const o=rocks[i%3].clone(),s=i%2?1:-1;
   o.scale.setScalar(.68+(i*73%9)/9);
   return add(scene,o,s*(12+i*53%18),-4+(i*33%12),-i*6);
 });
 // Slipstreams are rebuilt from the actual wing positions in camera space.
 const streams=[-1,1].map(sign=>{
   const path=new T.BufferGeometry();
   path.setAttribute("position",new T.BufferAttribute(new Float32Array(54),3));
   const line=add(scene,new T.Line(path,new T.LineBasicMaterial({color:0xffefa4,transparent:true,opacity:.82})));
   line.frustumCulled=false;return {path,sign,line};
 });
 const player=dragon(scene),boss=dragon(scene,true);
 const riders=[0,1,2].map(index=>rider(player.body,index));
 boss.body.rotation.y=pi;boss.body.scale.setScalar(2.35);
 const ring=new T.TorusGeometry(1,.075,8,40),pools=new Map();
 const glow=c=>new T.MeshBasicMaterial({color:c});
 const gold=glow(0xffd545),cyan=glow(0x83ffff),hot=glow(0xff1948),white=glow(0xfffbe2);
 function entity(kind){
   const obj=group(scene);
   if(kind==="gate"||kind==="ring"){
     const r=kind==="gate"?1.84:1.23;
     mesh(obj,ring,kind==="gate"?cyan:gold,0,0,0,r);
     mesh(obj,ring,white,0,0,0,r*.91);
     for(let i=0;i<4;i++)mesh(obj,jewel,0xff9838,sin(i*pi/2)*r,cos(i*pi/2)*r,0,.21,.29,.2);
   }else if(kind==="mine"){
     mesh(obj,rock,0x4a1647,0,0,0,.74);
     for(let i=0;i<8;i++)mesh(obj,cone,hot,sin(i*pi/4)*.86,cos(i*pi/4)*.86,0,.18,.75,.17).rotation.z=-i*pi/4;
     mesh(obj,jewel,hot,0,0,.68,.39,.46,.22);
   }else{
     mesh(obj,jewel,cyan,0,0,0,.47,.81,.47);
     mesh(obj,ring,gold,0,0,0,.74);
   }
   return obj;
 }
 const shards=Array.from({length:36},()=>mesh(scene,jewel,gold,0,0,0,.12));
 let burstTime=-1,origin=new T.Vector3(),t=0;
 const shield=mesh(scene,new T.IcosahedronGeometry(2.12,1),new T.MeshBasicMaterial({color:0x71fffe,transparent:true,opacity:.35,wireframe:true}),0,0,0);
 const ray=mesh(scene,drum,cyan,0,0,0,.16,1,.16);
 function resize(){
   camera.aspect=canvas.clientWidth/canvas.clientHeight;
   camera.fov=camera.aspect<1?86:58;camera.updateProjectionMatrix();
   renderer.setPixelRatio(Math.min(devicePixelRatio,1.5,1150/Math.max(canvas.clientWidth,canvas.clientHeight)));
   renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
 }
 resize();window.addEventListener("resize",resize);
 function zone(i){
   const b=palettes[i][1];
   sky.uniforms.tint.value.setHex([0xfff8f5,0xff917d,0x4862ad][i]);
   scene.fog.color.setHex(b);
   light.color.setHex(i===2?0x98d8ff:0xffedca);
 }
 zone(0);
 return {zone,burst(x,y,bad){
   burstTime=t;origin.set(x,y,0);
   shards.forEach(o=>o.material=bad?hot:gold);
 },draw(state,dt){
   t+=dt;sky.uniforms.time.value=t;
   const {x,y,bank,objects,distance,menu,fight}=state;
   const portrait=camera.aspect<1;
   const side=document.documentElement.dir==="rtl"?-1:1;
   camera.position.set(menu?0:x*.36,menu?4.4:5.85+(y-3)*.27,menu?9:portrait?Math.max(12,6.7/camera.aspect):10);
   camera.lookAt(menu?0:x*.27,menu?3.7:3.25,-6);camera.rotateZ(menu?0:-bank*.12);
   camera.updateMatrixWorld();
   player.body.position.set(menu?(portrait?0:2.55*side):x,menu?(portrait?6.1:3.8)+sin(t*2)*.2:y,menu?1:0);
   player.body.scale.setScalar(menu?(portrait?.94:1.28):1);
   player.body.rotation.set(menu?.1:-state.pitch,menu?pi-side*(.6+sin(t*.6)*.34):bank*.26,menu?.14:bank);
   player.animate(t);
   riders.forEach(({seat,cape},i)=>{
     seat.visible=state.rider===i;
     cape.rotation.x=.09+.13*sin(t*6);
     seat.rotation.z=-bank*.42;
   });
   for(const {path,sign,line} of streams){
     line.visible=!menu;
     const attr=path.attributes.position;
     for(let j=0;j<18;j++){
       const u=j/17,flap=.08+.46*sin((t-u*.34)*4);
       attr.setXYZ(j,x+sign*(.33+2.7*cos(flap))+bank*u*2,y+sign*bank*2.6+.21+.52*sin((t-u*.34)*4-1.2)+2.7*sin(flap)-u*.5,6*u-1.05);
     }
     attr.needsUpdate=true;
   }
   boss.body.visible=fight&&!menu;
   const fall=state.fall||0;
   boss.body.rotation.z=fall*3;
   boss.body.position.set(3*sin(t*1.47),9+cos(t*1.9)-7*fall*fall,-16);boss.animate(t*1.22);
   ray.visible=state.beam>0;
   if(ray.visible){
     const dest=(fight?boss.body.position.clone():new T.Vector3(x,y,-30)).sub(player.body.position);
     ray.position.copy(player.body.position).addScaledVector(dest,.5);
     ray.scale.set(state.beam,dest.length(),state.beam);
     ray.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dest.normalize());
   }
   shield.visible=state.guard>0;shield.position.copy(player.body.position);
   land.forEach((o,i)=>o.position.z=((distance+144-i*6)%144)-126);
   specks.position.z=distance%45;
   for(const list of pools.values())for(const obj of list)obj.visible=false;
   for(const e of objects){
     if(!pools.has(e.kind))pools.set(e.kind,[]);
     const list=pools.get(e.kind);
     let obj=list.find(o=>!o.visible);
     if(!obj){obj=entity(e.kind);list.push(obj);}
     obj.visible=true;obj.position.set(e.x,e.y,e.z);obj.rotation.z=t*(e.kind==="mine"?2:.65);
     if(e.label){
       const v=obj.position.clone().project(camera);
       const target=portrait?50+e.x*6.3:50+e.x*4.2;
       const gap=Math.max(32,Math.min(innerWidth*.105,80));
       const offset=Math.max(0,Math.min(1,1+e.z/19));
       const pct=target*(1-offset)+(v.x+1)*50*offset;
       const center=innerWidth*pct/100;
       e.label.style.left=Math.max(gap,Math.min(innerWidth-gap,center))+"px";
       e.label.style.top=Math.max(28,Math.min(72,(1-v.y)*50-9+offset*4))+"%";
     }
   }
   shards.forEach((o,i)=>{
     const age=t-burstTime;o.visible=age<.78;
     if(o.visible)o.position.set(origin.x+sin(i*2.4)*age*5,origin.y+cos(i*2.4)*age*5-age*age*3,age*(i%8));
   });
   renderer.render(scene,camera);
 }};
}
