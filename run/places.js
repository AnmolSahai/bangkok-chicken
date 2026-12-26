// The second half of the trip: levels six to ten. How each district looks, the
// ground it stands on, the toys that only turn up there, and its weather.
// tones: sky, haze, ground, sun. `land` picks a kind of ground from `lands`.
scenes.push(
 [{tones:[0x18a8f0,0xc9f6ff,0x2fb6d8,0xfff0b8],light:1,skin:'shop'},
  {tones:[0x2f8fe0,0xffe9b8,0x2f9fc0,0xffe8a0],light:1,land:'brick'},
  {tones:[0x8a5fe0,0xffc4e6,0x7fb0e8,0xffe0f0],light:1,skin:'shop'},
  {tones:[0x1a1650,0xa04a98,0x2c2a6c,0xffcf7a],light:.5,lit:1,night:1,skin:'shop'}],
 [{tones:[0x12a4ec,0xd2fbf4,0x17b8c4,0xfff0c0],light:1,land:'beach'},
  {tones:[0x0c2c48,0x2f8f9c,0x12708c,0x9ff4ff],light:.6,lit:1,land:'rock'},
  {tones:[0x2f9be0,0xfff0c4,0x1fa8b4,0xffe8a8],light:1,land:'rock'},
  {tones:[0x101a56,0x6a6ad0,0x23428c,0xe8f0ff],light:.6,lit:1,night:1,land:'beach'}],
 [{tones:[0xe08a4a,0xffe2a0,0xa8743f,0xffdc90],light:1,land:'brick'},
  {tones:[0x2f8f78,0xd8f4b0,0x2f7a50,0xf4ffc0],light:1,skin:'moss'},
  {tones:[0x1c1420,0x6a3a34,0x2c1c24,0xffb45e],light:.5,lit:1,land:'brick'},
  {tones:[0x2a2f58,0x9a92b8,0x4a4a70,0xe0e4ff],light:.72,lit:1,land:'brick'}],
 [{tones:[0x2c9ae6,0xd8f2ff,0x6fb0d0,0xfff2cc],light:1,land:'glazed'},
  {tones:[0xe8765a,0xffdc9a,0xa8706a,0xffd890],light:1,skin:'scaffold'},
  {tones:[0x3f8fe8,0xf2faff,0xc8e0f4,0xffffff],light:1,land:'glazed'},
  {tones:[0x180f4a,0xe0589a,0x4a3a80,0xffd58a],light:.6,lit:1,night:1,land:'glazed'}],
 [{tones:[0xe8b068,0xfff0cc,0xb07840,0xfff0c8],light:1,lit:1,land:'counter'},
  {tones:[0x5a1c2c,0xf0784a,0x6a2a30,0xffb060],light:.8,lit:1,land:'counter'},
  {tones:[0x4aa8c8,0xe8fbf4,0x4fb8d0,0xffffff],light:1,land:'counter'},
  {tones:[0xb8324a,0xffd890,0x8a2c4c,0xffe8a0],light:1,lit:1,skin:'palace'}]
);
faces.push([
 {top:0xffd76b,lip:0xfff4c0,edge:0x18a8d8,wall:[0x3f9ec4,0x47a8cc],trim:0x1f6a90,inset:0x1a4f70,glow:0xe8f4d0},
 {top:0xf0b878,lip:0xffeccc,edge:0x2fa0c0,trim:0xa8553c,inset:0x6a3028,glow:0xffe0a0},
 {top:0xffc9e4,lip:0xffffff,edge:0x5f8ff0,wall:[0xb06ac8,0xbc78d2],trim:0x6a3f98,inset:0x4c2c78,glow:0xffe4f4},
 {top:0xffcb70,lip:0xffefb8,edge:0xff5f8a,wall:[0x3a3a88,0x424294],trim:0x242460,inset:0x1a1a4c,glow:0xffd070}
],[
 {top:0xffe6a8,lip:0xfff8dc,edge:0xe8bc74,trim:0xc8935a,inset:0x8a6040,glow:0xfff0c0},
 {top:0x7ac0b4,lip:0xd0fff0,edge:0x3f7f88,trim:0x34566c,inset:0x20384c,glow:0x9ff4ff},
 {top:0xa8d868,lip:0xeaffb8,edge:0x5fa048,trim:0x8a94a0,inset:0x5a6470,glow:0xfff0c0},
 {top:0xd8d0f0,lip:0xffffff,edge:0x9a8cd0,trim:0x6a60a8,inset:0x443c80,glow:0xffd98a}
],[
 {top:0xf0b468,lip:0xffe8b8,edge:0xc8683c,trim:0xa8553a,inset:0x6a3028,glow:0xffe0a0},
 {top:0xa8d088,lip:0xe8ffcc,edge:0x4f9a5c,trim:0x5a7a60,inset:0x2f4a3c,glow:0xf0ffc0},
 {top:0xd8925a,lip:0xffd8a0,edge:0x8a4434,trim:0x5a2c30,inset:0x34181e,glow:0xffb45e},
 {top:0xc8c0e0,lip:0xffffff,edge:0x7a6ab0,trim:0x5a4c78,inset:0x342c50,glow:0xe0e4ff}
],[
 {top:0xe8f4ff,lip:0xffffff,edge:0xffb83c,trim:0x3f6f98,inset:0x7fc4ec,glow:0xffffff},
 {top:0xffd070,lip:0xfff0c0,edge:0xe0553e,trim:0x8a4a3c,inset:0x4a2830,glow:0xffe0a0},
 {top:0xf4faff,lip:0xffffff,edge:0x5fa8f0,trim:0x5a88b8,inset:0xa8dcf8,glow:0xffffff},
 {top:0xffd890,lip:0xfff4d0,edge:0xff5fa0,trim:0x2f2464,inset:0x5a48a8,glow:0xffd070}
],[
 {top:0xf4d09a,lip:0xfff4dc,edge:0xd87838,trim:0x9a5c34,inset:0x6a3c26,glow:0xfff0c0},
 {top:0xd8dce8,lip:0xffffff,edge:0xe8503c,trim:0x5a5468,inset:0x343044,glow:0xffb060},
 {top:0xf0fbff,lip:0xffffff,edge:0x3fa8c0,trim:0x7ab8c8,inset:0x4a8aa0,glow:0xffffff},
 {top:0xffd070,lip:0xfff3c8,edge:0xd8443a,trim:0x8a2a3c,inset:0x4a1630,glow:0xffe08a}
]);
// Lighter or darker, and never past white.
function tone7(c,k){let v=0;for(const n of [16,8,0])v=v*256+Math.min(255,Math.round((c>>n&255)*k));return v}
// ---- Ground ----
// Each draws the front of one stretch of ground, from its top edge down.
const lands={
 // Rows of old brick, a few of them missing.
 brick(D,q,f,reach){
   const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y,n=Math.max(1,Math.round(w/64)),d=w/n;
   D.box(x,y-reach/2,0,w,reach,104,tone7(f.trim,.78));
   for(let i=0;i<n;i++)for(let r=0;r*30<reach-30&&r<44;r++){
     const u=q.l+d*(i+.5)+(r%2?d*.24:-d*.24),k=(i*7+r*5+q.i*3)%9;if(!k||!D.near(u,d))continue;
     D.box(clamp(u,q.l+d*.47,q.r-d*.47),y-38-r*30,3,d*.93,25,104,tone7(f.trim,.92+.07*(k%5)));
   }
   for(let i=0;i<w/260;i++){const u=q.l+130+i*260;if(u<q.r-90&&D.near(u,90)){D.box(u,y-128,54,74,96,5,f.inset);D.ball(u,y-80,54,74,60,6,f.inset);D.ball(u,y-150,58,40,46,10,tone7(f.trim,1.2));D.ball(u,y-116,58,24,26,10,tone7(f.trim,1.3))}}
 },
 beach(D,q,f,reach){
   const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y,n=Math.max(1,Math.round(w/90)),d=w/n;
   D.box(x,y-reach/2,0,w,reach,104,f.trim);D.box(x,y-34,2,w,40,104,tone7(f.top,.93));
   for(let i=0;i<n;i++){const u=q.l+d*(i+.5);if(!D.near(u,d))continue;D.ball(u,y-54,4,d*1.04,34+10*sin(i*3),102,tone7(f.top,.93));
     for(let r=0;r<reach/90;r++)D.ball(u+(r%2?d*.2:-d*.2),y-120-r*86,30,d*.7,40,50,tone7(f.trim,r%2?.9:1.1));
     if(i%3===1){for(let j=0;j<5;j++)D.ball(u+12*cos(j*1.26),y-36+12*sin(j*1.26),53,9,18,5,0xff8a6a,0,0,j*1.26-PI/2)}else if(i%3===2){D.ball(u,y-34,53,22,16,6,0xfff6ea);for(let j=-1;j<=1;j++)D.box(u+j*6,y-34,57,2,13,2,0xe0b89a,0,0,-j*.3)}}
 },
 // Limestone: tall ribs side by side, with a ledge here and there.
 rock(D,q,f,reach){
   const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y,n=Math.max(1,Math.round(w/84)),d=w/n;
   D.box(x,y-reach/2-12,0,w,reach-24,56,tone7(f.trim,.66));
   for(let i=0;i<n;i++){const u=q.l+d*(i+.5);if(!D.near(u,d))continue;const c=tone7(f.trim,[1,1.13,.9,1.06][(i*3+q.i)%4]);
     D.cyl(u,y-reach/2-14,0,d*1.24,reach-28,100,c);
     // Each rib is worn thinner in places, and stained where water runs.
     for(let r=0;r<reach/300;r++){const v=y-150-r*300-140*(((i*5+q.i)%7)/7);D.ball(u+d*.12,v-96,30,d*.6,90,46,tone7(c,.88));D.ball(u-d*.18,v,32,d*.34,150,44,tone7(c,1.1))}
     D.ball(u,y-26,42,d*.7,46+12*(i%3),30,i%2?f.edge:tone7(f.edge,1.16));if(i%2)D.rod(u,y-30,56,u+8*sin(time+i),y-90-20*(i%3),56,5,f.edge)}
 },
 // Curtain wall: panes between mullions, with the light sliding across them.
 glazed(D,q,f,reach){
   const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y,n=Math.max(1,Math.round(w/96)),d=w/n;
   D.box(x,y-reach/2,0,w,reach,104,f.trim);
   for(let i=0;i<n;i++){const u=q.l+d*(i+.5);if(!D.near(u,d))continue;
     for(let r=0;r*112<reach;r++){const k=(i*5+r*3+q.i)%7,v=y-86-r*112;D.box(u,v,3,d-12,98,104,tone7(f.inset,[1,.92,1.07,.86,1,1.12,.95][k]));D.box(u-d*.16,v+8,57,9,62,2,tone7(f.inset,1.3),0,0,-.5);D.box(u-d*.02,v+2,57,4,54,2,tone7(f.inset,1.3),0,0,-.5);
       if(k===3)D.box(u,v-20,57,d-22,46,2,f.glow)}}
 },
 counter(D,q,f,reach){
   const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y,n=Math.max(1,Math.round(w/170)),d=w/n;
   D.box(x,y-reach/2,0,w,reach,104,f.trim);
   for(let i=0;i<n;i++){const u=q.l+d*(i+.5);if(!D.near(u,d))continue;
     D.box(u,y-66,4,d-14,66,104,tone7(f.trim,1.22));D.rod(u-d*.2,y-60,62,u+d*.2,y-60,62,9,f.lip);
     for(let r=0;r*190<reach-120;r++){const v=y-200-r*190,k=(i+r+q.i)%3;D.box(u,v,4,d-14,176,104,tone7(f.trim,1.12));
       if(k===0){D.box(u,v,58,d-44,140,4,f.inset);for(let j=0;j<3;j++){D.box(u,v-46+j*46,61,d-52,5,4,f.lip);D.ball(u-28+j*28,v-32+j*46,62,24,24,8,[0xe8503c,0xffc23a,0x7fc04a][j])}}
       else if(k===1){for(const j of [-1,1]){D.box(u+j*d*.23,v,58,d*.4,150,4,tone7(f.trim,1.3));D.box(u+j*14,v,62,7,50,6,f.lip)}}
       else for(let j=0;j<4;j++)D.box(u,v+52-j*35,58,d-50,16,4,f.inset)}}
 }
};
// The walkable edge, the same for all of them.
function brim(D,q,f){
 const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y,n=Math.max(1,Math.round(w/TILE)),d=w/n;
 for(let i=0;i<n;i++){const u=q.l+d*(i+.5);if(D.near(u,d))D.box(u,y-7,0,d+.4,14,110,i%2?f.top:tone7(f.top,.95))}
 D.box(x,y-22,2,w+2,15,110,f.edge);D.box(x,y-2.2,56,w,5,5,f.lip);
}
// ---- Toys ----
const rope7=(D,q,y,c,at=-30,wide=.42)=>{const g=q.swing,px=q.x0+(q.r-q.l)/2,py=-(q.y0-g.len),w=q.r-q.l,x=(q.l+q.r)/2;for(const e of [-1,1])D.rod(x+e*w*wide,y,at,px+e*w*.1,py,at,6,c);D.rod(px,py,at,px,py+1500,at,9,c);return [px,py]};
Object.assign(parts,{
 slide(D,q){
   // A flume: blue, wet and running downhill.
   const w=q.r-q.l,h=q.y2-q.y,a=-Math.atan2(h,w),len=hypot(w,h)+8,x=(q.l+q.r)/2,y=-(q.y+q.y2)/2;
   D.push(x,y,0,0,0,a);D.box(0,-9,0,len,18,96,0x1f9fe0);D.box(0,-2,0,len,5,78,0x8fe8ff);D.box(0,-4,50,len,24,9,0xffd23a);D.box(0,-4,-50,len,30,9,0xffd23a);
   for(let i=0;i<len/70;i++){const u=((i*70+time*420)%len)-len/2;D.box(u,1,-24+24*(i%3),44,3,6,0xffffff)}
   for(let i=0;i<len/96;i++)D.box(-len/2+48+i*96,-6,55,30,9,3,0xff6a4a);D.pop();
   for(let i=0;i<w/170;i++){const u=q.l+70+i*170,v=-topAt(q,u);D.rod(u,v-14,-40,u,v-1100,-40,13,0xe8503c)}
 },
 ramp(D,q){
   const w=q.r-q.l,h=q.y2-q.y,a=-Math.atan2(h,w),x=(q.l+q.r)/2,y=-(q.y+q.y2)/2,len=hypot(w,h);
   for(let i=0;i<6;i++){const u=q.l+w*(i+.5)/6,v=-topAt(q,u);D.box(u,v-60,0,w/6+.5,120,92,i%2?0xe8503c:0xfff3d8)}
   D.push(x,y,0,0,0,a);D.box(0,-6,0,len+4,14,102,0xffd23a);for(let i=0;i<3;i++){const k=.5+.5*sin(time*9-i*1.2);for(const e of [-1,1])D.box(-len*.3+i*len*.3,2,e*15,34,3,11,k>.4?0xffffff:0xff8a3a,0,e*.7)}D.pop();
 },
 stair(D,q,f){
   const n=Math.round((q.r-q.l)/48),d=(q.r-q.l)/n;
   for(let i=0;i<n;i++){const u=q.l+d*(i+.5),v=-topAt(q,u);if(!D.near(u,d))continue;D.box(u,v-150,0,d+.5,300,104,tone7(f.trim,i%2?1:.9));D.box(u,v-5,0,d+2,14,108,i%2?f.top:tone7(f.top,.94));D.box(u,v-14,3,d+2,8,108,f.edge)}
 },
 swing(D,q){
   // A plank on ropes, flowers wound round them.
   const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y;rope7(D,q,y,0xb98a5a);
   D.box(x,y-8,0,w,16,98,0xb9743f);D.box(x,y-3,0,w-3,6,94,0xf0c080);D.box(x,y-9,50,w,9,5,0xff7a5a);
   for(const e of [-1,1]){D.cyl(x+e*w*.42,y+1,-30,24,8,24,0x7a4a30);for(let j=0;j<4;j++)D.ball(x+e*w*(.42-.03*j),y+22+j*24,-28,17,15,15,j%2?0xff8fc0:0xffe36a)}
 },
 bell(D,q){
   // A great temple bell, still swinging from what is left of its tower.
   const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y,c=0x4f9a86;rope7(D,q,y,0x6a5470);
   D.cyl(x,y-8,0,w,16,104,0xffc85a);D.cyl(x,y-28,0,w*.8,30,90,c);D.cyl(x,y-80,0,w*.86,84,94,tone7(c,.9));D.cyl(x,y-124,0,w*.94,14,102,0xe0a03a);for(let i=-1;i<=1;i++)D.ball(x+i*w*.22,y-80,46,26,40,9,0xffd76a);D.ball(x,y-140,0,30,34,30,0x8a5b1c);
 },
 hook(D,q){
   const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y;rope7(D,q,y+150,0x3a3a50,-44,.04);
   for(const e of [-1,1])D.rod(x+e*w*.46,y,-44,x,y+150,-44,7,0x3a3a50);D.ball(x,y+154,-44,30,34,24,0xffc23a);
   D.box(x,y-6,0,w,12,96,0xf0683c);D.box(x,y-24,0,w-8,26,30,0xc84a30);D.box(x,y-42,0,w,12,96,0xf0683c);for(let i=0;i<w/40;i++)D.box(q.l+20+i*40,y-6,49,18,12,3,i%2?0x2b2040:0xffd23a,0,0,.5);
 },
 ladle(D,q){
   // A soup ladle on the kitchen rail, bowl side up.
   const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y;rope7(D,q,y,0xb8c0d0);
   D.cyl(x,y-6,0,w,12,104,0xe8eef8);D.cyl(x,y-1,0,w-18,4,88,0xff9a4a);D.ball(x,y-24,0,w*.9,76,94,0xa8b2c8);for(let i=0;i<4;i++)D.ball(x-w*.28+i*w*.19,y+2,18*sin(i*2),18,8,18,i%2?0xffe08a:0x7fc04a);
 },
 ghost(D,q){
   // Solid, about to go, or only an outline waiting to come back.
   const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y,u=((q.a??q.lag)%q.blink)/q.blink,on=u<.62,going=on&&u>.44&&sin(time*46)>0,c=0x7affd8;
   if(on){D.box(x,y-14,0,w-4,28,96,going?0xbffff0:0x3f9a8c);D.box(x,y-3,0,w,8,100,going?0xffffff:c);for(let i=0;i<Math.floor(w/52);i++){const v=q.l+34+i*52;D.ball(v,y-17,49,24,18,5,0xd8fff4);D.ball(v,y-17,52,10,11,4,0x1f5a5c)}}
   else{const k=u>.86?1:.6;for(let i=0;i<5;i++){D.box(q.l+w*(i+.5)/5,y-2,40,w*.11,4*k+1,4,c);D.box(q.l+w*(i+.5)/5,y-27,40,w*.11,4*k+1,4,c)}}
   for(let i=0;i<4;i++){const v=(time*.6+i*.25)%1;D.ball(q.l+w*(.15+.23*i),y-30-60*v,30,8*(1-v),12*(1-v),6,c)}
 },
 pillar(D,q,f,reach){
   // A column of carved drums. Until it lands there is only its shadow.
   const w=q.r-q.l,x=(q.l+q.r)/2,fall=q.down?0:Math.max(0,q.drop-1700*(q.a||0)**2),a=q.down?s.age-(q.hit??-9):9,y=-q.y+fall+(a<.18?5*sin(a*70):0);
   if(!q.down){D.box(x,-q.y,0,w*(.4+.6*(1-fall/q.drop)),4,70,0x2b2040);for(const e of [-1,1])D.box(x+e*13,-q.y+54+8*sin(time*12),30,30,9,6,0xff5a3a,0,0,e*.7)}
   if(q.down||q.a){for(let i=0;i<Math.min(9,reach/88);i++){D.cyl(x,y-52-i*88,0,w*.82,84,88,tone7(f.top,i%2?.86:.94));D.cyl(x,y-10-i*88,0,w*.9,12,94,tone7(f.edge,1.1))}D.box(x,y-9,0,w,18,104,f.top);D.box(x,y-2,51,w,5,5,f.lip);D.box(x,y-20,0,w-10,8,100,f.edge)}
   if(a<.5)for(let i=0;i<8;i++)D.ball(x+(i-3.5)*w*.2*(1+a*2),y-24+30*a,44,34*(1-a*2),26*(1-a*2),20,0xffe9c6);
 },
 cleaver(D,q){
   // Dropped point first into the board, and left there to stand on.
   const w=q.r-q.l,x=(q.l+q.r)/2,fall=q.down?0:Math.max(0,q.drop-1700*(q.a||0)**2),a=q.down?s.age-(q.hit??-9):9,y=-q.y+fall,k=a<.4?.05*sin(a*60)*(1-a*2.5):0;
   if(!q.down){D.box(x,-q.y,0,w*(.4+.6*(1-fall/q.drop)),4,60,0x2b2040);for(const e of [-1,1])D.box(x+e*13,-q.y+54+8*sin(time*12),30,30,9,6,0xff5a3a,0,0,e*.7);if(!q.a)return}
   D.push(x,y,0,0,0,k);D.box(0,-7,0,w,14,92,0x5a5468);D.box(0,-150,0,w-14,280,26,0xdfe6f2);D.box(0,-280,0,w-14,26,18,0xffffff);D.ball(w*.3,-44,15,24,24,8,0x5a5468);D.box(-w*.14,-150,15,12,240,3,0xf6faff);
   D.box(0,-1,0,w,6,96,0xf0f4fa);D.pop();
 },
 belt(D,q,f,reach){
   const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y,v=q.belt;
   D.box(x,y-reach/2-40,0,w,reach-60,86,0x6a6478);D.box(x,y-22,0,w,44,96,0x3a3648);D.box(x,y-4,0,w,8,104,0x55506a);
   for(let i=0;i<w/46;i++){const u=q.l+(((i*46+time*v)%w)+w)%w;if(D.near(u,40))for(const e of [-1,1])D.box(u,y+1,e*17,30,3,10,0xffd23a,0,e*.75*Math.sign(v))}
   for(let i=0;i<w/64;i++){const u=q.l+32+i*64;if(!D.near(u,40))continue;D.cyl(u,y-23,50,34,9,34,0xb8c0d0,PI/2);D.box(u,y-23,56,26,6,4,0x5a5468,0,0,-time*v/17);if(i%3===1)D.box(u,y-120,46,20,170,8,0x8a849a)}
   for(let i=0;i<w/260;i++){const u=q.l+(((i*260+90+time*v)%w)+w)%w;D.ball(u,y+4,-40,46,30,30,[0x7fc04a,0xe8503c,0xf0a040][i%3])}
 },
 cabin(D,q){
   // A glass lift on the outside of the building.
   const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y,on=q.going;
   for(const e of [-1,1])D.box(x+e*(w/2-6),-q.y0+q.up/2+40,-62,14,q.up+500,14,0x5a88b8);
   D.box(x,y-6,0,w,12,104,0xffc85a);D.box(x,y-20,0,w-10,18,96,0x3f6f98);D.box(x,y+92,-54,w-8,190,6,0xbfe8ff);for(let i=-1;i<=1;i++)D.box(x+i*w*.32,y+92,-50,6,190,6,0xffffff);
   D.box(x,y+192,-10,w,14,96,0xffc85a);D.rod(x,y+200,-30,x,y+1700,-30,7,0x2b2040);
   for(let i=0;i<2;i++)for(const e of [-1,1])D.box(x+e*12,y+128+i*20+5*sin(time*6),-44,28,8,4,on?0x2fd08a:0xff8a3a,0,0,-e*.6);
 },
 glass(D,q){
   if(q.y>9e5)return;
   const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y,k=q.t===undefined?0:Math.min(1,q.t/.31);
   if(q.fall){for(let i=0;i<6;i++)D.box(x+(i-2.5)*w*.18,y-8-20*(i%3),20*sin(i*3),w*.17,12,40,i%2?0xd8f6ff:0x9fe0f8,time*4+i,0,i+q.t*5);return}
   D.box(x,y-8,0,w-3,14,96,k?0xc8f0ff:0x8fd8f4);D.box(x,y-2,0,w-3,4,98,0xf4fdff);D.box(x-w*.18,y+1,10,8,2,70,0xffffff,0,.4);
   if(k)for(let i=0;i<5;i++)D.box(x,y+1,49,w*.4*k,3,3,0x2f6f98,0,0,i*1.26);
 },
 surf(D,q){
   const w=q.r-q.l,x=(q.l+q.r)/2,on=q.going&&q.l<q.ride,y=-q.y+2*sin(time*5);
   D.ball(x,y-9,0,w*1.1,22,80,0xff6a4a);D.ball(x,y-5,0,w*1.02,18,66,0xfff3d8);D.box(x,y+1,0,w*.7,4,9,0x18a8d8);D.cone(q.r+2,y-2,0,40,46,34,0xfff3d8,0,0,-1.3);
   if(on)for(let i=0;i<12;i++){const u=(time*2+i/12)%1;D.ball(q.l+10-u*150,y-10+46*sin(PI*u)*(1-.5*u),46*sin(i*4),42*(1-u)+6,30*(1-u)+4,30*(1-u)+4,i%3?0xf2fffb:0xa8f0f4)}
 },
 cradle(D,q){
   // The window cleaners' cradle, bucket and all.
   const w=q.r-q.l,x=(q.l+q.r)/2,y=-q.y;for(const e of [-1,1])D.rod(x+e*(w/2-8),y,-40,x+e*(w/2-8),y+1500,-40,5,0x2b3a58);
   D.box(x,y-6,0,w,12,100,0xffd23a);D.box(x,y-16,50,w,10,5,0xe0902c);for(let i=0;i<=4;i++)D.rod(q.l+6+i*(w-12)/4,y,-46,q.l+6+i*(w-12)/4,y+52,-46,5,0xe0902c);D.rod(q.l+4,y+52,-46,q.r-4,y+52,-46,7,0xe0902c);
   D.cyl(q.r-34,y+14,-26,34,30,34,0x3fa8e0);D.ball(q.r-34,y+32,-26,34,20,34,0xffffff);
 },
 rock(D,q,f){
   // Low roof of a cave or a crypt: something to stay under.
   const w=q.r-q.l,x=(q.l+q.r)/2,low=-q.b,h=Math.min(q.b-q.y,H*1.3),n=Math.max(1,Math.round(w/90)),d=w/n;
   D.box(x,low+h/2+14,0,w,h-28,100,f.inset);
   for(let i=0;i<n;i++){const u=q.l+d*(i+.5);if(!D.near(u,d))continue;for(let r=0;r<h/92;r++)D.box(clamp(u+(r%2?d*.22:-d*.22),q.l+d*.46,q.r-d*.46),low+58+r*90,6+4*((i+r)%3),d*.96,84,92,tone7(f.trim,[.94,1.08,.86,1][(i*3+r)%4]),0,0,.02*sin(i*3+r*2));D.cone(u-d*.2,low+8,20,d*.5,46+16*sin(i*4),44,tone7(f.trim,1.1),PI);D.cone(u+d*.26,low+14,-6,d*.36,34,40,tone7(f.trim,.96),PI);if(i%2)D.ball(u,low+22,48,16,26,12,f.glow)}
   D.box(x,low+4,0,w,8,96,f.edge);
 }
});
// ---- Things that act on a beat ----
function devices(D){
 const t=reduced?0:time;
 for(const b of s.jars)if(D.near(b.x,120)){
   // A clay water jar, the kind that stands at every door for Songkran.
   const full=s.jar===b,a=b.shot===undefined?9:s.age-b.shot,k=full?1+.14*Math.min(1,b.t/b.wait)+.03*sin(time*50):a<.3?1+.25*sin(a*30)*Math.exp(-a*9):1;
   D.push(b.x,-b.y-62,14,0,0,-.18);
   D.ball(0,0,0,108*k,104*(2-k),96*k,0xc8623c);D.cyl(0,-46,0,62,16,62,0x9a4630);D.cyl(0,44,0,78*k,18,74*k,0xe08050);D.cyl(0,55,0,84*k,9,80*k,0xffb070);D.cyl(0,58,0,62*k,5,58*k,0x4a2028);
   for(let i=0;i<9;i++)D.ball((i-4)*12,6+5*(i%2),Math.sqrt(Math.max(0,1-((i-4)/4.6)**2))*49,12,12,7,i%2?0xffe08a:0x3fc0e0);D.box(0,-18,48,64,7,5,0xffe08a);D.pop();
   for(let i=0;i<2;i++)for(const e of [-1,1])D.box(b.x+18+i*7+e*11,-b.y+34+i*22+6*sin(t*6),0,27,8,5,0xffffff,0,0,-e*.62-.18);
   for(const e of [-1,1])D.rod(b.x+e*28,-b.y-104,-10,b.x+e*36,-b.y-1500,-20,12,0x7a4a30);
   if(a<.35)for(let i=0;i<9;i++)D.ball(b.x+(i-4)*12*(1+a*3)+30*a,-b.y+20+a*240*(1-abs(i-4)/7),20,20*(1-a*2.6),26*(1-a*2.6),16,0x9fe8ff);
 }
 for(const f of s.flames)if(D.near((f.l+f.r)/2,140)){
   const w=f.r-f.l,x=(f.l+f.r)/2,y=-f.y,u=f.a===undefined?0:f.a%f.every,soon=!f.live&&f.a!==undefined&&f.every-u<.4;
   D.box(x,y+2,0,w+18,8,92,0x2b2838);for(let i=0;i<w/24;i++)D.cyl(f.l+12+i*24,y+8,0,15,7,70,0x5a5468);
   for(let i=0;i<w/22;i++){const v=f.l+11+i*22,n=sin(t*31+i*2.4);if(f.live){D.cone(v,y+f.h*.5,-6,30,f.h*(1+.12*n),34,0xff7a2a);D.cone(v,y+f.h*.4,10,20,f.h*(.74+.1*n),24,0xffd23a);D.cone(v,y+f.h*.2,20,13,f.h*.36,16,0x5ac8ff)}else D.cone(v,y+(soon?18:12),4,13,(soon?26:12)+5*n,15,soon?0xffb03a:0x5ac8ff)}
 }
 // Anyone out on the water gets a ring to stand in.
 for(const e of s.chefs)if((e.type==='spike'||e.type==='wok')&&!e.dead&&D.near(e.x,60)){
   e.adrift??=s.pools.some(p=>p.l<e.x&&p.r>e.x&&p.y<e.y0+200)&&!s.solids.some(q=>q.l<=e.x&&q.r>=e.x&&abs(topAt(q,e.x)-e.y0)<8);
   if(e.adrift){for(let i=0;i<12;i++){const a=i*PI/6;D.ball(e.x+30*cos(a),-e.y-6,22*sin(a),23,18,20,i%3?0xffffff:0xff5a4a)}D.cyl(e.x,-e.y-6,0,44,6,34,0x2f7fa0)}
 }
 for(const q of s.steams)if(q.every&&D.near((q.l+q.r)/2,q.r-q.l+80))geyser(D,q,t);
}
// A jet of water, or a kettle's worth of steam: up for a moment, then gone.
function geyser(D,q,t){
 const w=q.r-q.l,x=(q.l+q.r)/2,lo=-q.foot,h=q.foot-q.top,hot=s.stage===9,u=q.a===undefined?0:q.a%q.every,soon=!q.live&&q.a!==undefined&&q.every-u<.45,grow=q.live?Math.min(1,u*7):0;
 D.cyl(x,lo+6,0,w*.7,30,90,hot?0x5a5468:0xff6a4a);D.cyl(x,lo+24,0,w*.5,12,70,0xffd23a);
 const c=hot?[0xffffff,0xf4e8e0,0xe8d8d4]:[0x7fe0ff,0xd8fbff,0x3fb8f0];
 if(!grow){for(let i=0;i<5;i++)D.ball(x+(i-2)*w*.09,lo+34+(soon?60:22)*abs(sin(t*9+i*1.7)),0,18,18,18,c[i%3]);return}
 const tall=h*grow;
 // One solid column, with brighter strands running up the front of it.
 const n=Math.ceil(tall/80);for(let i=0;i<n;i++){const v=(i+.5)/n;D.cyl(x+3*sin(t*13+i*1.3),lo+18+v*tall,-46,w*(.46+.12*v)+5*sin(t*17+i*2),tall/n+3,40,i%2?c[0]:tone7(c[0],1.05))}
 for(let i=0;i<14;i++){const v=(t*(1.7+.3*(i%3))+i*.381)%1,k=(i*.618)%1-.5,b=Math.min(1,v+130*sin(PI*v)/tall);D.rod(x+w*k*.5,lo+20+v*tall,-24,x+w*k*.56,lo+20+b*tall,-24,7*sin(PI*v)+1,i%3?c[1]:c[2])}
 for(let i=0;i<11;i++){const a=i/10*PI,b=(t*2+i*.3)%1;D.ball(x+cos(a)*w*(.3+.4*b),lo+tall+36*sin(a)+(20-60*b),-20,(hot?52:34)*(1-.6*b),(hot?46:28)*(1-.6*b),26,c[(i+1)%3])}
}
// ---- Creatures ----
const extras7={
 jelly(D,e,dead){
   const t=reduced?0:time,a=e.hit===undefined?9:s.age-e.hit,sq=a<.4?.45*Math.exp(-a*8)*cos(a*22):0,c=[0xff7ac0,0x7a8cff,0xff9a5a][(e.n||0)%3];
   D.push(0,8,0,0,0,.07*sin(t*2+(e.n||0)));
   D.ball(0,16,0,84*(1+sq),60*(1-sq),78*(1+sq),c);D.ball(0,24,0,66*(1+sq),42*(1-sq),64,tone7(c,1.25));D.ball(-14,36*(1-sq),18,20,12,14,0xffffff);D.cyl(0,2,0,80*(1+sq),9,74,0xffe0f0);
   for(let i=0;i<6;i++){const x=(i-2.5)*13,k=sin(t*4+i);D.rod(x,0,6*cos(i*2),x+5*k,-26,6*cos(i*2),8,i%2?0xffe0f0:c);D.rod(x+5*k,-24,6*cos(i*2),x-6*k,-50-6*(i%3),6*cos(i*2),5,0xffe0f0)}
   for(const j of [-1,1]){D.ball(-14+j*13,13,36,13,16,8,0xffffff);D.ball(-16+j*13,12,40,7,10,5,0x291b37)}D.ball(-15,2,39,11,6,4,0x7e2036);D.pop();
 },
 boulder(D,e){
   // Rolls, so its face goes round and round.
   const r=44,a=(e.x0-e.x)/r;D.push(0,r-1,0,0,0,a);D.ball(0,0,0,2*r+4,2*r+4,88,0x9a8878);
   for(let i=0;i<7;i++){const k=i*.9;D.ball(27*cos(k),27*sin(k),20,34,32,46,i%2?0xb09c88:0x867464)}
   for(const j of [-1,1]){D.ball(j*15,10,43,20,18,9,0x3a2a30);D.ball(j*15,10,47,9,9,5,0xff8a3a);D.box(j*15,22,46,24,6,6,0x5a4a44,0,0,j*-.4)}D.box(0,-15,45,34,12,6,0x3a2a30);for(let i=-1;i<=1;i++)D.box(i*10,-13,49,7,9,4,0xe8dcc8);D.pop();
   for(let i=0;i<3;i++){const u=(time*2+i/3)%1;D.ball(r*.8+u*34,6+14*u,20,18*(1-u),14*(1-u),12,0xe0ccb0)}
 }
};
// ---- What stands behind ----
function places7(D,kit){
 const {row,sala,chedi,palm,skyline,houses,longtail,base,t,hash,mod,strings,bush,temples,palms,shophouses,tents,karsts,jungle,crowd,hall,mount,starfield}=kit;
 const cx=viewX+W*.5,mid=base+H*.5;
 // Splashes over the heads of the crowd, all the way down the street.
 const splashes=(z,step)=>row(z,step,40,220,(x,i)=>{for(let j=0;j<9;j++){const u=mod(t*.9+j/9+hash(i),1),e=i%2?1:-1;D.ball(x+e*(u-.5)*230,base+130+230*u*(1-u)*2,z,20*(1-abs(u-.5)),16*(1-abs(u-.5)),14,j%2?0xd8fbff:0x6fd4ff)}});
 const clouds=(z,pitch,h,c1,c2,v=10)=>row(z,pitch,0,pitch*1.4,(x,i)=>{for(let j=-1;j<=1;j++)D.ball(x+j*pitch*.36+24*sin(t*.2*v*.1+i),base+h+40*sin(i*3+j),z+40*j,pitch*(.62-.12*abs(j)),pitch*(.3-.06*abs(j)),200,mod(i+j,2)?c1:c2)});
 const rampart=(c,d)=>row(-820,560,0,460,(x,i,z)=>{D.box(x,base+110,z,562,220,120,c);for(let j=-3;j<=3;j++)D.box(x+j*80,base+242,z,46,46,120,c);for(let r=0;r<4;r++)D.box(x+(r%2?40:0),base+40+r*48,z+61,500,5,3,d);
   if(i%2){D.box(x,base+150,z+20,210,300,150,d);D.box(x,base+110,z+98,96,190,6,0x4a2028);D.ball(x,base+206,z+98,96,90,6,0x4a2028);D.cone(x,base+350,z+20,250,120,190,0xe08a3a)}});
 const wheel=()=>row(-900,1500,700,620,(x,i,z)=>{const y=base+430,r=310;for(const q of [-1,1])D.rod(x+q*160,base,z,x,y,z,20,0xffedbb);for(let j=0;j<16;j++){const a=j*PI/8+t*.16,b=a+PI/8;D.rod(x,y,z,x+r*cos(a),y+r*sin(a),z,5,0xff8ac0);D.rod(x+r*cos(a),y+r*sin(a),z,x+r*cos(b),y+r*sin(b),z,11,0x7af0e0);D.ball(x+r*cos(a),y+r*sin(a),z+12,20,20,14,j%2?0xffe08a:0xff7a9a);if(j%2)D.ball(x+r*cos(a),y+r*sin(a)-30,z+10,50,46,40,[0xff5a5f,0xffb02e,0x2ec4b6,0xb96bff][(j>>1)%4])}});
 const foam=()=>{row(-560,150,0,220,(x,i,z)=>D.ball(x,base+10+14*sin(t*2+i*2),z,230,150+90*hash(i),160,i%2?0xffffff:0xe4f0ff));row(-380,120,30,170,(x,i,z)=>D.ball(x,base-20+10*sin(t*3+i),z,180,110+50*hash(i+4),120,i%3?0xf6faff:0xffe0f2));
   row(-640,700,200,320,(x,i,z)=>{D.rod(x,base,z,x+60,base+230,z,40,0xff6a4a);D.cyl(x+76,base+262,z,96,120,96,0xffd23a,0,0,-.5);for(let j=0;j<10;j++){const u=mod(t*.6+j/10,1);D.ball(x+110+u*300,base+320+240*u*(1-u)-160*u*u,z,40+70*u,36+60*u,40,0xffffff)}})};
 const sea=(c1,c2)=>row(-420,170,20,190,(x,i,z)=>D.ball(x+30*sin(t+i),base+4,z-90*hash(i),130,15+8*sin(t*2+i),40,i%2?c1:c2));
 const sails=()=>row(-1050,760,-t*22,380,(x,i,z)=>{const c=[0xff6a4a,0xfff3d8,0xffc23a][mod(i,3)];D.push(x,base+8*sin(t+i),z,0,0,.05*sin(t+i));D.box(0,20,0,200,34,60,0x9a4a34);D.cyl(0,170,0,8,300,8,0x7a5236);for(let j=0;j<5;j++)D.box(48-j*8,70+j*50,0,116-j*20,46,5,j%2?c:tone7(c,.9));D.pop()});
 // Limestone stacks standing straight up out of the water, trees on their heads.
 const stacks=(z,pitch,off,c1,c2,g1,g2)=>row(z,pitch,off,pitch*.7,(x,i)=>{const h=260+380*hash(i+3),w=170+130*hash(i+7);D.ball(x,base,z,w*1.1,60,220,c2);D.cyl(x,base+h*.42,z,w*.72,h*.9,180,c2);
   for(let j=0;j<5;j++)D.ball(x+(j-2)*w*.17,base+h*(.3+.13*((j*3)%4)),z+60,w*.36,h*.62,110,j%2?c1:c2);for(let j=0;j<5;j++)D.ball(x+(j-2)*w*.2,base+h*(.92-.03*(j-2)**2),z+30,w*.42,90+20*sin(j*3+i),150,j%2?g1:g2)});
 const cave=()=>{row(-420,230,0,420,(x,i,z)=>{for(let r=0;r<6;r++)D.ball(x+(r%2?70:-50),base+20+r*190,z-40*hash(i+r),330,280,150,[0x1c4a60,0x235870,0x173f54][mod(i+r,3)]);
     D.cone(x+40*sin(i*5),base+H*.98,z+80,90+40*hash(i),330+200*hash(i+2),90,0x2f6a80,PI);D.cone(x-60,base-10,z+90,110,150+120*hash(i+5),90,0x2a6278);
     if(mod(i,3)===0)for(let j=0;j<5;j++)D.cone(x+60+j*20-40,base+70+20*sin(j*2),z+120,22,90+40*sin(j*3),22,j%2?0x7ffaff:0xb89aff,0,0,(j-2)*-.24)});
   row(-330,900,300,300,(x,i,z)=>{for(let j=0;j<4;j++)D.box(x+j*36-50,base+H*.55,z,14+8*j,H*1.4,4,j%2?0x3f9cae:0x55b4c0,0,0,-.22)})};
 const ruins=(c,d,night)=>{row(-1300,1100,300,460,(x,i,z)=>i%2?prang7(D,x,base,z,1.15):chedi(x,base,z,1));row(-760,430,60,280,(x,i,z)=>{const n=3+Math.floor(hash(i)*4);for(let r=0;r<n;r++)D.box(x+8*sin(r*3+i),base+34+r*62,z,190-r*18-30*hash(i+r),58,130,r%2?c:d);if(i%2)D.ball(x,base+n*62+10,z,120,40,100,0x7f9a5a);
     if(mod(i,4)===0){D.push(x+190,base,z+90);D.ball(0,40,0,180,80,120,c);D.ball(0,128,0,104,130,90,d);D.ball(0,220,0,76,88,72,c);D.cone(0,284,0,40,60,40,d);for(const q of [-1,1])D.rod(q*50,150,20,q*64,60,60,26,c);D.box(0,140,46,130,26,8,0xffa02c,0,0,-.5);D.pop()}})};
 const faces7=()=>row(-520,980,240,360,(x,i,z)=>{
   // A stone head held in the roots of a fig tree.
   D.rod(x-60,base-20,z-60,x-30,base+560,z-60,120,0x8a7a64);for(let j=0;j<7;j++)D.rod(x-40+30*sin(j*2),base+330,z-20,x-190+j*62,base-20,z+90,26,j%2?0x9a8a70:0x7f705a);D.ball(x-20,base+640,z-60,620,300,360,0x3f8a58);D.ball(x+140,base+560,z,320,190,240,0x57a368);
   D.ball(x,base+110,z+60,150,190,120,0xb8ac96);D.ball(x,base+200,z+50,130,70,110,0x968a76);for(let j=0;j<7;j++)D.ball(x-48+j*16,base+190,z+104,20,20,16,0x968a76);for(const q of [-1,1]){D.ball(x+q*30,base+120,z+116,38,9,8,0x6a604f);D.ball(x+q*76,base+100,z+60,20,80,30,0xa89c86)}D.ball(x,base+96,z+122,22,48,20,0xc8bca6);D.ball(x,base+58,z+116,50,12,12,0x8a7e6a)});
 const crypt=()=>row(-320,300,0,420,(x,i,z)=>{D.box(x,base+420,z,302,2300,40,i%2?0x4a2a2c:0x422628);for(let r=0;r<9;r++)D.box(x+(r%2?70:-70),base+40+r*110,z+21,140,100,6,[0x583236,0x50302f,0x603a38][mod(i+r,3)]);D.box(x-146,base+420,z+40,46,2300,60,0x342024);D.box(x-146,base+330,z+72,60,24,12,0x8a5a3c);
     if(i%2){D.box(x,base+190,z+26,120,230,8,0x1c1016);D.ball(x,base+310,z+26,120,110,8,0x1c1016);D.ball(x,base+130,z+44,90,60,40,0x8a5a4a);D.ball(x,base+196,z+44,54,84,36,0xa06a54);D.ball(x,base+256,z+44,40,46,34,0x8a5a4a);D.cone(x,base+292,z+44,22,40,22,0xffc04a)}
     else{D.rod(x,base+270,z+40,x,base+340,z+80,14,0x5a3a34);D.cone(x,base+384+5*sin(t*11+i),z+82,38,76+14*sin(t*13+i),38,0xff8a2a);D.cone(x,base+372,z+90,20,46,20,0xffe08a);D.ball(x,base+360,z+30,150,150,4,0x6a3c30)}});
 const storm=()=>{clouds(-1500,520,H*.55,0x5a5a88,0x6c6c9a,30);ruins(0x7a6f9a,0x685e88);clouds(-420,320,-60,0x8a86b0,0x7a76a4,40)};
 const panes=(z,pitch,c1,c2,neon)=>row(z,pitch,0,pitch,(x,i)=>{const h=380+560*hash(i+2),w=pitch*(.6+.25*hash(i)),c=mod(i,2)?c1:c2;D.box(x,base+h/2,z,w,h,160,c);for(let j=0;j<h/74-1;j++)D.box(x,base+50+j*74,z+81,w-22,46,4,tone7(c,neon&&mod(i+j,3)===0?1.9:1.22));D.box(x-w*.22,base+h*.55,z+85,12,h*.8,2,tone7(c,1.5));
   if(mod(i,3)===0){D.cone(x,base+h+90,z,w*.6,190,90,c);D.rod(x,base+h+150,z,x,base+h+290,z,8,neon?0xff8ac0:0xffffff)}else if(mod(i,3)===1)D.box(x,base+h+26,z,w*.7,54,120,tone7(c,.9));if(neon){D.box(x,base+h+4,z,w+8,10,170,i%2?0xffd070:0xff6ab0);for(const q of [-1,1])D.box(x+q*w/2,base+h/2,z+82,6,h,5,i%2?0xffd070:0x7ae0ff)}});
 const cranes=()=>row(-900,980,200,620,(x,i,z)=>{const h=620+120*hash(i),u=t*.12+i;D.box(x,base+h/2,z,44,h,44,0xffc23a);for(let j=0;j<h/70;j++)D.box(x,base+35+j*70,z+24,50,7,4,0xb87a1c,0,0,j%2?.8:-.8);D.box(x+170,base+h,z,620,30,36,0xffc23a);D.box(x-140,base+h-26,z,90,70,60,0x6a5468);D.rod(x,base+h+110,z,x+460,base+h+12,z,6,0x3a3048);D.rod(x,base+h+110,z,x-150,base+h+10,z,6,0x3a3048);D.box(x,base+h+56,z,34,120,34,0xffc23a);
   const q=x+300+90*sin(u);D.rod(q,base+h,z,q,base+h-260,z,5,0x3a3048);D.box(q,base+h-280,z,190,28,40,0xe0553e)});
 const frames=()=>row(-560,520,60,320,(x,i,z)=>{const n=4+Math.floor(4*hash(i));for(let r=0;r<n;r++){D.box(x,base+100+r*100,z,330,14,150,0xc8a088);for(const q of [-1,0,1])D.box(x+q*145,base+50+r*100,z+50,18,100,18,0xa87a6a)}for(let j=0;j<4;j++)D.rod(x-120+j*80,base+n*100,z,x-120+j*80,base+n*100+50,z,6,0xb0563c)});
 const balloons=()=>row(-1000,900,300,320,(x,i,z)=>{const y=base+300+260*hash(i)+20*sin(t*.6+i),c=[0xff6a5a,0xffc23a,0x3fb8c8,0xb87ae0][mod(i,4)];D.ball(x,y,z,190,210,190,c);for(const q of [-1,1])D.ball(x+q*52,y,z+34,46,200,130,0xfff3d8);D.cone(x,y-104,z,90,70,90,c,PI);D.box(x,y-170,z,44,34,44,0x9a5c34);for(const q of [-1,1])D.rod(x+q*20,y-154,z,x+q*40,y-90,z,3,0x5a3a34)});
 // Shelves of jars as tall as houses.
 const pantry=()=>{row(-1000,640,0,500,(x,i,z)=>{D.box(x,base+420,z-40,1500,1500,30,0xd89a58);for(let r=0;r<3;r++){const y=base+20+r*330;D.box(x,y,z+60,642,26,220,0x9a5c34);D.box(x,y+4,z+172,642,14,6,0xffd890);
     for(let j=-1;j<=1;j++){const k=mod(i*3+r*2+j,5),c=[0xe8503c,0xffc23a,0x7fc04a,0xf08a3c,0xb87ae0][k],u=x+j*200;if(k===3){D.ball(u,y+100,z+60,170,190,150,0xe8cc9a);D.cone(u,y+200,z+60,80,60,70,0xd8b47c,PI);D.box(u,y+90,z+136,80,60,5,0x9a5c34)}
       else{D.cyl(u,y+110,z+60,150,190,130,tone7(c,1.1));D.cyl(u,y+216,z+60,130,30,116,0xfff3d8);D.box(u,y+100,z+128,100,76,5,0xfff8e4);script7(D,u,y+100,z+132,1.1,c,i+j+r,3);if(k%2)D.cyl(u,y+234,z+60,140,16,124,c)}}}});
   row(-480,520,120,240,(x,i,z)=>{for(let j=0;j<5;j++)D.ball(x+(j-2)*54,base+40+(j%2)*46,z,90,84,80,mod(i,2)?[0xe8503c,0xff7a4a][j%2]:[0x8ac04a,0xb8d86a][j%2]);if(mod(i,2))for(let j=0;j<5;j++)D.rod(x+(j-2)*54,base+80+(j%2)*46,z,x+(j-2)*54+10,base+106+(j%2)*46,z,10,0x4f8a3c)})};
 const stove=()=>{row(-1100,900,0,560,(x,i,z)=>{D.box(x,base+500,z-70,1900,1600,30,0x7a2c34);for(let r=0;r<7;r++)for(let j=-3;j<=3;j++)D.box(x+j*126,base+80+r*126,z-42,118,118,6,mod(j+r,2)?0x8a3840:0x823238);D.box(x,base+H*.98,z+80,760,220,260,0xb8bccc);D.box(x,base+H*.98-116,z+80,780,20,280,0xffd070)});
   row(-640,520,40,330,(x,i,z)=>{const h=190+70*hash(i),c=[0xd8dce8,0xe8503c,0x5a5468][mod(i,3)],b=5*sin(t*14+i);for(let j=0;j<7;j++)D.cone(x-120+j*40,base+30+8*sin(t*17+j*2+i),z+60,42,90+20*sin(t*13+j),42,j%2?0xff7a2a:0xffc23a);D.box(x,base+66,z,330,16,200,0x2b2838);D.cyl(x,base+80+h/2,z,280,h,220,c);D.cyl(x,base+84+h,z,300,16,236,tone7(c,1.15));for(const q of [-1,1])D.box(x+q*158,base+60+h*.8,z,50,20,40,0x2b2838);
     D.ball(x,base+106+h+b,z,260,50,200,tone7(c,.9));D.ball(x,base+140+h+b,z,34,34,34,0x2b2838);for(let j=0;j<5;j++){const u=mod(t*.4+j/5+hash(i),1);D.ball(x-60+j*30+26*sin(u*6+i),base+150+h+u*260,z,(60+70*u)*(1-u*.6),(50+50*u)*(1-u*.6),40,0xf0b8a0)}})};
 const sink=()=>{row(-1200,560,0,460,(x,i,z)=>{D.box(x,base+500,z-80,1500,1600,30,0xa8dce4);for(let r=0;r<8;r++)for(let j=-2;j<=2;j++)D.box(x+j*112,base+60+r*112,z-42,105,105,5,mod(j+r+i,4)?0xe4f8f8:0xc4ecf0);if(i%2){D.box(x,base+470,z-30,390,360,14,0xffffff);D.box(x,base+470,z-22,350,320,10,0x7fd4ff);D.ball(x+60,base+440,z-14,190,80,8,0xffffff);D.box(x,base+470,z-12,12,320,8,0xffffff);D.box(x,base+470,z-12,350,12,8,0xffffff)}});
   row(-620,760,200,360,(x,i,z)=>{if(i%2){D.rod(x-90,base,z,x-90,base+390,z,54,0xd8e2ee);D.rod(x-90,base+390,z,x+90,base+430,z,54,0xd8e2ee);D.rod(x+90,base+430,z,x+110,base+330,z,50,0xd8e2ee);D.cyl(x-90,base+446,z,110,26,40,0xff6a4a);for(let j=0;j<6;j++){const u=mod(t*1.6+j/6,1);D.ball(x+112,base+300-300*u,z,26,60,26,j%2?0xd8fbff:0x8fe0ff)}}
     else for(let j=0;j<8;j++)D.cyl(x+8*sin(j*4),base+16+j*30,z,300-10*(j%3),22,220,[0xffffff,0xbfe4f4,0xffd8d0][j%3])});
   row(-400,140,0,190,(x,i,z)=>D.ball(x,base-10+12*sin(t*2+i),z,150+60*hash(i),110+60*hash(i+2),110,i%2?0xffffff:0xdff4ff))};
 const cakes=()=>row(-520,900,350,360,(x,i,z)=>{for(let r=0;r<4;r++){const w=360-r*82,y=base+50+r*104;D.cyl(x,y,z,w,100,w*.8,r%2?0xffd0e0:0xfff6ec);for(let j=0;j<9;j++)D.ball(x+(j-4)*w/9,y+42,z+w*.4*Math.sqrt(Math.max(0,1-((j-4)/4.6)**2)),w/8,30,20,r%2?0xffffff:0xff8fb0)}D.ball(x,base+470,z,50,60,50,0xffc04a);D.cone(x,base+520,z,24,60,24,0xffe08a)});
 return [
   [()=>{skyline();shophouses();strings(-380,320,[0x7ae0ff,0xffe08a,0xff8ac0,0x8af0b0]);crowd(-470,1.02,96);splashes(-440,230)},
    ()=>{temples();rampart(0xc87850,0xa85c3c);palms();row(-470,430,80,260,(x,i,z)=>{for(const e of [-1,1])for(let j=0;j<8;j++){const u=mod(t*.8+j/8,1);D.ball(x+e*u*130,base+20+300*u*(1-u)*2,z,18,24,16,j%2?0xe8fdff:0x7fdcff)}D.cyl(x,base+14,z,90,30,80,0xffe8b0)})},
    ()=>{skyline();houses();strings(-700,420,[0xff8ac0,0xffe08a,0x7ae0ff]);foam()},
    ()=>{starfield(1);skyline();temples();wheel();tents()}],
   [()=>{karsts();stacks(-1150,560,100,0x9ab0b8,0x7f98a4,0x4fa868,0x6cc07a);sails();row(-520,1050,300,260,(x,i,z)=>longtail(x,base,z,i));sea(0xe0fffa,0x9ff0ee)},
    cave,
    ()=>{karsts();stacks(-1300,470,0,0xb0b8b4,0x949e9e,0x5fae5c,0x7cc46c);stacks(-700,680,260,0xc8c4b4,0xaaa698,0x57a558,0x82ca68);clouds(-1000,700,H*.7,0xffffff,0xfff4e0);sea(0xe0fffa,0x9ff0ee)},
    ()=>{starfield(1);stacks(-1200,620,100,0x3f4c98,0x343f84,0x2f5a7c,0x3a6a88);sea(0xc8d4ff,0x7f8ce0);row(-560,520,-90,220,(x,i,z)=>palm(x,base,z,1.2+hash(i)*.4,i));strings(-400,300,[0xffe08a,0xff8ac0,0x7af0e0])}],
   [()=>{ruins(0xc8744c,0xb0603e);row(-460,760,100,220,(x,i,z)=>palm(x,base,z,1.2,i));bush(-420,170,20,50,0xb8a050,0x9a8c44)},
    ()=>{jungle();faces7()},crypt,storm],
   [()=>{panes(-1500,300,0x7fb8e0,0x94c8ea);panes(-820,360,0x5f9ccc,0x6fb0d8);clouds(-1100,800,H*.75,0xffffff,0xeaf6ff);palms()},
    ()=>{skyline();cranes();frames()},
    ()=>{clouds(-1700,620,H*.12,0xffffff,0xe4f0fc);panes(-1200,620,0x8fb4dc,0xa4c4e6);balloons();clouds(-640,420,-30,0xffffff,0xf0f8ff);clouds(-330,330,-110,0xffffff,0xe8f2fc)},
    ()=>{starfield(1);panes(-1300,420,0x2c2468,0x382c7c,1);clouds(-900,560,10,0xb0609c,0x8a4c94);panes(-640,760,0x241c58,0x2e2468,1);clouds(-330,330,-110,0xd880b0,0xb468a8)}],
   [pantry,stove,sink,()=>{hall();cakes()}]
 ][s.stage-5];
}
// ---- Air ----
function air7(D){
 if(s.stage<5)return;
 const baseY=-cameraY,t=reduced?0:time,span=W+260;
 const fall=(n,k,f,v=.122)=>{for(let i=0;i<n*k;i++){const x=viewX-130+(((i*171.7+viewX*.82+t*28)%span)+span)%span,u=(t*v+i*.614)%1;f(x,baseY+(1-u)*(H+160)-130,-145-5*i,i)}};
 const rise=(n,k,f)=>{for(let i=0;i<n*k;i++){const x=viewX-130+(((i*197.3-viewX*.2+30*sin(t*.7+i))%span)+span)%span,u=(t*(.1+.04*(i%3))+i*.618)%1;f(x,baseY-150+u*(H+80),-90-i*9,i,sin(PI*u))}};
 const rain=(n,k,c,v)=>{for(let i=0;i<n*k;i++){const x=viewX-150+(((i*131.58-t*v)%span)+span)%span,y=baseY+(1-(t*1.9+i*.738)%1)*(H+260)-182;D.rod(x,y,-303,x-v*.08,y-38,-303,2.6,c)}};
 const st=s.stage-5,f=(k,d)=>{const v=within(k);if(v>.05)d(v)};
 if(st===0){f(0,k=>fall(26,k,(x,y,z,i)=>D.ball(x,y,z,7,11,7,i%2?0xd8fbff:0x7fdcff),.5));f(1,k=>fall(20,k,(x,y,z,i)=>D.ball(x,y,z,14,5,7,0xffd23a,t,i,t*2+i)));f(2,k=>rise(24,k,(x,y,z,i,u)=>{const r=(14+18*((i*.37)%1))*u;D.ball(x,y,z,r,r,r*.6,i%3?0xf4fbff:0xffd8f0);D.ball(x-r*.2,y+r*.2,z+r*.4,r*.3,r*.3,4,0xffffff)}));f(3,k=>rise(18,k,(x,y,z,i,u)=>{D.cyl(x,y,z-300,30*u,36*u,30*u,0xffb45e);D.ball(x,y+18*u,z-300,30*u,14*u,30*u,0xffe0a0)}))}
 if(st===1){f(0,k=>{for(let i=0;i<5;i++){const x=viewX+((i*340+t*40)%(W+300)+W+300)%(W+300)-150,y=baseY+H*(.5+.06*i)+16*sin(t+i),a=.5*sin(t*6+i*2);for(const e of [-1,1])D.ball(x+e*13,y,-700,32*k,6,10,0xffffff,0,0,e*(.2+a))}});f(1,k=>rise(20,k,(x,y,z,i,u)=>D.ball(x,y,z,9*u,9*u,9*u,i%2?0x7ffaff:0xd8ffff)));f(3,k=>rise(18,k,(x,y,z,i,u)=>D.ball(x,y,z,8*u,8*u,8*u,0xfff0a0)))}
 if(st===2){f(0,k=>fall(22,k,(x,y,z,i)=>D.ball(x,y,z,15,4,8,i%2?0xe8903a:0xffc85a,t+i,t,t*2+i)));f(1,k=>fall(24,k,(x,y,z,i)=>D.ball(x,y,z,15,4,8,i%2?0x9ad86a:0xd8f07a,t+i,t,t*2+i)));f(2,k=>rise(22,k,(x,y,z,i,u)=>D.ball(x,y,z,6*u,6*u,6*u,i%2?0xff8a3a:0xffd070)));
   f(3,k=>{rain(110,k,0xc8d0ff,420);const q=(t*.24)%1;if(!reduced&&q<.03){const n=Math.floor(t*.24);let a=viewX+W*(.2+.6*((n*.618)%1)),b=baseY+H*1.05;for(let i=1;i<9;i++){const c=a+44*sin(i*5+n*3),d=baseY+H*(1.05-.11*i);D.rod(a,b,-1400,c,d,-1400,13-i,0xf4f4ff);a=c;b=d}}})}
 if(st===3){f(1,k=>rise(16,k,(x,y,z,i,u)=>D.box(x,y,z,7*u,7*u,3,i%2?0xffe08a:0xffb060,0,0,t*3+i)));f(2,k=>{for(let i=0;i<14;i++){const x=viewX+((i*173-t*260)%(W+300)+W+300)%(W+300)-150;D.rod(x,baseY-130+i*71%H,-120,x+90*k,baseY-130+i*71%H,-120,2.6*k,0xffffff)}});f(3,k=>{for(let i=0;i<3;i++){const u=(t*.45+.36*i)%1,x=viewX+W*(.1+.4*i),y=baseY+H*(.6+.12*sin(i*3+1));for(let q=0;q<14;q++){const a=PI*q/7,r=(1-(1-u)**3)*140*k;D.ball(x+r*cos(a),y+r*sin(a)-100*u*u,-860,30*(1-u),10*(1-u),10,q%2?0xffeb83:0xff95cf,0,0,a)}}})}
 if(st===4){f(0,k=>fall(20,k,(x,y,z,i)=>D.ball(x,y,z,6,6,6,0xfff8e8)));f(1,k=>rise(24,k,(x,y,z,i,u)=>D.ball(x,y,z,7*u,9*u,6,i%2?0xff8a3a:0xffd23a)));f(2,k=>rise(24,k,(x,y,z,i,u)=>{const r=(12+20*((i*.37)%1))*u;D.ball(x,y,z,r,r,r*.5,i%3?0xf4fdff:0xd0f0ff);D.ball(x-r*.2,y+r*.2,z+r*.4,r*.3,r*.3,4,0xffffff)}));f(3,k=>fall(48,k,(x,y,z,i)=>D.box(x,y,z,12,8,2,[0xffd24a,0xff5a7a,0x4fe0c8,0xffffff][i%4],t*3+i,t*2,i)))}
}
