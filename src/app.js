let touch=matchMedia('(pointer:coarse)').matches,paused=false,ageEnd=0;
let renderDX=0,renderDY=0;
let last=performance.now(),f=0,titleBottom=0;
const tap=()=>touch?'Tap':'Click';
function diveHint(){return touch?'Swipe down':'Drag down or press ↓'}
function measure(){
 const r=canvas.getBoundingClientRect();
 if(!r.height||!r.width)return;
 const ratio=r.width/r.height,dpr=Math.min(devicePixelRatio||1,2,Math.max(.85,Math.sqrt(1250000/(r.width*r.height))));
 W=s.boss?Math.max(602,565*ratio):Math.max(637,662*ratio);H=W/ratio;
 anchor=s.boss?W/2-177:clamp(W*.238,120,390);
 Y=Math.min(.71*H,H-130);
 if(H>940)Y=.616*H;
 if(H<640)Y=.73*H;
 titleBottom=($('title').getBoundingClientRect().bottom-r.y)*H/r.height;
 centerCam();
 canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);
 draw();
}
function setHUD(){
 if(s.training)return;
 if(!s.spar)deposit();
 $('points').textContent=s.points.toLocaleString('en-US')+' pts';
 $('hearts').setAttribute('aria-label',s.hearts+' hearts');
 [...$('hearts').children].forEach((a,i)=>a.classList.toggle('empty',i>=s.hearts));
 if(!s.spar&&s.points>best){
  best=s.points;try{localStorage.setItem(recordKey,String(best))}catch{}
 }
}
function prompt(){
 $('title').hidden=s.state!=='ready';
 $('runUI').hidden=s.state==='ready';
 $('bottom').hidden=s.state!=='ready';
 $('cta').textContent=s.boss?'Start duel':tap()+' to jump';
 $('hint').innerHTML=[
   'Short hop &nbsp;·&nbsp; '+tap()+' again on the <b>gold hat</b>',
   'Jump the <b>durians</b> &nbsp;·&nbsp; Hold over open water',
   '<b>Hold</b> to climb &nbsp;·&nbsp; Hold through <b>blue lids</b>',
   'Run under <b>cleavers</b> &nbsp;·&nbsp; Jump the <b>durians</b>',
   'Storm the palace &nbsp;·&nbsp; Defeat the <b>head chef</b>'
  ][s.stage];
 if(s.spar)$('hint').innerHTML='Jump the fruit &nbsp;·&nbsp; Land on the <b>crown</b>';
 $('bossBar').hidden=!s.boss;$('heat').hidden=!!s.boss;$('track').hidden=!!s.boss;
 $('points').hidden=s.state==='ready';
 $('shop').hidden=s.state!=='ready';
 updateWallet();heatHUD();nestHUD();
 $('stage').textContent=s.spar?'Boss practice':s.training?'Wall practice':(s.stage+1)+' / '+streets.length+'  ·  '+streets[s.stage];
 $('strap').textContent=s.spar?'Head chef':s.stage===0?'Rooftop Rush':streets[s.stage];
 if(s.lesson){
   $('cta').textContent='Start practice';$('strap').textContent='Gold hat';
   $('hint').innerHTML='Short hop at <b>HOP</b> &nbsp;·&nbsp; '+tap()+' again on the hat';
   $('stage').textContent='Gold hat practice';
   $('heat').hidden=$('track').hidden=true;
 }
 $('progress').style.width='0%';
}
function label(x,y,label,color='#ffde2d',size=39,life=.48){
 labels.push({t:time,x,y,label,color,size,life});
}
function scatter(x,y,n,kind,speed=1){
 if(reduced)n=Math.ceil(n*.3);
 for(let j=0;j<n;j++){
  const a=random(0,2*PI),power=speed*random(55,139);
  particles.push({t:time,l:random(.29,.55),x,y,vx:cos(a)*power,vy:sin(a)*power-71,a,spin:random(-6,6),
    kind,color:['#ffdf24','#ff533b','#ffffff'][j%3]});
 }
}
function effect(type,b){
 switch(type){
  case 'grab':
   scatter(s.x+b*26,s.y-34,6,'spark',.42);play('pop',.38,1.39);break;
  case 'push':
   scatter(s.x+b.side*23,s.y-21,8,'dust',.65);
   if(b.wait<=.34){label(s.x-b.side*48,s.y-121,'+2',SUN,30,.45);setHUD()}
   play('bounce',.58,1.17);break;
  case 'vault':
   if(s.quick===b.count){label(s.x+32,s.y-110,'PERFECT CLIMB!',SUN,31,.73);play('spice',.62,1.31)}
   scatter(s.x,s.y-8,10,'star',.7);setHUD();break;
  case 'drum':
   b.z.strike=time;scatter(s.x,s.y,11,'spark',.86);
   play('bounce',.76,b.strong?1.39:.9);setHUD();break;
  case 'miss':
    scatter(s.x,s.y-34,8,'feather');play('pop',.5,.88);break;
  case 'spring':
    scatter(s.x,s.y,12,'star',1.5);play('bounce',.79,1.29);
    label(s.x-10,s.y-65,'SKY HIGH!',SUN,29,.54);setHUD();break;
  case 'flutter':
   scatter(s.x-10,s.y-21,6,'feather',.48);play('launch',.21,1.45);break;
  case 'toss':
   play('launch',.26,.94);scatter(b.x-32,b.y-54,4,'dust',.28);break;
  case 'charge':
   scatter(b.x,b.y-7,9,'dust',.86);play('launch',.53,.75);break;
  case 'skid':
   scatter(b.x+9,b.y-7,11,'dust',.65);break;
  case 'jump':
   play('bounce',.42,1.45);scatter(s.x,s.y-5,5,'dust',.37);break;
  case 'gate':
  case 'arena':
    s.saveAt={...bankRun(s),found:s.found,perfects:s.perfects};
    if(type==='arena'){
      particles=[];labels=[];tossed=[];prompt();measure();viewX=-anchor;
      label(142,-211,'HEAD CHEF!',SUN,42,1);
    }else label(s.x+86,s.y-179,'CHECKPOINT!',CREAM,32,.88);
    play('spice',.84,1.24);break;
  case 'egg':{
    if(s.lesson){play('spice',.8,1.15);scatter(b.x,b.y,12,'star',.8);break}
    if(s.spar)break;
    const mask=profile.nests[s.stage],newEgg=!(mask&(1<<b.i));
    const full=newEgg&&(mask|(1<<b.i))===31;
    profile.nests[s.stage]=mask|(1<<b.i);
    if(full)s.coins+=50;
    save();nestHUD();setHUD();
    play('spice',.91,1.36);
    scatter(b.x,b.y,14,'star',.85);
    label(b.x+87,b.y-42,full?'ALL FIVE! +50':newEgg?eggCount(profile.nests[s.stage])+'/5 EGGS!':'+5 COINS',full?SUN:CREAM,32,.78);
    break;
  }
  case 'return':
    scatter(s.x+41,s.y-23,10,'spark',.8);play('hit',.8,1.28);break;
  case 'land':scatter(s.x,s.y,4,'dust',.22);break;
  case 'guard':
    scatter(s.x,s.y,5,'spark',.42);play('pop',.44,1.5);label(b.x+47,b.y-130,'CLANG!',CREAM,24,.35);break;
  case 'dive':
    play('launch',.34,1.51);scatter(s.x,s.y-16,3,'feather',.45);break;
  case 'coin':
    play('coin',.37,1+.05*(s.coins%5));scatter(b.x,b.y,4,'spark',.28);setHUD();break;
  case 'pepper':
    play('spice',.72);scatter(b.x,b.y,9,'star',.55);
    if(!s.rush&&s.heat<2)label(b.x+80,b.y-15,'+'+(s.heat+1)+'/3',CREAM,32,.42);
    setHUD();break;
  case 'rush':
    play('launch',.95,.73);scatter(s.x,s.y-32,18,'spark',1.4);
    if(!reduced)shake=9;
    break;
  case 'break':
    scatter(b.x,b.y-20,11,'star');play('hit',.8,.8);
    label(b.x+49,b.y-122,'SMASH!',SUN);setHUD();break;
  case 'block':
    scatter(s.x,s.y-44,12,'star');play('pop',.6,1.2);
    label(s.x+47,s.y-142,'SAVED!',CREAM,34);setHUD();break;
  case 'hit':
    setHUD();
    if(b.dead)tossed.push({t:time,x:b.x,y:b.y,kind:b.type,finish:b.finisher});
    scatter(b.x,b.y-37,7,'star',.76);scatter(b.x,b.y-33,9,'spark',.95);scatter(b.x,b.y-42,4,'feather');
    if(!reduced)shake=b.type==='boss'?7:2.8;
    const name={rise:'SPRING!',spin:'RICOCHET!',launch:'LID FLIP!',return:'RETURN!',dive:'SLAM!',stomp:b.perfect?'PERFECT!':'BOUNCE!'}[b.finisher];
    if(b.type==='boss')label(b.x+124,b.y-152,b.hp?(3-b.hp)+' / 3':'K.O.!',SUN,41,.69);
    else if(name&&!b.gold)label(b.x-55,b.y-102,(s.combo>1?s.combo+'× ':'')+name,b.perfect?SUN:CREAM,27,.43);
    play('hit',.92,random(.93,1.07));break;
  case 'hurt':
    if(!reduced)shake=7;
    if(!reduced)$('hearts').animate([{transform:'scale(1)'},{transform:'scale(1.19)',filter:'brightness(2.8)',offset:.24},{transform:'scale(1)'}],{duration:430});
    scatter(s.x,s.y-38,11,'feather');play('pop',.75,.65);setHUD();
    label(s.x+7,s.y-163,'−1 HEART',RED,34,.83);break;
  case 'clear':
   setHUD();play('coin',.7,1.5);
   for(let i=0;i<5;i++)scatter(s.x+65*i-75,s.y-90,13,'spark',1.68);
   break;
 }
}
let lastHeat='';
function heatHUD(){
 const key=s.boss?'B'+s.boss.hp:s.heat+'-'+Math.round(100*s.rush/s.duration);
 if(key===lastHeat)return;
 lastHeat=key;
 if(s.boss){
  [...$('bossBar').querySelectorAll('i')].forEach((a,i)=>a.classList.toggle('down',i>=s.boss.hp));
  return;
 }
 const hot=s.rush>0;
 $('heat').classList.toggle('hot',hot);
 $('heat').setAttribute('aria-label',hot?'Chilli Rush active':s.heat+' of 3 heat');
 [...$('pips').children].forEach((item,n)=>item.classList.toggle('lit',s.heat>n));
 $('duration').style.width=(100*s.rush/s.duration)+'%';
}
function trainingPanel(won){
 $('result').textContent=won?'Climb clear!':'Wall practice';
 $('stats').innerHTML=won?s.quick+' of '+s.pushes+' kicks timed perfectly<br><small>Quick kicks earn two bonus coins in the full game.</small>':'Wait for your feet to touch the pad.<br>'+tap()+' anywhere once per kick.';
 $('again').textContent=won?'Try again':'Resume';
 $('longWall').textContent=s.training===2?'Try four kicks':'Try two kicks';
 $('card').hidden=false;
}
function setPause(value){
 paused=value;
 $('pause').setAttribute('aria-pressed',String(value));$('pause').setAttribute('aria-label',value?'Resume':'Pause');
 $('pause').title=(value?'Resume':'Pause')+' (P)';
 if(!value){$('card').hidden=true;return}
 release(s);
 if(s.training){trainingPanel(false);return}
 if(s.spar){sparPanel(true);return}
 $('result').textContent='Paused';$('scoreNest').innerHTML=tray(s.stage,s.found);
 $('stats').innerHTML='<b>'+streets[s.stage]+'</b><br>'+(s.stage===4&&!s.boss?'Reach the palace, then fight the head chef.':stageTip[s.stage])+'<br><small>Hold to glide. '+tap()+' midair to flap once.<br>'+ (s.boss?'Stay low for cleavers. Jump when he rushes.':''+diveHint()+' to dive. Hold on drums to spring higher.')+'</small>';
 $('medals').hidden=true;
 $('again').textContent='Resume';$('card').hidden=false;
}
function sparPanel(pause){
 const win=s.state==='clear';
 if(s.lesson){
   const hat=s.chefs.find(q=>q.required);
   $('result').textContent=pause?'Gold hat':win?(s.found?'Egg secured!':'Made it!'):hat.dead?'One more tap!':'Try a short hop';
   $('stats').innerHTML=pause?'Hop on the yellow mark.<br>'+tap()+' again as your feet touch the hat.':
     win?'You bounced onto the counter.'+(s.found?'':'<br>Release sooner to catch the egg.') :
     hat.dead?tap()+' again on the chef when the ring turns green.':'Watch for HOP. '+tap()+' briefly and release before you reach the chef.';
   $('again').textContent=pause?'Resume':'Go again';
   $('card').hidden=false;return;
 }
 $('result').textContent=pause?'Boss practice':win?'Chef beaten!':'Caught!';
 $('stats').innerHTML=pause?'Jump over durians. Stay low for cleavers.<br>When he rushes, jump onto his crown.':
    win?'Three crown hits · '+s.hearts+' heart'+(s.hearts===1?'':'s')+' left':
    (3-s.boss.hp)+' of 3 crown hits<br><small>'+({roll:'Jump when the fruit reaches the middle.',high:'Stay on the ground for the cleaver.'}[s.cause]||'Jump when the chef starts running.')+'</small>';
 $('again').textContent=pause?'Resume':'Retry duel';
 $('card').hidden=false;
}
function showEnd(){
 if(s.spar){sparPanel(false);return}
 if(s.training){trainingPanel(true);return}
 const won=s.state==='clear',final=s.stage===streets.length-1;
 $('card').hidden=false;
 $('result').textContent=won?(final?'You escaped!':'Stage clear!'):'Caught!';
 const title=won?streets[s.stage]:s.boss?(3-s.boss.hp)+' of 3 hits':Math.floor(100*s.x/s.finish)+'% of '+streets[s.stage];
 $('stats').innerHTML=title+'  ·  '+icon('money')+'+'+s.credited+' coins<br>'+s.perfects+' perfect hits · '+s.max+'× best combo<br><small>'+s.points.toLocaleString()+' pts · Best '+best.toLocaleString()+'</small>';
 $('scoreNest').innerHTML=tray(s.stage,s.found)+'<span>'+eggCount(profile.nests[s.stage])+'/5 eggs</span>';
 $('medals').hidden=!won;
 if(!won){
  const tip={loft:'Hop on the yellow mark, then '+tap().toLowerCase()+' again on the hat.',beam:'Short hop, then run under the stripes.',fall:'Hold on the yellow ledges for a longer jump.',wok:'Land on a hat to bounce. Jump higher to go over.',high:'Stay low until the cleaver flies past.',roll:'Wait for the durian, then hop over it.',lid:'Hold through a landing on a blue lid.',boss:'Jump as he charges. Land on his crown.',hot:'Jump over the hot wok.'};
  $('stats').innerHTML+='<br><small>'+(tip[s.cause]||stageTip[s.stage])+'</small>';
 }
 if(won){
   const marks=markStage();
   $('medals').innerHTML=['Finish','3 perfects','All hearts'].map((t,i)=>'<span class="'+(marks&(1<<i)?'earned':'')+'"><b>★</b>'+t+'</span>').join('');
 }
 $('again').textContent=won?(final?'Run again':'Next stage'):s.checkpoint==='boss'?'Retry duel':s.checkpoint?'From checkpoint':'Retry stage';
}
function prepare(index=0,bank,wallCount=0){
 renderDX=renderDY=0;s=level(index,bank,profile.gear);s.credited=0;time=0;f=0;ageEnd=0;shake=0;
 particles=[];tossed=[];labels=[];setPause(false);
 const lesson=wallCount==='bounce',spar=wallCount==='boss'||lesson;
 $('game').classList.toggle('lesson',lesson);
 $('game').classList.toggle('training',!!wallCount&&!spar);
 $('game').classList.toggle('spar',spar);
 $('longWall').hidden=spar;
 $('extras').hidden=!!wallCount;
 $('home').hidden=$('practiceExtras').hidden=!wallCount;
 if(lesson){
   const target=s.chefs.find(q=>q.required);
   s.spar=s.lesson=true;s.x=target.mark-388;s.y=target.y;s.lastFloor=target.p;
   s.finish=target.x+496;s.shield=0;
   s.eggs=s.eggs.filter(q=>q.chef===target.n);s.flag=null;
 }else if(spar){
   s.spar=true;arena(s,()=>{});s.eggs=[];s.shield=0;s.freeze=0;s.state='ready';
 }else if(wallCount){
   const m=s.walls.find(m=>m.count===wallCount);
   s.training=wallCount;s.state='run';s.x=m.right-178;s.y=m.y;
   s.lastFloor=s.roofs[m.i];s.finish=m.bottom+75;s.shield=0;
   s.chefs=[];s.eggs=[];s.rooms=[];s.ceilings=[];s.flag=null;s.pots=[];s.drums=[];
   s.coinsList=s.coinsList.filter(c=>c.x>=s.x-20&&c.x<s.finish);
   s.peppers=s.peppers.filter(c=>c.x>=s.x&&c.x<s.finish);
   s.jumps=s.jumps.filter(j=>j.edge<s.finish);
 }

 $('live').hidden=true;setHUD();prompt();measure();
}
function practice(n=2){prepare(n===2?0:2,undefined,n);$('game').focus({preventScroll:true})}
function lesson(start=false){
 prepare(0,undefined,'bounce');$('game').focus({preventScroll:true});
 if(start){s.state='run';prompt()}
}
$('bouncePractice').onclick=()=>{closePanel();lesson()};
function spar(start=false){
 prepare(4,undefined,'boss');$('game').focus({preventScroll:true});
 if(start){s.state='run';prompt()}
}
$('bossPractice').onclick=()=>{closePanel();spar()};
function backHome(){
 try{const u=new URL(location.href);u.searchParams.delete('practice');history.replaceState(null,'',u)}catch{}
 prepare();$('game').focus({preventScroll:true});
}
$('practice').onclick=()=>{closePanel();practice()};
$('home').onclick=$('backHome').onclick=backHome;
$('longWall').onclick=()=>practice(s.training===2?4:2);
function doAction(){
 initSound();
 if(paused){setPause(false);return}
 if(s.state==='lost'||s.state==='clear'){
  if($('card').hidden)return;
  if(s.lesson){lesson(true);return}
  if(s.spar){spar(true);return}
  if(s.training){practice(s.training);return}
  if(s.state==='lost'){
    const gate=s.checkpoint,atGate=s.saveAt;
    prepare(s.stage,s.bank);
    if(gate&&atGate){
      Object.assign(s,atGate);
      s.credited=s.coins-s.bank.coins;
      s.saveAt=atGate;
      restoreGate(s,gate,effect);measure();prompt();setHUD();
      return;
    }
  }
  else if(s.stage<streets.length-1)prepare(s.stage+1,bankRun(s));
  else prepare();
 }
 const ready=s.state==='ready';
 press(s,effect);
 if(ready)prompt();
}
function doReset(){
 initSound();if(s.lesson){lesson();return}if(s.spar){spar();return}if(s.training){practice(s.training);return}prepare(s.stage,s.bank);$('game').focus({preventScroll:true});
}
// Quiet stretches let the coin arcs do the teaching. Give short contextual
// hints for the first spring, new dangers, and the three-part duel.
function help(){
 const label=$('live'),e=nearest(s),b=s.boss;
 let msg='',style='';
 const nearWall=!s.exitRamp&&s.walls.some(z=>z.right-s.x>31&&z.right-s.x<380);
 const drum=s.drums.find(d=>d.x>s.x&&d.x-s.x<405);
 if(s.wall){
   msg=(s.held&&!s.wall.buffer?'Release and '+tap().toLowerCase():tap()+' anywhere')+' to kick  ·  '+(s.wall.index+1)+' / '+s.wall.m.count;style='gold perfect';
 }else if(s.wallLeap){
   const l=s.wallLeap;
   if(l.index===l.m.count-1)msg='';
   else {
     msg=tap()+' anywhere to kick  ·  '+(l.index+1)+' / '+l.m.count;
     style='gold perfect';
   }
 }
 else if(s.state==='run'&&!s.rewind&&!s.dive&&!b?.recoil){
   const shot=s.shots.find(v=>v.x>s.x-24);
   const gap=s.jumps.find(j=>j.edge-s.x>=-10&&j.edge-s.x<202);
   const hat=s.chefs.find(q=>q.gold&&!q.dead&&q.x>=s.x-54&&q.x-s.x<521);
   const beam=s.ceilings.find(q=>q.l-s.x<405&&q.r>s.x);
   if(b){
     if(b.mode==='brace'){msg='Get ready for the rush'}
     else if(b.charging){
       if(s.ground){msg='Jump now!';style='gold go'}
       else{msg='Land on the crown';style='gold'}
     }else if(b.cue==='high'||shot?.type==='high'){msg='Stay low';style='gold warn'}
     else if(b.cue==='roll'||shot?.type==='roll'&&shot.x>=203){msg='Low throw coming'}
     else if(shot?.type==='roll'&&s.ground){msg='Jump now!';style='gold go'}
   }else if(s.late>0||bounceTarget(s)){
     if(s.prime>0){msg='Ready!';style='gold perfect'}
     else{msg=tap()+' again!';style='gold go'}
   }else if(hat&&s.ground&&hat.mark-s.x<65&&hat.mark-s.x>-38){
     msg='Short hop!';style='gold go'
   }else if(hat&&hat.mark-s.x>=65&&s.ground){
     msg='Hop on the yellow mark'
   }else if(hat&&!s.ground&&hat.x-s.x>16&&hat.x-s.x<282&&s.x>hat.mark-70){
     msg=s.held?'Release for a short hop':tap()+' again on the hat'
   }else if(beam&&beam.l-s.x<260){msg='Stay low';style='gold warn'}
   else if(nearWall){msg=s.early?'Kick ready!':'Wait for the grip'}
   else if(drum){msg='Hold for a high bounce'}
   else if(s.upper&&s.decks.some(q=>q.nest&&q.l>s.x&&q.l-s.x<276&&q.y<s.y)){
     msg='Jump to the next shelf';style='gold'
   }else if(!s.upper&&!incomingHit(s,e)){
     if(shot?.type==='high'&&s.ground){msg='Stay low';style='gold warn'}
     else if(shot?.type==='roll'&&shot.x>s.x){msg=s.ground?'Jump the durian':'Land on fruit to send it back'}
     else if(gap?.crossing&&s.ground){msg='Hold to glide across';style='gold'}
     else if(s.ground&&gap?.alt){msg='Hold for the high route'}
     else if(e?.type==='lid'&&e.x-s.x>45&&!onHighPath(s)){msg='Hold on a blue lid to launch it'}
     else if(s.rush>.18){msg='Chilli Rush!  ×2 coins';style='gold hot'}
   }
 }
 if(label.textContent!==msg)label.textContent=msg;
 if(label.hidden===!!msg)label.hidden=!msg;
 if(label.className!==style)label.className=style;
}
function frame(now){
 let dt=clamp((now-last)/1000,0,.06);last=now;
 if(!document.hidden&&!paused&&$('card').hidden&&!overlay()){
   time+=dt;shake=Math.max(0,shake-65*dt);
   const scale=playSpeed(s);
   f+=dt*scale;
   while(f>=STEP){
      const px=s.x,py=s.y;
      advance(s,STEP,effect);f-=STEP;
      renderDX=px-s.x;renderDY=py-s.y;
      if(abs(renderDX)>30||abs(renderDY)>30)renderDX=renderDY=0;
   }
   renderDX*=1-f/STEP;renderDY*=1-f/STEP;
   if(s.state==='lost'||s.state==='clear'){
    if(s.state==='lost')s.hurtAge+=dt;
    ageEnd+=dt;
    if(ageEnd>(s.state==='lost'?.42:.48))showEnd();
   }
   if(s.state==='run'||s.state==='clear'){
    const pct=s.training?s.pushes/s.training*100:Math.min(100,Math.max(s.x,farX)/s.finish*100);
    $('progress').style.width=pct+'%';heatHUD();
   }
   chase(dt);
   particles=particles.filter(p=>time-p.t<p.l);labels=labels.filter(p=>time-p.t<p.life);tossed=tossed.filter(p=>time-p.t<1.32);
   help();draw();
 }
 requestAnimationFrame(frame);
}
let pointer=null,keyHeld=null,swipeY=null;
$('game').addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||overlay()||e.target.closest('.tools button,.panel,#shop,#routes,#extras,#practiceExtras,#home'))return;
 if(e.target.closest('#card')&&!e.target.closest('#again'))return;
 touch=e.pointerType!=='mouse';e.preventDefault();pointer=e.pointerId;swipeY=e.clientY;
 $('game').focus({preventScroll:true});$('game').setPointerCapture(pointer);doAction();
});
$('game').addEventListener('pointermove',e=>{
 if(pointer!==e.pointerId||swipeY===null||paused||overlay())return;
 if(e.clientY-swipeY>(touch?31:36)){
   dive(s,effect);swipeY=null;
 }
});
function up(e){
 if(e.pointerId===pointer){pointer=null;release(s)}
}
for(const event of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(event,up);
for(const id of ['action','again']){
 $(id).onclick=e=>{if(e.detail===0){doAction();release(s);$('game').focus({preventScroll:true})}};
}
$('reset').onclick=doReset;
$('pause').onclick=()=>{if(s.state==='ready'||s.state==='run')setPause(!paused);$('game').focus({preventScroll:true})};
window.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey)return;
 const key=e.key.toLowerCase();
 if(overlay()){
   if(key==='escape')closePanel();
   return;
 }
 if([' ','arrowup','w','enter','x'].includes(key)){
   if(document.activeElement.tagName==='BUTTON'&&[' ','enter'].includes(key))return;
   e.preventDefault();if(!e.repeat){keyHeld=key;doAction()}
 }else if(!e.repeat){
   if(key==='arrowdown'||key==='s'){e.preventDefault();if(!paused)dive(s,effect)}
   if(key==='r')doReset();
   if(key==='p'||key==='escape')$('pause').click();
   if(key==='m')$('sound').click();
 }
});
window.addEventListener('keyup',e=>{if(e.key.toLowerCase()===keyHeld){keyHeld=null;release(s)}});
window.addEventListener('resize',measure);
document.addEventListener('contextmenu',e=>e.preventDefault());
function onBlur(){pointer=keyHeld=null;release(s);if(s.state==='run'&&!paused)setPause(true)}
window.addEventListener('blur',onBlur);
document.addEventListener('visibilitychange',()=>{if(document.hidden)onBlur()});
const testMode=new URLSearchParams(location.search).get('practice');
if(testMode==='bounce')lesson();else if(testMode==='wall')practice();else if(testMode==='boss')spar();else prepare();
soundLabel();
document.fonts.ready.then(measure);requestAnimationFrame(frame);
