// The working parts of each district: things that carry, throw or shock.
function fixtures7(D){
 const ink=0x2b2040,t=reduced?0:time,stage=s.stage;
 const seen=(l,r)=>r>viewX-160&&l<viewX+W+160;
 const wood=[0xc8743a,0x9d6237,0xa9803c,0x5b6699,0x9b3b34][stage];
 for(const d of s.decks){
   if(!d.gad||!seen(d.l,d.r))continue;
   const w=d.r-d.l,x=(d.l+d.r)/2,y=-d.y;
   if(d.gad==='cloth'){
     const a=s.age-(d.hit??-9),dip=30*Math.exp(-5.5*a)*cos(a*19),n=8,cw=w/n;
     const c=[0xef3f3c,0x15aeb8,0x57b455,0x9a5ae0,0xe0336a][(stage+Math.round(d.l/97))%5];
     const foot=d.stall?y-d.stall:y-900;
     for(const q of [-1,1])for(const j of [-1,1]){D.rod(x+q*(w/2-3),y+3,j*56,x+q*(w/2-3),foot,j*56,8,wood);D.ball(x+q*(w/2-3),y+5,j*56,13,13,13,0xffd34d)}
     for(let i=0;i<n;i++){
       const u=(i+.5)/n,sag=1-(2*u-1)**2,at=y-4-(10+dip)*sag;
       const next=1-(2*(i+1)/n-1)**2,prev=1-(2*i/n-1)**2,tilt=Math.atan((prev-next)*(10+dip)/cw);
       D.box(d.l+cw*(i+.5),at,0,cw+1,6,118,i%2?0xfff5dc:c,0,0,tilt);
       D.push(d.l+cw*(i+.5),at-9,60,.12*sin(t*3+i),0,tilt);D.box(0,0,0,cw+1,18,3,i%2?0xfff5dc:c);D.ball(0,-9,0,cw,11,3,i%2?0xfff5dc:c);D.pop();
     }
     if(d.stall){D.box(x,foot+21,-10,w-14,42,72,wood);D.box(x,foot+44,-10,w-6,6,80,0xffc874);for(let i=0;i<5;i++)D.ball(d.l+18+i*(w-36)/4,foot+52,6+8*(i%2),20,18,20,[0xffa02c,0x7ccb3a,0xf04a44][i%3])}
     else{for(let i=0;i<2;i++)for(const q of [-1,1])D.box(x+q*8,y-26-dip*.6-i*11,66,22,5,3,0xffe14a,0,0,-q*.6)}
   }else if(d.gad==='stone'){
     const on=s.ground&&s.x>d.l-10&&s.x<d.r+10&&abs(s.y-d.y)<3,dip=ease(rigOf(d),'dip',on?5:0,12);
     D.push(x,y-dip,0,0,0,stage===2?0:.025*sin(t*2+d.k));
     if(stage===4){
       D.cyl(0,-4,0,w,8,112,0x2f9f6b);D.cyl(0,-1,0,w-12,4,98,0x57c983);for(let i=0;i<6;i++)D.box(20*cos(i),1,20*sin(i),44,1.5,2,0x2f9f6b,0,-i);
       D.push(-w*.36,2,38);for(let i=0;i<7;i++)D.ball(9*cos(i*.9),7,9*sin(i*.9),11,19,8,i%2?0xff8fc0:0xffc4de,.3*sin(i*.9),0,-.4*cos(i*.9));D.ball(0,9,0,9,9,9,0xffd34d);D.pop();
       D.cyl(0,-190,0,12,370,12,0x2a7a52);
     }else if(stage===2){
       D.cyl(0,-10,0,w,20,118,0x6fae58);D.ball(0,-22,0,w+8,36,122,0x8fa7a0);D.cyl(0,-330,0,w*.72,620,86,0x6d8b8a);
       for(let i=0;i<5;i++)D.ball(-w*.3+i*w*.15,-60-i*97,38,w*.5,46,42,i%2?0x7f9c98:0x5f9a58);
     }else{
       D.cyl(0,-26,0,46,w-4,96,0xb56a35,0,0,PI/2);
       for(const q of [-1,0,1])D.cyl(q*w*.33,-26,0,50,9,101,0x4b566f,0,0,PI/2);
       D.box(0,-2,0,w-8,5,84,0xe0a05a);for(let i=-2;i<=2;i++)D.box(0,.6,i*17,w-10,1,2,0x9a5a2e);
       for(let i=0;i<4;i++)D.ball(-w*.45+i*w*.3,-46+3*sin(t*4+i),60,46,12,20,0xb8f4f2);
     }
     D.pop();
   }else if(d.gad==='plank'){
     const f=d.broken?s.age-d.t0-.42:0;if(f>1.1)continue;
     const shake_=d.t0!==undefined&&!d.broken?2*sin(s.age*70):0,k=Math.round(d.l/7);
     D.push(x+shake_,y-5-900*f*f,0,f*3*sin(k),0,f*4*cos(k));
     for(let i=-1;i<=1;i++)D.box(0,0,i*36,w-3,9,33,(k+i)%2?0xb98a52:0xa3733f);
     D.box(0,-8,0,8,8,104,0x6f4a2c);D.box(0,5,0,w-6,1.5,100,0xd9ad6d);D.pop();
     if(!d.broken)for(const j of [-1,1])D.rod(d.l,y-9,j*54,d.r,y-9,j*54,5,ink);
   }else if(d.gad==='lift'){
     const c=stage===1?0xffb92e:0xe8505a;
     for(const q of [-1,1])for(const j of [-1,1])D.rod(x+q*(w/2-8),y,j*46,x,y+210,0,5,ink);
     D.rod(x,y+210,0,x,-d.base+1500,0,8,ink);D.box(x,y+212,0,46,30,38,c);D.ball(x,y+190,0,26,26,26,0x4b566f);
     D.box(x,y-5,0,w,10,112,0xd8a05a);for(let i=-2;i<=2;i++)D.box(x+i*w*.2,y+.5,0,3,1.5,112,0x8d5c30);
     D.box(x,y-17,0,w-8,14,104,0x8d5c30);
     for(let i=0;i<6;i++)D.box(d.l+w*(i+.5)/6,y-7,58,w/12,13,3,c,0,0,-.5);
     const up=s.age*d.rate+d.phase,dir=sin(up)>0?1:-1;
     for(const q of [-1,1])D.box(x+q*9,y-28,58,22,6,4,0xffef7a,0,0,-q*dir*.65);
   }
 }
 for(const z of s.zips)if(seen(z.x0,z.x1)){
   const n=Math.ceil((z.x1-z.x0)/70);
   for(let i=0;i<n;i++){const a=mix(z.x0,z.x1,i/n),b=mix(z.x0,z.x1,(i+1)/n);if(seen(a,b))D.rod(a,-zipY(z,a),0,b,-zipY(z,b),0,6,0xffe9b0)}
   for(const [x,y,q] of [[z.x0,z.y0,-1],[z.x1,z.y1,1]]){
     D.rod(x,-y+10,0,x,-y-210,-46,13,wood);D.ball(x,-y+14,0,24,24,24,0xff4a3c);D.cyl(x,-y-6,0,18,10,18,0xffc53a);
     for(let i=0;i<3;i++)D.box(x+q*(14+i*15),-y+16+4*sin(t*5-i),0,15,22-i*5,3,i%2?0xffc53a:0xff4a3c,0,0,.12*sin(t*5-i));
   }
   if(s.zip===z){const y=-zipY(z,s.x);D.ball(s.x,y,0,17,17,14,0x4b566f);D.rod(s.x,y,0,s.x+2,y-12,0,6,ink);D.rod(s.x-14,y-13,0,s.x+16,y-13,0,7,0xff4a3c);
     for(let i=0;i<3;i++){const f=(t*5+i*.33)%1;D.ball(s.x-10-f*46,y+3-6*sin(i*3),0,14*(1-f),2.5,2.5,0xfff6b0)}}
 }
 for(const q of s.ribbons)if(seen(q.l-90,q.r+120)){
   const h=x=>-ribbonY(q,x,s.age);
   if(q.kind==='rope'){
     const n=Math.round((q.r-q.l)/27),d=(q.r-q.l)/n;
     for(let i=0;i<n;i++){
       const x=q.l+d*(i+.5);if(!seen(x,x))continue;
       const y=h(x),a=Math.atan((h(x+6)-h(x-6))/12);
       D.box(x,y-5,0,d-4,8,104,i%3?0xc9924f:0xb27a3e,0,0,a);
       if(i%3===0)for(const j of [-1,1]){D.rod(x,y-4,j*50,x,y+44,j*52,4,0x8a5b34)}
       for(const j of [-1,1]){D.rod(x-d/2,h(x-d/2)+44,j*52,x+d/2,h(x+d/2)+44,j*52,5,0xf0d9a0);D.rod(x-d/2,h(x-d/2)-9,j*50,x+d/2,h(x+d/2)-9,j*50,6,0x8a5b34)}
       if(i%4===2)D.box(x,y+33,53,13,17,2,[0xff5a3c,0xffc53a,0x18b6a4,0xf27ab4][(i>>2)%4],0,0,.15*sin(t*4+i));
     }
   }else{
     // A naga, the crested serpent of the temple stairs. The running line is the
     // ridge of its back.
     const n=Math.round((q.r-q.l)/30),d=(q.r-q.l)/n;
     for(let i=0;i<n;i++){
       const x=q.l+d*(i+.5),u=(i+.5)/n;if(!seen(x-60,x+60))continue;
       const y=h(x),a=Math.atan((h(x+8)-h(x-8))/16),r=Math.min(1,.45+u*6,.55+(1-u)*5);
       D.push(x,y,0,0,0,a);
       D.cyl(0,-44*r,0,78*r,d+3,96*r,i%2?0x149a78:0x1fb58c,0,0,PI/2);
       D.box(0,-3,0,d+1,6,64*r,i%2?0xffd24a:0xffe58a);
       D.ball(0,-66*r,0,d+8,38*r,84*r,0xffe9b8);
       for(const j of [-1,1]){D.ball(0,-34*r,j*47*r,d*.9,30*r,8,i%2?0x7fe0b0:0xffc233);D.ball(d*.5,-52*r,j*43*r,d*.8,24*r,8,0x0f7f68);if(i%2)D.cone(0,-10*r,j*46*r,15,30,6,0xffc233,j*1.0)}
       D.pop();
       if(i%7===3)for(const j of [-1,1])D.rod(x,y-60*r,j*20,x,y-1500,j*26,10,j>0?0x2f5f8c:0xc98a3a);
     }
     const hx=q.r+34,hy=h(q.r-40)+14+7*sin(t*3);
     D.push(hx+26,hy+58,-150,0,0,.10*sin(t*3-.6),1.3);
     // Smooth long jaw, painted eyes and one tall gilded flame for a crown.
     D.ball(0,-20,0,92,76,82,0x1fb58c);D.ball(46,-28,0,88,38,56,0x2fc79a);D.ball(44,-50-7*sin(t*5),0,76,17,48,0x149a78);D.box(46,-41,0,72,9,44,0xc92f4a);
     D.ball(84,-16,0,22,24,30,0xffc233);
     for(const j of [-1,1]){D.cone(74,-41,j*19,8,18,7,0xffffff,PI);D.cone(56,-41,j*21,7,12,6,0xffffff,PI);
       D.ball(22,0,j*30,33,30,18,0xffffff);D.ball(31,0,j*35,14,17,9,ink);D.ball(18,18,j*29,46,10,14,0xffc233,0,0,.25);
       D.cone(-30,6,j*34,26,74,10,0xffc233,j*.25,0,.95);D.cone(-34,-18,j*36,20,56,9,0xe8485a,j*.25,0,1.35)}
     for(let i=0;i<5;i++)D.cone(14-i*13,48+[30,14,4,-6,-14][i],0,32-i*3,[118,92,72,54,38][i],16,i%2?0xe8485a:0xffc233,0,0,.18+.22*i);
     garland7(D,-22,-50,34,1.25,.1*sin(t*3));
     D.pop();
   }
 }
 for(const g of s.gusts)if(seen(g.l,g.r)){
   // Streaks rise through the whole column, so its edges can be read.
   const top=-g.top,low=-g.y,span=top-low;
   // On a roof the wind has a source: a carved basin full of spray.
   if(g.p){
     const m=(g.l+g.r)/2,w=g.r-g.l;D.box(m,low+4,0,w,8,120,0x6f9a94);D.box(m,low+8,0,w-16,3,100,0xb8fff2);
     for(let i=0;i<9;i++){const f=(t*1.7+i*.37)%1,x=g.l+16+(i*.618%1)*(w-32);D.ball(x,low+10+f*120,50*sin(i*4),15*(1-f)+5,15*(1-f)+5,12*(1-f)+5,i%2?0xc4f6ff:0x7fe3e6)}
   }
   for(let i=0;i<26;i++){
     const f=(t*(.42+.13*sin(i*7))+i*.381)%1,x=g.l+(i*.618%1)*(g.r-g.l)+16*sin(f*7+i),y=low+f*span,k=sin(PI*f);
     D.rod(x,y,-30+60*sin(i*3),x+6*sin(f*9),y+56*k+8,-30+60*sin(i*3),4.5*k+.6,i%3?0xf4fffb:0xa9f3ea);
     if(i%4===0)D.ball(x+22,y,10,15,5,9,stage===2?0x8bd35f:stage===3?0xcfe2ff:0xffffff,t*3+i,0,t*4+i);
   }
   for(const x of [g.l+20,(g.l+g.r)/2,g.r-20])for(let j=0;j<2;j++)for(const q of [-1,1])D.box(x+q*13,mix(low+(g.p?70:290),top-60,(t*.35+j*.5)%1),12,30,7,4,0xffffff,0,0,-q*.62);
 }
 for(const z of s.zaps)if(seen(z.l,z.r)){
   const y=-z.p.y+ZAP+34,q=ventHeat(s,z),on=q>.5;
   // The lamps hang from whatever is overhead.
   const rise=(z.p.role==='low'?DROP-SLAB:z.p.role==='street'&&z.p.cap?RISE-20:360)-ZAP-34;
   for(const x of [z.l,z.r]){
     D.rod(x,y+rise,rise<250?-8:-70,x,y,-8,9,ink);D.cyl(x,y+10,0,22,9,22,0xe6ecff);D.cyl(x,y+20,0,17,9,17,0x8ea0d8);D.ball(x,y,0,20,20,20,on?0xffffff:q>0?0xffd23a:0x4b566f);
     D.box(x,y+42,4,34,28,5,0xffcf2e);D.box(x+2,y+45,8,5,13,2,ink,0,0,-.5);D.box(x-2,y+38,8,5,13,2,ink,0,0,-.5);
   }
   if(!on)D.rod(z.l,y,0,z.r,y,0,q>0?5+2*sin(t*60):4,q>0?0xffd23a:0x5d6aa0);
   else for(let k=0;k<3;k++){
     let a=z.l,b=y;const n=Math.round((z.r-z.l)/22),jig=Math.floor(t*24);
     for(let i=1;i<=n;i++){
       const c=mix(z.l,z.r,i/n),e=i===n?y:y+(26-k*4)*sin(jig*(1.7+k)+i*(2.3+k*1.1));
       D.rod(a,b,k*8-8,c,e,k*8-8,k?4:8,k?0x6ff2ff:0xffffff);a=c;b=e;
     }
   }
 }
 for(const b of s.belts)if(seen(b.l,b.r)){
   const y=-b.y,w=b.r-b.l;
   D.box((b.l+b.r)/2,y+1.2,0,w,3,96,0x1d2856);
   for(let i=0;i<4;i++){const x=b.l+((i/4+t*1.5)%1)*w,k=Math.min(1,(x-b.l)/20,(b.r-x)/20);for(const q of [-1,1])D.box(x,y+3.6,q*17,9,2.4,42*k+1,i%2?0x5ff6ff:0xffe14a,0,q*.75)}
   for(const j of [-1,1])D.box((b.l+b.r)/2,y+3,j*49,w,5,5,0x5ff6ff);
 }
}
