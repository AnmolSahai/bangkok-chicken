let touch=matchMedia('(pointer:coarse)').matches,paused=false,ageEnd=0;
// Presentation clock: eased tempo, impact holds and render resolution.
let tempo=1,hold=0,stride=0,sharp=1,slowFrames=0,frames=0,frameMean=.016;
let last=performance.now(),f=0,titleBottom=0;
const tap=()=>touch?'Tap':'Click';
function diveHint(){return touch?'Swipe down':'Drag down or press ↓'}
let view=null;
// Render resolution only. The layout has not moved, so nothing is read back.
function resolve(){
 const r=view,dpr=Math.max(.75,sharp*Math.min(devicePixelRatio||1,2.5,Math.sqrt((!world7.renderer||world7.lite?1250000:touch?2900000:6200000)/(r.width*r.height))));
 const w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
}
function measure(){
 const r=canvas.getBoundingClientRect();
 if(!r.height||!r.width)return;
 view={width:r.width,height:r.height};
 const ratio=r.width/r.height;
 W=s.boss?Math.max(602,565*ratio):Math.max(637,662*ratio);H=W/ratio;
 anchor=s.boss?W/2-177:clamp(W*.238,120,390);
 Y=Math.min(.71*H,H-130);
 if(H>940)Y=.616*H;
 if(H<640)Y=.73*H;
 titleBottom=($('title').getBoundingClientRect().bottom-r.y)*H/r.height;
 centerCam();
 resolve();draw();
}
function setHUD(){
 if(s.training)return;
 if(!s.spar)deposit();
 $('points').textContent=plain.format(s.points)+' pts';
 $('hearts').setAttribute('aria-label',s.hearts+' hearts');
 [...$('hearts').children].forEach((a,i)=>a.classList.toggle('empty',i>=s.hearts));
 if(!s.spar&&s.points>best){
  best=s.points;saveSoon();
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
 // One notch per district.
 for(const e of $('track').querySelectorAll('.act'))e.remove();
 if(!s.boss&&!s.training)for(const a of s.acts.slice(1)){const e=document.createElement('i');e.className='act';e.style.left=100*a.l/s.finish+'%';$('track').append(e)}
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
function puff(x,y){
 particles.push({t:time,l:random(.22,.34),x,y,vx:random(-46,-22),vy:random(-30,-12),a:random(0,6),spin:random(-3,3),kind:'puff',color:0});
}
// A ring of dust that rolls outward along the roof.
function ring(x,y,n,power){
 if(reduced)n=4;
 for(let i=0;i<n;i++){
   const side=i%2?1:-1,k=random(.45,1);
   particles.push({t:time,l:random(.3,.5),x,y:y-4,vx:side*power*k,vy:-random(4,34),a:random(0,6),spin:random(-4,4),kind:'dust',color:0});
 }
}
const buzz=ms=>{if(touch&&!reduced)try{navigator.vibrate?.(ms)}catch{}};
const stop=t=>{if(!reduced)hold=Math.max(hold,t)};
function effect(type,b){
 switch(type){
  case 'slam':
   ring(s.x,s.y,14,150);play('hit',.5,.7);stop(.035);buzz(14);
   if(!reduced)shake=Math.max(shake,5);break;
  case 'slamjump':
   scatter(s.x,s.y-5,9,'star',.8);ring(s.x,s.y,8,110);play('bounce',.62,1.1);break;
  case 'close':
   label(s.x+18,s.y-118,'CLOSE!',CREAM,27,.5);scatter(s.x,s.y-60,5,'spark',.6);play('pop',.34,1.7);setHUD();break;
  case 'burn':
   scatter(s.x+30,s.y-34,10,'spark',1);play('hit',.5,1.4);setHUD();break;
  case 'bonk':
   scatter(b.x-20,b.y-70,14,'star',1);label(b.x+20,b.y-190,'BONK!',SUN,40,.7);
   play('hit',1,.82);stop(.06);if(!reduced)shake=6;setHUD();break;
  case 'heal':
   label(s.x+7,s.y-140,'+1 HEART',RED,34,.9);setHUD();
   if(!reduced)$('hearts').animate([{transform:'scale(1)'},{transform:'scale(1.22)',offset:.3},{transform:'scale(1)'}],{duration:460,easing:'ease-out'});
   break;
  case 'flow':
   label(s.x+20,s.y-172,b+' CHAIN! +5',SUN,36,.8);play('spice',.6,1+Math.min(.5,b*.03));setHUD();break;
  case 'chainend':break;
  case 'cloth':
   scatter(s.x,s.y-4,b.strong?12:6,'star',b.strong?1.1:.6);ring(s.x,s.y,6,90);play('bounce',.7,b.strong?1.35:1.05);if(b.strong)label(s.x+20,s.y-90,'BOING!',SUN,28,.45);setHUD();break;
  case 'zip':
   scatter(s.x,s.y-66,8,'spark',.7);play('launch',.4,1.7);buzz(8);break;
  case 'unzip':play('pop',.3,1.3);break;
  case 'zipjump':
   scatter(s.x,s.y-60,8,'star',.8);play('bounce',.6,1.3);break;
  case 'creak':play('pop',.22,.6);scatter(b.l+30,b.y,3,'dust',.4);break;
  case 'dash':
   scatter(s.x,s.y-10,10,'spark',1);play('launch',.6,1.25);if(!reduced)shake=Math.max(shake,3);break;
  case 'grab':
   scatter(s.x+b*24,s.y-30,5,'dust',.4);play('pop',.34,1.39);break;
  case 'runup':
   ring(s.x+b*18,s.y,6,60);play('bounce',.4,1.3);break;
  case 'ledge':
   scatter(s.x+s.dir*18,s.y-40,4,'dust',.35);play('pop',.3,1.15);break;
  case 'step':case 'vault':
   play('pop',.2,1.6);break;
  case 'vaultjump':
   learned.vault++;scatter(s.x,s.y-6,8,'star',.75);play('bounce',.6,1.24);setHUD();break;
  case 'slidejump':
   ring(s.x,s.y,7,90);label(s.x+30,s.y-100,'SLIDE JUMP!',CREAM,25,.5);setHUD();break;
  case 'duck':
   scatter(s.x+8,s.y-3,8,'dust',.8);play('launch',.28,1.9);break;
  case 'tackle':
   ring(s.x,s.y,6,70);play('launch',.25,1.4);break;
  case 'turn':
   ring(s.x-10,s.y,5,55);break;
  case 'bump':
   scatter(s.x,s.y-62,5,'dust',.4);play('pop',.4,.8);if(!reduced)shake=Math.max(shake,2);break;
  case 'smash':
   scatter((b.l+b.r)/2,b.y+20,14,'spark',1.1);play('hit',.7,.9);stop(.03);label(b.r,b.y-60,'SMASH!',SUN,27,.45);setHUD();break;
  case 'push':
   scatter(s.x+b.side*23,s.y-21,8,'dust',.65);
   learned.kick++;if(b.fast){label(s.x-b.side*48,s.y-111,'+1',SUN,26,.4);setHUD()}
   play('bounce',.58,1.17);break;
  case 'drum':
   b.z.strike=time;scatter(s.x,s.y,11,'spark',.86);
   play('bounce',.76,b.strong?1.39:.9);stop(.03);if(!reduced&&b.strong)shake=3;setHUD();break;
  case 'miss':
    scatter(s.x,s.y-34,8,'feather');play('pop',.5,.88);break;
  case 'spring':
    scatter(s.x,s.y,12,'star',1.5);play('bounce',.79,1.29);
    label(s.x-10,s.y-65,'SKY HIGH!',SUN,29,.54);setHUD();break;
  case 'flutter':
   scatter(s.x-10,s.y-21,6,'feather',.48);play('launch',.21,1.45);break;
  case 'twirl':
   scatter(s.x-6,s.y-25,3,'feather',.36);play('launch',.13,1.75);break;
  case 'strike':
   scatter(s.x,s.y-20,5,'star',.5);play('launch',.24,1.6);break;
  case 'toss':
   play('launch',.26,.94);scatter(b.x-32,b.y-54,4,'dust',.28);break;
  case 'charge':
   scatter(b.x,b.y-7,9,'dust',.86);play('launch',.53,.75);break;
  case 'skid':
   scatter(b.x+9,b.y-7,11,'dust',.65);break;
  case 'jump':
   hops++;play('bounce',.42,1.45);scatter(s.x,s.y-5,5,'dust',.37);break;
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
  case 'land':ring(s.x,s.y,rigOf(s).vy>420?8:5,rigOf(s).vy>420?95:62);break;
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
    if(b.dead)tossed.push({t:time,x:b.x,y:b.y,kind:b.type,finish:b.finisher,from:b,gold:b.gold});
    scatter(b.x,b.y-37,7,'star',.76);scatter(b.x,b.y-33,9,'spark',.95);scatter(b.x,b.y-42,4,'feather');
    if(!reduced)shake=b.type==='boss'?8:3.4;
    stop(b.type==='boss'?b.hp?.09:.2:b.perfect?.055:.035);buzz(b.type==='boss'?30:10);
    const name={rise:'SPRING!',spin:'RICOCHET!',launch:'LID FLIP!',return:'RETURN!',dive:'DIVE!',slam:'SLAM!',rush:'SMASH!',tackle:'SLIDE!',stomp:b.perfect?'PERFECT!':'BOUNCE!'}[b.finisher];
    if(b.type==='boss')label(b.x+124,b.y-152,b.hp?(3-b.hp)+' / 3':'K.O.!',SUN,41,.69);
    else if(name&&!b.gold)label(b.x-55,b.y-102,(s.combo>1?s.combo+'× ':'')+name,b.perfect?SUN:CREAM,27,.43);
    play('hit',.92,random(.93,1.07));break;
  case 'hurt':
    relearn(b);if(!reduced)shake=9;
    stop(.07);buzz(40);
    if(!reduced)$('hearts').animate([{transform:'scale(1)'},{transform:'scale(1.19)',filter:'brightness(2.8)',offset:.24},{transform:'scale(1)'}],{duration:430});
    scatter(s.x,s.y-38,11,'feather');play('pop',.75,.65);setHUD();
    label(s.x+7,s.y-163,'−1 HEART',RED,34,.83);break;
  case 'clear':
   setHUD();play('coin',.7,1.5);
   for(let i=0;i<5;i++)scatter(s.x+65*i-75,s.y-90,13,'spark',1.68);
   break;
 }
}
// The chain only appears once there is something to protect.
let lastChain=-1;
function chainHUD(){
 const el=$('chain'),n=s.boss?0:s.combo,on=n>1&&s.state==='run';
 el.classList.toggle('off',!on);
 if(on)el.lastElementChild.style.transform='scaleX('+clamp(s.chain/CHAIN,0,1).toFixed(3)+')';
 if(n===lastChain)return;
 if(on){
   el.firstElementChild.textContent=n;el.classList.toggle('hot',flowTier(s)>=2);
   if(n>lastChain&&!reduced)el.firstElementChild.animate([{transform:'scale(1.55) rotate(-7deg)'},{transform:'none'}],{duration:220,easing:'cubic-bezier(.2,1.6,.4,1)'});
 }
 lastChain=n;
}
// Open the scene from the bird's position. Input is live from the first frame.
function iris(){
 if(reduced)return;
 const el=$('iris'),[x,y]=world7.project(s.x,-s.y+38);
 el.style.setProperty('--ix',clamp(100*x/W,5,95)+'%');el.style.setProperty('--iy',clamp(100*y/H,10,90)+'%');
 el.style.display='block';
 el.animate([{width:'0',height:'0'},{width:'15vmin',height:'15vmin',offset:.3,easing:'cubic-bezier(.6,0,.75,.4)'},{width:'260vmax',height:'260vmax'}],{duration:620,easing:'ease-out'}).onfinish=()=>el.style.display='none';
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
 $('result').textContent=won?'Over the top!':'Wall practice';
 $('stats').innerHTML=won?s.pushes+' kicks · '+s.quick+' of them quick<br><small>A kick right after contact becomes a somersault and pays a coin.</small>':'Any wall works. '+tap()+' while sliding to kick away from it.<br>Reach a ledge and the bird pulls itself up.';
 $('again').textContent=won?'Try again':'Resume';
 $('longWall').textContent=s.training===2?'Try the tall one':'Try the short one';
 $('card').hidden=false;
}
function setPause(value){
 paused=value;if(value)flushSave();
 $('pause').setAttribute('aria-pressed',String(value));$('pause').setAttribute('aria-label',value?'Resume':'Pause');
 $('pause').title=(value?'Resume':'Pause')+' (P)';
 if(!value){$('card').hidden=true;return}
 release(s);
 if(s.training){trainingPanel(false);return}
 if(s.spar){sparPanel(true);return}
 $('result').textContent='Paused';$('scoreNest').innerHTML=tray(s.stage,s.found);
 $('stats').innerHTML='<b>'+streets[s.stage]+'</b><br>'+(s.stage===4&&!s.boss?'Reach the palace, then fight the head chef.':stageTip[s.stage])+'<br><small>The bird hops small things by itself. '+tap()+' as it does to spring off them.<br>'+ (s.boss?'Stay low for cleavers. Jump when he rushes.':''+diveHint()+' to dive. On the ground the same move is a slide tackle.')+'</small>';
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
 flushSave();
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
  const tip={loft:'Hop on the yellow mark, then '+tap().toLowerCase()+' again on the hat.',fall:'Slipped? '+tap()+' against the side of a building to kick back up.',wok:'Stay grounded and the bird vaults chefs. Or land on a hat.',rider:'Run under a flying wok, or land on the hat.',steam:'Hop the grate while it burns.',high:'Stay low until the cleaver flies past.',roll:'Wait for the durian, then hop over it.',lid:'Hold through a landing on a blue lid.',spike:'Never land on a durian helmet. Jump right over, or slide into him.',dog:'Dogs wake up and charge. Jump early, or land on their backs.',monkey:'Watch the bounce. Run under a monkey while it is up.',crow:'Birds hold their height. Stay low, or land on one for a boost.',croc:'Wait for the jaws to drop, or bounce off the snout.',lion:'The ghost dancers take two hits. Their back is a great springboard.',zap:'Stay on the ground while the wire is live.',boss:'Jump as he charges. Land on his crown.',hot:'Jump over the hot wok.'};
  $('stats').innerHTML+='<br><small>'+(tip[s.cause]||stageTip[s.stage])+'</small>';
 }
 if(won){
   const marks=markStage();
   $('medals').innerHTML=['Finish','3 perfects','All hearts'].map((t,i)=>'<span class="'+(marks&(1<<i)?'earned':'')+'"><b>★</b>'+t+'</span>').join('');
 }
 $('again').textContent=won?(final?'Run again':'Next stage'):s.checkpoint==='boss'?'Retry duel':s.checkpoint?'From checkpoint':'Retry stage';
}
// Practice keeps the street but none of its moving parts.
function bare(s){
 s.ribbons=[];s.zips=[];s.gusts=[];s.zaps=[];s.belts=[];s.floors=[];s.splits=[];s.ceilings=s.ceilings.filter(c=>!c.role);s.blocks=s.blocks.filter(b=>!b.stair);s.decks=s.decks.filter(d=>!d.gad&&!d.floor);
}
function prepare(index=0,bank,wallCount=0){
 banner={k:-1,t:-9};coach=null;coachRest=0;
 track.length=0;lip=0;tempo=1;hold=0;s=level(index,bank,profile.gear);s.credited=0;time=0;f=0;ageEnd=0;shake=0;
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
   bare(s);s.vents=[];s.blocks=s.blocks.filter(b=>b.kind==='sign');s.ceilings=s.ceilings.filter(b=>!b.low);
   for(const e of s.chefs)if(e!==target)e.dead=true;
   solids(s);
 }else if(spar){
   s.spar=true;arena(s,()=>{});s.eggs=[];s.shield=0;s.freeze=0;s.state='ready';
 }else if(wallCount){
   const m=s.walls.find(m=>!!m.tall===(wallCount===4));
   s.training=wallCount;s.state='run';s.x=m.left-150;s.y=m.y;
   s.lastFloor=s.roofs[m.i];s.finish=m.bottom+75;s.shield=0;
   bare(s);s.chefs=[];s.eggs=[];s.rooms=[];s.ceilings=[];s.flag=null;s.pots=[];s.drums=[];s.vents=[];
   s.blocks=s.blocks.filter(b=>b.kind==='column'&&b.p===m.face.p);solids(s);
   s.coinsList=s.coinsList.filter(c=>c.x>=s.x-20&&c.x<s.finish);
   s.peppers=s.peppers.filter(c=>c.x>=s.x&&c.x<s.finish);
   s.jumps=s.jumps.filter(j=>j.edge<s.finish);
 }

 $('live').hidden=true;setHUD();prompt();measure();warmUp();
}
// Look at the whole stage before it starts. Each district is drawn once behind
// the title, one a frame, so its scenery, code and buffers are ready long
// before the bird gets there. The real frame is drawn over it straight after.
let ahead=[];
function warmUp(){
 ahead=s.boss||s.training?[]:[...s.acts.slice(1).map(a=>a.l+W*.5),...s.rooms.map(r=>r.l+W*.3),...s.walls.map(m=>m.left),
   // Each kind of split level once, then the first street the bird will see.
   ...s.splits.filter((q,i,all)=>all.findIndex(p=>p.theme===q.theme)===i).map(q=>q.l+W*.4),...[900,600,300].map(x=>s.x+x)];
}
function warm(){
 const at=ahead.pop(),keep=[s.x,s.y,viewX,cameraY,farX,cameraDepth,startCam,climbCam,punch],eye={...lens};
 s.x=at;s.y=(s.roofs.find(p=>p.r>at)||s.lastFloor).y;
 try{centerCam();draw()}finally{
   [s.x,s.y,viewX,cameraY,farX,cameraDepth,startCam,climbCam,punch]=keep;
   for(const k in lens)delete lens[k];
   Object.assign(lens,eye);
 }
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
 learn();
 initSound();
 let retry=false;
 if(paused){setPause(false);return}
 if(s.state==='lost'||s.state==='clear'){
  if($('card').hidden)return;
  if(s.lesson){lesson(true);return}
  if(s.spar){spar(true);return}
  if(s.training){practice(s.training);return}
  if(s.state==='lost'){
    retry=true;
    const gate=s.checkpoint,atGate=s.saveAt;
    prepare(s.stage,s.bank);
    if(gate&&atGate){
      Object.assign(s,atGate);
      s.credited=s.coins-s.bank.coins;
      s.saveAt=atGate;
      restoreGate(s,gate,effect);measure();prompt();setHUD();iris();
      return;
    }
  }
  else if(s.stage<streets.length-1){prepare(s.stage+1,bankRun(s));iris();return}
  else{prepare();iris();return}
 }
 if(retry)iris();
 const ready=s.state==='ready';
 press(s,effect);
 if(ready)prompt();
}
function doReset(){
 initSound();if(s.lesson){lesson();return}if(s.spar){spar();return}if(s.training){practice(s.training);return}prepare(s.stage,s.bank);$('game').focus({preventScroll:true});
}
// Quiet stretches let the coin arcs do the teaching. Give short contextual
// hints for the first spring, new dangers, and the three-part duel.
// Hints for contact moves show only until the player has done each a few times.
const learned={kick:0,vault:0,spike:0};
function help(){
 const label=$('live'),e=nearest(s),b=s.boss;
 let msg='',style='';
 const drum=s.drums.find(d=>d.x>s.x&&d.x-s.x<405);
 if(s.wall){
   if(learned.kick<4&&s.wall.wait>.25){msg=tap()+(s.wall.low?' to run up the wall':' to kick off the wall');style='gold go'}
 }else if(s.vault){
   if(learned.vault<4&&s.vault.e){msg=tap()+' now to spring off';style='gold go'}
 }
 else if(s.state==='run'&&!s.rewind&&!s.dive&&!b?.recoil){
   const shot=s.shots.find(v=>v.x>s.x-24);
   const gap=s.jumps.find(j=>j.edge-s.x>=-10&&j.edge-s.x<202);
   const hat=s.chefs.find(q=>q.gold&&!q.dead&&q.x>=s.x-54&&q.x-s.x<521);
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
   }else if(drum){msg='Hold for a high bounce'}
   else if(s.upper&&s.decks.some(q=>q.nest&&q.l>s.x&&q.l-s.x<276&&q.y<s.y)){
     msg='Jump to the next shelf';style='gold'
   }else if(!s.upper&&!incomingHit(s,e)){
     if(shot?.type==='high'&&s.ground){msg='Stay low';style='gold warn'}
     else if(shot?.type==='roll'&&shot.x>s.x){msg=s.ground?'Jump the durian':'Land on fruit to send it back'}
     else if(s.gusts.some(q=>s.x>q.l-150&&s.x<q.r)&&!s.held){msg='Hold to ride the wind';style='gold'}
     else if(e?.type==='spike'&&e.x-s.x>0&&e.x-s.x<330&&(e.n===learned.last||learned.spike<3)){if(e.n!==learned.last){learned.last=e.n;learned.spike++}msg=s.ground?'Jump right over the spikes':'Clear the spikes';style='gold warn'}
     else if(s.zaps.some(q=>q.l-s.x<190&&q.r>s.x&&ventHeat(s,q)>0)){msg='Stay low';style='gold warn'}
     else if(gap?.via==='cloth'&&s.ground){msg='Hold as you land to bounce higher';style='gold'}
     else if(gap?.via==='zip'){msg='Jump for the line';style='gold'}
     else if(gap?.crossing&&s.ground){msg='Hold to glide across';style='gold'}
     else if(s.ground&&gap?.alt){msg='Hold for the high route'}
     else if(e?.type==='lid'&&e.x-s.x>45&&!onHighPath(s)){msg='Hold on a blue lid to launch it'}
     else if(s.rush>.18){msg='Chilli Rush!  Smash through chefs';style='gold hot'}
   }
 }
 if(coach){msg=coach.msg;style='gold coach'}
 if(label.textContent!==msg){
   label.textContent=msg;
   if(msg&&!reduced)label.animate([{scale:.9,opacity:.3},{scale:1,opacity:1}],{duration:130,easing:'ease-out'});
 }
 if(label.hidden===!!msg)label.hidden=!msg;
 if(label.className!==style)label.className=style;
}
// Hold a steady frame rate by trading resolution for it. If a step down buys
// nothing the display itself is slow (battery saver, a throttled tab), so
// the sharper picture comes back and stays.
let slideDust=0;
// ---- Coach ----
// The first times a move matters the world all but stops, names the button and
// waits for it. Nothing about the move itself changes.
const coachKey='bangkok.coach.1',TIMES={jump:3,cross:2,mark:1,hat:2,vault:2,leap:1,climb:2,kick:4,spike:2,pot:1,vent:1,cloth:1,zip:1,gust:1,high:1,split:4};
let taught={},coach=null,coachRest=0;
try{taught=JSON.parse(localStorage.getItem(coachKey))||{}}catch{}
function moment(){
 if(s.held||s.freeze>0||s.rewind>0||s.dive||s.zip||s.mantle)return;
 const v=s.speed,T=tap().toUpperCase();
 if(s.wall)return s.wall.low?s.wall.wait>.05&&['climb',T+' to run up the wall']:s.wall.wait>.09&&['kick',T+' to kick off the wall'];
 if(s.vault)return s.vault.e&&!s.vault.e.gold&&s.vault.u>.42&&s.vault.u<.75&&['vault',T+' to spring off the hat'];
 if(!s.ground){
   const hat=bounceTarget(s);
   if(hat&&s.vy>0&&hat.y-72-s.y<46)return ['hat',T+' as you land on the gold hat'];
   if(s.vy>40&&s.decks.some(d=>d.gad==='cloth'&&s.x>d.l&&s.x<d.r&&d.y-s.y>0&&d.y-s.y<30))return ['cloth','HOLD to bounce sky high'];
   if(s.gusts.length&&gustAt(s))return ['gust','HOLD to ride the wind'];
   return;
 }
 const bar=s.duck>0&&s.ceilings.find(c=>c.low&&s.x>c.l&&s.x<c.r&&s.x>c.r-46);
 if(bar)return ['leap',T+' to leap out of the slide'];
 if(s.duck>0)return;
 const hat=s.chefs.find(e=>e.gold&&!e.dead&&abs(e.mark-s.x)<9);
 if(hat)return ['mark',T+' on the yellow mark'];
 const thorn=s.chefs.find(e=>e.type==='spike'&&!e.dead&&abs(e.y-s.y)<4&&e.x-s.x<.46*v&&e.x-s.x>.36*v);
 if(thorn)return ['spike',T+' to jump the spikes. Never land on them'];
 const soon=q=>abs(q.p.y-s.y)<6&&q.x-s.x<.46*v&&q.x-s.x>.36*v;
 if(s.pots.some(soon))return ['pot',T+' to jump the hot wok'];
 if(s.vents.some(soon))return ['vent',T+' to jump the steam'];
 const fork=s.splits.find(q=>q.l-s.x>0&&q.l-s.x<96&&abs(s.y-q.y)<6);
 if(fork)return ['split','HOLD for the top. '+(fork.low===null?'Run on to stay low':T+' to stay level. Wait to drop down')];
 const j=s.jumps.find(j=>s.x<j.edge-8&&j.edge-s.x<120);
 if(!j||j.launch||['rope','dragon','planks','levels'].includes(j.via)||abs(s.y-j.y)>6)return;
 const left=j.edge-s.x;
 if(j.via==='zip')return left<70&&['zip',T+' to catch the line'];
 if(j.via)return left<34&&['cross',j.via==='cloth'?T+' to jump onto the awning':T+' to jump across'];
 return j.high?left<62&&['high','HOLD to jump higher and glide']:left<80&&['jump',taught.jump===1?'HOLD to jump higher and farther':T+' to jump the gap'];
}
function coaching(dt){
 coachRest-=dt;
 if(coach){
   coach.t+=dt;
   // Someone who only wants to watch is never stuck.
   if(coach.t>4||s.state!=='run'){coach=null;coachRest=1.2}
   return;
 }
 if(coachRest>0||s.state!=='run'||s.boss||s.spar||s.training)return;
 const m=moment();
 if(m&&(taught[m[0]]||0)<TIMES[m[0]])coach={id:m[0],msg:m[1],t:0};
}
// A little meter beside the bird shows how the hold turns into height. It
// goes away once the player has had enough jumps to feel it.
let hops=0,meter=0;
function holdMeter(dt){
 const on=s.state==='run'&&!s.boss&&hops<=14&&!s.ground&&!s.wall&&!s.vault&&s.hopY!==null&&s.airTime<.62;
 meter=mix(meter,on?1:0,1-Math.exp(-dt*(on?30:9)));
}
function drawMeter(D){
 if(meter<.03||s.hopY===null)return;
 const [x,y]=D.project(s.x-46,-s.y+38),h=62,w=13,fill=clamp((s.hopY-s.y)/222,.04,1);
 g.save();g.globalAlpha=meter;g.lineJoin='round';
 g.fillStyle='#fffbe6';g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,6);g.stroke();g.fill();
 g.fillStyle=s.held?'#ff6a2c':'#ffc72b';g.beginPath();g.roundRect(x-w/2+2,y+h/2-2-(h-4)*fill,w-4,(h-4)*fill,4);g.fill();
 g.restore();
}
// Whatever just went wrong is worth showing again.
function relearn(cause){
 const id=cause==='fall'?s.jumps.find(j=>s.x>j.edge-60&&s.x<j.land.l+60)?.via?'cross':'jump':{spike:'spike',hot:'pot',steam:'vent'}[cause];
 if(!id||!taught[id])return;
 taught[id]--;coach=null;try{localStorage.setItem(coachKey,JSON.stringify(taught))}catch{}
}
function learn(){
 if(!coach||coach.t<.12)return;
 taught[coach.id]=(taught[coach.id]||0)+1;coach=null;coachRest=.5;tempo=.75;
 try{localStorage.setItem(coachKey,JSON.stringify(taught))}catch{}
}
function renderGuide(){
 const T=tap();
 $('moves').innerHTML=[
  [T,'Small jump','Enough for most gaps. '+T+' again in the air to flap.'],
  ['Hold','Jump higher','The longer you hold, the higher. Keep holding to glide.'],
  ['Hold, '+T.toLowerCase()+' or wait','Pick your floor','Where the street splits, hold to jump to the walkway, '+T.toLowerCase()+' to stay on the street, or do nothing and drop downstairs. Every way leads on.'],
  [T+' on a hat','Spring off',T+' above a chef to land on the hat and bounce. Hold to bounce higher. Gold hats go highest.'],
  [T+' on a wall','Climb','Run up it, then '+T.toLowerCase()+' again to kick off.'],
  [touch?'Swipe down':'Press ↓','Slam or tackle','In the air it slams. On the ground it is a slide that knocks chefs over.'],
  ['Automatic','Hop and slide','The chicken hops crates and slides under signs. '+T+' at the end of a slide to leap out.'],
  ['Avoid','Spikes, steam and live wires','Jump the green spiky helmets. Never land on them.']
 ].map(([k,n,d])=>'<div class="move"><b>'+k+'</b><div><strong>'+n+'</strong>'+d+'</div></div>').join('');
}
let trial=0,settled=false;
// Start from what suited this device last time, for a few days.
const sharpKey='bangkok.sharp.1';
try{const [v,at]=(localStorage.getItem(sharpKey)||'').split(' ').map(Number);if(v>=.4&&v<1&&Date.now()-at<3*864e5)sharp=v}catch{}
function tune(dt){
 if(settled||dt>=.06)return;
 // Changing resolution costs a frame. On a run it waits for the freeze of an
 // impact, where nobody can tell, unless none comes for a while.
 const wait=s.state==='run'&&hold<=0;
 if(ahead.length)return;
 frameMean=mix(frameMean,dt,.06);
 if(++frames<60)return;
 if(trial){
   if(frameMean>trial*.9){sharp/=.8;settled=true;resolve()}
   try{localStorage.setItem(sharpKey,sharp+' '+Date.now())}catch{}
   trial=0;frames=0;return;
 }
 slowFrames=frameMean>.0215?slowFrames+1:0;
 if(slowFrames<(wait?150:30))return;
 if(sharp<.5){settled=true;return}
 trial=frameMean;sharp*=.8;slowFrames=frames=0;resolve();
}
// Advance everything by one slice of presentation time.
function play1(dt){
 frameDt=dt;time+=dt;
 shake*=Math.exp(-dt*9);if(shake<.12)shake=0;
 f+=dt;
 while(f>=STEP){
   if(f<2*STEP)remember();
   if(s.state==='run')advance(s,STEP,effect);else outro(s,STEP);
   f-=STEP;
 }
 // Claws scrape on the way down a wall.
 if(s.wall&&!s.wall.low&&s.vy>30&&!reduced&&random(0,1)<dt*26)puff(s.wall.x+s.wall.side*22,s.y-14);
 // A slide throws up dust and sparks from under the feet.
 if(s.duck>0&&s.ground&&!reduced&&(slideDust+=dt)>.035){slideDust=0;puff(s.x+random(-6,20),s.y-2);if(random(0,1)<.5)scatter(s.x+16,s.y-3,1,'spark',.35)}
 // Small corrections at a landing are absorbed over a few frames.
 lip=clamp(lip+(s.nudge||0),-24,24)*Math.exp(-dt*20);s.nudge=0;
 if(s.ground&&s.state==='run'&&!s.wall&&!s.duck){
   const n=Math.floor(s.leg/PI);
   if(n!==stride){stride=n;if(!reduced&&time>.3)puff(s.x-14,s.y-2)}
 }
}
function present(){
 particles=particles.filter(p=>time-p.t<p.l);labels=labels.filter(p=>time-p.t<p.life);tossed=tossed.filter(p=>time-p.t<1.32);
 show(f/STEP);
 try{chase(frameDt);help();draw()}finally{hide()}
}
function frame(now){
 let dt=clamp((now-last)/1000,0,.06);last=now;
 if(!document.hidden&&!paused&&$('card').hidden&&!overlay()){
   if(s.state==='ready'&&ahead.length)warm();
   tune(dt);
   const ko=s.state==='clear'&&s.boss&&ageEnd<.75;
   tempo=mix(tempo,ko?.3:playSpeed(s),1-Math.exp(-dt*13));
   coaching(dt);holdMeter(dt);
   const step=dt*(coach?.015:hold>0?.04:tempo);hold=Math.max(0,hold-dt);
   play1(step);
   if(s.state==='lost'||s.state==='clear'){
    if(s.state==='lost')s.hurtAge+=dt;
    ageEnd+=dt;
    if(ageEnd>(s.state==='lost'?.8:s.boss?1.9:s.training||s.lesson?.6:1.35))showEnd();
   }
   if(s.state==='run'||s.state==='clear'){
    const pct=s.training?100*clamp(1-(s.finish-s.x)/900,0,1):Math.min(100,Math.max(s.x,farX)/s.finish*100);
    $('progress').style.width=pct+'%';heatHUD();chainHUD();
   }
   present();
 }
 requestAnimationFrame(frame);
}
let pointer=null,keyHeld=null,swipeY=null;
$('game').addEventListener('pointerdown',e=>{
 if(e.button!==0||overlay()||e.target.closest('.tools button,.panel,#shop,#routes,#extras,#practiceExtras,#home,#how'))return;
 if(e.target.closest('#card')&&!e.target.closest('#again'))return;
 touch=e.pointerType!=='mouse';e.preventDefault();
 // A second thumb counts as a fresh tap even if the first has not lifted.
 if(pointer!==null)release(s);
 pointer=e.pointerId;swipeY=e.clientY;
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
$('reteach').onclick=()=>{taught={};hops=0;try{localStorage.removeItem(coachKey)}catch{}closePanel()};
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
document.addEventListener('visibilitychange',()=>{if(document.hidden){onBlur();flushSave()}});
window.addEventListener('pagehide',flushSave);
const testMode=new URLSearchParams(location.search).get('practice');
if(testMode==='bounce')lesson();else if(testMode==='wall')practice();else if(testMode==='boss')spar();else prepare();
soundLabel();
document.fonts.ready.then(measure);world7.warm?.();requestAnimationFrame(frame);
// Idle time never comes while the title is animating, so just let it paint first.
setTimeout(loadSound,250);
