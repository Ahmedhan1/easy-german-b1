import * as T from "../drache/three.mjs";
export const {PI:pi,sin,cos}=Math,V=T.Vector3;
const loader=new T.TextureLoader();
const atlas=loader.load("./materials.webp");
atlas.colorSpace=T.SRGBColorSpace;
function tile(i,x,y=x){
 const canvas=document.createElement("canvas");canvas.width=canvas.height=512;
 const m=new T.CanvasTexture(canvas);m.colorSpace=T.SRGBColorSpace;m.wrapS=m.wrapT=T.MirroredRepeatWrapping;
 m.repeat.set(x,y);m.anisotropy=4;
 let polls=0;
 function fill(){
   if(!atlas.image){if(++polls<200)setTimeout(fill,60);return;}
   const s=atlas.image.width/2;
   canvas.getContext("2d").drawImage(atlas.image,i%2*s+4,Math.floor(i/2)*s+4,s-8,s-8,0,0,512,512);m.needsUpdate=true;
 }
 fill();return m;
}
export const mat=(color,map=null,shine=0)=>new T.MeshPhongMaterial({color,map,shininess:shine,specular:shine?0x554336:0,side:T.DoubleSide});
const scales=mat(0xffffff,tile(2,2,2),26),gold=mat(0xf0b963,null,32),horn=mat(0xeac999,null,16),iron=mat(0x263846,null,24);
const wing=mat(0xffce9a,tile(3),7);
export const stone=mat(0xe8d1b7,tile(0,2,3)),grass=mat(0xf8edbf,tile(1,64)),roof=mat(0x34506a,tile(2)),bark=mat(0x8c502c,tile(3));
const cache=new Map(),ball=new T.SphereGeometry(1,16,12),box=new T.BoxGeometry(),point=new T.ConeGeometry(1,1,10),tube=new T.CylinderGeometry(1,1,1,12),gem=new T.IcosahedronGeometry(1,0);
export function put(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
export const group=(p,x,y,z)=>put(p,new T.Group(),x,y,z);
function make(p,g,c,x,y,z,a=1,b=a,d=a){
 if(typeof c==="number"){if(!cache.has(c))cache.set(c,mat(c));c=cache.get(c)}
 const o=put(p,new T.Mesh(g,c),x,y,z);o.scale.set(a,b,d);o.castShadow=o.receiveShadow=true;return o;
}
export const block=(p,...a)=>make(p,box,...a),round=(p,...a)=>make(p,ball,...a),cone=(p,...a)=>make(p,point,...a),cyl=(p,...a)=>make(p,tube,...a),rock=(p,...a)=>make(p,gem,...a);
export function rod(p,a,b,r,c){
 const start=new V(...a),end=new V(...b),m=start.clone().lerp(end,.5);
 const o=cyl(p,c,m.x,m.y,m.z,r,start.distanceTo(end),r);
 o.quaternion.setFromUnitVectors(new V(0,1,0),end.sub(start).normalize());return o;
}
// Batch static details per geometry and material in local coordinates.
export function batch(root){
 root.updateWorldMatrix(true,true);const inv=root.matrixWorld.clone().invert(),buckets=new Map();
 root.traverse(o=>{
   if(!o.isMesh||o.isInstancedMesh)return;
   const id=o.geometry.id+"-"+o.material.id;
   if(!buckets.has(id))buckets.set(id,[]);
   buckets.get(id).push(o);
 });
 for(const group of buckets.values()){
   if(group.length<2)continue;
   const {geometry,material}=group[0],mesh=new T.InstancedMesh(geometry,material,group.length);
   group.forEach((o,i)=>{mesh.setMatrixAt(i,inv.clone().multiply(o.matrixWorld));o.removeFromParent()});
   mesh.receiveShadow=mesh.castShadow=true;root.add(mesh);
 }
}
// A tapered tube with a parallel-transport frame and lengthwise texture coordinates.
function taper(p,nodes,c,sides=10){
 const curve=new T.CatmullRomCurve3(nodes.map(n=>new V(...n))),segments=nodes.length*3;
 const frame=curve.computeFrenetFrames(segments,false),xyz=[],uv=[],index=[];
 for(let i=0;i<=segments;i++){
   const f=i/segments,u=f*(nodes.length-1),k=Math.min(nodes.length-2,Math.floor(u)),pos=curve.getPoint(f);
   const radius=T.MathUtils.lerp(nodes[k][3],nodes[k+1][3],u-k);
   for(let j=0;j<=sides;j++){
     const a=j*2*pi/sides,v=pos.clone().addScaledVector(frame.normals[i],cos(a)*radius).addScaledVector(frame.binormals[i],sin(a)*radius);
     xyz.push(...v.toArray());uv.push(j/sides,f);
     if(i&&j){const b=i*(sides+1)+j;index.push(b-1,b-sides-2,b,b,b-sides-2,b-sides-1)}
   }
 }
 const g=new T.BufferGeometry();g.setIndex(index);g.setAttribute("position",new T.Float32BufferAttribute(xyz,3));
 g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();return make(p,g,c,0,0,0);
}
function membrane(p,a,b,c){
 const g=new T.PlaneGeometry(1,1,10,8),attr=g.attributes.position;
 for(let i=0;i<attr.count;i++){
   const u=attr.getX(i)+.5,v=attr.getY(i)+.5;
   const point=new V(...b).lerp(new V(...c),u);
   point.lerp(new V(...a),1-v*(1-.13*sin(pi*u)));
   point.y+=.24*sin(pi*v)*sin(pi*u);
   attr.setXYZ(i,...point.toArray());
 }
 g.computeVertexNormals();make(p,g,wing,0,0,0);
}
export function beast(scene){
 const body=group(scene),chest=group(body),neck=group(body,0,.29,-.95),head=group(neck,0,.85,-1.36);
 const wings=[],feet=[],tail=[];
 round(chest,scales,0,0,0,.81,.83,1.75);
 round(chest,0x927552,0,-.25,-.13,.65,.65,1.5);
 taper(neck,[[0,-.2,.46,.73],[0,.06,0,.66],[0,.72,-.62,.45],[0,.82,-1.46,.41]],scales,20);
 round(head,scales,0,.02,-.12,.6,.47,.75);round(head,scales,0,-.09,-.81,.43,.28,.73);
 const jaw=group(head,0,-.24,-.28);
 round(jaw,0x462127,0,-.08,-.57,.405,.096,.67);
 round(jaw,scales,0,-.19,-.54,.41,.16,.72);
 for(let i=0;i<9;i++)cone(chest,i%2?horn:gold,0,.77-i*.008,-.88+i*.27,.13,.68-i*.033,.19).rotation.x=.61;
 for(let i=0;i<6;i++)cone(neck,gold,0,.67+i*.12,-i*.21,.12,.46,.18).rotation.x=.72;
 for(const s of [-1,1]){
   const side=group(head);side.scale.x=s;
   taper(side,[[.34,.26,.03,.21],[.55,.47,.35,.17],[.78,.65,.8,.102],[.83,.98,1.25,.004]],horn,12);
   for(let i=0;i<4;i++)taper(side,[[.43,.21-i*.13,.025,.123],[.61,.28-i*.16,.31,.082],[.84,.39-i*.21,.87-i*.06,.002]],i%2?gold:scales);
   round(side,0x0d1017,.448,.094,-.508,.17,.143,.19);
   round(side,new T.MeshBasicMaterial({color:0xffbf36}),.495,.102,-.57,.134,.106,.14);
   round(side,0x0b0909,.56,.1,-.67,.035,.101,.041);
   round(side,scales,.44,.244,-.5,.205,.117,.37).rotation.x=-.31;
   round(side,0x150a0b,.243,.074,-1.275,.083,.077,.165);
   for(let j=0;j<7;j++)cone(side,horn,.39-.004*j*j,-.341,-.53-j*.132,.051,j%3?.143:.224,.06).rotation.z=pi;
   for(const z of [-.83,1]){
     const leg=group(body,.53*s,-.22,z);feet.push(leg);
     round(leg,scales,0,-.19,0,.32,.57,.45);
     taper(leg,[[0,-.27,0,.26],[.13*s,-.64,.18,.2],[.17*s,-1.21,-.12,.14]],scales);
     round(leg,scales,.17*s,-1.22,-.23,.235,.127,.35);
     for(let j=-1;j<=1;j++)taper(leg,[[.17*s+j*.112,-1.22,-.36,.08],[.17*s+j*.16,-1.24,-.55,.065],[.17*s+j*.17,-1.36,-.68,.002]],horn,6);
     batch(leg);
   }
   const root=group(body,s*.5,.31,-.55);root.scale.x=s;
   const elbow=group(root,1.67,.67,-.39);
   taper(root,[[0,0,.09,.24],[.84,.23,.14,.18],[1.67,.67,-.39,.12]],scales);
   membrane(root,[0,0,0],[1.67,.67,-.39],[.4,-.11,1.86]);
   const tips=[[3.69,.36,-1.12],[3.21,.27,.54],[2.68,.14,1.91],[1.49,-.15,2.97],[-.12,-.5,3.14],[-1.32,-.78,2.2]];
   tips.forEach((v,i)=>{
     taper(elbow,[[0,0,0,i===0?.13:.077],[v[0]*.57,v[1]*.5+.10,v[2]*.55,.06],[...v,.009]],i===0?scales:horn,7);
     if(i)membrane(elbow,[0,0,0],tips[i-1],v);
   });
   taper(elbow,[[0,0,0,.14],[.07,.18,-.13,.07],[.18,.53,-.21,.003]],horn);
   wings.push({root,elbow,s});
 }
 let base=body;
 for(let j=0;j<11;j++){
   const joint=group(base,0,j?0:-.01,j?.4:1.02),r=.55-j*.047;
   round(joint,scales,0,0,0,r,r,.53-j*.019);cone(joint,gold,0,r,0,.09,.33,.15).rotation.x=.55;
   if(j===10)rock(joint,horn,0,0,.52,.18,.34,.66);
   tail.push(joint);base=joint;
 }
 round(chest,0x5a2816,0,.75,.02,.62,.23,.64);
 for(const z of [-.39,.45])round(chest,gold,0,.77,z,.61,.22,.115);
 batch(chest);head.remove(jaw);batch(head);head.add(jaw);
 let lift=0;
 const hide=scales.clone(),sail=wing.clone();
 body.traverse(o=>{if(o.material===scales)o.material=hide;if(o.material===wing)o.material=sail});
 return {body,head,tint(i){
   hide.color.set([0xffffff,0x61ff83,0xff6844,0x9efaff][i]);
   sail.color.set([0xffce9a,0xa6f572,0xff5b25,0x90dcff][i]);
 },pose(t,flying,turn,fire){
   lift+=(Number(flying)-lift)*.15;
   neck.rotation.y=turn*.35+.06*sin(t);neck.rotation.x=.07*sin(t*2)-lift*.17;
   jaw.rotation.x=fire?-.57:-.075-.045*sin(t*3);
   wings.forEach(({root,elbow,s})=>{
     root.rotation.z=s*(lift*(.07+.51*sin(t*4.8))+(1-lift)*.49);
     elbow.rotation.y=-(1-lift)*.93;
     elbow.rotation.z=lift*.34*sin(t*4.8-1)-(1-lift)*.79;
   });
   feet.forEach((leg,i)=>leg.rotation.x=-lift*(i%2?1.19:.78));
   tail.forEach((part,i)=>{part.rotation.y=.094*sin(t*2.6-i*.48)+turn*.11;part.rotation.x=.03*sin(t*3-i*.42)+(i===0?.2:0)});
 }};
}
export function knight(parent,team=0){
 const body=group(parent),coat=[0x146475,0x8c1821,0x613987,0x246542][team],arms=[],legs=[];
 round(body,iron,0,1.24,0,.37,.49,.24);
 round(body,0x95543c,0,1.89,-.02,.211,.258,.2);
 round(body,iron,0,1.98,.025,.25,.247,.239);
 block(body,gold,0,1.965,-.203,.38,.06,.08);
 block(body,gold,0,1.89,-.226,.043,.17,.06);
 cone(body,coat,0,2.23,.04,.092,.28,.092);
 cyl(body,0x512f22,0,1.01,0,.32,.11,.28);
 for(const side of [-1,1]){
   const arm=group(body,side*.368,1.48,0),leg=group(body,side*.181,.941,0);
   arms.push(arm);legs.push(leg);
   round(arm,gold,0,0,0,.207,.155,.212);cyl(arm,iron,0,-.311,0,.117,.591,.13);
   round(arm,0x552e20,0,-.64,-.04,.121);
   cyl(leg,coat,0,-.231,0,.15,.46,.15);cyl(leg,iron,0,-.65,0,.129,.42,.131);
   block(leg,0x33202a,0,-.858,-.068,.246,.14,.36);
 }
 const sword=group(arms[1],0,-.58,-.09);
 block(sword,gold,0,0,-.18,.5,.081,.11);block(sword,0xe4faff,0,0,-.85,.115,.056,1.36);
 cone(sword,0xfff8cc,0,0,-1.605,.067,.22,.065).rotation.x=-pi/2;
 cyl(arms[0],coat,-.132,-.375,-.097,.36,.082,.36).rotation.z=pi/2;
 const cape=group(body,0,1.535,.19);
 block(cape,coat,0,-.568,0,.59,1.16,.068);block(cape,gold,0,-1.10,.033,.591,.044,.02);
 return {body,pose(t,walk,swing,mounted){
    legs.forEach((l,i)=>{l.rotation.x=mounted?.95:walk*sin(t*10+i*pi)*.69;l.rotation.z=mounted?(i?1:-1)*.63:0});
    arms[0].rotation.x=mounted?.9:walk*sin(t*10)*.5;
    arms[1].rotation.x=.34+swing*1.48;arms[1].rotation.y=swing*1.24-.59;cape.rotation.x=-.22-.34*walk-.1*sin(t*5);
    sword.visible=!mounted;
 }};
}
