// The course fits the bird: parts are one bounce apart, and stages vary.
const assert=require('assert/strict');
const quiet=()=>{};
function flat(stage){
 const s=level(stage),p={l:-500,r:1e5,y:0,home:0,style:'market',kind:0,i:0,act:0,fixed:true};
 Object.assign(s,{state:'run',x:0,y:0,roofs:[p],lastFloor:p,chefs:[],blocks:[],ceilings:[],vents:[],walls:[],drums:[],pots:[],decks:[],eggs:[],peppers:[],coinsList:[],jumps:[],rooms:[],flag:null,finish:9e4,
  ribbons:[],zips:[],gusts:[],zaps:[],belts:[]});
 solids(s);return s;
}
const near=(a,b,by,what)=>assert(abs(a-b)<=by,`${what}: planned ${b.toFixed(2)}s, really ${a.toFixed(2)}s`);
{ // The planned times are what the physics does.
 const s=flat(0);press(s,quiet);for(let q=0;q<.115;q+=STEP)advance(s,STEP,quiet);release(s);while(!(s.vy>0&&s.y>=-72))advance(s,STEP,quiet);
 near(s.age,tapTo(72),.04,'tap to a hat');
 const b=flat(0);b.chefs=[{x:60,y:0,n:0,type:'wok',p:b.roofs[0],dead:false}];Object.assign(b,{ground:false,x:22,y:-120,vy:150});
 while(!b.chefs[0].dead)advance(b,STEP,quiet);const t=b.age;while(!(b.vy>0&&b.y>=-72))advance(b,STEP,quiet);
 near(b.age-t,BEAT,.06,'hat to hat');
}
// One landing on the first hat carries down the whole row with no more input.
for(let stage=0;stage<5;stage++)for(const row of [['wok','wok'],['wok','wok','lid'],['lid','wok'],['wok','dog'],['dog','dog','dog'],['dog','wok'],['lantern','lantern'],['lion','wok']]){
 const s=flat(stage),v=s.speed;kit(s,s.roofs[0]).row(500,row);s.coinsList=[];
 // Dogs start running once the bird is close, so arrive as a real jump would.
 s.x=500-tapTo(hatTop(row[0]))*v;press(s,quiet);for(let q=0;q<.115;q+=STEP)advance(s,STEP,quiet);release(s);
 // A blue lid shrugs off a plain landing but still sends the bird on.
 let down=0;while(!s.ground||s.age<.3)advance(s,STEP,k=>{if(k==='hit'||k==='guard')down++});
 assert.equal(down,row.length,`stage ${stage+1} ${row}: bounced on ${down}`);
 assert.equal(s.hearts,3);
}
for(let i=0;i<5;i++){
 const s=level(i),plan=s.plan,names=new Set(plan.map(q=>q.name));
 // Easy, tricky and hard ideas all turn up, and a hard one is never followed by another.
 for(const h of [1,2,3])assert(plan.some(q=>q.hard===h),`stage ${i+1} has nothing of difficulty ${h}`);
 for(let k=1;k<plan.length;k++){
   const a=plan[k-1],b=plan[k];if(a.act!==b.act)continue;
   assert(!(a.hard===3&&b.hard===3),`stage ${i+1}: ${a.name} straight into ${b.name}`);
   assert(FILLER.includes(a.name)||a.name!==b.name,`stage ${i+1}: ${a.name} twice running`);
 }
 assert(names.size>=11,`stage ${i+1} has only ${names.size} ideas`);
 assert(plan.filter(q=>FILLER.includes(q.name)).length<=plan.length*.45,`stage ${i+1} is mostly filler`);
 // Each district opens gently.
 for(let a=0;a<4;a++)assert(plan.find(q=>q.act===a).hard<3||i>1,`stage ${i+1} act ${a+1} opens hard`);
 console.log('Stage',i+1,plan.length,'encounters,',names.size,'kinds, difficulty',plan.map(q=>q.hard).join(''));
}
