// Contact moves. The bird always runs, so everything it touches answers with
// a move of its own: low things are vaulted, ledges are grabbed, walls are
// slid down. A tap during any of them turns it into something better.
const HALF=24, LEDGE=46, STEPUP=58, CLING=44;
// Every vertical face in the course. Roof ends count, so the pits between
// buildings can be climbed out of with the same kick used in a shaft.
function solids(s){
 const list=[];
 const add=(o,l,r)=>{list.push({x:l,side:1,o});if(r!==null)list.push({x:r,side:-1,o})};
 for(const p of s.roofs)add(p,p.l,p.r);
 for(const b of s.blocks)add(b,b.l,b.r);
 for(const c of s.ceilings)add(c,c.l,c.r);
 for(const m of s.walls)add(m.face,m.right,null);
 s.faces=list.sort((a,b)=>a.x-b.x);
}
const lowBar=s=>s.ceilings.find(c=>c.low&&s.x>c.l-46&&s.x<c.r+12&&abs(s.y-c.p.y)<14);
const rampAt=(s,x)=>s.walls.find(m=>x>m.right-HALF&&x<m.bottom);
function slopeY(m,x){
 const u=clamp((x-m.lip)/(m.bottom-m.lip),0,1);
 return m.y-m.high*(1-u*u*(3-2*u));
}
function free(s){s.wall=s.vault=s.mantle=s.zip=null}

// ---- Walls ----
function meetWall(s,emit){
 for(const f of s.faces){
   if(f.side!==s.dir||f.o.broken)continue;
   const lim=f.x-s.dir*HALF,d=(s.x-lim)*s.dir;
   if(d<0||d>30)continue;
   const o=f.o,h=s.y-o.y;
   if(h<=2||s.y-(o.grab||CLING)>=(o.b??o.y+430))continue;
   s.x=lim;
   if(s.ground?h<=STEPUP:h<=LEDGE&&s.vy>-240){grab(s,f,emit);return}
   s.wall={f,o,side:f.side,x:lim,wait:0,low:s.ground,buffer:s.early>0};
   s.vy=Math.min(s.vy,60);s.early=s.glide=s.flap=s.queue=0;
   s.dive=s.upper=s.spent=s.canFloat=false;
   emit('grab',f.side);return;
 }
}
// Momentum carries up the wall first, then the grip slowly gives.
function cling(s,dt,emit){
 const w=s.wall;w.wait+=dt;s.x=w.x;
 if(w.buffer&&w.wait>=GRIP||s.pend>0&&w.wait>=GRIP){kickOff(s,emit);return}
 if(w.low){s.vy=0;s.leg+=dt*s.speed*STRIDE*.7;return}
 s.vy=Math.min(w.wait<.42?64:150,s.vy+dt*(s.vy<0?1250:430));
 s.y+=s.vy*dt;
 const h=s.y-w.o.y;
 if(h<=2){s.wall=null;return}
 if(h<=LEDGE&&s.vy>-150){grab(s,w.f,emit);return}
 if(s.y-(w.o.grab||CLING)>=(w.o.b??w.o.y+430)){s.wall=null;s.canFloat=true}
}
function kickOff(s,emit){
 const w=s.wall;
 // From a standstill at the foot of a wall, run straight up its face.
 if(w.low){
   w.low=w.buffer=false;w.wait=0;s.ground=false;s.vy=-650;s.pend=s.early=0;
   emit('runup',w.side);return;
 }
 const fast=w.wait<=.24;
 s.wall=null;s.pend=s.early=0;s.dir=-w.side;s.pushes++;
 liftOff(s,-585,.17);
 s.kick={age:0,fast,side:w.side};
 s.points+=fast?200:50;
 if(fast){s.quick++;s.coins++;link(s,emit)}
 emit('push',{side:w.side,fast});
}
// ---- Ledges ----
function grab(s,f,emit){
 const step=s.ground;
 s.wall=null;s.dive=s.spent=false;s.glide=s.flap=s.lift=s.early=0;
 s.mantle={x0:s.x,y0:s.y,x1:f.x+s.dir*12,y1:f.o.y,o:f.o,t:0,time:step?.13:.19,step,hop:s.pend>0};
 s.pend=0;s.ground=false;
 emit(step?'step':'ledge');
}
function pullUp(s,dt,emit){
 const m=s.mantle;m.t=Math.min(1,m.t+dt/m.time);
 // Up first, then over the edge.
 s.y=mix(m.y0,m.o.y,1-(1-m.t)**2);s.x=mix(m.x0,m.x1,m.t*m.t);
 s.leg+=dt*s.speed*STRIDE;s.vy=0;
 if(m.t<1)return;
 s.mantle=null;s.y=m.o.y;
 if(s.dir<0){s.dir=1;s.turn=.14}
 s.ground=true;s.canFloat=false;s.upper=false;
 s.lastFloor=m.o.home!==undefined?m.o:s.roofs.find(p=>p.l<=s.x&&s.x<=p.r)||s.lastFloor;
 if(m.hop){
   liftOff(s,-650,.25);s.kick={age:0,fast:true,side:-1};
   s.points+=m.step?100:200;if(!m.step)link(s,emit);
   emit('vaultjump');
 }
}
// ---- Vaults ----
// Anything up to a cook's height is hopped over without a tap. It costs
// nothing and earns nothing. The tap is where the fun is.
function obstacle(s,early=0){
 for(const e of s.chefs){
   if(e.dead||e.fly||e.type==='boss'||e.type==='spike'||abs(e.y-s.y)>16)continue;
   const d=e.x-s.x,f=FOES[e.type],wide=f?.wide||27;
   if(d>-8&&d<=35+wide+(early&&(e.gold?34:26)))return {e,mid:e.x,wide,h:f?.hop||86};
 }
 for(const b of s.blocks){
   if(b.kind!=='crate'||b.broken)continue;
   const d=b.l-s.x;
   if(d>-6&&d<=36&&abs(b.p.y-s.y)<4)return {b,mid:(b.l+b.r)/2,wide:(b.r-b.l)/2,h:b.p.y-b.y+20};
 }
}
// A tap from here on springs at once. Earlier ones wait until the bird is up.
const CREST=.36;
function startVault(s,q,base,emit){
 const x1=q.mid+q.wide+34;
 s.vault={...q,x0:s.x,x1,y0:s.y,base,u:0};
 s.ground=s.dive=s.upper=false;s.vy=s.glide=s.flap=s.lift=0;
 emit('vault',q);
}
function vaulting(s,dt,emit){
 const v=s.vault;
 s.x+=dt*s.speed;s.leg+=dt*s.speed*STRIDE;
 v.u=clamp((s.x-v.x0)/(v.x1-v.x0),0,1);
 const y=mix(v.y0,v.base,Math.min(1,v.u*2))-v.h*Math.pow(sin(PI*v.u),.72);
 s.vy=clamp((y-s.y)/dt,-500,380);s.y=y;
 if(v.tap&&v.u>=CREST){vaultJump(s,emit);return}
 if(v.u<1)return;
 s.vault=null;s.y=v.base;s.vy=120;s.ground=false;s.canFloat=true;s.spent=false;
}
function vaultJump(s,emit){
 const v=s.vault,e=v.e;
 s.vault=null;
 s.kick={age:0,fast:true,side:-1};
 if(e&&!e.dead){
   s.y=Math.min(s.y,e.y-hatHeight(e));
   if(e.gold){s.springX=s.x;s.springY=s.y;hit(s,e,emit,'vault');launch9(s,emit);return}
   hit(s,e,emit,'vault');
   if(e.type==='lid')s.missiles.push({x:e.x+29,y:e.y-35,vx:875,type:'lid',end:e.p.r,hits:0});
   liftOff(s,-640,.2);s.freeze=.022;
 }else{
   liftOff(s,-640,.2);s.points+=100;link(s,emit);
 }
 s.rebound=.39;emit('vaultjump');
}
// ---- Hazards that keep time ----
const VENT=2;
const ventAt=(s,v)=>((s.age+v.phase)%VENT)/VENT;
// 0 when safe, rises through a short warning, then 1 while it burns.
function ventHeat(s,v){const t=ventAt(s,v);return t<.48?0:t<.60?(t-.48)/.12*.35:t>.96?(1-t)/.04:1}
function patrol(s,dt){
 for(const e of s.chefs){
   if(e.dead)continue;
   const d=e.x-s.x;
   if(e.walk&&d<660&&d>-80&&e.x>e.lo){e.x-=dt*e.walk;e.leg=(e.leg||0)+dt*e.walk*.13}
   if(FOES[e.type])creature(s,e,dt);
   else if(e.fly)e.y=e.p.y-e.fly-14*sin(s.age*3.1+e.n*1.7);
 }
}
