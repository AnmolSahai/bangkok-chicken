// A physical sky. Sunlight is scattered by air (Rayleigh) and haze (Mie) along
// each line of sight. The same model runs twice: on the graphics card for the
// picture, and here, to find what colour the sun and sky light everything.
const AIR=[5.8e-6,13.5e-6,33.1e-6],EARTH=6360e3,TOP=6420e3;
// [sun height in degrees, haze, tint, clouds, brightness, night]
const skies=[
 [[38,1.0,0xffffff,.42,1.0,0],[7,2.2,0xffd9d0,.5,1.25,0],[3.2,1.8,0xf0d0ff,.46,1.5,.12],[-6,1,0x8f8cff,.4,1,1]],
 [[46,.8,0xffffff,.36,1.0,0],[24,2.6,0xe9ffd8,.44,1.0,0],[20,3.2,0x9fb4cc,.95,.5,.25],[9,1.6,0xffe2ea,.5,1.2,0]],
 [[34,1.8,0xf4ffd6,.4,1.0,0],[42,1.6,0xdcfff4,.6,1.0,0],[6,2.4,0xffdfc8,.44,1.3,0],[1.6,1.2,0xe6d2ff,.7,1.7,.3]],
 [[4,2.4,0xffd2e6,.5,1.3,.1],[-7,1,0xe26bff,.45,1,1],[-9,1,0x7f8fd8,.1,.7,1],[8,1.5,0xffe6da,.4,1.25,0]],
 [[5,2.0,0xffdce8,.46,1.35,.05],[-6,1,0x7fe6e0,.36,1,1],[1.2,3.0,0xffc2b0,.5,1.6,.35],[16,2.6,0xffeccd,.4,1.1,0]]
];
const lit=c=>{const f=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4;return [f((c>>16)/255),f((c>>8&255)/255),f((c&255)/255)]};
function through(px,py,dx,dy,r){const b=px*dx+py*dy,c=px*px+py*py-r*r,d=b*b-c;return d<0?-1:-b+Math.sqrt(d)}
// Light arriving from one direction (elevations in radians, azimuth apart `az`).
function scatter7(el,az,sunEl,haze){
 const dx=cos(el),dy=Math.max(.02,sin(el)),sx=cos(sunEl),sy=sin(sunEl),mu=dx*sx*cos(az)+dy*sy,g=.76;
 const pr=3/(16*PI)*(1+mu*mu),pm=3/(8*PI)*((1-g*g)*(1+mu*mu))/((2+g*g)*(1+g*g-2*g*mu)**1.5),mie=21e-6*haze;
 const len=through(0,EARTH+10,dx,dy,TOP),n=10,st=len/n,out=[0,0,0];let or=0,om=0;
 for(let i=0;i<n;i++){
   const t=st*(i+.5),x=dx*t,y=EARTH+10+dy*t,h=hypot(x,y)-EARTH,hr=Math.exp(-h/8000)*st,hm=Math.exp(-h/1200)*st;or+=hr;om+=hm;
   const ll=through(x,y,sx*cos(az),sy,TOP),ls=ll/5;let lr=0,lm=0,ok=true;
   for(let j=0;j<5;j++){const u=ls*(j+.5),hh=hypot(x+sx*cos(az)*u,y+sy*u)-EARTH;if(hh<0){ok=false;break}lr+=Math.exp(-hh/8000)*ls;lm+=Math.exp(-hh/1200)*ls}
   if(!ok)continue;
   for(let c=0;c<3;c++){const a=Math.exp(-(AIR[c]*(or+lr)+mie*1.1*(om+lm)));out[c]+=a*(hr*AIR[c]*pr+hm*mie*pm)}
 }
 return out.map(v=>v*22);
}
// What is left of the sun once it has come through all that air.
function sunlight(el,haze){
 const dx=cos(el),dy=sin(el),len=through(0,EARTH+10,dx,dy,TOP),n=16,st=len/n;let or=0,om=0;
 for(let i=0;i<n;i++){const t=st*(i+.5),h=Math.max(0,hypot(dx*t,EARTH+10+dy*t)-EARTH);or+=Math.exp(-h/8000)*st;om+=Math.exp(-h/1200)*st}
 return AIR.map(b=>Math.exp(-(b*or+21e-6*haze*1.1*om)));
}
const ambience=new Map();
function light7(st,k){
 const key=st*4+k;if(ambience.has(key))return ambience.get(key);
 const [deg,haze,tint,cloud,bright,night]=skies[st][k],t=lit(tint),el=Math.max(deg,1.2)*PI/180,norm=a=>a.map((v,i)=>v*mix(1,t[i]*1.25,.75)*bright);
 let zenith=norm(scatter7(1.2,1.2,el,haze)),horizon=norm(scatter7(.12,.7,el,haze)),sun=sunlight(el,haze);
 const peak=Math.max(...sun);sun=sun.map((v,i)=>mix(v/peak,1,.18)*mix(1,t[i],.35)*mix(2.2,3.5,clamp(deg/30,0,1)));
 // Low suns redden the light but should not switch it off.
 const m=[.42*t[0],.52*t[1],.95*t[2]];
 const H=v=>new T.Color().setHex(v,'srgb-linear'),art=[0,1].map(j=>{const c=H(scenes[st][k].tones[j]);return [c.r,c.g,c.b].map(v=>v**2.2)}),lean=(c,a,u)=>{const L=q=>q[0]*.25+q[1]*.65+q[2]*.1,f=L(c)/Math.max(.05,L(a));return c.map((v,i)=>mix(v,a[i]*f,u))};
 zenith=lean(zenith,art[0],.5);horizon=lean(horizon,art[1],.42);
 zenith=zenith.map((v,i)=>mix(v,m[i]*.16,night));horizon=horizon.map((v,i)=>mix(v,m[i]*.42,night));sun=sun.map((v,i)=>mix(v,[.75,.88,1.25][i]*1.15,night));
 const o={deg,haze,tint:t,cloud,bright,night,zenith,horizon,sun};ambience.set(key,o);return o;
}
// The light right now, part way between two districts.
function skyNow(){
 const st=s.stage,blend=(a,b,u)=>{const o={};for(const k in a)o[k]=Array.isArray(a[k])?a[k].map((v,i)=>mix(v,b[k][i],u)):mix(a[k],b[k],u);return o};
 let o=light7(st,0);for(let k=1;k<4;k++){const u=dawn(k);if(u>0)o=blend(o,light7(st,k),u)}
 return o;
}
