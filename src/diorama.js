// Miniatures beyond the running lane. Each row wraps by world distance,
// so a reversal, a wall kick or a fall leaves each landmark in place.
function diorama7(D){
 const cx=viewX+W*.5, base=-cameraY-210, stage=s.stage;
 const t=reduced?0:time, mod=(n,k)=>(n%k+k)%k, pr=s.boss?1:clamp(farX/s.finish,0,1);
 const night=stage===3, palace=stage===4, river=stage===1;
 const hash=i=>mod(sin(i*91.617+1.915)*43758.545,1);
 const jade=0x49979a, coral=0xd76657, honey=0xffbf55, ivory=0xffedbb, wine=0x773956, navy=0x31325a;
 const light=stage===0&&pr>.375||night||palace;
 // The title view looks obliquely down the street. Keep enough of the
 // far blocks on its long side, especially during the pull back to gameplay.
 const oblique=typeof startCam==='number'?startCam:0;
 function row(z,pitch,offset,margin,emit){
   const r=W*.5*(1-z/1090)+margin+80;
   const extra=(.13+.19*oblique)*(-z+.23*W*(1-z/1310));
   const end=Math.floor((cx+r-offset+extra)/pitch);
   for(let i=Math.ceil((cx-r-offset)/pitch);i<=end;i++)emit(offset+i*pitch,i,z);
 }
 // Gold-edged, gently upturned tiers. Each half has a ridge, inset
 // tiles and a small finial at the eave.
 function roof(w,y,c,d){
   const rise=w*.137,a=Math.atan(rise/(w*.5)),half=Math.hypot(.5*w,rise);
   D.box(0,y+.13*rise,0,w*.78,rise*.55,d*.84,0x9c5962);
   D.box(0,y+.48*rise,0,w*.45,rise*.45,d*.84,c);
   D.box(0,y+.75*rise,0,w*.21,rise*.32,d*.84,honey);
   for(const side of [-1,1]){
     D.push(side*w*.25,y+rise*.5,0,0,0,-a*side);
     D.box(0,0,0,half+2,w*.06,d,c);
     D.box(0,-w*.033,0,half+3,w*.022,d+5,honey);
     D.box(0,w*.024,d*.5,half+4,w*.022,6,ivory);
     D.pop();
     D.rod(side*.49*w,y-w*.03,d*.5,side*.544*w,y+w*.066,d*.5,w*.027,honey);
     D.rod(side*.544*w,y+w*.066,d*.5,side*.546*w,y+w*.128,d*.5,w*.013,honey);
   }
   D.box(0,y+rise+6,0,w*.065,14,d+8,honey);
 }
 function sala(x,y,z,k,idx){
   const c=idx%2?jade:coral, trim=palace?wine:0x975664;
   D.push(x,y,z,0,.29*sin(idx*34+.7),0,k);
   D.box(0,101,0,308,202,164,trim);
   D.box(0,187,0,338,15,192,honey);
   D.box(0,87,0,335,9,189,honey);
   for(let i=-2;i<=2;i++){
     D.box(i*56,141,82,35,79,12,light?honey:ivory);
     D.box(i*56,122,90,28,52,8,0x886170);
   }
   for(let i=-1;i<=1;i+=2)D.cyl(i*141,146,90,19,101,19,coral);
   roof(394,209,c,234);
   roof(296,258,c,173);
   roof(181,299,c,118);
   D.cyl(0,335,0,49,25,49,honey);
   D.ball(0,357,0,41,40,41,ivory);
   D.cone(0,400,0,33,92,33,honey);
   D.ball(0,449,0,9,10,9,ivory);
   D.pop();
 }
 function chedi(x,y,z,k){
   D.push(x,y,z,0,.29,0,k);
   D.box(0,52,0,335,110,332,ivory);
   for(let n=0;n<4;n++){
     const r=355-n*52;
     D.box(0,104+n*31,0,r,14,r,honey);
     D.box(0,120+n*31,0,r-21,20,r-21,n%2?0xf8e3b4:coral);
   }
   D.cyl(0,235,0,182,61,182,ivory);
   D.cyl(0,259,0,211,17,211,honey);
   D.cone(0,390,0,193,269,193,0xf5c472);
   D.cyl(0,292,0,181,16,181,ivory);
   D.cyl(0,362,0,132,16,132,honey);
   for(let n=0;n<5;n++)D.cyl(0,396+28*n,0,110-18*n,17,110-18*n,n%2?honey:ivory);
   D.ball(0,531,0,37,45,37,honey);
   D.cone(0,593,0,24,111,24,honey);
   for(let i=-1;i<=1;i+=2){
     D.box(i*133,159,84,39,85,39,ivory);
     D.cone(i*133,238,84,57,121,57,honey);
     D.cyl(i*133,212,84,56,11,56,ivory);
   }
   D.pop();
 }
 function palm(x,y,z,k,id){
   D.push(x,y,z,0,0,.11*sin(id*11.03)+.026*sin(t*.8+id),k);
   D.rod(0,0,0,14,112,4,21,0x957269);
   D.rod(14,105,4,9,210,6,16,0xb07e68);
   D.push(9,207,6,0,id*2,.056*sin(t*1.33+id));
   for(let j=0;j<7;j++){
     D.push(0,0,0,0,j*2.4,0,j%2?.89:1);
     const h=34+22*cos(j*2.33+id);
     const green=[0x329c84,0x64b973,0x347977][j%3];
     D.ball(34,h*.52,0,100,23,38,green,0,0,Math.atan2(h,69));
     D.ball(90,h-18,0,84,23,32,green,0,0,-.65);
     D.pop();
   }
   D.ball(0,-1,5,40,29,36,0x5f8568);
   D.pop();
   D.pop();
 }
 function skyline(){
   // Office towers, apartment balconies and a few radio masts.
   row(-1935,194,237,180,(x,i,z)=>{
     const h=122+(night?472:296)*hash(i), w=124+hash(i+6)*100, d=136;
     const c=(night?[0x303066,0x3e3162,0x322750,0x39527a]:[0x6588ac,0x498ca2,0x7c839f,0x84b3c7])[mod(i,4)];
     const neon=i%2?0x43ffff:0xff8eec;
     D.push(x,base,z+112*sin(i*12.1),0,.31*sin(i*4));
     D.box(0,h*.5,0,w,h,d,c);
     D.box(0,h,0,w*.68,44,d-18,c);
     if(i%4===0)D.cyl(0,h+60,0,12,102,12,light?honey:c);
     if(night)D.box(0,h-7,0,w+3,8,d+5,neon);
     for(let j=0;j<(night?5:2);j++){
       const yy=h*.9-44*j;
       if(yy<0)continue;
       D.box(j%2?10:-10,yy,70,w*.66,night?8:21,6,night?(j%3===2?neon:0x948ed1):0x9ec7c8);
     }
     D.pop();
   });
 }
 function houses(){
   row(-740,257,28,216,(x,i,z)=>{
     const h=88+hash(i+17)*75;
     const c=[0xe19180,0xe4b376,0x72b4b5,0x9696b8,0x82a797][mod(i*3,5)];
     const r=[0xc96559,0x298a93,0x876284,0xd69058][mod(i,4)];
     D.push(x,base,z+65*cos(i*7.53),0,.19*sin(i*5));
     D.box(0,h*.5,0,235,h,161,c);
     D.box(0,h-78,0,244,12,184,0xa57373);
     for(let n=-1;n<=1;n++){
       D.box(62*n,h-37,81,45,52,5,0x735e77);
       D.box(62*n,h-33,86,33,36,3,light?0xffc977:0x91c1c2);
     }
     for(let n of [-1,1])D.box(0,h+20,n*51,266,20,122,r,.39*n);
     D.box(0,h+45,0,278,14,18,honey);
     if(i%4===1||i%4===-3){
       // A rooftop tank and a small broadcast aerial above the old town.
       D.cyl(-43,h+80,0,68,78,68,0x9fb9be);
       D.cyl(-43,h+108,0,71,7,71,0x6a8c98);
       D.cyl(-43,h+121,0,49,5,49,0xc3cfbb);
       D.box(57,h+93,0,5,128,5,0x8383a0);
       D.box(57,h+137,0,49,5,5,0x8383a0);
     }
     D.box(0,h-5,108,263,11,12,0xe9b989);
     if(i%3===2||i%3===-1){
       for(let j=0;j<6;j++)D.box(j*38-95,h-75,112,38,13,64,j%2?0xe27564:ivory,.36);
     }
     D.pop();
   });
 }
 function longtail(x,y,z,id){
   D.push(x,y+6*sin(t*2+id),z,0,.07,.023*sin(t*1.6+id),id%2?1.19:1.04);
   D.box(0,11,0,295,36,73,0x674064);
   D.box(0,22,0,310,10,77,0xeb7c4a);
   D.box(0,31,0,310,6,78,honey);
   for(let k of [-1,1]){
     D.box(k*170,36,0,62,23,73,0xb2634d,0,0,k*.55);
     D.box(k*170,48,0,75,7,76,honey,0,0,k*.55);
     D.cyl(52*k,87,0,5,120,5,0xae6262);
   }
   D.box(0,140,0,154,13,88,id%2?coral:jade);
   D.box(0,131,0,161,6,93,ivory);
   for(let n=-1;n<=1;n++){
     D.ball(n*38,72,6,25,28,24,0x8f6355);
     D.ball(n*38,47,6,41,38,32,n%2?0xf5b450:0x517374);
     D.cone(n*38,89,6,48,20,48,0xf7c175);
   }
   if(id%2===0){
     D.cyl(103,116,0,5,206,5,0x93465c);
     for(let j=0;j<4;j++){
       const n=2.5*t+j*.79;
       D.box(113+j*19,200+5*sin(n),0,22,36-j*5,3,j%2?0xf9c859:0xe56950,0,0,.14*cos(n));
     }
   }
   D.rod(-170,19,0,-232,87,0,11,0x93465c);
   for(let n=0;n<3;n++)D.box(-218,81-12*n,2,28,10,15,n%2?jade:coral,0,0,-.24);
   for(let n=0;n<3;n++)D.ball(140+n*67+mod(t*87,60),4,50+12*n,74-12*n,6,23,0xb1e4da);
   D.pop();
 }
 // Windblown garlands announce the parade district. The lamps are
 // deliberately red with tassels, distinct from our golden pickup arcs.
 function lanternGate(x,i,z){
   const h=351+41*sin(i);
   D.push(x,base,z);
   for(const side of [-1,1]){
     D.cyl(361*side,h*.5,0,18,h,18,0x9c495c);
     D.cyl(361*side,h-7,0,25,20,25,0xfeb055);
     D.cone(361*side,h+25,0,27,53,27,0xe16d43);
   }
   const lineY=j=>h-24-92*(1-(j/4)**2);
   for(let j=-4;j<4;j++){
     D.rod(90*j,lineY(j),0,90*(j+1),lineY(j+1),0,4,0x714b67);
     if(j===-4)continue;
     D.push(90*j,lineY(j),0,0,0,.144*sin(t*1.66+i+j*.41));
     D.cyl(0,-10,0,5,20,5,0xfe8c58);
     D.ball(0,-42,0,44,58,44,0xda4f51);
     D.ball(4,-39,20,22,31,10,0xffac50);
     D.cyl(0,-69,0,19,8,19,0xf79847);
     D.cyl(0,-83,0,5,22,5,0xf15556);
     D.pop();
   }
   D.pop();
 }
 function market(){
   row(-1190,1650,1160,391,(x,i,z)=>{
     if(i%2===0)chedi(x,base,z,.93);
     else sala(x,base,z,1.11,i);
   });
   row(-1030,1650,-314,326,(x,i,z)=>sala(x,base,z,.86,i+1));
   houses();
   row(-543,667,-176,188,(x,i,z)=>palm(x,base,z,.94+hash(i)*.44,i));
   if(river){
     row(-408,1396,-t*92+634,321,(x,i,z)=>longtail(x,base,z,i));
     row(-353,106,55,124,(x,i,z)=>{
       D.box(x,base+3,z-205*hash(i),41+hash(i+6)*86,3,12,0x89d4cc);
     });
   }else{
     row(-697,1531,294,439,(x,i,z)=>{
       if(x>s.finish*.39)lanternGate(x,i,z);
     });
     row(-404,537,135,181,(x,i,z)=>{
       D.push(x,base,z,0,.21*sin(i));
       if(x>s.finish*.12&&x<s.finish*.41){
         // Bright silk parasols above the morning fruit stalls.
         D.cyl(0,86,0,9,172,9,0x74646b);
         D.cone(0,168,0,237,94,237,i%2?0xe46149:jade);
         D.cyl(0,123,0,237,9,237,ivory);
         D.ball(0,215,0,19,23,19,honey);
         D.box(0,30,0,187,60,114,0x995673);
         D.pop();
         return;
       }
       for(let n of [-1,1])D.cyl(n*97,64,0,8,128,8,0x6f4b5d);
       for(let n=0;n<7;n++)D.box(35*(n-3),117,0,35,18,121,n%2?ivory:(i%2?coral:jade),.23);
       D.box(0,30,0,208,61,118,0x7f5b70);
       if(light){
         D.ball(-82,89,48,25,31,23,honey);
         D.ball(82,89,48,25,31,23,honey);
       }
       D.pop();
     });
   }
 }
 function jungle(){
   // Round limestone karsts. Long falling slivers ride down the falls,
   // and three small clusters of foam pulse where the water meets the river.
   row(-1740,423,-143,321,(x,i,z)=>{
     const h=242+hash(i-2)*539;
     D.ball(x,base,z+155*sin(i*3.1),591,2*h,395,0x357d91);
     D.ball(x-97,base+h*.88,z+134,305,h*.36,254,0x428a91);
   });
   row(-1193,741,314,380,(x,i,z)=>{
     const h=310+hash(i+11)*219,fall=i%2===0;
     D.push(x,base,z+72*cos(i));
     D.cyl(0,(h-61)*.5,0,351,h-61,312,0x468d88);
     D.ball(0,h-85,0,370,174,332,0x55968a);
     for(let j=-2;j<=2;j++){
       D.cyl(j*78,h*.31,134-j*j*14,85,h*(.86-j*j*.062),82,j%2?0x538674:0x6a9981);
       D.ball(j*78,h*(.98-.07*j*j),83,143,122,172,j%2?0x66ad74:0x4d9964);
     }
     if(fall){
       D.box(0,h*.46,176,83,h*.94,13,0x97eee3);
       D.ball(0,h*.92,158,88,51,55,0xa2eeef);
       for(let n=0;n<7;n++){
         const f=mod(1.928*n+t*.89,1);
         D.box(-32+(n%4)*21,h*.87*(1-f*f),186,11,14+f*42,3,0xe0f2dd);
       }
       for(let n=-1;n<2;n++)D.ball(43*n,12,194,118,66+11*sin(4*t+2*n),124,0xc1eee0);
     }
     D.pop();
   });
   row(-653,136,89,162,(x,i,z)=>{
     D.ball(x,base+9,z+58*sin(i*1.73),227,116+hash(i+9)*128,207,i%2?0x408764:0x35786b);
   });
   row(-462,645,-231,245,(x,i,z)=>{
     const scale=.74+.49*hash(i+42);
     for(let j=-1;j<=1;j++){
       D.push(x+j*17,base,z+43*j,0,.2*sin(i+j),j*.19+.04*sin(t+j),scale*(j?.83:1));
       D.cyl(0,168,0,13,336,13,0x4a8e67);
       for(let n=1;n<=5;n++){
         D.cyl(0,62*n,0,17,7,17,0x8bb765);
         if(n<3)continue;
         const a=n%2?-1:1;
         D.rod(0,62*n,3,a*53,62*n+31,3,4,0x3d8865);
         D.ball(45*a,62*n+27,0,96,16,19,n%2?0x45986b:0x65ad67,0,0,a*.48);
         D.ball(66*a,62*n+21,0,59,14,13,0x347c5e,0,0,-a*.19);
       }
       D.pop();
     }
   });
 }
 function train(){
   // High-speed commuter rail passing across a cable-stayed bridge.
   row(-1214,1392,889,731,(x,i,z)=>{
     D.push(x,base,z);
     D.box(0,286,0,42,573,37,navy);
     D.box(0,569,0,59,21,52,0xe881d8);
     D.box(0,571,29,35,9,7,0xffdecc);
     for(let j=1;j<=5;j++){
       for(let a of [-1,1])D.rod(0,480+13*j,0,a*132*j,123,0,5,0xff7ccf);
     }
     D.box(0,122,0,1392,28,93,navy);
     D.box(0,134,49,1392,5,8,0x45e6fe);
     D.pop();
   });
   row(-792,604,315,323,(x,i,z)=>{
     D.box(x,base+109,z,604,19,111,navy);
     D.box(x,base+122,z+51,604,5,12,0xd96ad8);
     D.box(x,base+51,z,55,105,85,navy);
     D.box(x,base+88,z,244,32,90,navy);
   });
   row(-788,386,673-t*344,214,(x,i,z)=>{
     if(mod(i,13)>=6)return;
     D.push(x,base+177,z);
     D.box(0,0,0,378,93,79,0x8da8dc);
     D.box(0,8,0,381,62,81,0x282656);
     D.box(0,-31,0,381,8,81,0xfe82ad);
     D.box(0,48,0,336,6,77,navy);
     for(let k=-4;k<=4;k++)D.box(41*k,8,42,33,41,6,mod(k+i,3)?0x72c9e8:0xffac90);
     D.pop();
   });
   // The canopy sections are fixed in the world. Their first and last
   // beams scroll in and out naturally, revealing the next open bridge.
   row(-432,336,0,371,(x,i,z)=>{
     const p=x/s.finish;
     if(!(p>.102&&p<.31||p>.548&&p<.737))return;
     D.push(x,base,z);
     D.box(0,401,0,34,803,63,0x282144);
     D.box(0,378,34,6,608,5,0x8e70ef);
     for(let a of [-1,1])D.box(a*55,641,0,25,155,37,navy,0,0,-a*.8);
     D.box(0,780,0,336,184,175,0x292450);
     D.box(0,784,85,313,49,22,0x39266d);
     D.box(0,751,101,282,8,12,0x47f5f8);
     D.box(0,827,93,314,11,18,0xff6faa);
     D.box(0,682,0,223,15,114,0x62c8f1);
     D.pop();
   });
 }
 function palaceFront(){
   row(-1514,583,-132,298,(x,i,z)=>chedi(x,base,z,.65+.47*hash(i)));
   row(-939,816,577,360,(x,i,z)=>sala(x,base,z,1.07+.19*hash(i),i));
   row(-654,262,253,211,(x,i,z)=>{
     D.push(x,base,z);
     D.box(0,60,0,262,120,94,wine);
     D.box(0,121,0,262,24,148,coral);
     D.box(0,131,0,262,6,157,honey);
     for(let j=-1;j<=1;j++){
       D.box(j*83,70,50,50,75,8,0xffbf75);
       D.box(j*83,70,55,9,75,5,wine);
     }
     D.cyl(126,83,47,32,166,32,ivory);
     D.cone(126,190,47,55,85,55,honey);
     D.pop();
   });
   row(-433,819,-278,246,(x,i,z)=>palm(x,base,z,1.08,i));
 }
 if(stage===2)jungle();
 else {
   if(!palace)skyline();
   if(night)train();
   else if(palace)palaceFront();
   else market();
 }
}
