import * as T from "../drache/three.mjs";
import {group,put,block,cyl,cone,rock,grass,batch,pi,sin,cos,stone,bark} from "./models.js";
import {exportsOf,islands,spires,shore,plotXY,tileType} from "./isles.js";
const palette=[0x76a44c,0x693d3a,0xc0e6f1,0xe2bb79],accent=[0xffb830,0xff4817,0x5deaff,0x15adae];
const lamp=new T.MeshBasicMaterial({color:0xffed9a});
const glass=accent.map(color=>new T.MeshBasicMaterial({color}));
function landscape(root,id){
 const geo=new T.PlaneGeometry(168,168,94,94);geo.rotateX(-pi/2);
 const v=geo.attributes.position,c=[];
 for(let i=0;i<v.count;i++){
   const x=v.getX(i),z=v.getZ(i),h=shore(x,z);
   v.setY(i,h);
   const color=new T.Color(h<1.4?0xffce91:palette[id]);
   color.multiplyScalar(.82+.1*sin(x*.28+z*.12)+.06*cos(x*11+z*3));
   c.push(...color.toArray());
 }
 geo.computeVertexNormals();geo.setAttribute("color",new T.Float32BufferAttribute(c,3));
 put(root,new T.Mesh(geo,new T.MeshPhongMaterial({vertexColors:true,map:id===2?null:grass.map,emissive:[0x0b1707,0x1c0908,0x162e46,0x231905][id]}))).receiveShadow=true;
 const details=group(root);
 for(let j=0;j<310;j++){
   const a=j*2.4,r=54+10*sin(j*31),x=cos(a)*r,z=sin(a)*r,h=shore(x,z);
   if(h<.5||Math.abs(x)<11||Math.abs(z)<8)continue;
   rock(details,id===2?0xe7faff:id===1?0x3b2930:0x847760,x,h,z,1.35,.83+.63*sin(j),1.45);
 }
 for(let j=0;j<210;j++){
   const a=j*2*pi/210,r=69+5*sin(5*a)+3*cos(9*a);
   rock(details,0x87cdcd,r*cos(a),.05,r*sin(a),.69+.54*cos(j*17),.085,1.28).rotation.y=-a;
 }
 for(let i=0;i<148;i++){
   const a=i*2.4,r=51+10*sin(i*31),x=r*sin(a),z=r*cos(a),h=shore(x,z);
   if(h<.4||Math.abs(x)<12||Math.abs(z)<8)continue;
   const b=group(details,x,h,z),size=1.4+.7*cos(i*53);
   b.scale.setScalar(size);
   if(id===1||id===2){
     rock(b,id===1?0x33292d:0x8abedc,0,1,0,1.8,2.5,1.4);
     cone(b,i%5?id===1?0x593335:0xb7fafa:glass[id],0,3,0,.67,5,.71).rotation.z=.38*cos(i);
   }else{
     cyl(b,bark,0,1.8,0,.18,4,.3);
     for(let j=0;j<4;j++)rock(b,[0x416a2d,0x61873b,0x95ae35,0x366042][j],cos(j*2),3+j*.42,sin(j*2),1.8,1.5,1.9);
   }
 }
 // Distinct skylines behind the northern rune.
 for(const sign of [-1,1]){
   const hill=group(details,sign*28,0,-53);
   if(id===1){
     cyl(hill,0x422c32,0,10,0,5,20,17);cyl(hill,glass[id],0,20,0,5.1,.45,5.1);
     for(let i=0;i<7;i++)rock(hill,glass[id],i-3,10,8,.3,12,.3).rotation.x=-.54;
   }else if(id===2){
     for(let i=0;i<11;i++)cone(hill,i%2?0x48abd2:0xbdefff,6*sin(i),9,6*cos(i),2.5,23+12*cos(i*41),3).rotation.z=sin(i)*.28;
   }else{
     for(let j=-2;j<=2;j++){
       const h=12+6*cos(j*2);
       cyl(hill,id?0xfff3d6:stone,j*4,h/2,0,2,h,2.5);
       cone(hill,id?0x13829c:0xb05329,j*4,h+2,0,2.8,5,2.8);
       block(hill,lamp,j*4,h-2,2,.6,1.4,.24);
     }
   }
 }
 for(const [x,z] of spires){
   const p=group(details,x,4,z);
   cyl(p,stone,0,.19,0,3.7,.36,4);
   for(const sign of [-1,1]){
     cyl(p,stone,sign*3,4,0,.64,8,.96);
     rock(p,glass[id],sign*3,8.8,0,.85,1.6,.85);
   }
   block(p,0x62513c,0,6.9,0,7,.54,1.4);
 }
 batch(details);
}
function model(o,type,id,house,tower){
 if(type!==7)block(o,stone,0,.06,0,7,.17,7);
 switch(type){
 case 1:
   house(o,0,2,[0xa23820,0x452331,0x31829e,0x159d99][id],[0xffd9a0,0xbb7353,0xd3efff,0xfff6dc][id]);
   for(const side of [-1,1]){
     block(o,bark,1.8*side,1.22,2.56,1.32,.33,.37);
     for(let j=-1;j<=1;j++)rock(o,accent[id],1.8*side+j*.46,1.51,2.65,.21);
     if(id===2)block(o,0xf6fcff,0,5.21,side*1.45,6.1,.18,3.77).rotation.x=side*.611;
   }
   break;
 case 2:
   block(o,0x3f7328,0,.2,0,6.8,.24,6.8);
   for(const x of [-2,2])for(const z of [-2,2]){
     cyl(o,bark,x,1.3,z,.19,2,.24);rock(o,0x599f49,x,3,z,1.6,2,1.5);
     for(let j=0;j<6;j++)rock(o,j%2?0xff6826:0xffbb2e,x+1.3*cos(j),3+.41*sin(j*4),z+1.3*sin(j),.25);
   }break;
 case 3:
   cyl(o,0xffdda4,0,3.4,0,1.7,6.8,2.8);cone(o,0xb5563f,0,8.2,0,2.3,3,2.3);
   block(o,bark,0,1.2,2.5,1.4,2.5,.4);break;
 case 4:tower(o,0,0,9,true);break;
 case 5:
   for(const x of [-3,3])for(const z of [-2,2])cyl(o,bark,x,1.7,z,.13,3.4,.13);
   for(let i=-3;i<=3;i++)block(o,i%2?0xffedc3:accent[id],i,3.5,0,1, .3,6).rotation.x=.16;
   block(o,bark,0,.7,2,6,1.4,1.3);
   for(let i=-4;i<=4;i++)rock(o,i%2?0xff622a:0x80bc42,i*.58,1.6,2,.42);break;
 case 6:
   cyl(o,stone,0,.5,0,3,1,3);cyl(o,0x24bdd7,0,1,0,2.8,.17,2.8);
   cyl(o,stone,0,2,0,.43,3,.62);cyl(o,0xaee6f2,0,3,0,1.8,.4,.5);
   rock(o,lamp,0,4,0,.56,1.1,.56);break;
 case 7:
   for(let j=-2;j<=2;j++)block(o,j%2?0xd2bd90:0xc1ab85,0,.09,j*1.8,9,.16,1.77);
   break;
 case 8:
   cyl(o,0xffe3ac,0,5.5,0,1.5,11,2.7);
   for(let j=0;j<3;j++)cyl(o,accent[id],0,2+j*3,0,2.55-j*.3,1.27,2.65-j*.3);
   cyl(o,stone,0,11,0,2.6,.54,2.6);cyl(o,lamp,0,12.3,0,1.45,2,1.45);
   cone(o,0x2f526c,0,14.5,0,2.45,2.5,2.45);break;
 }
}
export function coast(scene,house,tower){
 const plots=[],rotors=[],roots=[],keys=[],boats=[],trade=[];
 function merchant(i){
   const hull=group(roots[i]);
   const keel=cyl(hull,bark,0,.34,0,2,1.9,1.3);keel.scale.z=3.2;
   cyl(hull,bark,0,6,0,.17,12,.17);
   for(let j=-3;j<=3;j++)block(hull,j%2?0xffeac6:accent[i],j*.86,6.8,cos(j*.46),.95,6,.16).rotation.y=j*.18;
   cone(hull,lamp,0,12,0,.29,.88,.29);batch(hull);return hull;
 }
 const grid=new T.GridHelper(63,7,0xffda87,0xf9db9c);scene.add(grid);
 const marker=block(scene,new T.MeshBasicMaterial({color:0x3ceaff,transparent:true,opacity:.54}),0,0,0,8.7,.1,8.7);
 const beam=cyl(scene,new T.MeshBasicMaterial({color:0xffe179,transparent:true,opacity:.5}),0,0,0,.65,39,.65);
 function draw(s,t,camera,eye,dest){
   const edit=s.mode==="design";
   grid.visible=marker.visible=edit;beam.visible=false;
   islands.forEach(([x,z],i)=>{
     const inView=edit?s.land===i:Math.hypot(x-s.x,z-s.z)<195;
     if(!inView){if(roots[i])roots[i].visible=false;return}
     if(!roots[i]){
       roots[i]=group(scene,x,0,z);landscape(roots[i],i);
     }
     roots[i].visible=true;
     if(keys[i]!==s.towns[i].tiles){
       keys[i]=s.towns[i].tiles;trade[i]=exportsOf(keys[i]).active;
       if(plots[i]){
         plots[i].traverse(b=>{if(b.isInstancedMesh)b.dispose()});
         plots[i].removeFromParent();
       }
       rotors[i]=[];
       const city=plots[i]=group(roots[i],0,4,0),fixed=group(city);
       keys[i].forEach((value,k)=>{
         if(!value)return;
         const [a,b]=plotXY(k),o=group(fixed,a,0,b),angle=Math.floor((value-1)/8)*pi/2;
         o.rotation.y=angle;
         model(o,tileType(value),i,house,tower);
         if(tileType(value)===3){
           const shaft=group(city,a,5.6,b);shaft.rotation.y=angle;
           const blades=group(shaft,0,0,2.6);rotors[i].push(blades);
           for(let j=0;j<4;j++){
             const arm=group(blades);arm.rotation.z=pi/2*j;
             block(arm,bark,0,2,0,.18,4,.26);block(arm,0xffe6ae,.45,2.6,0,.84,2.8,.16);
           }
           batch(blades);
         }
       });
       batch(fixed);
     }
     if(trade[i]){
       boats[i]??=merchant(i);
       const a=t*.084+i;
       boats[i].visible=true;
       boats[i].position.set(79*cos(a),.35*sin(t*2),79*sin(a));
       boats[i].rotation.set(0,-a,.07*sin(t*1.56));
     }else if(boats[i])boats[i].visible=false;
     rotors[i].forEach(o=>o.rotation.z=t*.85);
     if(!edit&&s.rune?.island===i){
       const [u,v]=spires[s.rune.next];beam.position.set(x+u,24,z+v);beam.visible=s.rune.hint;
     }
     if(edit){
       grid.position.set(x,4.36,z);
       const [a,b]=plotXY(s.tile);marker.position.set(x+a,4.46,z+b);
       const portrait=camera.aspect<1;
       const height=portrait?Math.max(80,49/camera.aspect):camera.aspect>1.8?88:97;
       eye.set(x,height,z+height*.39);dest.set(x,4,z+(portrait?9:6));
     }
   });
 }
 return draw;
}
