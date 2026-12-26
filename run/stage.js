// One stage, about a minute, about one idea: a chef's hat is a step.
//   1 Run      jump, hold, gaps
//   2 Meet     one chef, then one chef under a shelf only a held bounce reaches
//   3 Build    hats across gaps: short, long, then mixed
//   4 Twist    the hats move, and one of them starts a wall climb
//   5 Finish   a staircase of flying woks up to the bell
// Everything is in tiles, with height measured upward. `go` is the ideal run:
// where to press and how long to hold. The coins are laid along it.
function hats(){
 let s;const solids=[],chefs=[],eggs=[],stops=[],acts=[],go=[],signs=[];
 const U=n=>n*TILE;
 const G=(l,r,h,kind='shop')=>{const q={l:U(l),r:U(r),y:-U(h),b:1e5,kind,home:0,i:solids.length};solids.push(q);if(r-l>5)stops.push({x:U(l+1.6),y:q.y});return q};
 const B=(l,r,h,foot,kind='crate')=>solids.push({l:U(l),r:U(r),y:-U(h),b:-U(foot),kind,home:0,i:solids.length});
 const P=(l,r,h)=>solids.push({l:U(l),r:U(r),y:-U(h),b:-U(h)+14,thin:true,kind:'shelf',home:0,deck:true,i:solids.length});
 const chef=(x,h,more={})=>chefs.push({x:U(x),y:-U(h),x0:U(x),y0:-U(h),type:'wok',h:62,w:22,size:.86,n:chefs.length,p:{home:0,l:U(x)-40,r:U(x)+40,y:-U(h)},t:0,wake:U(15),timer:0,...more});
 const walker=(x,h,lo,hi,wake=13)=>chef(x,h,{walk:62,lo:U(lo),hi:U(hi),type:'lid',wake:U(wake)});
 const wok=(x,h,bob=0,beat=1.4)=>chef(x,h,{fly:1,bob:U(bob),beat});
 const post=(x,h)=>{solids.push({l:U(x-1),r:U(x+1),y:-U(h),b:1e5,kind:'post',home:0,i:solids.length});chef(x,h)};
 const egg=(x,h)=>eggs.push({x:U(x),y:-U(h),i:eggs.length});
 const J=(x,hold=.05)=>go.push([x==='wall'?x:U(x),hold]);
 const act=x=>acts.push({l:U(x)});
//<course>
 // ---- 1. Run ----
 act(0);
 G(-20,24,0);
 J(8.2);B(10,12,1,0);
 J(16,.2);B(18,20,2,0);
 G(27,42,0);J(23.3,.2);
 J(31.2,.5);P(33.5,38.5,3.4);egg(36,4.6);
 G(46,86,2);J(41.3,.5);
 // ---- 2. Meet ----
 J(52.9);chef(55,2);
 J(63.2,1.1);chef(68,2);P(71.5,78,7.2);egg(74.8,8.4);
 // ---- 3. Build ----
 act(86);
 J(84.6,.3);post(89.5,1);G(92.6,104,1);
 J(95.7);B(97.5,99.5,2,1);
 J(102.6,.2);post(106.4,1);post(110,1);post(113.6,1);G(116.6,128,1);
 J(119.2);B(121,123,2,1);
 J(126.5,2.9);post(131.4,1);post(137,1);post(142.6,1);G(146.6,168,2);
 J(152.6);for(const x of [154.8,158.3,161.8])chef(x,2);
 J(166.6,.14);post(170.4,1);post(174,1);J(173.2,.7);post(179.6,1);post(183.2,1);J(182.4,.7);egg(176.8,6.9);
 // ---- 4. Twist ----
 act(187);
 G(187.4,223,2);
 J(190.9);B(192.7,194.7,3,2);
 walker(203,2,196,206);J(198.6);
 walker(213.4,2,200,216);walker(217.6,2,200,220,17.2);J(208.8);
 J(221.4,.35);wok(225.8,1.7,.8);wok(229.4,2,.8);wok(233,2.3,.8);
 G(236.8,257,2);
 J(241);B(242.8,244.8,3,2);
 chef(254.6,2);J(251.4,.15);J(253.6,.4);
 B(250.9,253,21,6.7,'tower');G(257,284.6,15);
 for(let i=0;i<4;i++)J('wall',.12);
 // ---- 5. Finish ----
 act(290);
 J(263);for(const x of [265.2,268.7])chef(x,15);J(268,.6);P(272.4,277,20.2);egg(274.7,21.4);
 J(283,.3);post(287.8,14);J(290.5,.4);post(291.3,14);G(296,331,14);
 J(302,.1);B(304,308,16,14);J(306.6,.1);chef(309.4,16.2,{fly:1});J(308.7,.4);
 P(312.6,322.4,21);chef(317.6,21);chef(321.1,21);J(315.4);
 J(328.9,.25);post(333,13);post(336.5,13);G(340.2,352,14);
 // The staircase: short, short, long, then again, then long all the way up.
 J(343);B(344.8,346.8,15,14);
 J(350.6,.2);
 let x=354.2,h=14.4;
 for(const [k,long] of [0,0,1,0,0,1,1,1].entries()){wok(x,h,0);if(long)J(x-.9,.42);if(k===5)egg(x+2.4,h+5.4);x+=long?4.45:3.15;h+=long?3:.8}
 x-=4.45;h-=3;G(x+2.4,x+44,h);
 s={finish:U(x+3.2),bellFoot:-U(h)};
 //</course>
 for(const [i,a] of acts.entries())a.r=acts[i+1]?.l??s.finish+2000;
 return {solids,chefs,eggs,stops,acts,go,coinsList:[],...s,roofs:[],
   floorAt(x){let y=0;for(const q of solids)if(q.kind==='shop'&&q.l<=x)y=q.y;return y}};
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
   if(next&&off===null&&(next[0]==='wall'?s.wall&&!s.ground&&s.wall.wait>.03:s.x>=next[0]&&next[0]>0)){press(s,emit);off=s.age+next[1];k++}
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
 return ()=>({...stage(),coinsList:out.map(([x,y],i)=>({x,y,i}))});
}
