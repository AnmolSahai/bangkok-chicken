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
const LATE=.085,EARLY=.16,TOE=34;
const HALF=15,TALL=50,STAND=37;
// Held past the top, the wings open and the fall slows to a glide.
// One tap in midair is a flap: a little lift, once per jump.
const GLIDE=190,FLAP=430;
// Low things are hopped without being asked: one crate, or anyone with a hat
// that will take a hand. It keeps the run going and earns nothing.
const VAULT=60,CLEAR=74,STEPUP=46;
// Awnings throw the bird up, and higher with the button down.
const SPRING=[960,1250],ROCKET=1650;
// Hands on a zip line are this far above the feet.
const HANG=66;

function begin(build,stage=0){
 const s={state:'ready',stage,tick:0,flip:false,zips:[],neon:[],jars:[],flames:[],jar:null,unzip:0,x:120,y:0,vy:0,dir:1,ground:true,held:false,hold:0,flags:[],rising:false,free:false,
   coyote:0,want:0,late:0,wall:null,kick:null,air:0,hearts:3,inv:0,hurtAge:9,rewind:0,safe:null,
   perch:null,steams:[],coins:0,found:0,combo:0,best:0,age:0,outro:0,bell:0,flaps:0,nudge:0,
   // What the shared character art reads.
   slide:0,duck:0,vault:null,hops:0,mantle:null,zip:null,deflect:0,rush:0,exitRamp:null,flap:0,glide:0,dive:false,leg:0,
   freeze:0,tumble:0,blocked:false,boss:null,shots:[],missiles:[],decks:[],drums:[],pots:[],peppers:[],vents:[],blocks:[],
   ...build()};
 s.y=s.solids[0].y;s.safe=s.stops[0];s.movers=s.solids.filter(q=>q.kind==='plank'||q.brittle||q.drive||q.amp||q.sink||q.ride||q.swing||q.blink||q.drop||q.up);nearby(s);
 return s;
}
// Only what is around the bird is worth checking. Refreshed every few steps.
function nearby(s){s.close=s.solids.filter(q=>q.l<s.x+1500&&q.r>s.x-900)}
function press(s,emit){
 if(s.held)return;
 s.held=true;s.hold=0;
 if(s.state==='ready'){s.state='run';emit('start');return}
 if(s.state!=='run'||s.rewind>0)return;
 // A tap a moment after touching a hat still counts as holding through it.
 if(s.late>0){s.vy=Math.min(s.vy,-LEAP+RISE*(LATE*1.2-s.late));s.late=0;emit('leap');return}
 s.want=EARLY;
}
function release(s){s.held=false}
// Is something about to be underfoot? Then a tap is meant for that, not a flap.
function landing(s,reach=.2){
 for(let t=.02;t<=reach;t+=.02){
   const x=s.x+SPEED*s.dir*t,y=s.y+s.vy*t+.5*(s.vy<0?RISE:FALL)*t*t;
   if(s.chefs.some(e=>!e.dead&&e.type!=='spike'&&abs(e.x-x)<e.w+HALF&&y>e.y-e.h&&s.y<=e.y-e.h+20))return true;
   if(s.vy>0&&s.close.some(q=>there(s,q)&&x+HALF>q.l&&x-HALF<q.r&&s.y<=q.y+.5&&y>=q.y))return true;
 }
 return false;
}
function takeoff(s,v,free=false){
 s.vy=-v;s.ground=false;s.rising=true;s.free=free;s.want=s.coyote=s.air=0;s.flaps=s.slide=0;s.wall=s.vault=s.zip=null;
}
// Every jump off the ground flips the switch blocks.
// Only between the lights, and it always starts from red.
function leapUp(s,emit){takeoff(s,JUMP);if(s.neon.some(z=>s.x>z.l&&s.x<z.r)){s.flip=!s.flip;emit('flip')}emit('jump')}
function fling(s,q,emit){
 const high=s.held||s.want>0;takeoff(s,q.kind==='rocket'?ROCKET:SPRING[+high],true);s.perch=q.y;q.hit=s.age;emit(q.kind==='rocket'?'rocket':'boing',high);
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
 s.age+=dt;s.hurtAge+=dt;s.inv=Math.max(0,s.inv-dt);s.late=Math.max(0,s.late-dt);if(s.held)s.hold+=dt;
 if(s.kick&&(s.kick.age+=dt)>.42)s.kick=null;
 s.flap=Math.max(0,s.flap-dt);
 if(s.tick++%12===0)nearby(s);
 s.unzip=Math.max(0,s.unzip-dt);crowd(s,dt,emit);
 if(s.rewind>0){carry(s,dt);return}
 if(s.jar){
   // Down a clay jar: it swells, then fires. A tap fires it at once.
   const b=s.jar;b.t+=dt;s.x=b.x;s.y=b.y+20;s.vy=0;s.ground=false;
   if(s.want>0||b.t>b.wait){s.jar=null;b.cool=.6;b.shot=s.age;takeoff(s,b.v,true);s.kick={age:0,fast:true};s.dir=1;emit('shot',b)}
   after(s,emit);return;
 }
 // ---- What the button does right now ----
 if(s.want>0){
   if(s.vault){
     // A tap mid-hop springs off the hat, or jumps on from the crate.
     const e=s.vault.e;
     if(e){s.perch=e.y;out(s,e,emit,'rise');takeoff(s,LEAP,true);emit('leap')}else leapUp(s,emit);
   }else if(s.zip){takeoff(s,860);s.unzip=.35;emit('jump')
   }else if(s.wall&&!s.ground)kick(s,emit);
   else if(s.ground||s.coyote>0)leapUp(s,emit);
   else if(!s.flaps&&s.air>.12&&s.vy>-140&&!landing(s)){s.flaps=1;s.want=0;s.flap=.36;s.vy=-FLAP;s.rising=s.free=true;emit('flap')}
 }
 s.want=Math.max(0,s.want-dt);
 if(s.vault){hopping(s,dt,emit);after(s,emit);return}
 if(s.ground&&s.dir>0&&hopOver(s)){emit('hop');hopping(s,dt,emit);after(s,emit);return}
 if(s.zip){
   const z=s.zip;s.x+=SPEED*dt;s.y=wire(z,s.x)+HANG;s.vy=0;s.leg+=.5*dt;
   if(s.x>=z.x1){takeoff(s,520,true);s.unzip=.4;emit('unzip')}
   after(s,emit);return;
 }
 // ---- Sideways ----
 const was=s.x;let block=null;
 s.x+=(SPEED*s.dir+(s.ground&&s.on?.belt||0))*dt;
 for(const q of s.close){
   if(q.thin||q.soft||!there(s,q)||s.y<=q.y+.5||s.y-TALL>=q.b||s.x+(s.ground?STAND:HALF)<=q.l||s.x-HALF>=q.r)continue;
   const face=s.dir>0?q.l:q.r;
   // On foot it stops an arm's length away. In the air it reaches the wall.
   const room=s.ground?STAND:HALF;
   if((face-was)*s.dir<HALF-1.5)continue;
   const lip=s.y-q.y;
   if(lip<=(s.ground?10:TOE)&&s.vy>-260){s.nudge+=lip;s.y=q.y;s.vy=0;land(s,q,emit);continue}
   block=q;s.x=s.dir>0?Math.max(Math.min(was,face-HALF),face-room):face+HALF;
 }
 s.leg+=abs(s.x-was)*STRIDE;
 if(block){
   if(!s.wall||s.wall.side!==s.dir)s.wall={side:s.dir,x:s.x+s.dir*HALF,wait:0,low:s.ground};
   s.wall.wait+=dt;s.wall.low=s.wall.still=s.ground;
   if(s.wall.wait<=dt&&!s.ground)emit('grab');
 }else s.wall=null;
 // ---- Up and down ----
 const from=s.y;
 if(!s.ground){
   s.air+=dt;s.coyote=Math.max(0,s.coyote-dt);
   // Open wings over rising steam catch it, and the climb takes over.
   const hot=!s.wall&&s.steams.find(q=>(q.every?q.live:s.held&&s.hold>.15)&&s.x>q.l&&s.x<q.r&&s.y>q.top-60&&s.y<q.foot);
   if(!hot)s.vy=Math.min(DROP,s.vy+gravity(s)*dt);
   else{s.flaps=0;s.rising=s.free=true;const up=clamp((hot.top-s.y)*6,-600,60);s.vy+=(up-s.vy)*(1-Math.exp(-dt*12))}
   if(s.wall&&s.vy>GRIP)s.vy=GRIP;
   // A quick tap is never a glide, so tapping on a hat does not slow the fall.
   let wings=s.held&&s.hold>.15&&s.vy>0&&!s.wall;
   if(wings&&s.vy>GLIDE)s.vy=GLIDE;
   if(hot)wings=true;
   s.glide=clamp(s.glide+(wings?dt*8:-dt*10),0,1);
   s.y+=s.vy*dt;
   // A line overhead is caught on the way past, up or down.
   if(!s.unzip&&!s.wall&&s.dir>0)for(const z of s.zips)if(s.x>z.x0&&s.x<z.x1-40&&abs(s.y-HANG-wire(z,s.x))<15&&s.vy>-520){
     s.zip=z;s.flaps=0;s.glide=0;s.free=s.rising=false;s.perch=null;s.combo=0;emit('zip');return;
   }
   if(s.vy<0)for(const q of s.close){
     // Bumping the head. A corner that is only just caught lets the bird by.
     if(q.thin||!there(s,q)||from-TALL<q.b||s.y-TALL>=q.b||s.x+HALF-12<=q.l||s.x-HALF+12>=q.r)continue;
     s.y=q.b+TALL;s.vy=0;
     if(q.kind==='lucky'&&!q.used){q.used=true;q.hit=s.age;s.coins+=5;emit('lucky',q)}else emit('bump');
   }
   if(s.vy>=0)for(const q of s.close){
     const ty=topAt(q,s.x);
     if(!there(s,q)||from>(q.y2===undefined?(q.was??q.y)+.5:topAt(q,was)+7)||s.y<ty||s.x+HALF-3<=q.l||s.x-HALF+3>=q.r)continue;
     s.y=ty;
     if(q.kind==='cloth'||q.kind==='rocket'){fling(s,q,emit);break}
     land(s,q,emit);break;
   }
 }else{
   // Whatever moves carries the bird up and down with it.
   const over=q=>s.x+HALF-3>q.l&&s.x-HALF+3<q.r;let p=s.on;
   if(!p||!(p.amp||p.sink||p.swing||p.up||p.y2!==undefined)||!over(p)||!there(s,p)){
     // Off the end of a kicker, straight into the air.
     if(p?.kick&&s.x>p.r-HALF){s.on=null;takeoff(s,p.kick,true);emit('kicker');after(s,emit);return}
     const near=q=>q.wave||q.y2!==undefined||p?.wave||p?.y2!==undefined?28:.6;p=s.close.find(q=>there(s,q)&&over(q)&&abs(topAt(q,s.x)-s.y)<near(q));}
   if(!p){s.ground=false;s.vy=0;s.air=0;s.coyote=LATE;s.rising=false}
   else{s.on=p;if((p.kind==='plank'||p.brittle)&&p.t===undefined){p.t=0;emit('creak',p)}s.y=topAt(p,s.x);s.slide=clamp((s.slide||0)+(p.y2>p.y+20?dt*9:-dt*9),0,1)}
 }
 after(s,emit);
}
function after(s,emit){
 for(const c of s.stops)if(s.ground&&s.x>c.x&&c.x>s.safe.x&&abs(s.y-c.y)<4)s.safe=c;
 for(const z of s.neon)if(s.x>z.l&&s.x-SPEED*STEP*1.5<z.l)s.flip=false;
 for(const f of s.flags)if(!f.done&&s.x>f.x){f.done=true;s.hearts=Math.max(s.hearts,Math.min(3,s.hearts+1));emit('flag',f)}
 if(!s.vault&&!s.jar)meet(s,emit);gather(s,emit);
 // Into the mouth of a jar, and over anything burning.
 if(!s.jar)for(const b of s.jars)if(!b.cool&&abs(s.x-b.x)<30&&s.y>b.y-26&&s.y<b.y+62){s.jar=b;b.t=0;s.vault=s.zip=s.wall=s.kick=null;s.flaps=s.glide=0;s.perch=b.y;s.want=0;emit('jar',b);break}
 if(s.inv<=0&&!s.jar)for(const f of s.flames)if(f.live&&s.x+HALF>f.l&&s.x-HALF<f.r&&s.y>f.y-f.h&&s.y<f.y+8){lose(s,emit,'fire');break}
 if(s.y>sunk(s))lose(s,emit,'fall');
 if(s.x>=s.finish&&s.state==='run'){
   s.state='clear';s.bell=clamp(Math.ceil((s.bellFoot-s.y)/TILE),1,8);s.coins+=s.bell*5;s.held=false;emit('clear',s.bell);
 }
}
// How far down is lost: under the water, or well below the lowest ground.
function sunk(s){const p=s.pools.find(p=>s.x>p.l&&s.x<p.r);return p?p.y+70:s.floorAt(s.x)+420}
// The next low thing in the way, once it is close enough to reach.
function hopOver(s){
 for(const e of s.chefs)if(!e.dead&&tame(e)&&!e.fly&&abs(e.y-s.y)<4&&e.x>s.x&&e.x-s.x<=VAULT){
   s.vault={e,u:0,y0:s.y,y1:s.y};s.ground=false;s.hops++;return true;
 }
 for(const q of s.close)if((!q.thin||q.low)&&q.y2===undefined&&there(s,q)&&!q.soft&&q.l>s.x&&q.l-s.x<=STEPUP&&s.y-q.y>10&&s.y-q.y<=TILE+4){
   s.vault={q,u:0,x0:s.x,y0:s.y,y1:q.y};s.ground=false;s.hops++;return true;
 }
 return false;
}
function hopping(s,dt,emit){
 const v=s.vault;s.x+=SPEED*dt;s.leg+=SPEED*dt*STRIDE;
 if(v.e){
   // Hands on the hat, feet through, and down on the far side.
   v.u=clamp((s.x-v.e.x+VAULT)/(2*VAULT),0,1);s.y=v.y0-CLEAR*(1-(2*v.u-1)**2);s.vy=CLEAR*(8*v.u-4)*SPEED/(2*VAULT);
 }else{
   v.u=clamp((s.x-v.x0)/(STEPUP+10),0,1);const k=1-(1-Math.min(1,v.u/.72))**2;
   s.y=mix(v.y0,v.y1,k)-13*sin(PI*v.u);s.vy=-40;
 }
 if(v.u<1)return;
 s.vault=null;s.y=v.y1;s.vy=0;
 const p=s.close.find(q=>there(s,q)&&abs(q.y-s.y)<.6&&s.x+HALF-3>q.l&&s.x-HALF+3<q.r);
 if(p?.kind==='cloth'||p?.kind==='rocket')fling(s,p,emit);
 else if(p){s.ground=true;s.on=p;s.flaps=0;emit('step')}
 else{s.ground=false;s.vy=120;s.air=0;s.coyote=LATE}
}
function land(s,q,emit){
 if(s.ground)return;
 const hard=s.vy;
 if(q.ride&&!q.going){q.going=true;emit('ride')}
 s.ground=true;s.vy=0;s.on=q;s.perch=null;s.wall=null;s.dir=1;s.glide=0;s.kick=null;s.rising=false;s.combo=0;s.flaps=0;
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
   if(e.dead||e.away||abs(e.x-s.x)>e.w+HALF)continue;
   const up=e.y-s.y;
   if(up>e.h||up<-TALL)continue;
   if(s.vy>0&&!s.ground&&(up>14||e.spring&&up>-20)){
     // A helmet of spikes is the one hat that bites.
     if(e.type==='spike'||e.type==='boulder'){if(s.inv<=0){lose(s,emit,'spike');if(s.state==='run')takeoff(s,HOP,true)}return}
     // Straight back up off the hat. Tapped in time, or held: twice as high.
     s.nudge+=e.h-up;s.y=e.y-e.h;
     const high=s.held||s.want>0;takeoff(s,high?LEAP:HOP,true);if(!high)s.late=LATE*1.2;
     s.perch=e.y;
     // Some take more than one.
     if(e.float){e.reel=s.age;recoil7(e,true)}
     if(e.spring){e.hit=s.age;s.combo++;s.best=Math.max(s.best,s.combo);s.coins++;emit('jelly',e);if(high)emit('leap');return}
     if(e.hp>1&&!e.soft){e.hp--;e.reel=s.age;s.combo++;emit('guard',e)}else out(s,e,emit,high?'rise':'stomp');
     if(high)emit('leap');
     return;
   }
   if(s.vy<0&&up>30||s.inv>0)continue;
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
 for(const e of s.chefs)if(e.x0>c.x)Object.assign(e,{dead:false,x:e.x0,y:e.y0,t:0,hp:e.hp0,off:undefined,away:false});
 for(const q of s.movers)if(q.x1>c.x){q.y=q.y0;q.r+=q.x0-q.l;q.l=q.x0;q.t=q.a=undefined;q.fall=q.dip=0;q.going=q.down=false}
 for(const q of [...s.steams,...s.flames])if(q.r>c.x)q.a=undefined;
 for(const b of s.jars)b.cool=0;
 Object.assign(s,{perch:null,rewind:0,x:c.x,y:c.y,ground:true,dir:1,wall:null,vault:null,kick:null,combo:0,want:0,air:0});
 s.zip=s.jar=null;s.on=null;s.inv=1.1;s.flip=false;nearby(s);
}
const wire=(z,x)=>{const u=clamp((x-z.x0)/(z.x1-z.x0),0,1);return mix(z.y0,z.y1,u)+z.sag*4*u*(1-u)};
// The surface under a given spot, for floors that slope.
const topAt=(q,x)=>q.y2===undefined?q.y:mix(q.y,q.y2,clamp((x-q.l)/(q.r-q.l),0,1));
// Some floors come and go: by the jump, by the clock, or once they have landed.
const there=(s,q)=>q.flip!==undefined?q.flip===s.flip:q.blink?((q.a??q.lag)%q.blink)<q.blink*.62:q.drop?!!q.down:true;
// Who can be leapfrogged without a thought.
const tame=e=>e.type==='wok'||e.type==='lid'||e.type==='dog';
// Everyone waits until the bird is close, so they are always met mid-move.
function crowd(s,dt,emit=()=>{}){
 for(const b of s.jars)b.cool=Math.max(0,(b.cool||0)-dt);
 for(const q of [...s.steams,...s.flames])if(q.every&&s.x>q.l-q.wake){
   q.a=(q.a??q.lag)+dt;const on=q.a%q.every<q.on;if(on&&!q.live&&abs(q.l-s.x)<900)emit(q.h?'flare':'jet',q);q.live=on;
 }else if(q.every)q.live=false;
 for(const q of s.movers){
   if(q.x1<s.x-1600||q.x0>s.x+1800)continue;
   q.was=q.y;
   if(q.sink){
     // A small boat goes down under the bird, and comes back up without it.
     const on=s.ground&&s.on===q;q.dip=clamp((q.dip||0)+(on?q.sink:-60)*dt,0,900);q.y=q.y0+q.dip;
   }else if(q.up){
     // An express lift: it waits for a passenger, then goes all the way.
     if(s.ground&&s.on===q&&!q.going){q.going=true;q.a=0;emit('ride')}
     if(q.going){q.a+=dt;const u=clamp(q.a*430/q.up,0,1);q.y=q.y0-q.up*u*u*(3-2*u)}
   }else if(q.swing){
     if(s.x>q.x0-q.wake){q.a=(q.a??q.lag)+dt;const g=q.swing,a=g.amp*sin(2*PI*q.a/g.beat),w=q.r-q.l;q.l=q.x0+g.len*sin(a);q.r=q.l+w;q.y=q.y0-g.len*(1-cos(a));q.tilt=a}
   }else if(q.blink){if(s.x>q.x0-q.wake)q.a=(q.a??q.lag)+dt}
   else if(q.drop){
     if(s.x>q.x0-q.wake&&!q.down){q.a=(q.a??0)+dt;if(1700*q.a*q.a>q.drop){q.down=true;q.hit=s.age;emit('slam',q)}}
   }else if(q.wave)q.y=q.y0-q.amp*sin(s.age*q.wave-q.l*.012);
   else if(q.amp&&s.x>q.x0-q.wake){q.a=(q.a||0)+dt;q.y=q.y0-q.amp*sin(2*PI*q.a/q.beat)}
   // A ride keeps pace with whoever stepped on it, as far as its own landing.
   if(q.ride&&q.going&&q.l<q.ride){const d=Math.min(SPEED*dt,q.ride-q.l);q.l+=d;q.r+=d}
   // Planks give way just after they are stepped on.
   if(q.t!==undefined&&(q.t+=dt)>(q.brittle||.3)){q.fall=(q.fall||0)+1500*dt;q.y+=q.fall*dt;if(q.t>1.4)q.y=1e6}
   // Traffic moves once the bird is near enough to see it.
   if(q.drive&&s.x>q.x0-q.wake){q.l+=q.drive*dt;q.r+=q.drive*dt}
 }
 for(const e of s.chefs){
   if(e.dead||s.x<e.x0-e.wake)continue;
   e.t+=dt;
   if(e.float){duel(s,e,dt);continue}
   if(e.mode==='charge')e.timer=e.t;
   if(e.walk){e.x-=e.walk*dt;e.leg=e.t*9;if(e.x<e.lo)e.walk=-abs(e.walk);if(e.x>e.hi)e.walk=abs(e.walk)}
   if(e.bob)e.y=e.y0-e.bob*sin(e.t*2*PI/e.beat);
   if(e.hop)e.y=e.y0-e.hop*abs(sin(PI*e.t/e.beat));
   if(e.leap){const u=(e.t+(e.lag||0))%e.beat/e.up;e.y=e.y0-(u<1&&u>0?e.leap*sin(PI*u)**.35:0)}
 }
}
// The head chef on his parade float. It keeps pace with the bird, so he is the
// one who runs: he winds up at the far end, charges, and hops back to try
// again. Each hit makes him quicker.
function recoil7(e,hit){e.mode='retreat';e.timer=0;e.recoil=.95;e.wasHit=hit;e.away=true;e.from=e.off}
function duel(s,e,dt){
 const q=e.float,far=q.r-q.l-70;
 e.y=q.y;if(e.off===undefined){e.off=far;e.mode='wait';e.timer=0}
 if(q.going){
   e.timer+=dt;const rush=.62-(e.tough?.06:.1)*(e.hp0-e.hp);
   if(e.mode==='wait'&&e.timer>.35){e.mode='brace';e.timer=0;e.turn=(e.turn||0)+1;e.over=!!e.tough&&e.turn%3===0}
   else if(e.mode==='brace'&&e.timer>rush){
     // The tough one sometimes goes over the top instead, and lands behind.
     // Then the thing to do is to stay down.
     e.mode='charge';e.timer=0;
   }
   else if(e.mode==='charge'){const v=300+(e.tough?28:45)*(e.hp0-e.hp);e.off-=v*dt*(e.over?1.25:1);if(e.over){const u=clamp((far-e.off)/(far+150),0,1);e.y=q.y-250*sin(PI*u)**.7}if(e.off<(e.over?-150:24))recoil7(e,false)}
   else if(e.mode==='retreat'){
     e.recoil=Math.max(0,.95-e.timer);const u=Math.min(1,e.timer/.8);e.off=mix(e.from,far,u);e.y=q.y-190*sin(PI*u);
     if(u===1){e.away=false;e.mode='wait';e.timer=.2}
   }
 }
 e.x=q.l+e.off;e.p.y=e.y;
}
// After the bell the bird drops to the ground, trots on and stops to cheer.
function finishing(s,dt){
 s.outro+=dt;s.hurtAge+=dt;s.kick=null;s.glide=0;s.wall=null;
 if(s.state!=='clear')  {s.vy=Math.min(DROP,s.vy+FALL*dt);s.y+=s.vy*dt;return}
 const v=SPEED*Math.max(0,1-s.outro/1.5);s.x+=v*dt;s.leg+=v*dt*STRIDE;
 if(!s.ground){s.vy=Math.min(DROP,s.vy+(s.vy<0?CUT:FALL)*dt);s.y+=s.vy*dt;const f=s.floorAt(s.x);if(s.y>=f){s.y=f;s.ground=true;s.vy=0}}
}
// ---- Stand-ins for the shared art ----
const FOES={jelly:1,boulder:1,dog:1,monkey:1,crow:1,croc:1,lantern:1,lion:1},flowTier=s=>Math.min(3,Math.floor(s.combo/3));
const phase=(s,e)=>e.dead?'stunned':abs(e.x-s.x)<90&&s.y>e.y-120?'strike':e.x-s.x>0&&e.x-s.x<260?'windup':'guard';
