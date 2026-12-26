// Input, clock, sounds and the few screens around the stage.
let paused=false,view=null,sharp=1,last=0,owed=0,ended=0,touch=matchMedia('(pointer:coarse)').matches,stride=0;
const course0=trail(hats);
function resolve(){
 const r=view,dpr=Math.max(.75,sharp*Math.min(devicePixelRatio||1,2.5,Math.sqrt((!world7.renderer||world7.lite?1250000:touch?2900000:6200000)/(r.width*r.height))));
 const w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
}
function measure(){
 const r=canvas.getBoundingClientRect();if(!r.width||!r.height)return;
 view={width:r.width,height:r.height};const ratio=r.width/r.height;
 W=ratio<1?Math.max(630,680*ratio):680*ratio;H=W/ratio;anchor=clamp(W*.27,170,390);Y=H<900?H*.72:H*.62;
 centerCam();resolve();draw();
}
function prepare(){
 s=begin(course0);particles=[];labels=[];tossed=[];shake=ended=owed=0;paused=false;lens.at=undefined;
 $('card').hidden=true;$('title').hidden=$('bottom').hidden=false;$('runUI').hidden=true;$('pause').setAttribute('aria-pressed','false');hud();measure();
}
function hud(){
 $('coins').textContent=s.coins;$('hearts').setAttribute('aria-label',s.hearts+' hearts');
 [...$('hearts').children].forEach((a,i)=>a.classList.toggle('empty',i>=s.hearts));
 [...$('eggs').children].forEach((a,i)=>a.classList.toggle('empty',!(s.found&1<<i)));
}
function label(x,y,label,color=SUN,size=34,life=.55){labels.push({t:time,x,y,label,color,size,life})}
function scatter(x,y,n,kind,speed=1){
 if(reduced)n=Math.ceil(n*.3);
 for(let j=0;j<n;j++){const a=random(0,2*PI),v=speed*random(55,139);particles.push({t:time,l:random(.29,.55),x,y,vx:cos(a)*v,vy:sin(a)*v-71,a,spin:random(-6,6),kind,color:['#ffdf24','#ff533b','#ffffff'][j%3]})}
}
function ring(x,y,n,v){for(let i=0;i<n;i++)particles.push({t:time,l:random(.25,.42),x,y:y-4,vx:(i%2?1:-1)*v*random(.45,1),vy:-random(4,30),a:random(0,6),spin:random(-4,4),kind:'dust'})}
const buzz=ms=>{if(touch&&!reduced)try{navigator.vibrate?.(ms)}catch{}};
// Hats in a row climb a scale, so a long chain sounds like one.
const scale=[1,1.125,1.26,1.5,1.68,2,2.25,2.52];
function effect(kind,b){
 const {x,y}=s;
 if(kind==='start'){$('title').hidden=$('bottom').hidden=true;$('runUI').hidden=false}
 else if(kind==='jump'){play('bounce',.4,1.45);ring(x,y,4,50)}
 else if(kind==='leap'){play('bounce',.75,1.2);scatter(x,y,8,'star',.9)}
 else if(kind==='hop')play('pop',.25,1.5);
 else if(kind==='flap'){play('launch',.2,1.5);scatter(x-10,y-20,5,'feather',.5)}
 else if(kind==='land'){if(b>520)ring(x,y,b>900?8:5,b>900?95:60);if(b>900)play('pop',.18,.7)}
 else if(kind==='grab')scatter(x+s.dir*18,y-28,4,'dust',.4);
 else if(kind==='push'){play('bounce',.55,1.17);scatter(x+b.side*18,y-14,7,'dust',.7)}
 else if(kind==='bump')play('pop',.35,.8);
 else if(kind==='dive')play('launch',.34,1.5);
 else if(kind==='hit'){
   play('hit',.55,1);play('coin',.5,scale[Math.min(s.combo,8)-1]);buzz(8);
   tossed.push({t:time,x:b.x,y:b.y,kind:b.type,finish:'stomp',from:b});scatter(b.x,b.y-50,6,'star',.8);
   if(s.combo>1)label(b.x,b.y-96,'×'+s.combo,s.combo>4?SUN:CREAM,24+Math.min(s.combo,8)*2,.5);hud();
 }
 else if(kind==='coin'){play('coin',.3,1+.04*(s.coins%6));scatter(b.x,b.y,3,'spark',.28);hud()}
 else if(kind==='egg'){play('spice',.85,1.3);scatter(b.x,b.y,14,'star',1);label(b.x,b.y-50,s.found===31?'ALL FIVE!':'EGG!',SUN,34,.8);hud()}
 else if(kind==='hurt'){play('pop',.8,.65);buzz(40);if(!reduced)shake=8;scatter(x,y-34,11,'feather');hud()}
 else if(kind==='clear'){play('launch',.9,.6);play('spice',.9,1);label(s.finish,s.bellFoot-b*TILE,b===8?'TOP! +40':'+'+b*5,SUN,54,1.4);for(let i=0;i<4;i++)scatter(s.finish-60+40*i,y-60,10,'spark',1.6);hud()}
}
function finishCard(){
 const won=s.state==='clear',eggs=s.found.toString(2).split('1').length-1;
 $('result').textContent=won?'Ding!':'Caught!';
 $('stats').textContent=won?`${s.coins} coins · ${eggs}/5 eggs · best chain ×${s.best}`:Math.floor(100*s.x/s.finish)+'% of the way';
 $('again').textContent='Again';$('card').hidden=false;
}
function advance1(dt){
 frameDt=dt;time+=dt;shake*=Math.exp(-dt*9);if(shake<.12)shake=0;
 // The whole game at one speed, unless the old pace is switched on.
 owed+=dt*(mods.rush&&s.state==='run'?1.06+.16*clamp(s.x/s.finish,0,1):1);
 while(owed>=STEP){
   if(owed<2*STEP)remember();
   if(s.state==='run')step(s,STEP,effect);else if(s.state!=='ready')finishing(s,STEP);
   owed-=STEP;
 }
 lip=clamp(lip+s.nudge,-26,26)*Math.exp(-dt*22);s.nudge=0;
 if(s.ground&&s.state==='run'){const n=Math.floor(s.leg/PI);if(n!==stride){stride=n;if(!reduced)particles.push({t:time,l:.26,x:s.x-14,y:s.y-2,vx:-34,vy:-20,a:0,spin:1,kind:'dust'})}}
}
function present(){
 particles=particles.filter(p=>time-p.t<p.l);labels=labels.filter(p=>time-p.t<p.life);tossed=tossed.filter(p=>time-p.t<1.2);
 show(owed/STEP);try{chase(frameDt);draw()}finally{hide()}
}
// Browsers report frame times with a little noise. Snapping them to the
// display's own beat is the difference between smooth and nearly smooth.
let beat=1/60,drift=0;
function even(raw){
 const n=Math.round(raw/beat);
 if(n>=1&&n<=4&&abs(raw-n*beat)<beat*.3){beat=mix(beat,raw/n,.02);drift+=raw-n*beat;const fix=clamp(drift*.05,-.0004,.0004);drift-=fix;return n*beat+fix}
 if(raw<beat*.7&&raw>.003)beat=mix(beat,raw,.08);else if(raw<.03)beat=mix(beat,raw,.03);
 return raw;
}
let slow=0,seen=0;
function tune(dt){
 // Too slow for a while: draw fewer pixels.
 if(++seen<40)return;slow=mix(slow||dt,dt,.05);
 if(slow>.0215&&sharp>.5&&seen%45===0){sharp*=.82;resolve();slow=0}
}
function frame(now){
 const raw=clamp((now-last)/1000,0,.05);last=now;
 if(!document.hidden&&!paused&&$('moves').hidden&&$('card').hidden){
   const dt=even(raw);tune(raw);advance1(dt);
   if(s.state==='lost'||s.state==='clear'){ended+=dt;if(ended>(s.state==='lost'?.9:2.1))finishCard()}
   $('progress').style.width=clamp(100*s.x/s.finish,0,100)+'%';
   present();
 }
 requestAnimationFrame(frame);
}
// ---- Input ----
function down(){
 initSound();
 if(!$('moves').hidden)return;
 if(paused){pause(false);return}
 if(!$('card').hidden){prepare();press(s,effect);return}
 press(s,effect);
}
function pause(on){
 if(s.state!=='run')return;
 paused=on;release(s);$('pause').setAttribute('aria-pressed',String(on));
 if(on){$('result').textContent='Paused';$('stats').textContent='';$('again').textContent='Resume'}$('card').hidden=!on;
}
let finger=null,startY=0,key=null;
$('game').addEventListener('pointerdown',e=>{
 if(e.button||e.target.closest('.tools,#open,#open2,#moves'))return;
 if(e.target.closest('#card')&&!e.target.closest('#again'))return;
 touch=e.pointerType!=='mouse';e.preventDefault();if(finger!==null)release(s);
 finger=e.pointerId;startY=e.clientY;$('game').focus({preventScroll:true});down();
});
$('game').addEventListener('pointermove',e=>{if(finger===e.pointerId&&e.clientY-startY>34){swipe(s,effect);startY=1e9}});
for(const n of ['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerId===finger){finger=null;release(s)}});
addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||!$('moves').hidden)return;const k=e.key.toLowerCase();
 if([' ','arrowup','w','enter','x'].includes(k)){if(document.activeElement.tagName==='BUTTON')return;e.preventDefault();if(!e.repeat){key=k;down()}}
 else if(!e.repeat){if(k==='arrowdown'||k==='s')swipe(s,effect);if(k==='r')prepare();if(k==='p'||k==='escape')pause(!paused);if(k==='m')$('sound').click()}
});
addEventListener('keyup',e=>{if(e.key.toLowerCase()===key){key=null;release(s)}});
for(const id of ['action','again'])$(id).onclick=e=>{if(!e.detail){$('game').focus();down();release(s)}};
$('reset').onclick=()=>{prepare();$('game').focus()};$('pause').onclick=()=>{pause(!paused);$('game').focus()};
addEventListener('resize',measure);document.addEventListener('contextmenu',e=>e.preventDefault());
function away(){finger=key=null;release(s);pause(true)}
addEventListener('blur',away);document.addEventListener('visibilitychange',()=>{if(document.hidden)away()});
// ---- The review ----
const about={
 hop:['Auto-hop','The bird hops chefs and crates by itself.'],
 glide:['Glide','Keep holding to float down slowly.'],
 flap:['Flap','Tap once in midair for a little lift.'],
 slam:['Slam','Swipe down in the air to drop hard.'],
 rush:['Speed-up','The game gets faster as the stage goes on.']
};
try{Object.assign(mods,JSON.parse(localStorage.getItem('flat.moves'))||{})}catch{}
for(const [id,[name,what]] of Object.entries(about)){
 const row=document.createElement('label');row.className='move';row.innerHTML=`<span><strong>${name}</strong>${what}</span><button role="switch" aria-label="${name}"></button>`;
 const b=row.querySelector('button'),set=()=>b.setAttribute('aria-checked',String(!!mods[id]));set();
 b.onclick=e=>{e.preventDefault();mods[id]=!mods[id];set();try{localStorage.setItem('flat.moves',JSON.stringify(mods))}catch{}};
 $('list').append(row);
}
for(const id of ['open','open2'])$(id).onclick=()=>{$('moves').hidden=false};
$('done').onclick=()=>{$('moves').hidden=true;prepare();$('game').focus()};
prepare();soundLabel();document.fonts.ready.then(measure);world7.warm?.();
requestAnimationFrame(t=>{last=t;requestAnimationFrame(frame)});setTimeout(loadSound,250);
