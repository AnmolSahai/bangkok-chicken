// Geometry stays in the roof's own frame. In particular, a boat's gunwales,
// fenders and timberwork follow its actual physical bob and never drift.
function platforms7(D) {
 const gold=0xffbd35,pale=0xffeb93,red=0xf34526,ink=0x302038,
       dark=0x572035,wood=0xaf3931,cyan=0x00c6b3,steel=0x2a3759;
 const turn=PI*.5;
 const box=(...a)=>D.box(...a),ball=(...a)=>D.ball(...a),cyl=(...a)=>D.cyl(...a);
 // All coordinates within a platform are relative to its left lip.
 let L,M,w,i,k;
 function run(step,fn,pad=0){
   const width=w-2*pad,n=Math.max(1,Math.round(width/step)),d=width/n;
   for(let j=0;j<n;j++){
     const x=pad+d*(j+.5);
     if(D.near(L+x,.5*d+130))fn(x,d,j,n);
   }
 }
 function beam(y,z,h,d,c,inset=0){
   box(M,y,z,w-2*inset,h,d,c);
 }
 // Flower garlands hang from the eaves where another town would have lamps.
 function lamp(x,y,z,j,size=1){garland7(D,x,y,z,size*.86,.074*sin(time*2.8+j+i))}
 // The pale running surface, thin shadow reveal and continuous front rail
 // distinguish the playable edge even when looking down into a narrow gap.
 function tiles(tone,light,edge,unit=78){
   beam(-10,0,16,165,ink);
   run(unit,(x,d,j)=>{
     box(x,-3,0,d-1.4,6,156,(j+i)%3?light:tone);
     box(x,-4,80,d-1.5,6,5,pale);
     box(x,.3,52,d-1.6,.6,2,0xe6944b);
     box(x,.3,-48,d-1.6,.6,2,0xe6944b);
     if(j%2===0)box(x-4,.45,47,19,.8,2,0xffdf90);
   });
   beam(-2.7,-80,5,5,edge);
   beam(-9,83,10,8,edge);
   beam(-14,81,3,6,0xa84220);
 }
 function shop(){
   tiles(0xf4a454,0xffb65e,0xffa533);
   const tile=[red,cyan,0x5871dc][k],cap=[0xff793b,0x53eed5,0x9594ff][k];
   beam(-554,0,1046,145,0x642438,4);
   beam(-155,0,218,151,dark,7);
   beam(-194,75,16,12,0xa44730,8);
   beam(-212,75,25,15,0x361833,8);
   for(const end of [9,w-9]){
     if(!D.near(L+end,180))continue;
     box(end,-376,0,14,653,158,wood);
     for(const h of [-67,-177,-201])box(end,h,0,19,10,159,h===-201?dark:0xe7843c);
   }
   run(204,(x,d,j)=>{
     const glow=(j+i)%3?0xff9b42:0xffc668;
     box(x,-119,77,d-24,122,6,0x44162b);
     box(x,-117,80,d-36,106,4,glow);
     box(x,-88,83,d-30,8,5,wood);
     box(x,-160,83,d-32,5,5,wood);
     for(let q=-2;q<=2;q++)box(x+(d-36)*q/6,-117,83,q?4:9,112,6,0x922a26);
     box(x,-176,83,d-26,7,11,0xe56931);
     box(x,-181,77,d-15,5,14,0x401631);
     for(const side of [-1,1]){
       const a=x+side*(d*.5-7);
       box(a,-203,81,13,320,13,0x80232a);
       box(a,-115,86,7,135,7,0xae3a28);
       box(a,-182,84,13,12,15,0xe47931);
     }
     if(j%2===i%2||d>210)lamp(x+d*.5-9,-43,111,j);
   },14);
   // Overhanging glazed tile eave with a bright lip and rounded tile ends.
   beam(-49,78,18,42,0x461831);
   beam(-31,86,28,31,[0xa42624,0x066d76,0x473482][k]);
   run(48,(x,d,j)=>{
     box(x,-31,90,d-2,25,28,tile,.31);
     cyl(x,-40,103,14,d-3,21,tile,0,0,turn);
     box(x,-31,105,d-7,3,3,cap,.31);
   });
 }
 function boat(){
   tiles(0xee9a43,0xffb85b,0xff9c2e,65);
   // Stacked clinker planks, tapered along both beam and length.
   const paint=[0x07a49e,0xf44743,0x735adb][k];
   for(let j=0;j<6;j++){
     const inset=j*10+2;
     beam(-30-j*27,0,29,160-j*8,[paint,0xbd3928,0xeb582b,0x952532,0x6c1830,0x411e2c][j],inset);
     if(j<4)beam(-42-j*27,0,5,163-j*8,j%2?gold:dark,inset);
   }
   beam(-24,81,4,4,pale,6);
   run(184,(x,d,j)=>{
     D.push(x,-6,88,0,0,.095*sin(time*2.73+j+i));
     D.rod(-8,0,0,0,-29,0,6,0xffcf77);
     cyl(0,-52,0,52,15,52,ink,turn);
     cyl(0,-52,6,44,5,44,steel,turn);
     cyl(0,-52,9,27,5,27,ink,turn);
     cyl(0,-52,12,17,3,17,0x9e372b,turn);
     box(-13,-38,10,11,3,3,0x99a9b9,0,0,.62);
     D.pop();
   },37);
   for(const q of [-1,1]){
     const x=q<0?14:w-14;
     if(!D.near(L+x,180))continue;
     box(x-q*11,-43,81,19,78,13,wood,0,0,-q*.35);
     box(x-q*11,-43,89,7,65,3,gold,0,0,-q*.35);
     for(let j=0;j<3;j++){
       const a=.14*sin(time*4+i+j*.3)-q*(.15+j*.46);
       box(x+23*sin(a),-30-22*cos(a),96+j*3,10,47,3,[red,gold,cyan][j],0,0,a);
     }
     ball(x,-12,105,23,23,11,0xff872d);
     ball(x,-12,112,12,12,8,pale);
   }
 }
 function scaffold(){
   const cane=[0xbdd441,0x91ce53,0xfbc348][k];
   beam(-19,0,20,142,0x4b8039);
   for(let n=0;n<7;n++)cyl(M,-12,(n-3)*23,24,w,24,n===6?cane:0xd7e66b,0,0,turn);
   cyl(M,-32,69,19,w,19,0x5b9c33,0,0,turn);
   run(105,(x,d,j)=>{
     cyl(x,-12,69,25,8,25,0x729934,0,0,turn);
     cyl(x-6,-12,69,24.6,4,24.6,pale,0,0,turn);
     cyl(x+27,-32,69,21,8,21,0x275f40,0,0,turn);
     const c=[0xff4d2c,0xffaa27,0x19cdc1,0xed70ad][(i+j)%4];
     const t=(x-22)/(w-44),y=-31-91*t*(1-t);
     D.push(x,y,84,0,0,.14*sin(time*3.4+i-j)+.09);
     box(0,-16,0,22,33,3,c);
     box(0,-5,2,22,4,2,pale);
     box(0,-18,2,10,10,2,gold,0,0,PI/4);
     D.pop();
   });
   // Silk cord runs below the poles. Ties and leaf clusters mark the ends.
   for(let j=0;j<8;j++){
     const a=j/8,b=(j+1)/8;
     D.rod(22+(w-44)*a,-31-91*a*(1-a),84,22+(w-44)*b,-31-91*b*(1-b),84,3,dark);
   }
   for(const q of [-1,1]){
     const x=q<0?24:w-24;
     if(!D.near(L+x,290))continue;
     cyl(x,-345,-52,35,646,35,0x609437);
     for(let j=0;j<4;j++)cyl(x,-88-96*j,-52,40,12,40,0x386538);
     D.rod(x,-171,-52,x-q*138,-27,-52,20,0x7bae3a);
     for(let j=-1;j<2;j++)box(x+j*7,-21.8,0,7,43,171,j===0?0xff782e:red);
     for(let j=-1;j<2;j++){
       const a=.14*sin(time*3+i)+q*(.63+j*.91);
       ball(x+sin(a)*24,-35-cos(a)*24,90,14,55,7,j===0?0xc0e243:0x219d63,0,0,a);
     }
   }
 }
 function express(){
   const paint=[0xf55269,0x11c4d8,0xb65ad6][k];
   tiles(0xb7cadc,0xe7eff2,0xffbe4c,112);
   beam(-99,0,168,159,0xcbd2e1,4);
   beam(-84,0,90,163,0x233054,6);
   beam(-27,0,13,162,paint,4);
   beam(-37,0,5,162,steel,4);
   beam(-154,0,12,162,paint,4);
   beam(-184,0,18,152,steel,11);
   beam(-215,0,45,121,0x1b2340,30);
   beam(-241,57,9,16,0x697497);
   run(360,(x,d,j)=>{
     const l=x-d*.5,wing=d-102;
     const count=Math.max(1,Math.round(wing/115)),u=wing/count;
     for(let q=0;q<count;q++){
       const a=l+u*(q+.5),lit=(i+j+q)%4===1;
       box(a,-82,82,u-10,70,4,lit?0xffbd73:0x58cce9);
       box(a,-55,85,u-10,5,3,lit?pale:0xbbefff);
       box(a,-83,85,11,68,2,lit?0xffe4a6:0x91e9fb,0,0,-.39);
       for(const h of [-1,1]){
         const b=a+h*u*.22;
         ball(b,-92,87,19,21,7,steel);
         ball(b,-112,86,33,19,8,steel);
         if(h<0&&lit)ball(b+5,-82,87,10,10,8,steel);
       }
       box(a,-121,88,u-10,9,4,steel);
     }
     const center=l+wing+51;
     box(center,-105,83,98,146,7,steel);
     for(const h of [-1,1]){
       const a=center+h*23;
       box(a,-105,88,43,141,6,0x91a7ca);
       box(a,-83,91,34,72,4,0x314166);
       box(a,-83,94,29,65,3,0x66d5ea);
       box(a,-150,92,43,10,4,paint);
       box(a,-137,92,32,4,4,steel);
     }
     box(center,-32,89,68,18,6,ink);
     for(let h=-2;h<3;h++)box(center+h*11,-32,93,7,7,2,(Math.floor(time*5)+j)%5===h+2?0xa1fffc:0xffab37);
     for(const side of [-1,1]){
       const a=x+side*d*.29;
       cyl(a,-210,64,52,14,52,ink,turn);
       cyl(a,-210,72,42,7,42,steel,turn);
       box(a,-210,76,8,30,4,0x7785a0,0,0,-time*9);
     }
   },13);
 }
 function palace(){
   tiles(0xffbe55,0xffdc82,gold);
   beam(-557,0,1068,127,0xe9d6b4,6);
   beam(-61,0,85,158,0x17705f,3);
   for(const y of [-28,-92]){
     beam(y,0,12,165,0xc87119);
     beam(y+3,83,5,5,gold);
   }
   run(169,(x,d,j)=>{
     const c=(i+j)%3===2?0x04b6aa:0xed3b23;
     box(x,-60,83,42,42,8,gold,0,0,.785);
     box(x,-60,89,30,30,7,0xfff3d8,0,0,.785);
     box(x,-60,93,21,21,7,c,0,0,.785);
     ball(x-3,-56,97,6,11,4,pale,0,0,-.5);
     for(const q of [-1,1]){
       ball(x+q*d*.25,-61,84,d*.3,11,10,gold,0,0,q*.3);
       ball(x+q*d*.24,-52,83,d*.21,9,7,0xffcd50,0,0,q*.62);
       ball(x+q*d*.22,-71,84,d*.2,7,7,0xf68b1d);
     }
     cyl(x,-497,69,37,798,37,0xfff3dc);
     for(const h of [-111,-126,-210,-292])cyl(x,h,69,h===-111?58:45,h===-111?19:10,h===-111?58:45,gold);
     if(j)lamp(x-d*.5,-97,87,j,1.22);
   },7);
 }
 function floating(){
   // Thin soffits leave a clean opening above nearby chefs' hats.
   beam(-11,0,16,94,0x144364);
   run(55,(x,d,j)=>box(x,-3,0,d-1.4,6,92,j%2?0x77e9db:0x92f9eb));
   beam(-6,46,6,5,0xd2fff8);
   beam(-13,46,8,5,0x02a79f);
   beam(-19,0,5,93,gold,3);
   for(const x of [11,w-11]){
     box(x,-11,0,12,18,100,gold);
     box(x,-12,52,7,7,5,pale,0,0,.785);
   }
   box(M,-14,49,19,19,6,dark,0,0,.785);
   box(M,-14,53,14,14,5,gold,0,0,.785);
   box(M,-14,56,7,7,3,pale,0,0,.785);
 }
 // Ceramic worktops alternate ovens and cupboards. The white lip is the
 // floor plane. Keep hot colours well below it and out of the lane.
 function kitchen(){
   beam(-129,0,224,137,0x163547,6);
   beam(-20,0,18,156,0x1b5267);
   run(68,(x,d,j)=>{
     for(const q of [-1,1])box(x,-6,q*40,d-1.6,12,79,(i+j+(q>0))%2?0xffffeb:0xbdebe5);
   });
   beam(-17,79,7,6,0x41bdd0);
   beam(-23,78,4,5,0xf6c352);
   run(221,(x,d,j)=>{
     const oven=(j+i)%3===1;
     box(x,-114,72,d-7,167,12,oven?0x354863:0x167d83);
     box(x,-52,80,d-15,36,8,oven?0xb1bec6:0x24949a);
     if(oven){
       box(x,-132,80,d-19,110,8,0x151e35);
       box(x,-136,84,d-38,76,5,0x57243a);
       for(let q=-1;q<=1;q++){
         const a=x+q*d*.23;
         cyl(a,-52,86,24,10,24,steel,turn);
         cyl(a,-52,92,17,7,17,red,turn);
         box(a,-47,96,3,8,3,pale);
         ball(a,-144,88,d*.22,23+sin(time*5+j+q)*4,6,0xff9532);
       }
       box(x,-156,90,d-40,8,4,0xf25026);
       box(x,-87,92,d-53,11,15,0xd6e4eb);
     }else{
       box(x,-52,89,d*.32,8,12,0xf4da91);
       for(const q of [-1,1]){
         box(x+q*d*.24,-135,79,d*.46-4,115,7,0x29969a);
         box(x+q*d*.24,-135,83,d*.46-20,96,3,0x15868b);
         ball(x+q*16,-101,90,13,13,14,gold);
       }
     }
   },9);
   beam(-211,0,19,151,0x26616a,5);
 }
 function dock(){
   beam(-27,0,25,143,0x572e30);
   run(60,(x,d,j)=>{
     box(x,-9,0,d-2,18,164,[0xf5af56,0xf7c67b,0xe99546][(i+j)%3]);
     box(x,-6,82,d-2,5,3,0xffda86);
     for(const q of [-1,1])cyl(x,0,q*59,6,2,6,0x673535);
   });
   beam(-35,74,32,12,0x914232,2);
   beam(-49,77,5,11,0x6c2b29,2);
   run(231,(x,d,j,n)=>{
     const a=x-d*.5,b=x+d*.5;
     for(const q of [-1,1])D.rod(x+q*(d*.5-10),-136,43,x-q*26,-32,43,19,0xad5333);
     // The rope follows a shallow catenary between piles.
     for(let m=0;m<5;m++){
       const t=m/5,u=t+.2;
       D.rod(a+d*t,-32-167*t*(1-t),77,a+d*u,-32-167*u*(1-u),77,6,0xed9d48);
     }
     for(const p of j===n-1?[a,b]:[a]){
       cyl(p,-169,64,39,291,39,0x753c31);
       cyl(p,-37,64,44,24,44,0xbe6635);
       for(let m=0;m<3;m++)cyl(p,-51-m*7,64,46,6,46,0xffbb58);
       ball(p,-33,87,11,11,5,steel);
     }
   },24);
 }
 function teaHouse(){
   beam(-18,0,24,159,0x19534c);
   run(146,(x,d,j)=>{
     box(x,-6,0,d-2,12,161,(j+i)%2?0xf8d986:0xffe59d);
     for(let a=-2;a<=2;a++)box(x+a*d*.16,0,0,3,1,129,0xeaba65);
     box(x-d*.5+4,-4,0,8,9,164,0x157d6b);
     box(x,-26,82,d-3,12,7,0x218e76);
     box(x,-43,71,d,18,19,0x713328);
     box(x,-37,82,d,4,5,0xf2a53c);
   });
   for(const q of [-1,1])beam(-4,q*73,9,13,0x2a9170);
   beam(-15,81,6,5,pale);
   run(253,(x,d,j)=>{
     for(const q of [-1,1]){
       const a=x+q*(d*.5-6);
       box(a,-207,45,13,340,22,0x642938);
       D.rod(a,-110,45,a-q*68,-42,45,15,wood);
       box(a,-66,45,15,7,25,gold);
     }
     D.push(x,-51,69,0,0,.09*sin(2*time+j));
     box(0,-18,0,3,40,3,gold);
     // Little brass temple bells, each with a leaf to catch the wind.
     D.cone(0,-36,0,27,30,27,gold);ball(0,-24,0,17,15,17,0xffd76a);cyl(0,-50,0,29,5,29,0xd89a2a);
     box(0,-68,0,3,30,3,gold);D.cone(0,-86,0,18,20,4,0xffd76a);D.cone(0,-101,0,18,14,4,0xffd76a,PI);
     D.pop();
   },11);
 }
 function carriage(){
   beam(-13,0,26,163,0x74c7cd);
   for(const q of [-1,1]){
     beam(0,q*65,1,15,gold);
     beam(0,q*52,1,6,pale);
   }
   run(75,(x,d,j)=>{
     box(x,-4,0,d-2,9,97,j%2?0x96eaec:0xb0e8dc);
     box(x,-6,82,d-2,11,5,0xcffcff);
   });
   beam(-15,82,8,5,0xffb22a);
   beam(-23,0,9,162,0x2c2141);
   beam(-64,0,78,151,0x525273,4);
   beam(-37,76,12,6,0xce3863,6);
   beam(-111,0,18,150,0x232643,6);
   run(237,(x,d,j)=>{
     box(x,-73,76,d-17,52,9,0x1a2144);
     for(let a=-1;a<=1;a++)box(x-29,-73+a*12,82,d-93,6,6,0x626984);
     box(x+d*.5-40,-73,81,44,38,5,0x373657);
     for(const q of [-1,1])cyl(x+d*.5-40+q*9,-73,85,12,4,12,q<0?0x23eee9:0xffcb30,turn);
     cyl(x,-140,33,47,d-35,47,0x435376,0,0,turn);
     for(const q of [-1,1])box(x+q*d*.26,-134,33,11,56,59,0x292742);
   },6);
 }
 function banquet(){
   beam(-386,0,753,141,0x47132b,4);
   beam(-13,0,21,166,0xf7a632);
   beam(-3,0,6,161,0xe72b37);
   for(const q of [-1,1]){
     beam(0,q*72,1,9,0xffcd48);
     beam(0,q*59,1,3,pale);
   }
   beam(-8,83,6,7,0xffec8d);
   beam(-23,78,9,12,0x7d1939);
   beam(-122,68,12,9,0xa43137,5);
   run(182,(x,d,j)=>{
     // Scalloped silk swags and gold drops line the front of the carpet.
     ball(x,-54,73,d+12,99,18,gold);
     ball(x,-52,81,d+10,92,13,0xbb1635);
     ball(x,-48,87,d*.76,60,8,0xec3440);
     box(x,-41,92,12,44,3,0xb41a34);
     box(x,-61,94,23,23,5,gold,0,0,.785);
     ball(x,-61,98,11,14,6,0x02cebe);
     for(const a of j?[x+d*.5]:[x-d*.5,x+d*.5]){
       box(a,-48,91,15,56,8,0xe67a22);
       D.cone(a,-95,91,25,61,22,gold);
       ball(a,-70,91,24,25,24,0xffbd36);
       cyl(a,-73,91,25,6,25,pale);
     }
   },14);
 }
 function nest(){
   beam(-16,0,26,102,0x11475c);
   run(48,(x,d,j)=>box(x,-4,0,d-1,8,100,j%2?0x38ebd3:0x61f5dc));
   beam(-4,52,7,6,0xfff3ad);
   beam(-12,52,10,7,gold);
   beam(-20,53,6,6,0xea8020);
   beam(-28,0,6,105,0xffc246,5);
   for(const x of [13,w-13]){
     box(x,-14,0,23,28,111,gold);
     box(x,-3,0,23,6,113,0xffffce);
     box(x,-16,58,14,14,6,0xc65d22,0,0,.785);
     box(x,-16,62,9,9,4,pale,0,0,.785);
   }
   cyl(M,-21,59,48,9,48,ink,turn);
   cyl(M,-21,65,43,7,43,gold,turn);
   cyl(M,-21,70,37,5,37,0x07636c,turn);
   for(const y of [-15,-28])for(const q of [-1,1])
     box(M+q*6,y,74,17,5,4,y===-15?0xffffcd:gold,0,0,-q*.58);
 }
 function lowBeam(p){
   // Under another floor the sign hangs from that floor.
   const reach=p.p.clear<1e3?p.p.clear-100:p.p.cap?RISE-122:1e3;
   for(const q of [-1,1]){
     const x=M+q*(M-23);
     // Two cables, nearly straight, extend past the tall portrait viewport.
     for(let j=0;j<4;j++){
       const from=x+q*j*j,to=x+q*(j+1)*(j+1);
       if(j*90>reach)break;
       D.rod(from,j*90,-8,to,Math.min(reach,(j+1)*90),-8,11,ink);
       cyl(from,j*90+10,-8,17,20,17,steel);
       cyl(from,j*90+16,-8,18,6,18,0xb7966a);
     }
     if(reach>360)D.rod(x+q*16,360,-8,x+q*40,1620,-8,11,ink);
     box(x,5,0,28,16,43,steel);
   }
   beam(-22,0,44,95,ink);
   beam(-19,0,29,98,0xc22d29);
   beam(-11,50,12,5,0x802236,4);
   beam(-29,51,20,6,0xff3222,3);
   beam(-39,0,4,108,0xff9c42);
   run(32,(x,d)=>box(x,-28,55,d*.44,19,4,0xffefcd,0,0,-.57),6);
   for(const q of [-1,1]){
     const x=M+q*(M-15);
     cyl(x,-10,53,12,6,12,ink,turn);
     cyl(x,-10,57,7,4,7,0xe6c599,turn);
   }
   // Raised arrow on the fascia points into the safe opening.
   for(const q of [-1,1]){
     box(M+q*9,-17,58,27,13,4,ink,0,0,q*.55);
     box(M+q*9,-17,61,24,7,4,0xffea70,0,0,q*.55);
   }
 }
 const u={box,ball,cyl,run,beam,tiles,lamp,get w(){return w},get k(){return k},get i(){return i}};
 const roofs={shop,boat,scaffold,express,palace,...skins7(D,u)};
 const inside=[kitchen,dock,teaHouse,carriage,banquet][s.stage];
 for(const list of [s.roofs,s.decks,s.ceilings||[]]){
   for(const p of list){
     if(p.role||p.r<viewX-220||p.l>viewX+W+220)continue;
     L=p.l;w=p.r-L;M=w/2;i=p.i||0;k=p.kind||0;
     D.push(L,-p.y,0);
     if(p.ceiling)lowBeam(p);
     else if(p.nest)nest();
     else if(p.gad){D.pop();continue}
     else if(p.deck)floating();
     else if(p.indoor)inside();
     else roofs[scenes[s.stage][p.act||0].skin]();
     D.pop();
   }
 }
}
