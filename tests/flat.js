// The flat run. The ideal line works in every level, there is room for error,
// clumsy players get through, nobody gets stuck, and the bird stays in view.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=n=>fs.readFileSync(path.join(__dirname,'../'+n+'.js'),'utf8');
const files=['run/sim','run/stage',...[1,2,3,4,5,6,7,8,9,10].map(n=>'run/levels/'+n)];
const A=Function(files.map(read).join('\n')+'\nconst time7=0,smooth7=x=>x;let reduced=false;\n'+read('src/motion')+'\n'+read('run/view')+
 '\nreturn {begin,press,release,step,ghost,trail,lay,levels,STEP,SPEED,TILE,wall:s=>s.wall,eye(q,w,h){s=q;W=w;H=h;Y=H<900?H*.72:H*.62;anchor=clamp(W*.27,170,390);centerCam()},look(dt){chase(dt);return [(s.x-viewX)/W,(Y+s.y-30-cameraY)/H]}}')();
const none=()=>{},abs=Math.abs,open=n=>A.begin(()=>A.lay(A.levels[n].build),n);
const only=process.argv[2]?[process.argv[2]-1]:[0,1,2,3,4,5,6,7,8,9];
if(!process.argv[2]){ // One arc: holding only ever adds height, and the way down is quicker than the way up.
 let last=0;
 for(const hold of [.03,.08,.15,.25,.5]){
   const s=open(0);Object.assign(s,{solids:[{l:-1e4,r:1e6,y:0,b:1e5,kind:'shop'}],movers:[],chefs:[],eggs:[],state:'run',y:0});s.close=s.solids;
   A.press(s,none);let top=0,air=0;
   do{if(s.age>=hold)A.release(s);A.step(s,A.STEP,none);air=s.age;top=Math.max(top,-s.y)}while(!s.ground);
   assert(top>last+8);last=top;
   // Let go and it drops fast. Keep holding and the wings open.
   if(hold===.25)assert(air<.7);if(hold===.5)assert(air>.75);
 }
 assert(last>195&&last<206,'full jump '+last);
}
if(!process.argv[2]){ // Hands off, the bird gets over crates and chefs unhurt, without a coin for it.
 const s=open(0);s.state='run';let hops=0;
 while(s.x<A.TILE*19){A.step(s,A.STEP,e=>{if(e==='hop')hops++;assert(e!=='grab')});assert(s.age<10)}
 assert.equal(hops,2);assert.equal(s.hearts,3);assert.equal(s.combo,0);assert(s.ground);
}
const toys=[];
for(const n of only){
 const name=`level ${n+1}`,s=A.begin(A.trail(n),n),used=new Set([...s.solids.map(q=>q.kind),...s.chefs.map(e=>e.type),...s.jars.map(()=>'jar'),...s.flames.map(()=>'flame'),...s.steams.filter(q=>q.every).map(()=>'jet')]);toys[n]=used;
 // Beaten cleanly, with a coin at every step of the way, on a phone either way up.
 for(const _ of A.ghost(s))assert(s.age<110,name+' ran out of time');
 assert.equal(s.state,'clear',name);assert.equal(s.hearts,3);assert.equal(s.found,31,name+' eggs');assert.equal(s.eggs.length,5);
 assert.equal(s.acts.length,4);assert(s.flags.length>=1);assert(s.age>53&&s.age<75,`${name} lasts ${s.age}`);
 for(const [w,h] of [[1470,680],[630,1363]]){
   const q=open(n);A.eye(q,w,h);let k=0;
   for(const _ of A.ghost(q)){if(q.state!=='run')break;if(++k%2)continue;const [x,y]=A.look(1/60);assert(x>.1&&x<.75&&y>.015&&y<.97,`${name} ${w}x${h}: bird at ${x.toFixed(2)},${y.toFixed(2)}, tile ${Math.round(q.x/A.TILE)}`)}
 }
 // Every press can come a little early or late.
 const go=s.go;let presses=0;
 go.forEach((g,k)=>{if(typeof g[0]!=='number')return;presses++;if(g[2])return;for(const d of [-.035,.045]){
   const q=open(n);q.go=go.map((v,i)=>i===k?[v[0]+d*A.SPEED,v[1]]:v);
   for(const _ of A.ghost(q)){assert(q.hearts===3&&q.age<130,`${name}: press ${k+1} at tile ${Math.round(g[0]/A.TILE)} has no room ${d<0?'before':'after'}`);if(q.x>g[0]+A.TILE*12)break}
 }});
 console.log(`${A.levels[n].name}: ${s.age.toFixed(0)}s, ${go.length} presses, ${s.coinsList.length} coins, best chain ${s.best}`);
 // Players who mostly jump at edges, with no idea how long to hold. Between
 // them they see all of the level, and nobody loses every heart in one place.
 let far=0;const where={};
 for(let seed=1;seed<=6;seed++){
   let r=seed*7919;const rnd=()=>(r=(r*16807)%2147483647)/2147483647,s=open(n);s.state='run';s.hearts=999;let let_go=0,mark=0,when=0,left=999;
   while(s.state==='run'&&s.age<150){
     const edge=s.ground&&!s.solids.some(q=>q.l<=s.x+30&&q.r>=s.x+30&&abs(q.y-s.y)<60);
     const foe=s.ground&&s.chefs.some(e=>!e.dead&&!e.away&&['spike','lion','boss','monkey','crow','boulder'].includes(e.type)&&e.x-s.x>0&&e.x-s.x<130&&abs(e.y-s.y)<90);
     const up=s.wall&&s.wall.wait>.06;
     if(s.held&&s.age>let_go)A.release(s);
     if(!s.held&&(edge||foe||up||!s.ground&&rnd()<.008)){A.press(s,none);let_go=s.age+(up&&!s.ground?.08:.12+.8*rnd())}
     A.step(s,A.STEP,(e,o)=>{if(e==='hurt'){const t=Math.round(s.x/A.TILE/4)*4;where[t]=(where[t]||0)+1}});assert(Number.isFinite(s.x+s.y+s.vy));
     if(abs(s.x-mark)>A.TILE*1.4||s.hearts!==left){mark=s.x;left=s.hearts;when=s.age}
     assert(s.age-when<9,`${name} seed ${seed} stuck near tile ${Math.round(s.x/A.TILE)}`);
   }
   far=Math.max(far,s.x);
 }
 const worst=Object.entries(where).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([t,c])=>t+'×'+c).join(' ');
 console.log(`  clumsy players reach ${Math.round(100*far/s.finish)}% · hardest: ${worst}`);
 if(!process.env.LOOSE)assert(far>s.acts[3].l,name+': clumsy players never see the last district');
}
if(only.length===10){ // Each level brings at least three things no earlier one had.
 const seen=new Set(toys[0]);for(const n of [1,2,3,4,5,6,7,8,9]){const fresh=[...toys[n]].filter(t=>!seen.has(t));assert(fresh.length>=3,`level ${n+1} only adds ${fresh}`);console.log(`${A.levels[n].name} adds ${fresh.join(', ')}`);for(const t of fresh)seen.add(t)}
}
