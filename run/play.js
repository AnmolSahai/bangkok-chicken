// Input, clock, sounds and the few screens around the stage.
let paused=false,view=null,sharp=1,last=0,owed=0,ended=0,touch=matchMedia('(pointer:coarse)').matches,stride=0;
// The ideal run of each level is played once to lay its coins. The first is
// needed at once, the rest are done while the title is up.
const courses=[],half=[];
function plan(n,until=Infinity){
 if(courses[n])return courses[n];
 const work=half[n]??=laying(n);let r;do r=work.next();while(!r.done&&performance.now()<until);
 if(r.done)courses[n]=r.value;return courses[n];
}
// A few milliseconds at a time, and never during a run.
function prepareAhead(){
 const n=levels.findIndex((_,i)=>!courses[i]);if(n<0)return;
 if(s.state==='ready')plan(n,performance.now()+5);setTimeout(prepareAhead,25);
}
let now=0,done={};
const saveKey='flat.levels.1';
try{done=JSON.parse(localStorage.getItem(saveKey))||{};now=clamp(done.last|0,0,levels.length-1)}catch{}
const keep=()=>{done.last=now;try{localStorage.setItem(saveKey,JSON.stringify(done))}catch{}};
const count=n=>(n||0).toString(2).split('1').length-1;
function resolve(){
 const r=view,dpr=Math.max(.5,sharp*Math.min(devicePixelRatio||1,2.5,Math.sqrt((world7.budget||1250000)/(r.width*r.height))));
 const w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 world7.resize?.(w,h);
}
function measure(){
 const r=canvas.getBoundingClientRect();if(!r.width||!r.height)return;
 view={width:r.width,height:r.height};const ratio=r.width/r.height;
 W=ratio<1?Math.max(630,680*ratio):680*ratio;H=W/ratio;anchor=clamp(W*.27,170,390);Y=H<900?H*.72:H*.62;
 centerCam();resolve();draw();
}
// Past the flag, a lost run starts again from there with what it had.
let kept=null;
function prepare(from=null){
 s=begin(plan(now),now);if(from){Object.assign(s,{x:from.x,y:from.y,coins:from.coins,found:from.found,safe:{x:from.x,y:from.y}});for(const f of s.flags)f.done=f.x<=s.x+1;nearby(s);for(const e of s.eggs)if(s.found>>e.i&1)e.taken=true}else kept=null;
 particles=[];labels=[];tossed=[];shake=ended=owed=0;paused=false;lens.at=undefined;
 $('card').hidden=true;$('title').hidden=$('bottom').hidden=!!from;$('runUI').hidden=!from;$('pause').setAttribute('aria-pressed','false');$('name').textContent=levels[now].name;$('stage').textContent=(now+1)+'  '+levels[now].name;picker();hud();measure();
}
// Five doors. All of them open, each showing the eggs found so far.
function picker(){
 $('levels').innerHTML=levels.map((l,i)=>`<button data-n="${i}" aria-pressed="${i===now}" aria-label="Level ${i+1}, ${l.name}, ${count(done[i]?.eggs)} of 5 eggs"><b>${i+1}</b><i>${[0,1,2,3,4].map(e=>`<u class="${done[i]?.eggs>>e&1?'on':''}"></u>`).join('')}</i></button>`).join('');
}
function choose(n){now=n;keep();prepare()}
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
 else if(kind==='hop')play('pop',.22,1.5);
 else if(kind==='step')ring(x,y,3,40);
 else if(kind==='boing'){play('bounce',.8,b?1.05:.85);ring(x,y,6,90);if(b)scatter(x,y,9,'star',1)}
 else if(kind==='lucky'){play('coin',.6,1.3);play('pop',.3,1.2);for(let i=0;i<2;i++)scatter((b.l+b.r)/2,b.y-20,5,'spark',1);label((b.l+b.r)/2,b.y-34,'+5',SUN,30,.5);hud()}
 else if(kind==='rocket'){play('launch',.95,1);scatter(x,y,16,'spark',1.6);ring(x,y,8,110);buzz(20);if(!reduced)shake=6}
 else if(kind==='zip'){play('launch',.35,1.8);scatter(x,y-60,6,'spark',.6)}
 else if(kind==='unzip')play('pop',.25,1.3);
 else if(kind==='flip')play('pop',.4,s.flip?1.9:1.5);
 else if(kind==='ride')play('launch',.3,.8);
 else if(kind==='guard'){play('hit',.8,.9);buzz(16);if(!reduced)shake=4;scatter(b.x,b.y-90,10,'star',1);label(b.x,b.y-150,(3-b.hp)+' / 3',SUN,38,.7)}
 else if(kind==='creak')play('pop',.16,.6);
 else if(kind==='flag'){kept={x:b.x,y:b.y,coins:s.coins,found:s.found};play('spice',.8,1.2);label(b.x+50,b.y-190,'CHECKPOINT',CREAM,32,.9);hud()}
 else if(kind==='flap'){play('launch',.2,1.5);scatter(x-10,y-20,5,'feather',.5)}
 else if(kind==='land'){if(b>520)ring(x,y,b>900?8:5,b>900?95:60);if(b>900)play('pop',.18,.7)}
 else if(kind==='grab')scatter(x+s.dir*18,y-28,4,'dust',.4);
 else if(kind==='push'){play('bounce',.55,1.17);scatter(x+b.side*18,y-14,7,'dust',.7)}
 else if(kind==='bump')play('pop',.35,.8);
 else if(kind==='hit'){
   play('hit',.55,1);play('coin',.5,scale[Math.min(s.combo,8)-1]);buzz(8);
   tossed.push({t:time,x:b.x,y:b.y,kind:b.type,finish:'stomp',from:b});scatter(b.x,b.y-50,6,'star',.8);
   if(b.type==='boss'){play('launch',.8,.7);if(!reduced)shake=7;s.coins+=20;label(b.x,b.y-150,'K.O.! +20',SUN,44,.9)}
   else if(s.combo>1)label(b.x,b.y-96,'×'+s.combo,s.combo>4?SUN:CREAM,24+Math.min(s.combo,8)*2,.5);hud();
 }
 else if(kind==='coin'){play('coin',.3,1+.04*(s.coins%6));scatter(b.x,b.y,3,'spark',.28);hud()}
 else if(kind==='egg'){play('spice',.85,1.3);scatter(b.x,b.y,14,'star',1);label(b.x,b.y-50,s.found===31?'ALL FIVE!':'EGG!',SUN,34,.8);hud()}
 else if(kind==='hurt'){play('pop',.8,.65);buzz(40);if(!reduced)shake=8;scatter(x,y-34,11,'feather');hud()}
 else if(kind==='clear'){play('launch',.9,.6);play('spice',.9,1);label(s.finish,s.bellFoot-b*TILE,b===8?'TOP! +40':'+'+b*5,SUN,54,1.4);for(let i=0;i<4;i++)scatter(s.finish-60+40*i,y-60,10,'spark',1.6);hud()}
}
function finishCard(){
 const won=s.state==='clear',eggs=count(s.found),more=now<levels.length-1;
 if(won){const d=done[now]||{};done[now]={eggs:(d.eggs||0)|s.found,coins:Math.max(d.coins||0,s.coins)};keep()}
 $('result').textContent=won?more?'Ding!':'You did it!':'Caught!';
 $('stats').textContent=won?`${s.coins} coins · ${eggs}/5 eggs · best chain ×${s.best}`:Math.floor(100*s.x/s.finish)+'% of '+levels[now].name;
 $('again').textContent=won?more?'Next level':'Play again':kept?'From the flag':'Again';
 $('menu').hidden=false;$('menu').textContent='Levels';$('look').hidden=true;$('card').hidden=false;
}
function advance1(dt){
 frameDt=dt;time+=dt;shake*=Math.exp(-dt*9);if(shake<.12)shake=0;
 // The whole game at one speed.
 owed+=dt;
 while(owed>=STEP){
   if(owed<2*STEP){remember();for(const q of s.movers)if(q.l<s.x+1500&&q.r>s.x-900){note(q,'l');note(q,'r');note(q,'y')}}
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
// ---- Picture quality ----
// Left alone, it starts from what suited this device last time and gives way
// in small steps when frames come late: a softer picture first, then fewer
// effects. Anyone can fix it by hand from the pause card.
let slow=0,seen=0,fixed=false;
const lookKey='flat.look.1',saveLook=()=>{try{localStorage.setItem(lookKey,JSON.stringify({tier:world7.tier,sharp,fixed}))}catch{}};
try{const v=JSON.parse(localStorage.getItem(lookKey));if(v&&world7.fancy){world7.tier=v.tier;sharp=clamp(v.sharp||1,.6,1);fixed=!!v.fixed}}catch{}
function tune(dt){
 if(++seen<50)return;slow=mix(slow||dt,dt,.045);
 if(fixed||slow<.0208||seen%50)return;
 if(sharp>.72)sharp*=.85;else if(world7.tier>0){world7.tier--;sharp=1}else if(sharp>.5)sharp*=.85;else return;
 resolve();slow=0;seen=0;saveLook();
}
function lookLabel(){$('look').hidden=!world7.fancy;$('look').textContent='Graphics: '+(fixed?['Low','Medium','High'][world7.tier]:'Auto')}
$('look').onclick=()=>{
 // Auto, High, Medium, Low, and round again.
 if(!fixed){fixed=true;world7.tier=2}else if(world7.tier>0)world7.tier--;else{fixed=false;world7.tier=touch?1:2}
 sharp=1;slow=seen=0;saveLook();lookLabel();resolve();draw();
};
// A phone may take the graphics back while the page is in the background.
$('world').addEventListener('webglcontextlost',e=>{e.preventDefault();lostAt=1});$('world').addEventListener('webglcontextrestored',()=>location.reload());
let lostAt=0;
function frame(now){
 const raw=clamp((now-last)/1000,0,.05);last=now;
 if(!document.hidden&&!paused&&$('card').hidden){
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
 if(paused){pause(false);return}
 if(!$('card').hidden){
   if(s.state==='clear'){choose((now+1)%levels.length);return}
   prepare(kept);press(s,effect);return;
 }
 press(s,effect);
}
function pause(on){
 if(s.state!=='run')return;
 paused=on;release(s);$('pause').setAttribute('aria-pressed',String(on));
 if(on){$('result').textContent='Paused';$('stats').textContent='';$('again').textContent='Resume';$('menu').hidden=false;$('menu').textContent='Levels'}$('look').hidden=!on;if(on)lookLabel();$('card').hidden=!on;
}
let finger=null,key=null;
$('game').addEventListener('pointerdown',e=>{
 if(e.button||e.target.closest('.tools,#levels,#menu,#look'))return;
 if(e.target.closest('#card')&&!e.target.closest('#again'))return;
 touch=e.pointerType!=='mouse';e.preventDefault();if(finger!==null)release(s);
 finger=e.pointerId;$('game').focus({preventScroll:true});down();
});
for(const n of ['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerId===finger){finger=null;release(s)}});
addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey)return;const k=e.key.toLowerCase();
 if([' ','arrowup','w','enter','x'].includes(k)){if(document.activeElement.tagName==='BUTTON')return;e.preventDefault();if(!e.repeat){key=k;down()}}
 else if(!e.repeat){if(k==='r')prepare();if(k==='p'||k==='escape')pause(!paused);if(k==='m')$('sound').click()}
});
addEventListener('keyup',e=>{if(e.key.toLowerCase()===key){key=null;release(s)}});
for(const id of ['action','again'])$(id).onclick=e=>{if(!e.detail){$('game').focus();down();release(s)}};
$('reset').onclick=()=>{prepare();$('game').focus()};$('pause').onclick=()=>{pause(!paused);$('game').focus()};
$('levels').addEventListener('click',e=>{const b=e.target.closest('button');if(b)choose(+b.dataset.n)});
$('menu').onclick=()=>{prepare();$('game').focus()};
addEventListener('resize',measure);document.addEventListener('contextmenu',e=>e.preventDefault());
function away(){finger=key=null;release(s);pause(true)}
addEventListener('blur',away);document.addEventListener('visibilitychange',()=>{if(document.hidden)away()});
prepare();soundLabel();document.fonts.ready.then(measure);world7.warm?.();
requestAnimationFrame(t=>{last=t;requestAnimationFrame(frame)});setTimeout(loadSound,250);
setTimeout(prepareAhead,600);
