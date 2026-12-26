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
 else if(s.perch!=null&&s.y<s.perch+TILE&&abs(s.perch-lens.lane)>TILE*1.5&&s.perch<s.floorAt(s.x)+TILE*3)lens.lane=s.perch;
 else if(s.y>lens.lane)lens.lane=Math.min(s.y+Math.max(0,s.vy)*.16,Math.max(s.y,s.floorAt(s.x)));
 // On a line, look at where it leads: down under the bird, or up over it.
 if(s.zip)lens.lane=s.y+H*(s.zip.y1<s.zip.y0?.14:.34);
 // A wall climb or a tall chain carries the view along instead.
 const top=H*(s.wall||s.kick?.42:.50);
 if(s.y<lens.lane-top)lens.lane=s.y+top;
 // On the way down a long glide, look at where it is going.
 if(s.glide>.5&&s.y>lens.lane-H*.24)lens.lane=s.y+H*.24;
 return Math.min(lens.lane,Math.max(s.floorAt(s.x+W*.2)+150,s.y+(s.wall||s.kick?H*.16:0)));
}
function chase(dt){
 // It goes back with the bird, with some slack so a wall kick stays put.
 const slack=Math.min(130,W*.14);
 // A narrow screen makes room behind the bird while it climbs between walls.
 const lead=lens.lead=follow(lens,'l',lens.lead||0,W<900&&(s.wall||s.kick)?W*.13:0,5,dt);
 lens.at=Math.max(s.x,Math.min(lens.at??s.x,s.x+slack));
 viewX=lens.at-anchor-lead;farX=s.x;
 // The nearer the bird gets to an edge, the harder the view chases it.
 const at=(Y+s.y-30-cameraY)/H,near=Math.max(0,.24-at,at-.74);
 cameraY=follow(lens,'y',cameraY,wanted(),(s.rewind>0?6:s.wall||s.kick?8:6.2)+near*90,dt);
}
function centerCam(){
 lens.lane=undefined;lens.at=s.x;lens.y=lens.l=lens.lead=0;cameraY=wanted();viewX=s.x-anchor;farX=s.x;
}
function groundBelow(){
 let best;for(const p of s.solids)if(p.l-6<=s.x&&p.r+6>=s.x&&s.y<=p.y+6&&(!best||p.y<best.y))best=p;
 return best&&{...best,deck:false};
}
// ---- Scenery ----
// Behind the course: land where the district is dry, open water where it is not.
const seas=[0,[0x0b5a78,0x49c8c0],[0x0f5a52,0x4fc09a],[0x12305c,0x4a7ab0],[0x0c3f56,0x3fa8a0]];
function far7th(D,cx,tone){
 const y=-cameraY-210,set=scenes[s.stage];
 for(const [k,a] of s.acts.entries()){
   const l=k?a.l:-9e3,r=k<3?s.acts[k+1].l:s.finish+9e3;if(r<cx-W*1.6-400||l>cx+W*1.6+400)continue;
   const x0=Math.max(l,cx-W*1.7-500),x1=Math.min(r,cx+W*1.7+500);
   if(set[k].wet)D.water({x0,x1,z0:-2500,z1:-190,y,chop:s.stage===1&&k===2?1.5:.8,deep:seas[s.stage][0],shallow:seas[s.stage][1]});
   else{
     D.box((x0+x1)/2,y-750,-1420,x1-x0,1500,2460,tone);
     // Undergrowth along the near edge of the land.
     const step=s.stage===2?120:250;if(set[k].skin!=='express'&&set[k].skin!=='freight'&&set[k].skin!=='island')for(let i=Math.ceil(x0/step);i*step<x1;i++){const x=i*step+60*rand7(i);if(D.near(x,120))bush9(D,x,y,-225-60*rand7(i+9),70+60*rand7(i+4),i&1023,s.stage===2?undefined:[0x4f8f52,0x73ab5a,0x3c7a50])}
     if(s.stage===2&&k<2)for(let i=Math.ceil(x0/520);i*520<x1;i++)if(D.near(i*520,200))tree9(D,i*520+120*rand7(i),y,-520-160*rand7(i+2),1.25+.5*rand7(i+5),i&1023);
   }
 }
}
function backdrop(D,colors){
 const cx=viewX+W*.5,t=reduced?0:time,c=colors[2],tone=Math.round(c.r*255)*65536+Math.round(c.g*255)*256+Math.round(c.b*255);
 if(D.fancy){far7th(D,cx,tone);diorama7(D);weather7(D);return}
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
const faces=[[
 {top:0xffcf6b,lip:0xfff0b0,edge:0xf08a2c,wall:[0x2f9a94,0x35a69e],trim:0x1d6f70,inset:0x1a5560,glow:0xd9cf9c},
 {top:0xffc25e,lip:0xffe9a8,edge:0xe5633a,wall:[0xa8455a,0xb44f62],trim:0x6f2a45,inset:0x54203c,glow:0xe0a35c},
 {top:0xffcb70,lip:0xffefb8,edge:0xd8643f,wall:[0x6d55a8,0x775fb4],trim:0x463577,inset:0x352762,glow:0xe0a066},
 {top:0xffc964,lip:0xffeeb0,edge:0xe0503f,wall:[0x37407f,0x3e4889],trim:0x222a5e,inset:0x1a204d,glow:0xe8b860}
],[
 {top:0xe6ab66,lip:0xfff0c0,edge:0x1fa08e,trim:0x6b4030,inset:0x3f2a30,glow:0xffd98a},
 {top:0xd9a058,lip:0xffe9b0,edge:0xe8643a,trim:0x5c4632,inset:0x3a2c2a,glow:0xffd98a},
 {top:0x9aaabd,lip:0xeef4ff,edge:0xffc23a,trim:0x34465c,inset:0x22303f,glow:0xffd98a},
 {top:0xe6ab66,lip:0xfff0c0,edge:0xf0503c,trim:0x6b4030,inset:0x3f2a30,glow:0xffd98a}
],[
 {top:0xc9d66a,lip:0xf6ffc0,edge:0x4b9a3c,trim:0x4f6a2c,inset:0x2c3f20,glow:0xfff0a0},
 {top:0xa9cfa8,lip:0xe9ffe4,edge:0x4f9a5c,trim:0x55756c,inset:0x2f4a44,glow:0xe8fff0},
 {top:0xf0b070,lip:0xffe9c0,edge:0xd8563f,trim:0x8a3c34,inset:0x4a2230,glow:0xffd070},
 {top:0xf4e2ff,lip:0xffffff,edge:0x8fd6a0,trim:0x7a6fb0,inset:0x4c4480,glow:0xfff2c0}
],[
 {top:0xd6e0ee,lip:0xffffff,edge:0xff8a5c,trim:0x2b3358,inset:0x1a2044,glow:0xffbd73},
 {top:0xcfd8f0,lip:0xffffff,edge:0xff5fd0,trim:0x241a4e,inset:0x150f36,glow:0x7df0ff},
 {top:0x9a9cb4,lip:0xe6e8ff,edge:0xffb02e,trim:0x23283f,inset:0x141828,glow:0xffd98a},
 {top:0xa4b6d6,lip:0xf2f8ff,edge:0xffb45e,trim:0x5a4a6a,inset:0x2c2a48,glow:0xfff0b8}
],[
 {top:0xffd070,lip:0xfff3c8,edge:0xd8443a,trim:0x8a2a3c,inset:0x4a1630,glow:0xffe08a},
 {top:0xeefaf6,lip:0xffffff,edge:0x3fa89c,trim:0x3f7f88,inset:0x1f4a5c,glow:0xd8fff0},
 {top:0xffd070,lip:0xfff3c8,edge:0xe0503f,trim:0x7a2350,inset:0x3c1034,glow:0xffd05a},
 {top:0xffd070,lip:0xfff3c8,edge:0xc92f4a,trim:0x8a2a3c,inset:0x4a1630,glow:0xffe08a}
]];
// Everything that is not ground: one small drawing each.
const parts={
 raft(D,q,f){
   const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y+2*sin(time*2+q.i);
   if(s.stage===4){
     // A lily pad with a lotus at one side.
     D.cyl(x,y-5,0,w,10,112,0x2f9f6b);D.cyl(x,y-1,0,w-12,4,98,0x62d08c);for(let i=0;i<5;i++)D.box(x+w*.2*cos(i*1.26),y+1,34*sin(i*1.26),w*.36,1.5,2,0x2f9f6b,0,-i*1.26);
     for(let i=0;i<7;i++)D.ball(q.l+18+10*cos(i*.9),y+12,34+10*sin(i*.9),12,24,9,i%2?0xff8fc0:0xffc4de,.3*sin(i*.9),0,-.45*cos(i*.9));D.ball(q.l+18,y+13,34,10,10,10,0xffd34d);return;
   }
   // A longtail boat: high at the bow, a ribbon for luck, an engine on a pole.
   const c=[0x1fa08e,0xe0553e,0x2f7fb8,0xe0a02c][q.i%4];
   D.box(x,y-5,0,w,10,92,0xd99a56);for(let i=-1;i<=1;i++)D.box(x+i*w*.3,y-1,0,5,5,94,0x8a5b34);
   D.box(x,y-17,0,w+10,18,100,c);D.box(x,y-11,51,w+14,6,4,0xffe08a);D.box(x,y-31,0,w-14,16,84,dim7(c,.7));
   D.rod(q.r-4,y-16,0,q.r+44,y+26,0,20,c);D.rod(q.r+40,y+22,0,q.r+50,y+48,0,11,0x8a5b34);
   for(let i=0;i<3;i++)D.ball(q.r+40-3*i,y+18-9*i,8,15,9,15,[0xff5a7a,0xffd34d,0xfff6e6][i],0,0,.4*sin(time*4+i));
   D.rod(q.l+6,y-4,10,q.l-46,y-36,10,6,0x4b566f);D.box(q.l+8,y+6,10,24,18,22,0x3a3f5c);
 },
 ferry(D,q,f){
   const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y+1.5*sin(time*2);
   D.box(x,y-6,0,w,12,112,0xe6ab66);D.box(x,y-2,56,w,6,5,0xfff0c0);
   for(let j=0;j<4;j++)D.box(x,y-26-j*24,0,w-14*j,24,116-8*j,[0x1f8f86,0xf6ead0,0xd9482f,0x6b1f33][j]);
   for(let i=0;i<w/72-1;i++){D.cyl(q.l+50+i*72,y-38,60,36,9,36,0x2b2040,PI/2);D.cyl(q.l+50+i*72,y-38,64,20,6,20,0x8a93b0,PI/2)}
   D.rod(q.r-8,y-10,0,q.r+48,y+34,0,24,0x1f8f86);garland7(D,q.r+44,y+30,8,1.3,.12*sin(time*2));
   // Its canopy stands behind the deck, so it never hides a jump.
   for(const u of [.2,.5,.8])D.cyl(q.l+w*u,y+64,-66,7,128,7,0xfff3d8);for(let i=0;i<8;i++)D.box(q.l+w*(.14+.09*i+.045),y+130,-66,w*.09,9,60,i%2?0xfff3d8:0xe8485a);
   if(q.going&&q.l<q.ride)for(let i=0;i<8;i++){const u=(time*1.6+i/8)%1;D.ball(q.l-20-u*120,y-86-6*u,40*sin(i*3),52*(1-u),20*(1-u),30*(1-u),0xf2fffb)}
 },
 float(D,q,f){
   const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y;
   D.box(x,y-7,0,w,14,112,0xffd070);D.box(x,y-3,56,w,6,5,0xfff3c8);D.box(x,y-44,0,w-10,60,106,0xc92f4a);
   swag7(D,q.l+8,q.r-8,y-18,60,34,17);for(let i=0;i<w/84;i++){const u=q.l+42+i*84;D.box(u,y-44,56,30,30,6,0xffc04a,0,0,PI/4);D.ball(u,y-44,61,15,15,6,i%2?0x1fa08e:0xfff3dc)}
   for(let i=0;i<w/120;i++){D.cyl(q.l+60+i*120,y-86,44,48,16,48,0x2b2040,PI/2);D.cyl(q.l+60+i*120,y-86,54,30,6,30,0xffc04a,PI/2)}
   for(const e of [-1,1]){D.cyl(x+e*(w/2-12),y+70,-60,12,140,12,0xffc04a);D.cone(x+e*(w/2-12),y+158,-60,30,60,30,0xffd98a)}
   for(let i=0;i<w/40;i++)D.ball(q.l+20+i*40,y+6,-52,34,30+8*(i%3),26,[0xff8fb0,0xffc233,0xfff6e6][i%3]);
 },
 lift(D,q){
   // A shipping container on a crane.
   const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y,c=[0xd9482f,0x2f7fb8,0x3f9a6a][q.i%3];
   D.box(x,y-3,0,w,6,112,0xb7c4d4);D.box(x,y-56,0,w-4,100,106,c);for(let i=0;i<w/24-1;i++)D.box(q.l+24+i*24,y-56,55,8,86,4,dim7(c,.76));
   D.box(x,y-10,54,w,8,6,dim7(c,.7));D.box(x,y-104,54,w,8,6,dim7(c,.7));script7(D,x,y-54,60,1.1,0xfff6e6,q.i,4);
   for(const e of [-1,1])D.rod(x+e*(w/2-6),y,-40,x,y+260,-60,5,0x2b2040);D.rod(x,y+260,-60,x,y+1500,-60,8,0x2b2040);D.box(x,y+262,-60,50,30,30,0xffc23a);
 },
 gondola(D,q){
   const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y,c=[0xd8563f,0x2fa08f,0xe0a02c][q.i%3];
   D.box(x,y-5,0,w,10,104,0xffe9b0);D.box(x,y-58,0,w-16,96,96,c);D.box(x,y-54,49,w-50,52,4,0x9fe6f0);for(let i=-1;i<=1;i++)D.box(x+i*w*.2,y-54,52,6,54,3,0xfff3dc);D.box(x,y-104,0,w-40,10,90,dim7(c,.7));
   for(const e of [-1,1])D.rod(x+e*w*.3,y,-50,x,y+190,-70,7,0x4a3a4c);D.cyl(x,y+192,-70,34,12,34,0x4a3a4c,PI/2);
   D.rod(x-900,y+150,-70,x+900,y+240,-70,5,0x4a3a4c);
 },
 girder(D,q){
   const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y,c=0xe0553e;
   D.box(x,y-5,0,w,10,104,0xd6e0ee);D.box(x,y-16,50,w,14,8,c);D.box(x,y-62,50,w,12,8,c);const n=Math.round(w/52),d=w/n;
   for(let i=0;i<n;i++)D.rod(q.l+i*d,y-(i%2?20:58),50,q.l+(i+1)*d,y-(i%2?58:20),50,8,dim7(c,.85));
   for(const e of [-1,1])D.rod(x+e*(w/2-8),y,-46,x+e*(w/2-8),y+1400,-46,5,0x2b2040);
 },
 flip(D,q){
   // On: a lit neon block. Off: only its outline, waiting for the next jump.
   const on=there(s,q),w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y,c=q.flip?0x35c8ff:0xff4f8a,pop=on?1:.9;
   D.shine?.(on?.34:.05);
   if(on){D.box(x,y-14,0,w,28,96,dim7(c,.55));D.box(x,y-4,0,w-4,9,98,c);D.box(x,y-15,49,w-10,14,3,0xffffff);D.box(x,y-15,51,w-16,9,3,c)}
   else for(const [a,b,u,v] of [[0,-3,w,4],[0,-26,w,4],[-w/2+2,-14,4,26],[w/2-2,-14,4,26]])D.box(x+a,y+b,40,u*pop,v,4,dim7(c,.75));
   for(let i=0;i<Math.floor(w/44);i++)D.box(q.l+28+i*44,y-15,on?53:42,q.flip?16:7,q.flip?5:12,3,on?0xffffff:dim7(c,.6));
   D.shine?.(0);
 },
 naga(D,q){
   // One drawing for the whole animal, from its first piece.
   if(!q.first)return;
   const all=s.solids.slice(q.i,q.i+q.n),t=time;
   for(const [i,p] of all.entries()){
     const n=all[i+1]||p,x=(p.l+p.r)/2,u=(i+.5)/q.n,d=p.r-p.l;if(!D.near(x,80))continue;
     const a=Math.atan2(-(n.y-p.y),d),r=Math.min(1,.45+u*6,.6+(1-u)*5);
     D.push(x,-p.y,0,0,0,a);D.cyl(0,-40*r,0,76*r,d+5,96*r,i%2?0x149a78:0x1fb58c,0,0,PI/2);D.box(0,-3,0,d+4,7,70*r,i%2?0xffd24a:0xffe58a);D.ball(0,-62*r,0,d+12,36*r,84*r,0xffe9b8);
     D.ball(0,-32*r,47*r,d*.95,30*r,9,i%2?0x7fe0b0:0xffc233);D.pop();
     if(i%7===3)D.rod(x,-p.y-60*r,-10,x,-p.y-900,-10,10,0xc98a3a);
   }
   const p=all.at(-1),hx=p.r+10,hy=-p.y-6+5*sin(t*3);if(!D.near(hx,260))return;
   D.push(hx+34,hy+6,-120,0,0,.08*sin(t*3-.6),1.25);
   D.ball(0,0,0,92,76,82,0x1fb58c);D.ball(46,-8,0,88,38,56,0x2fc79a);D.ball(44,-30-7*sin(t*5),0,76,17,48,0x149a78);D.box(46,-21,0,72,9,44,0xc92f4a);D.ball(84,4,0,22,24,30,0xffc233);
   D.ball(22,20,30,33,30,18,0xffffff);D.ball(31,20,35,14,17,9,0x291b37);D.ball(18,38,29,46,10,14,0xffc233,0,0,.25);
   for(const e of [56,74])D.cone(e,-21,20,8,16,7,0xffffff,PI);
   for(let i=0;i<5;i++)D.cone(14-i*13,68+[30,14,4,-6,-14][i],0,32-i*3,[118,92,72,54,38][i],16,i%2?0xe8485a:0xffc233,0,0,.18+.22*i);
   D.pop();
 },
 rocket(D,q){
   const x=(q.l+q.r)/2,y=-q.y,a=q.hit===undefined?9:s.age-q.hit,lit=a<.9,up=lit?1700*a*a:0;
   D.box(x,y-30,0,78,14,84,0x7a3a34);for(const e of [-1,1])D.rod(x+e*30,y-34,20,x+e*16,y-4,10,8,0x7a3a34);
   if(up>900)return;
   for(const e of [-1,0,1]){D.cyl(x+e*22,y-18+up,0,20,38,20,[0xe8325a,0xffc233,0x2fa0c8][e+1]);D.cone(x+e*22,y+10+up,0,24,22,24,0xfff3dc);D.box(x+e*22,y-16+up,10,21,6,3,0xfff3dc);
     if(lit)D.cone(x+e*22,y-54+up,0,18,40+14*sin(time*50+e),18,0xffb02e,PI);else D.ball(x+e*22,y-40,0,7+4*sin(time*20+e),8,7,0xffe36a)}
   for(let i=0;i<2;i++)for(const e of [-1,1])D.box(x+e*13,y+44+i*16+5*sin(time*6)+up,0,30,7,4,0xffe36a,0,0,-e*.6);
 },
 signal(D,q,f){
   // Hung from the wires: something to stay under.
   const w=q.r-q.l,x=(q.l+q.r)/2,h=q.b-q.y,y=-q.y-h/2;
   D.box(x,y,0,w,h,96,0x2b3358);D.box(x,y,2,w-12,h-12,96,0x3c4678);for(let i=0;i<3;i++)D.cyl(x,y+h*.28-i*h*.28,52,w*.42,8,w*.42,i===Math.floor(time*2)%3?[0xff5a4a,0xffc23a,0x43e08f][i]:0x1a2044,PI/2);
   for(let i=0;i<6;i++)D.box(q.l+w*(i+.5)/6,-q.b+5,49,w/7,10,4,i%2?0x2b2040:0xffc23a);D.rod(x,-q.y,0,x,-q.y+1200,0,12,0x2b3358);
 },
 roof(D,q,f){
   // The tunnel above the tunnel.
   const w=q.r-q.l,x=(q.l+q.r)/2,h=Math.min(q.b-q.y,H*1.2),low=-q.b;
   D.box(x,low+h/2,0,w,h,104,f.trim);D.box(x,low+5,0,w+4,10,108,f.edge);D.box(x,low+20,53,w,12,4,dim7(f.edge,.6));
   const n=Math.max(1,Math.round(w/150)),d=w/n;for(let i=0;i<n;i++){const u=q.l+d*(i+.5);if(!D.near(u,d))continue;for(let r=0;r<h/110-1;r++)D.box(u+(r%2?30:-30),low+88+r*110,53,d*.62,70,3,dim7(f.trim,1.16+.1*((i+r)%2)));D.box(u,low-4,30,54,7,16,0xfffbe0)}
 },
 gantry(D,q,f){
   const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y;
   D.box(x,y-5,0,w,10,100,f.top);D.box(x,y-2,50,w,5,5,f.lip);D.box(x,y-17,48,w,14,6,f.edge);const n=Math.max(1,Math.round(w/48)),d=w/n;
   for(let i=0;i<n;i++)D.rod(q.l+i*d,y-(i%2?24:50),40,q.l+(i+1)*d,y-(i%2?50:24),40,7,f.trim);D.box(x,y-52,40,w,8,8,f.trim);
   for(const e of [q.l+12,q.r-12])D.rod(e,y-20,-40,e,y-1000,-46,14,f.trim);
 }
};
// Zip lines, from pole to pole, with a trolley while they are in use.
function wires(D){
 for(const z of s.zips)if(z.x1>viewX-160&&z.x0<viewX+W+160){
   const n=Math.ceil((z.x1-z.x0)/70);for(let i=0;i<n;i++){const a=mix(z.x0,z.x1,i/n),b=mix(z.x0,z.x1,(i+1)/n);if(D.near(a,90))D.rod(a,-wire(z,a),0,b,-wire(z,b),0,6,0xffe9b0)}
   for(const [x,y,e] of [[z.x0,z.y0,-1],[z.x1,z.y1,1]]){D.rod(x,-y+10,-20,x,-y-2400,-60,14,0x7a4a30);D.ball(x,-y+12,0,26,26,26,0xff4a3c);for(let i=0;i<3;i++)D.box(x+e*(16+i*15),-y+16+4*sin(time*5-i),0,15,22-i*5,3,i%2?0xffc53a:0xff4a3c)}
   if(s.zip===z){const y=-wire(z,s.x);D.ball(s.x,y,0,18,18,15,0x4b566f);D.rod(s.x,y,0,s.x+2,y-12,0,6,0x2b2040);D.rod(s.x-14,y-13,0,s.x+16,y-13,0,7,0xff4a3c)}
 }
}
// Water stands in front of whatever is in it, up to its own level.
function water(D,colors){
 if(D.fancy){
   const c=s.stage===4?[0x0a3a50,0x46b8a8]:[0x0a5570,0x4fcfc4];
   for(const p of s.pools){const x0=Math.max(p.l,viewX-260),x1=Math.min(p.r,viewX+W+260);if(x1>x0)D.water({x0,x1,z0:-200,z1:62,y:-p.y,drop:H*1.4,chop:.62,deep:c[0],shallow:c[1]})}
   return;
 }
 const c=colors[2],tone=k=>Math.round(c.r*255*k)*65536+Math.round(c.g*255*k)*256+Math.round(c.b*255*k),t=reduced?0:time;
 for(const p of s.pools){
   const a=Math.max(p.l,viewX-200),b=Math.min(p.r,viewX+W+200);if(b<=a)continue;
   const x=(a+b)/2,y=-p.y,w=b-a,deep=H*1.3;
   D.box(x,y-deep/2-20,-70,w,deep,280,tone(.82));D.box(x,y-10,-70,w,20,284,tone(1.02));
   for(let i=0;i<Math.ceil(w/90);i++){const u=a+((i*97.3+t*36*(i%2?1:-1))%w+w)%w;D.ball(u,y-24-i*53%150,74,44+22*sin(i*5+t),6,6,i%3?tone(1.25):0xc8fff4)}
   for(let i=0;i<w/64+1;i++){const u=Math.floor(a/64)*64+i*64;if(u>p.l&&u<p.r)D.ball(u,y+1+3*sin(t*3+i*1.3+Math.floor(a/64)*1.3),66,66,11,14,0xe4fff8)}
 }
}
function course(D){
 const seen=(a,b)=>b>viewX-120&&a<viewX+W+120,ink=0x2b2040,deep=104,ground=[];
 for(const q of s.solids){
   if(!seen(q.l,q.first?q.l+q.span:q.r))continue;
   // Fronts run down past the bottom of the screen, however high the roof is.
   const reach=Math.max(300,H*1.05,cameraY+H-Y+90-q.y);
   if(parts[q.kind]){parts[q.kind](D,q,faces[s.stage][actAt((q.l+q.r)/2)],reach);continue}
   // Everywhere but the market the ground is a boat, a train, a temple...
   if(q.kind==='shop'&&s.stage){ground.push({l:q.l,r:q.r,y:q.y,i:q.i,kind:q.i%3,act:actAt(q.l+Math.min(200,(q.r-q.l)/2))});
     // Tall ones need more wall than the art comes with.
     const skin=scenes[s.stage][ground.at(-1).act].skin,wall={containers:0x26384c,moss:0x5b706c,cloister:0x7a3029,palace:0xc9b48e,marble:0x9fc4c4,express:0x1b2340,freight:0x1a2038}[skin];
     if(wall&&reach>850)D.box((q.l+q.r)/2,-q.y-800-(reach-800)/2,-3,q.r-q.l,reach-800,132,wall);continue}
   const f=faces[s.stage][actAt((q.l+Math.min(q.r,q.l+400))/2)],y=-q.y,w=q.r-q.l,x=(q.l+q.r)/2;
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
     D.box(x,y-foot/2,3,w-14,foot-14,deep,f.wall?.[0]??dim7(f.trim,1.35));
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
   if(D.leaf&&!tower)clutter9(D,q.l,q.r,y,z,q.i);
   const n=Math.max(1,Math.round(w/TILE)),d=w/n;
   for(let i=0;i<n;i++){const u=q.l+d*(i+.5);if(seen(u-d,u+d))D.box(u,y-7,0,d+.4,14,deep+6,i%2?f.top:dim7(f.top,.95))}
   D.box(x,y-22,2,w+2,15,deep+6,f.edge);D.box(x,y-2.2,z+4,w,5,5,f.lip);
 }
 if(ground.length){s.roofs=ground;platforms7(D);s.roofs=[]}
 wires(D);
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
// Steam, wind and spray as soft sprites: slow round puffs with a faster core.
function vapour(D,t){
 const st=s.stage,warm=st===0,c=[0xfff1de,0xe8fbff,0xf2fff4,0xbfe8ff,0xe2fff8][st],spark=[0,0x9fe0ff,0x9fdc5a,0x5fb0ff,0xffa6cf][st];
 for(const q of s.steams){
   const x=(q.l+q.r)/2,w=q.r-q.l,lo=-q.foot,h=q.foot-q.top;if(!D.near(x,w+80))continue;
   if(warm){D.ball(x,lo-10,-20,w*1.1,90,90,0x3a3450);D.cyl(x,lo+22,-20,w*1.14,12,96,0x8a90a8)}
   for(let i=0;i<34;i++){const u=(t*(.30+.10*(i%3))+i*.618034)%1,k=sin(PI*Math.min(1,u*1.04))**.6,at=sin(i*12.9898)*.5;D.puff(x+w*(.8*at+.10*sin(t*1.6+i)),lo+20+u*(h+60),-46+24*(i%4),(warm?64:52)*(.55+.75*u),c,(warm?.34:.17)*k,0,i+t*.35*(i%2?1:-1))}
   for(let i=0;i<22;i++){const u=(t*(.9+.3*sin(i*7))+i*.381)%1,k=sin(PI*u);D.puff(q.l+(i*.618%1)*w,lo+u*(h+40),20*sin(i),3.2,0xffffff,.5*k,2,0,16,1.3);if(!warm&&i%2)D.puff(q.l+(i*.377%1)*w+14*sin(u*9),lo+u*(h+30),10,st===2?8:5,spark,.95*k,st===2?3:1,t*4+i,1,st===2?1:2)}
   for(const e of [q.l+24,q.r-24])for(let i=0;i<2;i++){const u=(t*.7+i*.5)%1;D.shine(.12);for(const a of [-1,1])D.box(e+a*12,lo+h*.25+u*h*.75,-6,30*sin(PI*u)+2,8,5,0xffffff,0,0,-a*.62);D.shine(0)}
 }
}
function steamy(D,t){
 if(D.fancy){vapour(D,t);return}
 if(s.stage){
   // Wind through leaves, tunnel fans, or a fountain: streaks that all go up.
   const c=[0,0xe4fff8,0xf4fffb,0x9fe8ff,0xd8fff4][s.stage],d=[0,0x8fd8f0,0x8bd35f,0x5fa8ff,0xff9fcb][s.stage];
   for(const q of s.steams)if(D.near((q.l+q.r)/2,q.r-q.l+80)){
     const w=q.r-q.l,lo=-q.foot,h=q.foot-q.top;
     for(let i=0;i<30;i++){const u=(t*(.6+.16*sin(i*7))+i*.381)%1,k=sin(PI*u),x=q.l+(i*.618%1)*w+12*sin(u*7+i),y=lo+u*(h+40);D.rod(x,y,-30-20*(i%3),x+5*sin(u*9),y+70*k+10,-30-20*(i%3),6*k+.8,i%3?c:d);if(i%4===0)D.ball(x+18,y,-12,17,s.stage===2?6:15,10,d,t*3+i,0,t*4+i)}
     for(const x of [q.l+24,q.r-24])for(let i=0;i<2;i++){const u=(t*.7+i*.5)%1;for(const e of [-1,1])D.box(x+e*12,lo+h*.25+u*h*.75,-6,30*sin(PI*u)+2,8,5,0xffffff,0,0,-e*.62)}
   }
   return;
 }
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
// The same bursts as below, as light and dust instead of little solids.
function bursts(D){
 if(s.kick?.fast){const a=atan2(-s.vy,s.dir*SPEED);for(let j=0;j<5;j++)D.puff(s.x-cos(a)*(26+j*13),-s.y+30-sin(a)*(26+j*13),0,15-2*j,0xffb04a,.5-.08*j,1,0,1,2)}
 if(s.zip&&!reduced)for(let i=0;i<7;i++){const u=(time*5+i/7)%1;D.puff(s.x-8-u*62,-wire(s.zip,s.x)-u*u*46+7*sin(i*5),10,3.4*(1-u),0xffc860,1,1,0,1,5)}
 if(s.glide>.3)for(let j=0;j<4;j++){const u=(time*2.4+j*.25)%1;D.puff(s.x-26-u*90,-s.y+30+12*sin(j*2.5)-12*u,4,2.6,0xffffff,.5*(1-u)*s.glide,2,PI/2,9,1.2)}
 for(const p of particles){
   const u=(time-p.t)/p.l,k=1-u*u;if(k<.01)continue;const x=p.x+p.vx*u,y=-p.y-p.vy*u-78*u*u;
   if(p.kind==='star'){D.puff(x,y,34,15*k,0xffd23a,1,1,0,1,3.4);D.puff(x,y,35,4.5*k,0xffffff,1,1,0,1,4)}
   else if(p.kind==='dust')D.puff(x,y,34,9+22*u,0xeadcc4,.62*k,0,p.a+p.spin*u*.4);
   else if(p.kind==='feather')D.puff(x,y,34,12,0xfffaf0,k,3,p.a+p.spin*u);
   else D.puff(x,y,34,5*k,p.color||0xffb04a,1,1,0,1,3.6);
 }
 // Wash behind anything that is under way.
 for(const q of s.solids)if(q.kind==='ferry'&&q.going&&q.l<q.ride&&D.near(q.l))for(let i=0;i<16;i++){const u=(time*1.5+i/16)%1;D.puff(q.l-10-u*150,-q.y-104+26*sin(PI*u)*rand7(i),30*sin(i*3)+20,16+26*u,0xf2fffd,.55*(1-u),0,i)}
 for(const q of s.solids)if(q.kind==='rocket'&&q.hit!==undefined&&s.age-q.hit<1.3){const a=s.age-q.hit;for(let i=0;i<20;i++){const u=i/20,y=-q.y+Math.min(1700*a*a,900)*u;D.puff((q.l+q.r)/2+14*sin(i*4+time*3),y,8,20+46*a,0xfff0dc,.5*(1-a/1.3)*(1-u*.4),0,i)}for(let i=0;i<16;i++)D.puff((q.l+q.r)/2+40*sin(i*7)*a*2,-q.y+1700*a*a-30-50*rand7(i),14,6,0xffa040,Math.max(0,1-a*1.6),1,0,1,6)}
}
function sparks(D){
 if(D.fancy){bursts(D);return}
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
 D.course();course(D);water(D,colors);
 D.layer?.(2);const p=groundBelow();if(p&&!s.ground)D.shadow(s.x,-p.y,0,Math.max(40,86-(p.y-s.y)*.12),46);
 steamy(D,reduced?0:time);
 D.layer?.(3);pickups(D);
 D.layer?.(4);cast7(D);
 D.layer?.(5);sparks(D);
 D.end();overlay(D);
}
