// What each district looks like: its light, its weather and everything that
// goes by behind the roofs. Pieces belong to the district they stand in, so
// the next one is always coming into view on the horizon.
// tones: sky, haze, ground, sun.
const scenes=[
 [{tones:[0x0bbfdf,0xffd19b,0x39acc0,0xffe8b5],light:1,skin:'shop',marks:['windsocks']},
  {tones:[0xc9435c,0xffbd78,0x99474f,0xffd28a],light:.94,lit:1,skin:'shop',marks:['metro']},
  {tones:[0x5b45ac,0xffa56c,0x7a5590,0xffb45e],light:.9,lit:1,skin:'mount',marks:['balloons','windsocks']},
  {tones:[0x161548,0x7d489a,0x2c2a5c,0xffcf7a],light:.45,lit:1,night:1,skin:'shop',marks:['wheel']}],
 [{tones:[0x389ef6,0xacf5f2,0x21b2c2,0xffebaa],light:1,wet:1,skin:'boat',marks:['ferry']},
  {tones:[0x3f9f8e,0xf7e7a2,0x2f9a80,0xffe08a],light:1,wet:1,skin:'stilts',marks:['banyan']},
  {tones:[0x26344f,0x8199b2,0x2d5f74,0xd3eeff],light:.62,lit:1,wet:1,skin:'containers',marks:['arch']},
  {tones:[0x3a6bd6,0xffc3a6,0x3f97c6,0xffdca0],light:1,wet:1,skin:'boat',marks:['balloons','ferry']}],
 [{tones:[0x53bcd8,0xffefab,0x3e9167,0xffe491],light:1,skin:'scaffold',marks:['banyan']},
  {tones:[0x23938f,0xc6fae6,0x1e8176,0xecfff2],light:1,skin:'moss',marks:['gondola']},
  {tones:[0xbb4d62,0xffd08c,0x91604f,0xffc070],light:.94,lit:1,skin:'cloister',marks:['gondola']},
  {tones:[0x222c78,0xe9b2dc,0x8d8fd8,0xfff3c8],light:.74,lit:1,night:1,skin:'island',marks:['balloons']}],
 [{tones:[0x533a94,0xff9277,0x5a4372,0xffb295],light:.68,lit:1,night:1,skin:'express',marks:['metro']},
  {tones:[0x150d3a,0xc43496,0x2a1f5a,0x7df0ff],light:.36,lit:1,night:1,skin:'express',marks:['spires','wheel']},
  {tones:[0x0b0d1c,0x333c60,0x151a30,0xffb44a],light:.3,lit:1,night:1,skin:'freight',marks:[]},
  {tones:[0x23509e,0xffa78e,0x35608f,0xffe0b0],light:.86,wet:1,lit:1,skin:'girder',marks:['arch','ferry']}],
 [{tones:[0x322263,0xff9080,0x6f3664,0xffaf87],light:.92,lit:1,skin:'palace',marks:['windsocks']},
  {tones:[0x113a5c,0x71d2c2,0x1d6a70,0xdffcff],light:.62,lit:1,night:1,wet:1,skin:'marble',marks:['garden']},
  {tones:[0x541044,0xff6d4c,0x7c2344,0xffd05a],light:.74,lit:1,night:1,skin:'palace',marks:['fountain','balloons']},
  {tones:[0xf36276,0xffe6a6,0x9a4469,0xffeb98],light:1,lit:1,skin:'palace',marks:['fountain']}]
];
const FADE=900;
function actAt(x){
 if(s.boss)return s.acts.length-1;
 let k=0;
 while(k+1<s.acts.length&&x>=s.acts[k+1].l)k++;
 return k;
}
// How far the light has turned toward each district by now.
const dawn=k=>k?s.acts[k]?smooth7((farX-s.acts[k].l+FADE*.4)/FADE):0:1;
const within=k=>dawn(k)*(1-dawn(k+1));
function stageColors(){
 const set=scenes[s.stage],out=set[0].tones.map(v=>new T.Color().setHex(v,'srgb-linear')),c=new T.Color();
 for(let k=1;k<set.length;k++){const u=dawn(k);if(u>0)set[k].tones.forEach((v,j)=>out[j].lerp(c.setHex(v,'srgb-linear'),u))}
 return out;
}
function stageLight(){
 const set=scenes[s.stage];let v=set[0].light;
 for(let k=1;k<set.length;k++)v=mix(v,set[k].light,dawn(k));
 return v;
}
// The far side of every street. `kit` lends the shared buildings.
function scenery7(D,kit){
 const {row,sala,chedi,palm,skyline,houses,longtail,lanternGate,jungle,train,palaceFront,canopy,base,t,hash,mod}=kit;
 const gold=0xffbf55,ivory=0xffedbb,ink=0x2a2547,red=0xe23c45;
 const bush=(z,pitch,off,h,c1,c2)=>row(z,pitch,off,162,(x,i)=>D.ball(x,base+9,z+58*sin(i*1.73),pitch*1.7,h+hash(i+9)*h,207,i%2?c1:c2));
 const strings=(z,h,c)=>row(z,300,0,200,(x,i)=>{
   for(let j=0;j<6;j++){const u=j/6,v=(j+1)/6,a=h-150*u*(1-u),b=h-150*v*(1-v);
     D.rod(x+300*u,base+a,z,x+300*v,base+b,z,3,ink);D.ball(x+300*u,base+a-11,z,15,18,15,c[mod(i*6+j,c.length)])}
   D.cyl(x,base+h*.5,z,9,h,9,ink);
 });
 function parasols(){
   row(-404,430,135,181,(x,i,z)=>{
     D.push(x,base,z,0,.21*sin(i));
     D.cyl(0,86,0,9,172,9,0x74646b);D.cone(0,168,0,237,94,237,[0xe46149,0x49979a,0xf2b13c][mod(i,3)]);D.cyl(0,123,0,237,9,237,ivory);D.ball(0,215,0,19,23,19,gold);
     D.box(0,30,0,187,60,114,0x995673);for(let j=0;j<5;j++)D.ball(j*36-72,68,30,30,26,30,[0xf59a2e,0x8ccf4a,0xe9505c][mod(i+j,3)]);
     D.pop();
   });
 }
 // Narrow shophouses, all signboard. Every frontage shouts over the next.
 function shophouses(){
   row(-690,214,40,200,(x,i,z)=>{
     const h=250+hash(i+3)*190,c=[0xb8434a,0xe0a052,0x3f8f8a,0xcf6a48,0x7d5a92][mod(i*3,5)];
     D.push(x,base,z+30*cos(i*3));D.box(0,h/2,0,206,h,150,c);D.box(0,h+8,0,218,18,164,0x6a2f3c);
     for(let n=0;n<Math.floor(h/92);n++){const y=h-52-n*88;for(const j of [-1,0,1]){D.box(j*60,y,77,40,54,6,0x4c2a3c);D.box(j*60,y,81,30,44,3,mod(i+n+j,3)?0xffc977:0x8a5a6a)}D.box(0,y-36,84,200,8,16,ivory)}
     // Blade signs, lettered top to bottom.
     const s1=i%2?-70:66,k=[0xffe04a,0xff5a4a,0x48e6c8][mod(i,3)],sh=150+60*hash(i+8);
     D.box(s1,h*.55,122,50,sh,16,i%3?0x9a1f33:0x174a5e);D.box(s1,h*.55,131,42,sh-10,3,i%3?0xc92a3e:0x1f6a80);
     script7(D,s1,h*.55,135,sh/150,k,i,4,true);
     D.pop();
   });
 }
 function tents(){
   row(-430,300,60,190,(x,i,z)=>{
     const c=[0xff5a5f,0xffb02e,0x2ec4b6,0xb96bff][mod(i,4)];
     D.push(x,base,z,0,.12*sin(i*3));
     for(const q of [-1,1])D.cyl(q*108,64,40,8,128,8,ink);
     for(let j=0;j<6;j++)D.box(j*40-100,138,0,40,14,170,j%2?0xfff1d0:c,.26);
     D.cone(0,190,0,170,72,150,c);D.box(0,34,20,214,68,90,0x6a3a5a);D.box(0,72,20,222,8,98,0xffdf9a);
     D.ball(-60,104,56,26,30,24,0xffd98a);D.ball(60,104,56,26,30,24,0xffd98a);
     for(let j=0;j<3;j++){const f=mod(t*.4+j*.33+hash(i),1);D.ball(-10+16*sin(f*6+i),84+f*120,20,30+34*f,26+26*f,20,0xcbb4dd)}
     D.pop();
   });
   strings(-360,330,[0xffe08a,0xff7a9a,0x7af0e0,0xffb45e]);
 }
 // One great hill with a golden bell on top and a stair winding round it.
 function mount(){
   row(-1330,2300,900,900,(x,i,z)=>{
     for(let n=0;n<5;n++)D.ball(x+30*sin(n*3),base+n*92,z,1180-n*190,250,620-n*80,n%2?0x5d9a62:0x74ab62);
     for(let n=0;n<16;n++){const u=n/15,a=u*2.6*PI;D.box(x+cos(a)*(560-380*u),base+80+u*420,z+Math.max(0,sin(a))*(300-180*u)+30,150-60*u,24,60,ivory)}
     chedi(x,base+455,z+20,1.05);
   });
   row(-930,1180,-150,340,(x,i,z)=>i%2?chedi(x,base,z,.62):sala(x,base,z,.92,i));
   bush(-560,150,20,74,0x5f9a5c,0x4a8460);
   row(-420,700,120,200,(x,i,z)=>palm(x,base,z,1.05,i));
   // Paper kites, each tugging at its own string.
   row(-760,560,200,330,(x,i,z)=>{
     const y=base+610+110*hash(i)+26*sin(t*1.2+i*2),c=[red,0x18b6a4,gold,0x8a6be0][mod(i,4)],a=.35*sin(t*.9+i);
     D.push(x+30*sin(t*.7+i),y,z,0,0,a);D.box(0,0,0,104,104,5,c,0,0,PI/4);D.box(0,0,4,56,56,3,ivory,0,0,PI/4);
     for(let j=0;j<6;j++)D.box(12*sin(t*4-j*.9),-84-j*25,0,24,15,3,j%2?c:ivory,0,0,.5*sin(t*4-j));D.pop();
     D.rod(x,y-70,z,x-160,base+90,z,2,ivory);
   });
 }
 function stiltHouses(){
   bush(-900,240,0,150,0x4b9a68,0x3b8462);
   row(-610,390,80,260,(x,i,z)=>{
     const h=96+30*hash(i),c=[0xc98a52,0xb87848,0xd9a566][mod(i,3)],y=5*sin(t+i)*0;
     D.push(x,base,z+40*sin(i*5),0,.16*sin(i*4));
     for(const q of [-1,0,1])for(const j of [-1,1])D.cyl(q*110,h*.5-20,j*60,13,h+60,13,0x6f4a34);
     D.box(0,h,0,300,14,190,0xe0b070);D.box(-14,h+62,-8,214,112,130,c);
     for(let n=0;n<5;n++)D.box(-14,h+22+n*20,58,214,3,3,0x8a5a38);
     D.box(-60,h+62,59,48,50,4,0x4a3040);D.box(34,h+48,59,44,82,4,0x5c3a3c);
     for(const q of [-1,1]){D.push(-14+q*66,h+150,0,0,0,-q*.62);D.box(0,0,0,176,20,190,0xb98a4a);D.box(0,-11,0,178,7,194,0x8a6234);D.pop()}
     D.rod(120,h,90,150,-30,120,9,0x8a5a38);D.rod(146,h,90,176,-30,120,9,0x8a5a38);
     if(i%2)for(let j=0;j<4;j++)D.box(114+j*13,h+66+5*sin(t*2+j),70,11,34,2,[0xf0f0e0,red,0x3aa0c0,gold][j]);
     D.pop();
   });
   row(-395,1250,300,260,(x,i,z)=>longtail(x,base,z,i));
   row(-450,330,-90,180,(x,i,z)=>palm(x,base,z,1+hash(i)*.5,i));
   // Lift nets dipping in and out of the canal.
   row(-330,980,520,220,(x,i,z)=>{
     const a=.18*sin(t*.8+i*2);D.push(x,base,z,0,0,a);D.rod(0,0,0,-150,190,0,10,0x7a5236);D.push(-150,190,0,0,0,-a);
     for(const q of [-1,1])for(const j of [-1,1])D.rod(0,0,0,q*74,-90,j*60,4,0x7a5236);D.box(0,-92,0,150,3,122,0xd8efe6);D.pop();D.pop();
   });
 }
 function docks(){
   row(-1500,900,100,480,(x,i,z)=>{
     // A cargo ship under a sky the same colour as its hull.
     D.push(x,base,z,0,0,.012*sin(t+i));D.box(0,60,0,820,130,150,i%2?0x7e3a44:0x34506e);D.box(0,4,0,826,26,156,0x9a4a48);
     for(let n=0;n<6;n++)for(let m=0;m<2+mod(i+n,2);m++)D.box(-300+n*98,154+m*58,0,92,54,120,[0xc4553e,0x4a86a8,0xd0a04a,0x5a9478][mod(n*2+m+i,4)]);
     D.box(330,230,0,110,220,120,0xd8dde2);D.box(330,300,62,92,18,4,0x2c3a52);D.pop();
   });
   row(-900,760,330,420,(x,i,z)=>{
     const c=i%2?0xf0a32c:0xd9503f,u=70*sin(t*.5+i*2);
     D.push(x,base,z);for(const q of [-1,1])for(const j of [-1,1])D.rod(q*120,0,j*50,q*88,520,j*44,24,c);
     D.box(0,280,0,240,24,110,c);D.box(60,540,0,760,34,90,c);D.rod(0,700,0,420,556,0,9,ink);D.rod(0,700,0,-300,556,0,9,ink);D.box(0,630,0,30,170,60,c);
     D.box(200+u,506,0,64,36,70,0x3a4660);D.rod(180+u,500,0,180+u,340,0,4,ink);D.rod(220+u,500,0,220+u,340,0,4,ink);D.box(200+u,312,0,170,62,74,i%2?0x3f86ad:0x5aa27c);
     D.ball(430,566,0,20,20,20,sin(t*4+i)>0?0xff5a4a:0x7a2f38);D.pop();
   });
   row(-520,270,40,210,(x,i,z)=>{
     const n=1+Math.floor(hash(i)*3);for(let m=0;m<n;m++){const c=[0xc4553e,0x3f7fa6,0xcf9a3a,0x4f9170,0x80588f][mod(i*2+m*3,5)];
       D.box(x,base+44+m*88,z,252,82,110,c);for(let q=-4;q<=4;q++)D.box(x+q*27,base+44+m*88,z+56,7,70,4,ink)}
   });
 }
 function estuary(){
   row(-1800,820,120,420,(x,i,z)=>{const h=90+150*hash(i);D.ball(x,base,z,640+200*hash(i+4),h*2,300,i%2?0x7f8fc0:0x6f9ab8)});
   row(-1150,1900,700,360,(x,i,z)=>{
     prang7(D,x,base,z,1.05);for(const q of [-1,1])for(let n=0;n<3;n++)palm(x+q*(390+n*90),base,z+60*n,.9+.2*n,n+i);
   });
   row(-760,900,-60-t*26,360,(x,i,z)=>barge7(D,x,base,z,.86+.3*hash(i),[0x9a2f48,0x1f7f6a,0x2f5f9c][mod(i,3)],i,t));
   row(-420,170,20,150,(x,i,z)=>D.ball(x+30*sin(t+i),base+4,z-80*hash(i),120,16+8*sin(t*2+i),40,0xe9fbff));
 }
 function grove(z,pitch,off,k){
   row(z,pitch,off,220,(x,i)=>{
     D.push(x,base,z+40*sin(i*7),0,.2*sin(i),.05*sin(i*3)+.03*sin(t+i),k*(.85+.4*hash(i)));
     D.cyl(0,330,0,24,680,24,i%2?0x5fae62:0x7cc06a);for(let n=1;n<8;n++)D.cyl(0,84*n,0,29,8,29,0xb9dd7c);
     for(let n=3;n<8;n++){const a=n%2?-1:1;D.ball(60*a,84*n+22,0,130,20,26,n%2?0x4d9f5d:0x79c069,0,0,a*.45);D.ball(96*a,84*n+4,6,80,16,18,0x3a8a58,0,0,-a*.3)}
     D.pop();
   });
 }
 function karsts(){
   row(-1740,423,-143,321,(x,i,z)=>{const h=242+hash(i-2)*539;D.ball(x,base,z+155*sin(i*3.1),591,2*h,395,0x357d91);D.ball(x-97,base+h*.88,z+134,305,h*.36,254,0x428a91)});
 }
 function cliffs(){
   row(-1240,860,200,430,(x,i,z)=>{
     const h=330+hash(i+5)*300;
     D.push(x,base,z);D.cyl(0,h*.5,0,430,h,320,0x9a6a58);for(let n=0;n<4;n++)D.cyl(0,h*(.2+.24*n),0,446-n*6,16,336,n%2?0xb98066:0x7f5148);
     D.ball(0,h,0,440,70,330,0x7f9a5a);
     for(let n=0;n<9;n++)D.box(-190+n*40,h*(.12+.095*n),168,62,14,34,ivory);D.pop();
     if(i%2)sala(x+10,base+h+10,z,1.02,i);else chedi(x+10,base+h+4,z,.72);
   });
   row(-720,420,60,260,(x,i,z)=>{D.ball(x,base,z,560,190+hash(i)*160,300,i%2?0x8a5d52:0xa06f58);if(i%2)D.cone(x+60,base+190,z+40,86,190,86,0x55794e)});
   // Temple flags from pole to pole: saffron, and the national colours.
   row(-400,420,-40,220,(x,i,z)=>{
     D.cyl(x,base+250,z,13,500,13,0x7a3440);D.ball(x,base+504,z,26,26,26,gold);
     for(let j=0;j<7;j++){const u=(j+.5)/7;D.box(x+420*u,base+470-210*u*(1-u)-22,z,34,40,3,[0xffb52e,0xffd35a,0xfff1d0,0xffb52e,0x3f5fb0][mod(i+j,5)],0,0,.16*sin(t*3+j+i))}
     for(let j=0;j<5;j++){const u=j/5,v=(j+1)/5;D.rod(x+420*u,base+470-210*u*(1-u),z,x+420*v,base+470-210*v*(1-v),z,3,ivory)}
   });
 }
 // Nothing below but weather. Whole temples drift past on their own rocks.
 function heavens(){
   row(-1500,470,0,420,(x,i,z)=>D.ball(x+20*t%470,base+20,z,760,250+90*sin(i),360,0xf0dcff));
   row(-1050,1150,420,420,(x,i,z)=>{
     const y=base+250+150*hash(i)+20*sin(t*.6+i);
     for(let n=0;n<4;n++)D.ball(x+18*sin(n*4+i),y-26-n*62,z,470-n*110,130,300-n*60,n%2?0x8a7fbc:0x7468a8);D.ball(x,y,z,480,60,310,0x86c79a);
     if(i%2)sala(x,y+14,z,.86,i);else chedi(x,y+8,z,.6);
     D.box(x+150,y-190,z+120,34,360,8,0xcdf3ff);
   });
   row(-620,330,90,260,(x,i,z)=>D.ball(x+30*sin(t*.3+i),base-20,z,520,190+60*sin(i*2),260,i%2?0xffe9f6:0xdcd2ff));
   row(-330,260,0,220,(x,i,z)=>D.ball(x+24*sin(t*.5+i*2),base-90,z,430,170,220,i%2?0xfff4fb:0xe8ddff));
 }
 function starfield(k){
   if(k<.05)return;
   for(let i=0;i<46;i++){const x=viewX-W*.4+mod(i*223.7+viewX*.93,W*1.8),y=base+H*.72+mod(i*137.3,H*.75);D.ball(x,y,-1880,(7+5*sin(t*2+i*3))*k,(7+5*sin(t*2+i*3))*k,4,0xfffbe0)}
 }
 function station(){
   row(-1500,1500,300,560,(x,i,z)=>{
     // The grand hall: a glass barrel vault with the clock everyone meets under.
     D.push(x,base,z);D.box(0,170,0,1180,340,240,0x9a6a72);D.cyl(0,340,0,860,250,860,0xc98a78,PI/2);D.cyl(0,340,8,770,250,770,0xffc98a,PI/2);
     for(let j=-4;j<=4;j++)D.box(j*86,340+190*(1-(j/4.6)**2),132,12,380*(1-(j/4.6)**2),12,0x6a4260);
     D.cyl(0,470,140,170,16,170,ivory,PI/2);D.cyl(0,470,150,146,8,146,0x3a2a50,PI/2);D.box(18*cos(-t*.3),470+18*sin(-t*.3),158,60,9,5,gold,0,0,-t*.3);D.box(0,496,158,8,52,5,gold);
     for(let j=-5;j<=5;j++)D.box(j*104,150,124,58,150,8,j%2?0xffd08a:0xffb070);D.pop();
   });
   train();canopy();
 }
 function neon(){
   row(-1060,330,90,300,(x,i,z)=>{
     const h=420+hash(i)*460,c=[0x25f0ff,0xff3fa8,0xffe14a,0x8d6bff][mod(i,4)],d=[0xff3fa8,0x25f0ff,0xff7a2e,0x4affc0][mod(i,4)];
     D.push(x,base,z+70*sin(i*5));D.box(0,h/2,0,250,h,190,0x1c1a48);for(const q of [-1,1])D.box(q*124,h/2,97,6,h,6,c);D.box(0,h,97,254,8,8,c);
     for(let n=0;n<Math.floor(h/60);n++)D.box(0,40+n*60,97,190,12,4,mod(n+i,3)?0x4b46a0:0x7a6ae0);
     const y=h*.62,k=mod(i,4);D.box(0,y,112,196,150,14,0x0e0b2c);
     if(k===0){D.ball(-10,y,122,110,58,8,d);D.cone(62,y,122,58,52,8,d,0,0,PI/2);D.ball(-38,y+8,128,12,12,6,0xffffff)}
     else if(k===1){for(let n=0;n<3;n++)D.cyl(0,y,121+n*3,130-n*42,4,130-n*42,n%2?0x0e0b2c:d,PI/2);D.ball(0,y,134,30,30,6,c)}
     else if(k===2){D.ball(0,y-14,122,116,72,8,d);for(let n=-1;n<=1;n++)D.rod(n*28,y+30,124,n*28+10*sin(t*3+n),y+62,124,7,0xffffff)}
     else for(let n=0;n<4;n++)D.box(-60+n*40,y-40+40*abs(sin(t*3+n*1.3)),122,26,20+80*abs(sin(t*3+n*1.3)),6,n%2?d:c);
     D.pop();
   });
   row(-560,190,20,190,(x,i,z)=>{
     const h=120+hash(i+2)*120,c=[0xff3fa8,0x25f0ff,0xffe14a,0x4affc0][mod(i*3,4)],on=mod(Math.floor(t*3+i*7),11)>0;
     D.box(x,base+h/2,z,176,h,130,0x2a2460);D.box(x,base+h+4,z,184,10,138,0x4b3a90);D.box(x,base+h*.62,z+72,120,34,8,0x0e0b2c);if(on)for(let n=0;n<4;n++)D.box(x-42+n*28,base+h*.62,z+78,16,20,4,c);
   });
   row(-792,604,315,323,(x,i,z)=>{D.box(x,base+209,z,604,19,111,0x31325a);D.box(x,base+222,z+51,604,5,12,0x25f0ff);D.box(x,base+100,z,55,205,85,0x31325a)});
   row(-788,386,673-t*520,214,(x,i,z)=>{if(mod(i,11)>=4)return;D.box(x,base+275,z,378,86,79,0xe6ecff);D.box(x,base+282,z+2,380,40,80,0x7df0ff);D.box(x,base+246,z+2,380,8,80,0xff3fa8)});
 }
 // The city disappears. Concrete ribs, pipes, and lamps going by too fast.
 function tunnel(){
   row(-318,240,0,420,(x,i,z)=>{
     D.box(x,base+400,z,242,2200,30,i%2?0x3a4266:0x353c5e);D.box(x-118,base+400,z+34,34,2200,60,0x232844);D.box(x-118,base+560,z+66,40,30,12,0x59628e);
     for(let n=0;n<3;n++)D.cyl(x,base+176+n*26,z+30,16,242,16,[0xb0563c,0x6f7aa8,0x3f7f86][n],0,0,PI/2);
     D.box(x,base+420,z+22,118,26,12,0xffd27a);D.box(x,base+420,z+30,100,14,6,0xfff3cf);
     if(mod(i,5)===2){D.box(x+10,base+306,z+20,150,64,8,0x16203f);D.box(x+10,base+306,z+26,136,50,4,0x1fae7a);D.box(x-26,base+306,z+30,46,9,3,0xffffff);for(const q of [-1,1])D.box(x-46,base+306+q*8,z+30,24,7,3,0xffffff,0,0,q*.7)}
     if(mod(i,7)===4)for(let n=0;n<5;n++)D.ball(x-60+n*30,base+640+18*sin(t*9+n*2+i),z+90,32,9,12,0x6a4a96,0,0,.6*sin(t*15+n));
   });
   // Another train, in the opposite direction, most of the time.
   row(-250,420,-t*1500,300,(x,i,z)=>{if(mod(i,23)>7)return;D.box(x,base+90,z,410,150,40,0x8e2f3e);D.box(x,base+110,z+21,360,52,4,0xffd98a);for(let n=-3;n<=3;n++)D.box(x+n*52,base+110,z+24,9,54,4,0x5a1f30)});
 }
 function harbour(){
   row(-1935,194,237,180,(x,i,z)=>{const h=90+230*hash(i);D.box(x,base+h/2,z,130,h,120,i%2?0x7f78ae:0x9a86b4)});
   row(-1000,1900,500,900,(x,i,z)=>{
     // The pylon stands on one bank and holds up the whole span by itself.
     const top=base+1020,deck=base+176;
     for(const q of [-1,1]){D.rod(x+q*96,base,z+q*40,x,base+640,z,44,0xe9dcc4);D.rod(x+q*96,base+2,z+q*40+10,x,base+640,z+10,12,0xffc85a)}
     D.rod(x,base+630,z,x,top,z,46,0xe9dcc4);D.box(x,deck+130,z,170,20,40,0xd9c8a8);
     D.ball(x,top+16,z,58,70,58,0xffc04a);D.cone(x,top+92,z,34,110,34,0xffd98a);
     D.box(x+300,deck,z,1900,26,120,0x8c86b8);D.box(x+300,deck+18,z+60,1900,7,10,0xffd08a);
     for(let j=1;j<=13;j++){for(const q of [-22,22])D.rod(x,top-j*26,z+q,x+90*j,deck+12,z+q*2.4,5,0xffc85a);if(j<8)D.rod(x,top-j*26,z,x-84*j,deck+12,z,6,0xffc85a)}
   });
   row(-640,1150,240,360,(x,i,z)=>{D.push(x-20*t%1150,base,z,0,0,.014*sin(t+i));D.box(0,40,0,520,90,120,i%2?0x34506e:0xe9e4d8);D.box(0,4,0,524,20,124,0xb0433c);D.box(120,130,0,190,96,96,0xfff6e6);D.box(120,140,50,170,18,4,0x2c3a52);D.cyl(170,220,0,48,90,48,0xe0553e);
     for(let n=0;n<3;n++){const f=mod(t*.3+n*.33,1);D.ball(170+f*140,280+f*120,0,50+80*f,44+60*f,40,0xf3e2e2)}D.pop()});
   row(-360,170,20,150,(x,i,z)=>D.ball(x+30*sin(t+i),base+2,z-80*hash(i),120,14+8*sin(t*2+i),40,0xffe6d8));
 }
 function gates(){
   palaceFront();
   row(-440,540,60,240,(x,i,z)=>{
     // Stone guardians with clubs, and long red banners between them.
     if(i%2){const c=i%4===1||i%4===-3?0x2f9a7a:0xd05a3c;D.push(x,base,z);D.box(0,30,0,170,60,120,0xb08a72);D.box(0,64,0,186,12,132,gold);
       for(const q of [-1,1])D.rod(q*34,70,0,q*26,150,0,38,c);D.ball(0,200,0,120,130,90,c);D.ball(0,190,34,84,90,40,gold);for(const q of [-1,1])D.rod(q*56,236,0,q*20,176,56,30,c);
       D.cyl(0,130,62,18,150,18,0x5a2f4a);D.ball(0,290,0,78,78,74,c);for(const q of [-1,1]){D.ball(q*18,298,34,18,18,10,0xffffff);D.ball(q*18,297,39,8,9,6,ink);D.cone(q*14,268,38,9,18,8,0xffffff)}D.cone(0,360,0,66,100,66,gold);D.pop()}
     else{D.cyl(x,base+210,z,14,420,14,0xffedbb);D.ball(x,base+424,z,28,28,28,gold);for(let n=0;n<5;n++)for(let m=0;m<4;m++)D.box(x+20+m*24,base+400-n*[17,17,30,17,17][n]*(n===2?1.12:1.18)+4*sin(t*3-m*.8),z,25,n===2?33:17,4,i%4?0xffc83a:[red,0xfff6e6,0x2f4a9c,0xfff6e6,red][n],0,.12*sin(t*3-m*.8))}
   });
 }
 function pond(){
   row(-1500,620,90,340,(x,i,z)=>D.ball(x,base,z,760,230+150*hash(i),320,i%2?0x2f7f78:0x256c70));
   row(-900,900,320,380,(x,i,z)=>{for(let n=0;n<4;n++)D.cyl(x-120+n*80,base+20,z+60,16,120,16,ivory);sala(x,base+54,z,.94,i)});
   row(-560,520,-40,240,(x,i,z)=>{
     if(i%2)for(let j=0;j<7;j++){const u=j/6-.5;D.box(x+u*400,base+110-300*u*u,z,72,15,96,0xd8443e,0,0,-1.45*u);if(j<6)for(const q of [-1,1])D.rod(x+u*400,base+160-300*u*u,z+q*44,x+(u+1/6)*400,base+160-300*(u+1/6)**2,z+q*44,8,gold)}
     else{D.rod(x,base-20,z,x+30,base+250,z,30,0x5a4650);for(let j=0;j<11;j++){const a=j*.57;D.rod(x+30+80*cos(a),base+290,z+60*sin(a),x+30+130*cos(a)+12*sin(t+j),base+100+30*sin(j*3),z+80*sin(a),13,j%2?0x6fc79a:0x4fa88a)}D.ball(x+30,base+290,z,240,110,190,0x63bb92)}
   });
   row(-350,190,30,180,(x,i,z)=>{
     const y=base+2+2*sin(t*1.4+i);D.cyl(x,y,z-70*hash(i),130,7,90,0x3f9f78);D.cyl(x+54,y-1,z+20-60*hash(i),80,6,60,0x58b98a);
     if(i%2)for(let n=0;n<6;n++)D.ball(x+13*cos(n*1.05),y+20,z+13*sin(n*1.05)-60*hash(i),17,34,13,n%2?0xff9fcb:0xffcfe4,.3*sin(n*1.05),0,-.4*cos(n*1.05));
   });
 }
 function crowd(z,k,step){
   row(z,step,0,150,(x,i)=>{
     const hop=Math.max(0,sin(t*5+i*1.7))*13,c=[red,gold,0x2fa0a8,0xf58ab8,0x7a6be0,0xfff0d0][mod(i*5,6)];
     D.push(x,base+hop,z+26*sin(i*9),0,0,.08*sin(t*5+i),k);D.ball(0,46,0,62,96,48,c);D.ball(0,112,0,46,48,44,[0xf3bf93,0xd99a6c,0xb87a52][mod(i,3)]);D.ball(0,124,-4,50,36,46,ink);
     for(const q of [-1,1])D.rod(q*26,74,0,q*(40+8*sin(t*6+i)),mod(i,3)?136:60,8,12,c);
     if(mod(i,4)===0){D.rod(42,130,8,44,210,8,4,ivory);D.box(64,192,8,42,30,3,mod(i,8)?red:gold,0,0,.2*sin(t*6+i))}D.pop();
   });
 }
 function parade(){
   row(-1300,583,-132,298,(x,i,z)=>i%2?chedi(x,base,z,.8):sala(x,base,z,1.2,i));
   row(-900,980,294-t*24,439,(x,i,z)=>{
     // Floats: a jewelled elephant under a parasol.
     const b=6*sin(t*2+i),c=i%2?0xfff1dc:0x7f8fc4;D.push(x,base+b,z,0,-.2);D.box(0,30-b,0,420,60,200,0xb0263c);D.box(0,64-b,0,440,12,212,gold);for(let n=-4;n<=4;n++)D.ball(n*48,30,104,30,40,8,n%2?gold:0x18b6a4);
     for(const q of [-1,1])for(const j of [-1,1])D.cyl(q*80,130,j*46,54,130,54,c);D.ball(0,240,0,300,200,180,c);D.ball(-160,290,0,150,150,130,c);D.ball(-150,290,72,30,120,110,c,0,.5);
     for(let n=0;n<6;n++)D.ball(-224-n*9,262-n*32+10*sin(t*2+n*.4),0,54-n*5,50,50-n*4,c);D.cone(-226,214,44,20,80,20,ivory,0,0,-2.1);D.ball(-206,312,58,14,16,10,ink);D.box(-160,356,0,90,30,100,gold);
     D.box(10,330,0,190,24,196,red);D.box(10,300,100,150,90,6,0x18b6a4);D.cyl(10,420,0,9,190,9,gold);D.cone(10,530,0,250,80,250,red);D.cyl(10,492,0,250,10,250,gold);D.pop();
   });
   row(-640,760,294,439,(x,i,z)=>lanternGate(x,i,z));
   crowd(-470,1.02,84);crowd(-380,1.16,97);
 }
 function hall(){
   row(-1400,700,0,460,(x,i,z)=>{D.box(x,base+420,z,700,900,60,0xa8323f);D.cyl(x,base+430,z+50,440,16,440,0xffc04a,PI/2);D.cyl(x,base+430,z+62,370,12,370,0xd8443e,PI/2);D.cyl(x,base+430,z+72,250,10,250,0xffd98a,PI/2);for(let n=0;n<12;n++)D.box(x+200*cos(n*PI/6),base+430+200*sin(n*PI/6),z+66,62,16,6,0xffe9a8,0,0,n*PI/6)});
   row(-860,560,200,420,(x,i,z)=>{
     // Lacquered columns, a coil of gold around each.
     D.cyl(x,base+520,z,150,1240,150,0xc42a38);D.cyl(x,base+40,z,230,80,230,gold);D.cyl(x,base+92,z,190,24,190,0xfff0c0);
     for(let n=0;n<13;n++)D.ball(x+66*cos(n*.8),base+150+n*62,z+66*sin(n*.8),70,42,60,n%2?gold:0xffe08a);
     D.cyl(x,base+960,z,220,60,220,0x18a08e);D.cyl(x,base+1004,z,260,40,260,gold);
   });
   row(-600,560,-80,330,(x,i,z)=>{for(let n=0;n<7;n++){const u=n/6-.5;D.box(x+u*520,base+640+330*u*u+7*sin(t+n),z,92,120,8,i%2?0xffcf5a:0xe03a4a,0,0,1.0*u)}D.push(x,base+610,z,0,0,.07*sin(t*1.5+i));D.cyl(0,-40,0,6,80,6,gold);D.ball(0,-120,0,110,120,110,0xffd98a);D.cyl(0,-64,0,64,14,64,gold);D.cyl(0,-178,0,64,14,64,gold);D.cone(0,-214,0,24,60,24,red);D.pop()});
   row(-430,380,30,220,(x,i,z)=>{if(i%2){D.cyl(x,base+60,z,150,120,150,0x8a1f38);D.cyl(x,base+124,z,166,16,166,gold);for(let n=0;n<8;n++)D.ball(x+34*cos(n*.8),base+150+14*sin(n*2),z+30*sin(n*.8),52,48,50,n%2?0xff7fa8:0xffd36a)}
     else{D.cyl(x,base+110,z,17,220,17,gold);D.cyl(x,base+222,z,90,16,90,0xffe08a);D.cone(x,base+262+6*sin(t*9+i),z,46,90+16*sin(t*11+i),46,0xff8a2a);D.cone(x,base+250,z+6,24,56,24,0xfff0a0)}});
 }
 const temples=()=>{row(-1190,1650,1160,391,(x,i,z)=>i%2===0?chedi(x,base,z,.93):sala(x,base,z,1.11,i));row(-1030,1650,-314,326,(x,i,z)=>sala(x,base,z,.86,i+1))};
 const palms=()=>row(-543,667,-176,188,(x,i,z)=>palm(x,base,z,.94+hash(i)*.44,i));
 const boats=()=>{row(-408,820,-t*92+634,321,(x,i,z)=>longtail(x,base,z,i))};
 starfield(s.stage===0?within(3):s.stage===2?within(3):s.stage===4?within(1):0);
 // The flat run goes further, to places of its own.
 if(s.stage>4)return places7(D,{...kit,strings,bush,temples,palms,shophouses,tents,karsts,crowd,hall,mount,starfield});
 return [
   [()=>{skyline();temples();houses();palms();parasols()},()=>{skyline();shophouses();row(-600,2100,1050,520,(x,i,z)=>giantSwing7(D,x,base,z,.92,t));row(-440,520,t*46,200,(x,i,z)=>tuktuk7(D,x,base,z,1.05,[0x2f7fb8,0x2fa06a,0xe0a02c][mod(i,3)],i,t));strings(-380,300,[0xfff1c0,0xffd35a,0xff9ac0,0x8af0e0])},mount,()=>{skyline();temples();shophouses();tents()}],
   [()=>{skyline();temples();houses();palms();boats();row(-353,300,55,124,(x,i,z)=>{D.push(x,base+4*sin(t*2+i),z,0,.2*sin(i));D.box(0,10,0,170,26,54,0x7a4436);D.box(0,24,0,180,6,60,gold);for(let j=0;j<5;j++)D.ball(j*28-56,36,0,30,28,32,[0xf59a2e,0x8ccf4a,0xe9505c,0xf7d84a][mod(i+j,4)]);D.pop()})},stiltHouses,docks,estuary],
   [()=>{karsts();grove(-820,150,20,1.15);bush(-653,136,89,60,0x408764,0x35786b);grove(-440,210,-70,1)},jungle,cliffs,heavens],
   [()=>{skyline();station()},()=>{skyline();neon()},tunnel,harbour],
   [gates,pond,parade,hall]
 ][s.stage];
}
// Weather and air. Each district has its own, and they fade across.
function weather7(D){
 const cx=viewX+W*.5,baseY=-cameraY,t=reduced?0:time,st=s.stage;
 const flakes=(n,k,f)=>{for(let i=0;i<n*k;i++){const x=viewX-110+((i*171.7+viewX*.82+t*28)%(W+240)+W+240)%(W+240),u=(t*.122+i*.614)%1;f(x,baseY+(1-u)*(H+135)-115,-145-5*i,i)}};
 const glow=(n,k,c)=>{for(let i=0;i<n;i++){const x=viewX-60+((i*197.3-viewX*.2+40*sin(t*.7+i))%(W+120)+W+120)%(W+120),y=baseY-120+(i*113.7+36*sin(t+i*2))%(H*.8),r=(7+6*sin(t*2.6+i*2.1))*k;if(r>1)D.ball(x,y,-60-i*9,r,r,r,c)}};
 const act=k=>s.boss?k===3?1:0:within(k);
 let k;
 if(st===0&&(k=act(0))>.05){
   const x=viewX-270+(t*47+600+cx*.44)%(W+670),y=baseY+H*.59+44*sin(t*.94);
   for(let j=-2;j<=2;j++){D.push(x-65*abs(j),y+35*j+9*sin(4*t+j),-825-18*j,0,0,0,k);const rise=sin(7*t+j)*.51+.13;for(const side of [-1,1])D.ball(14*side,14*sin(rise),0,34,7,10,0x614460,0,0,rise*side);D.pop()}
 }
 if(st===0&&(k=act(3))>.05||st===4&&(k=act(2))>.05)for(let i=0;i<22;i++){
   const x=viewX-200+(i*127.4+viewX*.73+sin(t*2+i)*22)%(W+450);
   D.push(x,baseY-140+(i*193+31*t)%(H+485),-458-i*89%850,0,0,.11*sin(i+t*2),k);D.cyl(0,0,0,36,42,36,0xffb45e);D.ball(0,21,0,36,18,36,0xffd99a);D.cyl(0,-14,0,35,16,35,0xffe9a8);D.ball(0,-22,0,15,16,15,0xfff6cf);D.pop();
 }
 if(st===1&&(k=act(1))>.05)glow(16,k,0xfff6a8);
 if(st===1&&(k=act(2))>.05){
   for(let i=0;i<145*k;i++){const x=viewX-150+(i*131.58+74012-t*181-cx*.24)%(W+300),y=baseY+(1-(t*1.9+i*.738)%1)*(H+260)-182;D.rod(x,y,-303,x-11,y-36,-303,2.5,0xb6edff)}
   // Lightning over the far cranes, never bright enough to hide the roofs.
   const q=(t*.21)%1;if(!reduced&&q<.035){const x=viewX+W*(.2+.6*((Math.floor(t*.21)*.618)%1));let a=x,b=baseY+H*1.05;for(let i=1;i<9;i++){const c=x+60*sin(i*5+Math.floor(t*.21)*3),d=baseY+H*(1.05-.1*i);D.rod(a,b,-1400,c,d,-1400,13-i,0xeaf6ff);a=c;b=d}}
 }
 if(st===1&&(k=act(3))>.02){
   const arcX=cx+W*.26,shades=[0xff7d7d,0xffcb5c,0xffed73,0x8cf5be,0x64d6fc,0x9789e1];
   for(let q=0;q<6;q++)for(let j=0;j<21;j++){const a=(j+.5)/21*PI,r=662-17*q;D.box(arcX+cos(a)*r,baseY-42-598*(1-k)+sin(a)*r,-1470,19,r*.154,15,shades[q],0,0,a)}
 }
 if(st===2&&(k=act(0))>.05)flakes(34,k,(x,y,z,i)=>D.ball(x,y,z,14,4,6,i%2?0xffb490:0xe6df71,0,t,i+t*2.3));
 if(st===2&&(k=act(1))>.05)for(let i=0;i<14;i++){const f=(t*.2+i*.37)%1;D.ball(viewX+((i*211+viewX*.6)%(W+200)+W+200)%(W+200)-100,baseY-160+f*150,-190-i*9,170*k*(.5+f),46*k*(1-f),60,0xe4fff6)}
 if(st===2&&(k=act(2))>.05)flakes(26,k,(x,y,z,i)=>D.ball(x,y,z,16,5,9,i%2?0xff8a4a:0xffc15a,t+i,t,i+t*1.7));
 if(st===3&&(k=act(1))>.05)for(let i=0;i<70*k;i++){const x=viewX-100+((i*157.3-t*60-cx*.2)%(W+200)+W+200)%(W+200),y=baseY+(1-(t*1.5+i*.618)%1)*(H+200)-150;D.rod(x,y,-260,x-3,y-30,-260,2,i%3?0x8fa8ff:0xff8fd8)}
 if(st===3&&(k=act(2))>.05)for(let i=0;i<16;i++){const x=viewX+((i*173-t*900)%(W+300)+W+300)%(W+300)-150;D.rod(x,baseY-130+i*71%H,-120,x+70*k,baseY-130+i*71%H,-120,2.6*k,0xffd98a)}
 if(st===4&&(k=act(1))>.05)glow(22,k,0xd8ffb0);
 if(st===4&&(k=act(2))>.05)flakes(54,k,(x,y,z,i)=>D.box(x,y,z,12,8,2,[0xffd24a,0xff5a7a,0x4fe0c8,0xffffff][i%4],t*3+i,t*2,i));
 if(st===4&&(k=Math.max(act(2),act(3)))>.05)for(let i=0;i<3;i++){
   const u=(t*.49+.36*i)%1,x=viewX+W*(.03+.45*i),y=baseY+H*(.57+.13*sin(i*3+1));
   D.push(x,y,-860,0,0,0,k);for(let q=0;q<14;q++){const a=PI*q/7,r=(1-(1-u)**3)*129;D.ball(r*cos(a),r*sin(a)-108*u*u,0,32*(1-u),10*(1-u),10*(1-u),q%2?0xffeb83:0xff95cf,0,0,a)}D.pop();
 }
}
// The name of each district, once, as the bird runs into it.
let banner={k:-1,t:-9};
function title7(){
 if(s.boss||s.training||s.lesson||s.state!=='run')return;
 const k=actAt(s.x);
 if(k!==banner.k)banner={k,t:time};
 const a=time-banner.t,life=2.5;if(a>life)return;
 const u=reduced?1:smooth7(a/.28),v=1-smooth7((a-life+.35)/.35),y=H*.235-(1-u)*26;
 g.globalAlpha=u*v;
 text(districts[s.stage][k].name,W/2,y,'Bangers',Math.min(50,W*.115),SUN,INK,7);
 for(let i=0;i<s.acts.length;i++)dot(W/2+(i-(s.acts.length-1)/2)*20,y+36,i===k?6.5:4.5,i<k?SUN:i===k?RED:CREAM,INK,2.5);
 g.globalAlpha=1;
}
