// District parts and creatures: one clear rule each, checked on a flat roof.
const assert=require('assert/strict');
const quiet=()=>{};
const street=(stage=0,x=0)=>{
 const s=level(stage),p={l:-500,r:1e5,y:0,home:0,style:'market',kind:0,i:0,act:0};
 Object.assign(s,{state:'run',x,y:0,roofs:[p],lastFloor:p,chefs:[],blocks:[],ceilings:[],vents:[],walls:[],drums:[],pots:[],decks:[],eggs:[],peppers:[],coinsList:[],jumps:[],rooms:[],flag:null,finish:9e4,
  ribbons:[],zips:[],gusts:[],zaps:[],belts:[]});
 solids(s);return s;
};
const add=(s,type,x,more={})=>{const e={x,y:0,n:s.chefs.length,type,p:s.roofs[0],dead:false,...more};s.chefs.push(e);return e};
const go=(s,t,emit=quiet,each)=>{for(let i=0;i<t/STEP&&s.state==='run';i++){advance(s,STEP,emit);each?.()}};
const log=()=>{const seen={},emit=k=>{seen[k]=(seen[k]||0)+1};emit.seen=seen;return emit};
const drop=(s,x,y,vy=200)=>{s.x=x;s.y=y;s.vy=vy;s.ground=false};

{ // Awnings bounce, and holding bounces much higher.
 const peak=hold=>{const s=street();s.decks=[{l:200,r:420,y:-60,deck:true,floor:true,live:true,gad:'cloth'}];drop(s,230,-150);s.held=hold;s.spent=true;let top=0,emit=log();go(s,.9,emit,()=>{top=Math.min(top,s.y)});assert(emit.seen.cloth>=1);return -top};
 assert(peak(true)>peak(false)+60,'hold '+peak(true)+' tap '+peak(false));
}
{ // A zip line catches a jump, carries the bird, and a tap lets go upward.
 const zip={x0:300,y0:-170,x1:1100,y1:-150},ride=tap=>{
   const s=street();s.zips=[zip];drop(s,330,-110,60);const emit=log();go(s,.4,emit);assert(s.zip,'caught');
   if(tap){press(s,emit);assert(!s.zip&&s.vy<-400);return}
   go(s,3,emit);assert(!s.zip&&emit.seen.unzip===1&&s.x>1100);};
 ride(false);ride(true);
 const s=street();s.zips=[zip];go(s,2);assert(!s.zip,'the ground is out of reach');
}
{ // Wind carries open wings only, and a new tap opens them again.
 const height=hold=>{const s=street();s.gusts=[{l:100,r:900,y:200,top:-300}];drop(s,150,-60,100);if(hold)press(s,quiet);go(s,1.2);return -s.y};
 assert(height(true)>200&&height(false)<=60);
 const s=street();s.gusts=[{l:100,r:2000,y:200,top:-300}];drop(s,150,-200,100);press(s,quiet);go(s,.3);release(s);go(s,.15);press(s,quiet);assert(!s.dive);go(s,.4);assert(s.glide>.5&&s.vy<60);
}
{ // Old boards can be run across, uphill too, then fall away behind.
 const s=street();s.roofs[0].r=200;for(let k=0;k<8;k++)s.decks.push({l:201+k*66,r:264+k*66,y:-9*(k+1),deck:true,floor:true,live:true,gad:'plank'});
 s.roofs.push({l:730,r:9e4,y:-80,home:-80,i:1,act:0});solids(s);const emit=log();let air=0;go(s,3,emit,()=>{if(!s.ground)air++});
 assert.equal(emit.seen.creak,8);assert(s.x>760&&s.hearts===3&&s.ground);assert(s.decks.every(d=>d.broken));
 restoreGap(s);assert(s.decks.every(d=>!d.broken&&d.t0===undefined));
}
{ // Lifts carry their passenger exactly.
 const s=street();s.speed=0;const d={l:-200,r:200,y:-80,base:-80,rise:100,rate:2,phase:0,deck:true,floor:true,live:true,gad:'lift'};s.decks=[d];drop(s,0,-84,50);go(s,.3);
 let off=0;go(s,3,quiet,()=>{off=Math.max(off,Math.abs(s.y-d.y))});assert(s.ground&&off<.01,'drift '+off);
}
{ // Rope and dragon backs are solid from end to end while they move.
 for(const kind of ['rope','dragon']){const s=street();s.roofs[0].r=300;s.roofs.push({l:1200,r:9e4,y:-20,home:-20,i:1,act:0});solids(s);
   s.ribbons=[{kind,l:296,r:1230,y0:0,y1:-20,sag:70,lift:kind==='dragon'?84:0,wave:kind==='dragon'?27:0}];let air=0;go(s,5,quiet,()=>{if(!s.ground)air++});
   assert(s.x>1300&&s.hearts===3&&air<4,kind+' '+Math.round(s.x)+' air '+air);}
}
{ // Durian helmets punish a stomp and lose to a slide or a slam nearby.
 let s=street();let e=add(s,'spike',300);drop(s,250,-150,200);go(s,.6);assert(!e.dead&&s.hearts===2);assert.equal(s.cause,'spike');
 s=street();e=add(s,'spike',240);go(s,.3);dive(s,quiet);go(s,.6);assert(e.dead&&s.hearts===3);
 s=street();e=add(s,'spike',300);let up=false;go(s,1.6,quiet,()=>{if(!up&&e.x-s.x<100){up=true;press(s,quiet)}if(s.held&&s.y<-60)release(s)});assert(!e.dead&&s.hearts===3&&s.x>360,'a hop clears him');
}
{ // Lions take two landings.
 const s=street();const e=add(s,'lion',300,{hp:2,lo:180});drop(s,230,-150,200);const emit=log();go(s,.25,emit);assert(!e.dead&&e.hp===1&&s.vy<0);
 drop(s,e.x-20,-150,200);s.dive=false;s.freeze=0;go(s,.3,emit);assert(e.dead&&s.hearts===3);
}
{ // Dogs sleep until the bird is near, and an idle bird still gets past.
 const s=street();const e=add(s,'dog',1000,{lo:670});go(s,1);assert(!e.awake&&e.x===1000);go(s,4);assert(e.awake&&s.hearts===3&&s.x>1100);
}
{ // Monkeys leave room to run under at the top of their bounce.
 let under=false,hurt=0;for(let k=0;k<10;k++){const s=street();add(s,'monkey',420,{hop:126,beat:.92,phase:k/10});go(s,2.4);if(s.hearts===3)under=true;else hurt++}assert(under&&hurt<=4,'hurt '+hurt);
}
{ // Jaws rise and fall on a timer. Both a gap to cross and a head to use exist.
 const s=street();s.speed=0;s.x=-400;const e=add(s,'croc',300,{fly:1,phase:0});let hi=9e9,lo=-9e9;go(s,3,quiet,()=>{hi=Math.min(hi,e.y);lo=Math.max(lo,e.y)});assert(hi<-40&&lo>150);
}
{ // A live wire only reaches a bird in the air.
 const ride=jumping=>{const s=street();s.zaps=[{l:60,r:9e3,p:s.roofs[0],phase:0}];let h=3;go(s,5,quiet,()=>{if(jumping&&s.ground)press(s,quiet);else if(s.y<-70)release(s);h=Math.min(h,s.hearts)});return h};
 assert.equal(ride(false),3);assert(ride(true)<3);
}
{ // Speed strips push, and wear off.
 const far=on=>{const s=street();if(on)s.belts=[{l:100,r:230,y:0}];go(s,1.5);return s.x};assert(far(true)>far(false)+60);
 const s=street();s.belts=[{l:100,r:230,y:0}];go(s,3);const a=s.x;go(s,.5);assert(Math.abs(s.x-a-s.speed*.5)<4);
}
{ // Lanterns over a gap come back after a fall.
 const s=street();const e=add(s,'lantern',400,{fly:20,p:{y:0,l:0,r:0}});drop(s,320,-160,200);go(s,.35);assert(e.dead&&s.vy<0);restoreGap(s);assert(!e.dead);
}
// Every stage is four different places, and no two neighbours play alike.
const everything=new Set();
for(let i=0;i<5;i++){
 const s=level(i),list=districts[i];
 assert.equal(s.acts.length,4);assert.equal(list.length,4);assert.equal(new Set(s.roofs.map(p=>p.act)).size,4);
 const signature=k=>{const a=s.acts[k],inside=x=>x>=a.l&&x<a.r;
   return new Set([...s.chefs.filter(e=>inside(e.x)&&!e.gold).map(e=>e.type+(e.fly&&e.type==='wok'?'^':'')),...s.jumps.filter(j=>inside(j.edge+61)&&j.via).map(j=>'gap:'+j.via),
     ...(s.zaps.some(z=>inside(z.l))?['zap']:[]),...(s.gusts.some(z=>z.p&&inside(z.l))?['spray']:[]),...(s.belts.some(z=>inside(z.l))?['dash']:[]),...(s.vents.some(z=>inside(z.x))?['vent']:[])])};
 const sets=[0,1,2,3].map(signature);
 for(let k=1;k<4;k++){const fresh=[...sets[k]].filter(v=>!sets[k-1].has(v));assert(fresh.length>=2,'stage '+(i+1)+' act '+(k+1)+' adds only '+fresh)}
 for(const q of sets)for(const v of q)everything.add(v);
 for(const a of list)for(const n of a.verse)assert(patterns[n],'missing pattern '+n);
}
assert(everything.size>=22,'only '+everything.size+' ingredients');
console.log('Districts OK ·',everything.size,'different ingredients');
