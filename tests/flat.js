// The flat run: the ideal line works, there is room for error, and nobody gets stuck.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const src=['sim','stage'].map(n=>fs.readFileSync(path.join(__dirname,'../run/'+n+'.js'),'utf8')).join('\n');
const A=Function(src+'\nreturn {begin,press,release,step,ghost,trail,hats,STEP,SPEED,TILE}')();
const none=()=>{};
const finish=s=>{for(const _ of A.ghost(s))assert(s.age<90,'ran out of time');return s};
{ // One arc: holding only ever adds height, and the way down is quicker than the way up.
 let last=0;
 for(const hold of [.03,.08,.15,.25,.5]){
   const s=A.begin(A.hats);Object.assign(s,{solids:[{l:-1e4,r:1e6,y:0,b:1e5,kind:'shop'}],chefs:[],eggs:[],state:'run',y:0});
   A.press(s,none);let top=0,up=0,air=0;
   do{if(s.age>=hold)A.release(s);A.step(s,A.STEP,none);air=s.age;if(-s.y>top){top=-s.y;up=s.age}}while(!s.ground);
   assert(top>last+8);last=top;
   // Let go and it drops fast. Keep holding and the wings open.
   if(hold===.25)assert(air-up<.32);if(hold===.5)assert(air>.75);
 }
 // Holding past the top does nothing.
 assert(last>195&&last<206,'full jump '+last);
}
{ // Beaten cleanly, with a coin at every step of the way.
 const s=finish(A.begin(A.trail(A.hats)));
 assert.equal(s.state,'clear');assert.equal(s.hearts,3);assert.equal(s.found,31);
 assert(s.coinsList.filter(c=>c.taken).length>s.coinsList.length*.8);
 assert(s.age>55&&s.age<75,'stage lasts '+s.age);
 const acts=s.acts.length;assert.equal(acts,4);
 console.log('Flat run OK ·',s.age.toFixed(0)+'s,',s.go.length,'presses,',s.coinsList.length,'coins, best chain',s.best);
}
{ // Every press can come a little early or late.
 const plan=A.begin(A.hats).go;
 plan.forEach((g,k)=>{if(typeof g[0]!=='number'||g[2])return;for(const d of [-.04,.05]){
   const s=A.begin(A.hats);s.go=plan.map((q,i)=>i===k?[q[0]+d*A.SPEED,q[1]]:q);
   for(const _ of A.ghost(s)){assert(s.hearts===3&&s.age<130,`press ${k+1} at tile ${Math.round(g[0]/A.TILE)} has no room ${d<0?'before':'after'}`);if(s.x>g[0]+A.TILE*12)break}
 }});
}
{ // Hands off, the bird gets over crates and chefs unhurt, without a coin for it.
 const s=A.begin(A.hats);s.state='run';let hops=0;
 while(s.x<A.TILE*19){A.step(s,A.STEP,e=>{if(e==='hop')hops++;assert(e!=='grab')});assert(s.age<10)}
 assert.equal(hops,2);assert.equal(s.hearts,3);assert.equal(s.combo,0);assert(s.ground);
}
{ // A player who only jumps gaps and walls, badly, still gets through every district.
 const s=A.begin(A.hats);s.state='run';s.hearts=60;let let_go=0,r=4242;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;const reached=new Set();
 while(s.state==='run'&&s.age<200){
   const edge=s.ground&&!s.solids.some(q=>q.l<=s.x+30&&q.r>=s.x+30&&Math.abs(q.y-s.y)<60);
   const spike=s.ground&&s.chefs.some(e=>e.type==='spike'&&e.x-s.x>0&&e.x-s.x<110);
   const step=s.wall&&s.wall.wait>.06;
   if(s.held&&s.age>let_go)A.release(s);
   if(!s.held&&(edge||spike||step)){A.press(s,none);let_go=s.age+(step&&!s.ground?.08:.15+.9*rnd())}
   A.step(s,A.STEP,none);reached.add(s.acts.findIndex((q,i)=>s.x<(s.acts[i+1]?.l??1e9)));
 }
 assert.equal(reached.size,4,'only saw '+[...reached]);
 console.log('Clumsy player: district',Math.max(...reached)+1,'of 4, tile',Math.round(s.x/A.TILE),'after',s.age.toFixed(0)+'s and',40-s.hearts,'hearts lost');
}
// Mashing at random always goes somewhere.
for(let seed=1;seed<=30;seed++){
 let r=seed*7919;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;
 const s=A.begin(A.hats);s.state='run';s.hearts=99;const abs=Math.abs;let next=.3,mark=0,when=0,left=99;
 while(s.state==='run'&&s.age<150){
   if(s.age>next){if(s.held)A.release(s);else A.press(s,none);next=s.age+(s.held?rnd()*.5:.05+rnd()*.45)}
   A.step(s,A.STEP,none);assert(Number.isFinite(s.x+s.y+s.vy));
   // Wall kicks in a pit count as moving. Hanging about in one spot does not.
   if(abs(s.x-mark)>A.TILE*1.4||s.hearts!==left){mark=s.x;left=s.hearts;when=s.age}
   assert(s.age-when<6,`seed ${seed} stuck near tile ${Math.round(s.x/A.TILE)}`);
 }
}
console.log('Room for error and no dead ends OK');
