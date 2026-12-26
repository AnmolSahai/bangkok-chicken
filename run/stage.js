// How a level is written. Everything is in tiles, with height measured upward.
// `J` and `T` are the ideal run: where to press and how long to hold. The coins
// are laid along it, and the tests play it.
const levels=[];
const level=(name,build,look)=>levels.push({name,build,look});
function lay(build){
 const solids=[],chefs=[],eggs=[],stops=[],acts=[],go=[],steams=[],zips=[],neon=[],pools=[],jars=[],flames=[],extra=[];
 const U=n=>n*TILE;
 const solid=(l,r,h,foot,kind,more)=>{const q={l:U(l),r:U(r),y:-U(h),y0:-U(h),x0:U(l),b:foot===null?1e5:-U(foot),kind,home:0,i:solids.length,...more};q.x1=Math.max(q.r,q.ride||0);solids.push(q);return q};
 // Ground, with a safe place to come back to. `quay` is ground below the street.
 const G=(l,r,h,kind='shop')=>{if(r-l>5)stops.push({x:U(l+1.6),y:-U(h)});return solid(l,r,h,null,kind)};
 const B=(l,r,h,foot,kind='crate')=>solid(l,r,h,foot,kind);
 const P=(l,r,h,kind='shelf')=>solid(l,r,h,h-.3,kind,{thin:true});
 const lucky=(x,h)=>solid(x-.5,x+.5,h+1,h,'lucky',{soft:true});
 const cloth=(l,r,h,low)=>solid(l,r,h,h-1,'cloth',{thin:true,low});
 const planks=(l,n,h)=>{for(let i=0;i<n;i++)solid(l+i*1.6,l+i*1.6+1.55,h,h-.3,'plank',{thin:true})};
 // A tuk-tuk drives on once the bird is close. `at` is where its roof is by then.
 const DRIVE=70,LEAD=8,ahead=DRIVE/SPEED*LEAD/(1-DRIVE/SPEED);
 const tuk=(at,h)=>solid(at-ahead,at-ahead+3.6,h,h-.3,'tuk',{thin:true,drive:DRIVE,wake:U(LEAD)});
 const steam=(l,r,foot,top)=>steams.push({l:U(l),r:U(r),foot:-U(foot),top:-U(top)});
 const chef=(x,h,more={})=>{const e={x:U(x),y:-U(h),x0:U(x),y0:-U(h),type:'wok',h:62,w:22,size:.86,n:chefs.length,p:{home:0,l:U(x)-40,r:U(x)+40,y:-U(h)},t:0,wake:U(15),timer:0,...more};e.hp0=e.hp;chefs.push(e);return e};
 const walker=(x,h,lo,hi,wake=13)=>chef(x,h,{walk:62,lo:U(lo),hi:U(hi),type:'lid',wake:U(wake)});
 // Someone standing on a tuk-tuk goes where it goes.
 const rider=(at,h,d=2)=>chef(at-ahead+d,h,{walk:-DRIVE,lo:-1e9,hi:1e9,ride:true,wake:U(LEAD+d)});
 const spike=(x,h)=>chef(x,h,{type:'spike',h:66,w:20});
 const wok=(x,h,bob=0,beat=1.4)=>chef(x,h,{fly:1,bob:U(bob),beat});
 const post=(x,h)=>{solid(x-1,x+1,h,null,'post');chef(x,h)};
 const egg=(x,h)=>eggs.push({x:U(x),y:-U(h),i:eggs.length});
 // Coins that are not on the ideal run: the other ways through.
 const coins=(l,r,h,step=1.1)=>{for(let x=l;x<=r;x+=step)extra.push([U(x),-U(h)])};
 const J=(x,hold=.05)=>go.push([typeof x==='string'?x:U(x),hold]);
 // A tap timed to the next hat or awning after x.
 const T=(x,hold=.05)=>go.push([U(x),hold,true]);
 const act=x=>acts.push({l:U(x)});
 // ---- Things that move ----
 // A small boat that goes down under the bird, `sink` tiles a second.
 const raft=(l,r,h,sink=1.4)=>solid(l,r,h,h-.4,'raft',{thin:true,sink:U(sink)});
 const lift=(l,r,h,amp,beat=3,kind='lift')=>solid(l,r,h,h-.4,kind,{thin:true,amp:U(amp),beat,wake:U(15)});
 // Step on and it keeps pace with you until its left end reaches `to`.
 const ride=(l,r,h,to,kind='ferry')=>solid(l,r,h,h-.4,kind,{thin:true,ride:U(to)});
 const zip=(x0,y0,x1,y1,sag=.8)=>zips.push({x0:U(x0),y0:-U(y0),x1:U(x1),y1:-U(y1),sag:U(sag)});
 // Switch blocks: `red` is solid at first, `blue` after the next jump.
 const red=(l,r,h)=>solid(l,r,h,h-.6,'flip',{thin:true,flip:false});
 const blue=(l,r,h)=>solid(l,r,h,h-.6,'flip',{thin:true,flip:true});
 // They only switch between here and there, so nobody arrives out of step.
 const lights=(l,r)=>neon.push({l:U(l),r:U(r)});
 const pool=(l,r,h)=>pools.push({l:U(l),r:U(r),y:-U(h)});
 // The back of a naga, one narrow piece per scale.
 const naga=(l,r,h,amp=.8)=>{const n=Math.round((r-l)/.8),d=(r-l)/n;for(let i=0;i<n;i++)solid(l+i*d,l+(i+1)*d,h,h-.4,'naga',{thin:true,amp:U(amp)*Math.min(1,(i+.5)/5,(n-i)/5),wave:2.6,first:i===0,span:U(r-l),k:i,n})};
 const rocket=(x,h)=>solid(x-.9,x+.9,h,h-.8,'rocket',{thin:true,low:true});
 // ---- More characters ----
 const dog=(x,h,wake=9)=>chef(x,h,{type:'dog',h:46,w:28,size:1,walk:150,lo:-1e9,hi:1e9,wake:U(wake),awake:true});
 const monkey=(x,h,hop=2.4,beat=.95,wake=14)=>chef(x,h,{type:'monkey',h:58,w:26,size:1,hop:U(hop),beat,wake:U(wake)});
 // Comes up out of the water, stays a moment with its mouth open, goes back.
 const croc=(x,h,wake=9,beat=2.4,up=1.5)=>chef(x,h-3.4,{type:'croc',h:46,w:34,size:1,leap:U(3.4),beat,up,wake:U(wake),p:{y:-U(h)}});
 const lantern=(x,h,bob=0,beat=2)=>chef(x,h,{type:'lantern',h:48,w:30,size:1,bob:U(bob),beat,p:{}});
 const crow=(x,h,v=150,wake=17)=>chef(x,h,{type:'crow',h:34,w:26,size:1,walk:v,lo:-1e9,hi:1e9,wake:U(wake),p:{act:acts.length-1}});
 const lion=(x,h,lo=x-3,hi=x+3)=>chef(x,h,{type:'lion',h:88,w:40,size:1,hp:2,soft:true,walk:50,lo:U(lo),hi:U(hi),wake:U(14)});
 const boss=(x,h,more={})=>chef(x,h,{type:'boss',h:104,w:40,size:1.5,...more});
 // The head chef charging along the street, or fighting it out on a float.
 const charger=(x,h,v=120,wake=14)=>boss(x,h,{walk:v,lo:-1e9,hi:1e9,mode:'charge',wake:U(wake)});
 const float=(l,r,h,to)=>{const q=ride(l,r,h,to,'float');boss(r-1.5,h,{float:q,hp:3,wake:U(60)});return q};
 const showdown=(l,r,h,to,hp=5)=>{const q=ride(l,r,h,to,'float');boss(r-1.5,h,{float:q,hp,tough:true,wake:U(60)});return q};
 // ---- Second half of the game ----
 // Floors that slope. A slide runs down, a ramp kicks the bird off its end.
 const slide=(l,h,r,h2,kind='slide',more)=>solid(l,r,h,Math.min(h,h2)-.4,kind,{thin:true,y2:-U(h2),...more});
 const ramp=(l,h,r,h2,kick=760)=>slide(l,h,r,h2,'ramp',{kick});
 // Water that comes up on a beat and takes whatever is over it along.
 const jet=(l,r,foot,top,every=2,on=1,lag=0,wake=14)=>steams.push({l:U(l),r:U(r),foot:-U(foot),top:-U(top),every,on,lag,wake:U(wake)});
 const jar=(x,h,v=1150,wait=.55)=>jars.push({x:U(x),y:-U(h),v,wait,t:0,cool:0});
 const swing=(l,r,h,len=9,amp=.45,beat=2.6,lag=0,kind='swing')=>solid(l,r,h,h-.4,kind,{thin:true,swing:{len:U(len),amp,beat},lag,wake:U(16)});
 const blink=(l,r,h,beat=2,lag=0)=>solid(l,r,h,h-.6,'ghost',{thin:true,blink:beat,lag,wake:U(13)});
 const belt=(l,r,h,v)=>solid(l,r,h,null,'belt',{belt:v});
 // Falls out of the sky and stays. `wake`: how far off the bird is by then.
 const slam=(l,r,h,foot,wake=9,kind='pillar')=>solid(l,r,h,foot,kind,{drop:U(16),wake:U(wake)});
 const elevator=(l,r,h,up)=>solid(l,r,h,h-.4,'cabin',{thin:true,up:U(up)});
 const glass=(l,n,h)=>{for(let i=0;i<n;i++)solid(l+i*2,l+i*2+1.94,h,h-.3,'glass',{thin:true,brittle:.31})};
 const flame=(l,r,h,tall=2.4,every=1.8,on=.8,lag=0,wake=13)=>flames.push({l:U(l),r:U(r),y:-U(h),h:U(tall),every,on,lag,wake:U(wake)});
 const jelly=(x,h,bob=0,beat=2)=>chef(x,h,{type:'jelly',h:44,w:32,size:1,spring:true,bob:U(bob),beat,p:{}});
 const boulder=(x,h,wake=13,v=130)=>chef(x,h,{type:'boulder',h:84,w:30,size:1,walk:v,lo:-1e9,hi:1e9,wake:U(wake)});
 const kit={showdown,slide,ramp,jet,jar,swing,blink,belt,slam,elevator,glass,flame,jelly,boulder,pool,charger,float,U,G,B,P,lucky,cloth,planks,tuk,steam,chef,walker,rider,spike,wok,post,egg,coins,J,T,act,raft,lift,ride,zip,red,blue,lights,naga,rocket,dog,monkey,croc,lantern,crow,lion,boss,solid};
 const s=build(kit);
 for(const [i,a] of acts.entries())a.r=acts[i+1]?.l??s.finish+2000;
 return {solids,chefs,eggs,stops,acts,go,steams,zips,neon,jars,flames,coinsList:extra.map(([x,y],i)=>({x,y,i})),...s,roofs:[],
   pools,
   // The lowest ground under a point. Over a gap, the lower of its two sides.
   floorAt(x){
     let y=null,a=null,b=null;
     for(const q of solids)if(q.b>9e4&&q.kind!=='post'){
       if(q.l<=x&&q.r>=x)y=Math.max(y??-1e9,q.y);
       else if(q.r<x){if(!a||q.r>a.r)a=q}else if(!b||q.l<b.l)b=q;
     }
     return y??Math.max(a?.y??-1e9,b?.y??-1e9);
   }
 };
}
// Plays the ideal run. Also used by the tests.
function* ghost(s,emit=()=>{}){
 let k=0,off=null;
 press(s,emit);release(s);
 while(s.state==='run'||s.state==='clear'&&s.outro<1){
   // Over the top already? Then the climb needs no more kicks.
   if(s.go[k]?.[0]==='wall'&&s.ground){const m=s.go.findIndex((g,i)=>i>k&&g[0]!=='wall');if(m>0&&s.x>s.go[m][0]-TILE*6)k=m}
   const next=s.go[k];
   if(off!==null&&s.age>=off){release(s);off=null}
   if(next&&off===null&&(next[0]==='wall'?s.wall&&!s.ground&&s.wall.wait>.03:next[0]==='boss'?s.ground&&s.chefs.some(e=>e.float&&!e.dead&&e.mode==='charge'&&!e.over&&e.x-s.x<165&&e.x>s.x):s.x>=next[0]&&next[0]>0&&(!next[2]||s.vy>0&&landing(s,.07)))){press(s,emit);off=s.age+next[1];k++}
   if(s.state==='run')step(s,STEP,emit);else finishing(s,STEP);
   yield s;
 }
}

// The ideal run once, before anyone plays, leaving a coin at every step of
// each jump. Follow the coins and you are doing it right.
function trail(n){const work=laying(n);let r;do r=work.next();while(!r.done);return r.value}
// The same in small steps, so it can be spread over many frames.
function* laying(n){
 const stage=()=>lay(levels[n].build),s=begin(stage,n),out=[];let far=0,x=s.x,y=s.y;
 let steps=0;
 for(const _ of ghost(s)){
   if(++steps%40===0)yield;
   if(s.age>140)break;
   if(s.state!=='run'||s.hearts<3)break;
   far+=hypot(s.x-x,s.y-y);x=s.x;y=s.y;
   if(s.ground||s.wall||far<58)continue;
   const cy=y-26;
   if(s.chefs.some(e=>abs(e.x-x)<46&&abs(e.y-30-cy)<52)||s.eggs.some(e=>hypot(e.x-x,e.y-cy)<54)||s.solids.some(q=>x>q.l-16&&x<q.r+16&&cy>q.y-16&&cy<q.b+16))continue;
   far=0;out.push([x,cy]);
 }
 return ()=>{const q=stage();out.forEach(([x,y],i)=>q.coinsList.push({x,y,i:i+500}));return q};
}
