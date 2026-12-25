// Split levels: the street, what is under it and the walkway above. The near
// side is cut away like a doll's house so every floor can be read at a glance.
const looks7={
 //          street a, b   edge      low a, b     wall      wall trim  mass      post
 market: [0xf4a454,0xffb65e,0xffa533,0,0,0x8a3d4a,0xffc874,0x642438,0x9c4a34],
 kitchen:[0xf4a454,0xffb65e,0xffa533,0xf3d9b8,0xc7705a,0x8c4a58,0xffb45e,0x4a2438,0x7a3a34],
 cave:   [0xf3d9a0,0xffe6b4,0xffbd35,0xb9a58c,0xd2bd9c,0x5b5480,0x8f82b8,0x3b355c,0x7a6a8a],
 pier:   [0xc98a4e,0xd49a5c,0xe8b06a,0xb87a48,0xc98a56,0x3f7f86,0xf0d9a0,0x5a3c2c,0x7a5236],
 hold:   [0x8494a8,0x98a8ba,0xffc23a,0x7c8798,0x92a0b4,0x35536f,0xf08a3a,0x22364a,0x4a6a88],
 jungle: [0xd49a5c,0xe0ac6c,0x8fcf5a,0xb8a070,0xcbb684,0x3f7a5e,0x9bd06a,0x3a5a44,0x6f8f4a],
 metro:  [0xb7cadc,0xe7eff2,0xffbe4c,0xd6dde8,0xf4f7fb,0xe4eaf2,0x2f6fd0,0x3a4266,0x8f9cc0],
 vault:  [0xffd88a,0xffe9b4,0xffc23a,0xf0d9b0,0x9c3a4c,0x9a2f48,0xffc04a,0x4a1630,0xd89a3a]
};
function floors7(D){
 const t=reduced?0:time,ink=0x2b2040,gold=0xffc04a,cream=0xfff3d8;
 const shown=(a,b)=>b>viewX-190&&a<viewX+W+190;
 // The rail the bird runs on curves through a split, so floors come in pieces.
 const run=(a,b,step,fn)=>{const n=Math.max(1,Math.round((b-a)/step)),d=(b-a)/n;for(let i=0;i<n;i++){const x=a+d*(i+.5);if(shown(x-d,x+d)){D.push(x,0,0);fn(d,i,n,x);D.pop()}}};
 const deck=(a,b,y,c1,c2,edge,deep=26,wide=156)=>run(a,b,66,(d,i)=>{
   D.box(0,y-deep/2-7,-22,d+2,deep-10,wide-44,ink);D.box(0,y-3,0,d-1.4,6,wide,i%2?c1:c2);
   D.box(0,y-4,wide/2+2,d+1,7,7,0xffeb93);D.box(0,y-15,wide/2+3,d+1,14,8,edge);
 });
 for(const q of s.splits){
   if(!shown(q.l-260,q.r+60))continue;
   const [s1,s2,edge,l1,l2,wall,trim,mass,post]=looks7[q.theme],open=q.theme==='pier'||q.theme==='jungle',y=-q.y,seed=q.i;
   const streets=s.floors.filter(f=>f.i===q.i&&f.role==='street'),ups=s.floors.filter(f=>f.i===q.i&&f.role==='high');
   for(const f of streets)deck(f.l,f.r,y,s1,s2,edge);
   if(q.low===null){
     // Nothing to enter below: shutters and doorways, or open stilts.
     if(open)run(q.l,q.r,150,(d,i)=>{for(const j of [-1,1])D.cyl(-d/2+10,y-420,j*56,20,800,20,post);D.rod(-d/2+10,y-150,56,d/2,y-30,56,10,trim)});
     else{
       run(q.l,q.r,170,(d,i)=>{
         D.box(0,y-420,0,d+2,790,136,mass);D.box(-d/2+8,y-130,72,18,214,14,post);
         D.box(6,y-122,70,d-34,168,8,i%3===1?0x3a2038:wall);
         if(i%3===1){D.box(6,y-140,75,d-50,120,4,0xffb45e);for(const j of [-1,1])D.ball(6+j*30,y-92,79,26,30,8,j>0?0xffe08a:0xe8485a)}
         else for(let j=0;j<7;j++)D.box(6,y-52-j*22,76,d-44,3,4,trim);
         if(i%3===0)script7(D,6,y-66,84,.8,0xfff3d8,seed+i,4);
         swag7(D,-d/2,d/2,y-30,86,20,17);
       });
     }
   }else{
     const Y=-q.low,H0=DROP-SLAB,wood=open;
     deck(q.l,q.r,Y,l1,l2,trim);
     if(open)run(q.l,q.r,170,(d,i)=>{
       for(const j of [-1,1])D.cyl(-d/2+8,Y-330,j*58,20,620,20,post);
       D.rod(-d/2+8,Y-120,58,d/2,Y-26,58,9,trim);
     });
     else run(q.l,q.r,240,(d,i)=>{D.box(0,Y-450,0,d+2,850,146,mass);for(let j=0;j<4;j++)D.ball(-d/2+30+j*58,Y-70-46*((i+j*2)%4),72,34,18,10,dim7(mass,1.35))});
     // Everything on the far wall, one bay at a time.
     run(q.l,q.r,164,(d,i,n,x)=>room7(D,q,x,d,i,n,Y,H0,{wall,trim,post,mass,seed,t,open}));
     if(!open&&q.kind==='cellar')run(q.r-6,q.r,6,()=>D.box(0,Y+DROP/2,-40,8,DROP,90,mass));
     // The opening glows, so the way down is never a black hole.
     const well=[[q.l+4,q.l+WELL-6],...q.holes];
     for(const [a,b] of well){
       if(!shown(a,b))continue;const m=(a+b)/2;
       D.push(m,0,0);
       for(let j=0;j<3;j++){const u=((t*.8+j/3)%1),k=sin(PI*u);for(const z of [-1,1])D.box(z*15,Y+DROP-40-u*140,-20,40*k+2,10,6,0xffe36a,0,0,z*.62)}
       D.pop();
     }
   }
   for(const [k,f] of ups.entries()){
     deck(f.l,f.r,y+RISE,dim7(s1,.98),s2,q.theme==='metro'?0x2f6fd0:q.theme==='vault'?0x1f9a86:0xe8643a,20,104);
     run(f.l,f.r,212,(d,i,n,x)=>{
       const foot=streets.some(z=>x-d/2+8>z.l&&x-d/2+8<z.r)?y:q.low===null?y:-q.low,h=y+RISE-22-foot;
       D.cyl(-d/2+8,foot+h/2,-58,13,h,13,post);D.box(-d/2+8,y+RISE-30,-30,12,12,70,post);
       D.rod(-d/2+8,y+RISE-70,-56,-d/2+52,y+RISE-24,-56,8,post);
       swag7(D,-d/2+4,d/2-4,y+RISE-24,56,24,18);
       if(i%2===k%2)garland7(D,0,y+RISE-46,56,.78,.09*sin(t*2+i));
       for(const j of [-.5,0,.5])D.rod(j*d,y+RISE,-46,j*d,y+RISE+38,-46,5,post);
       D.rod(-d/2,y+RISE+38,-46,d/2,y+RISE+38,-46,7,trim);
     });
     for(const x of [f.l+5,f.r-5])if(shown(x,x)){D.push(x,y+RISE,0);D.box(0,-9,0,11,20,112,gold);D.pop()}
   }
   signpost7(D,q,y,t);
 }
 // Stone steps with a gold lip.
 for(const b of s.blocks)if(b.stair&&shown(b.l,b.r)){
   const x=(b.l+b.r)/2,h=b.b-b.y,[a,c,edge]=looks7[b.p.theme];
   D.push(x,-b.b,0);D.box(0,h/2,0,64.5,h,138,dim7(a,.72));D.box(0,h-4,0,64,8,146,c);D.box(-29,h-5,2,7,9,148,edge);
   D.box(4,h/2-6,71,40,Math.max(4,h-26),4,dim7(a,.6));D.pop();
 }
}
// Where the roads part: up for a hold, across for a tap, down for nothing.
function signpost7(D,q,y,t){
 const x=q.l-178;if(x<viewX-160||x>viewX+W+160)return;
 D.push(x,y,-64);
 D.cyl(0,82,0,12,164,12,0x7a3a34);D.ball(0,168,0,20,20,20,0xffc04a);
 const plate=(h,c,a)=>{D.push(8,h,8,0,-.12,0);D.box(0,0,0,86,34,8,0x2b2040);D.box(0,0,3,78,27,8,c);
   D.push(0,0,9,0,0,a);D.box(-8,0,0,30,7,4,0xfffbe8);for(const j of [-1,1])D.box(9,j*6,0,20,7,4,0xfffbe8,0,0,-j*.72);D.pop();D.pop()};
 if(q.high!==null)plate(138,0xf0503c,PI/2);
 plate(q.high!==null?98:120,0x1fa08e,0);
 if(q.low!==null)plate(q.high!==null?58:80,0x7a55d8,-PI/2);
 D.pop();
}
function room7(D,q,x,d,i,n,Y,h,{wall,trim,post,mass,seed,t,open}){
 const cover=!q.holes.some(([a,b])=>x+d/2>a&&x-d/2<b)&&x-d/2>q.l+WELL-40&&x+d/2<(q.kind==='cellar'?q.r-90:q.r-150),k=(i*3+seed)%5,z=-92;
 const {box,ball,cyl,cone,rod}=D;
 if(open){
   // A landing under the walkway: posts, nets and what the tide brings.
   for(const j of [-1,1])rod(j*d/2,Y,-64,j*d/2,Y+h,-64,12,post);
   rod(-d/2,Y+44,-60,d/2,Y+44,-60,8,trim);
   if(q.theme==='pier'){
     if(k===0){rod(-50,Y+h-8,-60,50,Y+h-8,-60,6,post);for(let j=0;j<5;j++){rod(-44+j*22,Y+h-10,-58,-44+j*22,Y+h-34,-58,2,0xfff3d8);ball(-44+j*22,Y+h-52+3*sin(t*2+j),-58,13,36,8,j%2?0xb7d3d8:0xe89a6a)}}
     else if(k===1){cone(0,Y+42,-54,74,84,60,0xc99a5a);for(let j=0;j<4;j++)cyl(0,Y+10+j*18,-54,72-j*15,4,60-j*12,0x8a5b34)}
     else if(k===2){for(let j=0;j<4;j++)cyl((j%2)*46-24,Y+22+(j>1?38:0),-58,44,38,44,j%2?0xf0803a:0x3f9fb0)}
     else if(k===3){for(let j=-3;j<=3;j++){rod(j*20,Y+h-6,-62,j*17,Y+70,-62,2.5,0xcfe8dc);rod(-60,Y+88+(j+3)*18,-62,60,Y+88+(j+3)*18,-62,2.5,0xcfe8dc)}for(let j=0;j<4;j++)ball(-51+j*34,Y+66,-60,15,15,15,0xff7a3a)}
     else{ball(0,Y+27,-60,58,54,46,0x9c5a3a);cyl(0,Y+52,-60,38,8,32,0x5a2f28);cyl(0,Y+58,-60,44,5,38,0xc98a5a)}
   }else{
     const g=[0x3f9a5c,0x5fb868,0x2f8058];
     for(let j=0;j<4;j++){const a=-.9+.6*j+.05*sin(t*1.4+j+i);ball(38*sin(a)+(k-2)*12,Y+20+28*cos(a),-62,18,64,8,g[j%3],0,0,-a)}
     for(let j=0;j<3;j++){const v=70+30*sin(i*3+j*2);rod(-40+j*40,Y+h,-60,-40+j*40+4*sin(t+j),Y+h-v,-60,5,g[2]);ball(-40+j*40+4*sin(t+j),Y+h-v,-58,18,16,12,[0xff8fc0,0xffd35a,0xffffff][(i+j)%3])}
     if(k===1){ball(0,Y+24,-66,66,50,40,0x8fa79a);ball(14,Y+44,-60,40,14,30,0x6fae58)}
   }
   return;
 }
 const top=cover?h:h+SLAB;
 box(0,Y+top/2,z,d+1,top,14,wall);
 box(0,Y+9,z+9,d+1,18,8,dim7(wall,.7));
 if(cover)box(0,Y+h-8,z+10,d+1,14,10,trim);
 if(q.theme==='kitchen'){
   box(-d/2,Y+h/2,z+14,16,h,24,post);
   for(let r=0;r<2;r++)for(let j=0;j<4;j++)box(-d/2+24+j*38,Y+34+r*22,z+9,34,18,3,(j+r)%2?0xffe9c6:0x2f9a94);
   box(4,Y+118,z+22,d-34,8,34,0xd98a4a);
   for(let j=0;j<5;j++){const a=-46+j*24,c=[0xe8485a,0xffb02e,0x5fae5a,0x7a4a2c,0xffe9c0][(j+k)%5];cyl(a,Y+136,z+24,17,28,17,c);cyl(a,Y+153,z+24,12,7,12,0x3a2038)}
   if(k%2===0){ball(0,Y+76,z+30,70,40,40,0x3a3450);cyl(0,Y+88,z+30,74,6,44,0x8a90a8);for(let j=0;j<3;j++){const f=(t*.5+j/3)%1;ball(10*sin(f*7+j),Y+96+f*60,z+30,24*(1-f)+4,22,16,0xfff0dc)}}
   else for(let j=0;j<4;j++)for(let m=0;m<4;m++)ball(-34+j*24+3*sin(m*2),Y+h-26-m*13,z+34,9,17,8,m%2?0xf04a34:0xc92f2a,0,0,.3*sin(m*3+j));
   if(cover&&k===3){box(8,Y+178,z+13,96,34,8,0x1f3a4a);script7(D,8,Y+174,z+19,.72,0x6fffe0,seed+i,4)}
   if(cover){rod(0,Y+h,z+58,0,Y+h-22,z+58,3,0x2b2040);cone(0,Y+h-30,z+58,46,20,46,0x1f8f86);ball(0,Y+h-42,z+58,17,17,17,0xfff2b0)}
 }else if(q.theme==='cave'){
   for(let j=0;j<5;j++)ball(-d/2+18+j*34,Y+30+38*((i*2+j*3)%5),z+9,70,64,26,j%2?dim7(wall,1.16):dim7(wall,.86));
   if(cover)for(let j=0;j<3;j++){const L=26+26*((i+j*2)%3);cone(-50+j*48,Y+h-L/2,z+44,26,L,26,dim7(wall,1.3),PI)}
   if(k%2===0){for(let j=0;j<5;j++){const a=-40+j*20,g=16+9*((j*3+i)%3);cyl(a,Y+g/2,z+40,9,g,9,0xfff3d8);ball(a,Y+g+7,z+40,8,14+3*sin(t*9+j),8,0xffb02e)}ball(0,Y+58,z+16,116,96,8,0x8a6a78)}
   else if(k===1)for(let j=0;j<4;j++)cone(-30+j*20,Y+22+7*(j%2),z+36,17,52+14*(j%2),17,[0x6ff2e0,0xb79bff,0x8fe0ff][j%3],0,0,-.35+j*.22);
   else{// A temple bell on its frame.
     for(const j of [-1,1])cyl(j*40,Y+52,z+34,9,104,9,0xb8432f);box(0,Y+104,z+34,100,9,14,0xb8432f);
     D.push(0,Y+98,z+36,0,0,.12*sin(t*1.8+i));cone(0,-34,0,50,56,42,0xffc04a);ball(0,-14,0,30,28,28,0xffd76a);cyl(0,-60,0,54,8,46,0xd89a2a);D.pop()}
 }else if(q.theme==='hold'){
   for(const j of [-.5,0])box(j*d,Y+h/2,z+13,12,h,20,post);
   for(let j=0;j<5;j++)ball(-d/2+10+j*36,Y+h-24,z+12,8,8,6,0xb9c8dc);
   if(k<2){cyl(38,Y+146,z+10,62,8,62,0xf08a3a,PI/2);cyl(38,Y+146,z+15,46,6,46,0x8fd8f0,PI/2);ball(30,Y+154,z+19,14,9,3,0xffffff)}
   const c=[0xd9482f,0x2f7fb8,0xe0a52e,0x3f9a6a][(i+seed)%4];
   if(k!==2){box(0,Y+42,z+34,d-46,80,40,c);for(let j=0;j<6;j++)box(-46+j*18,Y+42,z+56,6,66,4,dim7(c,.75));script7(D,6,Y+44,z+61,.8,0xfff6e6,seed+i,3)}
   else for(let j=0;j<3;j++){box(-30+j*30,Y+20+(j%2)*36,z+34,56,36,36,j%2?0xd9b27a:0xc99a5e);rod(-52+j*30,Y+20+(j%2)*36,z+54,-8+j*30,Y+20+(j%2)*36,z+54,4,0x8a5b34)}
   if(cover){rod(-24,Y+h,z+54,-24,Y+h-18,z+54,3,0x2b2040);ball(-24,Y+h-28,z+54,24,22,24,0xffe08a);cyl(-24,Y+h-18,z+54,28,7,28,0xf08a3a)}
 }else if(q.theme==='metro'){
   for(let r=0;r<3;r++)box(0,Y+44+r*52,z+8.5,d-3,2,2,0xb9c6d8);for(let j=0;j<3;j++)box(-d/2+j*d/3,Y+h/2,z+8.5,2,h,2,0xb9c6d8);
   box(0,Y+166,z+10,d+1,20,5,trim);box(0,Y+152,z+10,d+1,5,5,0xffc23a);
   if(k===0||k===3){const c=k?0xff8ab0:0xffb02e;box(0,Y+88,z+12,104,84,6,0x2b2040);box(0,Y+88,z+16,96,76,5,c);
     if(k){ball(0,Y+82,z+20,54,40,5,0xfff6e6);ball(0,Y+94,z+23,34,22,4,0xf04a34);script7(D,0,Y+114,z+21,.42,0xffffff,seed+i,5)}
     else{cone(0,Y+92,z+20,40,60,5,0xfff3d8);cyl(0,Y+62,z+20,54,10,5,0xd8563f);script7(D,0,Y+116,z+21,.36,0x5a2434,seed+i,5)}}
   else if(k===1){box(0,Y+46,z+26,96,10,34,0x2f6fd0);for(const j of [-1,1])box(j*36,Y+22,z+26,8,44,28,0x8f9cc0);box(0,Y+72,z+12,96,34,6,0x2f6fd0)}
   else if(k===2){box(0,Y+56,z+26,62,110,30,0xe8485a);box(-6,Y+70,z+42,40,60,4,0x9fe8f4);for(let j=0;j<6;j++)cyl(-18+(j%3)*12,Y+58+(j>2?24:0),z+45,8,17,6,[0xffb02e,0x5fae5a,0xffffff][j%3]);box(23,Y+66,z+42,8,40,4,0xfff3d8)}
   else{cyl(0,Y+h/2,z+26,34,h,30,0xc9d4e6);cyl(0,Y+60,z+26,37,34,33,trim)}
   if(cover){box(0,Y+h-5,z+58,d-40,6,22,0xf6ffff);if(k===4||i%4===1){for(const j of [-1,1])rod(j*40,Y+h,z+70,j*40,Y+h-14,z+70,3,ink7);box(0,Y+h-26,z+70,104,26,6,0x1f2a52);box(-32,Y+h-26,z+75,16,16,3,0x37c46a);script7(D,16,Y+h-27,z+75,.42,0xffffff,seed+i,4)}}
 }else{
   // A palace undercroft: gilded arches, lotus panels and candle stands.
   box(-d/2,Y+h/2,z+16,24,h,28,0xe8c98a);for(const g of [14,h*.62,h-16])box(-d/2,Y+g,z+18,32,12,32,trim);
   ball(8,Y+128,z+8,d-44,110,8,dim7(wall,.62));box(8,Y+66,z+9,d-44,130,6,dim7(wall,.62));
   if(k%2===0){for(let j=-2;j<=2;j++)ball(8+30*sin(j*.55),Y+78+30*cos(j*.55),z+14,22,66,8,j%2?0xff8fb0:0xffc4d8,0,0,-j*.55);cyl(8,Y+52,z+14,54,9,10,trim)}
   else{cone(8,Y+92,z+16,44,86,16,trim);cone(8,Y+140,z+16,14,40,10,0xffe9a8);cyl(8,Y+50,z+16,64,14,20,trim);cyl(8,Y+32,z+16,82,24,24,0x1f9a86)}
   for(const j of [-1,1]){cyl(8+j*50,Y+30,z+38,7,60,7,trim);cyl(8+j*50,Y+62,z+38,20,5,20,trim);ball(8+j*50,Y+74,z+38,10,18+3*sin(t*8+j+i),10,0xffb02e)}
   if(cover){for(let j=0;j<6;j++)cone(-d/2+d*(j+.5)/6,Y+h-24,z+18,d/6,22,6,j%2?0x1f9a86:trim,PI);garland7(D,-d/2,Y+h-26,z+36,.8,.08*sin(t*2+i))}
 }
}
const ink7=0x2b2040;
