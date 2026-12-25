// Moving parts and creatures. Every district teaches one of these, so each
// has a single clear rule that can be read from its shape.
const FOES={
 // h: stomp height, w: half width of the body, wide/hop: size of the vault over it.
 spike:{h:80,w:36},
 dog:{h:46,w:40,wide:32,hop:70},
 monkey:{h:58,w:38,wide:27,hop:80},
 crow:{h:34,w:40},
 croc:{h:46,w:48},
 lantern:{h:48,w:58},
 lion:{h:92,w:62,wide:60,hop:112}
};
const HANG=66;
// ---- Things that carry the bird ----
function gadgets(s,dt){
 for(let i=0;i<s.decks.length;i++){
   const d=s.decks[i];
   if(!d.live)continue;
   if(d.gad==='lift'){
     const y=liftY(d,s.age);
     if(s.ground&&s.perch===i)s.y+=y-d.y;
     d.y=y;
   }else if(d.gad==='plank'&&d.t0!==undefined&&!d.broken&&s.age-d.t0>.42)d.broken=true;
 }
}
const liftY=(d,age)=>d.base-d.rise*(.5-.5*cos(age*d.rate+d.phase));
// A long soft surface: a rope bridge that sags or a dragon that undulates.
function ribbonY(q,x,age){
 const u=clamp((x-q.l-36)/(q.r-q.l-90),0,1),y=mix(q.y0,q.y1,u),end=Math.min(1,8*u,8*(1-u));
 return q.kind==='rope'?y+q.sag*4*u*(1-u):y-(q.lift*sin(PI*u)+q.wave*end*sin(x*.0165-age*3.1));
}
const ribbonAt=(s,x)=>s.ribbons.find(q=>x>=q.l&&x<=q.r);
const zipY=(z,x)=>{const u=clamp((x-z.x0)/(z.x1-z.x0),0,1);return mix(z.y0,z.y1,u)+34*4*u*(1-u)};
function catchZip(s,emit){
 if(s.unzip>0||s.ground||s.dive||s.dir<0||s.vy<-420)return;
 for(const z of s.zips){
   if(s.x<z.x0||s.x>z.x1-80||abs(s.y-HANG-zipY(z,s.x))>24)continue;
   s.zip=z;s.vy=s.glide=s.flap=s.lift=0;s.spent=s.canFloat=s.upper=false;s.coyote=s.queue=0;s.kick=null;
   emit('zip',z);return;
 }
}
function zipping(s,dt,emit){
 const z=s.zip;
 s.x+=dt*s.speed*1.36;s.y=zipY(z,s.x)+HANG;s.leg+=dt*6;
 if(s.x>=z.x1){letGo(s,-360);emit('unzip')}
}
function letGo(s,vy){s.zip=null;s.unzip=.3;liftOff(s,vy,vy<-500?.2:0)}
// Rising air. It only carries a bird with its wings out.
const gustAt=s=>s.gusts.find(g=>s.x>g.l&&s.x<g.r&&s.y<g.y&&s.y>g.top-40);
// ---- Creatures that move by themselves ----
function creature(s,e,dt){
 const d=e.x-s.x;
 if(e.type==='dog'){
   if(!e.awake&&d<430&&d>0)e.awake=true;
   if(e.awake&&d>-260&&e.x>e.lo){e.x-=dt*(s.age-(e.since??(e.since=s.age))>.28?215:0);e.leg=(e.leg||0)+dt*24}
 }else if(e.type==='monkey')e.y=e.p.y-e.hop*abs(sin(PI*(s.age/e.beat+e.phase)));
 else if(e.type==='croc'){const u=sin(2*PI*(s.age/2.5+e.phase));e.y=e.p.y+175-250*(u>0?Math.pow(u,.7):.12*u)}
 else if(e.type==='crow'){if(d<760&&d>-300)e.x-=dt*e.drift;e.y=e.p.y-e.fly-9*sin(s.age*4+e.n)}
 else if(e.type==='lantern')e.y=e.p.y-e.fly-10*sin(s.age*1.7+e.n*1.3);
 else if(e.type==='lion'&&d<520&&d>-80&&e.x>e.lo){e.x-=dt*46;e.leg=(e.leg||0)+dt*7}
}
// ---- Hazards overhead ----
const ZAP=76;
function hazards(s,emit){
 if(s.inv||s.rush>0)return false;
 for(const z of s.zaps)if(s.x>z.l-8&&s.x<z.r+8&&s.y-58<z.p.y-ZAP-8&&s.y>z.p.y-(z.p.cap||240)&&ventHeat(s,z)>.5){hurt(s,'zap',emit);return true}
 return false;
}
function restoreGap(s){
 for(const d of s.decks)if(d.gad==='plank'){d.broken=false;d.t0=undefined}
 for(const e of s.chefs)if(e.type==='lantern'&&e.dead&&e.x>s.lastFloor.l){e.dead=false;e.finisher=undefined}
}
