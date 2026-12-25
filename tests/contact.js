// Vaults, ledges, slides, walls and timed hazards.
const assert=require('assert/strict');
const quiet=()=>{};
const wait=(s,t)=>{for(let i=0;i<t/STEP;i++)advance(s,STEP,quiet)};
function flat(stage=0,x=0){
 const s=level(stage),p={l:-500,r:1e5,y:0,home:0,style:'market',kind:0,i:0};
 Object.assign(s,{state:'run',x,y:0,roofs:[p],lastFloor:p,chefs:[],blocks:[],ceilings:[],vents:[],walls:[],drums:[],pots:[],decks:[],eggs:[],peppers:[],coinsList:[],jumps:[],rooms:[],flag:null,finish:9e4});
 solids(s);return s;
}
const chef=(s,x,more={})=>{const e={x,y:0,n:s.chefs.length,type:'wok',p:s.roofs[0],dead:false,...more};s.chefs.push(e);return e};
const block=(s,x,w,h,kind='step')=>{const b={l:x,r:x+w,y:-h,b:0,p:s.roofs[0],kind,n:0};s.blocks.push(b);solids(s);return b};
function run(s,done,limit=4,emit=quiet){const end=s.age+limit;while(!done()&&s.age<end&&s.state==='run')advance(s,STEP,emit);assert(done(),'timed out at '+Math.round(s.x)+','+Math.round(s.y))}
{ // Doing nothing is safe: cooks, lids and crates are vaulted, one after another.
 const s=flat();for(const [i,type] of ['wok','lid','roll'].entries())chef(s,300+i*150,{type,thrown:true});block(s,900,52,46,'crate');
 const seen=[];run(s,()=>s.x>1200,6,t=>seen.push(t));
 assert.equal(seen.filter(t=>t==='vault').length,4);assert.equal(s.hearts,3);assert(s.chefs.every(e=>!e.dead));
}
{ // A tap during the vault knocks the cook out and springs higher than a jump.
 const s=flat(),e=chef(s,300);run(s,()=>s.vault?.u>.4);press(s,quiet);
 assert(e.dead);assert(s.vy<-610);assert.equal(s.combo,1);assert(s.kick.fast);
}
{ // No tap on the way up to a cook costs a heart, and none makes the bird snap.
 for(const more of [{},{type:'lid'},{gold:true},{walk:45,lo:-1e9}])for(const hold of [.06,.3])for(let d=16;d<=200;d+=4){
   const s=flat(),e=chef(s,400,more);while(e.x-s.x>d)advance(s,STEP,quiet);
   let y=s.y;press(s,quiet);assert(Math.abs(s.y-y)<14);
   const up=s.age+hold,end=s.x+420;
   while(s.x<end){if(s.held&&s.age>up)release(s);y=s.y;advance(s,STEP,quiet);assert(Math.abs(s.y-y)<14,'snap at '+d)}
   assert.equal(s.hearts,3,`tap at ${d} hurt`);
 }
}
{ // On a gold hat the same tap is the full launch.
 const s=flat(),e=chef(s,300,{gold:true});run(s,()=>s.vault?.u>.4);press(s,quiet);
 assert(e.dead);assert(s.vy<-800);assert.equal(s.launches,1);
}
{ // A shelf above a cook or a low sign is its own floor.
 const s=flat();chef(s,300);s.decks=[{l:-100,r:900,y:-240,deck:true}];s.ceilings=[{l:500,r:700,y:-94,b:-50,low:true,grab:20,p:s.roofs[0]}];solids(s);
 s.y=-240;run(s,()=>s.x>800);assert.equal(s.y,-240);assert.equal(s.duck,0);
}
{ // Coming down short of a cook turns into a late vault. Rising into one hurts.
 for(const [vy,hearts] of [[200,3],[-300,2]]){
   const s=flat();chef(s,60);s.ground=false;s.y=-34;s.vy=vy;wait(s,.4);assert.equal(s.hearts,hearts);
 }
}
{ // Low steps are walked up. A near miss on a taller one catches the ledge.
 const s=flat();block(s,300,200,46);run(s,()=>s.y===-46&&s.ground);
 const b=flat();block(b,300,200,130);run(b,()=>b.x>190);press(b,quiet);wait(b,.115);release(b);
 const seen=[];run(b,()=>b.ground&&b.y===-130,3,t=>seen.push(t));assert(seen.includes('ledge'));
}
{ // Standing at a wall, a tap runs up it. On the wall, a tap kicks away.
 const s=flat();block(s,300,200,400);run(s,()=>s.wall?.low&&s.wall.wait>.1);
 press(s,quiet);release(s);assert(s.wall&&!s.wall.low&&s.vy<-600&&s.dir===1);
 run(s,()=>s.vy>=0);press(s,quiet);
 assert(!s.wall&&s.dir===-1&&s.vy<-500);release(s);
 run(s,()=>s.ground);assert.equal(s.dir,1);
}
{ // Falling into a pit is recoverable: the side of the next roof is a wall.
 const s=level(0);s.state='run';s.chefs=[];s.shots=[];
 const a=s.roofs[2],b=s.roofs[3];s.lastFloor=a;s.x=b.l-60;s.y=a.y+40;s.vy=200;s.ground=false;
 let up=0;
 while(!s.ground&&s.age<8){
   if(s.held&&s.age>up)release(s);
   if(s.wall&&s.wall.wait>.08&&!s.held){press(s,quiet);up=s.age+.3}
   advance(s,STEP,quiet);
 }
 assert(s.ground&&s.x<a.r+30&&s.dir===1);assert(s.pushes>0);assert.equal(s.hearts,3);
}
{ // Low sign: the bird slides under by itself and a tap is kept for the exit.
 const s=flat();s.ceilings=[{l:300,r:500,y:-94,b:-50,low:true,grab:20,p:s.roofs[0]}];solids(s);
 run(s,()=>s.x>400);assert(s.duck>0&&s.ground);press(s,quiet);assert(s.ground);
 const seen=[];run(s,()=>!s.ground,2,t=>seen.push(t));assert(s.x>500&&s.x<530);assert(seen.includes('slidejump'));
}
{ // The down gesture on the ground tackles a cook and breaks a crate.
 const s=flat(),e=chef(s,120);dive(s,quiet);run(s,()=>e.dead);assert.equal(e.finisher,'tackle');
 const c=flat(),b=block(c,120,52,46,'crate');dive(c,quiet);run(c,()=>b.broken);assert.equal(c.hearts,3);
}
{ // Steam only hurts while it burns, and a hop always clears it.
 for(const [phase,jump,hearts] of [[0,false,3],[1,false,2],[1,true,3]]){
   const s=flat();s.vents=[{x:140,p:s.roofs[0],phase}];if(jump)press(s,quiet);run(s,()=>s.x>240);assert.equal(s.hearts,hearts);
 }
}
{ // Riders are safe to run under and a bounce from above.
 const s=flat();chef(s,200,{fly:150});run(s,()=>s.x>300);assert.equal(s.hearts,3);
 const b=flat(),e=chef(b,120,{fly:150});b.ground=false;b.y=-330;b.x=20;b.vy=150;run(b,()=>e.dead);assert.equal(b.hearts,3);
}
{ // A bump on the head never costs a heart.
 const s=flat();s.ceilings=[{l:-50,r:400,y:-220,b:-170,p:s.roofs[0]}];solids(s);press(s,quiet);
 const seen=[];run(s,()=>s.ground&&s.age>.3,2,t=>seen.push(t));assert(seen.includes('bump'));assert.equal(s.hearts,3);
}
console.log('Contact moves OK');
