// Everything between the 150 Hz simulation and the display. The world is
// drawn at an interpolated instant, so motion stays even at any refresh rate.
let frameDt=0,lip=0;
const track=[],shown=[];
function note(o,k){track.push(o,k,o[k])}
function remember(){
 track.length=0;
 note(s,'x');note(s,'y');note(s,'leg');
 if(s.boss){note(s.boss,'x');note(s.boss,'y');note(s.boss,'belt')}
 for(const v of s.shots){note(v,'x');note(v,'y')}
 for(const v of s.missiles)note(v,'x');
 for(const e of s.chefs)if((e.walk||e.fly||FOES[e.type])&&!e.dead&&abs(e.x-s.x)<1400){note(e,'x');note(e,'y')}
 for(const d of s.decks)if(d.gad==='lift'&&abs(d.l-s.x)<1600)note(d,'y');
 // Riverboats bob, and the crew stands on them.
 if(s.stage===1&&!s.boss){
   for(const p of s.roofs)if(!p.fixed&&abs(p.l-s.x)<2600)note(p,'y');
   for(const e of s.chefs)if(!e.fly&&!e.walk&&!e.p.fixed&&abs(e.x-s.x)<2600)note(e,'y');
 }
}
// Swap in the in-between positions for the duration of one draw. Teleports
// (a rewind, the arena) are shown as they are instead of being smeared.
function show(a){
 shown.length=0;
 for(let i=0;i<track.length;i+=3){
   const o=track[i],k=track[i+1],v=o[k],d=v-track[i+2];
   if(d&&abs(d)<30){shown.push(o,k,v);o[k]=v-d*(1-a)}
 }
 shown.push(s,'y',s.y);s.y+=lip;
}
function hide(){
 for(let i=shown.length-3;i>=0;i-=3)shown[i][shown[i+1]]=shown[i+2];
 shown.length=0;
}
// Animation state lives beside each actor, never in the simulation.
const rigs=new WeakMap();
function rigOf(o){
 let r=rigs.get(o);
 if(!r)rigs.set(o,r={v:{},s:{}});
 return r;
}
function ease(r,k,to,rate){
 const v=r.v[k];
 return r.v[k]=v===undefined?to:v+(to-v)*(1-Math.exp(-frameDt*rate));
}
function spring(r,k,to,freq,damp,kick=0){
 const q=r.s[k]||(r.s[k]={x:to,v:0});
 q.v+=kick;
 for(let left=frameDt;left>1e-5;left-=1/120){
   const h=Math.min(left,1/120);
   q.v+=((to-q.x)*freq*freq-2*damp*freq*q.v)*h;q.x+=q.v*h;
 }
 return q.x;
}
// Critically damped follow. Unlike a plain lerp its velocity is continuous,
// so the camera eases into every change of direction.
function follow(c,k,x,to,w,dt){
 const v=c[k]||0,e=Math.exp(-w*dt),d=x-to,t=(v+w*d)*dt;
 c[k]=(v-w*t)*e;
 return to+(d+t)*e;
}
// The run is over but the bird is not frozen: it coasts past the flag and
// celebrates, or tumbles out of the scene. Purely for show.
function outro(s,dt){
 const first=!s.outro;
 s.outro=(s.outro||0)+dt;
 if(s.state==='lost'){
   if(first&&s.cause!=='fall'){s.vy=-455;free(s);s.dir=1;s.kick=null}
   s.ground=false;s.dive=false;
   s.vy=Math.min(900,s.vy+1330*dt);s.y+=s.vy*dt;
   s.tumble=(s.tumble||0)+dt*(s.cause==='fall'?4:7.5);
   return;
 }
 if(s.state!=='clear')return;
 const floor=s.boss?0:s.roofs.at(-1).y;
 const v=s.boss||s.training||s.lesson?0:s.speed*Math.exp(-s.outro*2.3);
 s.x+=v*dt;s.leg+=v*dt*STRIDE;
 s.hurtAge+=dt;s.inv=Math.max(0,s.inv-dt);s.rush=Math.max(0,s.rush-dt);
 s.dive=false;s.duck=s.turn=0;if(s.wall||s.vault||s.mantle){free(s);s.ground=false}
 s.glide=Math.max(0,s.glide-dt*4);s.flap=0;s.held=false;
 if(s.training||s.lesson)return;
 if(!s.ground){
   s.vy=Math.min(620,s.vy+1370*dt);s.y+=s.vy*dt;
   if(s.y>=floor){s.y=floor;s.vy=0;s.ground=true}
 }else if(s.outro>.62){s.vy=-335;s.ground=false}
}
