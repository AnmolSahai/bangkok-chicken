// The picture. The camera looks straight at a flat plane, so a jump looks the
// same wherever it happens. Depth is only ever decoration.
let W=1000,H=620,Y=420,anchor=210,viewX=0,time=0,s,shake=0,particles=[],tossed=[],labels=[],dust=[],echo=[];
let cameraY=0,farX=0,cameraDepth=0,startCam=0,climbCam=0,punch=0;
const lens={};
function aim7(){return {D:2100,tilt:0,yaw:0,soft:.26}}
function routeZ(){return 0}
function actAt(x){let k=0;while(k+1<s.acts.length&&x>=s.acts[k+1].l)k++;return k}
// The view moves up and down only when the bird lands somewhere new. A jump
// happens inside a still frame, which is what makes its height readable.
function wanted(){
 if(s.state==='clear')return s.bellFoot-H*.17;
 if(s.ground||lens.lane===undefined)lens.lane=s.y;
 // Hats that climb are floors too, so the next one is always in view.
 else if(s.perch!=null&&abs(s.perch-lens.lane)>TILE*1.5&&s.perch<s.floorAt(s.x)+TILE*3)lens.lane=s.perch;
 else if(s.y>lens.lane)lens.lane=s.y;
 // A wall climb or a tall chain carries the view along instead.
 const top=H*(s.wall||s.kick?.42:.50);
 if(s.y<lens.lane-top)lens.lane=s.y+top;
 // On the way down a long glide, look at where it is going.
 if(s.glide>.5&&s.y>lens.lane-H*.24)lens.lane=s.y+H*.24;
 return Math.min(lens.lane,Math.max(s.floorAt(s.x+W*.2)+150,s.y+(s.wall||s.kick?H*.16:0)));
}
function chase(dt){
 // It goes back with the bird, with some slack so a wall kick stays put.
 const slack=130;
 lens.at=Math.max(s.x,Math.min(lens.at??s.x,s.x+slack));
 viewX=lens.at-anchor;farX=s.x;
 cameraY=follow(lens,'y',cameraY,wanted(),s.rewind>0?6:s.wall||s.kick?8:6.2,dt);
}
function centerCam(){
 lens.lane=undefined;lens.at=s.x;lens.y=0;cameraY=wanted();viewX=s.x-anchor;farX=s.x;
}
function groundBelow(){
 let best;for(const p of s.solids)if(p.l-6<=s.x&&p.r+6>=s.x&&s.y<=p.y+6&&(!best||p.y<best.y))best=p;
 return best&&{...best,deck:false};
}
// ---- Scenery ----
function backdrop(D,colors){
 const cx=viewX+W*.5,t=reduced?0:time,c=colors[2],tone=Math.round(c.r*255)*65536+Math.round(c.g*255)*256+Math.round(c.b*255);
 D.box(cx,-cameraY-960,-1420,W*5+5500,1500,2460,tone);
 const h=H*.58;
 for(let j=0;j<9;j++){
   const width=Math.max(W*1.94,1850),x=cx+((j*width*.618+t*14+cx*.7)%(width*2))-width,cy=-cameraY+h*.9+sin(j*79)*h*.34;
   D.push(x,cy,-1620,0,0,0,.8+.3*cos(j*23));D.ball(0,-25,0,599,72,162,0xfff7dd);
   for(let k=-1;k<=1;k++)D.ball(k*127,17+sin(k*2.5+j)*22,0,222,123+66*cos(k*1.1),156,0xfff9ee);
   D.pop();
 }
 diorama7(D);weather7(D);
}
// ---- The course ----
// Bright on top, quiet below: the top edge is the only line that matters.
const faces=[
 {top:0xffcf6b,lip:0xfff0b0,edge:0xf08a2c,wall:[0x2f9a94,0x35a69e],trim:0x1d6f70,inset:0x1a5560,glow:0xd9cf9c},
 {top:0xffc25e,lip:0xffe9a8,edge:0xe5633a,wall:[0xa8455a,0xb44f62],trim:0x6f2a45,inset:0x54203c,glow:0xe0a35c},
 {top:0xffcb70,lip:0xffefb8,edge:0xd8643f,wall:[0x6d55a8,0x775fb4],trim:0x463577,inset:0x352762,glow:0xe0a066},
 {top:0xffc964,lip:0xffeeb0,edge:0xe0503f,wall:[0x37407f,0x3e4889],trim:0x222a5e,inset:0x1a204d,glow:0xe8b860}
];
function course(D){
 const seen=(a,b)=>b>viewX-120&&a<viewX+W+120,ink=0x2b2040,deep=104;
 for(const q of s.solids){
   if(!seen(q.l,q.r))continue;
   // Fronts run down past the bottom of the screen, however high the roof is.
   const reach=Math.max(300,H*1.05,cameraY+H-Y+90-q.y);
   const f=faces[actAt((q.l+Math.min(q.r,q.l+400))/2)],y=-q.y,w=q.r-q.l,x=(q.l+q.r)/2;
   if(q.kind==='shelf'){
     // A cloth awning: soft from below, solid from above.
     const n=Math.max(2,Math.round(w/40)),d=w/n;
     D.box(x,y-4,0,w,8,deep,f.lip);D.box(x,y-10,deep/2+1,w+4,7,5,f.edge);
     for(let i=0;i<n;i++){const c=i%2?0xfff3d8:f.edge;D.box(q.l+d*(i+.5),y-22,deep/2,d-.6,20,5,c);D.ball(q.l+d*(i+.5),y-31,deep/2,d-1,14,5,c)}
     for(const e of [q.l+10,q.r-10])D.rod(e,y-8,-40,e,y+230,-150,4,ink);
     continue;
   }
   if(q.kind==='crate'){
     const h=q.b-q.y,rows=Math.max(1,Math.round(h/TILE)),cols=Math.max(1,Math.round(w/TILE)),a=w/cols,b=h/rows;
     for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
       const u=q.l+a*(j+.5),v=y-b*(i+.5);
       D.box(u,v,0,a-1,b-1,90,0x9c4a22);D.box(u,v,2,a-11,b-11,90,(i+j)%2?0xf0a548:0xffc46a);
       D.box(u,v,47,hypot(a-14,b-14),7,3,0xc06a2c,0,0,(i+j)%2?.78:-.78);
     }
     D.box(x,y-2,0,w,5,94,0xffe6a0);
     continue;
   }
   if(q.kind==='pier'){
     for(const e of [q.l+16,q.r-16])D.cyl(e,y-reach/2,0,20,reach,20,0x7a4a30);
     const n=Math.round(w/40),d=w/n;for(let i=0;i<n;i++)D.box(q.l+d*(i+.5),y-6,0,d-1.5,12,deep,i%2?0xd99a56:0xe6ab66);
     D.box(x,y-15,deep/2,w,8,6,0x9c5f36);continue;
   }
   if(q.kind==='plank'){
     if(q.y>9e5)continue;
     const k=q.t===undefined?0:q.t>.3?.5*(q.t-.3):.03*sin(time*60);
     D.push(x,y-7+(q.fall?0:q.t!==undefined?-2:0),0,0,0,k*(q.i%2?1:-1));D.box(0,0,0,w,14,deep-10,0xb9743f);D.box(0,5,0,w-2,5,deep-8,0xe9b06c);for(const e of [-1,1])D.ball(e*(w/2-9),2,deep/2-5,7,7,5,0x5a3a34);D.pop();
     // The cord they hang from stays where it was.
     D.rod(q.x0,-q.y0-16,-30,q.x0+TILE*1.6,-q.y0-16,-30,4,0x6b4632);continue;
   }
   if(q.kind==='tuk'){tuktuk7(D,x-18,y-171,0,1.05,[0x2f7fb8,0x2fa06a,0xe0a02c,0xd4508a][q.i%4],q.i,time);continue}
   if(q.kind==='cloth'){
     // A frame with a cloth stretched over it. It dips when landed on.
     const a=q.hit===undefined?9:s.age-q.hit,dip=a<.5?26*Math.exp(-a*7)*cos(a*24):0,n=8,d=w/n;
     for(const e of [q.l+5,q.r-5]){D.rod(e,y-4,-34,e,y-TILE,-34,9,0x5a3a34);D.rod(e,y-4,34,e,y-TILE,34,9,0x5a3a34)}
     for(let i=0;i<n;i++){const u=(i+.5)/n,g=dip*4*u*(1-u);D.box(q.l+d*(i+.5),y-5-g,0,d+1,9,deep-14,i%2?0xfff3d8:0xf0503c)}
     D.rod(q.l,y-3,deep/2-8,q.r,y-3,deep/2-8,8,0xffc04a);
     for(let i=0;i<2;i++)for(const e of [-1,1])D.rod(x,y-22-i*11+8,deep/2-4,x+e*14,y-30-i*11+8,deep/2-4,5,0xffe36a);
     continue;
   }
   if(q.kind==='lucky'){
     const a=q.hit===undefined?9:s.age-q.hit,hop=a<.25?14*sin(PI*a/.25):0,v=y-w/2+hop;
     D.box(x,v,0,w,w,w,q.used?0x8a6a52:0xc9622c);D.box(x,v,2,w-9,w-9,w,q.used?0xa98a6c:0xffc23a);
     if(!q.used){for(let i=0;i<5;i++)D.ball(x+10*sin(i*2*PI/5),v+10*cos(i*2*PI/5),w/2+5,10,14,6,0xfffbe8,0,0,-i*2*PI/5);D.ball(x,v,w/2+8,10,10,6,0xf0503c)}
     for(const e of [-1,1])for(const f of [-1,1])D.ball(x+e*(w/2-7),v+f*(w/2-7),w/2+1,6,6,4,0x7a3a24);
     continue;
   }
   if(q.kind==='quay'){
     // Below the street: old stone, a little darker, with the water at its foot.
     const foot=reach;
     D.box(x,y-foot/2,0,w,foot,deep,dim7(f.trim,.8));
     const n=Math.max(1,Math.round(w/70)),d=w/n;
     for(let i=0;i<n;i++)for(let r=0;r<4;r++){const u=q.l+d*(i+.5+(r%2?.18:-.18));if(seen(u-d,u+d))D.box(clamp(u,q.l+d*.42,q.r-d*.42),y-40-r*44,3,d*.8,36,deep,dim7(f.trim,1.02+.1*((i+r)%3)))}
     D.box(x,y-7,0,w,14,deep+4,0xd8cdb8);D.box(x,y-2,deep/2+2,w,5,5,0xf6eedc);
     continue;
   }
   if(q.kind==='post'){
     // A mooring post with a landing on top.
     D.cyl(x,y-reach/2,0,w*.56,reach,w*.56,f.trim);
     for(let i=0;i<reach/92-1;i++)D.cyl(x,y-60-i*92,0,w*.62,12,w*.62,f.edge);
     D.cyl(x,y-9,0,w,18,w,f.edge);D.cyl(x,y-3,0,w-4,7,w-4,f.top);
     garland7(D,x,y-16,w*.45,.9,.06*sin(time*2+q.i));
     continue;
   }
   const tower=q.kind==='tower',foot=tower?q.b-q.y:reach,z=deep/2;
   D.box(x,y-foot/2,0,w,foot,deep,f.trim);
   if(tower){
     D.box(x,y-foot/2,3,w-14,foot-14,deep,f.wall[0]);
     for(let i=0;i<foot/110-1;i++){D.box(x,y-70-i*110,z+4,w-40,54,5,f.inset);script7(D,x,y-72-i*110,z+8,.8,f.glow,i+q.i,Math.max(2,Math.round(w/44)))}
     D.box(x,y-foot+5,0,w+8,12,deep+8,f.edge);
   }else{
     // Shop bays. Shutters, windows and doors, all kept darker than the course.
     const bay=Math.max(1,Math.round(w/150)),d=w/bay;
     for(let i=0;i<bay;i++){
       const u=q.l+d*(i+.5);if(!seen(u-d,u+d))continue;
       for(let r=0;r*170<foot;r++){
         const v=y-34-r*170,k=(i*3+r*2+q.i)%4;
         D.box(u,v-82,2,d-8,164,deep,f.wall[(i+r)%2]);
         if(k===0){D.box(u,v-84,z+4,d-44,116,5,f.inset);for(const j of [-1,1])D.box(u+j*(d-44)/4,v-84,z+7,(d-44)/2-9,104,3,f.glow);D.box(u,v-84,z+9,d-44,5,3,f.trim)}
         else if(k===1){D.box(u,v-92,z+4,d-36,130,5,f.trim);for(let j=0;j<8;j++)D.box(u,v-38-j*15,z+7,d-42,10,3,f.inset)}
         else if(k===2){D.box(u,v-64,z+4,d-30,60,5,f.inset);script7(D,u,v-66,z+8,.95,f.glow,i+r+q.i,4);D.box(u,v-128,z+5,d-60,40,4,f.trim)}
         else{for(const j of [-1,1]){D.box(u+j*d*.22,v-84,z+4,d*.28,110,5,f.inset);D.box(u+j*d*.22,v-66,z+7,d*.22,54,3,f.glow)}}
         D.box(u,v-166,2,d,8,deep+4,f.trim);
       }
     }
   }
   for(const e of [q.l+3,q.r-3])D.box(e,y-foot/2,2,7,foot,deep+2,f.trim);
   const n=Math.max(1,Math.round(w/TILE)),d=w/n;
   for(let i=0;i<n;i++){const u=q.l+d*(i+.5);if(seen(u-d,u+d))D.box(u,y-7,0,d+.4,14,deep+6,i%2?f.top:dim7(f.top,.95))}
   D.box(x,y-22,2,w+2,15,deep+6,f.edge);D.box(x,y-2.2,z+4,w,5,5,f.lip);
 }
}
function pickups(D){
 const t=reduced?0:time;
 for(const c of s.coinsList)if(!c.taken&&D.near(c.x,30)){
   D.push(c.x,-c.y+2*sin(t*4+c.i),0,0,.9*sin(t*3+c.i*.35));
   D.cyl(0,0,0,26,7,26,0xc5600d,PI/2);D.cyl(0,0,1,23,7,23,0xffde38,PI/2);D.cyl(0,0,5,16,1.5,16,0xf99a0e,PI/2);D.box(0,0,6,8,8,1.5,0xfffa90,0,0,PI/4);D.pop();
 }
 const dot=[0xff5f50,0x27d6c0,0x9b72fc,0xff89be,0xffb617];
 for(const e of s.eggs)if(!e.taken&&D.near(e.x,60)){
   D.push(e.x,-e.y+5*sin(4*t+e.i*5),0,0,sin(t*2)*.6,.08*sin(3*t+e.i),1.1);
   D.ball(0,0,0,36,49,36,0xfff8e1);
   for(let j=0;j<5;j++){const a=(j-2)*1.35+.3;D.ball(17*sin(a),-4,17*cos(a),10,10,7,dot[e.i],0,a);D.ball(13*sin(a+.6),13,13*cos(a+.6),6,7,6,dot[e.i])}
   for(let j=0;j<3;j++){const a=t*2+j*PI*2/3;D.ball(31*cos(a),34*sin(a),0,5,13,4,0xffffad,0,0,-a);D.ball(31*cos(a),34*sin(a),0,13,4,4,0xffeb59,0,0,-a)}
   D.pop();
 }
 flagpole(D,t);bell(D,t);
}
// The bell at the end hangs from a tall frame. The higher the bird meets the
// rope, the more it pays, so the last bounce is worth holding.
function steamy(D,t){
 for(const q of s.steams)if(D.near((q.l+q.r)/2,q.r-q.l+80)){
   const x=(q.l+q.r)/2,w=q.r-q.l,lo=-q.foot,h=q.foot-q.top;
   // A noodle pot the size of a boat, simmering far below.
   D.ball(x,lo-10,-20,w*1.1,90,90,0x3a3450);D.cyl(x,lo+22,-20,w*1.14,12,96,0x8a90a8);
   for(let i=0;i<40;i++){
     // Three loose strands, each puff keeping its own place across the column.
     const u=(t*(.42+.05*(i%3))+i*.618034)%1,k=sin(PI*Math.min(1,u*1.06))**.7,at=sin(i*12.9898)*.5;
     D.ball(x+w*(.86*at+.07*sin(t*2+i)),lo+30+u*(h+50),-40-14*(i%4),(62+44*u)*k,(48+34*u)*k,16*k,[0xfff1de,0xffe2c6,0xf7d3c4][i%3]);
   }
   for(let i=0;i<3;i++){const u=(t*.9+i/3)%1,k=sin(PI*u);for(const e of [-1,1])D.box(x+e*13,lo+h*.3+u*h*.7,-8,34*k+2,9,5,0xffffff,0,0,-e*.62)}
 }
}
function flagpole(D,t){
 for(const f of s.flags)if(D.near(f.x,120)){
 D.push(f.x,-f.y,-46);D.cyl(0,88,0,9,176,9,0x7a3a34);D.ball(0,182,0,18,18,18,0xffc04a);
 const c=f.done?0x2fc08a:0xf0503c;for(let i=0;i<6;i++)D.box(9+i*12,150,5*sin(i*.8-t*5),12.6,48-i*5,4,i%2?dim7(c,.9):c);D.pop();
 }
}
function bell(D,t){
 const x=s.finish,y=-s.bellFoot;if(!D.near(x,320))return;
 const red=0xc93a2c,gold=0xffc04a,sway=s.state==='clear'?.42*Math.exp(-s.outro*.9)*sin(s.outro*9):.03*sin(t*1.4);
 for(const q of [-1,1]){D.box(x+q*96,y+240,-58,26,480,26,red);D.box(x+q*96,y+14,-58,54,28,54,0xfff3dc);D.cone(x+q*96,y+520,-58,34,70,34,gold)}
 D.box(x,y+474,-58,270,26,34,red);D.box(x,y+498,-58,210,14,40,gold);
 for(let i=0;i<8;i++){const on=s.state==='clear'&&s.bell>i;D.box(x,y+i*TILE+24,-70,150,TILE-6,4,on?0xffe36a:i%2?0xfff3dc:0xf6d9a8);if(i>4)D.ball(x,y+i*TILE+24,-64,22,22,8,on?0xffffff:gold)}
 D.push(x,y+462,-30,0,0,sway);
 D.rod(0,0,0,0,-34,0,8,0x5a3a34);D.cone(0,-74,0,96,96,84,gold);D.ball(0,-44,0,56,46,52,0xffd76a);D.cyl(0,-118,0,104,14,92,0xd89a2a);D.ball(0,-130,0,20,24,20,0x8a5b1c);
 D.pop();
}
function sparks(D){
 if(s.kick?.fast){
   const a=atan2(-s.vy,s.dir*SPEED);
   D.push(s.x,-s.y+30,-17,0,0,a);for(let j=-1;j<=1;j++)D.ball(-58,j*13,0,60-18*j*j,4,4,j?0xfff2b0:0xff8721);D.pop();
 }
 for(const p of particles){
   const u=(time-p.t)/p.l,k=1-u*u;if(k<.01)continue;
   D.push(p.x+p.vx*u,-p.y-p.vy*u-78*u*u,30,0,p.spin*u,p.a+p.spin*u,k);
   if(p.kind==='star')for(let j=0;j<3;j++)D.ball(0,0,0,8,25,6,0xffdc31,0,0,j*PI/3);
   else if(p.kind==='dust')D.ball(0,0,0,17*(.55+.75*u),14*(.55+.75*u),13,0xffe9c6);
   else if(p.kind==='feather')D.ball(0,0,0,26,10,6,0xfffbe9);
   else D.ball(0,0,0,14,5,5,p.color);
   D.pop();
 }
}
function overlay(D){
 g=context;g.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);g.clearRect(0,0,W,H);g.lineCap=g.lineJoin='round';
 if(s.hurtAge<.4){g.globalAlpha=.5*(1-s.hurtAge/.4);const v=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,hypot(W,H)*.55);v.addColorStop(0,'#ff1a3800');v.addColorStop(1,'#ff1a38cc');g.fillStyle=v;g.fillRect(0,0,W,H);g.globalAlpha=1}
 for(const q of labels){
   const u=(time-q.t)/q.life,[x,y]=D.project(q.x,-q.y+46*u);
   g.globalAlpha=clamp(4*(1-u),0,1);text(q.label,clamp(x,58,W-58),y,'Bangers',q.size*(1+.14*sin(u*PI)),q.color,INK,5);g.globalAlpha=1;
 }
}
function draw(){
 const D=world7,colors=D.begin();backdrop(D,colors);
 D.course();course(D);
 D.layer?.(2);const p=groundBelow();if(p&&!s.ground)D.shadow(s.x,-p.y,0,Math.max(40,86-(p.y-s.y)*.12),46);
 steamy(D,reduced?0:time);
 D.layer?.(3);pickups(D);
 D.layer?.(4);cast7(D);
 D.layer?.(5);sparks(D);
 D.end();overlay(D);
}
