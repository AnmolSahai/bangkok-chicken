// Gear, coins, collected eggs and stage medals persist across runs.
const gearList=[
 {id:'magnet',name:'Coin magnet',cost:[12,55,110],desc:['Pull nearby coins to you','Pull coins from farther away','Reach coins on both paths']},
 {id:'fire',name:'Extra hot',cost:[25,65,125],desc:['Chilli Rush lasts 1s longer','Add another second of fire','Extend Chilli Rush to 5.9s']},
 {id:'egg',name:'Lucky egg',cost:[50,140],desc:['Block one hit each stage','Block two hits each stage']}
];
const saveKey='bangkok.rush.store.1';
const profile={wallet:0,gear:{},marks:[],nests:[0,0,0,0,0],unlocked:0};
try{
 const data=JSON.parse(localStorage.getItem(saveKey)||'{}');
 if(Array.isArray(data.nests))profile.nests=profile.nests.map((_,i)=>data.nests[i]&31);
 profile.wallet=Math.max(0,Math.floor(data.wallet)||0);
 profile.unlocked=clamp(Math.floor(data.unlocked)||0,0,streets.length-1);
 if(Array.isArray(data.marks))profile.marks=data.marks.slice(0,streets.length).map(x=>x&7);
 for(const item of gearList)profile.gear[item.id]=clamp(Math.floor(data.gear?.[item.id])||0,0,item.cost.length);
}catch{}
// Storage writes block the page, so coins picked up on the run are saved
// together: at a pause, at the end, or when the page is left.
let unsaved=false;
function saveSoon(){unsaved=true}
function flushSave(){if(unsaved)save()}
function save(){unsaved=false;try{localStorage.setItem(saveKey,JSON.stringify(profile));localStorage.setItem(recordKey,String(best))}catch{}}
const plain=new Intl.NumberFormat('en-US');
function updateWallet(){
 const affordable=gearList.some(({id,cost})=>cost[profile.gear[id]||0]<=profile.wallet);
 for(const el of document.querySelectorAll('.balance'))el.textContent=plain.format(profile.wallet);
 for(const el of document.querySelectorAll('.openStore'))el.classList.toggle('canBuy',affordable);
 $('routes').hidden=s.state!=='ready';
}
function deposit(){
 const collected=s.coins-s.bank.coins;
 if(collected>s.credited){
   profile.wallet+=collected-s.credited;
   s.credited=collected;saveSoon();updateWallet();
 }
}
function markStage(){
 const marks=1|(s.perfects>=3?2:0)|(s.wounds?0:4);
 profile.marks[s.stage]=(profile.marks[s.stage]||0)|marks;
 profile.unlocked=Math.max(profile.unlocked,Math.min(s.stage+1,streets.length-1));
 save();return marks;
}
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
function renderMarket(){
 $('catalog').innerHTML=gearList.map(({id,name,cost,desc})=>{
   const rank=profile.gear[id]||0,price=cost[rank];
   const max=rank===cost.length;
   const upgrade=max?'Max':icon('money')+price;
   return '<div class="item">'+icon(id)+'<div class="about"><div class="name">'+name+' <small>'+rank+'/'+cost.length+'</small></div><span>'+(max?['Maximum pull','5.9s of Chilli Rush','Two free hits per stage'][gearList.findIndex(v=>v.id===id)]:desc[rank])+'</span></div>'+
    '<button data-gear="'+id+'" aria-label="Buy '+name+' for '+price+' coins" '+(max||price>profile.wallet?'disabled':'')+'>'+upgrade+'</button></div>';
 }).join('');
 updateWallet();
}
function eggCount(mask){return (mask&31).toString(2).split('1').length-1}
function tray(i,mask=0){
 const bits=profile.nests[i];
 return '<span class="tray" aria-label="'+eggCount(bits)+' out of 5 eggs">'+shells.map((c,k)=>'<i style="--shell:'+c+'" class="'+(bits&(1<<k)?'found':'')+(mask&(1<<k)?' fresh':'')+'"></i>').join('')+'</span>';
}
function nestHUD(){
 $('nest').hidden=s.state==='ready';
 $('nest').innerHTML=tray(s.stage,s.found);
}
function renderRoutes(){
 $('total').textContent=profile.nests.reduce((n,v)=>n+eggCount(v),0)+' / 25 eggs';

 $('levels').innerHTML=streets.map((street,i)=>{

   const badges=[1,2,4].map(bit=>'<span class="'+((profile.marks[i]&bit)?'earned':'')+'">★</span>').join('');
   return '<button data-go="'+i+'"><span>'+(i+1)+' · '+street+'</span>'+tray(i)+'<span class="badges">'+badges+'</span></button>';
 }).join('');
}
function overlay(){return !$('market').hidden||!$('map').hidden||!$('guide').hidden}
function openPanel(id){
 if(s.state==='run'&&!paused)return;
 initSound();$('note').textContent='Every coin counts, even if you fall.';
 if(id==='market')renderMarket();else if(id==='map')renderRoutes();else renderGuide();
 $(id).hidden=false;$(id).querySelector('.close').focus({preventScroll:true});
}
function closePanel(){
 $('market').hidden=$('map').hidden=$('guide').hidden=true;
 $('game').focus({preventScroll:true});
}
for(const b of document.querySelectorAll('.close'))b.onclick=closePanel;
for(const b of document.querySelectorAll('.openStore'))b.onclick=()=>openPanel('market');
for(const b of document.querySelectorAll('.openMap'))b.onclick=()=>openPanel('map');
for(const b of document.querySelectorAll('.openGuide'))b.onclick=()=>openPanel('guide');
for(const p of document.querySelectorAll('.panel'))p.addEventListener('click',e=>{if(e.target===p)closePanel()});
$('catalog').onclick=e=>{
 const button=e.target.closest('button[data-gear]');
 if(!button||button.disabled)return;
 const {id,cost,name}=gearList.find(u=>u.id===button.dataset.gear);
 const rank=profile.gear[id]||0,price=cost[rank];
 if(!price||price>profile.wallet)return;
 profile.wallet-=price;profile.gear[id]=rank+1;save();
 if(s.state==='ready'){prepare(s.stage,s.bank)}
 $('note').textContent=name+' upgraded! '+(s.state==='run'?'Active next attempt.':'Ready to go.');
 play('spice',.68,1.05);renderMarket();
 $('market').querySelector('.close').focus({preventScroll:true});
};
$('levels').onclick=e=>{
 const button=e.target.closest('button[data-go]');
 if(!button||button.disabled)return;
 const n=Number(button.dataset.go);
 if(n<0||n>=streets.length)return;
 closePanel();prepare(n);
};
