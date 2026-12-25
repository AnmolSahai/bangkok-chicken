const assert=require('assert/strict');
const none=()=>{};
let tested=0;
function tick(s,t,record=none){
 for(let i=0;i<t/STEP;i++)advance(s,STEP,record);
}
function click(s){press(s,none);release(s)}
for(let i=0;i<5;i++){
 for(const m0 of level(i).walls){
  for(const entry of ['ground','high','early','hold'])for(const delay of [0,.075,.245,.74,1.4,3.1,7]){
   const s=level(i),m=s.walls.find(z=>z.i===m0.i);
   s.x=m.right-176;s.y=m.y;s.lastFloor=s.roofs[m.i];s.state='run';
   if(entry==='high'||entry==='hold')press(s,none);
   if(entry==='early'){s.x=m.right-91;click(s)}
   while(!s.wall&&s.age<.8)advance(s,STEP,none);
   assert(s.wall);
   if(entry==='hold'){tick(s,1);assert.equal(s.pushes,0);release(s)}
   for(let j=0;j<m.count;j++){
    assert(s.wall);assert.equal(s.wall.index,j);
    if(!s.wall.buffer){tick(s,delay);release(s);click(s)}
    let deadline=s.age+1;
    while(!s.exitRamp&&s.pushes<=j+1&&s.age<deadline){
     advance(s,STEP,none);
     if(s.wallLeap?.age>=.27&&entry==='early'&&s.early===0)click(s);
     if(s.wall&&s.wall.index===j+1)break;
    }
    assert.equal(s.pushes,j+1);
   }
   assert.equal(s.exitRamp,m);
   assert(s.x>m.right);assert(s.y<=m.y-m.high);
   while(s.x<m.bottom+120)advance(s,STEP,none);
   assert(s.ground&&!s.exitRamp&&s.hearts===3);tested++;
  }
 }
}
console.log('Wall tests',tested);
for(const kind of ['roll','fall','wok','lid','hot','high'])for(const shield of [true,false]){
 const s=level(0,undefined,{egg:shield?1:0});
 s.state='run';s.x=500;s.lastFloor=s.roofs[1];
 if(kind==='fall')s.x=s.lastFloor.r+82;
 let events=[];
 function log(t){events.push(t)}
 hurt(s,kind,log);assert.equal(s.hearts,shield?3:2);assert.equal(s.inv,kind==='fall'?1.19:1.25);
 assert.equal(events[0],shield?'block':'hurt');assert.equal(s.hurtAge,0);
 tick(s,.35);
 assert(s.hurtAge>0&&s.hurtAge<.3);
 hurt(s,'wok',log);assert.equal(s.hearts,shield?3:2);
 tick(s,.14);if(kind==='fall'){assert(s.ground);assert(s.x<s.lastFloor.r-120)}
}
console.log('Damage and recovery OK');
for(let i=0;i<5;i++){
 let s=level(i);
 const mandatory=s.chefs.filter(q=>q.required);
 assert.equal(mandatory.length,2);
 assert.equal(s.rooms.length,2);
 for(let p of mandatory){
  const attempt=(dt,holdOnly=false,off=0)=>{
   const b=level(i),chef=b.chefs[p.n];
   b.x=chef.mark+off;b.y=chef.y;b.lastFloor=chef.p;b.state='run';
   let seen=-1;
   for(let n=0;n<550;n++){
    if(n===0)press(b,none)
    if(!holdOnly&&n===12)release(b)
    if(!holdOnly){
     if(seen<0&&bounceTarget(b))seen=n;
     if(seen>=0&&n===seen+Math.round(dt/STEP))click(b)
    }
    advance(b,STEP,none)
    if(b.hearts<3||b.x>chef.x+478)break;
   }
   return b;
  }
  for(const t of [.13,.20,.26,.32,.39,.44,.48]){
   const b=attempt(t);
   assert.equal(b.hearts,3);
   assert(b.found&&b.launches===1&&b.lastFloor.loft)
  }
  const missed=attempt(0,true);
  assert(!missed.found&&missed.hearts===2&&!missed.launches&&missed.rewind);
  tick(missed,.54)
  assert(missed.ground&&missed.x<p.mark-160&&!missed.chefs[p.n].dead)
  for(const off of [-220,140]){
    let b=attempt(.2,false,off);assert(!b.found&&!b.launches&&b.hearts===2)
  }
 }
 console.log('Passed both counters in',i+1)
}
