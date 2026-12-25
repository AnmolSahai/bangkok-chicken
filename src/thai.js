// Ornaments shared by the whole city. Everything here is drawn in the frame it
// is called from: x to the right, y up, z toward the camera.

// A phuang malai: a ring of marigolds, a jasmine knot and a rose at the end.
function garland7(D,x,y,z,k=1,sway=0){
 D.push(x,y,z,0,0,sway,k);
 D.cyl(0,-7,0,4,14,4,0xfff4d8);
 for(let i=0;i<8;i++){const a=i*PI/4;D.ball(15*sin(a),-30-17*cos(a),0,14,14,14,i%2?0xffa51f:0xffc63a)}
 D.ball(0,-51,0,15,11,15,0xfffdf0);
 for(const q of [-1,1])D.rod(q*3,-54,0,q*7,-70,0,5,0xfffdf0);
 D.cone(0,-68,0,13,20,13,0xe8325a,PI);
 D.pop();
}
// Marigolds strung in a curve between two points on the same front.
function swag7(D,x0,x1,y,z,drop=26,step=15){
 const n=Math.max(4,Math.round((x1-x0)/step));
 for(let i=0;i<=n;i++){const u=i/n;D.ball(mix(x0,x1,u),y-drop*4*u*(1-u),z,12,12,11,i%4===0?0xfffbe8:i%2?0xff9a1c:0xffc233)}
}
// Lettering in the manner of Thai script: every letter starts from a little
// loop, then runs up, over and down. Marks sit above the line.
const LETTERS=[
 // [strokes as x,y,w,h], loop at x,y, mark
 [[[-8,0,4,20],[8,0,4,20],[0,10,18,4]],[-5,-7],0],
 [[[-8,-1,4,20],[8,4,4,28],[0,-9,18,4]],[-5,8],0],
 [[[-8,0,4,20],[0,10,14,4],[8,0,4,20],[2,-9,14,4]],[-4,1],1],
 [[[0,1,4,18],[5,10,12,4],[10,1,4,20]],[-4,8],1],
 [[[-2,4,4,28],[3,-10,10,4]],[4,-6],0],
 [[[-8,0,4,20],[8,0,4,20],[0,-9,16,4],[0,2,4,16]],[-4,8],1]
];
function script7(D,x,y,z,k,c,seed,n=4,down=false){
 for(let i=0;i<n;i++){
   const [bars,[lx,ly],mark]=LETTERS[((seed*7+i*5+i*i)%LETTERS.length+LETTERS.length)%LETTERS.length];
   D.push(x+(down?0:(i-(n-1)/2)*27*k),y-(down?(i-(n-1)/2)*37*k:0),z,0,0,0,k);
   for(const [a,b,w,h] of bars)D.box(a,b,0,w,h,4,c);
   D.cyl(lx,ly,1,9,5,9,c,PI/2);
   if(mark){D.box(1,18,0,14,3.5,4,c);D.box(8,20,0,3.5,7,4,c)}
   D.pop();
 }
}
// A chula, the five pointed fighting kite, with its long paper tail.
function chula7(D,x,y,z,k,c,id,t){
 D.push(x,y,z,.12,.02,.16+.09*sin(t*1.5+id),k);
 for(let i=0;i<5;i++){
   const a=i*2*PI/5,l=i===0?196:i===1||i===4?172:142;
   D.push(0,0,0,0,0,-a);
   D.cone(0,l*.5,0,104,l,9,i%2?c:0xfff1cf);D.box(0,l*.44,7,5,l*.84,4,0x8a5b34);
   D.ball(0,l*.36,8,30,38,5,i%2?0xffc53a:c);D.pop();
 }
 D.ball(0,0,4,92,92,14,c);D.ball(0,0,10,58,58,9,0xffc53a);D.ball(0,0,14,26,26,7,0xfff6df);
 for(let i=0;i<9;i++){const w=sin(t*3.2-i*.7+id)*(5+i*3.4);D.box(w,-128-i*34,0,30-i*1.6,28,4,i%2?c:0xffc53a,0,0,.32*cos(t*3.2-i*.7+id))}
 D.pop();
}
// The Giant Swing: two very tall masts leaning together on a white terrace,
// braced at the foot, with a carved crest on top.
function giantSwing7(D,x,y,z,k,t){
 const red=0xc93a2c,dark=0x9c2a26,gold=0xffc04a,white=0xfff3dc;
 D.push(x,y,z,0,.3,0,k);
 D.box(0,16,0,420,32,190,white);D.box(0,44,0,360,26,150,0xe8d6b4);
 for(const q of [-1,1]){
   D.rod(q*112,50,0,q*62,800,0,26,red);
   for(const j of [-1,1]){D.rod(q*150+0,50,j*46,q*84,430,0,17,dark);D.cyl(q*150,66,j*46,30,26,30,gold)}
   D.cyl(q*112,70,0,40,34,40,gold);D.cone(q*62,838,0,26,92,20,gold);
 }
 // One slim beam under a pierced crest that rises to a point.
 D.box(0,776,0,170,16,22,red);
 for(let i=-3;i<=3;i++){const h=78-13*abs(i);D.cone(i*19,784+h/2,0,20,h,10,i%2?gold:red)}
 for(const q of [-1,1])D.ball(q*104,774,0,44,17,12,gold,0,0,-q*.55);
 for(const q of [-1,1])garland7(D,q*70,700,16,1.9,.07*sin(t*1.3+q));
 D.pop();
}
// Wat Arun across the river: one great prang and its smaller companions.
function prang7(D,x,y,z,k){
 const c=0xfff0d2,shade=0xe6cfa6,gold=0xffc04a,jewel=[0x2fa08f,0xe8708a,0x4f8fc8];
 const spire=(a,b,w,h)=>{
   for(let i=0;i<4;i++){const u=i/4;D.box(a,h*(.07+.13*i),b,w*(1.5-.26*i),h*.14,w*(1.5-.26*i),i%2?shade:c);D.box(a,h*(.13+.13*i),b,w*(1.56-.26*i),h*.018,w*(1.56-.26*i),gold);
     for(let j=-2;j<=2;j++)D.box(a+j*w*.2*(1-u*.5),h*(.07+.13*i),b+w*(.76-.13*i),w*.08,h*.06,3,jewel[(i+j+3)%3])}
   D.ball(a,h*.68,b,w*.62,h*.46,w*.62,c);for(let j=0;j<4;j++)D.cyl(a,h*(.56+.08*j),b,w*(.66-.05*j),h*.02,w*(.66-.05*j),j%2?gold:shade);
   D.cone(a,h*.98,b,w*.2,h*.2,w*.2,gold);
 };
 D.push(x,y,z,0,.2,0,k);D.box(0,14,0,620,40,420,shade);D.box(0,40,0,560,16,370,c);
 spire(0,0,170,640);for(const q of [-1,1])for(const j of [-1,1])spire(q*200,j*120,74,300);
 D.pop();
}
function tuktuk7(D,x,y,z,k,c,id,t){
 D.push(x,y+2*abs(sin(t*9+id)),z,0,.1,0,k);
 for(const q of [-66,70])for(const j of q<0?[0]:[-1,1]){D.cyl(q,18,j*38,38,14,38,0x2a2547,PI/2);D.cyl(q,18,j*38+6,20,8,20,0xd8dde8,PI/2)}
 D.box(16,38,0,140,24,86,c);D.box(16,28,0,150,8,90,0xffd35a);
 D.box(-58,46,0,38,40,54,c);D.ball(-80,52,0,20,20,20,0xfff3b8);D.rod(-52,66,0,-34,96,0,6,0x3a3560);
 D.box(56,72,0,44,56,84,0x3a3560);D.box(32,58,0,50,14,78,0xe8485a);
 for(const q of [-44,74])for(const j of [-1,1])D.rod(q,56,j*38,q+4,146,j*38,6,0xd8dde8);
 D.box(18,150,0,158,12,100,c);D.box(18,160,0,128,10,84,0xffd35a);D.box(-62,148,0,8,18,72,0xfff6df);
 script7(D,18,38,46,.52,0xfff6df,id,4);
 D.ball(-18,92,0,32,32,32,0xd99a6c);D.ball(-18,64,0,44,44,46,0x3f8fc0);D.ball(-18,103,0,36,16,36,0x2a2547);
 D.pop();
}
// Royal barge: a long gilded hull, a swan at the bow, and a crew in step.
function barge7(D,x,y,z,k,c,id,t){
 D.push(x,y+5*sin(t*1.1+id),z,0,.1,.012*sin(t+id),k);
 const gold=0xffc04a;
 D.box(0,24,0,520,34,58,c);D.box(0,42,0,540,9,66,gold);D.box(0,12,0,470,16,48,0x5a2434);
 for(let i=0;i<8;i++)D.box(-220+i*62,27,31,30,14,4,gold,0,0,PI/4);
 for(const q of [-1,1])D.rod(q*250,30,0,q*330,92,0,30,c);
 D.rod(-326,90,0,-352,170,0,24,gold);D.rod(-352,170,0,-334,232,0,19,gold);
 D.ball(-342,246,0,48,34,30,gold);D.cone(-378,240,0,16,40,16,0xe8485a,0,0,PI/2);D.ball(-350,252,13,9,9,6,0x2a2547);
 for(let i=0;i<4;i++)D.cone(-322+i*9,274-i*7,0,12,34-i*5,10,i%2?0xe8485a:gold,0,0,-.35*i);
 garland7(D,-382,234,0,1.1,.12*sin(t*2+id));
 D.rod(330,90,0,372,156,0,18,gold);D.cone(380,184,0,24,64,16,gold,0,0,-.3);
 for(const q of [-1,1])for(const j of [-1,1])D.cyl(q*52,96,j*24,7,104,7,gold);
 D.box(0,152,0,150,12,82,0xe8485a);D.cone(0,190,0,128,70,74,gold);D.cone(0,240,0,16,54,16,gold);D.box(0,142,42,140,10,4,gold);
 for(let i=0;i<8;i++){if(i===3||i===4)continue;const u=-206+i*59,a=.5*sin(t*2.1);
   D.ball(u,68,0,30,42,28,0xe8485a);D.ball(u,98,0,24,25,24,0xc98a5c);D.cone(u,116,0,26,24,26,0xb8322f);
   D.rod(u,72,16,u-34*a,10,60,5,gold);D.ball(u-37*a,2,62,18,24,5,gold)}
 for(let n=0;n<4;n++)D.ball(-210+n*150+(t*70)%150,2,54+10*n,96-14*n,6,22,0xc8f2ea);
 D.pop();
}
