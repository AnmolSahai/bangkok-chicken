const PI=Math.PI, GRIP=.05, {sin,cos,hypot,abs,atan2}=Math;
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h));
const mix=(a,b,x)=>a+(b-a)*x;
const STEP=1/150;
// Leg phase per unit travelled. A planted foot moves exactly with the roof.
const STRIDE=.052;
const streets=['Market roofs','Canal dash','Jungle climb','Night express','Chef showdown'];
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
  boss,rooms:[],ceilings:[],prime:0,late:0,canFloat:false,glide:0,spent:false,flap:0,queue:0,early:0,landed:0,rebound:0,hurtAge:99,blocked:false,wall:null,vault:null,mantle:null,kick:null,dir:1,turn:0,duck:0,blocks:[],vents:[],faces:[],floors:[],splits:[],ribbons:[],zips:[],gusts:[],zaps:[],belts:[],zip:null,unzip:0,dash:0,perch:-1,exitRamp:null,slide:0,roofs:[p],chefs:[boss],lastFloor:p,peppers:[],jumps:[],pots:[],coinsList:[],shots:[],decks:[],
  walls:[],drums:[],missiles:[],lift:0,coyote:0,slam:0,pend:0,fresh:false,dive:false,rush:0,boost:0,freeze:.51,inv:0,heat:0,checkpoint:'boss'});
 emit('arena');
}
const GAPS=['levels','cloth','stones','zip','rope','dragon','gust','planks','lift','lanterns','croc'];
// Split levels. Downstairs is DROP below the street, the walkway RISE above it.
// Rise sits between a tap and a hold, so the button alone picks the floor:
// hold for the top, tap to stay on the street, do nothing and drop downstairs.
const DROP=250,RISE=178,SLAB=26,WELL=150;
function course(s){
 let edge=105,base=0;
 // Height gained or lost on split levels so far. The scripts below give every
 // roof as if the whole stage were on one level.
 let sea=0;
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
   const act=Math.max(0,s.acts.length-1),tint=districts[s.stage][act].tint;
   const p={l,r,y,home:y,style,kind:i%4===3?(tint+1)%3:tint,i,act};
   // Stilts and stacked cargo stand on the river bed. Only boats bob.
   if(s.stage===1&&(act===1||act===2))p.fixed=true;
   s.roofs.push(p);return p;
 }
 function fighter(p,dx,type){
   const e={x:p.l+dx,y:p.y,n:s.chefs.length,type,p,dead:false};
   s.chefs.push(e);return e;
 }
 function span(gap,y,len,cast=[],items=[],deck=null,kind=''){
   if(kind!=='loft')y+=sea;
   // On these crossings the flat middle of the trail asks for a sustained glide.
   const crossing=kind==='glide',via=GAPS.includes(kind)?kind:'';
   const l=edge+gap,p=floor(l,l+len,y),rise=base-y;
   const big=!via&&(gap>200||rise>=102);
   const takeoff=edge-(big?57:78),center=(edge+l)/2;
   s.jumps.push({x:takeoff,edge,y:base,crossing,high:big,rise,land:p,via,alt:deck&&deck[0]<35});
   if(kind==='loft'||via){}else if(crossing){
     for(const [t,h] of [[.12,136],[.23,214],[.34,260],[.46,267],[.58,253],[.70,217],[.82,166],[.94,107]]){
       coin(mix(takeoff,l+46,t),base-h-Math.max(0,rise)*t*t*.66);
     }
   }else for(let i=1;i<=5;i++){
     const a=i/6;
     coin(mix(takeoff,l+72,a),mix(base,y,a)-43-(big?(rise>=100?135:187):103)*4*a*(1-a));
   }
   if(via){}
   else if(!big&&rise<=38&&!deck&&p.i%2===1)spice(center+5,base-267);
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
     // A shaft is just two faces close together. The left one hangs clear of
     // the roof, so the bird runs in underneath and climbs however it likes.
     const tall=kind==='tower';
     const high=tall?432:304,shaft=tall?186:168+(p.i%3)*14;
     const left=p.r+235,right=left+shaft,lip=right+212,bottom=lip+(tall?540:412);
     const m={i:p.i,y,left,right,lip,bottom,high,tall};
     m.face={y:y-high,b:y,p};
     s.walls.push(m);
     s.blocks.push({l:left-60,r:left,y:y-high-150,b:y-132,p,kind:'column',grab:58,n:s.blocks.length});
     for(let n=0;n<4;n++)coin(left-130+n*48,y-37);
     for(let n=0;n<(tall?6:4);n++)coin(left+shaft/2+(n%2?34:-34),y-86-n*62);
     spice(right+91,y-high-75);
     for(let j=0;j<=(tall?13:9);j++){
       const x=mix(lip,bottom,j/(tall?13:9));
       coin(x,slopeY(m,x)-36);
     }
     p.r=bottom+240;
   }else if(kind==='drum'){
     const x=p.r+151;
     s.drums.push({x,y,i:p.i});
     const tier={l:x+143,r:x+367,y:y-289,perch:true,deck:true};
     s.decks.push(tier);
     for(let j=1;j<5;j++)coin(x+j*60,y-36-223*(1-(j/4-1)**2));
     for(let j=0;j<4;j++)coin(x+167+j*43,y-332);
     spice(x+334,y-342);
     p.r=x+Math.round(367+1.15*s.speed);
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
   // The hat is the quick way up. A hanging sign makes the gap a shaft, so a
   // plain bounce and a couple of wall kicks get there too.
   s.blocks.push({l:e.x-84,r:e.x-28,y:next.y-26,b:p.y-236,p,kind:'sign',grab:58,n:s.blocks.length});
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
   s.ceilings.push({l,r,y:p.y-clearance-44,b:p.y-clearance,ceiling:true,p});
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
 function step(gap,y,len,kind=''){return span(gap,y,len,[],[],null,kind)}
 // A new district begins halfway over the next gap.
 function act(){s.acts.push({l:s.acts.length?edge+60:-1e9,i:s.acts.length})}
 // Gaps with something in them. Each is a set piece built around one part,
 // from the last edge to the next roof. `egg` asks for the harder line.
 function cross(kind,gap,y,len,egg_=false){
   // Hops are spaced by how far one really carries: about a second of running
   // from a tap, three quarters of one off a lantern.
   const v=s.speed,hops=kind==='stones'?[.92,1,.8]:kind==='lanterns'?[.88,.75,.58]:null;
   let n=0;
   if(hops){n=Math.max(1,Math.round((gap/v-hops[0]-hops[2])/hops[1])+1);gap=Math.round(v*(hops[0]+hops[1]*(n-1)+hops[2]))}
   const at=k=>l+v*(hops[0]+hops[1]*k);
   const l=edge,b=base,r=l+gap,ry=y+sea,prev=s.roofs.at(-1);
   prev.fixed=true;
   const nest=(x,yy,tip)=>s.eggs.push({x,y:yy,i:s.eggs.length,tip});
   const deck=(x,w,yy,gad,more)=>{const d={l:x-w/2,r:x+w/2,y:yy,deck:true,floor:true,gad,live:!!more?.live,...more};s.decks.push(d);return d};
   const foe=(type,x,yy,more)=>s.chefs.push({x,y:yy,n:s.chefs.length,type,p:prev,dead:false,...more});
   const next=span(gap,y,len,[],[],null,kind);
   next.fixed=true;
   const along=(n,f)=>{for(let k=0;k<n;k++)f(k,(k+.5)/n)};
   if(kind==='cloth'){
     // Awnings a bounce apart. Letting go keeps the rhythm, holding soars.
     const n=Math.max(1,Math.round(gap/s.speed/.9)-1),step=(gap+20)/(n+1);
     along(n,k=>{const x=l+step*(k+1)-12,yy=mix(b,ry,(k+1)/(n+1))+4;deck(x,156,yy,'cloth',{live:true});
       for(let j=0;j<4;j++)coin(x+50+j*42,yy-120-[0,26,26,0][j]);
       if(k%2)spice(x+step*.55,yy-262)});
     if(egg_)nest(l+step*1.62,mix(b,ry,.4)-312,'cloth');
   }else if(kind==='stones'){
     // Barrels, lily pads or rocks: a hop apart, two if you hold.
     const step=v*hops[1];
     along(n,k=>{const x=at(k),yy=mix(b,ry,(k+1)/(n+1))+6;deck(x,160,yy,'stone',{k});
       for(let j=0;j<3;j++)coin(x+step*(.32+.18*j),yy-128-[0,20,0][j])});
     if(egg_)nest(at(0)+step*.55,mix(b,ry,.5)-246,'stones');
   }else if(kind==='zip'){
     const z={x0:l-120,y0:b-172,x1:r+70,y1:ry-176};s.zips.push(z);
     for(let x=l+20;x<r-20;x+=54)coin(x,zipY(z,x)+HANG-34);
     if(egg_){const x=mix(l,r,.62);nest(x,zipY(z,x)-96,'zip')}
   }else if(kind==='rope'||kind==='dragon'){
     const q={kind,l:l-4,r:r+30,y0:b,y1:ry,sag:Math.min(74,gap*.1),lift:kind==='dragon'?84:0,wave:kind==='dragon'?27:0};
     s.ribbons.push(q);
     for(let x=l+70;x<r-40;x+=58)coin(x,ribbonY(q,x,0)-(kind==='dragon'?74:44));
     if(kind==='rope')for(const u of egg_?[.3,.62]:[.5]){const x=mix(l,r,u);foe('monkey',x,ribbonY(q,x,0),{hop:118,beat:.92,phase:u,p:{y:ribbonY(q,x,0),l,r,i:prev.i}})}
     else for(const u of [.36,.66]){const x=mix(l,r,u);foe('lantern',x,b-235,{fly:235,p:{y:b,l,r,i:prev.i}})}
     if(egg_)nest(mix(l,r,.5),b-(kind==='dragon'?352:268),kind);
   }else if(kind==='gust'){
     const g={l:l+60,r:r-70,y:Math.max(b,ry)+230,top:Math.min(b,ry)-250};s.gusts.push(g);
     for(let j=0;j<9;j++){const u=(j+.5)/9;coin(mix(l+20,r-20,u),mix(b,ry,u)-70-190*sin(PI*Math.min(1,u*1.1)))}
     if(egg_)nest(mix(l,r,.56),g.top-46,'gust');
   }else if(kind==='planks'){
     // Rotten boards with holes. They hold for a step and no longer.
     const n=Math.round(gap/66),w=gap/n,holes=gap>700?[Math.round(n*.3),Math.round(n*.3)+1,Math.round(n*.76)]:[Math.round(n*.5),Math.round(n*.5)+1];
     for(let k=0;k<n;k++){const x=l+w*(k+.5),yy=mix(b,ry,(k+.5)/n);
       if(holes.includes(k)){if(k!==holes[0]&&k!==holes[2])continue;for(let j=-1;j<=1;j++)coin(x+w*.5+j*46,yy-140+Math.abs(j)*18);continue}
       deck(x,w-3,yy,'plank',{live:true});if(k%2)coin(x,yy-42)}
     if(egg_)nest(l+w*(holes.at(-1)+2.6),mix(b,ry,.8)-226,'planks');
   }else if(kind==='lift'){
     // Pallets on chains. Up is the good way, down still gets you there.
     const n=Math.max(1,Math.round(gap/(s.speed*.95))-1),step=gap/(n+1);
     along(n,k=>{const x=l+step*(k+1),base_=mix(b,ry,(k+1)/(n+1))+24;
       const d=deck(x,150,base_,'lift',{live:true,base:base_,rise:104,rate:2.1,phase:k*PI});
       coin(x-30,base_-170);coin(x+16,base_-186);coin(x+62,base_-170)});
     if(egg_)nest(l+step*1.55,mix(b,ry,.4)-300,'lift');
   }else if(kind==='lanterns'){
     // One bounce each. Nothing underneath.
     const step=v*hops[1];
     along(n,k=>{const x=at(k),h=20+(k%2)*24;foe('lantern',x,b,{fly:h,p:{y:mix(b,ry,(k+1)/(n+1)),l,r,i:prev.i}});
       for(let j=0;j<3;j++)coin(x+step*(.3+.2*j),mix(b,ry,(k+1)/(n+1))-h-140-[0,16,0][j])});
     if(egg_)nest(l+step*1.5,mix(b,ry,.4)-262,'lanterns');
   }else if(kind==='croc'){
     foe('croc',(l+r)/2,b+175,{fly:1,phase:(prev.i*.37)%1,p:{y:mix(b,ry,.5),l,r,i:prev.i}});
     for(let j=0;j<4;j++)coin(mix(l,r,.05+.3*j),mix(b,ry,.5)-156-[0,20,20,0][j]);
   }
   return next;
 }
 // Floors stacked over one another. `cellar` goes down and comes back up,
 // `down` carries on from the lower floor, `up` from the walkway.
 function split(kind,gap,len,{theme='kitchen',egg:nest='',top=true,hole=kind==='cellar'&&gap>1420}={}){
   const l=edge,b=base,r=l+gap,prev=s.roofs.at(-1),v=s.speed,flat=kind==='up';
   prev.fixed=true;sea+=kind==='down'?DROP:flat?-RISE:0;
   const low=b+DROP,high=b-RISE,next=span(gap,(kind==='down'?low:flat?high:b)-sea,len,[],[],null,'levels');
   next.fixed=true;
   const q={l,r,y:b,low:flat?null:low,high:top||flat?high:null,kind,theme,act:prev.act,i:prev.i,holes:[]};s.splits.push(q);
   const lay=(a,z,y,role,free,more)=>{const f={l:a,r:z,y,home:y,i:prev.i,act:prev.act,deck:true,floor:true,fixed:true,role,free,theme,...more};s.floors.push(f);return f};
   const slab=(a,z,free)=>s.ceilings.push(lay(a,z,b,'street',free,{b:b+SLAB,ceiling:true,p:prev,cap:q.high===null?0:150}));
   const stairs=(end,from,n,rise,p)=>{for(let j=0;j<n;j++)s.blocks.push({l:end-64*(n-j),r:end-64*(n-j-1),y:from-rise*(j+1),b:from,p,kind:'step',stair:true,n:s.blocks.length})};
   const eggAt=(x,y)=>s.eggs.push({x,y,i:s.eggs.length,tip:'levels'});
   // The street. Its first few paces are missing unless the way is up.
   const a=flat?l:l+WELL,z=kind==='cellar'?r-94:kind==='down'?r-150:r;
   if(hole){
     const h=Math.round(mix(a,z,.52));q.holes.push([h,h+200]);
     slab(a,h,[a+.42*v,h-.3*v]);slab(h+200,z,[h+200+.42*v,z-.3*v]);
     // A cloth under the hole throws a bird that holds back up to the street.
     s.decks.push({l:h-25,r:h+105,y:low-44,deck:true,floor:true,live:true,gad:'cloth',stall:44});
     for(let j=0;j<4;j++)coin(h+70+j*14,low-120-j*62);
   }else slab(a,z,[a+(flat?.3:.42)*v,z-(flat?192+.35*v:.3*v)]);
   if(flat)stairs(r,b,3,RISE/4,s.floors.at(-1));
   // Downstairs. The stairs back up are climbed without a tap.
   if(!flat){
     const out=kind==='cellar'?256:0,d=lay(l+2,r,low,'low',[l+1.02*v,r-out-(out?.4:.1)*v],{clear:DROP-SLAB});
     if(hole)d.free=[[l+1.02*v,q.holes[0][0]-.35*v],[q.holes[0][0]+.75*v,r-out-.4*v]];
     s.decks.push(d);if(out)stairs(r,low,4,DROP/5,d);
     for(const t of [.2,.31,.42,.53])coin(l+t*v,b+PULL/2*t*t-34);
     if(nest==='low')eggAt(r-out-.62*v,low-142);
   }
   if(q.high!==null){
     // The walkway, broken once when there is room. The street is below.
     const u=l+(flat?190:210),w=flat?r:r-120,cut=w-u>1000?Math.round(mix(u,w,.56)):0;
     const up=cut?[[u,cut],[cut+150,w]]:[[u,w]];
     up.forEach(([c,e],k)=>{const d=lay(c,e,high,'high',[c+(k?.42:.8)*v,e-(flat&&e===w?.1:.35)*v],{clear:1e3});s.decks.push(d)});
     for(const [dx,h] of [[0,96],[62,170],[128,224],[198,250],[270,248]])coin(l-40+dx,b-h);
     if(cut)for(let j=-1;j<=1;j++)coin(cut+75+j*48,high-150+abs(j)*20);
     for(const [c,e] of up)for(let x=c+230;x<e-60;x+=152)coin(x,high-44);
     if(nest==='high')eggAt(w-.55*v,high-138);
   }
   return next;
 }
 let p;
 act();
 floor(-670,edge,0);
 if(s.stage===0){
   // Morning market: one gold hat, then the noodle shop.
   p=step(108,0,1088);balcony(p,19);
   split('up',1080,420,{theme:'market'});
   room(()=>{
     p=step(144,0,1590);beam(p,288,228,210);loft(634);
     span(129,-190,500,[],[330]);
     step(147,-32,346);
   });
   // Khao San Road: down the street from awning to awning.
   act();
   cross('cloth',560,40,560);
   split('cellar',1540,420,{theme:'kitchen',egg:'low'});
   span(139,-24,703,[[90,'wok'],[310,'wok']],[],null,'wall');
   cross('cloth',830,-70,640);
   split('down',1180,860,{theme:'kitchen'});savePoint();
   // Golden Mount: up the temple steps and off on the kite lines.
   act();
   step(138,-104,470);
   cross('zip',760,-60,560);
   split('cellar',1200,520,{theme:'cave'});
   step(136,-150,700);
   cross('zip',980,-20,560);
   span(142,41,795,[[193,'lid'],[409,'wok']],[],null,'drum');
   // Night market: helmets, hot woks and the last kitchen.
   act();
   split('up',1120,480,{theme:'market'});
   room(()=>{
     step(122,12,1240);
     p=step(124,-36,1190);beam(p,196,211,195);
     loft(695,317,149);
   });
   span(165,-177,540,[],[350]);
   split('down',1320,480,{theme:'kitchen',egg:'high'});
   cross('cloth',560,-120,760);
   span(144,-40,1184,[[605,'roll'],[851,'wok']]);
 }else if(s.stage===1){
   // Floating market: boats, and barrels where a boat is missing.
   p=step(111,0,1195);balcony(p,19,2);
   cross('stones',560,8,560);
   split('up',1040,430,{theme:'pier'}).skin='stilts';
   split('down',1180,760,{theme:'pier'});sea=0;
   span(136,19,1169,[[616,'roll']]);
   room(()=>{
     p=step(130,3,1370);beam(p,310,246,182);loft(660);
     step(110,-158,271);step(168,-18,428);
   });
   // Stilt village: something is waiting under the walkways.
   act();
   cross('croc',190,0,740);
   cross('croc',205,-34,560);
   split('up',1000,360,{theme:'pier'});
   split('cellar',1500,380,{theme:'pier',egg:'low'});
   step(167,11,302,'drum');
   split('down',1040,520,{theme:'pier'});sea=0;
   cross('croc',200,0,900);savePoint();
   // Khlong Toei docks: cranes, cargo and rain.
   act();
   cross('lift',610,-30,560);
   split('up',1060,420,{theme:'hold'});
   span(142,2,900,[],[],null,'wall');
   cross('lift',860,13,520);
   split('down',1160,520,{theme:'hold',egg:'high'});sea=0;
   room(()=>{
     step(163,18,1420);
   });
   // Chao Phraya: open water and a following wind.
   act();
   cross('gust',700,-20,1000);
   p=step(128,24,1294);loft(575,337,161);
   step(145,-153,278);
   split('up',1000,340,{theme:'pier'}).skin='stilts';
   split('down',1200,520,{theme:'pier'});sea=0;
   span(143,2,1226,[[633,'roll'],[882,'wok']]);
 }else if(s.stage===2){
   // Khao Yai jungle: rope bridges with company on them.
   p=step(104,0,810);balcony(p,24);
   cross('rope',620,-60,520);
   split('cellar',1260,420,{theme:'cave'});
   step(135,-200,517,'wall');
   cross('rope',760,-392,700);
   // Erawan Falls: ride the spray.
   act();
   cross('gust',680,-500,560);
   split('down',1200,420,{theme:'cave',egg:'low'});
   p=step(111,-560,1177);loft(534,328);
   cross('gust',840,-1010,620);savePoint();
   split('up',1040,420,{theme:'jungle'});
   // Tiger Cave Temple: old boards over a long way down.
   act();
   room(()=>{
     step(127,-1090,1250);
   });
   cross('planks',660,-1200,560);
   split('cellar',1560,420,{theme:'cave'});
   span(137,-1286,850,[[169,'lid'],[387,'lid']],[],null,'tower');
   cross('planks',860,-1180,640);
   split('down',1220,420,{theme:'cave',egg:'high'});
   // Doi Inthanon: nothing underneath but light.
   act();
   cross('lanterns',700,-1200,900);
   room(()=>{
     p=step(126,-1290,1445);beam(p,320,167,172);
     loft(610,319,139);
   });
   cross('zip',900,-1420,520);
   split('up',1040,380,{theme:'jungle'});
   step(118,-1380,347,'tower');
   split('down',1160,380,{theme:'jungle'});
   cross('rope',640,-1330,1120);
 }else if(s.stage===3){
   // Hua Lamphong: signals, steam and the first speed strips.
   span(114,0,1172,[[654,'high']]);
   p=step(164,-34,1633);balcony(p,541,1);
   split('cellar',1280,420,{theme:'metro'});
   room(()=>{
     p=step(137,-17,1625);beam(p,341,246,177);loft(624,335,157);
     step(178,-148,354);step(131,-16,459);
   });
   split('up',1100,460,{theme:'metro'});
   // Sukhumvit: keep your head down.
   act();
   cross('lanterns',560,-20,620);
   split('down',1240,420,{theme:'metro',egg:'low'});
   span(140,0,746,[],[383],null,'drum');
   cross('zip',820,-28,1000);savePoint();
   // The MRT tunnel: freight, bats and no sky.
   act();
   span(130,51,1220);
   split('down',1180,420,{theme:'metro'});
   span(130,31,1051,[[128,'lid'],[391,'wok'],[642,'wok']],[],null,'wall');
   cross('planks',560,10,560);
   room(()=>{
     p=step(151,34,1938);beam(p,335,231,172);balcony(p,1059,1);
     p=step(129,-3,1078);beam(p,470,244,191);
   });
   // Rama VIII Bridge: the wind off the water.
   act();
   cross('gust',760,-40,620);
   split('up',1160,460,{theme:'metro'});
   span(121,38,1589,[[617,'roll']]);loft(751,324,179);
   step(176,-155,411);
   cross('zip',980,-30,560);
   split('down',1240,460,{theme:'metro'});
   span(163,0,1407,[[652,'high'],[924,'wok']]);
 }else{
   // Grand Palace.
   p=step(110,0,968);balcony(p,24,2);
   split('cellar',1240,440,{theme:'vault'});
   span(155,-37,1116,[[664,'roll']]);
   room(()=>{
     p=step(124,12,1430);beam(p,302,231);loft(656,337,137);
     step(150,-185,390);span(143,-28,933,[[155,'lid'],[390,'wok']]);
   });
   // Lotus garden: pads and lanterns over the ponds.
   act();
   split('up',1080,420,{theme:'vault'});
   cross('stones',580,-40,560);
   split('cellar',1560,360,{theme:'vault',egg:'low'});
   step(127,-101,399,'wall');
   cross('lanterns',720,-18,560);
   split('down',1200,420,{theme:'vault'});
   cross('stones',860,-54,700);savePoint();
   // Naga parade: over the crowd on its back.
   act();
   cross('dragon',860,-40,620);
   split('up',1100,420,{theme:'vault'});
   span(136,-9,846,[],[371],null,'drum');
   cross('cloth',560,-20,520);
   split('down',1220,380,{theme:'vault'});
   cross('dragon',1040,-10,720);
   // Golden hall: everything at once.
   act();
   room(()=>{
     span(162,21,1104,[[605,'roll']]);
     p=step(143,10,1668);beam(p,386,298,174);loft(745,325,173);
   });
   split('cellar',1600,420,{theme:'vault'});
   step(164,-146,456);step(123,7,512,'tower');
   span(135,0,1261,[[660,'high']]);
   s.eggs.push({x:0,y:-254,i:4,tip:'duel',duel:true});
 }
 const end=span(139,base-sea,1150);
 for(let k=0;k<s.acts.length;k++)s.acts[k].r=s.acts[k+1]?.l??1e9;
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
   if(j.via)continue;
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
 dress(s);solids(s);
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
   free:false,tuck:false,cut:0,follow:0,strike:null,hopY:null,twirl:0,combo:0,chain:0,wounds:0,closes:0,slam:0,pend:0,fresh:false,nudge:0,boost:0,roofs:[],decks:[],chefs:[],coinsList:[],pots:[],jumps:[],peppers:[],blocks:[],vents:[],faces:[],
   dir:1,turn:0,duck:0,tackle:0,vault:null,mantle:null,kick:null,acts:[],
   floors:[],splits:[],ribbons:[],zips:[],gusts:[],zaps:[],belts:[],zip:null,unzip:0,dash:0,perch:-1,
   heat:0,rush:0,perfects:0,spices:0,rushes:0,upper:false,shield:gear.egg||0,
   range:51+[0,48,92,138][gear.magnet||0],duration:2.9+(gear.fire||0),
   hurtAge:99,blocked:false,walls:[],drums:[],wall:null,pushes:0,quick:0,lastDrum:-1,queue:0,landed:0,exitRamp:null,slide:0,early:0,eggs:[],found:0,missiles:[],flag:null,checkpoint:null,deflect:0,shots:[],rebound:0,boss:null,lastFloor:null,fallFrom:0,rewind:0,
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
 return s.chefs.find(e=>!e.dead&&e.x>s.x+14&&e.x-s.x<480&&s.y<=e.y+65&&e.y-s.y<230&&!e.fly);
}
function incomingHit(s,e){
 return e&&s.missiles.some(m=>e.x>m.x&&m.end>e.x&&abs(m.y-e.y)<90);
}
function onHighPath(s){
 return s.upper||s.decks.some(d=>s.x>=d.l-120&&s.x<d.r-25&&s.y<=d.y+2);
}
// Style moves share one chain. Coins keep it alive between encounters and a
// wall never lets it lapse, so a clean line through a stage can stay linked.
const CHAIN=2.6;
function link(s,emit){
 s.combo=s.chain>0?s.combo+1:1;s.chain=CHAIN;s.max=Math.max(s.max,s.combo);
 if(s.combo%5===0){s.coins+=5;emit('flow',s.combo)}
}
const flowTier=s=>s.boss?0:Math.min(3,Math.floor(s.combo/3));
// Tempo scales the clock, never the physics. Every arc keeps its authored
// shape while a long chain runs faster and a gold hat gets a beat to read.
function playSpeed(s){
 if(s.state!=='run')return 1;
 if(!s.prime&&!s.held&&(s.late>0||bounceTarget(s)))return .86*pulse(s);
 return pulse(s)*(1+.04*flowTier(s));
}
// The whole game runs quicker as a stage goes on, and each stage starts
// quicker than the last. Distances and jumps stay exactly the same.
function pulse(s){
 if(s.boss||s.spar||s.training)return 1;
 return 1.14+.015*s.stage+.12*clamp(s.x/s.finish,0,1);
}
const hatHeight=e=>FOES[e.type]?.h||hatHeight0(e);
const hatWidth=e=>FOES[e.type]?.w||hatWidth0(e);
const hatHeight0=e=>e.type==='boss'?108:e.type==='lid'?76:72;
const hatWidth0=e=>e.type==='boss'?56:e.gold?55:39;
function phase(s,e){
 const d=e.x-s.x;
 if(e.recoil>0)return 'stunned';
 if(e.type==='boss')return e.charging?'strike':e.cue?'windup':e.mode==='flight'&&e.timer<.3?'strike':'guard';
 if(d<48||e.thrown)return 'strike';
 return d<(e.type==='high'||e.type==='roll'?500:134)?'windup':'guard';
}
// Rise, coast near the apex, then fan out the wings. A release always
// resumes gravity from the current velocity. Hold length decides range.
function liftOff(s,vy,boost=0){
 s.vy=vy;s.lift=boost;s.airTime=0;s.canFloat=true;s.free=s.tuck=false;s.cut=s.follow=0;s.strike=s.hopY=null;
 s.ground=s.upper=s.spent=s.dive=false;
 s.glide=s.flap=s.landed=s.coyote=s.queue=0;
}
function jump(s,emit){
 // Rebounding out of a dive landing buys extra height, but never enough to
 // skip the cook below a loft or a gold shelf.
 const slam=s.slam>0,upper=s.upper;
 const under=s.duck>0&&s.tackle<=0;
 liftOff(s,slam?(upper?-540:-656):upper?-478:under?-640:-610,upper?.16:.347);
 s.slam=s.pend=s.duck=s.tackle=0;
 // A plain jump answers to how long the button is down.
 if(!slam&&!upper&&!under){
   // From a yellow mark even the lightest tap carries to the gold hat.
   s.free=!s.chefs.some(e=>e.gold&&!e.dead&&e.x-s.x>60&&e.x-s.x<330&&abs(e.y-s.y)<30);
   s.hopY=s.y;if(!s.held)trim(s);
 }
 if(under){s.points+=100;link(s,emit);emit('slidejump')}
 if(slam){s.points+=100;s.rebound=.42}
 emit(slam?'slamjump':'jump');
}
// A dive that reaches the floor knocks over whatever is standing close by.
// Gold hats are springs and the boss has his own rules, so both hold firm.
function shockwave(s,emit){
 s.slam=.18;emit('slam');
 for(const e of s.chefs)
   if(!e.dead&&!e.gold&&!s.boss&&e.x-s.x>-60&&e.x-s.x<128&&abs(e.y-s.y)<34)hit(s,e,emit,'slam');
 for(const q of s.pots)
   if(!q.broken&&q.x-s.x>-60&&q.x-s.x<128&&abs(q.y-s.y)<34){
     q.broken=true;s.points+=250;link(s,emit);emit('break',q);
   }
}
// One rule everywhere: a light tap is low, a longer hold is high. Letting go
// early in a jump trims the rest of the climb.
const EASE=.125;
function trim(s){
 if(s.free&&!s.ground&&s.vy<0&&s.airTime<EASE)s.cut=1500*(1-Math.max(.05,s.airTime)/EASE);
 s.free=false;
}
function release(s){s.held=false;s.lift=0;trim(s)}
function dive(s,emit){
 if(s.state!=='run'||s.dive||s.freeze||s.rewind||s.mantle||s.hurtAge<.18)return;
 // On the ground the same gesture is a slide that takes out cooks and crates.
 if(s.ground&&!s.wall){if(!s.boss&&s.tackle<=0){s.duck=s.tackle=.42;emit('tackle')}return}
 if(s.wall){if(s.wall.low)return;s.wall=null}
 // On a touch screen the finger lands before it swipes, so the hop it caused
 // is taken back and turned into the slide that was asked for.
 if(!s.boss&&!s.vault&&s.hopY!==null&&s.airTime<.2&&s.hopY-s.y<100&&[s.roofs,s.decks].some(l=>l.some(p=>abs(p.y-s.hopY)<4&&s.x>p.l&&s.x<p.r-60))){
   s.tuck=true;s.vy=Math.max(s.vy,620);
 }
 if(s.vault)s.vault=null;
 if(s.zip){s.zip=null;s.unzip=.4}
 s.strike=null;s.dive=true;s.canFloat=false;s.spent=true;s.flap=s.lift=s.queue=0;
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
 const g=!s.dive&&s.held&&s.gusts.length&&gustAt(s);
 if(g){
   // Wings out over a gust: it lifts, then holds the bird near the top.
   s.glide+=(1-s.glide)*(1-Math.exp(-dt*13));s.canFloat=true;s.lift=0;
   const up=s.y<g.top?60:-clamp((s.y-g.top)*3,40,330);
   s.vy+=(up-s.vy)*(1-Math.exp(-dt*7));s.y+=dt*s.vy;return;
 }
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
   const gravity=s.cut&&s.vy<0?1370+s.cut:lifting?345:wings?(s.vy<0?538:363):1370-580*s.glide;
   const limit=wings?228:534;
   s.vy=s.vy>limit?s.vy+(limit-s.vy)*(1-Math.exp(-dt*9)):Math.min(limit,s.vy+gravity*dt);
 }
 s.flap=Math.max(0,s.flap-dt);s.lift=Math.max(0,s.lift-dt);
 s.y+=dt*s.vy;
}
// A second press belongs to the hat only close to actual contact.
function bounceTarget(s){
 if(s.ground||s.dive||s.wall||s.vault||s.mantle||s.dir<0||s.vy<-48)return;
 return s.chefs.find(e=>e.gold&&!e.dead&&e.x-s.x>=-48&&e.x-s.x<s.speed*.24+48&&
    s.y<=e.y-69&&s.y>=e.y-197);
}
// A tap above anyone with a hat drops the bird onto it.
function hatBelow(s){
 if(s.ground||s.dive||s.wall||s.boss||s.dir<0||s.vy<-190)return;
 return s.chefs.find(e=>{
   if(e.dead||e.gold||e.type==='spike'||e.type==='boss')return;
   const d=e.x-s.x,up=e.y-hatHeight(e)-s.y;
   return d>-10&&d<s.speed*.36&&up>4&&up<175;
 });
}
function strikeDown(s){
 const e=s.strike,d=e.x-s.x;
 if(e.dead||s.ground||s.dive||s.vault||s.wall||d<-hatWidth(e)){s.strike=null;return}
 const top=e.y-hatHeight(e)+3;
 s.vy=clamp((top-s.y)/Math.max(.035,d/s.speed),-120,980);s.glide=s.flap=0;
}
// Pressing just after touching a hat still counts as holding through it.
function followUp(s){
 const gain=clamp(s.springY-s.y,0,90);
 s.vy=Math.min(s.vy,-Math.sqrt(671*671-2*1370*gain));s.follow=0;s.free=true;s.cut=0;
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

 if(s.held||s.rewind>0)return;
 if(s.state!=='ready'&&s.state!=='run')return;
 s.held=true;
 // A tap is never dropped. One made in the impact frames of a stomp still
 // counts as holding through it, and others wait for the runner to be free.
 if(s.state==='run'&&s.freeze>0&&s.fresh){s.fresh=false;s.vy=Math.min(s.vy,-671);return}
 if(s.state==='run'&&(s.freeze>0||s.dive)){s.pend=.2;return}
 if(s.state==='ready'){
   s.state='run';
   if(!s.boss&&!s.lesson)jump(s,emit);
   return;
 }
 if(s.wall){
   // Even an early input gets a few frames of visible contact.
   if(s.wall.wait<GRIP)s.wall.buffer=true;else kickOff(s,emit);
   return;
 }
 if(s.zip){letGo(s,-590);emit('zipjump');return}
 // In a rising wind every tap opens the wings again.
 if(!s.ground&&s.gusts.length&&gustAt(s)){s.canFloat=true;s.spent=false;return}
 if(s.vault){if(s.vault.u<CREST)s.vault.tap=true;else if(s.vault.u<.86)vaultJump(s,emit);else s.pend=.16;return}
 if(s.mantle){s.mantle.hop=true;return}
 // A tap under a low sign waits for the open air and leaves with more spring.
 if(s.ground&&lowBar(s)){s.pend=.3;return}
 // A tap right in front of a cook means the hat, not his face.
 if(s.ground&&!s.boss&&s.tackle<=0){
   const q=obstacle(s,1);
   if(q?.e&&!(s.rush>0&&!q.e.gold)){startVault(s,q,q.e.p.y,emit);s.vault.tap=true;return}
 }
 if(s.ground||s.coyote>0){jump(s,emit);return}
 // About to meet a wall: the tap belongs to the kick.
 if(s.faces.some(f=>{
   const d=(f.x-s.x)*s.dir-HALF;
   return f.side===s.dir&&!f.o.broken&&d>0&&d<s.speed*.12&&s.y-f.o.y>LEDGE&&s.y-(f.o.grab||CLING)<(f.o.b??f.o.y+400);
 })){s.early=.17;return}
 if(s.follow>0){followUp(s);return}
 const hat=!bounceTarget(s)&&hatBelow(s);
 if(hat){s.strike=hat;s.canFloat=true;s.kick={age:0,fast:true,side:-1};emit('strike',hat);return}
 if(bounceTarget(s)){s.prime=.344;s.lift=0;s.canFloat=false;return}
 // A tap a fraction before landing should jump on the next step.
 if(s.vy>0&&!s.drums.some(z=>z.i!==s.lastDrum&&abs(z.x-s.x)<96)){
   const d=s.vy*.125+5;
   const close=p=>s.x>=p.l-10&&s.x<p.r-5&&p.y-s.y>0&&p.y-s.y<d;
   if(s.decks.some(close)||s.roofs.some(close)){
     s.queue=.15;return;
   }
 }
 // After the big flap, more taps give small ones that only slow the fall.
 // Holding always opens the wings.
 if(s.spent){
   if(s.hurtAge<.18){s.held=false;return}
   s.canFloat=true;
   if(s.airTime-s.twirl>.42){s.twirl=s.airTime;s.vy=Math.min(s.vy,40);s.flap=.18;emit('twirl')}
   return;
 }
 flutter(s,emit);if(s.spent)s.twirl=s.airTime;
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
 const center=abs(s.x-e.x)<=21,tough=!s.boss&&e.hp>1&&!['slam','rush','tackle','spin'].includes(kind);
 const perfect=kind?!['slam','rush','tackle'].includes(kind):center;
 const high=!kind&&!s.boss&&!e.gold&&s.held;
 e.finisher=kind==='vault'?'rise':kind||(e.type==='lid'&&high?'launch':high?'rise':s.dive?'dive':'stomp');
 s.kos++;link(s,emit);
 s.points+=(250*Math.min(6,s.combo)+(perfect?300:0)+(kind||s.dive?200:0))*(s.rush>0?2:1);
 e.dead=true;e.perfect=perfect;
 if(!kind){
   s.y=e.y-hatHeight(e);
   liftOff(s,s.boss?-487:high?-671:-513);
   if(!s.boss&&!e.gold){if(high)s.free=true;else{s.follow=.13;s.springY=s.y}}
   s.freeze=s.boss?.057:.022;s.fresh=!s.boss&&!e.gold&&!high;s.boost=.11;s.rebound=.39;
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
 if(tough){e.hp--;e.dead=false;e.reel=s.age}
 emit('hit',e);
 if(perfect)heat(s,emit);
 if(s.boss&&e.dead){cueMode(e,'beaten');s.shots=[];finish(s,emit)}
}
function hurt(s,where,emit){
 if(s.lesson){s.state='lost';s.hurtAge=0;s.cause=where;emit('miss');return}
 if(s.inv>0&&where!=='fall')return;
 free(s);s.duck=s.tackle=0;s.kick=s.strike=null;s.free=s.tuck=false;s.cut=s.follow=0;
 s.late=s.prime=0;s.dive=s.canFloat=false;s.flap=s.glide=s.lift=s.boost=s.coyote=s.rebound=s.queue=0;s.upper=false;s.combo=s.chain=s.pend=s.slam=0;
 // A collision that also knocks the bird off a ledge costs one heart.
 const tumble=s.inv>0&&where==='fall'&&s.cause!=='fall';
 const block=s.shield>0;
 if(!tumble){
   if(block)s.shield--;else{s.hearts--;s.wounds++}
   s.inv=1.25;s.freeze=.098;s.hurtAge=0;s.blocked=block;
   emit(block?'block':'hurt',where);
 }
 s.early=0;s.cause=where;
 if(s.hearts<=0){s.state='lost';return}
 if(s.boss){s.ground=false;s.vy=-289;nextRound(s,false);return}
 if(where==='fall'){
   const p=s.lastFloor;
   // Recover before the missed jump, so sacrificing a heart cannot bypass a big gap.
   restoreGap(s);
   s.backX=s.x;s.backY=s.y;s.dir=1;s.safeX=Math.max(p.l+28,p.r-190);
   for(const b of s.blocks)if(b.p===p&&b.kind!=='column'&&s.safeX>b.l-60&&s.safeX<b.r+20)s.safeX=b.l-60;
   if(p.lift){
     const e=s.chefs[p.lift-1];e.dead=false;e.finisher=undefined;
     s.safeX=e.mark-298;s.cause='loft';s.held=false;
   }
   // Long enough for the eye, and the camera, to travel back with the bird.
   s.rewind=s.back=clamp(abs(s.backX-s.safeX)/620,.5,1.1);
   s.inv=s.back+.7;s.vy=0;s.shots=[];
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
 b.clock+=dt;b.timer+=dt;b.belt+=dt*250;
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
   b.x=354+27*Math.sin(clamp(t/.55,0,1)*PI/2);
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
// Fruit knocked back at the head chef ends his volley and forces the rush.
function bonk(s,emit){
 const b=s.boss;
 if(!['wait','tell','flight'].includes(b.mode))return;
 s.shots=[];s.points+=500;link(s,emit);
 cueMode(b,'brace','charge');b.timer=-.42;
 emit('bonk',b);
}
function setBoats(s,dt){
 for(const p of s.roofs){
   const still=p.fixed||s.walls.some(w=>w.i===p.i)||s.drums.some(w=>w.i===p.i)||s.pots.some(o=>o.p===p);
   const at=age=>still?p.home:p.home+11*sin(age*2.6+p.i*2.1);
   p.y=at(s.age);
   if(s.ground&&!s.upper&&s.lastFloor===p)s.y+=p.y-at(s.age-dt);
 }
 for(const e of s.chefs)if(!e.fly&&!FOES[e.type])e.y=e.p.y;
}
function advance(s,dt,emit){
 if(s.state!=='run')return;
 if(s.freeze>0){s.freeze=Math.max(0,s.freeze-dt);return}
 s.fresh=false;
 if(s.pend>0&&!s.dive&&!s.wall&&!s.vault&&!s.mantle&&!s.zip&&!(s.ground&&lowBar(s))){
   const held=s.held;
   s.pend=s.held=0;press(s,emit);
   if(!held)release(s);
 }
 s.age+=dt;s.hurtAge+=dt;s.late=Math.max(0,s.late-dt);s.prime=Math.max(0,s.prime-dt);s.landed=Math.max(0,s.landed-dt);s.early=Math.max(0,s.early-dt);s.queue=Math.max(0,s.queue-dt);s.deflect=Math.max(0,s.deflect-dt);s.inv=Math.max(0,s.inv-dt);s.boost=Math.max(0,s.boost-dt);
 s.rush=Math.max(0,s.rush-dt);s.coyote=Math.max(0,s.coyote-dt);s.rebound=Math.max(0,s.rebound-dt);s.slam=Math.max(0,s.slam-dt);s.follow=Math.max(0,s.follow-dt);s.duck=Math.max(0,s.duck-dt);s.tackle=Math.max(0,s.tackle-dt);s.turn=Math.max(0,s.turn-dt);
 if(!(s.ground&&lowBar(s)))s.pend=Math.max(0,s.pend-dt);
 if(s.kick&&(s.kick.age+=dt)>.6)s.kick=null;
 if(s.chain>0&&!s.wall&&!s.exitRamp&&!s.boss){
   s.chain=Math.max(0,s.chain-dt);
   if(!s.chain){if(s.combo>=3)emit('chainend',s.combo);s.combo=0}
 }
 if(s.stage===1)setBoats(s,dt);
 patrol(s,dt);gadgets(s,dt);
 s.unzip=Math.max(0,s.unzip-dt);s.dash=Math.max(0,s.dash-dt);
 if(s.rewind>0){
   s.rewind=Math.max(0,s.rewind-dt);
   const u=1-s.rewind/s.back,t=u*u*(3-2*u);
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
 const ramp=s.exitRamp=rampAt(s,s.x)||null;
 if(s.zip)zipping(s,dt,emit);
 else if(s.mantle)pullUp(s,dt,emit);
 else if(s.vault)vaulting(s,dt,emit);
 else{
   if(s.wall)cling(s,dt,emit);
   else{
     const rolling=ramp&&s.x>ramp.lip&&s.x<ramp.bottom;
     s.slide=mix(s.slide,rolling&&s.ground?1:0,1-Math.exp(-dt*13));
     // Landing out of a backward kick plants the feet before running on.
     const pace=s.speed*(1+s.slide*.34)*(1-clamp(s.turn/.18,0,1)*.85)*(1+.5*Math.min(1,s.dash/.35))*(s.duck>0&&s.ground?1.3:1);
     s.x+=dt*pace*s.dir;s.leg+=dt*(s.speed?pace:300)*STRIDE;
     if(s.strike)strikeDown(s);
     fly(s,dt);
   }
   const solid=p=>!p.broken&&s.x>=p.l-HALF&&s.x<=p.r+(s.dir<0?HALF:10)&&prev<=p.y+(p.gad==='plank'&&s.ground?19:2)&&s.y>=p.y&&s.vy>=0;
   let landing=s.blocks.find(solid)||s.ceilings.find(solid)||s.decks.find(p=>s.x>=p.l-14&&solid(p))||s.roofs.find(solid);
   if(ramp){
     const line=slopeY(ramp,s.x),before=slopeY(ramp,oldX);
     if(s.vy>=0&&(prev<=before+3&&s.y>=line||s.ground&&s.x>ramp.lip-6&&s.x<ramp.bottom))landing={y:line,deck:true,slope:true};
   }
   const rib=s.ribbons.length&&ribbonAt(s,s.x);
   if(rib){
     const line=ribbonY(rib,s.x,s.age),before=ribbonY(rib,oldX,s.age-dt);
     if(s.vy>=0&&(prev<=before+3&&s.y>=line||s.ground&&abs(prev-before)<9))landing={y:line,deck:true,slope:true,ribbon:true};
   }
   if(landing?.gad==='cloth'&&!s.ground){
     // Cloth throws the bird back up. Holding through it goes much higher.
     const strong=s.held||diving;
     s.y=landing.y;liftOff(s,strong?-800:-612,strong?.12:0);landing.hit=s.age;s.points+=50;emit('cloth',{d:landing,strong});landing=null;
   }else if(landing){
     s.perch=s.decks.indexOf(landing);
     if(landing.gad==='plank'&&landing.t0===undefined){landing.t0=s.age;emit('creak',landing)}
     if(!s.ground){s.landed=.14;emit('land',landing)}
     if(!landing.slope||!s.ground)s.nudge+=s.y-landing.y;
     s.y=landing.y;s.vy=s.glide=s.flap=0;s.ground=true;s.canFloat=s.spent=false;s.dive=false;
     s.upper=!!landing.deck&&!landing.slope&&!landing.floor;s.lift=0;
     s.lastFloor=landing.home!==undefined?landing:s.roofs.find(p=>p.l<=s.x&&s.x<=p.r)||s.lastFloor;
     if(s.wall){if(s.dir>0)s.wall.low=true;else s.wall=null}
     if(s.dir<0){s.dir=1;s.turn=.18;emit('turn')}
     // A second chance at the spring that leads up to a loft.
     if(s.lastFloor.lift){const e=s.chefs[s.lastFloor.lift-1];if(e.dead&&s.x<e.x-30){e.dead=false;e.finisher=undefined}}
     if(diving&&s.tuck){s.duck=s.tackle=.42;emit('tackle')}
     else if(diving&&!landing.slope)shockwave(s,emit);
     s.tuck=s.free=false;s.cut=0;s.strike=null;
     if(!s.wall&&!lowBar(s)&&(s.queue>0||s.pend>0))jump(s,emit);
   }else if(s.ground){s.ground=false;if(s.wall)s.wall.low=false;s.coyote=.14}
   if(!s.wall&&!s.mantle)meetWall(s,emit);
   if(!s.wall&&!s.mantle&&s.zips.length)catchZip(s,emit);
   if(s.ground)for(const b of s.belts)if(s.x>b.l&&s.x<b.r&&abs(b.y-s.y)<4){if(s.dash<=0)emit('dash',b);s.dash=.75}
   // A bump on the head costs height, never a heart.
   for(const list of [s.ceilings,s.blocks])for(const b of list){
     if(s.ground||s.vy>=0||b.kind==='crate'||b.kind==='step'||s.x<b.l-12||s.x>b.r+12)continue;
     if(s.y-58<b.b&&prev-58>=b.b-3){s.y=b.b+58;s.vy=55;s.lift=s.flap=0;emit('bump')}
   }
   if(s.ground&&s.dir>0&&!s.wall&&!s.boss){
     const bar=lowBar(s);
     if(bar){if(s.duck<=0)emit('duck',bar);s.duck=Math.max(s.duck,.05)}
     const q=obstacle(s);
     if(q&&!bar){
       if(s.tackle>0||s.rush>0&&!q.e?.gold){
         if(q.b){q.b.broken=true;s.points+=150;link(s,emit);emit('smash',q.b)}
         else if(!q.e.gold&&q.e.x-s.x<44)hit(s,q.e,emit,s.tackle>0?'tackle':'rush');
         else if(q.e.gold)startVault(s,q,q.e.p.y,emit);
       }else startVault(s,q,(q.e?.p||q.b.p).y,emit);
     }
   }
   if(!s.wall&&!s.vault&&!s.mantle&&!s.zip)for(const z of s.drums){
     if(z.i===s.lastDrum||abs(s.x-z.x)>54||s.vy<0||s.y<z.y-16||s.y>z.y+26)continue;
     const strong=diving||s.held;
     s.y=z.y-15;liftOff(s,strong?-934:-776);s.lastDrum=z.i;
     s.lift=s.coyote=s.queue=0;s.rebound=.42;s.landed=0;s.points+=strong?400:100;if(strong)link(s,emit);emit('drum',{z,strong});
   }
 }
 if(s.state!=='run')return;
 for(const c of s.coinsList){
   if(c.taken||abs(c.x-s.x)>s.range)continue;
   const dist=hypot(c.x-s.x,c.y-s.y+35);
   if(dist<51){
    c.taken=true;s.coins+=s.rush?2:1;s.points+=s.rush?100:50;if(s.chain>0)s.chain=Math.min(CHAIN,s.chain+.16);emit('coin',c);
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
   s.checkpoint='gate';
   if(s.hearts<3){s.hearts++;emit('heal')}
   emit('gate');
 }
 if(!s.boss&&s.x>=s.finish){
   if(s.stage===4)arena(s,emit);
   else finish(s,emit);
   return;
 }
 for(const m of s.missiles){
   m.x+=dt*m.vx;
   if(s.boss){if(m.x>=s.boss.x-44){m.hits=1;bonk(s,emit)}continue}
   for(const e of s.chefs){
     if(e.dead||abs(e.x-m.x)>37||e.x>m.end||abs(e.y-m.y)>96)continue;
     hit(s,e,emit,m.type==='roll'?'return':'spin');m.hits++;
   }
 }
 s.missiles=s.missiles.filter(m=>m.x<m.end&&m.hits<1);
 // Only a bird below every roof still in reach has really fallen.
 if(!s.boss&&!s.mantle&&!s.zip&&!s.ground&&s.y>s.lastFloor.y+165){
   let low=s.lastFloor.y;
   for(const list of [s.roofs,s.floors])for(const p of list)if(p.r>s.x-30&&p.l<s.x+330)low=Math.max(low,p.y);
   if(s.y>low+165){hurt(s,'fall',emit);return}
 }
 for(const v of s.shots){
   v.x+=v.vx*dt;
   if(v.loft){const dy=Math.min(v.loft,dt*458);v.loft-=dy;v.y-=dy}
   if(v.type==='roll'&&s.vy>0&&abs(v.x-s.x)<35&&prev<=v.y-14&&s.y>=v.y-18){
     s.missiles.push({x:v.x,y:v.y,vx:854,type:'roll',end:s.boss?s.boss.x+80:v.owner.p.r,hits:0});
     v.x=-1000;s.deflect=.18;s.dive=false;s.freeze=.037;
     liftOff(s,-418);emit('return');continue;
   }
   const dx=abs(v.x-s.x),dy=abs(v.y-s.y+34);
   // Letting a shot skim past is worth something. Being hit by it is not.
   if(!s.inv&&dx<34&&dy<74)v.close=true;
   else if(v.close&&v.x<s.x-34){
     v.close=false;
     if(!s.inv){s.points+=150;s.closes++;link(s,emit);emit('close',v)}
   }
   if(s.rush>0&&!s.boss&&dx<44&&dy<56){v.x=-1000;s.points+=150;emit('burn',v);continue}
   if(!s.inv&&dx<32&&dy<43&&!(s.vy>0&&v.type==='roll'&&s.y<=v.y-17)){
     hurt(s,v.type,emit);return
   }
 }
 s.shots=s.shots.filter(v=>v.x>s.x-200);
 for(const e of s.chefs){
   if(e.dead||s.boss&&!e.charging||s.vault||s.mantle||s.zip)continue;
   const d=e.x-s.x,r=hatWidth(e),top=e.y-hatHeight(e);
   if(abs(d)>r)continue;
   // Thorns up: no landing on this one. Slide, slam or jump clear of him.
   if(e.type==='spike'){
     if(abs(d)>r-3||s.y<=top+8||s.y>=e.y+38)continue;
     if(s.rush>0||s.tackle>0&&s.ground){hit(s,e,emit,s.rush>0?'rush':'tackle');continue}
     if(!s.inv){hurt(s,'spike',emit);break}
     continue;
   }
   if(!s.ground&&s.vy>=0&&prev<=top+11&&s.y>=top){
     if(e.type==='lid'&&!s.dive&&!s.held){
       // A glancing hop clears the guard. A held stomp or a deliberate dive frees the shield.
       s.y=top;liftOff(s,-438);s.combo=0;s.freeze=.036;
       emit('guard',e);
     }else hit(s,e,emit);
     break;
   }
   // Chilli Rush barges straight through anyone who is not a spring.
   if(s.rush>0&&!s.boss&&!e.gold&&s.y>top&&s.y<e.y+38){hit(s,e,emit,'rush');s.freeze=.03;continue}
   if(abs(d)<(s.boss?37:r-3)&&s.y>top+3&&s.y<e.y+38){
     if(s.dive&&!s.boss&&!e.gold){hit(s,e,emit,'dive');continue}
     // Coming down short of a cook is just a late vault. Only a rider, or
     // jumping up into someone, is a real collision.
     if(e.type==='lantern')continue;
     if(!s.boss&&!e.fly&&(s.ground||s.vy>=0||s.inv)){if(s.dir>0&&!s.ground&&d>-4&&s.y>e.p.y-46)startVault(s,{e,mid:e.x,wide:FOES[e.type]?.wide||27,h:FOES[e.type]?.hop||92},e.p.y,emit);continue}
     if(!s.inv){hurt(s,FOES[e.type]?e.type:e.fly?'rider':e.type,emit);break}
   }
 }
 for(const p of s.pots)if(!p.broken&&abs(p.x-s.x)<43&&s.y>p.y-49&&s.y<p.y+25){
   if(s.rush>0){p.broken=true;s.points+=150;emit('break',p)}
   else if(!s.inv)hurt(s,'hot',emit);
 }
 for(const v of s.vents)if(!s.inv&&!s.rush&&abs(v.x-s.x)<27&&s.y>v.p.y-58&&s.y<v.p.y+20&&ventHeat(s,v)>.5){hurt(s,'steam',emit);break}
 if(s.zaps.length)hazards(s,emit);
}
