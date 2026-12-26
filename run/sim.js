// The whole game in one file: a flat plane, one jump and one button.
// Distances are in units, 48 to a tile. y grows downward, time is in seconds.
const PI=Math.PI,{sin,cos,hypot,abs,atan2}=Math;
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h));
const mix=(a,b,x)=>a+(b-a)*x;
const STEP=1/120,TILE=48,STRIDE=.052;
// The run never changes pace, so a gap is always the same number of beats.
const SPEED=340;
// One arc. Holding is the only thing that shapes it, and it falls faster than
// it rises. Let go on the way up and the climb stops almost at once.
const JUMP=950,RISE=2250,CUT=7000,FALL=3900,DROP=980;
// Off a hat: a plain landing, or one with the button down.
const HOP=640,LEAP=1015;
// Off a wall the climb is always the same, so a shaft has a rhythm.
const KICK=900,GRIP=150;
// Small mercies nobody should notice: a jump just after the edge, a tap just
// before the ground, and a toe that only just misses a ledge.
const LATE=.085,EARLY=.13,TOE=34;
const HALF=15,TALL=50;
// Moves from the old game, each off unless switched on.
const mods={flap:false,glide:false,slam:false,hop:false,rush:false};

function begin(stage){
 const s={state:'ready',stage:0,x:120,y:0,vy:0,dir:1,ground:true,held:false,rising:false,free:false,
   coyote:0,want:0,late:0,wall:null,kick:null,air:0,hearts:3,inv:0,hurtAge:9,rewind:0,safe:null,
   perch:null,coins:0,found:0,combo:0,best:0,age:0,outro:0,bell:0,flaps:0,nudge:0,
   // What the shared character art reads.
   slide:0,duck:0,vault:null,mantle:null,zip:null,deflect:0,rush:0,exitRamp:null,flap:0,glide:0,dive:false,leg:0,
   freeze:0,tumble:0,blocked:false,boss:null,shots:[],missiles:[],decks:[],drums:[],pots:[],peppers:[],vents:[],blocks:[],
   ...stage()};
 s.y=s.solids[0].y;s.safe=s.stops[0];
 return s;
}
function press(s,emit){
 if(s.held)return;
 s.held=true;
 if(s.state==='ready'){s.state='run';emit('start');return}
 if(s.state!=='run'||s.rewind>0)return;
 // A tap a moment after touching a hat still counts as holding through it.
 if(s.late>0){s.vy=Math.min(s.vy,-LEAP+RISE*(LATE*1.2-s.late));s.late=0;s.free=false;s.rising=true;emit('leap');return}
 s.want=EARLY;
}
function release(s){s.held=false}
function swipe(s,emit){
 if(!mods.slam||s.ground||s.wall||s.dive||s.state!=='run')return;
 s.dive=true;s.vy=1150;emit('dive');
}
function takeoff(s,v,free=false){
 s.vy=-v;s.ground=false;s.rising=true;s.free=free;s.want=s.coyote=s.air=0;s.flaps=0;s.dive=false;s.wall=null;
}
function gravity(s){
 if(s.vy<0){
   // Once let go, a climb stays cut. Pressing again does not restart it.
   if(!s.held&&!s.free)s.rising=false;
   return s.rising?RISE:CUT;
 }
 return FALL;
}
function step(s,dt,emit){
 s.age+=dt;s.hurtAge+=dt;s.inv=Math.max(0,s.inv-dt);s.late=Math.max(0,s.late-dt);
 if(s.kick&&(s.kick.age+=dt)>.42)s.kick=null;
 s.flap=Math.max(0,s.flap-dt);
 crowd(s,dt);
 if(s.rewind>0){carry(s,dt);return}
 // ---- What the button does right now ----
 if(s.want>0){
   if(s.wall&&!s.ground)kick(s,emit);
   else if(s.ground||s.coyote>0){takeoff(s,JUMP);emit('jump')}
   else if(mods.flap&&!s.flaps&&s.air>.12&&s.vy>-120){s.flaps=1;s.want=0;s.flap=.36;s.vy=-430;s.rising=true;s.free=true;emit('flap')}
 }
 s.want=Math.max(0,s.want-dt);
 // ---- Sideways ----
 const was=s.x;let block=null;
 s.x+=SPEED*s.dir*dt;
 for(const q of s.solids){
   if(q.thin||s.y<=q.y+.5||s.y-TALL>=q.b||s.x+HALF<=q.l||s.x-HALF>=q.r)continue;
   const face=s.dir>0?q.l:q.r;
   if((face-was)*s.dir<HALF-1.5)continue;
   const lip=s.y-q.y;
   if(lip<=(s.ground?10:TOE)&&s.vy>-260){s.nudge+=lip;s.y=q.y;s.vy=0;land(s,q,emit);continue}
   if(mods.hop&&s.ground&&lip<=TILE+4){takeoff(s,470,true);s.y-=1;emit('hop')}
   block=q;s.x=face-s.dir*HALF;
 }
 s.leg+=abs(s.x-was)*STRIDE;
 if(block){
   if(!s.wall||s.wall.side!==s.dir)s.wall={side:s.dir,x:s.x+s.dir*HALF,wait:0,low:s.ground};
   s.wall.wait+=dt;s.wall.low=s.ground;
   if(s.wall.wait<=dt&&!s.ground)emit('grab');
 }else s.wall=null;
 // ---- Up and down ----
 const from=s.y;
 if(!s.ground){
   s.air+=dt;s.coyote=Math.max(0,s.coyote-dt);
   if(s.dive)s.vy=1150;
   else s.vy=Math.min(DROP,s.vy+gravity(s)*dt);
   if(s.wall&&s.vy>GRIP)s.vy=GRIP;
   const wings=mods.glide&&s.held&&s.vy>0&&!s.wall&&!s.dive;
   if(wings&&s.vy>185)s.vy=185;
   s.glide=clamp(s.glide+(wings?dt*8:-dt*10),0,1);
   s.y+=s.vy*dt;
   if(s.vy<0)for(const q of s.solids){
     // Bumping the head. A corner that is only just caught lets the bird by.
     if(q.thin||from-TALL<q.b||s.y-TALL>=q.b||s.x+HALF-12<=q.l||s.x-HALF+12>=q.r)continue;
     s.y=q.b+TALL;s.vy=0;emit('bump');
   }
   if(s.vy>=0)for(const q of s.solids){
     if(from>q.y+.5||s.y<q.y||s.x+HALF-3<=q.l||s.x-HALF+3>=q.r)continue;
     s.y=q.y;land(s,q,emit);break;
   }
 }else{
   const p=s.solids.find(q=>abs(q.y-s.y)<.6&&s.x+HALF-3>q.l&&s.x-HALF+3<q.r);
   if(!p){s.ground=false;s.vy=0;s.air=0;s.coyote=LATE;s.rising=false}
   else s.on=p;
 }
 for(const c of s.stops)if(s.ground&&s.x>c.x&&c.x>s.safe.x&&abs(s.y-c.y)<4)s.safe=c;
 meet(s,emit);gather(s,emit);
 if(s.y>s.floorAt(s.x)+420)lose(s,emit,'fall');
 if(s.x>=s.finish&&s.state==='run'){
   s.state='clear';s.bell=clamp(Math.ceil((s.bellFoot-s.y)/TILE),1,8);s.coins+=s.bell*5;s.held=false;emit('clear',s.bell);
 }
}
function land(s,q,emit){
 if(s.ground)return;
 const hard=s.vy;
 if(s.dive){s.dive=false;for(const e of s.chefs)if(!e.dead&&abs(e.x-s.x)<120&&abs(e.y-s.y)<30)out(s,e,emit,'slam')}
 s.ground=true;s.vy=0;s.on=q;s.perch=null;s.wall=null;s.dir=1;s.glide=0;s.kick=null;s.rising=false;s.combo=0;
 emit('land',hard);
}
function kick(s,emit){
 const side=s.wall.side;
 takeoff(s,KICK,true);s.dir=-side;s.kick={age:0,fast:true};emit('push',{side});
}
function out(s,e,emit,how){
 e.dead=true;e.finisher=how;s.combo++;s.best=Math.max(s.best,s.combo);s.coins+=Math.min(s.combo,8);emit('hit',e);
}
function meet(s,emit){
 for(const e of s.chefs){
   if(e.dead||abs(e.x-s.x)>e.w+HALF)continue;
   const up=e.y-s.y;
   if(up>e.h||up<-TALL)continue;
   if(s.vy>0&&!s.ground&&up>14){
     // Straight back up off the hat. Button down: twice as high.
     s.nudge+=e.h-up;s.y=e.y-e.h;
     const high=s.held;takeoff(s,high?LEAP:HOP,!high);if(!high)s.late=LATE*1.2;
     s.perch=e.y;out(s,e,emit,high?'rise':'stomp');if(high)emit('leap');
     return;
   }
   if(s.vy<0&&up>30||s.inv>0)continue;
   if(mods.hop&&s.ground&&up<4&&s.dir>0){takeoff(s,650,true);s.inv=.3;emit('hop');return}
   lose(s,emit,'hit');return;
 }
}
function gather(s,emit){
 const cy=s.y-26;
 for(const c of s.coinsList)if(!c.taken&&abs(c.x-s.x)<34&&abs(c.y-cy)<42){c.taken=true;s.coins++;emit('coin',c)}
 for(const c of s.eggs)if(!c.taken&&abs(c.x-s.x)<44&&abs(c.y-cy)<54){c.taken=true;s.found|=1<<c.i;emit('egg',c)}
}
function lose(s,emit,how){
 s.hearts--;s.hurtAge=0;s.inv=1.5;s.cause=how;emit('hurt',how);
 if(!s.hearts){s.state='lost';return}
 if(how==='fall'){
   // Carried back to solid ground, and everyone further on is back in place.
   s.rewind=.001;s.back={x:s.x,y:s.y,t:0};s.held=false;
 }
}
function carry(s,dt){
 const b=s.back,c=s.safe,u=Math.min(1,(b.t+=dt)/.75),k=u*u*(3-2*u);
 s.x=mix(b.x,c.x,k);s.y=mix(b.y,c.y,k)-190*sin(PI*u);s.vy=0;s.ground=false;s.rewind=1;
 if(u<1)return;
 for(const e of s.chefs)if(e.x0>c.x)Object.assign(e,{dead:false,x:e.x0,y:e.y0,t:0});
 Object.assign(s,{perch:null,rewind:0,x:c.x,y:c.y,ground:true,dir:1,wall:null,kick:null,dive:false,combo:0,want:0,air:0});
 s.inv=1.1;
}
// Everyone waits until the bird is close, so they are always met mid-move.
function crowd(s,dt){
 for(const e of s.chefs){
   if(e.dead||s.x<e.x0-e.wake)continue;
   e.t+=dt;
   if(e.walk){e.x-=e.walk*dt;e.leg=e.t*9;if(e.x<e.lo)e.walk=-abs(e.walk);if(e.x>e.hi)e.walk=abs(e.walk)}
   if(e.bob)e.y=e.y0-e.bob*sin(e.t*2*PI/e.beat);
 }
}
// After the bell the bird drops to the ground, trots on and stops to cheer.
function finishing(s,dt){
 s.outro+=dt;s.hurtAge+=dt;s.kick=null;s.glide=0;s.wall=null;
 if(s.state!=='clear')  {s.vy=Math.min(DROP,s.vy+FALL*dt);s.y+=s.vy*dt;return}
 const v=SPEED*Math.max(0,1-s.outro/1.5);s.x+=v*dt;s.leg+=v*dt*STRIDE;
 if(!s.ground){s.vy=Math.min(DROP,s.vy+(s.vy<0?CUT:FALL)*dt);s.y+=s.vy*dt;const f=s.floorAt(s.x);if(s.y>=f){s.y=f;s.ground=true;s.vy=0}}
}
// ---- Stand-ins for the shared art ----
const FOES={},flowTier=s=>Math.min(3,Math.floor(s.combo/3));
const phase=(s,e)=>e.dead?'stunned':abs(e.x-s.x)<90&&s.y>e.y-120?'strike':e.x-s.x>0&&e.x-s.x<260?'windup':'guard';
