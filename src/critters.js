// Everyone on the roofs who is not a cook. Each has its own outline and its
// own way of moving, so it can be told apart long before it matters.
// All of them face left, toward the bird, with their feet at the origin.
function critter7(D,e,dead=false){
 const ink=0x291b37,t=reduced?0:time,n=e.n||0,leg=e.leg||0;
 const flash=e.reel!==undefined&&s.age-e.reel<.35;
 if(e.type==='dog'){
   const run=e.awake&&!dead,up=!run&&!dead?0:1,fur=n%2?0xd9914a:0x8f6a52,pale=0xf6dcae;
   const a=leg,b=run?3*sin(a):0;
   D.push(0,b,0,0,0,run?.06*sin(a+.8):0);
   D.ball(4,mix(13,25,up),0,54,mix(24,27,up),29,fur);
   D.ball(-2,mix(9,20,up),0,36,18,25,pale);
   for(const j of [-1,1])for(const q of [-1,1]){
     const w=run?14*sin(a+(q>0?1.7:0)+j*.3):0;
     if(up)D.rod(q*17+4,18,j*8,q*17+4+w,3+Math.max(0,cos(a+(q>0?1.7:0)))*7,j*9,8,fur);
     else D.ball(q*18+4,4,j*11,20,8,9,fur);
   }
   D.rod(28,mix(16,31,up),0,45,mix(12,47,up)+4*sin(t*16+n),2,8,fur);
   D.push(-26,mix(15,37,up)+(run?0:1.2*sin(t*2+n)),0,0,0,run?.05*sin(a):.12);
   D.ball(0,0,0,29,27,28,fur);D.ball(-13,-4,0,20,14,17,pale);D.ball(-22,-1,0,7,6,8,ink);
   for(const j of [-1,1]){
     D.cone(5,run?13:11,j*9,11,17,7,run?fur:0x5d3f38,0,0,run?-.5:-.9);
     if(up)D.ball(-10,4,j*9,6,7,5,ink);else D.box(-11,2,j*9,7,2,4,ink);
   }
   if(run){D.ball(-15,-10,0,11,5+3*abs(sin(a)),11,0x7e2036);D.box(-15,-12,0,6,3,8,0xff7a86)}
   D.cyl(9,-9,0,24,5,24,0xe23a48,0,0,1.1);D.pop();
   if(!up)for(let k=0;k<2;k++){const f=(t*.5+k*.5)%1;D.push(-34-14*f,34+30*f,0,0,0,.2,1-f*.4);D.box(0,5,0,10,2.6,2,0xffffff);D.box(0,0,0,2.6,11,2,0xffffff,0,0,-.75);D.box(0,-5,0,10,2.6,2,0xffffff);D.pop()}
   D.pop();
 }else if(e.type==='monkey'){
   const air=clamp((e.p.y-e.y)/110,0,1),low=dead?1:air,fur=0x8a5236,face=0xf3bf93;
   const k=dead?1:1+.16*(air-.4)-.22*Math.exp(-((air/.12)**2));
   D.push(0,0,0,0,.35,0,1,k);
   D.ball(0,22,0,31,32,29,fur);D.ball(-6,20,0,22,24,24,face);
   for(const j of [-1,1]){
     D.rod(2,12,j*9,-3-5*low,mix(3,-3,low),j*13,8,fur);D.ball(-6-5*low,mix(3,-4,low),j*13,14,7,9,face);
     const up=mix(8,50,low);D.rod(-1,31,j*13,-8-7*low,up,j*(20+5*low),7,fur);D.ball(-9-7*low,up,j*(20+5*low),9,9,9,face);
   }
   for(let i=0;i<5;i++){const a=.5+i*.55,r=13+i*2;D.ball(13+r*sin(a)*.9+i*2,12+i*7,0,8,9,8,fur)}
   D.push(-3,45,0,0,0,.06*sin(t*7+n));
   D.ball(0,0,0,33,30,31,fur);D.ball(-8,-3,0,23,21,25,face);
   for(const j of [-1,1]){D.ball(3,3,j*17,11,13,7,face);D.ball(-17,3,j*6,5,7,5,ink);D.ball(-19,5,j*6,2,2,2,0xffffff)}
   D.ball(-18,-7,0,8,low>.5?7:3,11,0x7e2036);
   D.ball(0,13,0,30,9,28,n%2?0xff5a3c:0x18b6a4);D.cone(10,18,0,10,14,6,n%2?0xff5a3c:0x18b6a4,0,0,-.9);
   D.pop();D.pop();
 }else if(e.type==='crow'){
   const kind=s.stage===3?(e.p.act===2?'bat':e.p.act===1?'drone':'gull'):s.stage===1?'gull':s.stage===2?'swift':'pigeon';
   const f=sin(t*(kind==='bat'?17:12)+n*1.3),fold=dead?.9:f;
   if(kind==='drone'){
     D.push(0,17,0,0,0,.07*sin(t*3+n));
     D.ball(0,0,0,44,26,40,0x2a3560);D.box(0,1,0,46,6,42,0x26e0ff);
     D.ball(-17,1,0,16,17,22,0x0f1735);D.ball(-23,1,0,8,9,12,flash||sin(t*8)>0?0xff3d6e:0xff9ab0);
     for(const q of [-1,1])for(const j of [-1,1]){D.rod(q*12,6,j*12,q*27,14,j*25,4,0x7f8cc0);D.cyl(q*27,17,j*25,30,2.4,30,0xbfe9ff);D.box(q*27,18,j*25,31,2,4,0xffffff,0,t*31+q,0)}
     D.box(0,-15,0,20,9,18,0xffb52e);
     D.pop();
   }else{
     const c={bat:0xb084f0,gull:0xfdf8ea,swift:0x2b7f93,pigeon:0x8f9bc4}[kind],w={bat:0x8257d0,gull:0xb9cfe0,swift:0x195e74,pigeon:0x5f6ba0}[kind];
     D.push(0,17,0,0,0,-.05+.05*f);
     D.ball(0,0,0,44,27,27,c);D.ball(-18,6,0,23,22,22,kind==='pigeon'?0x3f8f8c:c);
     D.cone(-33,4,0,9,15,9,0xffa62a,0,0,PI/2);
     for(const j of [-1,1]){
       D.ball(-24,9,j*8,5,6,4,ink);D.ball(-25,11,j*9,2,2,2,0xffffff);
       D.push(3,5,j*9,-j*(.25+.85*fold),0,0);
       D.ball(3,0,j*19,30,6,42,w);D.ball(10,-1,j*37,20,5,28,c);
       if(kind==='bat')for(let q=0;q<3;q++)D.cone(15,0,j*(14+q*13),9,16,5,w,0,0,-PI/2);
       D.pop();
       if(kind==='bat')D.cone(-14,20,j*7,9,16,6,c);
     }
     D.ball(26,1,0,24,7,18,w);
     D.pop();
   }
 }else if(e.type==='croc'){
   // Straight up out of the canal, mouth first, and back down again.
   const rise=dead?1:clamp((e.p.y+120-e.y)/130,0,1),open=dead?.7:.18+.5*rise*abs(sin(t*9+n));
   const g=0x3fa05a,d=0x257a4b,belly=0xf4e7a0;
   D.ball(0,-62,0,72,150,64,g);D.ball(-12,-62,0,54,140,58,belly);
   for(let i=0;i<4;i++)D.cone(33,-20-i*27,0,15,20,20,d,0,0,-PI/2);
   for(const j of [-1,1]){D.rod(-10,-44,j*26,-34,-30+6*sin(t*8+j),j*40,13,g);D.ball(-37,-28+6*sin(t*8+j),j*41,16,12,14,d)}
   for(const q of [-1,1]){
     D.push(q*9,2,0,0,0,-q*open);
     D.box(q*5,24,0,16,48,44,q>0?g:0x51b26a);D.ball(q*5,46,0,19,17,44,q>0?g:0x51b26a);
     D.box(-q*4,22,0,4,40,38,0xd8465c);
     for(let i=0;i<4;i++)for(const j of [-1,1])D.cone(-q*7,12+i*10,j*17,6,9,6,0xfffbe8,0,0,q*PI/2);
     D.pop();
   }
   for(const j of [-1,1]){D.ball(20,14,j*19,19,20,17,d);D.ball(13,17,j*24,12,13,9,0xffe04a);D.ball(9,17,j*27,5,10,5,ink)}
 }else if(e.type==='lantern'){
   // A khom loi, the paper sky lantern, lit from underneath.
   const sway=.09*sin(t*1.9+n),pulse=.5+.5*sin(t*3+n),c=[[0xffd98a,0xffe9b8],[0xffb45e,0xffd08a],[0xffc4d0,0xffe2e6],[0x9fe6f0,0xd2f8fa]][s.stage===3?3:s.stage===2?0:n%3];
   D.push(0,0,0,0,0,sway,1.14);
   D.cyl(0,20,0,54,34,54,c[0]);D.ball(0,37,0,54,24,54,c[1]);D.cone(0,-1,0,48,18,48,dim7(c[0],.86),PI);D.ball(0,1,0,22,18+7*pulse,22,0xfff2a8);
   for(let i=0;i<6;i++)D.box(27*cos(i*PI/3),20,27*sin(i*PI/3),4,34,4,dim7(c[0],.8));
   D.cyl(0,4,0,51,5,51,0xff9a3c);
   D.pop();
 }else if(e.type==='lion'){
   // Two dancers under one patchwork cloth, led by a Phi Ta Khon ghost mask.
   // The second one is always half a step late.
   const a=leg,b=dead?0:3*sin(a*2),hurt=flash?1:0,weak=e.hp<2||dead,patch=weak?[0xffb84a,0xffd98a,0xf08a5a,0xfff0c8,0xe8c04a]:[0xe8325a,0x2fa0c8,0xffc233,0x8a55d0,0x2fae78],cream=0xfff4d8;
   for(const [x,ph] of [[-20,0],[34,1.4]])for(const j of [-1,1]){
     const w=12*sin(a+ph+(j>0?PI:0)),u=6*Math.max(0,cos(a+ph+(j>0?PI:0)));
     D.rod(x,28,j*11,x+w,6+u,j*12,13,patch[j>0?3:1]);D.cyl(x+w,11+u,j*12,17,6,17,0xffc233);D.ball(x+w-3,4+u,j*12,20,9,13,ink);
   }
   for(let i=0;i<5;i++){
     const x=50-i*17,y=43+b+4*sin(a*2-i*.9);
     D.ball(x,y,0,37,43,56,patch[i]);D.ball(x,y+16,0,30,16,42,patch[(i+2)%5]);
     for(const j of [-1,1])D.box(x,y-1,j*27,15,15,5,patch[(i+3)%5],0,0,.3*(i%2?1:-1));
     for(const j of [-1,1])D.cone(x,y-26,j*20,13,16,9,patch[(i+1)%5],PI);
   }
   // Cowbells on the belt announce them from down the street.
   for(let i=0;i<3;i++)D.cone(44-i*26,25+b+2*sin(a*3+i),29,11,13,11,0xffd24a);
   D.push(-32,58+b+(dead?0:4*sin(a*2+1)),0,0,0,.09*sin(a)-.18*hurt);
   D.ball(0,0,0,44,66,58,cream);D.ball(-6,-2,0,42,60,54,weak?0xffe0a0:0xfff8e8);
   // Long curved nose, wide painted eyes and a grin from ear to ear.
   for(let i=0;i<5;i++)D.ball(-24-i*8,3+i*i*1.3,0,17-i*2,17-i*2,15-i*2,i%2?0xffc233:0xe8325a);
   D.ball(-19,-17,0,22,17,42,0x7a1530);for(let i=-2;i<=2;i++)D.box(-28,-15,i*7,5,8,5,0xffffff);
   for(const j of [-1,1]){
     D.ball(-17,14,j*16,18,25,18,0x2fae78);D.ball(-21,14,j*17,15,hurt?5:19,14,0xffffff);if(!hurt)D.ball(-27,14,j*18,8,11,7,ink);
     D.rod(-19,30,j*7,-13,31,j*25,5,0xe8325a);D.ball(-16,-5,j*22,13,13,9,0xe8325a);D.ball(3,2,j*29,16,27,8,0xffc233,j*.4);
   }
   // The tall hat is a bamboo steamer for sticky rice, worn upside down.
   D.cone(4,60,0,38,74,38,0xd9a55c);D.cone(4,57,0,41,60,41,0xe8bd78,0,0,0);D.cyl(3,31,0,46,8,46,0xe8325a);
   for(let i=0;i<3;i++)D.cyl(4,44+i*13,0,31-i*8,4,31-i*8,i%2?0x2fa0c8:0xb87a3a);
   D.ball(4,97,0,10,10,10,0xffc233);
   D.pop();
 }else extras7[e.type]?.(D,e,dead);
}
