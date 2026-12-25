// Large, widely spaced miniatures behind the course. Each district starts
// in an open stretch so the camera can reveal its landmark around a doorway.
function exteriors9(D){
 if(s.boss||s.training)return;
 const t=reduced?0:time,cx=viewX+W*.5,base=-cameraY-204;
 const gold=0xffb32d,ivory=0xffefb1,red=0xf13d34,ink=0x24325d,teal=0x07938d,blue=0x346395;
 const wrap=(x,m)=>(x%m+m)%m;
 const inView=(x,w)=>Math.abs(x-cx)<W*.94+w+295;
 function flag(x,y,z,c){
   D.cyl(x,y-50,z,6,109,6,ink);
   for(let i=0;i<4;i++)D.box(x+9+18*i,y-20+5*sin(3*t-i),z,19,38-i*6,5,c,0,0,-.19*cos(3*t-i));
 }
 // Long silk streamers. Every segment samples the wind a little later
 // than its neighbour, leaving the nose anchored at the bridle.
 function fish(x,y,z,k,c,id){
   D.push(x,y,z,0,.02,.123+.057*sin(t*1.7+id),k);
   const wave=i=>sin(3*t+id-i*.88)*i*3.8;
   const tone=c===red?0xff9360:0x60eddb;
   D.rod(0,52,0,52,38,0,4,ink);
   D.rod(0,52,0,52,-39,0,4,ink);
   D.ball(166,49,-5,96,54,27,c,0,0,-.24);
   for(let i=6;i>=0;i--){
     const r=131-12*i;
     D.ball(100+i*37,wave(i),0,126,r,r*.73,i%2?tone:c);
   }
   for(let i=1;i<5;i++){
     const r=115-10*i;
     D.ball(103+i*37,wave(i)+12,r*.34,24,30,14,i%2?ivory:gold);
     D.ball(115+i*37,wave(i)-13,r*.34,19,21,13,i%2?gold:ivory);
   }
   for(const side of [-1,1]){
     D.ball(360,wave(7)+27*side,0,122,49,24,c,0,0,.52*side);
     D.ball(389,wave(7)+48*side,9,60,28,19,gold,0,0,.52*side);
     D.ball(163,wave(1)-28,side*46,96,38,20,gold,0,0,-.42);
   }
   D.ball(91,0,0,125,126,110,c);
   D.cyl(48,0,0,99,18,102,gold,0,0,PI/2);
   D.ball(43,0,0,20,82,78,0x80344a);
   D.ball(85,12,52,50,50,14,ivory);
   D.ball(81,12,59,31,31,10,ink);
   D.ball(75,17,64,11,11,5,ivory);
   D.pop();
 }
 function windsocks(x,k){
   const portrait=clamp((H-865)/415,0,1);
   D.push(x-19-717*portrait,base-114+61*portrait,-752,0,0,0,k);
   D.cyl(0,278,0,13,556,13,0x945476);
   D.cyl(0,543,0,20,23,20,gold);
   D.ball(0,568,0,32,32,32,gold);
   fish(5,469,0,.9,red,0);
   fish(4,356,0,.56,teal,1.3);
   D.pop();
 }
 function metro(x){
   D.push(x,base+264,-896);
   for(let j=-4;j<=4;j++){
     const u=j*424;
     D.box(u,0,0,425,40,128,0x7f7890);
     D.box(u,7,65,425,11,8,ivory);
     D.box(u,-152,0,48,264,88,0x756c83);
     D.box(u,-49,0,153,60,105,0x756c83);
   }
   // Cars turn off behind towers at both ends of the bridge.
   for(const side of [-1,1]){
     D.push(side*1753,0,82);
     D.box(0,49,0,328,627,107,blue);
     D.box(0,307,0,351,94,123,ink);
     D.box(0,356,0,409,15,144,red);
     for(let j=-2;j<=2;j++)D.box(60*j,309,61,48,69,9,0x72cad9);
     for(let j=-2;j<=2;j++)D.box(0,j*65+91,60,295,45,9,0x72a8c8);
     D.pop();
   }
   const stream=wrap((x/s.speed+1.4-t)*274+2770,5540)-2770;
   for(let j=0;j<4;j++){
     const a=stream+j*388-572;
     if(abs(a)>1763||!inView(x+a,232))continue;
     D.push(a,96,0);
     D.box(0,0,0,380,123,96,ivory);
     D.box(0,-38,0,381,43,98,blue);
     D.box(0,-26,0,382,12,100,red);
     D.box(0,66,0,286,11,82,0xbbcad5);
     for(let n=-4;n<=4;n++){
       const door=abs(n)===2;
       if(door)D.box(40*n,0,51,40,94,6,blue);
       D.box(40*n,17,56,33,47,6,n%2?0x4d9cb7:ink);
     }
     if(j===0||j===3){
       const d=j===0?-1:1;
       D.box(204*d,-8,0,59,101,96,ivory,0,0,d*.54);
       D.box(227*d,21,0,16,80,97,ink,0,0,d*.54);
       D.ball(249*d,-29,39,20,24,41,0xffffa2);
     }
     D.pop();
   }
   D.pop();
 }
 function ferry(x){
   D.push(x+231*sin(t*.29),base+8+8*sin(t*1.8),-562,0,.055,.019*sin(t*1.75));
   D.box(0,35,0,537,101,105,ink);
   D.box(0,78,0,561,23,113,red);
   D.box(0,93,0,563,8,117,ivory);
   for(const side of [-1,1]){
     D.box(300*side,54,0,99,104,95,ink,0,0,side*.58);
     D.box(303*side,100,0,99,23,107,red,0,0,side*.58);
     D.cyl(115*side,313,0,51,87,51,red,0,0,.12);
     D.cyl(111*side,340,0,54,25,54,ink,0,0,.12);
     for(let j=0;j<4;j++){
       const a=wrap(j*.25+t*.32,1);
       D.ball(111*side+a*92,349+a*98,0,41+a*64,40+25*a,51,0xf8e7c2);
     }
   }
   for(let j=0;j<=1;j++){
     let y=136+j*86;
     D.box(0,y,0,456-j*71,90,83,ivory);
     D.box(0,y+44,0,496-j*71,17,116,teal);
     for(let i=j-5;i<=5-j;i++){
       D.box(i*40,y,44,34,52,6,i%3?blue:0x6ac0cf);
       D.cyl(i*40+18,y-16,54,4,38,4,0x9b5d60);
     }
     D.box(0,y+2,54,470-j*86,6,6,0xbb6a4f);
   }
   for(const x of [-129,0,129]){
     D.cyl(x,86,65,55,9,55,red,PI/2);
     D.cyl(x,86,72,30,9,30,ink,PI/2);
     for(let j=0;j<4;j++)D.box(x+21*sin(j*PI/2),86+21*cos(j*PI/2),74,12,13,6,ivory);
   }
   D.box(7,285,0,103,39,71,ink);
   D.box(7,310,0,114,14,78,ivory);
   flag(3,411,0,red);
   for(let i=0;i<11;i++)D.ball(-363+i*72,8+6*sin(t*2+i),50,115,22,48,0xaff4ee);
   D.pop();
 }
 function arch(x){
   D.push(x,base,-880);
   D.box(0,162,0,2170,38,117,0x556b8a);
   for(const n of [-1,1]){
     D.box(690*n,81,0,85,202,93,0x65778f);
     D.cyl(n*693,241,0,65,158,65,ivory);
     D.cone(n*693,359,0,98,120,98,0xe46a66);
   }
   for(let j=0;j<20;j++){
     const a=j*PI/20,b=(j+1)*PI/20;
     const calc=v=>[653*cos(v),182+348*sin(v)];
     D.rod(...calc(a),0,...calc(b),0,36,0x16738a);
     if(j)D.rod(...calc(a),0,653*cos(a),179,0,10,teal);
   }
   D.box(0,179,60,2170,16,17,ivory);
   D.pop();
 }
 function gondola(x){
   D.push(x,base+537,-779);
   for(let i=-1;i<=1;i+=2){
     const u=i*1165;
     for(let d of [-1,1])D.rod(u+27*d,0,0,u+113*d,-532,0,23,ink);
     D.box(u,-2,0,171,29,86,ink);
     D.box(u,8,0,143,16,90,gold);
     D.box(u,-101,88,191,202,62,blue);
     D.box(u,-29,88,223,19,99,ivory);
     D.box(u,-192,88,215,23,88,ink);
     for(let j=-1;j<=1;j++)D.box(u+53*j,-93,121,46,77,7,0x77cfc9);
     for(let j=0;j<4;j++)D.box(u,-67-97*j,0,75+31*j,14,21,blue);
   }
   const fall=f=>-127*(1-(f/1165)**2);
   for(let n=-6;n<6;n++){
     const a=1165*n/6,b=1165*(n+1)/6;
     D.rod(a,fall(a),0,b,fall(b),0,8,ink);
   }
   for(let i=0;i<4;i++){
     const f=wrap(i*582.5-t*72,2330)-1165;
     if(!inView(x+f,147))continue;
     D.push(f,fall(f),0,0,0,.065*sin(t*2+i));
     const c=[gold,red,teal,0xff7337][i];
     D.box(0,-34,0,11,73,11,ink);
     D.box(0,-121,0,146,117,91,c);
     D.box(0,-112,0,148,64,94,ink);
     D.box(0,-66,0,164,15,112,ivory);
     D.box(0,-175,0,130,18,78,ink);
     for(let j=-1;j<=1;j++)D.box(j*44,-110,49,39,51,7,0x62bad6);
     D.pop();
   }
   D.pop();
 }
 function banyan(x){
   D.push(x,base,-792);
   for(let j=-1;j<=1;j++){
     const w=360-70*abs(j),h=568-158*abs(j);
     D.rod(j*67,0,4,j*341,h,-8,78,0x714259);
     D.ball(j*341,h,0,w*1.93,w*.82,271,0x11655f);
     D.ball(j*341-47,h+w*.18,0,w*1.54,w*.78,287,0x358569);
     for(let k=0;k<5;k++){
       const u=j*341+k*57-116,len=166+81*cos(43*k+j);
       D.push(u,h,83,0,0,.07*sin(t+k));
       D.cyl(0,-len/2,0,8,len,8,0x15604f);
       for(let n=-1;n<2;n++)D.ball(13*n,-len+n*34,0,n?28:33,66,24,n===0?0xfd8a81:0x5eb568,0,0,-n*.68);
       D.pop();
     }
   }
   D.pop();
 }
 function wheel(x){
   D.push(x,base+321,-639,0,.35);
   const neon=0x5effff,pink=0xff56c6;
   for(let d of [-1,1])D.rod(0,0,-31,d*141,-329,-31,32,ink);
   for(let j=0;j<16;j++){
     const a=t*.185+j*PI/8,b=a+PI/8;
     const u=271*cos(a),v=271*sin(a);
     const c=j%2===0?neon:pink;
     D.rod(u,v,0,271*cos(b),271*sin(b),0,14,c);
     D.rod(.82*u,.82*v,0,223*cos(b),223*sin(b),0,6,ivory);
     D.rod(0,0,0,u,v,0,7,0x7864cf);
     D.rod(.82*u,.82*v,0,271*cos(b),271*sin(b),0,5,c);
     if(j%2)continue;
     D.push(u,v,37,0,0,.058*sin(t*2+j));
     D.cyl(0,-14,0,8,28,8,ink);
     D.box(0,-53,0,76,61,54,ink);
     D.box(0,-23,0,84,11,62,j%4?neon:pink);
     D.box(0,-78,0,78,14,57,j%4?neon:pink);
     for(const side of [-1,1])D.box(side*17,-50,29,27,33,6,ivory);
     D.pop();
   }
   D.cyl(0,0,23,149,58,149,pink,PI/2);
   D.cyl(0,0,55,124,18,124,ink,PI/2);
   for(let j=0;j<4;j++)D.box(0,0,67,24,91,8,neon,0,0,-t*.285+j*PI/4);
   D.pop();
 }
 function spires(x){
   D.push(x,base,-888);
   for(let j=-1;j<2;j++){
     const c=j%2?0xff62cd:0x51c6ff;
     D.push(j*281,0,-191*abs(j),0,.3);
     const floors=j?9:14;
     for(let i=0;i<floors;i++){
       D.push(0,i*49,0,0,i*.042);
       D.box(0,23,0,202,51,202,ink);
       D.box(0,45,0,212,7,212,c);
       for(let f=-2;f<=2;f++)D.box(35*f,21,101,25,16,7,(i+f)%4?0x6b69be:ivory);
       D.pop();
     }
     D.cyl(0,49*floors,0,10,211,10,ink);
     D.ball(0,49*floors+114,0,18,22,18,sin(t*3)>0?red:ivory);
     D.pop();
   }
   D.pop();
 }
 function garden(x){
   D.push(x,base,-656);
   for(let j=-3;j<4;j++){
     const h=228+75*cos(j*2);
     D.cyl(141*j,h*.5,0,21,h,21,0x71445d);
     D.ball(141*j,h,0,143,183,151,teal);
     D.ball(141*j,h+72,0,105,119,114,0x66b756);
     D.ball(141*j,h+143,0,42,42,42,gold);
     D.ball(141*j,108,64,218,131,111,0x34876a);
     for(let n=-1;n<=1;n++)D.ball(141*j+36*n,101+n*11,109,36,47,47,n?red:gold);
   }
   D.pop();
 }
 function fountain(x){
   D.push(x,base,-645);
   D.cyl(0,116,0,583,156,202,0x952c4b);
   D.cyl(0,183,0,602,32,213,gold);
   D.cyl(0,220,0,464,54,188,ivory);
   D.cyl(0,243,0,441,17,185,gold);
   // Raised trunk of a gilded elephant above the reflecting pool.
   for(const side of [-1,1])D.cyl(side*73,291,0,61,107,91,gold);
   D.ball(0,375,0,287,191,158,gold);
   D.box(11,396,47,121,131,77,red);
   D.box(11,337,55,136,23,82,ivory);
   D.box(12,404,91,59,59,15,teal,0,0,PI/4);
   D.ball(-143,424,0,167,162,146,gold);
   D.ball(-104,399,77,93,140,43,0xf88e20,0,0,.37);
   D.ball(-172,432,66,18,21,18,ink);
   D.ball(-176,437,73,6,6,6,ivory);
   D.ball(-243,430,0,51,52,51,gold);
   D.cone(-202,375,27,39,114,32,ivory,0,0,1.64);
   D.rod(-177,405,0,-242,433,0,53,gold);
   D.rod(-242,417,0,-269,516,0,43,gold);
   D.cyl(-268,512,0,58,19,53,gold);
   D.cone(-133,534,0,88,116,78,red);
   D.cyl(-133,491,0,131,23,101,ivory);
   D.ball(-133,581,0,28,34,28,gold);
   for(let j=0;j<3;j++)for(let i=0;i<13;i++){
     const f=wrap(i/13+t*.73+j*.11,1);
     D.ball(-267-f*(148+54*j),517+392*f-791*f*f,6+12*j,18,32+32*f,18,j%2?0x3fd6df:0xb3fffb,0,0,atan2(170,392-1582*f));
   }
   D.cyl(-469,84,0,276,68,194,gold);
   for(let n=-2;n<=2;n++)D.ball(-466+n*36,125,0,91,86+32*sin(t*5+n),96,0x70e2f2);
   D.pop();
 }
 function balloons(x){
   // A festival over the last open district. Warm silk at dusk and a
   // richer cool stripe where the night skyline is already rose-coloured.
   const c=[red,teal,0xe45781,0x27c4e6,red][s.stage];
   for(let n=-1;n<=1;n++){
     D.push(x+367*n+49*cos(.41*t+n),base+364+n*139+54*sin(.76*t+n),n?-945:-794,0,0,.07*sin(n+t*.63),n?.64:1);
     D.box(0,-9,0,82,56,56,0x864857);
     D.box(0,17,0,99,15,68,gold);
     for(let side of [-1,1])D.rod(36*side,15,0,65*side,129,0,5,ink);
     D.cyl(0,89,0,106,27,87,0x5f3954);
     D.push(0,214,0,0,t*.16,0);
     for(let i=0;i<10;i++){
       D.push(0,0,0,0,i*PI/5);
       D.ball(0,0,82,125,291,121,i%2?(n?gold:ivory):c);
       D.pop();
     }
     D.cyl(0,0,0,289,28,289,n?ivory:gold);
     D.ball(0,120,0,162,76,162,c);
     D.pop();
     D.pop();
   }
 }
 const landmarks=[[windsocks,metro],[ferry,arch],[gondola,banyan],[wheel,spires],[fountain,garden]][s.stage];
 const rooms=s.rooms||[];
 let district=0;
 for(let i=0;i<=rooms.length;i++){
   const l=i?rooms[i-1].r:0,r=i===rooms.length?s.finish+700:rooms[i].l;
   if(r-l<1030)continue;
   const count=1+Math.floor((r-l-1030)/3030);
   const first=i===0?663:l+Math.min(1400,(r-l)*.45);
   for(let n=0;n<count;n++){
     const a=district++%2,u=first+n*(r-first-1100)/Math.max(1,count-1);
     if(!inView(u,a&&s.stage===0?2100:1200))continue;
     if(district%5===3||i===rooms.length&&n===count-1&&district>2&&district%5!==4)balloons(u);
     else landmarks[a](u,i?1.1:1);
   }
 }
}
