// Cutaways on the far side of the running lane. The window openings look
// straight into the existing parallax scene. Draw before D.course().
function interiors9(D){
 if(!s.rooms?.length||s.boss||s.training)return;
 const stage=s.stage,t=reduced?0:time;
 const {box:B,ball:S,cyl:C,cone:K,rod:R,push,pop}=D;
 const sides=[-1,1],gold=0xffbd64,cream=0xffebbb,ink=0x402943;
 const [wall,trim,beam,lamp]=[
   [0x558890,0xdb7853,0x5b3542,0xffc075],
   [0x455365,0xac6852,0x4a3040,0xffbd78],
   [0xfbd399,0x984948,0x542e46,0xff8953],
   [0x454d85,0x9370bf,0x262147,0x8ef4ff],
   [0x76224b,0xd88c3e,0x461831,0xffc96a]
 ][stage];
 let w,h,mode;
 // Sway and steam are local to their fixtures so they stay in place when
 // the player stops to kick off a wall or rewinds to the previous roof.
 function steam(x,y,z,id){
   for(let i=0;i<3;i++){
     const f=(t*.65+i*.333+id*.23)%1;
     S(x+sin(f*8+id)*14*f,y+f*72,z,19-17*f,25-22*f,12,0xfbe8cf,0,0,.49*sin(f*9));
   }
 }
 function lantern(x,y,z,k,id){
   push(x,y,z,0,0,.072*sin(t*1.8+id),k);
   C(0,-28,0,4,52,4,ink);
   C(0,-49,0,28,10,28,trim);
   // A Lanna lantern: a paper drum with a pointed foot and long tails.
   C(0,-85,0,62,58,62,mode?0xffe2a8:0xffefc4);K(0,-128,0,60,28,60,mode?0xffc98a:0xffd9a0,PI);K(0,-46,0,60,24,60,mode?0xffc98a:0xffd9a0);
   for(const v of sides){
     C(0,-85+v*18,0,67,3,67,0xe3714d);
     C(0,-85+v*27,0,65,6,65,gold);S(0,-85,v*31,30,30,5,gold);
   }
   C(0,-143,0,6,33,6,trim);
   for(let q=-1;q<=1;q++)B(q*13,-176,0,8,54,3,q?0xfff1cf:gold,0,0,.08*sin(t*2+q));pop();
 }
 function shade(x,y,z,c,k=1){
   push(x,y,z,0,0,.035*sin(t*1.3+x),k);
   C(0,-46,0,6,92,6,beam);
   C(0,-97,0,28,25,28,trim);
   S(0,-144,0,46,43,46,lamp);
   K(0,-124,0,124,63,124,c);
   C(0,-154,0,123,7,123,gold);pop();
 }
 function plant(x,y,z,k,clr){
   push(x,y,z,0,0,0,k);
   C(0,21,0,47,42,47,clr);C(0,40,0,61,12,61,trim);
   for(let i=-2;i<=2;i++){
     const angle=.57*i+.12*sin(t*1.73+i);
     S(36*sin(angle),42+38*cos(angle),5+i,23,93,13,i%2?0x4ba97b:0x32716a,0,0,-angle);
   }
   pop();
 }
 function frame(b,y,z,width,height,thick,c){
   for(const d of sides){
     B(b+d*width*.5,y,z,thick,height,thick,c);
     B(b,y+d*height*.5,z,width+thick,thick,thick,c);
   }
 }
 function kitchen(id,open){
   const steel=0xb6c9be,copper=0xb35838,tile=mode?0x815754:0x416d78;
   if(!open){
     // Tiled backsplash and hanging utensils.
     for(let i=0;i<7;i++)B(0,76+i*53,15,w,4,4,tile);
     for(let i=-3;i<=3;i++)B(w*i/7,227,15,4,363,4,tile);
     if(id%3===0){
       B(0,291,51,w-33,12,9,cream);
       for(let i=-2;i<=2;i++){
         if(mode){
           // Bundles of dried chillies in the second kitchen.
           push(i*76,291,61,0,0,.05*sin(t*1.63+i));
           C(0,-26,0,4,52,4,ink);
           for(let j=0;j<5;j++){
             const a=j%2?1:-1;
             S(a*10,-58-j*12,4*j,21,51,16,j%3?0xce4435:0xb53a38,0,0,a*.69);
           }
           S(0,-52,19,40,23,19,0x5c894d);pop();
           continue;
         }
         const a=.07*sin(t*1.6+i)+.21*i;
         push(i*82,296,63,0,0,a);
         C(0,-44,0,10,88,10,beam);
         C(0,-89,0,79,22,79,i%2?copper:steel,PI*.5);
         C(0,-89,12,65,5,65,i%2?0xe08041:0x596876,PI*.5);
         pop();
       }
     }else{
       B(0,351,37,145,180,82,0x69717a);
       for(let j=0;j<3;j++)B(0,308-j*17,68,184+58*j,19,100+23*j,steel);
       B(0,248,75,321,28,165,0x545465);B(0,235,149,300,7,21,cream);
     }
   }else{
     B(0,212,11,11,354,18,tile);B(0,283,11,w,13,18,tile);
   }
   B(0,-32,75,w,127,123,0x814340);
   B(0,34,79,w+2,17,136,0xd99869);
   // Range burners and a steaming wok. Alternate with towers of bowls.
   if(!open&&id%3!==0){
     B(0,51,90,208,18,72,0x384157);
     for(let i=-2;i<=2;i++)K(21*i,73,100,22,33+9*cos(t*10+i),24,0xf98034);
     S(0,104,93,163,69,91,0x39354a);C(0,129,95,171,10,115,0xa49a9a);
     C(0,136,95,158,5,106,tile);
     for(let q=-3;q<=3;q++){
       const hop=Math.max(0,sin(t*4+q*.51))**2;
       S(19*q,143+hop*(54-5*abs(q)),96+5*q,23,13,17,[0x70b064,0xf4b44c,0xd85e36][abs(q)%3],0,0,.92*hop*q);
     }
     R(75,113,106,154,165,106,14,ink);steam(-23,131,104,id);
   }else{
     for(let k=0;k<2;k++){
       push(38+k*91,48,84);
       for(let j=0;j<3+k*2;j++){
         C(0,j*16,0,52,14,52,0xa4cebe);
         C(0,j*16+10,0,69,12,69,j%2?cream:0xf1d9bd);
       }
       pop();
     }
   }
   for(let j=0;j<3;j++){
     const x=-w*.42+j*31,H=45+19*((id+j)%3);
     C(x,H*.5+42,103,26,H,26,[0xa83a36,0xad6527,0x505854][j]);
     C(x,H+51,103,11,24,11,trim);C(x,48+H*.5,103,27,16,27,cream);
   }
   shade(open?0:w*.31,438,161,mode?0x157171:0xcb5036,.85);
 }
 function crate(x,y,z,k){
   push(x,y,z,0,-.08,0,k);
   B(0,55,0,135,108,85,0xb9734e);
   frame(0,55,45,126,96,12,0x80463b);
   for(const a of sides)B(0,55,46,140,12,10,0xe89a60,0,0,.626*a);
   pop();
 }
 function dock(id,open){
   if(!open){
     for(let i=-2;i<=2;i++)B(i*w/6,219,13,12,412,12,beam);
     for(const a of sides) B(0,217,28,w*1.34,23,17,0x785045,0,0,.734*a);
     // Orange life belt against the boathouse planks.
     push(78,245,56);
     for(let j=0;j<12;j++){
       const a=j*PI/6;
       C(52*cos(a),52*sin(a),0,28,31,28,j%3?0xe97441:cream,0,0,a);
     }
     pop();
   }else{
     for(let j=0;j<3;j++)B(0,389-j*26,37,w,24,55,trim);
     if(!mode)shade(-w*.28,415,155,0x557578);
   }
   B(0,-76,69,w,83,168,0x654250);
   if(mode&&open){
     // The second landing is a fish auction. A catch hangs in pairs
     // above slatted baskets, with open water visible behind it.
     for(const a of sides){
       const x=a*w*.242;
       C(x,9,96,157,77,108,0xbd8055);
       for(let i=-1;i<=1;i++)C(x,10+i*30,96,165,9,116,0x8c543b);
       for(let i=-1;i<=1;i++){
         S(x+i*37,52,101,61,54,43,i%2?0x719398:0x91c5bf,0,0,i*.63);
         S(x+i*37,63,124,7,7,5,0x292039);
       }
       push(x,370,103,0,0,.083*sin(t*1.95+id+a));
       C(0,-46,0,4,100,4,beam);
       for(const q of sides)S(q*17,-94,0,25,65,17,0x467d87,0,0,q*.8);
       S(0,-170,0,83,148,48,0x538e9b);
       S(17,-175,19,51,122,19,0xb0dad6);
       S(-9,-206,27,15,15,7,ink);
       pop();
     }
   }else if(id%3===0){
     for(let i=0;i<3;i++)crate(i*111-125,-33,78,.8);
     crate(51,52,75,.79);
   }else{
     for(const dx of [-107,128]){
       C(dx,42,87,108,148,101,0x985138);
       for(const i of [-1,0,1])C(dx,42+i*56,93,114,13,107,0x3c4459);
     }
   }
   if(!open){
     push(-w*.26,423,137,0,0,.045*sin(t*1.06+id));
     for(const a of sides)R(0,0,0,a*41,-154,0,6,0xdba56c);
     C(0,-52,0,45,24,45,beam,PI*.5);
     C(0,-52,13,21,7,21,gold,PI*.5);
     crate(0,-214,0,.6);pop();
   }
   for(const q of sides)B(q*w*.326,374,76,27,176,33,trim,0,0,q*.92);
 }
 function tea(id,open){
   // Paper screens open onto the forest. A broad blind rolls up at the lintel.
   const bamboo=0xcb8861;
   if(!open){
     for(let x=-3;x<=3;x++)B(x*w*.125,214,19,7,343,10,bamboo);
     for(let j=1;j<5;j++)B(0,47+j*66,19,w,6,10,bamboo);
   }else{
     for(const a of sides){
       B(a*.36*w,215,23,7,349,9,bamboo);
       B(a*.415*w,209,24,7,351,8,bamboo);
     }
   }
   for(let j=0;j<4;j++)C(0,383-j*14,57,w*.039,w-24,w*.039,j%2?0xa86a43:bamboo,0,0,PI*.5);
   for(const side of sides)B(side*w*.32,364,70,10,68,9,ink);
   B(0,-53,64,w,150,102,beam);
   B(0,19,74,w+1,11,113,trim);
   plant(-w*.3,26,80,1.39,0xad6655);
   if(open)plant(w*.31,25,94,.85,0x637c83);
   else{
     // A glazed water jar and two dippers, set out for anyone passing.
     push(34,25,93);
     S(0,46,0,104,92,79,0x9c5a34);C(0,88,0,66,14,54,0x7a4028);C(0,96,0,74,7,60,0xc98a4e);
     for(let j=0;j<7;j++)S(-42+j*14,52+5*sin(j*1.6),36-abs(j-3)*5,10,10,8,gold);C(0,102,0,60,6,48,0x6fb0a8);
     for(let j=0;j<2;j++)C(92+44*j,17,0,36,34,36,0x458878);
     steam(75,69,4,id);pop();
   }
   lantern(-105,397,138,.92,id);
   if(!open)lantern(95,392,125,.72,id+1);
 }
 function rail(id,open){
   const neon=mode?0xff90da:0x6ceaff;
   if(!open){
     // Paired sliding carriage doors.
     for(const a of sides){
       const x=a*w*.211;
       B(x,148,15,w*.413,461,28,0x7383bb);
       B(x,220,33,w*.342,208,7,0x30264f);
       B(x,220,38,w*.302,188,6,0x3f3c7e);
       B(x,229,43,21,153,4,0x5d568e,0,0,-.43);
       B(x,82,32,w*.40,15,7,neon);
       B(a*29,75,45,12,60,10,beam);
     }
     B(0,359,34,w*.77,28,15,beam);
     for(let j=-3;j<=3;j++)B(j*41,359,43,j%2?25:33,9,5,j%2?trim:neon);
   }else{
     frame(0,216,17,w*.90,290,21,beam);
     B(0,321,35,w,5,11,trim);
     // Alternating upholstery, overlooked by hanging hand straps.
     for(let i=-1;i<=1;i++){
       const x=i*w*.303,blue=(i+id)%2;
       B(x,41,64,w*.297,144,38,blue?0x41488e:0x634182,-.13);
       B(x,-17,112,w*.296,28,99,blue?0x5865b1:0x8758a3);
       B(x,101,66,w*.297,34,46,blue?0x6b7eb9:0xa476b3);
       B(x,92,90,w*.09,6,6,0xa08fc5);
       if(mode&&i!==0){
         push(x,0,135,0,.15*i);
         B(0,56,0,86,100,48,blue?0xac586d:0x4b8497);
         B(0,111,0,34,19,17,0x302c5a);
         for(const a of sides){
           B(a*23,57,1,10,100,53,blue?0xe2967a:0x98c9c1);
           S(a*29,5,0,13,14,13,beam);
         }
         B(0,58,26,15,25,5,0xe5c28b,0,0,.19);pop();
       }
       push(x,375,134,0,0,.07*sin(t*2+i*.2));
       B(0,-26,0,10,58,11,0xb6c3cb);B(0,-47,0,16,18,18,neon);
       for(const a of sides)R(0,-48,0,a*22,-80,0,8,0xc3dfdf);
       R(-22,-80,0,22,-80,0,8,0xc3dfdf);pop();
     }
   }
   B(0,-92,52,w,118,132,beam);
   B(0,389,75,w,28,121,0x202451);
   B(0,389,139,w*.85,10,11,neon);
   C(0,366,136,11,w,11,0xaca4ca,0,0,PI*.5);
   C(-w*.456,164,133,19,456,19,0x97b1ca);
 }
 function banquet(id,open){
   const wine=mode?0x295167:0x8a1744,berry=mode?0x34757d:0xbd2c3c;
   if(!open){
     // Thai lotus crest in the panels between arched windows.
     B(0,230,19,186,186,14,trim,0,0,PI*.25);
     B(0,230,30,172,172,14,0x551c42,0,0,PI*.25);
     for(let j=-2;j<=2;j++){
       const a=j*.609;
       S(53*sin(a),181+53*cos(a),48,33,118,15,j%2?0xc66934:gold,0,0,-a);
     }
     C(0,179,46,89,13,14,gold);
   }
   // A scalloped canopy and gathered velvet swags.
   for(const side of sides){
     const u=w*side;
     S(u*.24,418,63,w*.56,160,54,gold,0,0,.22*side);
     S(u*.24,435,79,w*.56,160,62,berry,0,0,.22*side);
     S(u*.419,292,72,w*.159,341,71,wine,0,0,-side*.14);
     S(u*.386,293,88,w*.123,317,59,berry,0,0,-side*.18);
     S(u*.419,57,72,w*.146,230,70,wine,0,0,-side*.07);
     B(u*.437,163,109,57,18,13,trim);
   }
   if(open)lantern(0,411,125,.87,id);
   B(0,-50,121,w,157,121,0x7c1834);
   B(0,30,114,w,14,148,trim);
   if(id%2===0){
     S(0,41,99,188,163,103,0xcb8560);
     C(0,42,104,213,19,116,gold);
     C(0,119,99,25,21,22,trim);
     S(0,134,99,39,27,36,gold);
   }else{
     S(0,64,100,177,64,107,gold);
     for(let j=-3;j<=3;j++){
       const n=abs(j);
       S(21*j,119-5*n*n,113-j*3,41,47,39,[0xe55937,0xa2b645,0xd98c45][n%3]);
     }
   }
   for(const x of [-126,126]){
     C(x,72,116,12,77,13,gold);
     C(x,102,116,39,13,34,gold);
     C(x,125,116,18,44,17,cream);
     S(x,159,116,13,27+5*sin(t*5+x),12,lamp,0,0,.11*sin(t*5));
   }
 }
 const renderBay=[kitchen,dock,tea,rail,banquet][stage];
 const back=-387;
 for(const room of s.rooms){
   const {l,r,y}=room;
   if(r<viewX-552||l>viewX+W+607||r<=l)continue;
   mode=(room.i||0)%2;
   const n=Math.max(1,Math.round((r-l)/478));
   w=(r-l)/n;
   h=stage===4?438:404;
   // Wall construction is modular in X. Only the bays within the camera
   // frustum are emitted, even if the whole span is several screens long.
   for(let j=0;j<n;j++){
     const x=l+(j+.5)*w;
     if(!D.near(x,Math.max(450,W*.24+131)+w*.5))continue;
     const id=j+mode*5,open=stage===3?id%3!==1:stage===0?id%3===1:id%2===0;
     push(x,-y,back);
     const top=stage===0&&mode?0x966252:wall;
     const m=stage===1?-46:stage===3?59:31;
     if(open){
       B(0,(m-1160)/2,0,w+1,1160+m,26,beam);
       B(0,h+198,0,w+1,396,26,top);
       frame(0,(h+m)/2,19,w-22,h-m,18,trim);
     }else B(0,(h-764)/2,0,w+1,h+1556,23,top);
     B(0,-549,36,w+1,930,42,beam);
     B(0,h+42,32,w+1,76,69,beam);
     B(0,h+11,68,w+1,13,15,trim);
     B(0,h+86,74,w+1,14,144,trim);
     B(0,h+243,82,w+1,300,178,beam);
     // High windows reveal the sky again when the bird springs to a loft.
     B(0,h+1340,72,w+1,1490,198,beam);
     if(Y-cameraY+y>h+191){
       if(id%2===1){
         B(0,h+498,0,w+1,199,24,wall);
         for(let k=-3;k<=3;k++)B(k*w*.138,h+495,16,24,208,24,beam);
         for(let k=-1;k<=1;k++)B(0,h+495+69*k,31,w,14,25,beam);
       }
       for(const side of sides){
         B(side*w*.458,h+490,95,w*.088,219,177,beam);
         B(side*w*.194,h+490,91,17,217,60,beam);
         B(0,h+496+side*107,131,w+1,33,111,beam);
         B(0,h+496+side*107,188,w+1,8,12,trim);
       }
       B(0,h+540,94,w,10,59,beam);
     }
     // Rafters and colored clerestory panels come into view high on a
     // rebound, or over the score rail in portrait play.
     const panel=stage===3?0x3f3872:stage===1?0x4e3841:stage===4?0x5c1f3b:0x6f4140;
     B(0,h+251,166,w-30,248,18,panel);
     for(let k=-1;k<=1;k++)B(k*w*.25,h+247,181,13,260,15,beam);
     if(stage===3){
       B(0,h+192,179,w-50,91,15,0x272452);
       for(const a of sides)B(0,h+192+24*a,190,w*.80,8,10,mode?0xff6bcd:0x71dbe6);
     }else{
       for(const a of sides)B(a*w*.27,h+239,189,w*.625,30,24,beam,0,0,a*.71);
     }
     B(0,h+378,175,w+2,33,74,beam);
     B(0,h+135,189,w+2,29,66,beam);
     B(-w*.5,h+203,188,34,222,36,beam);
     B(-w*.5,191,41,33,1084,52,beam);
     B(-w*.5,196,67,9,440,5,trim);
     B(-w*.5,h+84,89,54,128,101,trim);
     if(stage!==3)B(-w*.5,h+53,146,33,33,12,lamp,0,0,PI*.25);
     renderBay(id,open);
     pop();
   }
   for(const edge of [l,r]){
     if(!D.near(edge,524))continue;
     push(edge,-y,-220);
     B(0,594,-72,95,3300,218,beam);
     for(const side of sides)B(31*side,197,41,12,946,22,trim);
     for(const at of [4,380]){
       B(0,at,45,114,52,42,beam);
       B(0,at+4,72,118,14,17,trim);
     }
     B(0,497,-27,164,92,200,trim);
     B(0,496,81,165,66,21,beam);
     B(0,496,94,44,44,11,lamp,0,0,PI*.25);
     pop();
   }
 }
}
