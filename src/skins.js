// Roofs that belong to one district. `u` carries the frame of the platform.
const dim7=(c,f)=>(Math.round((c>>16)*f)<<16)|(Math.round((c>>8&255)*f)<<8)|Math.round((c&255)*f);
function skins7(D,u){
 const {box,ball,cyl,run,beam,tiles,lamp}=u,gold=0xffbd35,pale=0xffeb93,ink=0x302038;
 function stilts(){
   const c=[0xc98a4e,0xb87a48,0xd49a5c][u.k];
   tiles(c,dim7(c,.88),0x8a5a34,46);
   beam(-32,0,26,142,0x74492e);
   run(190,(x,d,j)=>{
     for(const q of [-1,1]){cyl(x-d*.5+12,-420,q*56,19,800,19,0x6f4a30);D.rod(x-d*.5+12,-150,q*56,x+d*.5-8,-44,q*56,10,0x8a5c3a)}
     if((j+u.i)%2){box(x,-100,-24,d-26,112,70,0xd8b070);for(let n=0;n<5;n++)box(x,-58-n*21,13,d-26,3,3,0x9a6a3c);box(x,-104,14,52,58,4,0x4a3040);box(x,-104,18,42,48,3,0xffc977)}
     else for(let n=0;n<4;n++){D.rod(x-46+n*30,-40,66,x-46+n*30,-66,66,3,ink);ball(x-46+n*30,-84+3*sin(time*2+n),66,13,34,8,n%2?0xb7d3d8:0xe89a6a)}
     for(let n=0;n<6;n++)D.cone(x-d*.5+(n+.5)*d/6,-34,76,d/6,40,8,n%2?0xe0b866:0xcfa04e,PI);
   });
 }
 function containers(){
   tiles(0x8494a8,0x98a8ba,0xffc23a,64);
   run(238,(x,d,j)=>{
     for(let n=0;n<5;n++){
       const c=[0xd9482f,0x2f7fb8,0xe0a52e,0x3f9a6a,0x8a4fa0][(j*2+n*3+u.i)%5],y=-78-n*124;
       box(x,y,0,d-7,114,148,c);box(x,y+54,75,d-7,7,5,dim7(c,.7));box(x,y-54,75,d-7,7,5,dim7(c,.7));
       for(let q=0;q<9;q++)box(x-d*.5+(q+.5)*d/9,y,76,9,96,4,dim7(c,.78));
       if((n+j)%3===0){box(x+d*.2,y+12,80,58,30,3,0xfff6e6);box(x+d*.2,y+12,82,40,8,2,c)}
     }
   },4);
   for(const x of [16,u.w-16]){box(x,-4,0,22,7,158,0xffd23a);for(let q=-3;q<=3;q++)box(x,0,q*22,20,1.4,9,ink)}
 }
 // Cut stone in courses with something in every niche.
 function stone(a,b,edge,body,trim,deco){
   tiles(a,b,edge,92);
   beam(-46,0,56,170,body);beam(-80,0,13,184,trim);beam(-96,0,20,172,dim7(body,.86));beam(-560,0,910,150,dim7(body,.78),6);
   run(212,(x,d,j)=>{
     box(x-d*.5+13,-560,10,30,910,150,dim7(body,.9));cyl(x-d*.5+13,-112,84,40,16,18,trim);
     for(let n=0;n<4;n++)box(x,-330-n*90,76,d-10,5,3,dim7(body,.62));
     box(x+12,-196,74,96,150,8,ink);cyl(x+12,-124,74,96,8,96,ink,PI/2);cyl(x+12,-124,73,116,8,116,trim,PI/2);
     deco(x+12,j);
   });
 }
 const mount=()=>stone(0xf3d9a0,0xffe6b4,gold,0xe8c78c,0xd8563f,(x,j)=>{
   if(j%2){D.push(x,-130,84,0,0,.13*sin(time*2.2+j));D.cone(0,-44,0,66,70,50,gold);ball(0,-20,0,38,34,34,0xffd76a);cyl(0,-78,0,70,9,52,0xd89a2a);ball(0,-88,0,13,18,13,0xb5762a);D.pop()}
   else{cyl(x,-232,84,60,62,30,0xc85a3e);for(let n=0;n<5;n++)ball(x-22+n*11,-190+8*(n%2),86,24,28,20,n%2?0xff7f9a:0xffcf4a)}
 });
 const moss=()=>{
   stone(0x9fc0a4,0xb4d2b0,0x5aa05c,0x7f9c94,0x5d8a5c,(x,j)=>{
     // Water runs out of a carved mouth on every other pier.
     if(j%2){ball(x,-140,86,58,50,30,0x8fb0a6);box(x,-330,94,30,360,8,0xa8f1ea);for(let n=0;n<4;n++)ball(x+6*sin(n*3),-160-((time*260+n*90)%340),98,26,40,8,0xe9fffb)}
     else for(let n=0;n<6;n++)ball(x-34+n*13,-196+30*sin(n*2),82,34,46,12,n%2?0x4d9a5c:0x6cb565);
   });
   run(74,(x,d,j)=>{ball(x,-13,80,d*1.05,26+10*sin(j*5),20,j%2?0x5fa95a:0x4a9458);if(j%3===0)D.rod(x,-20,84,x+5*sin(time+j),-86-20*sin(j),86,6,0x4a9458)});
 };
 const cloister=()=>{
   stone(0xd98a62,0xe89c70,0xffc24a,0xa8483e,0xf0b04a,(x,j)=>{box(x,-196,80,74,130,4,0xffb85a);box(x,-196,83,8,130,4,0x7a2f34);for(const n of [-1,1])box(x,-196+n*34,83,74,8,4,0x7a2f34)});
   run(150,(x,d,j)=>{for(let n=0;n<3;n++)box(x,-22-n*13,90,54-n*4,13,3,[0xffb52e,0xfff1d0,0xffd24a][(j+n)%3],.1*sin(time*3+j))});
 };
 const marble=()=>{
   stone(0xe4f4f0,0xf6fffb,0x57c9b8,0xcfe6e6,0x3fa89c,(x,j)=>{ball(x,-196,80,70,70,12,0x2f8f98);for(let n=0;n<6;n++)ball(x+19*cos(n*1.05),-196+19*sin(n*1.05),88,26,15,6,n%2?0xff9fcb:0xffd6e8,0,0,n*1.05);ball(x,-196,92,16,16,6,gold)});
   for(const x of [22,u.w-22]){cyl(x,-24,92,30,52,24,0xffffff)}
 };
 // A whole garden torn loose. Rock hangs beneath, deepest in the middle.
 function island(){
   tiles(0xf4e2ff,0xffffff,0x9fe0b4,96);
   run(96,(x,d,j)=>{
     const q=sin(PI*clamp(x/u.w,0,1)),h=70+230*Math.sqrt(Math.max(0,q));
     ball(x,-26,0,d*1.5,54,176,j%2?0x8fd6a0:0x74c496);ball(x,-34-h*.4,0,d*1.7,h,158,j%2?0x9184c8:0x8277bb);D.cone(x,-60-h*.9,10*sin(j*3),d*1.1,h*.9,104,0x6f64a8,PI);
     if(j%4===1){box(x,-190,86,26,330,7,0xd9f7ff);for(let n=0;n<3;n++)ball(x,-60-((time*190+n*110)%310),91,24,36,7,0xffffff)}
     if(j%3===0)ball(x,-20,84,20,20,16,[0xff9fcb,0xffe07a,0xffffff][j%4%3]);
   });
   run(230,(x,d,j)=>{const a=time*.4+j;ball(x+20*sin(a),-300-20*sin(j),30,d*1.1,80,120,0xf6ecff)});
 }
 function girder(){
   const c=[0xe0553e,0xd98a3a,0x4f7fb0][u.k],e=dim7(c,.74);
   tiles(0x7488ab,0x8a9dbd,0xffb45e,70);
   beam(-32,72,28,18,c);beam(-168,72,24,18,c);beam(-32,-60,28,18,e);beam(-168,-60,24,18,e);
   run(134,(x,d,j)=>{
     for(const z of [72,-60]){box(x-d*.5+7,-100,z,14,120,15,z>0?c:e);D.rod(x-d*.5,z>0?-44:-156,z,x+d*.5,z>0?-156:-44,z,12,z>0?c:e)}
     for(const y of [-32,-168])ball(x-d*.5+7,y,84,11,11,7,pale);
     if(j%2===0){ball(x,-48,84,20,24,18,0xfff0b8);cyl(x,-34,84,24,7,22,ink)}
   });
   run(620,(x,d,j)=>{for(const q of [-1,1])D.rod(x+q*44,-900,0,x+q*24,-180,0,34,e);for(let n=0;n<3;n++)box(x,-300-n*180,0,92,18,40,c)},40);
 }
 function freight(){
   const c=[0x9a4a3c,0x3f6a86,0x7f7a42][u.k];
   tiles(0x7d7f94,0x9294a8,0xffb02e,58);
   beam(-88,0,136,150,c);beam(-26,76,10,6,dim7(c,.6));beam(-150,76,12,7,0xffb02e);
   run(262,(x,d,j)=>{
     for(let q=0;q<7;q++)box(x-d*.5+(q+.5)*d/7,-90,76,8,118,5,dim7(c,.72));
     box(x,-90,81,96,112,5,dim7(c,1.0));D.rod(x-46,-142,85,x+46,-40,85,6,dim7(c,.6));box(x-d*.36,-70,82,46,20,3,0xffe9b0);
     for(const q of [-1,1])for(const m of [-1,1]){const a=x+q*d*.3+m*27;cyl(a,-186,66,50,14,50,0x20243c,PI/2);cyl(a,-186,74,34,5,34,0x6f7aa8,PI/2);box(a,-186,78,30,6,3,0xc9d2f0,0,0,-time*9)}
     box(x,-164,20,d-60,18,90,0x20243c);
     if(j%2===0)for(let n=0;n<3;n++){const f=(time*2.6+n*.33)%1;ball(x-d*.3-f*70,-206+20*f,80,18*(1-f),4,4,n%2?0xffe08a:0xff8a2a)}
   });
   beam(-218,60,10,12,0xb9c2e0);beam(-218,-60,10,12,0xb9c2e0);run(60,(x,d)=>box(x,-232,0,26,16,170,0x4a3a3c));beam(-620,0,760,180,0x1a2038);
 }
 return {stilts,containers,mount,moss,cloister,marble,island,girder,freight};
}
