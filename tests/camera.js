// The bird stays in view whichever way it is going.
const assert=require('node:assert/strict');
const quiet=()=>{};
for(const [w,h] of [[1433,662],[637,1380],[1000,620]]){
 W=w;H=h;Y=h*.68;anchor=clamp(W*.238,120,390);
 // Falling back to the last roof, kicking off the next one, and being hit.
 for(const kind of ['fall','kick'])for(let i=0;i<5;i++)for(const n of [1,4,7]){
   s=level(i);s.state='run';for(const e of s.chefs)e.dead=true;
   const a=s.roofs[n],b=s.roofs[n+1];if(!b)continue;
   s.lastFloor=a;s.ground=false;s.y=a.y+(kind==='fall'?120:30);s.x=kind==='fall'?a.r+40:b.l-50;s.vy=250;centerCam();
   let left=1e9,right=0;
   for(let k=0;k<150&&s.state==='run';k++){
     if(s.held)release(s);
     if(kind==='kick'&&s.wall&&s.wall.wait>.08&&k<60)press(s,quiet);
     for(let q=0;q<2.5;q++)advance(s,STEP,quiet);chase(1/60);
     left=Math.min(left,s.x-viewX);right=Math.max(right,s.x-viewX);
   }
   assert(left>100&&right<W*.72,`${w}x${h} stage ${i+1} roof ${n} ${kind}: bird between ${Math.round(left)} and ${Math.round(right)}`);
 }
}
console.log('Camera OK');
