// Style moves, input buffering and forgiveness.
const assert=require('assert/strict');
function runner(stage=0,x,p,gear){
 const s=level(stage,undefined,gear);
 s.state='run';s.lastFloor=p||s.roofs[1];s.x=x??s.lastFloor.l+400;s.y=s.lastFloor.y;
 return s;
}
function only(s,...chefs){s.chefs=chefs;s.pots=[];s.shots=[];s.vents=[];s.blocks=[];s.ceilings=[];s.walls=[];solids(s);return s}
function cook(s,x,type='wok'){return {x,y:s.lastFloor.y,n:0,type,p:s.lastFloor,dead:false}}
function log(){const seen=[];const emit=(t,b)=>seen.push(t);emit.seen=seen;return emit}
function until(s,emit,done,limit=3){
 const end=s.age+limit;
 while(!done()&&s.age<end&&s.state==='run')advance(s,STEP,emit);
 assert(done(),'Timed out');
}
// How high can each jump reach, with the wingbeat spent at the best moment?
function apex(slam){
 let best=0;
 for(let wait=0;wait<=.6;wait+=.04){
   const s=only(runner()),emit=log(),y=s.y;s.decks=[];s.ceilings=[];s.coinsList=[];
   if(slam)s.slam=.18;
   press(s,emit);const at=s.age+.36+wait;let beat=false,top=0;
   while(s.age<1.6){
     if(!beat&&s.age>=at){release(s);press(s,emit);beat=true}
     advance(s,STEP,emit);top=Math.max(top,y-s.y);
     if(s.ground&&s.age>.3)break;
   }
   best=Math.max(best,top);
 }
 return best;
}
const plain=apex(false),slammed=apex(true);
assert(slammed>plain+25,'Slam jump should be worth using');
// The lip scramble adds up to 17. Neither lofts nor gold shelves can be skipped.
let lowest=1e9;
for(let i=0;i<5;i++){
 const s=level(i);
 for(const p of s.roofs)if(p.loft)lowest=Math.min(lowest,s.roofs[p.i-1].y-p.y);
 for(const d of s.decks)if(d.nest){
   const under=s.roofs.find(p=>p.l<=d.l&&p.r>=d.l);
   if(under&&!s.decks.some(q=>q!==d&&q.r<=d.l&&q.r>d.l-260))lowest=Math.min(lowest,under.y-d.y);
 }
}
assert(slammed+17<lowest,`Slam jump reaches ${slammed}, lowest shelf ${lowest}`);
console.log('Jump heights',Math.round(plain),Math.round(slammed),'below shelves at',lowest);
{ // Diving into the floor knocks out a cook just ahead, and a tap on the way down rebounds.
 const s=runner(),emit=log();only(s,cook(s,s.x+330));s.decks=[];s.ceilings=[];
 press(s,emit);until(s,emit,()=>s.age>.115);release(s);until(s,emit,()=>s.age>.36);
 while(s.chefs[0].x-s.x>170)advance(s,STEP,emit);
 dive(s,emit);press(s,emit);release(s);
 until(s,emit,()=>emit.seen.includes('slam'));
 assert(s.chefs[0].dead);assert.equal(s.chefs[0].finisher,'slam');assert.equal(s.hearts,3);
}
{ // Gold hats stand firm, so the only way to a loft stays open.
 const s=runner(),emit=log(),gold=cook(s,s.x+60);gold.gold=true;only(s,gold);
 shockwave(s,emit);assert(!gold.dead);
}
{ // A tap in the impact frames of a stomp counts as holding through it.
 const s=runner(),emit=log(),e=cook(s,s.x+20);only(s,e);s.decks=[];
 s.ground=false;s.y=e.y-90;s.vy=300;
 until(s,emit,()=>e.dead);assert(s.freeze>0);
 press(s,emit);assert.equal(s.vy,-671);assert(!s.spent);
}
{ // Rush smashes through a cook and burns up shots. Without it he is vaulted and they hurt.
 for(const hot of [true,false]){
   const s=runner(),emit=log();only(s,cook(s,s.x+90));s.rush=hot?2:0;
   until(s,emit,()=>emit.seen.includes('hit')||emit.seen.includes('vault'));
   assert.equal(emit.seen.includes('hit'),hot);assert.equal(s.hearts,3);
   const b=runner(),e=log();only(b);b.rush=hot?2:0;
   b.shots=[{type:'roll',owner:cook(b,b.x+500),x:b.x+100,y:b.y-24,loft:0,vx:-162}];
   until(b,e,()=>e.seen.includes('burn')||b.hearts<3);
   assert.equal(b.hearts,hot?3:2);
 }
}
{ // Chains link, survive a wall, and lapse on the ground.
 const s=only(runner()),emit=log();s.coinsList=[];
 for(let i=0;i<5;i++)link(s,emit);
 assert.equal(s.combo,5);assert.equal(s.coins,5);assert(emit.seen.includes('flow'));
 assert(playSpeed(s)>pulse(s)&&playSpeed(s)<pulse(s)*1.1);
 s.rooms=[];s.ceilings=[];s.finish=1e6;s.roofs=[{...s.lastFloor,r:1e6,i:1}];s.lastFloor=s.roofs[0];s.walls=[];s.drums=[];s.decks=[];solids(s);
 until(s,emit,()=>s.combo===0,4);assert(emit.seen.includes('chainend'));
}
{ // The checkpoint returns one lost heart, never more than three.
 for(const hearts of [1,3]){
   const s=level(0),emit=log();s.state='run';s.hearts=hearts;
   s.x=s.flag.x-4;s.y=s.flag.p.y;s.lastFloor=s.flag.p;s.chefs=[];s.shots=[];
   until(s,emit,()=>s.checkpoint);
   assert.equal(s.hearts,hearts===1?2:3);assert.equal(emit.seen.includes('heal'),hearts===1);
 }
}
{ // Clipping the lip of the next roof scrambles up. A clear miss still falls.
 for(const [low,ok] of [[12,true],[60,false]]){
   const s=level(0),emit=log(),p=s.roofs[1];
   s.state='run';s.chefs=[];s.lastFloor=s.roofs[0];s.ground=false;s.x=p.l-15;s.y=p.y+low;s.vy=120;
   until(s,emit,()=>s.ground||s.hearts<3||s.rewind>0,1);
   assert.equal(s.hearts,ok?3:2);
 }
}
{ // Fruit knocked back at the head chef cuts his volley short, without costing him a hit.
 const s=level(4),emit=log();s.state='run';arena(s,emit);s.freeze=0;s.ground=false;s.y=-75;s.vy=200;
 cueMode(s.boss,'flight');s.boss.launched=1;
 s.shots=[{type:'roll',owner:s.boss,x:12,y:-24,loft:0,vx:-292}];
 until(s,emit,()=>emit.seen.includes('return'));
 until(s,emit,()=>emit.seen.includes('bonk'));
 assert.equal(s.boss.hp,3);assert.equal(s.boss.mode,'brace');assert.equal(s.hearts,3);
 until(s,emit,()=>s.boss.mode==='charge',2);
}
{ // Tap low, hold high, with every length in between worth something.
 const top=(hold,hat)=>{
   const s=runner(),emit=log();s.roofs=[{...s.lastFloor,r:1e6,i:1}];s.lastFloor=s.roofs[0];only(s,...(hat?[cook(s,s.x)]:[]));
   for(const k of ['walls','decks','ceilings','blocks','drums','gusts'])s[k]=[];solids(s);
   if(hat){s.ground=false;s.y-=150;s.vy=100;s.x-=110;s.held=true;until(s,emit,()=>emit.seen.includes('hit'));}
   else press(s,emit);
   const from=s.y,t0=s.airTime;let best=0;
   while(!s.ground&&s.vy<=0||s.freeze>0){if(s.held&&s.airTime-t0>=hold)release(s);advance(s,STEP,emit);best=Math.max(best,from-s.y)}
   return best;
 };
 for(const hat of [false,true]){
   const h=[.04,.08,.12,.2,.35].map(t=>top(t,hat));
   // A bounce already leaves fast, so it tops out sooner than a jump.
   for(let i=1;i<(hat?3:5);i++)assert(h[i]>h[i-1]+4,`${hat?'hat':'floor'} heights ${h.map(Math.round)}`);
   assert(h[4]>h[0]*(hat?1.45:2));console.log(hat?'Hat bounces':'Jumps',h.map(Math.round).join(' '));
 }
}
{ // A tap above a cook lands on the hat instead of sailing over it.
 for(const lead of [.06,.1,.17]){
   const s=runner(),emit=log(),e=cook(s,s.x+165);only(s,e);s.decks=[];s.ceilings=[];
   s.ground=false;s.y-=190;s.vy=-20;s.airTime=.5;s.canFloat=true;
   while(e.x-s.x>lead*s.speed+40)advance(s,STEP,emit);
   press(s,emit);release(s);until(s,emit,()=>emit.seen.includes('hit')||s.ground);
   assert(emit.seen.includes('strike')&&e.dead,`lead ${lead}: ${emit.seen}`);assert.equal(s.hearts,3);
 }
}
{ // Spiked helmets are never aimed at.
 const s=runner(),emit=log();only(s,cook(s,s.x+50,'spike'));s.ground=false;s.y-=150;s.vy=60;s.canFloat=true;
 press(s,emit);assert(emit.seen.includes('flutter')&&!s.strike);
}
{ // On glass the finger lands before it swipes. A swipe from the ground is still a slide.
 for(const lag of [.03,.08,.14]){
   const s=runner(),emit=log(),e=cook(s,s.x+130);only(s,e);s.decks=[];s.ceilings=[];
   press(s,emit);until(s,emit,()=>s.airTime>=lag);dive(s,emit);release(s);
   until(s,emit,()=>s.ground);assert(emit.seen.includes('tackle')&&!emit.seen.includes('slam'),`lag ${lag}: ${emit.seen}`);
   until(s,emit,()=>e.dead);assert.equal(s.hearts,3);
 }
}
{ // Extra taps in the air slow the fall but never gain height, and a hold always glides.
 const s=runner(),emit=log();s.roofs=[{...s.lastFloor,r:1e6,i:1}];s.lastFloor=s.roofs[0];only(s);for(const k of ['walls','decks','ceilings','blocks','drums'])s[k]=[];solids(s);
 s.ground=false;s.y-=600;s.vy=100;s.canFloat=true;press(s,emit);release(s);
 until(s,emit,()=>s.vy>200);let y=s.y;press(s,emit);assert(s.held);release(s);assert(emit.seen.includes('twirl'));
 // Close to the floor a tap is saved for the next jump instead.
 while(s.y<s.lastFloor.y-90){advance(s,STEP,emit);assert(s.y>=y);y=s.y;press(s,emit);release(s)}
}
console.log('Style moves OK');
