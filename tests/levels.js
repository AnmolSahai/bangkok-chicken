// Where the street splits: do nothing, tap or hold leads to a different floor,
// every one of them is survivable, and every one leads on to the next roof.
const assert=require('node:assert/strict');
const quiet=()=>{};
const ways={wait:null,tap:[-14,.115],early:[-60,.115],hold:[-70,.75],long:[-20,.9]};
let total=0,cellars=0;
for(let i=0;i<5;i++){
 const all=level(i).splits,kinds=new Set(all.map(q=>q.kind));total+=all.length;cellars+=all.filter(q=>q.kind==='cellar').length;
 assert(all.length>=6,`stage ${i+1} has only ${all.length} splits`);
 assert(kinds.has('up')&&kinds.has('down')&&kinds.has('cellar'),`stage ${i+1} is missing a kind of split`);
 all.forEach((q,k)=>{
   for(const [name,input] of Object.entries(ways)){
     const s=level(i);Object.assign(s,{state:'run',chefs:[],vents:[],zaps:[],pots:[],x:q.l-160,y:q.y,lastFloor:s.roofs[q.i],ground:true});
     // Only the split is on trial here, so nothing else stands in the way.
     s.blocks=s.blocks.filter(b=>b.stair);solids(s);
     let down=-1,first=null,low=-1e9,end=s.age+14;
     const want=name==='wait'?(q.low===null?'street':'low'):name==='hold'||name==='long'?'high':'street';
     const on=()=>s.floors.find(f=>f.i===q.i&&s.x>f.l-20&&s.x<f.r+20&&abs(s.y-f.y)<2)?.role;
     while(s.x<q.r+100&&s.age<end){
       if(input&&down<0&&s.x>=q.l+input[0]){press(s,quiet);down=s.age}
       if(s.held&&s.age-down>=input?.[1])release(s);
       advance(s,STEP,quiet);
       if(s.ground&&s.x>q.l&&!first)first=on();
     }
     const tag=`stage ${i+1} split ${k+1} (${q.kind}) ${name}`;
     assert.equal(first||'street',want,tag+' landed on '+first);
     assert.equal(s.hearts,3,tag+' hurt');assert(s.x>=q.r+100,tag+' got stuck at '+Math.round(s.x-q.l)+' of '+Math.round(q.r-q.l));
   }
 });
}
console.log('Levels OK ·',total,'splits,',cellars,'basements');
