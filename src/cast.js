// Articulated toy characters. Model coordinates are relative to the soles.
// The lateral turn preserves a three-quarter face in either wall direction.
function cast7(D){
 const ink=0x291b37, espresso=0x371b32, milk=0xfffdf0, pearl=0xe0d8ea;
 const red=0xfa2440, wine=0x981437, scarlet=0xff5832, gold=0xffb21a, lemon=0xffdf44;
 const age=s.hurtAge, injured=s.inv>0&&!s.blocked;
 const slip=clamp(s.slide||0,0,1);
 const hold=s.wall, wall=hold&&!hold.low?hold:null, vault=s.vault, climb=s.mantle;
 const airborne=!s.ground&&!wall&&!vault&&!climb&&!s.zip;
 const moving=s.state==='run'||s.state==='clear'&&!s.boss&&!s.training&&!s.lesson&&(s.outro||0)<.55;
 const kick=s.dive||s.deflect>0;
 const brisk=s.rush>0;
 const aim=wall?-wall.side:s.dir;
 const rig=rigOf(s);
 const mode=s.zip?'zip':hold?.still?'idle':wall?'wall':climb?'climb':vault?'vault':s.duck>0&&s.ground&&!hold?'duck':s.state==='clear'&&(s.outro||0)>.55?'cheer':
   airborne?kick?'kick':'air':slip>.45?'slip':moving?'run':'idle';
 const slump=injured?Math.max(0,1-age/.36):0;
 const slant=s.exitRamp&&s.ground?Math.atan((slopeY(s.exitRamp,s.x-5)-slopeY(s.exitRamp,s.x+5))/10):0;
 const flying=mode==='air'&&!s.rewind;
 // A single upstroke and strong downstroke. A sustained float banks gently
 // around the shoulders without steering or moving the foot contact point.
 const u=flying?1-clamp((s.flap||0)/.36,0,1):1;
 const flap=u<1?sin(PI*u):0;
 const sweep=flap*cos(PI*(u-.08))*2;
 const glide=flying?clamp(s.glide||0,0,1):0;
 const fan=1-(1-glide)*(1-flap);
 const float=time*6.9;

 // A run, not a walk: each foot is down for a third of the cycle, so there is
 // a beat in every step with both feet off the roof. A planted foot travels
 // back exactly as fast as the roof goes by, then the heel kicks up behind
 // and the knee drives through.
 const DUTY=.36,REACH=DUTY*PI/STRIDE;
 function step(phase){
   const p=((phase/(2*PI))%1+1)%1;
   if(p<DUTY){
     const q=p/DUTY;
     return [mix(REACH,-REACH,q),4.5+6*q**5,mix(.2,-.75,q*q*q)];
   }
   const q=(p-DUTY)/(1-DUTY),e=q*q*(3-2*q);
   return [mix(-REACH,REACH,e)+6*sin(2*PI*q)*(q<.5?-1:-.9),
     mix(10.5,4.5,e)+24*sin(PI*Math.pow(q,.8))**1.25,mix(-.75,.2,e)-.75*sin(PI*Math.min(1,q*1.35))];
 }
 // Each state describes a complete pose. States cross-fade, so there is
 // never a frame where a limb teleports.
 function pose(n){
   if(n==='run'){
     const b=s.leg;
     const beat=cos(2*b-2.26),push=hold?.7:1;
     return [-.20-.02*flowTier(s)-.05*sin(2*b-1.2)-(hold?.12:0),.27+.13*sin(b),12-5*beat,.22,.10*sin(b),
       -.12+1.12*push*sin(b-.5),-.12-1.12*push*sin(b-.5),...step(b),...step(b+PI)];
   }
   if(n==='idle'){
     const b=time*3.8;
     return [.035*sin(b),.54+.09*sin(b*.5),1.1*sin(b),0,0,.22+.1*sin(b),.22+.1*sin(b),-6,4.2,0,6,4.2,0];
   }
   // Hanging by the wingtips, legs swinging out behind.
   if(n==='zip'){const b=.5*sin(time*5);return [.30+.1*b,.3,2*sin(time*9),.25,.05*b,-1.35,-1.35,-13+7*b,1,-.7,-3+9*b,4,-.4]}
   if(n==='slip')return [-.27,.42,-6,.16,.05*sin(time*9),-.35,-.35,5,10,.34,23,6,.34];
   if(n==='kick')return [-.58,.3,0,0,0,-.94,-.94,5,10,.34,23,6,.34];
   if(n==='wall'){
     const plant=Math.max(0,1-(wall?.wait??1)/.16);
     return [.24,.52,1.8+.8*sin(time*7)-4*plant,0,0,.68,.68,0,5,0,8,5,0];
   }
   // Feet first, leaning back, eyes on the way out. One wing drags for balance.
   if(n==='duck')return [.50+.03*sin(time*19),.24,-14.5+.8*sin(time*31),.12,.04*sin(time*13),-.9,-.55,31,7,.55,21,5,.3];
   // Hands on, knees up, legs whipping through to the far side.
   if(n==='vault'){
     const u=vault?.u??1,k=sin(PI*u);
     return [mix(-.42,.16,u)-.30*k,.2,3*k,.35*k,-.34*k,mix(1.0,-.8,u),mix(1.25,-.6,u),
       mix(-16,16,u),6+15*k,mix(-.7,.3,u),mix(-6,21,u),8+19*k,mix(-.5,.35,u)];
   }
   if(n==='climb'){
     const u=climb?.t??1;
     return [mix(.34,-.38,u),.2,4*sin(PI*u),.2,0,mix(-1.25,.7,u),mix(-1.25,.7,u),mix(2,13,u),mix(2,15,u),-.4,mix(-5,-9,u),mix(-3,7,u),-.7];
   }
   if(n==='cheer'){
     const b=time*15;
     return [.12+.05*sin(b*.5),1.02+.12*sin(time*5),0,.72,.09*sin(time*7.5),-.3+.45*sin(b),-.3+.45*sin(b),-8,5,-.15,9,5,.1];
   }
   // Rising trails the toes, falling reaches them out for the landing.
   const apex=1-clamp(abs(s.vy)/445,0,1),reach=clamp(s.vy/480,0,1)*(1-fan);
   const foot=j=>[mix(mix(j*14+1,13+5*j,reach),-10+5*j+2.1*sin(float+j),fan),
     mix((j<0?12:5)-(j<0?6:1)*reach,(j<0?14:10),fan),mix(mix(.44*j,.22,reach),-.36,fan)];
   const w=-.08-.32*apex-.5*reach;
   return [mix(clamp(-s.vy*.00046,-.22,.26),.075+.038*sin(float),glide)+.10*flap,.39+.24*fan,
     2*glide*sin(float)+3.5*flap,fan+.14*apex*(1-fan),glide*.095*sin(float*.8),w,w,...foot(-1),...foot(1)];
 }
 const weights={},P=new Array(13).fill(0);
 let sum=0;
 for(const n of ['run','idle','air','kick','slip','wall','climb','vault','duck','cheer','zip']){
   const w=ease(rig,n,n===mode?1:0,n==='kick'?34:n==='duck'||mode==='duck'||rig.mode==='duck'?42:mode==='wall'||mode==='climb'||mode==='vault'?34:mode==='run'||mode==='duck'?27:20);
   weights[n]=w;
   if(w<.004)continue;
   sum+=w;const q=pose(n);
   for(let i=0;i<13;i++)P[i]+=w*q[i];
 }
 for(let i=0;i<13;i++)P[i]/=sum;
 const [tilt,turn,lift,open,bank,wingL,wingR]=P;
 const pitch=tilt+.55*slump;
 // Squash and stretch, driven by what actually happened to the bird.
 const vy=s.freeze>0?rig.vy||0:s.ground||wall||vault||climb?0:s.vy;
 let bump=0;
 if(rig.ground===false&&s.ground)bump=-clamp((rig.vy||0)/480,.25,1.5)*3.4;
 else if(rig.ground&&!s.ground&&s.vy<-100)bump=2.9;
 else if(!s.ground&&(rig.vy||0)>60&&s.vy<-250)bump=4.6;
 if(mode==='wall'&&rig.mode!=='wall')bump=-2.6;
 // Drop into a slide, spring back up out of it.
 if(mode==='duck'&&rig.mode!=='duck')bump=-2.2;
 if(mode==='run'&&rig.mode==='duck')bump=3.2;
 if(frameDt>0){rig.ground=s.ground;rig.vy=vy;rig.mode=mode}
 const calm=reduced?.3:1;
 const stretch=clamp(spring(rig,'body',mode==='duck'?-.2:airborne&&!glide?clamp(abs(vy)/900,0,1)*.085*calm:0,25,.36,bump*calm),-.24,.24);
 // Loose parts lag behind the body and settle a moment later.
 const drag=clamp(-vy*.0011,-.75,.75);
 const comb=spring(rig,'comb',drag*.22,29,.2);
 const silk=spring(rig,'silk',mode==='wall'?1.27:.20-.42*open+drag,15,.34)+.13*sin(time*11);
 const tip=spring(rig,'tip',silk,11,.3)+.17*sin(time*11-1.3);
 const center=35.6+lift;
 let yaw=aim===1?-turn:-PI+turn;
 yaw=ease(rig,'yaw',yaw,wall?34:20);

 function chicken(){
   // A well-timed kick or vault turns into a somersault, feet first by the end.
   const flip=s.kick?.fast&&airborne&&!reduced?-s.dir*2*PI*smooth7((s.kick.age-.02)/.40):0;
   const kickDepth=0,lean=ease(rig,'lean',wall?-wall.side*7:0,30);
   const tumble=ease(rig,'tumble',s.tumble||0,30)+flip;
   D.push(s.x+lean,-s.y,kickDepth,0,0,ease(rig,'slant',slant,20),1,1+stretch);
   if(tumble){D.push(0,35,0,0,0,tumble);D.push(0,-35,0)}
   if(brisk){
     for(let i=0;i<7;i++){
       const f=(time*3.6+i/7)%1;
       D.ball(-aim*(18+f*66),34+15*sin(i*3.8)+f*23,7*sin(i*5.1),35*(1-f),20*(1-f),17*(1-f),
         i%3===0?0xff5a10:i%3===1?0xff9a12:lemon,0,0,-aim*.23);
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
     const o=j<0?7:10,tx=P[o],ty=P[o+1],tz=j*8;
     // Two short segments give the leg a knee that folds as the foot lifts.
     const hip=center-13,kx=tx*.45+6+.26*Math.max(0,ty-5),ky=mix(hip,ty+2,.48);
     D.rod(0,hip,tz,kx,ky,tz,7.2,0xe96812);
     D.rod(kx,ky,tz,tx-1,ty+1,tz,5.8,0xf27a18);
     D.push(tx,ty,tz,0,0,P[o+2]);
     D.ball(2.3,-.35,0,17,8.5,12,0xd74b12);
     D.ball(2.5,.7,0,17,7.1,11.8,0xff930b);
     D.ball(7,.8,j*2,10,5.3,6.2,gold);
     D.pop();
   }
   D.push(0,center,0,0,0,pitch);
   // Three fan feathers and one round, slightly pear-shaped body.
   const perch=weights.wall/sum;
   for(let i=-1;i<=1;i++){
     const a=mix(.04*i+.05*sin(time*9+i)+comb*.8,.95,perch);
     D.ball(mix(-24,-21,perch),-1+i*5,0,mix(18,13,perch),9.5,11,i===-1?pearl:milk,0,0,a-.48*i);
   }
   D.ball(-1,-.9,0,54,48,46,milk);
   D.ball(9,8,0,43,43,43,milk);
   // The sash is two linked ribbons, each chasing the one in front of it.
   for(let j=-1;j<=1;j+=2){
     const cloth=j===-1?wine:red;
     D.push(-13,18,j*5,0,0,silk+j*.17);
     D.ball(-13,0,0,33,8.8,5,cloth);
     D.push(-26,0,0,0,0,(tip-silk)*1.5+j*.06);
     D.ball(-10,0,0,27,7.6,5,cloth);
     D.ball(-20,0,0,13,9.5,4.6,cloth,0,0,.3*j);
     D.pop();D.pop();
   }
   D.ball(-14,18,0,14,13,14,red);
   // Comb and elastic headband.
   for(let i=-1;i<=1;i++){
     D.ball(5+9.7*i-comb*22,27.7-3*i*i,0,14,20-3*i*i,12,red,0,0,.16-.46*i+comb*1.6);
   }
   D.cyl(8.4,17.6,0,47,8.3,45,wine,0,0,.015);
   D.cyl(8.4,18.7,0,47.3,6.4,45.4,red,0,0,.015);
   D.ball(27.4,19,13.3,6,5.3,5.8,lemon);
   D.ball(23,-5,0,10,18,10,red,0,0,.32-comb*1.8);
   // Split bill with dark mouth seam. It opens wide for a win or a wallop.
   const gape=ease(rig,'gape',mode==='cheer'||slump>.1||s.state==='lost'?1:0,18);
   D.ball(32,.8-3.5*gape,0,17,7,15,0xed6112,0,0,-.04-.3*gape);
   D.ball(33,2.7-gape,0,17.6,2.3+4*gape,16,0x962b1a,0,0,-.04);
   D.ball(33,5+gape,0,20,8.4,17,gold,0,0,-.14+.16*gape);
   D.ball(34,7.3+gape,4.2,3,1.45,2.3,0xcf6113);
   const calmFace=mode==='idle'||mode==='cheer';
   const shut=slump>.32||time%3.73>3.61||s.state==='lost';
   const gaze=spring(rig,'gaze',clamp(vy/500,-1,1),18,.7);
   for(const j of [-1,1]){
     D.ball(15,1,j*19.8,8.4,4.4,2.8,0xff9778,0,j*.35);
     D.ball(21,8.4,j*16.9,8.1,shut?2.1:11.5,5.8,ink,0,j*.57,-.1);
     if(!shut)D.ball(22.4,10.7-1.6*gaze,j*19.4,3.5,3.8,2.4,0xffffff,0,j*.55);
     const brow=ease(rig,'brow',calmFace&&!brisk?0:1,14);
     if(brow>.05)D.ball(21,15.6-2*brow,j*16.9,12*brow,3.7*brow,5,espresso,0,j*.58,-.32);
     const wing=j<0?wingL:wingR,wild=slump>.5?-.94:wing;
     const reach=clamp(open,0,1),air=weights.air/sum;
     const angle=air*(-.12-reach*(.22+.125*sin(float*1.5))-.91*sweep);
     // Fan the primaries near the apex and rotate the whole wing about the
     // shoulder. Each feather trails the leading edge slightly on the downbeat.
     D.push(-5,-1+4*reach,j*19,angle*j,j*reach*.94,mix(wild,-.10+(mode==='cheer'?wing:0),reach));
     D.ball(-5-7*reach,-1.8,0,29+12*reach,18.2-6*reach,11+6*reach,pearl);
     D.ball(-4-7*reach,1.8,j*.7,29+15*reach,17.5-5*reach,12+8*reach,milk);
     for(let k=0;k<3;k++){
       const dx=18-5*k+reach*(14-k);
       const dy=(4-4.2*k)*(1-reach)+reach*(1+k*.48);
       D.ball(-dx,dy,j*(1.8+(1-k)*7*reach),15+15*reach,9,9+3*reach,milk,0,j*(1-k)*.16*reach,-sweep*air*(.15+k*.06));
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
   if(tumble){D.pop();D.pop()}
   D.pop();
 }
 function cook(e,x,y,z,roll,scale,stunned){
   const type=e.type;
   const er=rigOf(e.from?.type?e.from:e),g=(k,to,rate=17)=>ease(er,k,to,rate);
   const lid=type==='lid', boss=type==='boss';
   const coat=e.gold?0xe64235:({wok:0xf93b21,lid:0x1664ea,roll:0x009556,high:0x9531c8,spike:0x6d8f1c,boss:0xb01639})[type];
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
   const swing=charge?14*sin(step):e.walk?9*sin(e.leg||0):0;
   const move=g('move',boss?0:dazed?0:wind?3:attack?-3:.53*cos(t));
   const tilt=g('tilt',charge?.24:skid?-.31:brace?.19*prep:tell?-.18*prep:retreat?-.23*recoil:
     dazed?0:wind?-.115:attack?.13:.024*sin(t),20);
   const off=g('off',attack?1:wind?-1:0,20);
   // Crouch into a windup, stretch out of it. A stomped cook flattens first.
   const flat=e.age===undefined?0:-.5*Math.exp(-e.age*13)*cos(e.age*32);
   const ky=1+flat+.016*sin(t)+g('press',wind?-.075:attack?.06:0,13);
   // Everyone keeps an eye on the bird.
   const gap=x-s.x,peek=g('peek',dazed||boss||gap<-40||gap>330?0:clamp((e.y-s.y-40)/240,0,1)*.30,9);
   const beard=boss||type==='spike'||type==='wok'||type==='high';
   const gear=boss?(tell?e.cue:null):type;
   const h=boss?54:55;
   D.push(x,y-(stunned?0:35*(1-ky)*(boss?1.5:1)),z,0,0,roll,scale*(boss?1.5:1),ky);
   D.push(0,-35,0,0,boss?.62:.55);
   for(const j of [-1,1]){
     const sx=g('sx'+j,skid?-12+9*j:brace?11*j:6*j+j*swing,charge||e.walk?60:18);
     const sy=5+g('sy'+j,retreat?(9+3*j)*recoil:dazed?5*j:e.walk&&!stunned?Math.max(0,j*cos(e.leg||0))*7:charge?Math.max(0,j*cos(step))*10:0,charge||e.walk?60:18);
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
     ax=g('ax'+j,ax,charge?50:22);ay=g('ay'+j,ay,charge?50:22);az=g('az'+j,az);
     D.rod(0,18,j*14,ax*.72,ay*.74+4,az,13,milk);
     D.ball(0,18,j*14,14,15,14,milk);
     D.ball(ax*.75,ay+1,az,13,13,13,coat);
     D.ball(ax,ay,az,13,13.5,13,peach);
     if(!active||dazed||boss&&!tell)continue;
     D.push(ax,ay,az,0,0,g('tool',tell?(gear==='high'?-.52*prep:0):attack?.28:wind?-.51:.055*sin(t),20),g('grow',tell?1.25:1));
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
   D.push(move,0,0,0,0,boss?0:tilt*.5-peek);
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
   }else if(type==='spike'){
     // A whole durian for a helmet. Every line of it says do not touch.
     D.ball(-2,62,0,52,36,51,0x8fb52a);D.cyl(-2,53,0,55,6,54,0x4f6a14);
     for(let i=0;i<7;i++){const a=i*2*PI/7;D.cone(-2+21*cos(a),67,21*sin(a),15,27,15,i%2?0xe2f06a:0xc4dc3c,.85*sin(a),0,-.85*cos(a))}
     for(let i=0;i<3;i++){const a=i*2*PI/3+.4;D.cone(-2+8*cos(a),78,8*sin(a),14,27,14,0xf2fa9a,.3*sin(a),0,-.3*cos(a))}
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
   D.cast?.(e.fly||e.p.home===undefined?null:e.p);
   if(FOES[e.type]&&e.type!=='spike'){D.push(e.x,-e.y,0);critter7(D,e);D.pop();continue}
   if(e.fly){
     // The rider stands in a spinning wok held up by its own flame.
     const f=sin(time*21+e.n)*.5+.5;
     D.push(e.x,-e.y-6,0,0,0,.10*sin(time*3.1+e.n*1.7));
     D.ball(0,-3,0,74,24,64,0x232443);D.cyl(0,4,0,78,6,68,0x7185ac);D.cyl(0,6.5,0,66,3,57,0x3a3d5e);
     for(const q of [-1,1]){D.rod(q*36,3,0,q*58,9,0,6,ink);D.ball(q*59,9,0,11,9,9,red)}
     D.cone(0,-24-7*f,0,27,30+14*f,24,0xff6a1c,PI);D.cone(0,-20-4*f,3,15,18+8*f,14,lemon,PI);
     D.pop();
   }
   cook(e,e.x,-e.y+35*(e.size||(e.type==='boss'?1.5:1)),0,0,e.size||1,false);
 }
   D.cast?.(null);
 for(const q of tossed){
   const a=time-q.t, stomp=q.finish==='stomp';
   const lift=q.finish==='rise'?895:stomp?402:657;
   const x=q.x+(stomp?-214:448)*a;
   if(!D.near(x,220))continue;
   if(FOES[q.kind]&&q.kind!=='spike'){
     D.push(x,-q.y+20+lift*a-744*a*a,-130*a,0,0,(stomp?11:-9)*a,1-.35*a);D.push(0,-20,0);critter7(D,{...q.from,reel:undefined,type:q.kind},true);D.pop();D.pop();continue;
   }
   cook({type:q.kind,from:q.from||q,age:a,gold:q.gold},x,-q.y+35+lift*a-744*a*a,-130*a,(stomp?11:-9)*a,1-.35*a,true);
 }
 D.cast?.(groundBelow());
 chicken();
 D.cast?.(null);
}
