// The flat run: the ideal line works, there is room for error, and nobody gets stuck.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const src=['sim','stage'].map(n=>fs.readFileSync(path.join(__dirname,'../run/'+n+'.js'),'utf8')).join('\n');
const A=Function(src+'\nreturn {begin,press,release,swipe,step,ghost,trail,hats,mods,STEP,SPEED,TILE}')();
const none=()=>{};
const finish=s=>{for(const _ of A.ghost(s))assert(s.age<90,'ran out of time');return s};
{ // One arc: holding only ever adds height, and the way down is quicker than the way up.
 let last=0;
 for(const hold of [.03,.08,.15,.25,.5]){
   const s=A.begin(A.hats);Object.assign(s,{solids:[{l:-1e4,r:1e6,y:0,b:1e5,kind:'shop'}],chefs:[],eggs:[],state:'run',y:0});
   A.press(s,none);let top=0,up=0,air=0;
   do{if(s.age>=hold)A.release(s);A.step(s,A.STEP,none);air=s.age;if(-s.y>top){top=-s.y;up=s.age}}while(!s.ground);
   assert(top>last+8);last=top;if(hold===.5)assert(air-up<up*.85);
 }
 // Holding past the top does nothing.
 assert(last>195&&last<206,'full jump '+last);
}
{ // Beaten cleanly, with a coin at every step of the way.
 const s=finish(A.begin(A.trail(A.hats)));
 assert.equal(s.state,'clear');assert.equal(s.hearts,3);assert.equal(s.found,31);
 assert(s.coinsList.filter(c=>c.taken).length>s.coinsList.length*.97);
 assert(s.age>50&&s.age<65,'stage lasts '+s.age);
 const acts=s.acts.length;assert.equal(acts,4);
 console.log('Flat run OK ·',s.age.toFixed(0)+'s,',s.go.length,'presses,',s.coinsList.length,'coins, best chain',s.best);
}
{ // Every press can come a little early or late.
 const plan=A.begin(A.hats).go;
 plan.forEach((g,k)=>{if(typeof g[0]!=='number')return;for(const d of [-.04,.05]){
   const s=A.begin(A.hats);s.go=plan.map((q,i)=>i===k?[q[0]+d*A.SPEED,q[1]]:q);
   for(const _ of A.ghost(s)){assert(s.hearts===3,`press ${k+1} at tile ${Math.round(g[0]/A.TILE)} has no room ${d<0?'before':'after'}`);if(s.x>g[0]+A.TILE*12)break}
 }});
}
// Mashing at random, with the old moves off and on, always goes somewhere.
for(let seed=1;seed<=30;seed++){
 for(const k in A.mods)A.mods[k]=seed%3===0;
 let r=seed*7919;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;
 const s=A.begin(A.hats);s.state='run';s.hearts=99;const abs=Math.abs;let next=.3,mark=0,when=0,left=99;
 while(s.state==='run'&&s.age<150){
   if(s.age>next){if(s.held)A.release(s);else A.press(s,none);if(rnd()<.06)A.swipe(s,none);next=s.age+(s.held?rnd()*.5:.05+rnd()*.45)}
   A.step(s,A.STEP,none);assert(Number.isFinite(s.x+s.y+s.vy));
   // Wall kicks in a pit count as moving. Hanging about in one spot does not.
   if(abs(s.x-mark)>A.TILE*1.4||s.hearts!==left){mark=s.x;left=s.hearts;when=s.age}
   assert(s.age-when<6,`seed ${seed} stuck near tile ${Math.round(s.x/A.TILE)}`);
 }
}
for(const k in A.mods)A.mods[k]=false;
console.log('Room for error and no dead ends OK');
