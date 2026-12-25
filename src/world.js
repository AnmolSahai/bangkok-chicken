function land7(D,colors){
 const room=s.rooms?.find(z=>s.x>=z.l-500&&s.x<=z.r+500);
 const cx=viewX+W*.5,y=-Math.max(cameraY,room?.y??cameraY)-210,baseY=-cameraY;
 const p=s.boss?1:farX/s.finish,t=reduced?0:time;
 const color=(c)=>Math.round(c.r*255)*65536+Math.round(c.g*255)*256+Math.round(c.b*255);
 D.box(cx,y-750,-1420,W*5+5500,1500,2460,color(colors[2]));
 if(s.stage===2||s.stage===3){
   const off=s.stage===2?0x295c53:0x332953;
   for(let i=-6;i<=6;i++){
     const n=i+Math.floor(cx/142);
     D.box(n*142,y-620-52*sin(n*55),-158,148,1100,53,off);
     if(s.stage===3)D.box(n*142,y-70-52*sin(n*55),-128,114,6,6,0x705d96);
   }
 }
 if(s.stage===1){
   D.box(cx,-140,190,W*3,48,760,0x179db7);
   for(let j=0;j<40;j++){
     const x=(j*113.7+57*t)%(W+440)+viewX-220,z=112+j*143%450;
     D.ball(x,-116,z,57+28*sin(j*6),4,12,j%3?0x4ce2ea:0xb8fff0);
   }
 }
 // Clouds are solid clusters behind the skyline.
 const h=H*.58;
 for(let j=0;j<10;j++){
   const width=Math.max(W*1.94,1850);
   const x=cx+((j*width*.618+t*19+cx*.64)%(width*2))-width;
   const cy=baseY+h*.875+sin(j*79)*h*.37;
   D.push(x,cy,-1620,0,0,0,.8+.3*cos(j*23));
   D.ball(0,-25,0,599,72,162,0xfff7dd);
   for(let k=-1;k<=1;k++)D.ball(k*127,17+sin(k*2.5+j)*22,0,222,123+66*cos(k*1.1),156,0xfff9ee);
   D.pop();
 }
 diorama7(D);
 if(s.stage===0&&p<.57){
   // A small flock banks behind the temples.
   const x=viewX-270+(t*47+600+cx*.44)%(W+670);
   const y=baseY+H*.59+44*sin(t*.94);
   for(let j=-2;j<=2;j++){
     D.push(x-65*abs(j),y+35*j+9*sin(4*t+j),-825-18*j);
     const rise=sin(7*t+j)*.51+.13;
     for(const side of [-1,1])D.ball(14*side,14*sin(rise),0,34,7,10,0x614460,0,0,rise*side);
     D.pop();
   }
 }
 if(s.stage===1&&p>.68){
   const lift=smooth7((p-.68)/.15),arcX=cx+W*.26;
   const shades=[0xff7d7d,0xffcb5c,0xffed73,0x8cf5be,0x64d6fc,0x9789e1];
   for(let k=0;k<6;k++)for(let j=0;j<21;j++){
     const a=(j+.5)/21*PI,r=662-17*k;
     D.box(arcX+cos(a)*r,baseY-42-598*(1-lift)+sin(a)*r,-1470,19,r*.154,15,shades[k],0,0,a);
   }
 }
 if(s.stage===4&&(s.boss||p>.53)){
   for(let i=0;i<3;i++){
     const u=(t*.49+.36*i)%1;
     const x=viewX+W*(.03+.45*i), y=baseY+H*(.57+.13*sin(i*3+1));
     D.push(x,y,-860);
     for(let k=0;k<14;k++){
       const a=PI*k/7,r=(1-(1-u)**3)*129;
       D.ball(r*cos(a),r*sin(a)-108*u*u,0,32*(1-u),10*(1-u),10*(1-u),k%2?0xffeb83:0xff95cf,0,0,a);
     }
     D.pop();
   }
 }
 if(s.stage===0&&p>.38||s.stage===4){
   const rise=s.stage===4?.92:smooth7((p-.38)/.23);
   for(let i=0;i<22;i++){
     const x=viewX-200+(i*127.4+viewX*.73+sin(t*2+i)*22)%(W+450);
     D.push(x,baseY-140+(i*193+31*t)%(H+485),-458-i*89%850,0,0,.11*sin(i+t*2),rise);
     D.cyl(0,0,0,34,48,34,0xff6b26);
     D.cyl(0,-13,0,35,18,35,0xffcf45);
     D.cyl(0,-23,0,36,5,36,0xc83e29);D.pop();
   }
 }
 if(s.stage===1&&p>.23&&p<.8){
   const amount=smooth7((p-.23)/.15)*smooth7((.8-p)/.18);
   for(let i=0;i<145*amount;i++){
    const x=viewX-150+(i*131.58+74012-t*181-cx*.24)%(W+300);
    const y=baseY+(1-(t*1.9+i*.738)%1)*(H+260)-182;
    D.rod(x,y,-303,x-11,y-36,-303,2.5,0xb6edff);
   }
 }
 if(s.stage===2)for(let i=0;i<34;i++){
   const x=viewX-110+(i*171.7+viewX*.82+t*28)%(W+240);
   const y=baseY+(1-(t*.122+i*.614)%1)*(H+135)-115;
   D.ball(x,y,-145-5*i,14,4,6,i%2?0xffb490:0xe6df71,0,t,i+t*2.3);
 }
}
function floorShadows7(D){
 for(const e of s.chefs)if(!e.dead&&D.near(e.x))D.shadow(e.x,-e.p.y,0,e.type==='boss'?120:88,56);
 const below=p=>p.l-5<=s.x&&p.r+5>=s.x&&s.y<=p.y+3;
 const p=s.decks.find(below)||s.roofs.find(below);
 if(p){
   const m=s.exitRamp,angle=m?atan2(slopeY(m,s.x-3)-slopeY(m,s.x+3),6):0;
   const y=m?slopeY(m,s.x):p.y;
   D.shadow(s.x,-y,0,Math.max(46,89-(y-s.y)*.14),53,angle);
 }
}
function impacts7(D){
 const x=s.x+renderDX,y=-s.y-renderDY;
 if(s.glide>.1&&!s.dive&&!reduced){
   for(let j=0;j<4;j++){
     const f=(time*2.6+j*.25)%1;
     D.ball(x-24-f*80,y+25+9*sin(j*2.5)-11*f,-4-7*j,(36-21*f)*s.glide,2.9*(1-f)*s.glide,3,0xfff7ca,0,0,.08);
   }
 }
 if(s.boss?.charging&&!reduced){
   const b=s.boss;
   for(let j=0;j<5;j++){
     const f=(time*3+.21*j)%1;
     D.ball(b.x+27+f*62,7+4*sin(j+time)+f*8,7*j,(1-f)*23,(1-f)*14,11,0xffebbb);
   }
 }
 if(s.dive||s.wallLeap||s.slide>.44){
   const a=s.wallLeap?atan2(-s.vy,-s.wallLeap.side*520):s.dive?atan2(-s.vy,s.speed):-.58;
   D.push(x,y+33,-17,0,0,a);
   for(let j=-1;j<=1;j++)D.ball(-61,j*14,0,66-18*j*j,4,4,j?0xfff2b0:0xff8721);
   D.pop();
 }
 for(const p of particles){
   const age=(time-p.t)/p.l,x=p.x+p.vx*age,y=-p.y-p.vy*age-78*age*age;
   const k=1-age**2;
   if(k<.01)continue;
   D.push(x,y,22+65*age*sin(p.a),0,p.spin*age,p.a+p.spin*age,k);
   if(p.kind==='star'){
     for(let j=0;j<3;j++)D.ball(0,0,0,8,25,6,0xffdc31,0,0,j*PI/3);
   }else if(p.kind==='dust')D.ball(0,0,0,12,10,9,0xffdfae);
   else if(p.kind==='feather')D.ball(0,0,0,26,10,6,0xfffbe9);
   else D.ball(0,0,0,14,5,5,p.color);
   D.pop();
 }
}
function overlay7(D){
 g=context;g.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
 g.clearRect(0,0,W,H);g.lineCap=g.lineJoin='round';
 if(s.hurtAge<.57){
   const vignette=g.createRadialGradient(W*.5,H*.5,Math.min(W,H)*.26,W*.5,H*.5,hypot(W,H)*.53);
   const tint=s.blocked?'#1efeda':'#ff1a38';
   vignette.addColorStop(0,tint+'00');vignette.addColorStop(1,tint+'ce');
   g.globalAlpha=1-s.hurtAge/.57;g.fillStyle=vignette;g.fillRect(0,0,W,H);g.globalAlpha=1;
 }
 if(s.shield>0||s.blocked&&s.inv>0){
   const [x,y]=D.project(s.x,-s.y+37);
   oval(x,y,49,49,'#5cffe41a','#93ffec',3.8);
 }
 for(const j of s.jumps)if(j.high&&D.near(j.edge)){
   const [x,y]=D.project(j.edge-52,-s.roofs[j.land.i-1].y-28,90);
   box(x-41,y-14,82,28,7,SUN,INK,3);text('HOLD',x,y+1,'Bangers',22,INK);
 }
 // A yellow takeoff mark and a ring at the second input.
 for(const e of s.chefs){
   if(!e.gold||e.dead||!D.near(e.mark,460))continue;
   const d=e.mark-s.x,lit=s.ground&&d<65&&d>-38;
   const [x,y]=D.project(e.mark,-e.y+1,50);
   if(e.mark>90&&d>-131){
     box(x-51,y-5,102,12,5,lit?'#4cf7ac':SUN,INK,3);
     if(d>-74){
       box(x-36,y+12,72,29,9,lit?'#4cf7ac':SUN,INK,3);
       text('HOP',x,y+28,'Bangers',22,INK);
     }
   }
   const active=bounceTarget(s)===e||s.prime>0;
   const [ax,ay]=D.project(e.x,-e.y+78,0);
   const tint=active?'#53ffd3':SUN;
   oval(ax,ay,38,9,null,INK,6);
   oval(ax,ay,38,9,null,tint,3);
   if(!active&&e.x-s.x>68){
     at(ax,ay-32+4*sin(time*6));
     for(const n of [-1,1]){
       at(0,n*7);
       path('M-13 4 L0 -5 13 4 13 -3 0 -12 -13 -3Z',SUN,INK,2.25);
       back();
     }
     back();
   }
 }
 // A short, legible windup. The actual weapon stays visible.
 for(const e of s.chefs){
   if(e.dead||!D.near(e.x))continue;
   if(e.type==='boss'){
     if(e.mode==='charge'||e.mode==='skid'){
       const [x,y]=D.project(e.x,-e.y+111,15);
       const radius=32+2*sin(14*time);
       if(e.x-s.x>85||s.y<-169){
         oval(x,y,radius,9,null,'#fff987',3.5);
         at(x,y-22+4*sin(8*time));
         path('M-14 -8 L0 0 14 -8 14 1 0 10 -14 1Z',SUN,INK,3);back();
       }
     }else if(e.mode==='brace'){
       const [x,y]=D.project(e.x-64,34);
       at(x,y);
       for(const i of [0,1,2]){
        at(-24*i,0,0,.86);path('M8 -13 L-2 0 8 13 -2 13 -13 0 -2 -13Z',i===Math.floor(time*8)%3?CREAM:SUN,INK,3);back();
       }
       back();
     }
     continue;
   }
   const alert=phase(s,e)==='windup'&&['high','roll'].includes(e.type);
   if(!alert)continue;
   const [x,y]=D.project(e.x,-e.y+hatHeight(e)+36+4*sin(time*13));
   dot(x,y,17,RED,INK,3);text('!',x,y+2,'Bangers',29,CREAM);
 }
 const w=s.wall;
 if(w){
   const target=wallPad(w.m,w.index+1),a=wallArc(w.m,w.index,.51,s.y);
   const [x,y]=D.project(a.x,-a.y+69);
   const dir=-w.side;
   at(x,y,-dir*.45,dir,1);
   const pathD='M-21 -5 H2 V-15 L21 0 2 15 V5 H-21Z';
   path(pathD,SUN,INK,3.5);back();
   const [cx,cy]=D.project(target.x,-target.y+36);
   const r=31+7*(1+sin(time*6));
   oval(cx,cy,r,r,null,'#fcfff6af',3);
 }
 for(const q of labels){
   const t=(time-q.t)/q.life;
   const [x,y]=D.project(q.x,-q.y+52*t);
   g.globalAlpha=clamp(4*(1-t),0,1);
   text(q.label,clamp(x,58,W-58),y,'Bangers',q.size*(1+.14*sin(t*PI)),q.color,INK,5);
   g.globalAlpha=1;
 }
}
// A continuous palace roof moves beneath the duel. The top of the deck
// stays at y = 0 during each throw, charge and recovery.
function palaceRun(D){
 const stride=148,dx=s.boss.belt%stride;
 for(let i=Math.floor(viewX/stride)-1;i<=(viewX+W)/stride+2;i++){
   const x=i*stride-dx;
   D.push(x,0,0);
   D.box(0,-533,0,148,1034,143,0x461329);
   for(let j=-1;j<=1;j+=2)D.box(j*37,-7,0,73,14,160,0xffc35e);
   for(let j=-1;j<=1;j+=2)D.box(0,-6,80*j,146,12,6,0xffdf7a);
   D.box(0,-38,0,148,56,157,0xb42238);
   D.box(0,-40,81,148,40,8,0x911d37);
   for(let j=-1;j<=1;j++){
     D.box(40*j,-39,87,j?13:26,j?13:26,8,0xfeb02f,0,0,PI/4);
     if(!j)D.box(0,-39,92,16,16,5,0x1dad9d,0,0,PI/4);
   }
   D.box(0,-70,0,148,12,174,0xf7a02d);
   D.cyl(0,-390,60,36,635,36,0xbf2929);
   D.cyl(0,-92,60,47,31,47,0xffbc42);
   D.cyl(0,-134,60,40,8,40,0xfaaa32);
   D.ball(74,-130,63,55,64,55,0xff5022);
   D.cyl(74,-94,63,14,45,14,0x7e1a24);
   D.cyl(74,-133,63,57,8,57,0xffb327);
   D.cyl(74,-162,63,20,13,20,0xffb327);
   D.pop();
 }
}
function draw(){
 const D=world7;
 const colors=D.begin();land7(D,colors);exteriors9(D);interiors9(D);
 D.course();
 if(s.boss)palaceRun(D);else platforms7(D);for(const m of s.walls)tower7(D,m);
 D.layer?.(2);floorShadows7(D);
 D.layer?.(3);prop7(D);flags7(D);
 D.layer?.(4);cast7(D);
 D.layer?.(5);impacts7(D);
 D.end();overlay7(D);
}
