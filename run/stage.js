// One stage, four districts. Doing nothing hops what is low and survives a
// lot, but the coins, the hats and the eggs are up where the jumps are.
//   1 Morning Market  hop, bounce, glide. Falling lands on the canal walk
//   2 Khao San Road   hats, planks that give way, roofs of moving tuk-tuks
//   3 Golden Mount    steam to ride, a wall climb, a long glide down
//   4 Night Market    all of it together, then woks up to the bell
// Everything is in tiles, with height measured upward. `go` is the ideal run:
// where to press and how long to hold. The coins are laid along it.
function hats(){
 let s;const solids=[],chefs=[],eggs=[],stops=[],acts=[],go=[],steams=[],extra=[];
 const U=n=>n*TILE;
 const solid=(l,r,h,foot,kind,more)=>{const q={l:U(l),r:U(r),y:-U(h),y0:-U(h),x0:U(l),b:foot===null?1e5:-U(foot),kind,home:0,i:solids.length,...more};solids.push(q);return q};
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
 const chef=(x,h,more={})=>{const e={x:U(x),y:-U(h),x0:U(x),y0:-U(h),type:'wok',h:62,w:22,size:.86,n:chefs.length,p:{home:0,l:U(x)-40,r:U(x)+40,y:-U(h)},t:0,wake:U(15),timer:0,...more};chefs.push(e);return e};
 const walker=(x,h,lo,hi,wake=13)=>chef(x,h,{walk:62,lo:U(lo),hi:U(hi),type:'lid',wake:U(wake)});
 // Someone standing on a tuk-tuk goes where it goes.
 const rider=(at,h,d=2)=>chef(at-ahead+d,h,{walk:-DRIVE,lo:-1e9,hi:1e9,ride:true,wake:U(LEAD+d)});
 const spike=(x,h)=>chef(x,h,{type:'spike',h:66,w:20});
 const wok=(x,h,bob=0,beat=1.4)=>chef(x,h,{fly:1,bob:U(bob),beat});
 const post=(x,h)=>{solid(x-1,x+1,h,null,'post');chef(x,h)};
 const egg=(x,h)=>eggs.push({x:U(x),y:-U(h),i:eggs.length});
 // Coins that are not on the ideal run: the other ways through.
 const coins=(l,r,h,step=1.1)=>{for(let x=l;x<=r;x+=step)extra.push([U(x),-U(h)])};
 const J=(x,hold=.05)=>go.push([x==='wall'?x:U(x),hold]);
 // A tap timed to the next hat or awning after x.
 const T=(x,hold=.05)=>go.push([U(x),hold,true]);
 const act=x=>acts.push({l:U(x)});
//<course>
 // ---- 1. Morning Market ----
 act(0);
 G(-20,30,0);
 J(6.1);B(8,10,1,0);
 J(12);chef(14.1,0);
 for(const x of [21,22,23])lucky(x,2.95);J(19.7,.12);
 // The canal walk catches anyone who misses, and leads back up.
 G(30,38,-6,'quay');for(let i=0;i<5;i++)G(38+i*2,40+i*2,i-5,'quay');coins(32,37,-5.3);coins(38.6,47,-3.4,2);
 J(29,.2);P(33,38.6,0,'pier');
 J(38,1.3);G(48,88,0);
 J(52);for(const x of [54.2,57.7,61.2])chef(x,0);T(60);
 P(65.3,79,5.2);egg(70,6.4);chef(75.4,5.2);J(73.2);B(68,70,2,0);coins(71,77,.6);
 J(86.8,.25);G(90.6,104,1);
 cloth(99,102,2,true);J(97);T(98);
 // ---- 2. Khao San Road ----
 act(103);
 G(104,128,5);P(105.5,113,11.2);coins(106,112,11.8);
 walker(121,5,112,124);J(116.6);
 J(126.4,.2);post(130.2,4);post(133.7,4);T(132.6);post(139.3,4);G(143,154,5);
 J(148.6);B(150.4,152.4,6,5);
 planks(154,5,5);J(161.2,.24);planks(165.2,6,5);G(174.8,188,5);
 J(177.5,.12);for(const x of [178.5,179.5])lucky(x,7.95);
 // Traffic. Below the roofs is the road, and steps back up.
 G(188,219.5,1.3,'quay');G(219.5,221.5,2.3,'quay');G(221.5,223.5,3.3,'quay');G(223.5,226,4.3,'quay');coins(192,218,2);
 J(186.8,.2);tuk(190.4,4.8);J(193.6,.1);tuk(197,4.8);rider(197,4.8);T(197);egg(202.3,10.4);
 tuk(204.4,4.8);J(207.6,.18);tuk(211,4.8);J(214.2,.18);tuk(217.6,4.8);J(220.9,.3);
 G(226,256,4.8);
 // ---- 3. Golden Mount ----
 act(232);s={flags:[{x:U(229),y:-U(4.8)},{x:U(400),y:-U(13)}]};
 J(238.6,.2);spike(241,4.8);J(247,.4);spike(249,4.8);spike(250.4,4.8);
 // Hold over the steam to ride it. Let go to drop to the ledges.
 J(255.2,3.3);steam(259,263,-2,11.5);P(260.6,267.6,4.4);P(271.8,278.4,5.4);coins(262,267,5.1);coins(273,277.6,6.1);
 steam(270,274,0,14.5);egg(274.2,15.2);
 G(279,302,9);
 chef(299.6,9);J(296.4,.15);T(298);B(295.9,298,31,13.7,'tower');G(302,321,25);
 for(let i=0;i<4;i++)J('wall',.12);
 J(309);for(const x of [311.2,314.7])chef(x,25);
 // The long glide. Ledges below for whoever lets go.
 J(320.2,4.1);P(326,330.5,20.5);P(334.5,339,17.5);P(342.5,346,14.5);
 coins(326.6,330,21.2);coins(335,338.6,18.2);egg(337,22);
 G(349.5,378,13);
 // ---- 4. Night Market ----
 act(345);
 J(355.9);chef(358.1,13);spike(361.6,13);chef(363.8,13);T(356);
 J(369.2,.12);for(const x of [370.4,371.4,372.4])lucky(x,15.95);
 cloth(375,378,14,true);J(373.2);T(374);
 P(380,394,20.4);for(const x of [385,388.5])chef(x,20.4);J(382.9);
 planks(378.8,11,13);coins(382,394,13.7);
 G(396,410,13);
 // The staircase: short, short, long, then again, then long all the way up.
 J(408.6,.2);
 let x=412.2,h=13.4;
 for(const [k,long] of [0,0,1,0,0,1,1,1].entries()){wok(x,h);if(long)T(x-1.6);if(k===5)egg(x+2.4,h+5.4);x+=long?4.5:3.15;h+=long?3:.8}
 x-=4.5;h-=3;G(x+2.4,x+44,h);
 s.finish=U(x+3.2);s.bellFoot=-U(h);
 //</course>
 for(const [i,a] of acts.entries())a.r=acts[i+1]?.l??s.finish+2000;
 return {solids,chefs,eggs,stops,acts,go,steams,coinsList:extra.map(([x,y],i)=>({x,y,i})),...s,roofs:[],
// The lowest ground under a point. Over a gap, the lower of its two sides.
   floorAt(x){
     let y=null,a=null,b=null;
     for(const q of solids)if(q.b>9e4&&q.kind!=='post'){
       if(q.l<=x&&q.r>=x)y=Math.max(y??-1e9,q.y);
       else if(q.r<x){if(!a||q.r>a.r)a=q}else if(!b||q.l<b.l)b=q;
     }
     return y??Math.max(a?.y??-1e9,b?.y??-1e9);
   }};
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
   if(next&&off===null&&(next[0]==='wall'?s.wall&&!s.ground&&s.wall.wait>.03:s.x>=next[0]&&next[0]>0&&(!next[2]||s.vy>0&&landing(s,.07)))){press(s,emit);off=s.age+next[1];k++}
   if(s.state==='run')step(s,STEP,emit);else finishing(s,STEP);
   yield s;
 }
}

// The ideal run once, before anyone plays, leaving a coin at every step of
// each jump. Follow the coins and you are doing it right.
function trail(stage){
 const s=begin(stage),out=[];let far=0,x=s.x,y=s.y;
 for(const _ of ghost(s)){
   if(s.age>120)break;
   if(s.state!=='run'||s.hearts<3)break;
   far+=hypot(s.x-x,s.y-y);x=s.x;y=s.y;
   if(s.ground||s.wall||far<58)continue;
   const cy=y-26;
   if(s.chefs.some(e=>abs(e.x-x)<46&&abs(e.y-30-cy)<52)||s.eggs.some(e=>hypot(e.x-x,e.y-cy)<54)||s.solids.some(q=>x>q.l-16&&x<q.r+16&&cy>q.y-16&&cy<q.b+16))continue;
   far=0;out.push([x,cy]);
 }
 return ()=>{const q=stage();out.forEach(([x,y],i)=>q.coinsList.push({x,y,i:i+500}));return q};
}
