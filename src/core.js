const PI=Math.PI, {sin,cos,hypot,abs,atan2}=Math;
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h));
const mix=(a,b,x)=>a+(b-a)*x;
const STEP=1/150;
const streets=['Market roofs','Canal dash','Bamboo rise','Night express','Chef showdown'];
const speeds=[292,304,289,331,316];
const styles=['market','boat','bamboo','train','arena'];
const stageTip=[
 'Short hop on a gold hat. Tap again at contact to spring up.',
 'Hop over fruit. Land on a durian to send it back.',
 'Land on a blue lid. Hold through impact to send it spinning.',
 'Run under cleavers. Jump the durians.',
 'Dodge the volleys. Stomp the crown as the boss rushes past.'
];
// Authored platform lengths, elevations and encounters. Offsets are relative to the landing edge.
function arena(s,emit){
 const p={l:-1352,r:1690,y:0,home:0,style:'arena',kind:0,i:0};
 const boss={x:354,y:0,n:0,type:'boss',p,dead:false,hp:3,mode:'wait',timer:0,belt:0,launched:0,recoil:0,cue:null,charging:false,clock:0};
 Object.assign(s,{x:0,y:0,vy:0,leg:0,ground:true,upper:false,speed:0,
  boss,rooms:[],ceilings:[],prime:0,late:0,canFloat:false,glide:0,spent:false,flap:0,queue:0,early:0,landed:0,rebound:0,hurtAge:99,blocked:false,wall:null,wallLeap:null,exitRamp:null,slide:0,roofs:[p],chefs:[boss],lastFloor:p,peppers:[],jumps:[],pots:[],coinsList:[],shots:[],decks:[],
  walls:[],drums:[],missiles:[],lift:0,coyote:0,dive:false,rush:0,boost:0,freeze:.51,inv:0,heat:0,checkpoint:'boss'});
 emit('arena');
}
function course(s){
 let edge=105,base=0;
 const style=styles[s.stage];
 function coin(x,y){s.coinsList.push({x,y,id:s.coinsList.length})}
 function spice(x,y){s.peppers.push({x,y})}
 function egg(dx,h,tip=''){
   const p=s.roofs.at(-1);
   s.eggs.push({x:p.l+dx,y:p.y-h,i:s.eggs.length,tip});
 }
 function savePoint(){
   const p=s.roofs.at(-1);
   s.flag={x:p.r-250,p};
 }
 function floor(l,r,y){
   const i=s.roofs.length;
   const p={l,r,y,home:y,style,kind:(s.stage+i)%3,i};
   s.roofs.push(p);return p;
 }
 function fighter(p,dx,type){
   const e={x:p.l+dx,y:p.y,n:s.chefs.length,type,p,dead:false};
   s.chefs.push(e);return e;
 }
 function span(gap,y,len,cast=[],items=[],deck=null,kind=''){
   // On these crossings the flat middle of the trail asks for a sustained glide.
   const crossing=kind==='glide';
   const l=edge+gap,p=floor(l,l+len,y),rise=base-y;
   const big=gap>200||rise>=102;
   const takeoff=edge-(big?57:78),center=(edge+l)/2;
   s.jumps.push({x:takeoff,edge,y:base,crossing,high:big,rise,land:p,alt:deck&&deck[0]<35});
   if(kind==='loft'){}else if(crossing){
     for(const [t,h] of [[.12,136],[.23,214],[.34,260],[.46,267],[.58,253],[.70,217],[.82,166],[.94,107]]){
       coin(mix(takeoff,l+46,t),base-h-Math.max(0,rise)*t*t*.66);
     }
   }else for(let i=1;i<=5;i++){
     const a=i/6;
     coin(mix(takeoff,l+72,a),mix(base,y,a)-43-(big?(rise>=100?135:187):103)*4*a*(1-a));
   }
   if(!big&&rise<=38&&!deck&&p.i%2===1)spice(center+5,base-267);
   else if(big&&rise<100)spice(center,Math.min(base,y)-277);
   for(const [dx,type] of cast){
     const e=fighter(p,dx,type);
     if(type==='roll')for(let j=-2;j<=2;j++)coin(e.x-270+j*38,y-148+j*j*14);
     if(type==='high')for(let j=0;j<4;j++)coin(e.x-387+j*47,y-35);
   }
   for(const x of items){
     s.pots.push({x:l+x,y,p});
     for(let j=-1;j<=1;j++)coin(l+x+j*49,y-150+j*j*26);
   }
   if(deck){
     const d={l:l+deck[0],r:l+deck[1],y:y-(deck[2]||164),deck:true};
     s.decks.push(d);
     for(let x=d.l+30;x<d.r-95;x+=46)coin(x,d.y-51);
     spice(d.r-52,d.y-53);
   }
   if(kind!=='loft'&&p.i>1&&cast.length===0&&items.length===0&&len>=260)for(let k=0;k<3;k++)coin(l+63+45*k,y-44);
   // Extra stretches have a safe run-in and a clear jump-off after the feature.
   if(kind==='wall'||kind==='tower'){
     const tall=kind==='tower';
     const high=tall?632:304;
     const left=p.r+250,right=left+(tall?312:280),lip=right+212,bottom=lip+(tall?593:412);
     const m={i:p.i,y,left,right,lip,bottom,high,count:tall?4:2};
     s.walls.push(m);
     for(let n=1;n<=4;n++)coin(left-32+n*48,y-37);
     // Every collectible is sampled from the same arc used by the runner.
     for(let k=0;k<m.count;k++){
       for(let j=1;j<=3;j++){
         const a=wallArc(m,k,j/4);
         coin(a.x,a.y-35);
       }
     }
     spice(right+91,y-high-75);
     for(let j=0;j<=(tall?13:9);j++){
       const x=mix(lip,bottom,j/(tall?13:9));
       coin(x,slopeY(m,x)-36);
     }
     p.r=bottom+277;
   }else if(kind==='drum'){
     const x=p.r+151;
     s.drums.push({x,y,i:p.i});
     const tier={l:x+143,r:x+367,y:y-289,perch:true,deck:true};
     s.decks.push(tier);
     for(let j=1;j<5;j++)coin(x+j*60,y-36-223*(1-(j/4-1)**2));
     for(let j=0;j<4;j++)coin(x+167+j*43,y-332);
     spice(x+334,y-342);
     p.r=x+810;
   }
   base=y;edge=p.r;
   return p;
 }
 // The main path alternates grade changes with longer flat approaches.
 // Gold shelves are higher than an unassisted glide, even with a wingbeat.
 function shelf(l,w,y,nest=false){
   s.decks.push({l,r:l+w,y,deck:true,perch:true,nest});
   for(let x=l+42;x<l+w-24;x+=57)coin(x,y-44)
 }
 function clutch(e,x,y){
   s.eggs.push({x,y,i:s.eggs.length,tip:'bounce',chef:e.n});
 }
 function target(p,dx){
   const e=fighter(p,dx,'wok');e.gold=true;p.fixed=true;
   const range=s.speed*.752;
   e.mark=e.x-range;
   for(const t of [.2,.4,.6,.8])
    coin(e.mark+t*range,e.y-37-72*t-4*107*t*(1-t));
   for(const [t,h] of [[.22,219],[.45,321],[.68,389]])
     coin(e.x+s.speed*.65*t,e.y-h);
   return e;
 }
 // An awning with a safe lower route, or a broken stair with a second jump.
 function balcony(p,dx,shape=0){
   const e=target(p,dx),x=e.x,y=e.y;
   shelf(x+134,shape===2?368:416,y-332,true);
   if(shape===1){
     shelf(x+668,316,y-420,true);
     clutch(e,x+817,y-469);
     for(let j=0;j<3;j++)coin(x+564+43*j,y-418-27*j);
   }else{
     clutch(e,x+s.speed*1.12,y-398);
     if(shape===2){
       shelf(x+592,258,y-237);
       spice(x+770,y-284);
     }
   }
 }
 // The only way up to a loft is the cook beside it. The run-up is also
 // the retry point, so a fall never puts the runner past the spring.
 function loft(len=700,dy=326,dist=114){
   const p=s.roofs.at(-1),e=target(p,p.r-p.l-62);
   e.required=true;p.lift=e.n+1;
   const next=span(dist,p.y-dy,len,[],[],null,'loft');
   next.fixed=true;next.loft=true;
   const j=s.jumps.at(-1);
   j.launch=true;j.high=false;
   s.coinsList=s.coinsList.filter(c=>c.x<e.x-12||c.y<p.y-200);
   s.peppers=s.peppers.filter(c=>c.x<e.x-20);
   clutch(e,e.x+s.speed*1.12,p.y-398);
   for(let x=e.x+442;x<next.r-57;x+=57)coin(x,next.y-42);
   return next;
 }
 function beam(p,dx,w=173,clearance=173){
   const l=p.l+dx,r=l+w;
   p.fixed=true;
   s.ceilings.push({l,r,y:p.y-clearance-44,ceiling:true});
   for(let x=l-30;x<=r+30;x+=50)coin(x,p.y-42);
 }
 function room(build){
   const start=s.roofs.length;
   build();
   const ps=s.roofs.slice(start);
   for(const p of ps)p.indoor=p.fixed=true;
   const l=ps[0].l,r=ps.at(-1).r;
   s.rooms.push({l,r,y:ps[0].y,i:s.rooms.length})
 }
 function bridge(gap,y,len,kind='glide'){return span(gap,y,len,[],[],null,kind)}
 function step(gap,y,len,kind=''){return span(gap,y,len,[],[],null,kind)}
 let p;
 floor(-670,edge,0);
 if(s.stage===0){
   // A safe first try followed by the noodle shop's low canopy.
   p=step(108,0,1088);balcony(p,19);
   room(()=>{
     p=step(144,0,1590);beam(p,288,228,210);loft(634);
     span(129,-190,399,[],[207]);
     step(147,-32,346);
   });
   span(139,0,703,[[90,'wok'],[310,'wok']],[],null,'wall');
   bridge(394,-12,678);
   p=step(133,-68,1840);balcony(p,462,1);
   span(142,21,795,[[193,'lid'],[409,'wok']],[],null,'drum');
   span(128,-17,1124,[[610,'roll']]);savePoint();
   room(()=>{
     p=step(122,12,1392);beam(p,412);balcony(p,883);
     span(130,3,740,[[130,'wok'],[356,'wok']]);
     p=step(124,-36,1190);beam(p,196,211,195);
     loft(695,317,149);
   });
   span(165,-177,462,[],[226]);
   step(156,-38,443,'wall');
   bridge(423,-21,543);
   span(144,53,1184,[[605,'roll'],[851,'wok']]);
   span(127,-13,613,[[143,'lid']],[],null,'drum');
 }else if(s.stage===1){
   // A line of riverboats splits at the two piers.
   p=step(111,0,1195);balcony(p,19,2);
   span(136,19,1169,[[616,'roll']]);
   room(()=>{
     p=step(130,3,1370);beam(p,310,246,182);loft(660);
     step(110,-158,271);step(168,-18,428);
   });
   step(167,11,302,'drum');bridge(402,11,329);step(132,-47,306);
   p=step(107,-14,1870);balcony(p,520,1);
   span(142,2,1230,[[602,'roll']],[],null,'wall');
   bridge(377,13,594);savePoint();
   span(133,21,807,[[127,'lid'],[361,'wok']]);
   room(()=>{
     p=step(163,18,1789);beam(p,422,220,184);balcony(p,1012,2);
     span(165,-39,1193,[[681,'roll']],[],[276,622,151]);
   });
   step(113,-8,293);step(130,10,326);bridge(422,-8,291);
   p=step(128,24,1294);loft(575,337,161);
   step(145,-153,278);step(177,-7,253,'drum');
   span(143,2,1226,[[633,'roll'],[882,'wok']]);
 }else if(s.stage===2){
   // Ascending bamboo stacks, teahouse stairs and the descent.
   p=step(104,0,810);balcony(p,24);
   step(138,-129,326);step(135,-257,317,'wall');
   p=step(111,-364,1177);loft(534,328);
   room(()=>{
     p=step(127,-681,1545);beam(p,252,190,180);balcony(p,795,1);
     step(103,-792,365);step(127,-902,360);
   });
   span(137,-988,850,[[169,'lid'],[387,'lid']],[],null,'tower');
   bridge(373,-856,472);span(143,-694,891,[[176,'wok'],[404,'lid']]);
   step(144,-557,414,'drum');step(123,-635,504);savePoint();
   step(144,-748,425);
   room(()=>{
     p=step(126,-831,1445);beam(p,320,167,172);
     loft(610,319,139);
     span(109,-1059,884,[[152,'lid'],[410,'wok']]);
   });
   step(118,-921,347,'tower');
   bridge(436,-759,457);step(153,-617,322);
   p=step(136,-505,1576);balcony(p,515,2);
   step(110,-644,397);step(106,-765,297,'drum');
   span(116,-902,924,[[185,'lid'],[407,'wok']]);
 }else if(s.stage===3){
   // Train roofs, through the passenger cabins, over the station gantry.
   span(114,0,1172,[[654,'high']]);
   p=step(164,-34,1633);balcony(p,541,1);
   room(()=>{
     p=step(137,-17,1625);beam(p,341,246,177);loft(624,335,157);
     step(178,-148,354);step(131,-16,459);
   });
   span(421,-58,1244,[[660,'roll']],[],null,'glide');
   span(119,29,1171,[[682,'high']],[],[25,714,202]);
   span(140,0,746,[],[383],null,'drum');
   p=step(134,-28,1708);balcony(p,515,2);savePoint();
   span(130,31,1051,[[128,'lid'],[391,'wok'],[642,'wok']],[],null,'wall');
   bridge(429,7,495);
   room(()=>{
     span(131,6,1074,[[630,'high']]);
     p=step(151,34,1938);beam(p,335,231,172);balcony(p,1059,1);
     p=step(129,-3,1078);beam(p,470,244,191);
   });
   step(228,-61,338);step(138,-118,391);bridge(443,16,487);
   span(121,8,1589,[[617,'roll']]);loft(751,324,179);
   step(176,-155,411);span(163,0,1407,[[652,'high'],[924,'wok']]);
 }else{
   // Banquet halls split by the palace garden.
   p=step(110,0,968);balcony(p,24,2);
   span(155,-37,1116,[[664,'roll']]);
   room(()=>{
     p=step(124,12,1430);beam(p,302,231);loft(656,337,137);
     step(150,-185,390);span(143,-28,933,[[155,'lid'],[390,'wok']]);
   });
   step(127,-101,399,'wall');
   bridge(435,-18,369);
   span(156,-54,1105,[[636,'high']]);savePoint();
   p=step(129,-27,1701);balcony(p,440,1);
   span(136,-9,846,[],[371],null,'drum');
   room(()=>{
     span(162,21,1104,[[605,'roll']]);
     p=step(143,10,1668);beam(p,386,298,174);loft(745,325,173);
   });
   step(164,-146,456);step(123,7,512,'tower');
   bridge(405,19,561);
   span(115,-51,960,[[140,'wok'],[371,'lid'],[608,'wok']]);
   span(135,0,1261,[[660,'high']]);
   s.eggs.push({x:0,y:-254,i:4,tip:'duel',duel:true});
 }
 const end=span(139,base,1150);
 s.finish=end.l+252;
 // Coin trails mark a safe arc. A hat in reach at the end of the jump
 // gets its own trail. No targeting logic influences flight.
 function arc(x0,y0,x1,y1,peak,count=5){
   for(let j=1;j<=count;j++){
     const a=j/(count+1);
     coin(mix(x0,x1,a),mix(y0,y1,a)-39-4*a*(1-a)*peak);
   }
 }
 for(const j of s.jumps){
   const group=s.chefs.filter(e=>e.p===j.land),e=group[0];
   if(e?.gold&&e.x-j.edge<340){
     s.coinsList=s.coinsList.filter(c=>c.x<j.x||c.x>e.x+4);
     arc(e.mark,j.y,e.x,e.y-72,107,4);
     continue;
   }
   if(!e||e.gold||e.x-j.edge>353)continue;
   const start=s.stage===0&&j.land.i===1?0:j.x;
   s.coinsList=s.coinsList.filter(c=>c.x<j.x||c.x>j.land.l+72);
   arc(start,j.y,e.x,e.y-73,e.x-start<282?107:Math.max(115,224-j.rise*.52),5);
   for(let k=1;k<group.length;k++){
     const a=group[k-1],b=group[k];
     if(a.type==='lid'||s.decks.some(d=>d.l<b.x&&d.r>a.x&&d.y>=a.y-220))continue;
     arc(a.x,a.y-73,b.x,b.y-73,86,3);
   }
 }
 // Leave a clear silhouette around each collectible.
 const clear=e=>!s.eggs.some(q=>!q.duel&&hypot(q.x-e.x,q.y-e.y)<61);
 s.peppers=s.peppers.filter(clear);
 s.coinsList=s.coinsList.filter((c,i,all)=>clear(c)&&!s.peppers.some(p=>hypot(p.x-c.x,p.y-c.y)<58)
   &&!s.chefs.some(e=>hypot(e.x-c.x,e.y-32-c.y)<57)
   &&!s.decks.some(d=>c.x>d.l-15&&c.x<d.r+15&&c.y>d.y-27&&c.y<d.y+60)
   &&!all.slice(0,i).some(p=>hypot(c.x-p.x,c.y-p.y)<33));
}
function level(stage,bank={points:0,coins:0,kos:0,max:0},gear={}){
 const s={state:'ready',stage,age:0,x:0,y:0,vy:0,speed:speeds[stage],ground:true,leg:0,
   rooms:[],ceilings:[],prime:0,late:0,springX:0,springY:0,launches:0,
   glide:0,flap:0,canFloat:false,spent:false,airTime:0,
   hearts:3,inv:0,coyote:0,freeze:0,dive:false,held:false,lift:0,
   combo:0,lastHit:-10,boost:0,roofs:[],decks:[],chefs:[],coinsList:[],pots:[],jumps:[],peppers:[],
   heat:0,rush:0,perfects:0,spices:0,rushes:0,upper:false,shield:gear.egg||0,
   range:51+[0,48,92,138][gear.magnet||0],duration:2.9+(gear.fire||0),
   hurtAge:99,blocked:false,walls:[],drums:[],wall:null,wallLeap:null,pushes:0,quick:0,lastDrum:-1,queue:0,landed:0,exitRamp:null,slide:0,early:0,eggs:[],found:0,missiles:[],flag:null,checkpoint:null,deflect:0,shots:[],rebound:0,boss:null,lastFloor:null,fallFrom:0,rewind:0,
   ...bank,bank:{...bank}
 };
 course(s);s.lastFloor=s.roofs[0];return s;
}
function restoreGate(s,where,emit){
 if(where==='boss'){s.state='run';arena(s,emit);return}
 const {x,p}=s.flag;
 s.x=x;s.y=p.y;s.lastFloor=p;s.ground=true;s.state='run';s.checkpoint='gate';
 for(const e of s.chefs)if(e.x<x)e.dead=true;
 for(const c of [...s.coinsList,...s.peppers])if(c.x<x)c.taken=true;
}
function bankRun(s){return {points:s.points,coins:s.coins,kos:s.kos,max:s.max}}
function nearest(s){
 return s.chefs.find(e=>!e.dead&&e.x>s.x+14&&e.x-s.x<480&&s.y<=e.y+65);
}
function incomingHit(s,e){
 return e&&s.missiles.some(m=>e.x>m.x&&m.end>e.x&&abs(m.y-e.y)<90);
}
function onHighPath(s){
 return s.upper||s.decks.some(d=>s.x>=d.l-120&&s.x<d.r-25&&s.y<=d.y+2);
}
function playSpeed(s){return 1}
const hatHeight=e=>e.type==='boss'?108:e.type==='lid'?76:72;
const hatWidth=e=>e.type==='boss'?56:e.gold?55:39;
function phase(s,e){
 const d=e.x-s.x;
 if(e.recoil>0)return 'stunned';
 if(e.type==='boss')return e.charging?'strike':e.cue?'windup':e.mode==='flight'&&e.timer<.3?'strike':'guard';
 if(d<48||e.thrown)return 'strike';
 return d<(e.type==='high'||e.type==='roll'?500:134)?'windup':'guard';
}
// Each wall has two gripping sides. Launch velocity follows a parabola;
 // taps during the crossing never trigger an attack on the other side.
function slopeY(m,x){
 const u=clamp((x-m.lip)/(m.bottom-m.lip),0,1);
 return m.y-m.high*(1-u*u*(3-2*u));
}
// Each pad has a real contact face. The last arc takes the bird across
// the parapet. Everything, including the cues and the coins, uses these anchors.
function wallPad(m,i){
 const side=i%2?-1:1;
 const exit=i===m.count;
 return {x:exit?m.right+52:side===1?m.right-31:m.left+31,
         y:m.y-(exit?m.high+24:i*165),side};
}
function wallArc(m,i,t,y0=wallPad(m,i).y){
 const a=wallPad(m,i),b=wallPad(m,i+1);
 const height=i+1===m.count?58:41+Math.max(0,a.y-y0)*.26;
 return {x:mix(a.x,b.x,t),y:mix(y0,b.y,t)-4*height*t*(1-t),
   dy:b.y-y0-4*height*(1-2*t)};
}
function grip(s,m,side,emit,index=0){
 const a=wallPad(m,index);
 if(!index)s.quick=0;
 s.wall={m,side,index,wait:0,entryY:s.y,buffer:s.early>0};
 s.wallLeap=null;
 s.ground=s.upper=s.dive=false;
 s.vy=s.lift=s.coyote=s.queue=s.early=s.glide=s.flap=0;s.canFloat=false;
 s.x=a.x;s.y=Math.min(a.y,s.y);
 s.lastFloor=s.roofs[m.i];
 emit('grab',side);
}
function pushOff(s,emit){
 const w=s.wall,m=w.m,fast=w.wait<=.34;
 const duration=w.index===m.count-1?.52:.46;
 s.wallLeap={m,index:w.index,side:w.side,fromX:s.x,fromY:s.y,age:0,fast,duration};
 s.vy=wallArc(m,w.index,0,s.y).dy/duration;
 s.wall=null;s.pushes++;s.early=0;
 s.points+=fast?300:100;
 if(fast){s.coins+=2;s.quick++}
 emit('push',w);
}
function climb(s,dt,emit){
 if(s.wall){
   const w=s.wall;w.wait+=dt;
   // A high entry can settle gently against the first rail, never lose a step.
   if(!w.index&&w.entryY<w.m.y){
     const t=clamp(w.wait/.42,0,1);
     s.y=mix(w.entryY,w.m.y,t*t*(3-2*t));
   }
   if(w.buffer&&w.wait>=.09)pushOff(s,emit);
   return;
 }
 const leap=s.wallLeap,m=leap.m;
 leap.age+=dt;
 const t=Math.min(1,leap.age/leap.duration);
 const a=wallArc(m,leap.index,t,leap.fromY);
 s.x=a.x;s.y=a.y;s.vy=a.dy/leap.duration;
 if(t<1)return;
 if(leap.index+1===m.count){
   s.wallLeap=null;s.exitRamp=m;s.vy=130;s.boost=.16;s.coyote=s.early=0;
   emit('vault',m);
 }else grip(s,m,-leap.side,emit,leap.index+1);
}
// Rise, coast near the apex, then fan out the wings. A release always
// resumes gravity from the current velocity. Hold length decides range.
function liftOff(s,vy,boost=0){
 s.vy=vy;s.lift=boost;s.airTime=0;s.canFloat=true;
 s.ground=s.upper=s.spent=s.dive=false;
 s.glide=s.flap=s.landed=s.coyote=s.queue=0;
}
function jump(s,emit){
 liftOff(s,s.upper?-478:-610,s.upper?.16:.347);
 emit('jump');
}
function release(s){s.held=false;s.lift=0}
function dive(s,emit){
 if(s.state!=='run'||s.ground||s.wall||s.wallLeap||s.dive||s.freeze||s.rewind||s.early>0||s.hurtAge<.18)return;
 s.dive=true;s.canFloat=false;s.spent=true;s.flap=s.lift=s.queue=0;
 emit('dive');
}
function flutter(s,emit){
 if(s.spent||s.dive||s.rewind||s.hurtAge<.18)return;
 s.spent=true;s.canFloat=true;s.flap=.36;s.lift=0;
 emit('flutter');
}
function fly(s,dt){
 if(s.ground){s.vy=0;s.glide=0;s.flap=0;return}
 s.airTime+=dt;
 const wings=s.held&&s.canFloat&&s.vy>=-124&&!s.dive;
 const flap=s.flap>.20;
 const target=wings||s.flap>0?1:0;
 s.glide+= (target-s.glide)*(1-Math.exp(-dt*(target?13:8)));
 if(s.dive){
   // Down is a deliberate gesture. Even a dive takes time to turn around.
   s.vy=Math.min(704,s.vy+dt*(s.vy<0?4090:3220));
 }else if(flap){
   // Unfurl in a single controlled beat. Keep upward momentum off a stomp.
   if(s.vy>-94)s.vy+=(-94-s.vy)*(1-Math.exp(-dt*22));
   else s.vy+=dt*1020;
 }else{
   const lifting=s.held&&s.lift>0&&s.airTime>.08&&s.vy<0;
   const gravity=lifting?345:wings?(s.vy<0?538:363):1370-580*s.glide;
   const limit=wings?228:534;
   s.vy=s.vy>limit?s.vy+(limit-s.vy)*(1-Math.exp(-dt*9)):Math.min(limit,s.vy+gravity*dt);
 }
 s.flap=Math.max(0,s.flap-dt);s.lift=Math.max(0,s.lift-dt);
 s.y+=dt*s.vy;
}
// A second press belongs to the hat only close to actual contact.
function bounceTarget(s){
 if(s.ground||s.dive||s.wall||s.wallLeap||s.vy<-48)return;
 return s.chefs.find(e=>e.gold&&!e.dead&&e.x-s.x>=-48&&e.x-s.x<s.speed*.24+48&&
    s.y<=e.y-69&&s.y>=e.y-197);
}
function launch9(s,emit){
 // Preserve the arc when the press comes just after the squash.
 const gain=clamp(s.springY-s.y,0,100);
 liftOff(s,-Math.sqrt(932*932-2*1370*gain));
 s.prime=s.late=0;s.rebound=.42;s.points+=300;s.launches++;
 emit('spring');
}
function press(s,emit){
 if(!s.held&&s.state==='run'&&s.late>0){s.held=true;launch9(s,emit);return}

 // Ignored presses can't turn a released dive back into a held one.
 if(s.held||s.dive||s.freeze>0||s.rewind>0)return;
 if(s.state!=='ready'&&s.state!=='run')return;
 s.held=true;
 if(s.state==='ready'){
   s.state='run';
   if(!s.boss&&!s.lesson)jump(s,emit);
   return;
 }
 if(s.wall){
   // Even an early input gets a few frames of visible contact.
   if(s.wall.wait<.09)s.wall.buffer=true;
   else pushOff(s,emit);
   return;
 }
 if(s.wallLeap){
   const l=s.wallLeap;
   if(l.index+1<l.m.count&&l.age>l.duration-.205)s.early=.24;
   return;
 }
 const approach=s.walls.find(m=>s.x>=m.right-111&&s.x<m.right-31&&s.y>m.y-m.high);
 if(approach&&!s.exitRamp){s.early=.3;return}
 if(s.ground||s.coyote>0){jump(s,emit);return}
 if(bounceTarget(s)){s.prime=.344;s.lift=0;s.canFloat=false;return}
 // A tap a fraction before landing should jump on the next step.
 if(s.vy>0&&!s.drums.some(z=>z.i!==s.lastDrum&&abs(z.x-s.x)<96)){
   const d=s.vy*.096+5;
   const close=p=>s.x>=p.l-10&&s.x<p.r-5&&p.y-s.y>0&&p.y-s.y<d;
   if(s.decks.some(close)||s.roofs.some(close)){
     s.queue=.115;return;
   }
 }
 if(s.spent){s.held=false;return}
 flutter(s,emit);
}
function heat(s,emit){
 if(s.rush>0){s.rush=Math.min(s.duration,s.rush+.39);return}
 if(++s.heat===3){s.heat=0;s.rush=s.duration;s.rushes++;emit('rush')}
}
function finish(s,emit){
 s.state='clear';s.points+=s.hearts*300;emit('clear');
}
function hit(s,e,emit,kind=''){
 if(e.dead)return;
 const center=abs(s.x-e.x)<=21;
 const perfect=!!kind||center;
 const high=!kind&&!s.boss&&!e.gold&&s.held;
 e.finisher=kind||(e.type==='lid'&&high?'launch':high?'rise':s.dive?'dive':'stomp');
 s.combo=s.age-s.lastHit<1.55?s.combo+1:1;
 s.lastHit=s.age;s.kos++;s.max=Math.max(s.max,s.combo);
 s.points+=(250*Math.min(6,s.combo)+(perfect?300:0)+(kind||s.dive?200:0))*(s.rush>0?2:1);
 e.dead=true;e.perfect=perfect;
 if(!kind){
   s.y=e.y-hatHeight(e);
   liftOff(s,s.boss?-487:high?-671:-513);
   s.freeze=s.boss?.057:.022;s.boost=.11;s.rebound=.39;
   if(e.gold){
     s.springX=s.x;s.springY=s.y;
     s.late=.168;s.freeze=.065;
     if(s.prime>0)launch9(s,emit);
   }
   if(e.type==='lid'&&high)s.missiles.push({x:e.x+29,y:e.y-35,vx:875,type:'lid',end:e.p.r,hits:0});
 }
 if(perfect){s.perfects++;s.coins+=2}
 if(s.boss){
   e.hp--;e.dead=!e.hp;s.coins+=8;s.points+=1000;
   if(e.hp)nextRound(s,true);
 }
 emit('hit',e);
 if(perfect)heat(s,emit);
 if(s.boss&&e.dead){cueMode(e,'beaten');s.shots=[];finish(s,emit)}
}
function hurt(s,where,emit){
 if(s.lesson){s.state='lost';s.hurtAge=0;s.cause=where;emit('miss');return}
 if(s.inv>0&&where!=='fall'&&where!=='loft')return;
 s.late=s.prime=0;s.dive=s.canFloat=false;s.flap=s.glide=s.lift=s.boost=s.coyote=s.rebound=s.queue=0;s.upper=false;s.combo=0;
 // A collision that also knocks the bird off a ledge costs one heart.
 const tumble=s.inv>0&&(where==='fall'||where==='loft')&&s.cause!=='fall';
 const block=s.shield>0;
 if(!tumble){
   if(block)s.shield--;else s.hearts--;
   s.inv=1.25;s.freeze=.098;s.hurtAge=0;s.blocked=block;
   emit(block?'block':'hurt',where);
 }
 s.early=0;s.cause=where;
 if(s.hearts<=0){s.state='lost';return}
 if(s.boss){s.ground=false;s.vy=-289;nextRound(s,false);return}
 if(where==='fall'||where==='loft'){
   const p=s.lastFloor;
   // Recover before the missed jump, so sacrificing a heart cannot bypass a big gap.
   s.rewind=.32;s.backX=s.x;s.backY=s.y;s.safeX=Math.max(p.l+28,p.r-190);
   if(p.lift){
     const e=s.chefs[p.lift-1];e.dead=false;e.finisher=undefined;
     s.safeX=e.mark-298;s.cause='loft';s.held=false;
   }
   s.inv=1.19;s.vy=0;s.shots=[];
 }else s.vy=-419;
 s.ground=false;
}
// Each tell, projectile and recovery gets its own beat. The runner always
// uses course physics, including through the bounce off the crown.
function cueMode(b,mode,cue=null){
 b.mode=mode;b.timer=0;b.cue=cue;b.charging=mode==='charge'||mode==='skid';
}
function nextRound(s,hit){
 const b=s.boss;
 cueMode(b,'retreat');
 b.clock=b.launched=0;b.recoil=.95;b.wasHit=hit;b.from=b.x;b.fromY=b.y;
 s.shots.length=0;s.missiles.length=0;
}
function spawn(s,e,type){
 s.shots.push({type,owner:e,x:e.x-33,y:e.y-(type==='high'?(s.boss?133:45):24),loft:type==='high'&&!s.boss?76:0,
   vx:s.boss?(type==='roll'?-292:-333):type==='high'?-317:-162});
}
const menus8=[['roll'],['high','roll'],['roll','high','roll']];
function duel(s,dt,emit){
 const b=s.boss,order=menus8[3-b.hp];
 b.clock+=dt;b.timer+=dt;b.belt+=dt*132;
 const t=b.timer;
 if(b.mode==='retreat'){
   const f=Math.min(1,t/.95);
   b.recoil=Math.max(0,.95-t);
   b.x=mix(b.from,354,1-(1-f)**2.6);
   b.y=mix(b.fromY,0,f)-(b.wasHit?82:24)*4*f*(1-f);
   if(f===1){b.y=0;b.x=354;cueMode(b,'wait')}
 }else if(b.mode==='wait'){
   if(t>.46&&s.ground&&s.inv<=.18)cueMode(b,'tell',order[0]);
 }else if(b.mode==='tell'){
   if(t>=.73){
     spawn(s,b,order[b.launched++]);cueMode(b,'flight');emit('toss',b);
   }
 }else if(b.mode==='flight'){
   // Finish the toss before showing a different instruction. Even a full
   // glide has time to settle before the next attack.
   if(t>1.33&&s.ground){
     if(b.launched<order.length)cueMode(b,'tell',order[b.launched]);
     else cueMode(b,'brace','charge');
   }
 }else if(b.mode==='brace'){
   b.x=354+27*Math.sin(Math.min(1,t/.55)*PI/2);
   if(t>.60){cueMode(b,'charge');emit('charge',b)}
 }else if(b.mode==='charge'){
   // The chef plants his feet at the end of the rush and needs time to
   // reverse. Waiting in the air no longer phases through an opponent.
   b.x=381-359*clamp((t/.735)*1.38-.38*(t/.735)**2,0,1);
   if(t>=.735){cueMode(b,'skid');emit('skid',b)}
 }else if(b.mode==='skid'){
   const u=clamp(t/.14,0,1);
   b.x=22*(1-u)*(1-u);
   if(t>2.15)nextRound(s,false);
 }
}
function setBoats(s){
 for(const p of s.roofs){
   const old=p.y;
   p.y=p.home+(p.fixed||s.walls.some(w=>w.i===p.i)||s.drums.some(w=>w.i===p.i)||s.pots.some(o=>o.p===p)?0:11*sin(s.age*2.6+p.i*2.1));
   if(s.ground&&!s.upper&&!s.exitRamp&&s.lastFloor===p)s.y+=p.y-old;
 }
 for(const e of s.chefs)e.y=e.p.y;
}
function advance(s,dt,emit){
 if(s.state!=='run')return;
 if(s.freeze>0){s.freeze=Math.max(0,s.freeze-dt);return}
 s.age+=dt;s.hurtAge+=dt;s.late=Math.max(0,s.late-dt);s.prime=Math.max(0,s.prime-dt);s.landed=Math.max(0,s.landed-dt);s.early=Math.max(0,s.early-dt);s.queue=Math.max(0,s.queue-dt);s.deflect=Math.max(0,s.deflect-dt);s.inv=Math.max(0,s.inv-dt);s.boost=Math.max(0,s.boost-dt);
 s.rush=Math.max(0,s.rush-dt);s.coyote=Math.max(0,s.coyote-dt);s.rebound=Math.max(0,s.rebound-dt);
 if(s.stage===1)setBoats(s);
 if(s.rewind>0){
   s.rewind=Math.max(0,s.rewind-dt);
   const t=1-s.rewind/.32;
   s.x=mix(s.backX,s.safeX,t);s.y=mix(s.backY,s.lastFloor.y,t)-135*sin(PI*t);
   s.ground=!s.rewind;return;
 }
 if(s.boss)duel(s,dt,emit);
 for(const e of s.chefs){
   if(e.dead||e.thrown||e.x<s.x)continue;
   if((e.type==='roll'||e.type==='high')&&e.x-s.x<=436){
     e.thrown=true;spawn(s,e,e.type);
   }
 }
 const prev=s.y,oldX=s.x,diving=s.dive;
 if(s.wall||s.wallLeap){
   climb(s,dt,emit);
 }else{
   const ramp=s.exitRamp;
   const rolling=ramp&&s.x>ramp.lip&&s.x<ramp.bottom;
   s.slide=mix(s.slide,rolling&&s.ground?1:0,1-Math.exp(-dt*13));
   s.x+=dt*s.speed*(1+s.slide*.34);
   s.leg+=dt*(s.rush?22:17.8);
   fly(s,dt);
   const canLand=p=>s.x>=p.l-14&&s.x<=p.r+10&&prev<=p.y+2&&s.y>=p.y&&s.vy>=0;
   let landing=s.decks.find(canLand)||s.roofs.find(canLand);
   if(ramp){
     const line=slopeY(ramp,s.x);
     if(s.x>ramp.bottom){s.exitRamp=null;}
     else if(s.ground||s.vy>=0&&s.y>=line){
       landing={y:line,deck:true};
     }
   }
   if(landing){
     if(!s.ground){s.landed=.14;emit('land',landing)}
     s.y=landing.y;s.vy=s.glide=s.flap=0;s.ground=true;s.canFloat=false;s.dive=false;s.upper=!!landing.deck&&!ramp;s.lift=0;
     s.lastFloor=landing.deck?s.roofs.find(p=>p.l<=s.x&&s.x<=p.r)||s.lastFloor:landing;
     if(s.queue>0)jump(s,emit);
   }else if(s.ground){s.ground=false;s.coyote=.104}
   for(const m of s.walls){
     if(oldX<m.right-31&&s.x>=m.right-31&&s.y>m.y-m.high){
       s.y=Math.min(m.y,s.y);
       grip(s,m,1,emit);
       break;
     }
   }
   for(const z of s.drums){
     if(z.i===s.lastDrum||abs(s.x-z.x)>54||s.vy<0||s.y<z.y-16||s.y>z.y+26)continue;
     const strong=diving||s.held;
     s.y=z.y-15;liftOff(s,strong?-934:-776);s.lastDrum=z.i;
     s.lift=s.coyote=s.queue=0;s.rebound=.42;s.landed=0;s.points+=strong?400:100;emit('drum',{z,strong});
   }
 }
 if(s.state!=='run')return;
 for(const bar of s.ceilings){
   if(s.x<bar.l-19||s.x>bar.r+20)continue;
   const bottom=bar.y+44+60;
   if(s.y<bottom){
     if(!s.inv)hurt(s,'beam',emit);
     s.y=bottom;s.vy=76;s.lift=s.flap=s.glide=0;s.canFloat=false;s.ground=false;
   }
 }
 for(const c of s.coinsList){
   if(c.taken||abs(c.x-s.x)>s.range)continue;
   const dist=hypot(c.x-s.x,c.y-s.y+35);
   if(dist<51){
    c.taken=true;s.coins+=s.rush?2:1;s.points+=s.rush?100:50;emit('coin',c);
   }else if(dist<s.range){
     const k=dt*955/dist;c.x+=(s.x-c.x)*k;c.y+=(s.y-35-c.y)*k;
   }
 }
 for(const p of s.peppers)if(!p.taken&&hypot(p.x-s.x,p.y-s.y+35)<52){
   p.taken=true;s.points+=200;s.spices++;emit('pepper',p);heat(s,emit);
 }
 for(const item of s.eggs){
   if(!!item.duel!==!!s.boss||item.taken||abs(item.x-s.x)>50)continue;
   if(hypot(item.x-s.x,item.y-s.y+35)<49){
     item.taken=true;s.found|=1<<item.i;
     s.points+=900;s.coins+=5;emit('egg',item);
   }
 }
 if(!s.boss&&s.flag&&!s.checkpoint&&s.x>=s.flag.x){
   s.checkpoint='gate';emit('gate');
 }
 if(!s.boss&&s.x>=s.finish){
   if(s.stage===4)arena(s,emit);
   else finish(s,emit);
   return;
 }
 for(const m of s.missiles){
   m.x+=dt*m.vx;
   for(const e of s.chefs){
     if(e.dead||abs(e.x-m.x)>37||e.x>m.end||abs(e.y-m.y)>96)continue;
     hit(s,e,emit,m.type==='roll'?'return':'spin');m.hits++;
   }
 }
 s.missiles=s.missiles.filter(m=>m.x<m.end&&m.hits<1);
 const next=s.roofs[s.lastFloor.i+1];
 if(next?.loft&&s.x+26>=next.l&&s.y>next.y+4&&!s.rewind){
   hurt(s,'loft',emit);return;
 }
 if(!s.boss&&!s.wall&&!s.wallLeap&&s.y>Math.max(s.lastFloor.y,next?.y||0)+107){hurt(s,'fall',emit);return}
 for(const v of s.shots){
   v.x+=v.vx*dt;
   if(v.loft){const dy=Math.min(v.loft,dt*458);v.loft-=dy;v.y-=dy}
   if(!s.boss&&v.type==='roll'&&s.vy>0&&abs(v.x-s.x)<35&&prev<=v.y-14&&s.y>=v.y-18){
     s.missiles.push({x:v.x,y:v.y,vx:854,type:'roll',end:v.owner.p.r,hits:0});
     v.x=-1000;s.deflect=.18;s.dive=false;s.freeze=.037;
     liftOff(s,-418);emit('return');continue;
   }
   if(!s.inv&&abs(v.x-s.x)<32&&abs(v.y-s.y+34)<43&&!(!s.boss&&s.vy>0&&v.type==='roll'&&s.y<=v.y-17)){
     hurt(s,v.type,emit);return
   }
 }
 s.shots=s.shots.filter(v=>v.x>s.x-200);
 for(const e of s.chefs){
   if(e.dead||s.boss&&!e.charging)continue;
   const d=e.x-s.x,r=hatWidth(e),top=e.y-hatHeight(e);
   if(abs(d)>r)continue;
   if(!s.ground&&s.vy>=0&&prev<=top+3&&s.y>=top){
     if(e.type==='lid'&&!s.dive&&!s.held){
       // A glancing hop clears the guard. A held stomp or a deliberate dive frees the shield.
       s.y=top;liftOff(s,-438);s.combo=0;s.freeze=.036;
       emit('guard',e);
     }else hit(s,e,emit);
     break;
   }
   if(!s.inv&&abs(d)<(s.boss?37:r-3)&&s.y>top+3&&s.y<e.y+38){hurt(s,e.required?'loft':e.type,emit);break}
 }
 for(const p of s.pots)if(!p.broken&&abs(p.x-s.x)<43&&s.y>p.y-49&&s.y<p.y+25){
    if(!s.inv)hurt(s,'hot',emit);
 }
}
