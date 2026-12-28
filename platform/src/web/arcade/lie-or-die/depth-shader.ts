export const VERTEX_SHADER =
  "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}";

/**
 * Two pictures (A = shown, B = the one before) with their depth maps. The camera shifts near parts further than distant
 * ones; the change from B to A begins in the foreground. Then colour, night, vignette, flicker, rain, dust and grain.
 */
export const FRAGMENT_SHADER = `precision mediump float;varying vec2 v;
uniform sampler2D A,DA,B,DB;uniform vec3 cA,cB;uniform float mixv,t,asp,grain,flick,night,rain,dust,shake;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec2 cover(vec2 u){float ia=16./9.;vec2 s=asp>ia?vec2(1.,ia/asp):vec2(asp/ia,1.);return (u-.5)*s+.5;}
vec3 smp(sampler2D T,sampler2D D,vec3 c,vec2 u){
  vec2 q=(cover(u)-.5)/c.z+.5;vec2 o=c.xy;vec2 p=q;
  for(int i=0;i<3;i++){float d=texture2D(D,clamp(p,0.,1.)).r;p=q+o*(d-.4);}
  return texture2D(T,clamp(p,.001,.999)).rgb;
}
void main(){
  vec2 u=v+vec2(sin(t*13.)*.0006,cos(t*11.)*.0006)*shake;
  vec3 a=smp(A,DA,cA,u);vec3 col=a;
  if(mixv<.999){
    vec3 b=smp(B,DB,cB,u);
    float d=texture2D(DA,clamp((cover(u)-.5)/cA.z+.5,0.,1.)).r;
    float n=clamp(1.-d*.7-u.y*.15+(h(floor(u*vec2(asp*90.,90.)))-.5)*.06,0.,1.);
    float m=smoothstep(mixv*1.5-.5,mixv*1.5-.1,n);
    col=mix(a,b,m);
    col+=vec3(.9,.95,1.)*.12*(1.-abs(mixv*2.-1.));
  }
  float l=dot(col,vec3(.299,.587,.114));
  col=mix(vec3(l),col,1.08);
  col=(col-.5)*1.12+.5;
  col+=vec3(-.02,.0,.03)*(1.-l)+vec3(.04,.015,-.02)*l;
  col*=mix(vec3(1.),vec3(.55,.68,1.),night);
  vec2 w=u-.5;
  col*=1.-dot(w,w)*1.15;
  col*=1.-flick*step(.82,h(vec2(floor(t*14.),1.)))*.28;
  if(rain>0.){
    vec2 r=vec2(u.x*asp*55.+u.y*6.,u.y*2.2-t*3.2);
    float c=h(floor(r));float y=fract(r.y);
    col+=rain*step(.93,c)*smoothstep(.0,.08,y)*smoothstep(.45,.08,y)*.22;
  }
  if(dust>0.){
    for(int k=0;k<2;k++){
      float s=float(k)*7.+3.;
      vec2 g=vec2(u.x*asp,u.y)*(14.+float(k)*9.)+vec2(t*.05*s,-t*.03*s);
      vec2 id=floor(g);vec2 f=fract(g)-.5;vec2 o=vec2(h(id),h(id+3.))-.5;
      float d=length(f-o*.7);
      col+=dust*smoothstep(.06,.0,d)*h(id+9.)*.5;
    }
  }
  col+=(h(u*vec2(913.,577.)+t)-.5)*grain;
  gl_FragColor=vec4(col,1.);
}`;
