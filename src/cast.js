// Articulated toy characters. Model coordinates are relative to the soles.
// The lateral turn preserves a three-quarter face in either wall direction.
function cast7(D){
 const ink=0x291b37, espresso=0x371b32, milk=0xfffdf0, pearl=0xe0d8ea;
 const red=0xfa2440, wine=0x981437, scarlet=0xff5832, gold=0xffb21a, lemon=0xffdf44;
 const age=s.hurtAge, injured=s.inv>0&&!s.blocked;
 const slip=clamp(s.slide||0,0,1);
 const wall=s.wall, leap=s.wallLeap;
 const airborne=!s.ground&&!wall;
 const run=!airborne&&!wall&&s.state==='run';
 const kick=s.dive||s.deflect>0;
 const brisk=s.rush>0;
 const idle=!run&&!airborne&&!wall;
 const beat=run?s.leg:idle?time*3.8:time*6.9;
 const flying=airborne&&!kick&&!leap&&!s.rewind;
 const glide=flying?clamp(s.glide||0,0,1):0;
 const u=flying?1-clamp((s.flap||0)/.36,0,1):1;
 // A single upstroke and strong downstroke. A sustained float banks gently
 // around the shoulders without steering or moving the foot contact point.
 const flap=u<1?sin(PI*u):0;
 const sweep=flap*cos(PI*(u-.08))*2;
 const open=1-(1-glide)*(1-flap);
 const apex=flying?1-clamp(abs(s.vy)/445,0,1):0;
 const liftBody=2*glide*sin(beat)+3.5*flap;
 const bank=glide*.095*sin(beat*.8);
 const aim=wall?-wall.side:leap?-leap.side:1;
 const squish=sin(PI*clamp((s.landed||0)/.14,0,1));
 const sway=run?2.7*abs(sin(beat)):idle?1.12*sin(beat):wall?.8*sin(time*7):0;
 const spring=clamp((s.rebound||0)*3,0,1);
 const slant=s.exitRamp&&s.ground?Math.atan((slopeY(s.exitRamp,s.x-5)-slopeY(s.exitRamp,s.x+5))/10):0;
 const slump=injured?Math.max(0,1-age/.36):0;
 const pitch=(wall?.24:leap?.15:kick?-.58:run?-.075-slip*.19:idle?.035*sin(beat):mix(clamp(-s.vy*.00042,-.21,.24),.075+.038*sin(beat),glide)+.10*flap)+.55*slump;
 const plant=wall?Math.max(0,1-wall.wait/.16):0;
 const center=35.6+liftBody+sway-5*squish-6*slip+(wall?1.8:0)-4*plant;
 const turn=idle?.54+.09*sin(beat*.5):wall?.52:kick?.3:.39+.24*open;
 let yaw=aim===1?-turn:-PI+turn;
 // Turn through the camera-facing pose just before the next foothold.
 // This makes the next kick direction readable while the feet are planting.
 let pivot=0;
 if(leap&&leap.index+1<leap.m.count)pivot=1-(leap.duration-leap.age)/.13;
 else if(!wall&&!leap&&!s.exitRamp){
   const rail=s.walls.find(m=>m.right-s.x>=31&&m.right-s.x<72);
   if(rail)pivot=1-(rail.right-31-s.x)/41;
 }
 if(pivot>0)yaw=mix(yaw,aim===1?-PI+.52:-.52,pivot*pivot*(3-2*pivot));

 function chicken(){
   const kickDepth=leap?32*sin(PI*leap.age/leap.duration):0;
   D.push(s.x+renderDX,-s.y-renderDY,kickDepth,0,0,slant);
   if(brisk){
     for(let i=0;i<5;i++){
       const f=(time*3.6+i/5)%1;
       D.ball(-aim*(18+f*57),34+13*sin(i*3.8)+f*23,0,33*(1-f),18*(1-f),15*(1-f),
         i%2?0xff7612:lemon,0,0,-aim*.23);
     }
   }
   if(s.inv>0){
     const flash=age<.105;
     const pulse=reduced?.56:(.5+.5*cos((age-.15)*PI*4.8))**1.6;
     D.tint(s.blocked?0x72fff3:flash?0xffffff:0xff093e,flash?.87:(.1+.68*pulse)*Math.min(1,s.inv*8));
   }
   if(wall){
     // Plant both feet on the actual collision face, braced for a push.
     const d=wall.side;
     for(const j of [-1,1]){
       const y=j>0?8:21;
       D.rod(d*7,23,j*7,d*25,y,j*8,5,0xe96812);
       D.ball(27*d,y,j*8,8,16,10,gold,0,0,-.15*d);
       D.ball(27*d,y+6,j*8,7,9,8,0xff8a09);
     }
   }
   D.push(0,0,0,bank,yaw);
   if(!wall)for(const j of [-1,1]){
     const phase=beat+(j===1?0:PI);
     const stride=run?sin(phase):idle?0:1;
     const lift=run?Math.max(0,-cos(phase))**1.7:0;
     const tx=kick||slip>.45?j*9+14:run?j*5+stride*15:idle?j*6:mix(j*14+1,-10+5*j+2.1*sin(beat+j),open);
     const ty=kick||slip>.45?6+(j<0?4:0):run?4.5+lift*12:idle?4.2:(j<0?12:5)+3*spring+open*(j<0?2:5);
     const angle=kick||slip>.45?.34:run?.59*stride:idle?0:mix(.44*j,-.36,open);
     const tz=j*8;
     D.rod(j*5,22,tz,tx,ty,tz,5.1,0xe96812);
     D.push(tx,ty,tz,0,0,angle);
     D.ball(2.3,-.35,0,17,8.5,12,0xd74b12);
     D.ball(2.5,.7,0,17,7.1,11.8,0xff930b);
     D.ball(7,.8,j*2,10,5.3,6.2,gold);
     D.pop();
   }
   D.push(0,center,0,0,0,pitch);
   // Three fan feathers and one round, slightly pear-shaped body.
   for(let i=-1;i<=1;i++){
     const a=wall?.95:.04*i+.04*sin(beat);
     D.ball(wall?-21:-24,-1+i*5,0,wall?13:18,9.5,11,i===-1?pearl:milk,0,0,a-.48*i);
   }
   D.ball(-1,-.9,0,54+3*squish+3*plant,48-4*squish-4*plant,46,milk);
   D.ball(9,8,0,43,43,43,milk);
   // Fluttering, tied sash. It folds down the back when on a wall.
   const stream=wall||pivot>.75?1.27:.23+.18*sin(beat*.67)-.39*open;
   for(let j=-1;j<=1;j+=2){
     D.push(-10,18,j*5,0,0,stream+j*.19);
     D.ball(-18,0,0,47,8.5,5,j===-1?wine:red,0,0,.025*sin(beat));
     D.ball(-32,.45,0,21,7,5,j===-1?wine:red,0,0,.24*sin(beat+.54));
     D.pop();
   }
   D.ball(-14,18,0,14,13,14,red);
   // Comb and elastic headband.
   for(let i=-1;i<=1;i++){
     D.ball(5+9.7*i,27.7-3*i*i,0,14,20-3*i*i,12,red,0,0,.16-.46*i);
   }
   D.cyl(8.4,17.6,0,47,8.3,45,wine,0,0,.015);
   D.cyl(8.4,18.7,0,47.3,6.4,45.4,red,0,0,.015);
   D.ball(27.4,19,13.3,6,5.3,5.8,lemon);
   D.ball(23,-5,0,10,18,10,red,0,0,.32);
   // Split bill with dark mouth seam.
   D.ball(32,.8,0,17,7,15,0xed6112,0,0,-.04);
   D.ball(33,2.7,0,17.6,2.3,16,0x962b1a,0,0,-.04);
   D.ball(33,5,0,20,8.4,17,gold,0,0,-.14);
   D.ball(34,7.3,4.2,3,1.45,2.3,0xcf6113);
   const shut=slump>.32||idle&&time%3.73>3.61;
   for(const j of [-1,1]){
     D.ball(15,1,j*19.8,8.4,4.4,2.8,0xff9778,0,j*.35);
     D.ball(21,8.4,j*16.9,8.1,shut?2.1:11.5,5.8,ink,0,j*.57,-.1);
     if(!shut)D.ball(22.4,10.7,j*19.4,3.5,3.8,2.4,0xffffff,0,j*.55);
     if(!idle||brisk)D.ball(21,13.6,j*16.9,12,3.7,5,espresso,0,j*.58,-.32);
     const wing=wall?.68:kick||slump>.5?-.94:airborne?-.08-.32*apex-.41*spring:run?.24+.27*sin(beat+j*1.5):.22+.1*sin(beat);
     const reach=clamp(open+.14*apex,0,1);
     const angle=airborne&&!kick?-.12-open*(.22+.125*sin(beat*1.5))-.91*sweep:0;
     // Fan the primaries near the apex and rotate the whole wing about the
     // shoulder. Each feather trails the leading edge slightly on the downbeat.
     D.push(-5,-1+4*reach,j*19,angle*j,j*reach*.94,mix(wing,-.10,open));
     D.ball(-5-7*reach,-1.8,0,29+12*reach,18.2-6*reach,11+6*reach,pearl);
     D.ball(-4-7*reach,1.8,j*.7,29+15*reach,17.5-5*reach,12+8*reach,milk);
     for(let k=0;k<3;k++){
       const dx=18-5*k+reach*(14-k);
       const dy=(4-4.2*k)*(1-reach)+reach*(1+k*.48);
       D.ball(-dx,dy,j*(1.8+(1-k)*7*reach),15+15*reach,9,9+3*reach,milk,0,j*(1-k)*.16*reach,-sweep*(.15+k*.06));
     }
     D.pop();
   }
   D.pop();D.pop();D.tint(0,0);
   if(injured&&!reduced&&age<.57){
     for(let k=0;k<3;k++){
       const a=time*9+2*PI*k/3;
       const u=7*(1-(age/.57)**3);
       D.push(32*cos(a),78+10*sin(a),25*sin(a),0,0,a);
       D.ball(0,0,0,u*.8,u*2,u*.8,lemon);
       D.ball(0,0,0,u*1.8,u*.8,u*.8,gold);
       D.pop();
     }
   }
   D.pop();
 }
 function cook(e,x,y,z,roll,scale,stunned){
   const type=e.type;
   const lid=type==='lid', boss=type==='boss';
   const coat=e.gold?0xe64235:({wok:0xf93b21,lid:0x1664ea,roll:0x009556,high:0x9531c8,boss:0xb01639})[type];
   const trim=lid?0x6cffff:lemon;
   const peach=0xffb07e, skin=0xdf7447, hair=0x322036;
   const mode=boss&&!stunned?e.mode:'';
   const count=e.timer||0;
   const tell=mode==='tell', brace=mode==='brace', charge=mode==='charge', skid=mode==='skid';
   const retreat=mode==='retreat', recoil=retreat?clamp(e.recoil/.95,0,1):0;
   const openCrown=charge||skid;
   const prep=tell||brace?1-(1-clamp(count/.36,0,1))**3:0;
   const follow=mode==='flight'?Math.max(0,1-count/.34)**2:0;
   const pose=stunned?'stunned':phase(s,e);
   const dazed=stunned||retreat&&e.wasHit&&recoil>.4;
   const attack=boss?openCrown||follow>0:pose==='strike';
   const wind=boss?tell||brace:pose==='windup';
   const t=time*5.3+(e.n||0)*1.61;
   const bob=sin(t)*(wind?.66:1.1);
   const step=count*20;
   const swing=charge?14*sin(step):0;
   const move=boss?0:dazed?0:wind?3:attack?-3:.53*cos(t);
   const tilt=charge?.24:skid?-.31:brace?.19*prep:tell?-.18*prep:retreat?-.23*recoil:
     dazed?0:wind?-.115:attack?.13:.024*sin(t);
   const off=attack?1:wind?-1:0;
   const beard=boss||type==='wok'||type==='high';
   const gear=boss?(tell?e.cue:null):type;
   const h=boss?54:55;
   D.push(x,y,z,0,0,roll,scale*(boss?1.5:1));
   D.push(0,-35,0,0,boss?.62:.55);
   for(const j of [-1,1]){
     const sx=skid?-12+9*j:brace?11*j:6*j+j*swing;
     const sy=5+(retreat?(9+3*j)*recoil:dazed?5*j:charge?Math.max(0,j*cos(step))*10:0);
     D.rod(sx,sy,8*j,j*4,15,7*j,11,hair);
     const footAngle=skid?-.28:charge?.45*j*sin(step):0;
     D.ball(sx-2,sy-1,j*8,18,9,13,ink,0,0,footAngle);
     D.ball(sx-3,sy+1,j*8,17,8.8,12,0x503854,0,0,footAngle);
   }
   D.push(0,9,0,0,0,tilt);
   // Padded apron and embroidered belt.
   D.ball(0,12,0,36,29,35,milk);
   D.ball(-4,11.5,0,34,29,37,coat);
   D.cyl(-2,8,0,39,4.7,38,boss?gold:ink);
   D.box(-21,8,0,3.2,5,8,gold);
   D.ball(-15,18,0,15,12,18,boss?gold:milk);
   D.ball(-19,19,0,9,9,9,coat);
   // Arms, sleeves and animated hand positions.
   for(const j of [-1,1]){
     const active=j===1;
     let ax=dazed?3:active?-17-5*off:-11+move;
     let ay=dazed?31:active?12-4*off+bob:10-bob;
     let az=j*(dazed?28:active?22:19);
     // Pull the hand behind the shoulder to show the whole weapon, then
     // follow through at release. Running arms swing opposite the shoes.
     if(tell&&active){
       ax=mix(5,19,prep);az=28;ay=gear==='high'?19+19*prep+bob:9+3*prep+bob;
     }else if(follow&&active){
       ax=-17-18*follow;ay=13+9*follow;
     }else if(brace){
       ax=active?-24:-21;ay=active?12:18;
     }else if(charge){
       ax=-6-j*swing*1.28;ay=13+3*j*cos(step);
     }else if(skid){
       ax=active?17:-23;ay=21+4*j;az=j*26;
     }else if(retreat){
       ax=-17+19*recoil;ay=12+21*recoil;az=j*(22+7*recoil);
     }
     D.rod(0,18,j*14,ax*.72,ay*.74+4,az,13,milk);
     D.ball(0,18,j*14,14,15,14,milk);
     D.ball(ax*.75,ay+1,az,13,13,13,coat);
     D.ball(ax,ay,az,13,13.5,13,peach);
     if(!active||dazed||boss&&!tell)continue;
     D.push(ax,ay,az,0,0,tell?(gear==='high'?-.52*prep:0):attack?.28:wind?-.51:.055*sin(t),tell?1.25:1);
     if(gear==='roll'&&!e.thrown){
       D.ball(-9,9,0,20,19,20,0x649619);
       for(let k=0;k<7;k++){
         const a=k*PI*2/7;
         D.cone(-9-9*sin(a),9+9*cos(a),1,7,9,7,0xb6db1f,0,0,a);
       }
       D.ball(-9,9,9,9,9,6,0x99bf13);
     }else if(gear==='high'&&!e.thrown){
       D.rod(-3,0,0,-6,18,0,6,ink);
       D.box(-11,16,0,15,19,5,0x454978,0,0,.18);
       D.box(-13,16,2,10,19,3,0xaeeefe,0,0,.18);
       D.box(-18,15,2,3,19,4,milk,0,0,.18);
       D.ball(-10,22,4,3,3,2,ink);
     }else if(lid){
       D.ball(-10,4,0,14,24,24,0x3d468a,0,-.45);
       D.ball(-13,4,3,11,21,21,0x1bb8fa,0,-.45);
       D.ball(-17,4,5,9,9,9,trim);
     }else{
       D.rod(-3,0,0,-17,4,0,5,ink);
       D.ball(-20,4,0,26,13,25,0x232443);
       D.cyl(-20,7,0,28,3.6,28,0x7185ac);
       D.cyl(-20,9,0,24,2.1,24,0x2a2943);

     }
     D.pop();
   }
   D.pop();
   // Keep the head and crown level so the visible apex matches the hitbox.
   D.push(move,0,0,0,0,boss?0:tilt*.5);
   // Chubby face with high-contrast arched eyebrows and a handlebar moustache.
   D.ball(0,43,0,38,33,40,hair);
   D.ball(-5,41.2,0,36,31.5,39,peach);
   for(const j of [-1,1]){
     D.ball(1,41,18.8*j,10,10,7,skin);
     D.ball(1,42.6,18.8*j,10,9.5,7,peach);
     D.ball(-14,38,13*j,6,4.5,7,0xf47758);
     if(dazed){
       for(const r of [-1,1])D.ball(-20,44,j*9,4,8,2.4,ink,.75*r);
     }else{
       D.ball(-19.6,44,j*8.7,7,9,10,milk);
       D.ball(-22.4,44,j*8.3,4.5,7,5,ink);
       D.ball(-24,45.6,j*8.3+1,2,2,2,milk);
       D.ball(-20,48,j*9,6,4.2,15,hair,-j*(wind?.58:.37),j*.18);
     }
     if(beard)D.ball(-20.7,35,j*7.5,9,7,18,hair,-j*.2,j*.2);
   }
   if(!beard||attack||dazed)D.ball(-20,33,0,7,attack?7:4,10,espresso);
   D.ball(-24.2,39.3,0,9,9.3,11,0xf98051);
   D.ball(-25.4,40.7,1,7,6,8,0xffab77);
   // Hat, steel helmet or crown. The top stays on the stomp plane.
   D.cyl(-2,h,0,41,11,41,boss?wine:lid?0x433990:pearl);
   D.cyl(-2,h-.8,0,42,5,42,coat);
   if(lid){
     D.ball(-2,61,0,49,20,48,0x1587fc);
     D.cyl(-2,61,0,55,7,55,0x1a3068);
     D.cyl(-2,63,0,55,3,55,trim);
     D.ball(-2,71,0,15,10,15,0x3c4cba);
     D.cyl(-2,74,0,13,4,13,trim);
   }else if(boss){
     const spread=skid?1:charge?1-(1-clamp(count/.13,0,1))**2:0;
     D.cyl(0,57,0,47,11,46,gold);
     D.cyl(0,60,0,48,2.5,48,openCrown?milk:lemon);
     if(openCrown){
       D.cyl(0,65,0,37,10,37,0x008a9a);
       D.cyl(0,70,0,39,4,39,0x62ffea);
       D.cyl(0,71,0,21,2,21,milk);
     }
     for(let i=0;i<7;i++){
       const a=i*2*PI/7, r=17+10*spread;
       D.cone(r*cos(a),65,r*sin(a),14,13,14,lemon);
       D.ball(r*cos(a),69,r*sin(a),6,6,6,openCrown?0x62ffea:red);
       D.ball(23*cos(a),56,23*sin(a),6,6,6,0xa3213c);
     }
   }else{
     if(e.gold){
       D.cyl(-2,59,0,48,12,47,0xff8024);
       D.cyl(-2,63,0,52,7,52,0xffe02c);
       for(let j=0;j<6;j++)D.ball(-2+17*cos(j*PI/3),67,17*sin(j*PI/3),23,18,23,0xffcf0d);
       D.ball(-2,69,0,44,15,44,0xffef64);
       D.cyl(-2,74,0,35,4,35,0xfffcaf);
     }else{
     D.ball(-2,61,0,47,15,46,pearl);
     for(let i=0;i<5;i++){
       const a=i*2*PI/5;
       D.ball(-2+13*cos(a),63,13*sin(a),23,16,23,milk);
     }
     D.ball(-2,64,0,30,16,30,milk);
     }
   }
   D.pop();D.pop();D.pop();
 }
 for(const e of s.chefs){
   if(e.dead||!D.near(e.x))continue;
   cook(e,e.x,-e.y+35*(e.type==='boss'?1.5:1),0,0,1,false);
 }
 for(const q of tossed){
   const a=time-q.t, stomp=q.finish==='stomp';
   const lift=q.finish==='rise'?895:stomp?402:657;
   const x=q.x+(stomp?-214:448)*a;
   if(!D.near(x,220))continue;
   cook({type:q.kind},x,-q.y+35+lift*a-744*a*a,-130*a,(stomp?11:-9)*a,1-.35*a,true);
 }
 chicken();
}
