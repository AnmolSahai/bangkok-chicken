const assert=require('assert/strict');
const none=()=>{};
let tested=0;
function tick(s,t,record=none){
 for(let i=0;i<t/STEP;i++)advance(s,STEP,record);
}
function click(s){press(s,none);release(s)}
// Every shaft can be climbed from any entry and at any tempo, with nothing
// but taps while the bird is on a wall.
for(let i=0;i<5;i++){
 for(const m0 of level(i).walls)for(const entry of ['ground','high','early'])for(const delay of [0,.075,.245,.5]){
   const s=level(i),m=s.walls.find(z=>z.i===m0.i);
   s.x=m.left-90;s.y=m.y;s.lastFloor=s.roofs[m.i];s.state='run';s.chefs=[];s.shots=[];
   let up=-1;
   if(entry==='high'){tick(s,.35);press(s,none);up=s.age+.3}
   while(s.x<m.lip&&s.age<20&&s.hearts===3){
     if(s.held&&s.age>=up)release(s);
     if(entry==='early'&&!s.held&&!s.ground&&!s.wall&&s.kick?.age>.3&&s.kick.age<.31){press(s,none);up=s.age+.2}
     if(s.wall&&s.wall.wait>=delay&&!s.held){press(s,none);up=s.age+.28}
     advance(s,STEP,none);
   }
   assert(s.x>=m.lip,`stage ${i+1} tower ${m.i} ${entry} ${delay} stopped at ${Math.round(s.x-m.right)},${Math.round(m.y-s.y)}`);
   assert.equal(s.hearts,3);
   while(s.x<m.bottom+90)advance(s,STEP,none);
   assert(s.ground&&!s.exitRamp&&s.hearts===3);tested++;
 }
}
for(const kind of ['roll','fall','wok','lid','hot','high'])for(const shield of [true,false]){
 const s=level(0,undefined,{egg:shield?1:0});
 s.state='run';s.x=500;s.lastFloor=s.roofs[1];
 if(kind==='fall')s.x=s.lastFloor.r+82;
 let events=[];
 function log(t){events.push(t)}
 hurt(s,kind,log);assert.equal(s.hearts,shield?3:2);if(kind==='fall')assert(s.inv>=1.19);else assert.equal(s.inv,1.25);
 assert.equal(events[0],shield?'block':'hurt');assert.equal(s.hurtAge,0);
 tick(s,.35);
 assert(s.hurtAge>0&&s.hurtAge<.3);
 hurt(s,'wok',log);assert.equal(s.hearts,shield?3:2);
 tick(s,kind==='fall'?.37:.14);if(kind==='fall'){assert(s.ground);assert(s.x<s.lastFloor.r-120)}
}
console.log('Damage and recovery OK');
// A loft has two ways up: a tap on the gold hat, or a plain bounce and the walls.
for(let i=0;i<5;i++){
 const mandatory=level(i).chefs.filter(q=>q.required);
 assert.equal(mandatory.length,2);assert.equal(level(i).rooms.length,2);
 for(const p of mandatory)for(const way of ['hat','walls','ground']){
   const b=level(i),chef=b.chefs[p.n];
   b.x=chef.mark;b.y=chef.y;b.lastFloor=chef.p;b.state='run';
   let up=.1,done=false;
   if(way!=='ground')press(b,none);
   while(b.age<14&&!done){
     if(b.held&&b.age>=up)release(b);
     if(!b.held){
       if(way==='hat'&&bounceTarget(b)&&chef.y-b.y<160&&b.vy>0)click(b);
       if(way==='ground'&&b.vault?.e===chef&&b.vault.u>.3)click(b);
       if(b.wall&&b.wall.wait>.12){press(b,none);up=b.age+.3}
     }
     advance(b,STEP,none);
     done=b.lastFloor.loft&&b.ground;
   }
   assert(done,`stage ${i+1} loft by ${way}`);assert.equal(b.hearts,3);
   if(way!=='walls')assert(b.launches>=1);else assert.equal(b.launches,0);
 }
 console.log('Both ways up both lofts in',i+1);
}
