// Finds a clean route through each stage by searching over ordinary taps.
// Run `node tests/solve.js` after changing a layout to refresh routes.jsonl.
const fs=require('node:fs'),path=require('node:path');
const src=n=>fs.readFileSync(path.join(__dirname,'../src',n+'.js'),'utf8');
const api=Function(['core','moves','gadgets','encounters'].map(src).join('\n')+'\nreturn {level,advance,press,release,STEP}')();
const none=()=>{};
const LISTS=['chefs','blocks','eggs','pots','peppers','drums'];
// Copy only what a run can change. Layout objects stay shared.
function copy(s){
 const c={...s};
 for(const k of LISTS)c[k]=s[k].map(o=>({...o}));
 // A face, wall or vault points at a block or cook of its own world.
 const own=o=>{if(!o)return o;const i=s.blocks.indexOf(o);if(i>=0)return c.blocks[i];const j=s.chefs.indexOf(o);return j>=0?c.chefs[j]:o};
 c.decks=s.decks.map(d=>d.live?{...d}:d);
 c.faces=s.faces.map(f=>s.blocks.includes(f.o)?{...f,o:own(f.o)}:f);
 if(s.wall)c.wall={...s.wall,o:own(s.wall.o),f:{...s.wall.f,o:own(s.wall.f.o)}};
 if(s.vault)c.vault={...s.vault,e:own(s.vault.e),b:own(s.vault.b)};
 if(s.mantle)c.mantle={...s.mantle,o:own(s.mantle.o)};
 if(s.kick)c.kick={...s.kick};
 c.strike=own(s.strike);
 c.shots=s.shots.map(o=>({...o}));c.missiles=s.missiles.map(o=>({...o}));
 return c;
}
function step(n,frames){
 const s=n.s;
 for(let i=0;i<frames;i++){n.b+=1/60;while(n.b>=api.STEP){api.advance(s,api.STEP,none);n.b-=api.STEP}n.f++}
}
function solve(stage,beam=260,every=5){
 const s=api.level(stage);s.coinsList=[];
 let live=[{s,b:0,f:0,path:null,taps:0}],best=0;
 api.press(s,none);live[0].path={f:0,k:1,p:null};
 for(let t=0;t<2400;t++){
   const next=new Map();
   for(const n of live)for(const down of [0,1]){
     const c={s:copy(n.s),b:n.b,f:n.f,path:n.path,taps:n.taps};
     if(down&&!c.s.held){api.press(c.s,none);c.path={f:c.f,k:1,p:c.path};c.taps++}
     else if(!down&&c.path.k){api.release(c.s);c.path={f:c.f,k:0,p:c.path}}
     else if(down&&!c.path.k)continue;
     step(c,every);const q=c.s;
     if(q.hearts<3||q.rewind)continue;
     if(q.boss||q.state==='clear'){if(q.boss||q.found===31)return finish(c)}
     const missed=q.eggs.filter(e=>!e.taken&&!e.duel&&q.x>e.x+320).length;
     if(missed)continue;
     const key=[Math.round(q.x/14),Math.round(q.y/16),Math.round(q.vy/90),q.dir,q.held?1:0,q.wall?1:0,q.spent?1:0,q.free?1:0,q.rush>0?1:0,q.found].join();
     c.score=q.x+q.found.toString(2).split('1').length*600-c.taps*5;
     const old=next.get(key);
     if(!old||old.score<c.score)next.set(key,c);
   }
   if(!next.size)return {stage,fail:Math.round(best),live:live.slice(0,3).map(n=>[Math.round(n.s.x),Math.round(n.s.y),n.s.found,n.s.lastFloor.i])};
   const all=[...next.values()].sort((a,b)=>b.score-a.score);
   // Keep the front runners plus a spread of the rest.
   live=all.slice(0,beam*.6);
   for(let i=live.length,n=(all.length-i)/(beam*.4);i<all.length;i+=Math.max(1,n))live.push(all[Math.floor(i)]);
   best=Math.max(best,live[0].s.x);
 }
 return {stage,fail:'time',best};
}
// A route that still clears the stage cleanly does not need finding again.
function replay(r){
 if(!r?.presses)return;
 const s=api.level(r.stage-1);let i=0,b=0;
 for(let k=0;k<7800;k++){
   const p=r.presses[i];
   if(p&&p[0]===k)api.press(s,none);
   if(p&&p[1]===k){api.release(s);i++}
   b+=1/60;while(b>=api.STEP){api.advance(s,api.STEP,none);b-=api.STEP}
   if(s.hearts<3)return;
   if(s.boss||s.state==='clear')return s.boss||s.found===31?{...r,frames:k,taps:r.presses.length,kept:true}:undefined;
 }
}
// A narrow search is several times faster and nearly always enough.
function quick(i){
 for(const width of [70,150]){const r=solve(i,width);if(r.presses)return r}
 return solve(i);
}
function finish(c){
 const ev=[];for(let p=c.path;p;p=p.p)ev.unshift(p);
 const presses=[];
 for(const e of ev)if(e.k)presses.push([e.f,e.f+3]);else presses.at(-1)[1]=e.f;
 return {presses,frames:c.f,taps:presses.length};
}
module.exports={api,solve};
// One process per stage, so a full refresh takes as long as the slowest stage.
if(require.main===module){
 const file=path.join(__dirname,'routes.jsonl'),arg=process.argv[2];
 if(arg==='--child'){
   const i=+process.argv[3],old=fs.readFileSync(file,'utf8').trim().split('\n').map(JSON.parse).find(r=>r.stage===i+1);
   console.log(JSON.stringify({stage:i+1,...(replay(old)||quick(i))}));
 }else{
   const old=fs.readFileSync(file,'utf8').trim().split('\n').map(JSON.parse);
   const wanted=arg?[arg-1]:[0,1,2,3,4];let left=wanted.length,bad=0;
   for(const i of wanted){
     const t=Date.now();
     require('node:child_process').execFile(process.execPath,[__filename,'--child',i],{maxBuffer:1e8},(err,out)=>{
       const r=err?{fail:String(err)}:JSON.parse(out);
       if(r.presses){old[i]={stage:i+1,presses:r.presses};console.log('Stage',i+1,r.taps,'taps',(r.frames/60).toFixed(1)+'s',r.kept?'still clean':'solved in '+((Date.now()-t)/1000).toFixed(0)+'s')}
       else{bad++;console.log('Stage',i+1,JSON.stringify(r))}
       if(!--left){fs.writeFileSync(file,old.map(r=>JSON.stringify(r)).join('\n')+'\n');process.exitCode=bad?1:0}
     });
   }
 }
}
