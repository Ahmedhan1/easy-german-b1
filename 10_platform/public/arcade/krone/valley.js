import {islands,islandAt,shore} from "./isles.js";
import {coast} from "./coast.js";
import {skyDuel} from "./sky.js";
import {ports,channel} from "./frontier.js";
import * as T from "../drache/three.mjs";
import {V,pi,sin,cos,mat,group,block,round,cyl,cone,rock,rod,put,batch,stone,grass,roof,bark,beast,knight} from "./models.js";
const clamp=T.MathUtils.clamp;
export const ground=(x,z)=>{
 const r=Math.hypot(x,z),edge=clamp((r-39)/34,0,1);
 if(r>258){
   const id=islandAt(x,z);
   if(id<0)return -4;
   const [a,b]=islands[id];return shore(x-a,z-b);
 }
 const river=Math.abs(Math.abs(x)-channel(z));
 const road=clamp((Math.abs(z)-4)/9,0,1);
 if(road===0&&Math.abs(x)<160)return 2;
 const h=2+edge*(3.8*sin(x*.091)*cos(z*.096)+1.9*cos(x*.22+z*.075)+1.4*sin(z*.17)+2.6)-Math.max(0,r-233)*.46;
 if(river<15)return -2+(h+2)*clamp((river-7)/8,0,1);
 const town=Math.min(Math.hypot(Math.abs(x)-158,z),Math.hypot(x,z+174));
 return 2+(h-2)*clamp((town-27)/12,0,1)*Math.max(road,clamp((Math.abs(x)-160)/18,0,1));
};
export const positions=[[-18,9],[18,9],[-29,-6],[29,-6],[-16,-24],[16,-24],[0,28],[-31,21],[31,21]];
const cream=0xf0ce93,wood=0x4a2b1e,brass=0xe5a741;
const glow=new T.MeshBasicMaterial({color:0xffc35c});
function pole(p,x,y,z,color){
 cyl(p,wood,x,y+1.52,z,.061,3.3,.061);cone(p,brass,x,y+3.32,z,.15,.49,.15);
 block(p,color,x+.909,y+2.49,z,1.8,1.04,.043);block(p,brass,x+.86,y+2.49,z,.49,.49,.062).rotation.z=pi/4;
}
function tower(p,x,z,h,cap){
 const a=group(p,x,0,z);
 cyl(a,stone,0,h*.5,0,1.91,h,1.91);
 for(let i=0;i<3;i++)cyl(a,stone,0,[.53,h-1.6,h][i],0,2.08,i===0?1.21:.4,2.08);
 cyl(a,wood,0,h+.4,0,1.96,.82,1.96);
 for(let i=0;i<12;i++){
   const y=i*pi/6;
   block(a,stone,2*sin(y),h+.7,2*cos(y),.58,1.06,.51).rotation.y=y;
   if(i%2===0)block(a,glow,1.91*sin(y),h-2.98,1.91*cos(y),.34,1.31,.095).rotation.y=y;
 }
 if(cap){
   cone(a,roof,0,h+3.17,0,2.48,5.8,2.48);
   cone(a,brass,0,h+5.85,0,.35,1.62,.35);pole(a,0,h+6,0,0x9c1c22);
 }else pole(a,0,h+.55,0,0x136879);
}
function fortress(p){
 block(p,stone,0,4,0,11,8,9);
 block(p,stone,0,9,-1,7,6,6);
 cone(p,roof,0,13.25,-1,5.62,5.12,5.62);
 tower(p,0,-2,14,true);
 for(const s of [-1,1]){
   tower(p,s*5,3.72,8,true);tower(p,s*5,-4,10,true);
   block(p,0x842423,s*2.53,5.92,4.61,1.13,4,.14);
   block(p,brass,s*2.53,6.26,4.688,.72,.72,.135).rotation.z=.785;
   for(let j=0;j<3;j++)block(p,glow,s*(.7+j*.96),10.06,2.04,.38,1.46,.2);
 }
 block(p,wood,0,2,4.57,3.42,4,.32);
 for(let i=0;i<11;i++){
   block(p,i%2?wood:0x80472c,(i-5)*.286,2,4.79,.272,3.85,.19);
   block(p,stone,(i-5)*.75,8.44,4.21,.48,1,.67);
 }
 for(const y of [1,3.16])block(p,0x302c28,0,y,4.96,3.26,.183,.14);
}
function house(p,type,lv,tiles=0x963f29,plaster=cream){
 const h=2.81+lv*.61;
 block(p,plaster,0,h/2,0,5.22,h,4.7);
 block(p,stone,0,.31,0,5.55,.72,4.93);
 for(let i=-2;i<=2;i++)block(p,wood,i*1.24,h/2,0,.14,h,4.885);
 for(const i of [-1,1]){
   block(p,wood,0,h-.15,i*2.3,5.51,.23,.32);
   block(p,type===3?roof:tiles,0,h+.97,i*1.45,6,.32,3.72).rotation.x=i*.611;
   block(p,glow,1.8*i,1.81,2.38,.79,.91,.215);
 }
 block(p,wood,0,1.36,2.49,1.46,2.72,.27);
 cyl(p,stone,1.82,h+2.01,-.33,.48,2.82,.48);
 if(type===3){cyl(p,stone,-3.2,.55,1,1.03,1.3,1.03);cone(p,glow,-3.2,1.72,1,.83,1.72,.83);}
 if(type===5){for(let i=0;i<8;i++)rock(p,stone,3.3+.71*sin(i),.63+.48*cos(i*3),1.18*i-4,1,.91,.93);}
 if(type===4){for(let j=0;j<4;j++)cyl(p,bark,-3,.32+j*.46,1,.31,3,.31).rotation.x=pi/2;}
 if(type===0){for(let j=-2;j<=2;j++)block(p,0xd8ae44,j*1.14,.33,-4,.99,.66,2.46);}
}
function scenery(scene){
 const land=group(scene);
 let seed=977;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const geo=new T.PlaneGeometry(558,558,248,248);geo.rotateX(-pi/2);
 const a=geo.attributes.position,cols=[];
 for(let i=0;i<a.count;i++){
   const x=a.getX(i),z=a.getZ(i),y=ground(x,z);
   a.setY(i,y);
   const path=Math.abs(z)<2.4&&Math.abs(x)>35&&Math.abs(x)<158||Math.min(Math.abs(x),Math.abs(z-9),Math.abs(z+20))<2.8&&Math.hypot(x,z)<47;
   const color=new T.Color(path?0xeec8a3:y<1.4?0xeac999:z<-115?0xe9f4ff:x>113?0xc59274:0xb3c996).multiplyScalar(.72+.25*sin(x*.31+z*.17)+.13*rand());
   cols.push(...color.toArray());
 }
 geo.setAttribute("color",new T.Float32BufferAttribute(cols,3));geo.computeVertexNormals();grass.vertexColors=true;
 const soil=put(scene,new T.Mesh(geo,grass));soil.receiveShadow=true;
 for(const z of [9,-20])block(land,0xbb9966,0,.059+2,z,82,.1,3.5);
 block(land,0xc5a371,0,2.054,14,4,.108,40);
 // Irregular stone verges and lit wayposts mark the roads at dusk.
 for(const road of [9,-20])for(const side of [-1,1])for(let i=-40;i<=40;i++){
   const z=road+side*1.82;
   block(land,i%3?0x92785a:0xb89a7a,i,2.13,z,.96,.18,.34);
   if(Math.abs(i)%17===6){
     cyl(land,wood,i,3.15,z,.085,2.3,.11);
     block(land,glow,i,4.46,z,.34,.53,.34);
     cone(land,0x2d3c4d,i,4.89,z,.43,.43,.43);
   }
 }
 for(let i=0;i<1150;i++){
   const a=rand()*2*pi,r=44+rand()**1.5*191,x=r*sin(a),z=r*cos(a),y=ground(x,z);
   if(ports.some(([a,b])=>Math.hypot(x-a,z-b)<26)||y<.9||Math.abs(x)<4||Math.abs(z)<4)continue;
   const size=.45+rand()*.93;
   if(i%5===0){
     rock(land,stone,x,y,z,2.9*size,4.7*size,3.1*size).rotation.z=rand();continue;
   }
   cyl(land,wood,x,y+size*1.73,z,.18,3.6*size,.18);
   if(i%3===1&&z>-115){
     const leaf=x>110?[0x882c12,0xd86a21,0xf1a23a]:[0x143726,0x326b37,0x719339];
     for(let branch=0;branch<6;branch++){
       const a=branch*2.4;
       rock(land,leaf[branch%3],x+size*1.35*sin(a),y+size*(3.26+branch*.39),z+size*1.35*cos(a),1.85*size,1.6*size,1.69*size).rotation.y=a;
     }
     continue;
   }
   const green=z<-115?0xc7e1e5:x>113?0x974929:[0x183c2e,0x275841,0x3b612d,0x8b581b][i%4];
   for(let j=0;j<3;j++){
     const crown=cone(land,green,x,y+(2.41+1.32*j)*size,z,(1.65-j*.31)*size,3.95*size,(1.65-j*.31)*size);
     crown.rotation.z=.16*sin(i*j);
   }
 }
 for(let i=0;i<820;i++){
   const x=(rand()-.5)*82,z=(rand()-.5)*82;
   if(Math.abs(x)<3.8||Math.abs(z-9)<2.6||Math.abs(z+20)<2.6)continue;
   cone(land,0x557533,x,2.16,z,.095,.32+rand()*.51,.086).rotation.z=rand()-.5;
   if(i%4===0)rock(land,i%8?0xffbd48:0xebeecc,x,2.35,z,.129);
 }
 // Broken mountain ridges instead of repeated pointed peaks.
 const ridge=new T.PlaneGeometry(1,1,156,8),v=ridge.attributes.position;
 for(let i=0;i<v.count;i++){
   const a=(v.getX(i)+.5)*2*pi,u=v.getY(i)+.5;
   const radius=263+u*29+4*cos(a*11)+rand()*5;
   v.setXYZ(i,sin(a)*radius,Math.min(22,u*(17+5*sin(13*a)+7*cos(7*a)+rand()*10))*Math.min(1,Math.abs(sin(a*2))*4)-8,cos(a)*radius);
 }
 ridge.computeVertexNormals();
 put(land,new T.Mesh(ridge,mat(0x485064)));
 for(const [x,z] of [[-55,0],[55,0],[0,-66],[0,67]]){
   const out=group(land,x,ground(x,z),z);
   for(let i=-1;i<=1;i+=2){cyl(out,stone,i*3,3.4,0,.81,6.8,.81);pole(out,i*3,6.8,0,0x822121)}
   if(x!==0)out.rotation.y=pi/2;
   if(z<0){
     for(const i of [-1,1]){cyl(out,stone,4*i,.92,0,.92,1.83,.92);cone(out,glow,4*i,2.86,0,.83,2.47,.83);}
   }
   if(x>0)for(let i=0;i<20;i++)rock(out,i%3===0?glow:stone,6+2*sin(i*16),.54+.9*cos(i*23),4*sin(i*10),1.14,1.73,1.1);
   if(x<0)for(let i=0;i<5;i++)cyl(out,bark,-4.84,.52+i*.51,1,.38,4.87,.38).rotation.x=pi/2;
   if(z>0){cyl(out,stone,-5,.46,0,2.1,1.1,2.1);cyl(out,0x3ce1ef,-5,1,0,1.85,.2,1.85);}
   block(out,stone,0,6.6,0,8,1.1,1.8);
   rock(out,glow,0,6.58,.92,.62);
 }
 for(const side of [-1,1]){
   const bridge=group(land,89*side,2,0);
   for(let i=-15;i<=15;i++){
     block(bridge,i%2?0x975329:0xb67941,i,.05,0,.97,.19,7.8);
     if(i%3===0)for(const k of [-1,1]){
       cyl(bridge,bark,i,-1,3.7*k,.24,4.8,.22);
       if(i%6===0)rock(bridge,glow,i,1.58,3.7*k,.26);
     }
   }
   for(const k of [-1,1])block(bridge,wood,0,.96,3.7*k,31,.18,.2);
 }
 const fort=group(scene,0,2,-7);fortress(fort);
 for(let i=0;i<9;i++){
   const [x,z]=positions[i];
   block(land,0x86704b,x,2.09,z,7.5,.15,7.5);pole(land,x-3,2,z-3,0x165772);
 }
 batch(land);batch(fort);return fort;
}
export function valley(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:innerWidth>820,powerPreference:"high-performance"});
 const gl=renderer.getContext(),ext=gl.getExtension("WEBGL_debug_renderer_info");
 const software=ext&&/swiftshader|llvmpipe/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL));
 let resolution=software?.75:1,frames=0,sample=0;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(60,1,.16,500);
 const skyMap=new T.TextureLoader().load("../drache/fjord.webp");
 skyMap.colorSpace=T.SRGBColorSpace;
 const sky=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{sky:{value:skyMap},bright:{value:1}},
 vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
 fragmentShader:`varying vec3 ray;uniform sampler2D sky;uniform float bright;
 void main(){vec3 d=normalize(ray);float a=atan(d.x,-d.z);
 vec3 c=texture2D(sky,vec2(.5+.49*sin(a),clamp(.51+.61*asin(d.y),.03,.99))).rgb;
 gl_FragColor=vec4(c*bright,1.);
 #include <colorspace_fragment>
 }`});
 const dome=put(scene,new T.Mesh(new T.SphereGeometry(350,40,24),sky));
 const tide={value:0};
 const surface=new T.MeshPhongMaterial({color:0x18677b,shininess:85,specular:0xafd0db});
 surface.onBeforeCompile=shader=>{
   shader.uniforms.tide=tide;
   shader.vertexShader="varying vec2 ocean;\n"+shader.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\n ocean=position.xy;");
   shader.fragmentShader="varying vec2 ocean; uniform float tide;\n"+shader.fragmentShader.replace("#include <normal_fragment_maps>",`
     #include <normal_fragment_maps>
     vec2 p=ocean*.72;
     p+=.58*vec2(sin(.33*p.y+tide),cos(.41*p.x-.8*tide));
     float drift=sin(.87*p.x+.72*p.y+tide*.68);
     float nearWater=1.-smoothstep(40.,155.,length(vViewPosition));
     float wave=sin(2.3*p.y+sin(p.x*1.8+tide)+tide*1.4);
     normal=normalize(normal+(.02+.06*nearWater)*vec3(cos(p.x*2.+tide),wave,drift));
     diffuseColor.rgb+=.012*wave*nearWater+.012*drift;`);
 };
 const water=put(scene,new T.Mesh(new T.PlaneGeometry(1700,1700),surface));
 water.rotation.x=-pi/2;
 const sun=put(scene,new T.DirectionalLight(0xffe2ad,2.21),-35,55,28);
 const hemi=put(scene,new T.HemisphereLight(0xcdeaff,0xc7a880,1.42));
 renderer.shadowMap.enabled=!software;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;renderer.shadowMap.type=T.PCFShadowMap;
 sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
 Object.assign(sun.shadow.camera,{left:-49,right:49,bottom:-49,top:49,near:1,far:155});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.055;
 scene.fog=new T.FogExp2(0xf7d9ad,.0105);
 const keep=scenery(scene),drawCoast=coast(scene,house,tower);
 const wyrm=beast(scene),player=knight(scene),buildings=[],raiders=[],folks=[],sparks=[];
 const flame=put(scene,new T.PointLight(0xff6600,0,12));
 const bolt=put(scene,new T.Mesh(new T.CylinderGeometry(.055,.055,1,6),glow));
 for(let i=0;i<27;i++)sparks.push(rock(scene,i%2?glow:new T.MeshBasicMaterial({color:0xff5110}),0,0,0,.2));
 for(const [x,z] of [[-6,5],[7,11],[-4,27]]){
   const a=knight(scene,folks.length===0?2:3);a.body.position.set(x,2,z);folks.push(a);
 }
 const cursor=put(scene,new T.Mesh(new T.RingGeometry(4.9,5.25,48),new T.MeshBasicMaterial({color:0xffca42,side:T.DoubleSide})));
 cursor.rotation.x=-pi/2;
 const districts=[],guardian=beast(scene);
 guardian.body.scale.setScalar(1.55);
 function build(builds,levels){
   levels.forEach((lv,i)=>{
     const prev=districts[i];
     if(prev?.lv===lv)return;
     if(prev){prev.o.traverse(a=>{if(a.isInstancedMesh)a.dispose()});scene.remove(prev.o)}
     const [x,z]=ports[i],o=group(scene,x,2,z);
     districts[i]={o,lv};
     if(i===3){
       if(!lv)return;
       for(const sign of lv===2?[1,-1]:[1]){
         const dock=group(o);dock.rotation.y=sign===1?0:pi;
         for(let j=4;j<21;j++)block(dock,bark,-j*.42,-.3,j,6,.51,.96);
         const ship=group(dock,-2.6,-1.83,14);
         cyl(ship,wood,0,0,0,1.64,1.52,1.03).scale.z=3.8;
         cyl(ship,wood,0,4,0,.13,8,.13);
         block(ship,cream,0,4.5,0,4.5,5,.12);block(ship,0xb52d25,0,4.5,.07,.72,5,.14);
         pole(ship,0,7,0,0x148e94);
       }
     }else{
       const tone=[0x198865,0xcb4119,0x52a4df][i];
       for(const side of [-1,1]){
         tower(o,side*7,-13,lv?10+lv*3:5,true);
         pole(o,side*7,lv?14+lv*3:9,-13,tone);
         if(lv)for(let j=0;j<lv+1;j++){
           const cottage=group(o,15*side,0,-8+9*j);
           cottage.rotation.y=-side*pi/2;house(cottage,i===1?3:0,lv);
         }
         if(lv===2)tower(o,side*9,16,11,true);
       }
       tower(o,0,-17,7+i*2+lv*5,lv>0);
       block(o,stone,0,2,-14,15,4,2);
       for(let j=-5;j<=5;j++)block(o,stone,j,4.34,-14,.6,1,2);
       cyl(o,tone,0,.08,0,4,.17,4);
     }
     batch(o);
   });
   renderer.shadowMap.needsUpdate=true;
   builds.forEach((b,i)=>{
     const key=JSON.stringify(b);if(buildings[i]?.key===key)return;
     if(buildings[i]){const old=buildings[i].o;old.traverse(a=>{if(a.isInstancedMesh)a.dispose()});scene.remove(old)}
     const [x,z]=positions[i],o=group(scene,x,2.2,z);
     if(b){
       const [type,lv]=b;
       if(type===1)tower(o,0,0,5+1.5*lv,true);
       else if(type===2){
         const wall=group(o);wall.rotation.y=Math.atan2(x,z);
         block(wall,stone,0,1.7,0,9,3.4+lv,1.3);
         for(let i=-4;i<=4;i++)block(wall,stone,i,3.51+lv*.5,0,.58,.95,1.42);
       }else house(o,type,lv);
       batch(o);
     }
     buildings[i]={o,key};
   });
 }
 function resize(){
   camera.aspect=canvas.clientWidth/canvas.clientHeight;
   camera.fov=camera.aspect<1?73:59;camera.updateProjectionMatrix();
   renderer.setPixelRatio(resolution*Math.min(devicePixelRatio,1.5,1260/Math.max(innerHeight,innerWidth)));renderer.setSize(innerWidth,innerHeight,false);
 }
 window.addEventListener("resize",resize);resize();
 const birds=Array.from({length:7},()=>{
   const bird=group(scene);
   for(const sign of [-1,1])block(bird,0x243442,sign*.48,0,0,1,.045,.29);
   return bird;
 });
 const dust=new T.BufferGeometry(),flake=new Float32Array(360*3);
 dust.setAttribute("position",new T.BufferAttribute(flake,3));
 const weather=put(scene,new T.Points(dust,new T.PointsMaterial({size:.14,transparent:true,opacity:.85,depthWrite:false})));
 weather.frustumCulled=false;
 const tailLight=new T.MeshBasicMaterial({transparent:true,opacity:.82,blending:T.AdditiveBlending,depthWrite:false});
 const trail=Array.from({length:40},()=>rock(scene,tailLight,0,0,0,.05));
 const dest=new V(),eye=new V();
 let started=false,lastMode="",lastMounted=false;
 function draw(s,t,dt){
   const {x,y,z,heading,mounted,mode,dragon}=s;
   if(dt>0&&mode==="play"){
     sample+=dt;frames++;
     if(frames===45){
       const next=sample>1.7?Math.max(.65,resolution-.15):sample<.86?Math.min(1,resolution+.1):resolution;
       if(!software&&next!==resolution){resolution=next;resize()}
       sample=frames=0;
     }
   }
   cursor.visible=mode==="build";
   if(cursor.visible){const [x,z]=positions[s.plot];cursor.position.set(x,2.29,z)}
   if(mode==="play"&&frames%4===0)renderer.shadowMap.needsUpdate=true;
   tide.value=t;
   scene.fog.density=mode==="design"?.002:.0105;
   wyrm.tint(s.breed);
   const coastId=islandAt(x,z,112);
   const zone=coastId>=0?coastId:x<-108?0:x>108?1:z<-119?2:-1;
   scene.fog.color.lerp(new T.Color([0xb5dccc,0xffb07a,0xc3e3ff,0xfcd092][zone]??0xf7d9ad),dt*2);
   weather.visible=zone>=0&&mode!=="design";
   if(weather.visible){
     weather.material.color.set([0xffed76,0xff782f,0xffffff,0xffe59c][zone]);
     weather.position.set(x,y,z);
     for(let i=0;i<flake.length;i+=3){
       flake[i]=21*sin(i*8.4)+sin(t+i);
       flake[i+1]=((i*7.73+t*(zone===2?-1.7:1.2))%23+23)%23-4;
       flake[i+2]=20*cos(i*4.71)+cos(t+i);
     }
     dust.attributes.position.needsUpdate=true;
   }
   guardian.body.visible=zone>=0&&mode!=="design";
   if(zone>=0){
     const [gx,gz]=coastId>=0?islands[coastId]:ports[zone],a=t*.38;
     guardian.tint((zone+1)%4);guardian.body.position.set(gx+24*cos(a),27+4*sin(t),gz+24*sin(a));
     guardian.body.rotation.set(0,a+pi,-.28);guardian.pose(t+.7,true,.3,false);
   }
   const d=mounted?s:dragon;
   const flight=d.y-ground(d.x,d.z)>1.2;
   wyrm.body.position.set(d.x,d.y+1.62+.063*sin(t*2),d.z);
   wyrm.body.rotation.set(0,-d.heading,flight?-s.bank*.4:0,"YXZ");
   wyrm.pose(t,flight,mounted?s.bank:0,s.fx>0&&mounted);
   tailLight.color.set([0x8fdcff,0x5bffff,0xff6126,0xffdf61][s.relic]);
   trail.forEach((p,i)=>{
     p.visible=mounted&&flight&&Math.abs(s.speed)>4;
     if(!p.visible)return;
     const u=(i/40+t*.85)%1,side=(i%2?1:-1)*(3.3+.29*sin(i*27)),back=u*8*Math.sign(s.speed);
     p.position.set(x+side*cos(heading)-back*sin(heading),y+1.7+.81*sin(t*4.8-u*2)+u*cos(i*46),
       z+side*sin(heading)+back*cos(heading));
     p.scale.setScalar((1-u)*(s.relic?.115:.055));
   });
   player.body.position.set(x,y+(mounted?1.59:0),z);
   player.body.rotation.y=-heading;
   player.pose(t,Math.min(1,Math.abs(s.speed)/6),mounted?0:sin(pi*s.fx/.46),mounted);
   folks.forEach((f,i)=>{f.pose(t,0,0,false);f.body.rotation.y=Math.atan2(f.body.position.x-x,f.body.position.z-z)});
   raiders.forEach(v=>v.body.visible=false);
   s.enemies.forEach((e,i)=>{
     if(!raiders[i])raiders.push(knight(scene,1));
     const a=raiders[i];a.body.visible=true;a.body.position.set(e.x,ground(e.x,e.z),e.z);a.body.rotation.y=Math.atan2(e.x-e.tx,e.z-e.tz);
     a.body.scale.setScalar(e.boss?1.8:1.16);a.pose(t,1,e.hit>.61?1:0,false);
   });
   const origin=new V(x,y+2.42,z),aim=s.aim;
   flame.color.set(s.breed===3?0x6cdfff:0xff6600);
   flame.intensity=mounted?s.fx*100:0;flame.position.copy(origin);
   sparks.forEach((o,i)=>{
     o.visible=mounted&&s.fx>0;
     if(o.visible){
       if(i%2===0)o.material.color.set(s.breed===3?0x7efaff:0xff5110);
       const u=(i/27+t*2)%1;o.position.lerpVectors(origin,aim,u);o.position.x+=u*sin(i*24+t*9);o.position.y+=u*cos(i*33+t*7);o.scale.setScalar(.16+u*.72);}
   });
   bolt.visible=s.bolt>0;
   if(bolt.visible){
     const v=s.to.clone().sub(s.from);bolt.position.lerpVectors(s.from,s.to,.5);
     bolt.scale.y=v.length();bolt.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize());
   }
   const portrait=camera.aspect<1;
   districts.forEach(b=>b.o.visible=mode!=="build"&&Math.hypot(b.o.position.x-x,b.o.position.z-z)<185);
   keep.visible=true;
   buildings.forEach(b=>b.o.visible=true);
   drawCoast(s,t,camera,eye,dest);
   if(mode==="design"){/* coast sets the overhead camera */}
   else if(mode==="intro"){
     const a=2.39+.36*sin(t*.37)-d.heading;
     eye.set(d.x+sin(a)*(portrait?12:10),d.y+(portrait?2.7:3.32),d.z+cos(a)*(portrait?12:10));
     dest.set(d.x+(portrait?0:document.documentElement.dir==="rtl"?-2.5:2.5),d.y+(portrait?-.2:2.3),d.z);
   }else if(mode==="build"){
     const offset=portrait?0:(document.documentElement.dir==="rtl"?22:-22);
     eye.set(offset,portrait?127:71,portrait?61:13);dest.set(offset,0,portrait?43:0);
   }else{
     const r=(mounted?(portrait?18:12):6.6)*s.zoom,a=heading+s.orbit;
     eye.set(x-sin(a)*r,y+(mounted?6.5:3.55)+s.pitch*r,z+cos(a)*r);
     eye.y=Math.max(ground(eye.x,eye.z)+1.7,eye.y);
     dest.set(x+sin(a)*3,y+(mounted?2.48:1.64),z-cos(a)*3);
     // Cut away an obstructing settlement rather than pushing the lens inside the rider.
     for(const b of s.blocks){
       if(b.custom){
         const dx=eye.x-x,dz=eye.z-z;
         const q=clamp(((b.x-x)*dx+(b.z-z)*dz)/(dx*dx+dz*dz),0,1);
         if(q>0&&Math.hypot(x+dx*q-b.x,z+dz*q-b.z)<b.r+1&&eye.y<b.h)eye.y=b.h+3;
         continue;
       }
       const dx=eye.x-x,dz=eye.z-z;
       const u=clamp(((b.x-x)*dx+(b.z-z)*dz)/(dx*dx+dz*dz),0,1);
       if(u>0&&Math.hypot(x+dx*u-b.x,z+dz*u-b.z)<b.r+1.3&&y+(eye.y-y)*u<b.h+1){
          (b.district!==undefined?districts[b.district].o:b.lot===undefined?keep:buildings[b.lot].o).visible=false;
       }
     }
   }
   const snap=!started||mode!==lastMode||mounted!==lastMounted;
   camera.position.lerp(eye,snap?1:1-Math.exp(-dt*12));
   started=true;lastMode=mode;lastMounted=mounted;
   wyrm.body.visible=mounted||mode!=="play"||camera.position.distanceTo(wyrm.body.position)>3.1;
   camera.lookAt(dest);dome.position.copy(camera.position);
   birds.forEach((bird,i)=>{
     const a=t*.125-.07*i;
     bird.position.set(42*sin(a),20+i*.6+sin(a*3),33*cos(a)+i*1.72);
     bird.rotation.y=a-pi/2;
     bird.children.forEach((o,j)=>o.rotation.z=(j?1:-1)*(.15+.38*sin(5*t+i)));
   });
   const day=.5+.5*cos(t*.014);sun.intensity=.84+day*1.5;hemi.intensity=1.26+.71*day;sky.uniforms.bright.value=.36+.62*day;
   renderer.render(scene,camera);
 }
 let skyPass;
 function pick(x,y,id){
   const ray=new T.Raycaster(),pt=new V();
   ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},camera);
   if(!ray.ray.intersectPlane(new T.Plane(new V(0,1,0),-4.36),pt))return null;
   const u=Math.round((pt.x-islands[id][0])/9)+3,v=Math.round((pt.z-islands[id][1])/9)+3;
   return u>=0&&v>=0&&u<7&&v<7?v*7+u:null;
 }
 return {draw,build,pick,duel(f,breed){skyPass??=skyDuel(renderer);skyPass(f,breed)}};
}
