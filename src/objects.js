const shells=['#ff5f50','#27d6c0','#9b72fc','#ff89be','#ffb617'];
const yolk7=0xffba0d,gold7=0xffde38,coal7=0x302344;
function tower7(D,m){
 if(m.left>viewX+W+190||m.bottom<viewX-210)return;
 const base=-m.y,h=m.high,w=m.lip-m.right,mid=m.right+w/2;
 const trim=[0xd64630,0x26729d,0x227c6d,0x494889,0xb62138][s.stage];
 const brick=[0x7c253a,0x334a68,0x205058,0x212645,0x7e192f][s.stage];
 D.box(mid,base+h/2,0,w,h,148,brick);
 for(let j=0;j<3;j++){
   const x=m.right+66+j*54;
   D.box(x,base+h/2,76,47,h-47,9,trim);
   for(let i=1;i<=m.count;i++){
     const y=base+(i-.5)*h/m.count;
     D.box(x,y,82,32,78,5,brick);
     D.box(x,y,85,19,61,6,0xff9341);
     D.box(x,y+9,89,18,3,3,brick);
   }
 }
 for(let i=0;i<=m.count;i++){
   D.box(mid+2,base+h*i/m.count,78,w-7,14,16,brick);
   D.box(mid+2,base+h*i/m.count,86,w-5,4,7,0xef9244);
 }
 D.box(mid,base+h-9,0,w,13,169,yolk7);
 D.box(mid,base+h-2,0,w,4,164,0xffed9c);
 // The left rail is a column mounted BEHIND the running path. The pads
 // extend into the lane only after the chicken has passed underneath.
 const x=m.left-31;
 const active=s.wall?.m===m||s.wallLeap?.m===m;
 const step=s.wall?.m===m?s.wall.index:s.wallLeap?.m===m?s.wallLeap.index+1:0;
 const deployed=active?1:smooth7((s.x-m.left-43)/140);
 D.box(x,base+(h+24)/2,-112,57,h+24,44,brick);
 D.box(x,base+h*.5,-86,32,h-20,14,trim);
 for(let j=0;j<=m.count;j++)D.box(x,base+j*h/m.count,-111,75,15,63,yolk7);
 D.box(x,base+h+19,-107,80,20,73,trim);
 D.box(x,base+h+32,-107,88,8,78,gold7);
 for(let i=0;i<m.count;i++){
   const pad=wallPad(m,i), q=pad.side;
   // The bottom carriage follows a jumping entry until it docks.
   const high=i===0&&s.wall?.m===m&&!s.wall.index?Math.max(0,m.y-s.y):0;
   const center=q>0?m.right+17:m.left-17,y=-pad.y+49+high;
   const z=q>0?0:mix(-132,0,deployed);
   const lit=step===i&&!s.exitRamp&&s.x<=m.right;
   const face=lit?0x12f7d0:i<step?0x5f7782:0x06b3b7;
   const squash=s.wall?.m===m&&step===i?sin(PI*clamp(s.wall.wait/.22,0,1))*.095:0;
   const pulse=lit?1.7+1.7*sin(time*8):0;
   D.push(center-q*17*squash,y,z,0,0,0,1-squash);
   D.box(q*9,0,0,46,111,179,coal7);
   D.box(q*4,0,0,36,101,183,0x0b676e);
   D.box(-q*13,0,0,8,92,182,face);
   D.box(0,0,94,28,106,9,face);
   if(lit&&active){
     const touched=s.wall?.index===i;
     const charge=touched?clamp(1-s.wall.wait/.34,0,1):1;
     if(charge>0)D.box(q*12,(charge-1)*47,101,6,94*charge,5,0xfff384);
   }
   for(const j of [-1,1]){
     D.box(q*6,j*53,1,43,10,193,lit?gold7:0xffa632);
     D.box(q*6,j*58,1,45,4,192,coal7);
   }
   for(let k=-1;k<=1;k++){
     const cy=k*26+pulse-3;
     D.rod(-10,cy,100,0,cy+10,100,6,coal7);
     D.rod(0,cy+10,100,10,cy,100,6,coal7);
   }
   D.pop();
 }
 // Extruded curved slide follows the exact physics function.
 const n=Math.ceil((m.bottom-m.lip)/28);
 for(let i=0;i<n;i++){
   const a=mix(m.lip,m.bottom,i/n),b=mix(m.lip,m.bottom,(i+1)/n);
   if(!D.near(a,91))continue;
   const ay=-slopeY(m,a),by=-slopeY(m,b),x=(a+b)/2,y=(ay+by)/2;
   const len=hypot(b-a,by-ay),angle=atan2(by-ay,b-a);
   if(by>base+5){
    D.box(x,(by+base)/2-5,0,b-a+.7,by-base+10,139,brick);
    if(i%3===0)D.box(x,(by+base)/2-4,71,12,by-base,11,trim);
   }
   D.push(x,y,0,0,0,angle);
   D.box(0,-13,0,len+3,20,156,trim);
   D.box(0,-4,0,len+1.5,8,163,i%2?0xffc353:0xffd369);
   for(const side of [-1,1]){
     D.box(0,-7,83*side,len+3,14,9,0xff942d);
     D.box(0,-2,85*side,len+2,5,7,0xffee8b);
   }
   if(!(i%3))for(const side of [-1,1])D.box(0,.6,side*27,9,2,40,0xf16a27,0,-side*.55);
   D.pop();
 }
}
function prop7(D){
 const t=reduced?0:time;
 const near=D.near;
 for(const z of s.drums)if(near(z.x)){
   const f=(time-(z.strike??-10))*17;
   const h=16-9*sin(f)*Math.exp(-.27*f);
   D.push(z.x,-z.y,0);
   D.cyl(0,h/2+1,0,105,h+5,105,0xe42332);
   D.cyl(0,h-4,0,110,9,110,0xff4822);
   D.cyl(0,h+1,0,107,5,107,0xffcc32);
   D.cyl(0,h+3,0,91,4,91,0xffecb6);
   D.cyl(0,h+5,0,55,2,55,0xf94532);
   for(let i=-3;i<=3;i++)D.ball(52*sin(i*.4),h/2,52*cos(i*.4),6,6,6,gold7);
   // Padded face and physical double chevron on the front.
   D.box(0,-11,84,72,38,8,0x8c1f35);D.box(0,-10,89,67,35,6,0xfc4229);
   for(let i=0;i<2;i++)for(const j of [-1,1])D.rod(0,i*11-11,94,16*j,i*11-21,94,5,0xffea7d);
   D.pop();
 }
 for(const p of s.pots)if(!p.broken&&near(p.x)){
   D.push(p.x,-p.y,0);
   D.ball(0,35,0,91,54,80,coal7);
   D.cyl(0,42,0,93,10,85,0x4f5776);
   D.cyl(0,48,0,85,5,82,0xff6329);
   for(let i=-2;i<=2;i++){
    const q=sin(t*8+i*13);
    D.ball(i*15,53+q*5,4,16,12+q*5,15,gold7);
    D.cone(i*12,11,28,15,32+q*7,18,0xfb4532);
   }
   D.pop();
 }
 for(const c of s.coinsList)if(!c.taken&&near(c.x,32)){
   const bob=2*sin(c.x*.013+t*4);
   const rot=sin(c.x*.017+t*3)*.99;
   D.push(c.x,-c.y+bob,0,0,rot);
   D.cyl(0,0,0,26,6.5,26,0xc5600d,PI*.5);
   D.cyl(0,0,1,24,7,24,gold7,PI*.5);
   D.cyl(0,0,5,18,1.5,18,0xf99a0e,PI*.5);
   D.box(0,0,6,9,9,1.5,0xfffa90,0,0,PI/4);
   D.ball(-5,8,5,5,3,2,0xffffff,0,0,.52);
   D.pop();
 }
 for(const egg of s.eggs)if(!egg.taken&&!!egg.duel===!!s.boss&&near(egg.x,65)){
   const x=egg.x,y=-egg.y+4*sin(4*t+egg.i*5);
   D.push(x,y,0,0,sin(t*2)*.64,.09*sin(3*t+egg.i));
   D.ball(0,0,0,36,49,36,0xfff8e1);
   D.ball(0,-5,0,38,37,38,0xfff9de);
   for(let j=0;j<5;j++){
     const a=(j-2)*1.35+.31;
     D.ball(17*sin(a),-4,17*cos(a),10,10,7,shells[egg.i],0,a);
     D.ball(13*sin(a+.6),13,13*cos(a+.6),6,7,6,shells[egg.i]);
   }
   for(let j=0;j<3;j++){
     const a=t*2+j*PI*2/3;
     D.push(29*cos(a),32*sin(a),0,0,0,-a);
     D.ball(0,0,0,4,14,4,0xffffad);D.ball(0,0,0,12,3,4,0xffeb59);
     D.pop();
   }
   D.pop();
 }
 for(const p of s.peppers)if(!p.taken&&near(p.x,50)){
   D.push(p.x,-p.y+4*sin(t*4+p.x),0,0,.33*sin(t*2+p.x),-.53);
   for(let i=0;i<6;i++){
     const a=i/5,k=20-15*a*a;
     D.ball(-13*a*a,10-30*a,0,k,k+3,k,i<5?0xff2825:0xca1728);
   }
   D.ball(-5,8,8,4,12,3,0xffb173);
   D.cyl(0,20,0,17,5,17,0x04813d);
   D.rod(0,18,0,4,28,2,6,0x45b22c);
   D.pop();
 }
 for(const v of [...s.shots,...s.missiles]){
   const spin=t*8*(v.vx<0?1:-1);
   D.push(v.x,-v.y,0,0,0,v.type==='lid'?.19:spin);
   if(v.type==='high'){
     D.box(-4,0,0,36,24,8,0x303b5b);
     D.box(-4,0,0,34,21,9,0xcce8fa);
     D.box(22,-5,0,27,10,10,0x8c242f);
     D.ball(-15,6,6,4,4,2,coal7);
   }else if(v.type==='lid'){
     D.ball(0,0,0,62,23,62,0x168cff);D.cyl(0,0,0,65,4,65,0xbcf8ff);
     D.cyl(0,12,0,17,8,17,coal7);
   }else{
     D.ball(0,0,0,38,39,39,0x477c1e);
     for(let j=0;j<10;j++){
       const a=j*PI/5;
       D.cone(-20*sin(a),20*cos(a),0,12,15,12,j%2?0xc3dc36:0x98b929,0,0,a);
       D.cone(-12*sin(a),12*cos(a),14,10,13,10,0xbcd834,.8,0,a);
     }
   }
   D.pop();
 }
}
function flags7(D){
 function banner(x,y,finish){
  if(!D.near(x))return;
  D.push(x,-y,-53);
  const c=finish?0xff4a33:s.checkpoint?0x32edbd:0x29c4e3;
  D.cyl(0,92,0,9,186,9,coal7);D.ball(0,192,0,18,18,18,yolk7);
  for(let n=0;n<6;n++){
    const u=12*n+7,z=6*sin(n*.78-time*4);
    D.box(u,153,z,14,47,4,c);
    if(finish)for(let j=0;j<3;j++)D.box(u,141+j*12,z+3,13,12,4,(j+n)%2?coal7:0xfffaf1);
  }
  D.pop();
 }
 if(s.boss)return;
 if(s.flag)banner(s.flag.x,s.flag.p.y,false);
 banner(s.finish,s.roofs.at(-1).y,true);
 for(const j of s.jumps)if(!j.launch&&D.near(j.edge)){
   const y=-s.roofs[j.land.i-1].y;
   for(const sign of [-1,1]){
     for(let i=0;i<2;i++)D.box(j.edge-20-i*22,y+1,sign*25,10,2,39,j.high?0xee4725:0xf78a21,0,-sign*.62);
   }
 }
}
