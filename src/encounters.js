// Encounter patterns. Each one is a small question with an easy answer and a
// better one. Stages introduce a pattern alone, then lean two together.
const patterns={
 // One crate. Do nothing and the bird hops it, tap to spring off it.
 crate:{len:52,make(k,x){k.crate(x);k.arc(x+26,150,3)}},
 // Crates spaced so one spring clears the next, and a high line for a chain.
 hurdles:{len:420,make(k,x){for(let i=0;i<3;i++){k.crate(x+i*184);k.arc(x+26+i*184,150,2)}}},
 // Cooks in a row: vault them all, or bounce down the line.
 trio:{len:330,make(k,x){for(let i=0;i<3;i++)k.cook(x+i*150,i===2?'lid':'wok');for(let i=0;i<5;i++)k.coin(x+45+i*60,i%2?178:142)}},
 // Two cooks walking in. The gap closes while you decide.
 march:{len:420,make(k,x){k.cook(x+210,'wok',58);k.cook(x+400,'wok',58);for(let i=0;i<4;i++)k.coin(x+40+i*70,46)}},
 // Steps up, a drop, and a hat waiting at the bottom.
 stairs:{len:520,tall:true,make(k,x){
   k.step(x,84,46);k.step(x+84,84,92);k.step(x+168,120,138);
   k.coin(x+42,92);k.coin(x+126,138);k.coin(x+200,184);k.coin(x+250,184);k.arc(x+350,218,3);
   k.cook(x+430,'wok')}},
 // Too tall to vault. Jump it, grab the lip, or kick off its face.
 stack:{len:120,tall:true,make(k,x){k.step(x,104,122);for(let i=0;i<3;i++)k.coin(x+20+i*32,168);k.spice(x+52,262)}},
 // Two stacks with a gap: over the top, or down for the cook and a wall kick out.
 notch:{len:430,tall:true,make(k,x){
   k.step(x,96,96);k.step(x+300,120,184);k.cook(x+196,'wok');
   for(let i=0;i<4;i++)k.coin(x+196,130+i*46);k.spice(x+360,250)}},
 // Low sign. The bird slides under it, or runs along the top.
 duck:{len:230,make(k,x){k.bar(x,230);for(let i=0;i<4;i++)k.coin(x+30+i*56,22);for(let i=0;i<3;i++)k.coin(x+60+i*54,136)}},
 // A cook right behind a low sign. A tap held through the slide lands on him.
 ambush:{len:400,make(k,x){k.bar(x,170);k.cook(x+330,'wok');for(let i=0;i<3;i++)k.coin(x+30+i*52,22);k.arc(x+290,150,3)}},
 // Steam that keeps time. Run through when it is off, hop it when it is on.
 vent:{len:60,make(k,x){k.vent(x+30,0);k.arc(x+30,146,3)}},
 vents:{len:460,make(k,x){k.vent(x+30,0);k.vent(x+230,1);k.vent(x+430,0);for(let i=0;i<3;i++)k.arc(x+30+i*200,146,2)}},
 // A vault drops you in the steam. Spring off the crate instead.
 trap:{len:210,make(k,x){k.crate(x);k.vent(x+134,.35);k.arc(x+120,190,4)}},
 // Cooks on flying woks. Safe underneath, a staircase from above.
 riders:{len:560,tall:true,make(k,x){
   k.crate(x);
   [[190,128],[370,168],[550,128]].forEach(([d,h],i)=>{k.rider(x+d,h);k.coin(x+d+60,h+142);k.coin(x+d+110,h+122)});
   k.spice(x+480,350)}},
 // A cloth stall roof on the street. Run past, or hop on and fly.
 stall:{len:330,tall:true,make(k,x){k.cloth(x+70,64,120);k.cook(x+300,'wok');for(let i=0;i<4;i++)k.coin(x+150+i*44,250+i*24-i*i*9);k.spice(x+330,300)}},
 // Two floors: a quiet street with a cook on it, coins on the balcony.
 gallery:{len:480,tall:true,make(k,x){k.step(x,70,58);k.shelf(x+110,300,150);k.cook(x+230,'wok');k.cook(x+360,'lid');for(let i=0;i<3;i++)k.coin(x+150+i*52,22)}},
 // ---- Dogs ---- asleep until you get close, then straight at you.
 dog:{len:200,make(k,x){k.foe(x+180,'dog');k.arc(x+60,150,3)}},
 pack:{len:480,make(k,x){for(let i=0;i<3;i++)k.foe(x+180+i*140,'dog');for(let i=0;i<4;i++)k.coin(x+60+i*70,i%2?170:140)}},
 doghop:{len:360,make(k,x){k.crate(x);k.foe(x+320,'dog');k.arc(x+130,196,4)}},
 dogbar:{len:430,make(k,x){k.bar(x,190);k.foe(x+410,'dog');for(let i=0;i<3;i++)k.coin(x+40+i*52,22);k.arc(x+270,150,3)}},
 // ---- Low things in a row ---- slide, hop, slide.
 limbo:{len:560,make(k,x){for(let i=0;i<3;i++){k.bar(x+i*215,130);k.coin(x+34+i*215,22);k.coin(x+86+i*215,22);if(i<2)k.arc(x+172+i*215,136,2)}}},
 laundry:{len:470,tall:true,make(k,x){k.bar(x,150);k.shelf(x+40,250,214);k.crate(x+300);k.bar(x+400,70)}},
 // ---- Birds ---- a moving staircase if you keep bouncing.
 flock:{len:420,tall:true,make(k,x){[[150,104],[300,150],[450,196]].forEach(([d,h],i)=>{k.crow(x+d,h,70);k.coin(x+d-40,h+130)});k.crate(x);k.spice(x+400,330)}},
 kites:{len:360,tall:true,make(k,x){k.step(x,80,70);k.crow(x+230,150,40);k.crow(x+390,150,40);for(let i=0;i<4;i++)k.coin(x+90+i*70,250)}},
 bats:{len:480,make(k,x){for(let i=0;i<4;i++)k.crow(x+130+i*130,i%2?150:98,150);for(let i=0;i<5;i++)k.coin(x+i*90,22)}},
 drones:{len:430,tall:true,make(k,x){k.crow(x+150,120,20);k.crow(x+310,170,20);k.crow(x+450,120,20);for(let i=0;i<4;i++)k.coin(x+120+i*90,250)}},
 // ---- Temple steps ----
 terrace:{len:560,tall:true,make(k,x){k.step(x,110,52);k.step(x+110,110,104);k.step(x+220,170,156);k.step(x+390,110,104);k.foe(x+305,'crow',206);
   for(let i=0;i<5;i++)k.coin(x+50+i*96,[96,150,204,204,150][i])}},
 shrine:{len:420,tall:true,make(k,x){k.step(x,90,96);k.step(x+300,90,96);k.shelf(x+70,250,196);k.cook(x+200,'lid');for(let i=0;i<3;i++)k.coin(x+130+i*40,22)}},
 // ---- Durian helmets ---- never land on one. Jump him, slide him, or slam.
 spike:{len:120,make(k,x){k.foe(x+60,'spike');k.arc(x+60,166,3)}},
 spikes:{len:480,make(k,x){k.foe(x+60,'spike');k.foe(x+400,'spike');k.arc(x+60,166,3);k.arc(x+400,166,3)}},
 // The cook is a springboard over the man behind him.
 thorns:{len:330,make(k,x){k.cook(x+30,'wok');k.foe(x+190,'spike');k.arc(x+130,214,4)}},
 spiketrio:{len:620,make(k,x){k.cook(x+30,'wok');k.foe(x+190,'spike');k.cook(x+410,'wok');k.foe(x+570,'spike');k.arc(x+130,214,3);k.arc(x+510,214,3)}},
 stallspike:{len:420,tall:true,make(k,x){k.cloth(x+40,64,120);k.foe(x+220,'spike');k.foe(x+300,'spike');for(let i=0;i<4;i++)k.coin(x+130+i*60,[220,262,262,220][i])}},
 spikestack:{len:400,tall:true,make(k,x){k.step(x,150,92);k.foe(x+250,'spike');k.step(x+340,60,46);k.arc(x+240,220,4)}},
 spikebar:{len:470,make(k,x){k.bar(x,180);k.foe(x+330,'spike');for(let i=0;i<3;i++)k.coin(x+34+i*52,22);k.arc(x+320,170,3)}},
 bells:{len:430,tall:true,make(k,x){k.step(x,70,58);k.shelf(x+100,130,160);k.foe(x+250,'spike');k.shelf(x+290,130,210);for(let i=0;i<2;i++)k.coin(x+380+i*36,300)}},
 // ---- Monkeys ---- they bounce on a beat. Run under or hop their heads.
 monkey:{len:160,make(k,x){k.foe(x+90,'monkey',0);k.arc(x+90,224,3)}},
 monkeys:{len:470,tall:true,make(k,x){for(let i=0;i<3;i++){k.foe(x+80+i*165,'monkey',i*.33);k.coin(x+80+i*165,236)}k.spice(x+470,300)}},
 monkeybar:{len:420,make(k,x){k.bar(x,170);k.foe(x+330,'monkey',.2);for(let i=0;i<3;i++)k.coin(x+34+i*50,22)}},
 canopy:{len:460,tall:true,make(k,x){k.step(x,80,110);k.shelf(x+120,300,168);k.foe(x+230,'monkey',.5);k.foe(x+390,'monkey',.1)}},
 // ---- Cargo ---- stacks to climb with a rider to steal height from.
 cargo:{len:560,tall:true,make(k,x){k.step(x,130,92);k.step(x+130,110,184);k.step(x+440,120,92);k.cook(x+330,'lid');k.rider(x+330,236);for(let i=0;i<4;i++)k.coin(x+30+i*56,i<2?138:230)}},
 // ---- Live wires ---- the opposite of a vent: stay down while they burn.
 zap:{len:210,make(k,x){k.zap(x,210,0);for(let i=0;i<4;i++)k.coin(x+24+i*54,i%2?22:120)}},
 zaps:{len:560,make(k,x){k.zap(x,150,0);k.zap(x+205,150,1);k.zap(x+410,150,0);k.crate(x+330);for(let i=0;i<5;i++)k.coin(x+30+i*110,22)}},
 // Hop the flame, then get back down before the wire.
 crossfire:{len:520,make(k,x){k.vent(x+30,0);k.zap(x+300,190,1);k.arc(x+30,146,3);for(let i=0;i<3;i++)k.coin(x+330+i*56,22)}},
 zapcrate:{len:330,make(k,x){k.zap(x,300,.5);k.crate(x+120);k.cook(x+250,'wok')}},
 // ---- Speed strips ----
 dash:{len:560,make(k,x){k.dash(x,130);k.crate(x+330);for(let i=0;i<8;i++)k.coin(x+30+i*70,i<3?22:22+130*sin(PI*(i-2)/6))}},
 dashspike:{len:620,make(k,x){k.dash(x,130);k.foe(x+360,'spike');k.foe(x+430,'spike');k.foe(x+500,'spike');for(let i=0;i<6;i++)k.coin(x+250+i*62,80+130*sin(PI*(i+.5)/6))}},
 // ---- Spray ---- run past, or jump in with wings out and ride it up.
 spray:{len:420,tall:true,make(k,x){k.gust(x+60,230,270);for(let i=0;i<4;i++)k.coin(x+120+i*8,90+i*62);for(let i=0;i<4;i++)k.coin(x+230+i*52,290-i*i*16)}},
 sprayhop:{len:520,tall:true,make(k,x){k.gust(x+40,200,300);k.step(x+300,150,110);k.cook(x+500,'wok');k.shelf(x+290,190,262)}},
 sprayflock:{len:560,tall:true,make(k,x){k.gust(x+20,190,250);k.crow(x+330,210,30);k.crow(x+470,250,30);k.crate(x+400);k.spice(x+560,380);for(let i=0;i<3;i++)k.coin(x+90+i*10,110+i*62)}},
 // ---- Lanterns ---- soft to touch. Each one is a single bounce.
 lanterns:{len:560,tall:true,make(k,x){k.crate(x);[[170,110],[330,164],[490,218]].forEach(([d,h])=>{k.foe(x+d,'lantern',h);k.coin(x+d+70,h+140)});k.spice(x+590,350)}},
 // ---- Lion dancers ---- two hits, and his back is a trampoline.
 lion:{len:260,make(k,x){k.foe(x+200,'lion');k.arc(x+180,250,3)}},
 lions:{len:560,make(k,x){k.foe(x+180,'lion');k.foe(x+470,'lion');k.arc(x+320,270,4)}},
 lionbar:{len:520,make(k,x){k.bar(x,180);k.foe(x+450,'lion');for(let i=0;i<3;i++)k.coin(x+36+i*52,22);k.arc(x+400,250,3)}},
 // Vault cook, rider above. The kick off the first reaches the second.
 lift:{len:330,tall:true,make(k,x){k.cook(x,'wok');k.rider(x+185,150);k.arc(x+90,250,3);k.spice(x+320,330)}}
};
// Each district runs on its own short list. The order matters: the new idea
// arrives alone, comes back with company, then turns up where it hurts.
const districts=[
 [{name:'Morning Market',tint:0,verse:['crate','trio','stall','hurdles','stairs','lift','stall','gallery']},
  {name:'Chinatown',tint:1,verse:['dog','duck','stall','pack','ambush','dogbar','limbo','pack','doghop']},
  {name:'Golden Mount',tint:2,verse:['flock','stack','kites','terrace','flock','notch','shrine','kites']},
  {name:'Night Bazaar',tint:0,verse:['spike','spikes','gallery','thorns','spiketrio','stallspike','thorns','spikes']}],
 [{name:'Floating Market',tint:1,verse:['march','stall','gallery','crate','march','hurdles','stall']},
  {name:'Stilt Village',tint:0,verse:['dog','limbo','doghop','laundry','pack','dogbar','laundry']},
  {name:'Storm Docks',tint:2,verse:['stack','riders','cargo','notch','lift','cargo','riders','spikestack']},
  {name:'River Mouth',tint:1,verse:['flock','spikes','kites','march','flock','thorns','gallery','kites']}],
 [{name:'Bamboo Grove',tint:0,verse:['monkey','stairs','monkeys','trio','canopy','monkeybar','monkeys']},
  {name:'Hidden Falls',tint:1,verse:['spray','flock','sprayhop','notch','sprayflock','stack','spray','canopy']},
  {name:'Cliff Monastery',tint:2,verse:['shrine','spike','bells','spikestack','terrace','spikes','bells','thorns']},
  {name:'Above the Clouds',tint:0,verse:['lanterns','kites','monkeys','flock','lanterns','spikebar','canopy']}],
 [{name:'Grand Station',tint:1,verse:['duck','vent','dash','ambush','limbo','vents','dash','trap']},
  {name:'Neon Mile',tint:2,verse:['zap','drones','zaps','crossfire','drones','zapcrate','crossfire','zaps']},
  {name:'The Tunnel',tint:0,verse:['bats','crate','limbo','spikebar','bats','trap','notch','bats']},
  {name:'Harbour Bridge',tint:1,verse:['dash','zap','flock','dashspike','riders','crossfire','dash','thorns']}],
 [{name:'Palace Gates',tint:0,verse:['spike','vent','trio','spiketrio','trap','thorns','vents']},
  {name:'Water Garden',tint:1,verse:['dog','lanterns','monkey','doghop','stall','lanterns','pack']},
  {name:'Dragon Parade',tint:2,verse:['lion','stall','lanterns','lionbar','gallery','lions','stall']},
  {name:'Golden Hall',tint:0,verse:['lion','crossfire','spikebar','riders','lions','thorns','zapcrate','bells']}]
];
function dress(s){
 const turns={};
 for(const p of s.roofs){
   if(!p.i||p.i===s.roofs.length-1)continue;
   // Every district keeps its own place in its own list.
   const list=districts[s.stage][p.act].verse;let turn=turns[p.act]||0;
   // Room to land, room to take off, and nothing on top of a set piece.
   const busy=[[-1e9,p.l+(p.loft?290:150)],[p.r-(s.jumps[p.i]?.via?205:s.jumps[p.i]?.crossing?250:165),1e9]];
   for(const e of s.chefs)if(e.p===p)busy.push(e.gold?[e.mark-250,e.x+130]:['roll','high'].includes(e.type)?[e.x-500,e.x+150]:[e.x-190,e.x+150]);
   for(const q of s.pots)if(q.p===p)busy.push([q.x-220,q.x+160]);
   for(const c of s.ceilings)if(c.l>=p.l&&c.l<p.r)busy.push([c.l-150,c.r+120]);
   for(const m of s.walls)if(m.i===p.i)busy.push([m.left-270,1e9]);
   for(const z of s.drums)if(z.i===p.i)busy.push([z.x-330,z.x+440]);
   if(s.flag?.p===p)busy.push([s.flag.x-130,s.flag.x+110]);
   busy.sort((a,b)=>a[0]-b[0]);
   let at=busy[0][1];
   for(const [from,to] of busy.slice(1)){
     while(from-at>60){
       // The next pattern in the verse that fits here, but never far ahead.
       let pick=null,skip=0;
       for(;skip<list.length;skip++){
         const q=patterns[list[(turn+skip)%list.length]];
         if(q.len>from-at)continue;
         if(q.tall&&s.decks.some(d=>d.l<at+q.len+90&&d.r>at-90&&d.y>p.y-460&&d.y<p.y))continue;
         pick=q;break;
       }
       if(!pick)break;
       pick.make(kit(s,p),at);
       turn+=skip+1;at+=pick.len+140;
     }
     at=Math.max(at,to);
   }
   turns[p.act]=turn;
 }
 // Nothing collectible sits inside something solid.
 const inside=c=>s.blocks.some(b=>c.x>b.l-16&&c.x<b.r+16&&c.y>b.y-16&&c.y<b.b+4)
   ||s.ceilings.some(b=>b.low&&c.x>b.l-16&&c.x<b.r+16&&c.y>b.y-14&&c.y<b.y+58&&c.y<b.p.y-30);
 s.coinsList=s.coinsList.filter(c=>!inside(c));s.peppers=s.peppers.filter(c=>!inside(c));
}
function kit(s,p){
 const block=(x,w,h,kind)=>{p.fixed=true;s.blocks.push({l:x,r:x+w,y:p.y-h,b:p.y,p,kind,n:s.blocks.length})};
 const k={
   coin(x,h){s.coinsList.push({x,y:p.y-h,id:s.coinsList.length})},
   arc(x,h,n){for(let i=0;i<n;i++){const a=i-(n-1)/2;k.coin(x+a*46,h-a*a*13)}},
   spice(x,h){s.peppers.push({x,y:p.y-h})},
   crate(x){block(x,52,46,'crate')},
   step(x,w,h){block(x,w,h,'step')},
   cook(x,type,walk=0){const e={x,y:p.y,n:s.chefs.length,type,p,dead:false};if(walk){e.walk=walk;e.lo=x-150}s.chefs.push(e)},
   rider(x,h){s.chefs.push({x,y:p.y-h,n:s.chefs.length,type:'wok',p,dead:false,fly:h})},
   bar(x,w){p.fixed=true;s.ceilings.push({l:x,r:x+w,y:p.y-94,b:p.y-50,low:true,grab:20,ceiling:true,p})},
   vent(x,phase){p.fixed=true;s.vents.push({x,p,phase})},
   foe(x,type,arg=0){
     p.fixed=true;
     const e={x,y:p.y,n:s.chefs.length,type,p,dead:false};
     if(type==='dog')e.lo=x-330;
     if(type==='monkey'){e.hop=126;e.beat=.92;e.phase=arg}
     if(type==='crow'){e.fly=arg;e.drift=0;e.y-=arg}
     if(type==='lantern'){e.fly=arg;e.y-=arg}
     if(type==='lion'){e.hp=2;e.lo=x-120}
     s.chefs.push(e);
   },
   crow(x,h,drift){p.fixed=true;s.chefs.push({x,y:p.y-h,n:s.chefs.length,type:'crow',p,dead:false,fly:h,drift})},
   gust(x,w,h){p.fixed=true;s.gusts.push({l:x,r:x+w,y:p.y,top:p.y-h,p})},
   zap(x,w,phase){p.fixed=true;s.zaps.push({l:x,r:x+w,p,phase})},
   dash(x,w){p.fixed=true;s.belts.push({l:x,r:x+w,y:p.y})},
   shelf(x,w,h){p.fixed=true;s.decks.push({l:x,r:x+w,y:p.y-h,deck:true,floor:true});for(let q=x+34;q<x+w-20;q+=52)k.coin(q,h+44)},
   cloth(x,h,w){p.fixed=true;s.decks.push({l:x,r:x+w,y:p.y-h,deck:true,floor:true,live:true,gad:'cloth',stall:h})}
 };
 return k;
}
