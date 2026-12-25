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
// On split levels every floor stays on screen, with the way ahead below it.
for(const [w,h] of [[1433,662],[637,1380],[844,390]]){
 W=w;H=h;Y=h*.68;anchor=clamp(W*.238,120,390);
 for(let i=0;i<5;i++)for(let k=0;k<level(i).splits.length;k++)for(const [name,at,hold] of [['drop',0,0],['tap',-14,.115],['hold',-70,.75]]){
   s=level(i);const q=s.splits[k];Object.assign(s,{state:'run',chefs:[],vents:[],zaps:[],pots:[],x:q.l-300,y:q.y,lastFloor:s.roofs[q.i],ground:true});
   s.blocks=s.blocks.filter(b=>b.stair);solids(s);centerCam();
   let down=0,owed=0;
   for(let f=0;f<900&&s.x<q.r+100;f++){
     for(owed+=1/60;owed>=STEP;owed-=STEP){
       if(hold&&!down&&s.x>=q.l+at){press(s,quiet);down=s.age}
       if(s.held&&s.age-down>=hold)release(s);
       advance(s,STEP,quiet);
     }
     chase(1/60);
     const at7=s.y-cameraY+Y;assert(at7>H*.08&&at7<H*.96,`${w}x${h} stage ${i+1} split ${k+1} ${name}: bird at ${Math.round(at7)} of ${H}, ${Math.round(s.x-q.l)} in`);
   }
 }
}
console.log('Camera OK');
