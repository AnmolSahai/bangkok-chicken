// ---- The bird's own measurements ----
// The course is laid out in seconds of running, never in pixels, so every
// stage keeps the same rhythm at its own speed. These follow from the jump,
// stomp and spring in fly() and hit(). tests/flow.js checks they still agree.
const PULL=1370;
const fallFor=h=>Math.sqrt(2*Math.max(0,h)/PULL);
// Time from one hat to the next, `rise` higher. A stomp leaves at 513 and tops
// out 96 up. The little extra lets a spring out of a vault reach it as well.
// A blue lid only gives a glancing bounce, at 438.
const hopTo=(rise=0,up=513)=>up/PULL+fallFor(Math.max(6,up*up/2/PULL-rise))+.025;
const BEAT=hopTo();
// From a tap on the ground to a landing `h` up, and to the top of the jump.
const TAP=610/PULL,tapTo=h=>TAP+fallFor(136-h);
// The same for the stronger leap out of a slide or off a vault.
const LEAP=640/PULL,leapTo=(h,from=0)=>LEAP+fallFor(from+149-h);
// Where the next thing goes after a last hat: one bounce away if it can be
// bounced on or vaulted, a landing and a breath later if it has to be read.
const LINK=.8,READ=1.05;
const hatTop=(type,h=0)=>h+({rider:72,wok:72,lid:76,monkey:118}[type]||FOES[type].h);
// How far a creature comes to meet the bird before they touch.
function meets(type,v,pace=0){
 if(type==='dog')return 215*(430-.28*v)/(v+215);
 if(type==='lion')return 46*520/(v+46);
 return pace*(type==='crow'?760:660)/(v+pace);
}

// Encounter patterns. Each one is a small question with an easy answer and a
// better one. `hard` runs from 1, a breather, to 3, a real test. `x` is where the bird meets the first part, `v` one second of
// running. Each returns where the last part is met. `read` marks the ones that
// open with something to dodge, `rest` the ones that do not end on a bounce, and
// `low` the ones that work under a ceiling.
const patterns={
 // One crate. Do nothing and the bird hops it, tap to spring off it.
 crate:{hard:1,low:1,rest:1,make(k,x){k.crate(x);k.over(x);return x}},
 // The small change between big ideas: a hat, a blue lid, a ledge with a prize.
 cook:{hard:1,make(k,x){k.into(x);return k.row(x,['wok'])}},
 guard:{hard:1,make(k,x){k.into(x,76);return k.row(x,['lid'])}},
 ledge:{hard:1,tall:true,rest:1,make(k,x,v){k.step(x,.5*v,64);for(let i=0;i<3;i++)k.coin(x+.12*v+i*46,108);k.spice(x+.25*v,270);return x+.5*v}},
 // Crates a spring apart. Land, touch, go again.
 hurdles:{hard:1,low:1,rest:1,make(k,x,v){for(let i=0;i<3;i++){k.crate(x+i*.86*v);k.over(x+i*.86*v)}return x+1.72*v}},
 // Cooks in a row: vault them all, or bounce down the line.
 duo:{hard:1,make(k,x){k.into(x);return k.row(x,['wok','wok'])}},
 trio:{hard:2,make(k,x){k.into(x);return k.row(x,['wok','wok','lid'])}},
 // Two cooks walking in. The gap closes while you decide.
 march:{hard:2,make(k,x){k.into(x);return k.row(x,[['wok',0,58],['wok',0,58]])}},
 // Steps up, then run off the top straight onto a hat.
 stairs:{hard:2,tall:true,make(k,x,v){
   const w=Math.round(.36*v);k.step(x,w,46);k.step(x+w,w,92);k.step(x+2*w,w,138);
   for(let i=0;i<3;i++)k.coin(x+w*(i+.5),92+46*i);
   return k.row(x+3*w+v*fallFor(138-72)+14,['wok','wok'])}},
 // Too tall to vault. Jump it, grab the lip, or kick off its face.
 stack:{hard:2,tall:true,rest:1,make(k,x){k.step(x,112,122);for(let i=0;i<3;i++)k.coin(x+24+i*32,168);k.spice(x+56,262);return x+112}},
 // Two stacks with a cook in the gap. Drop on his hat and bounce up the far side.
 notch:{hard:3,tall:true,rest:1,make(k,x,v){
   const w=104,hat=x+w+v*fallFor(96-72)+16,far=hat+.42*v;
   k.step(x,w,96);k.cook(hat,'wok');k.step(far,130,184);
   for(let i=0;i<4;i++)k.coin(mix(hat,far,(i+.6)/4),130+i*32);k.spice(far+70,250);return far+130}},
 // Low sign. The bird slides under it, or runs along the top.
 duck:{hard:1,rest:1,make(k,x,v){const w=.5*v;k.bar(x,w);for(let i=0;i<4;i++)k.coin(x+30+i*(w-60)/3,22);for(let i=0;i<3;i++)k.coin(x+50+i*54,136);return x+w}},
 // A cook right behind a low sign. A tap held through the slide lands on him.
 ambush:{hard:2,make(k,x,v){const out=k.slide(x,.42*v);k.leap(out,72);return k.row(out+v*leapTo(72),['wok','wok'])}},
 // Steam that keeps time. Run through when it is off, hop it when it is on.
 vent:{hard:1,low:1,read:1,rest:1,make(k,x){k.vent(x,0);k.over(x);return x}},
 // A second apart and half a cycle out of step, so they always agree: either
 // the whole street is clear, or it is hop, hop, hop.
 vents:{hard:2,read:1,rest:1,make(k,x,v){for(let i=0;i<3;i++){k.vent(x+i*v,i%2);k.over(x+i*v)}return x+2*v}},
 // A vault drops you in the steam. Spring off the crate instead.
 trap:{hard:2,low:1,rest:1,make(k,x,v){k.crate(x);k.vent(x+.62*v,.35);k.leap(x,0,60);return x+.62*v}},
 // Cooks on flying woks. Safe underneath, a staircase from above.
 riders:{hard:2,tall:true,make(k,x,v){
   k.crate(x);k.leap(x,182,60);const end=k.row(x+v*leapTo(182,60),[['rider',110],['rider',146],['rider',110]]);
   k.spice(end-.3*v,330);return end}},
 // A cloth stall roof on the street. Run past, or hop on and fly to the cook.
 stall:{hard:1,tall:true,make(k,x,v){k.cloth(x,64,132);k.into(x,64);k.flight(x,64,612,.88);k.spice(x+.5*v,300);return k.row(x+.88*v,['wok','wok'])}},
 // Two floors: a quiet street with cooks on it, coins on the balcony.
 gallery:{hard:1,tall:true,make(k,x,v){k.step(x,80,58);k.shelf(x+120,1.15*v,150);return k.row(x+80+.42*v,['wok','lid'])}},
 // ---- Dogs ---- asleep until you get close, then straight at you.
 dog:{hard:1,make(k,x){k.into(x,46);return k.row(x,['dog'])}},
 pack:{hard:2,make(k,x){k.into(x,46);return k.row(x,['dog','dog','dog'])}},
 doghop:{hard:2,make(k,x,v){k.crate(x);k.leap(x,46,60);return k.row(x+v*leapTo(46,60),['dog','wok'])}},
 dogbar:{hard:2,make(k,x,v){const out=k.slide(x,.42*v);k.leap(out,46);return k.row(out+v*leapTo(46),['dog'])}},
 // ---- Low things in a row ---- slide, hop, slide.
 limbo:{hard:2,rest:1,make(k,x,v){const w=.38*v,b=x+w+.95*v;k.slide(x,w);k.crate((x+w+b)/2);k.over((x+w+b)/2);return k.slide(b,w)}},
 laundry:{hard:1,tall:true,make(k,x,v){const out=k.slide(x,.42*v);k.shelf(x+40,.85*v,214);k.leap(out,72);return k.row(out+v*leapTo(72),['wok'])}},
 // ---- Birds ---- a moving staircase if you keep bouncing.
 flock:{hard:2,tall:true,make(k,x,v){k.crate(x);k.leap(x,138,60);const end=k.row(x+v*leapTo(138,60),[['crow',104,70],['crow',146,70],['crow',188,70]]);k.spice(end-.2*v,340);return end}},
 kites:{hard:2,tall:true,make(k,x,v){k.step(x,.5*v,70);return k.row(x+.42*v+v*tapTo(114),[['crow',150,40],['crow',150,40]])}},
 bats:{hard:1,read:1,make(k,x){for(let i=0;i<5;i++)k.coin(x-60+i*90,22);return k.row(x,[['crow',98,150],['crow',138,150],['crow',98,150]])}},
 drones:{hard:2,tall:true,make(k,x){return k.row(x,[['crow',96,20],['crow',140,20],['crow',96,20]])}},
 // ---- Temple steps ----
 terrace:{hard:2,tall:true,make(k,x,v){const w=Math.round(.38*v);k.step(x,w,52);k.step(x+w,w,104);k.step(x+2*w,w*1.3,156);
   for(let i=0;i<3;i++)k.coin(x+w*(i+.5),[96,150,204][i]);
   const hat=x+3.3*w+v*fallFor(156-72)+14;return k.row(hat,['lid','wok'])}},
 shrine:{hard:2,tall:true,rest:1,make(k,x,v){const hat=x+90+v*fallFor(96-72)+16,far=hat+.45*v;k.step(x,90,96);k.cook(hat,'lid');k.step(far,.4*v,96);k.shelf(x+70,far-x,214);return far+.4*v}},
 // ---- Durian helmets ---- never land on one. Jump him, slide him, or slam.
 spike:{hard:1,read:1,rest:1,make(k,x){k.foe(x,'spike');k.over(x);return x}},
 spikes:{hard:2,read:1,rest:1,make(k,x,v){k.foe(x,'spike');k.over(x);k.foe(x+1.15*v,'spike');k.over(x+1.15*v);return x+1.15*v}},
 // The cook is a springboard over the man behind him.
 thorns:{hard:3,make(k,x,v){k.into(x);k.cook(x,'wok');k.foe(x+.62*v,'spike');k.flight(x,72,513,.88);return k.row(x+1.68*v,['wok'])}},
 spiketrio:{hard:3,rest:1,make(k,x,v){for(const at of [x,x+1.6*v]){k.into(at);k.cook(at,'wok');k.foe(at+.62*v,'spike');k.flight(at,72,513,.88)}return x+2.22*v}},
 stallspike:{hard:2,read:1,tall:true,make(k,x,v){k.cloth(x,64,132);k.into(x,64);k.foe(x+.45*v,'spike');k.flight(x,64,612,.95);return k.row(x+.45*v+BEAT*v,['wok'])}},
 spikestack:{hard:3,tall:true,rest:1,make(k,x,v){const w=.5*v,e=x+w;k.step(x,w,92);k.foe(e+.42*v,'spike');k.flight(e-20,92,610,1);k.step(e+1.0*v,.4*v,46);return e+1.4*v}},
 spikebar:{hard:3,rest:1,make(k,x,v){const out=k.slide(x,.42*v);k.foe(out+LEAP*v,'spike');k.leap(out,0);return out+LEAP*v}},
 bells:{hard:1,tall:true,rest:1,make(k,x,v){k.step(x,80,58);k.shelf(x+.36*v,.5*v,160);k.foe(x+1.02*v,'spike');k.shelf(x+1.2*v,.5*v,210);return x+1.02*v}},
 // ---- Monkeys ---- they bounce on a beat. Run under or hop their heads.
 monkey:{hard:1,read:1,make(k,x){k.coin(x,224);return k.row(x,[['monkey',0]])}},
 monkeys:{hard:2,read:1,tall:true,make(k,x,v){const end=k.row(x,[['monkey',0],['monkey',.33],['monkey',.66]]);for(let i=0;i<3;i++)k.coin(x+i*BEAT*v,236);k.spice(x+BEAT*v,300);return end}},
 monkeybar:{hard:2,make(k,x,v){const out=k.slide(x,.42*v);k.leap(out,118);return k.row(out+v*leapTo(118),[['monkey',.2]])}},
 canopy:{hard:3,tall:true,make(k,x,v){k.step(x,90,110);k.shelf(x+120,1.1*v,178);return k.row(x+90+.5*v,[['monkey',.5],['monkey',.1]])}},
 // ---- Cargo ---- stacks to climb, and a cook to land on at the far end.
 cargo:{hard:2,tall:true,rest:1,make(k,x,v){const w=.44*v,hat=x+2*w+v*fallFor(184-76)+14;k.step(x,w,92);k.step(x+w,w,184);k.cook(hat,'lid');k.step(hat+.5*v,.42*v,92);
   for(let i=0;i<4;i++)k.coin(x+w*(i+.5)/2,i<2?138:230);return hat+.92*v}},
 // ---- Live wires ---- the opposite of a vent: stay down while they burn.
 zap:{hard:1,low:1,read:1,rest:1,make(k,x,v){k.zap(x,.65*v,0);for(let i=0;i<4;i++)k.coin(x+20+i*54,i%2?22:120);return x+.65*v}},
 zaps:{hard:2,read:1,rest:1,make(k,x,v){for(let i=0;i<3;i++){k.zap(x+i*v,.46*v,i%2);k.coin(x+i*v+30,22);k.coin(x+i*v+90,22)}k.crate(x+.73*v);k.crate(x+1.73*v);return x+2.46*v}},
 // Hop the flame, then get back down before the wire.
 crossfire:{hard:3,read:1,rest:1,make(k,x,v){k.vent(x,0);k.over(x);k.zap(x+v,.55*v,1);for(let i=0;i<3;i++)k.coin(x+v+20+i*56,22);return x+1.55*v}},
 zapcrate:{hard:3,read:1,make(k,x,v){k.zap(x,.6*v,.5);for(let i=0;i<3;i++)k.coin(x+24+i*56,22);k.crate(x+.95*v);k.leap(x+.95*v,72,60);return k.row(x+.95*v+v*leapTo(72,60),['wok'])}},
 // ---- Speed strips ----
 dash:{hard:1,low:1,rest:1,make(k,x,v){k.dash(x,130);k.crate(x+1.15*v);for(let i=0;i<8;i++)k.coin(x+30+i*.24*v,i<3?22:22+130*sin(PI*(i-2)/6));return x+1.15*v}},
 dashspike:{hard:3,rest:1,make(k,x,v){k.dash(x,130);for(const d of [1.09,1.3,1.51])k.foe(x+d*v,'spike');for(let i=0;i<6;i++)k.coin(x+(.75+.2*i)*v,80+130*sin(PI*(i+.5)/6));return x+1.51*v}},
 // ---- Spray ---- run past, or jump in with wings out and ride it up.
 spray:{hard:2,tall:true,make(k,x,v){k.gust(x,.8*v,270);for(let i=0;i<4;i++)k.coin(x+60+i*8,90+i*62);for(let i=0;i<4;i++)k.coin(x+170+i*52,290-i*i*16);return k.row(x+1.35*v,['wok'])}},
 sprayhop:{hard:3,tall:true,rest:1,make(k,x,v){k.gust(x,.7*v,300);k.step(x+.95*v,.45*v,110);k.shelf(x+.9*v,.65*v,262);const hat=x+1.4*v+v*fallFor(110-72)+14;k.cook(hat,'wok');return hat}},
 sprayflock:{hard:3,tall:true,make(k,x,v){k.gust(x,.66*v,250);for(let i=0;i<3;i++)k.coin(x+70+i*10,110+i*62);k.crate(x+.95*v);k.spice(x+1.5*v,340);return k.row(x+.95*v+v*leapTo(144,60),[['crow',110,30],['crow',150,30]])}},
 // ---- Lanterns ---- soft to touch. Each one is a single bounce.
 lanterns:{hard:3,tall:true,make(k,x,v){k.crate(x);k.leap(x,158,60);const end=k.row(x+v*leapTo(158,60),[['lantern',110],['lantern',160],['lantern',210]]);k.spice(end+.2*v,350);return end}},
 // ---- Ghost festival dancers ---- two hits, and his back is a trampoline.
 lion:{hard:1,make(k,x){k.into(x,92);return k.row(x,['lion'])}},
 lions:{hard:3,make(k,x){k.into(x,92);return k.row(x,['lion','wok','lion'])}},
 lionbar:{hard:2,make(k,x,v){const out=k.slide(x,.42*v);k.leap(out,92);return k.row(out+v*leapTo(92),['lion'])}},
 // Vault cook, rider above. The kick off the first reaches the second.
 lift:{hard:3,tall:true,make(k,x,v){k.cook(x,'wok');k.into(x);k.leap(x,176,72);const end=k.row(x+v*leapTo(176,72),[['rider',104],['rider',104]]);k.spice(end-.35*v,330);return end}}
};
// Each district runs on its own short list. The order matters: the new idea
// arrives alone, comes back with company, then turns up where it hurts.
const districts=[
 [{name:'Morning Market',under:['duo','march','duck'],tint:0,verse:['crate','trio','stall','hurdles','stairs','lift','stall','gallery']},
  {name:'Khao San Road',tint:1,verse:['dog','duck','stall','pack','ambush','dogbar','limbo','pack','doghop']},
  {name:'Golden Mount',under:['bats','trio','monkey','ambush'],tint:2,verse:['flock','stack','kites','terrace','flock','notch','shrine','kites']},
  {name:'Night Market',under:['thorns','spikebar','ambush'],tint:0,verse:['spike','spikes','gallery','thorns','spiketrio','stallspike','thorns','spikes']}],
 [{name:'Floating Market',under:['trio','march','monkey'],tint:1,verse:['march','stall','gallery','crate','march','hurdles','stall']},
  {name:'Stilt Village',tint:0,verse:['dog','limbo','doghop','laundry','pack','dogbar','laundry']},
  {name:'Khlong Toei Docks',under:['ambush','spike','trap','march'],tint:2,verse:['stack','riders','cargo','notch','lift','cargo','riders','spikestack']},
  {name:'Chao Phraya',under:['march','thorns','spikes','duo'],tint:1,verse:['flock','spikes','kites','march','flock','thorns','gallery','kites']}],
 [{name:'Khao Yai Jungle',under:['monkeys','monkey','trio'],tint:0,verse:['monkey','stairs','monkeys','trio','canopy','monkeybar','monkeys']},
  {name:'Erawan Falls',under:['bats','monkeybar','march','trio'],tint:1,verse:['spray','flock','sprayhop','notch','sprayflock','stack','spray','canopy']},
  {name:'Tiger Cave Temple',under:['bats','thorns','spikes','spikebar'],tint:2,verse:['shrine','spike','bells','spikestack','terrace','spikes','bells','thorns']},
  {name:'Doi Inthanon',under:['monkeys','bats','spikebar'],tint:0,verse:['lanterns','kites','monkeys','flock','lanterns','spikebar','canopy']}],
 [{name:'Hua Lamphong',tint:1,verse:['duck','vent','dash','ambush','limbo','vents','dash','trap']},
  {name:'Sukhumvit',tint:2,verse:['zap','drones','zaps','crossfire','drones','zapcrate','crossfire','zaps']},
  {name:'MRT Tunnel',tint:0,verse:['bats','crate','limbo','spikebar','bats','trap','notch','bats']},
  {name:'Rama VIII Bridge',tint:1,verse:['dash','zap','flock','dashspike','riders','crossfire','dash','thorns']}],
 [{name:'Grand Palace',tint:0,verse:['spike','vent','trio','spiketrio','trap','thorns','vents']},
  {name:'Lotus Garden',tint:1,verse:['dog','lanterns','monkey','doghop','stall','lanterns','pack']},
  {name:'Naga Parade',under:['lion','ambush','lionbar','trio'],tint:2,verse:['lion','stall','lanterns','lionbar','gallery','lions','stall']},
  {name:'Golden Hall',tint:0,verse:['lion','crossfire','spikebar','riders','lions','thorns','zapcrate','bells']}]
];
// Lay a district's patterns on every roof. Each district is a small story:
// its idea is shown safely, built on, twisted, and then the bird gets to
// breathe. The coins mark the greedier line.
function dress(s){
 const v=s.speed;s.plan=[];
 for(const [act,here] of districts[s.stage].entries()){
   const roofs=s.roofs.filter(p=>p.i&&p.i<s.roofs.length-1&&p.act===act);
   const tale={list:here.verse,used:{},count:0,last:0};
   const stacked=s.floors.filter(p=>p.act===act);
   [...roofs,...stacked].sort((a,b)=>a.l-b.l||a.y-b.y).forEach((p,k,all)=>{
     // Later roofs and later stages ask for more. A checkpoint is a rest.
     tale.heat=s.flag?.p===p?1:1+1.7*k/Math.max(1,all.length-1)+.16*s.stage;
     if(p.role){
       // Little headroom under another floor, so those get ideas that stay low.
       const all=tale.list;if(p.role!=='high')tale.list=[...new Set([...here.under||[],...here.verse])];
       for(const [a,z] of Array.isArray(p.free[0])?p.free:[p.free])if(z>a)phrase(s,p,tale,a,z,false);
       tale.list=all;return;
     }
     // Room to land, room to take off, and nothing on top of a set piece.
     const via=s.jumps[p.i]?.via;
     const busy=[[-1e9,p.l+(p.loft?.95:.42)*v],[p.r-(via?.2:.08)*v,1e9]];
     for(const e of s.chefs)if(e.p===p)busy.push(e.gold?[e.mark-.3*v,e.x+.45*v]:['roll','high'].includes(e.type)?[e.x-500,e.x]:[e.x-.35*v,e.x]);
     for(const q of s.pots)if(q.p===p)busy.push([q.x-.35*v,q.x]);
     for(const m of s.walls)if(m.i===p.i)busy.push([m.left-.35*v,1e9]);
     for(const z of s.drums)if(z.i===p.i)busy.push([z.x-.35*v,1e9]);
     if(s.flag?.p===p)busy.push([s.flag.x-30,1e9]);
     busy.sort((a,b)=>a[0]-b[0]);
     let at=busy[0][1],first=true;
     for(const [from,to] of busy.slice(1)){
       if(from>at)phrase(s,p,tale,at+(first?0:.75*v),from,to>=1e9&&from>p.r-.3*v);
       if(to>at){at=to;first=false}
     }
   });
 }
 // Nothing collectible sits inside something solid.
 const inside=c=>s.blocks.some(b=>c.x>b.l-16&&c.x<b.r+16&&c.y>b.y-16&&c.y<b.b+4)
   ||s.floors.some(b=>b.role==='street'&&c.x>b.l-16&&c.x<b.r+16&&c.y>b.y-14&&c.y<b.b+14)
   ||s.ceilings.some(b=>b.low&&c.x>b.l-16&&c.x<b.r+16&&c.y>b.y-14&&c.y<b.y+58&&c.y<b.p.y-30);
 s.coinsList=s.coinsList.filter(c=>!inside(c));s.peppers=s.peppers.filter(c=>!inside(c));
}
// Fill one open stretch with patterns joined by a bounce. It tries every short
// phrase that fits and keeps the best: ideas not seen lately, about as hard as
// the moment asks for, tension followed by release, and no long jog left over.
// `edge`: the stretch runs to a gap.
const FILLER=['cook','guard','ledge','crate'];
function phrase(s,p,tale,from,to,edge){
 const v=s.speed,dry=kit(s,p,true),names=[...tale.list,...FILLER.filter(n=>!tale.list.includes(n))];
 const lids=s.ceilings.filter(c=>!c.low&&c.p===p);
 const fits=(name,end,last)=>{
   const q=patterns[name],x=last?end+(q.read?READ:last.q.rest?LINK+.1:LINK)*v:end;
   const stop=q.make(dry,x,v),tail=(q.rest?edge?.6:.3:edge?.92:.5)*v;
   if(stop+tail>to)return;
   if(!q.low&&lids.some(c=>c.l<stop+.4*v&&c.r>x-.4*v))return;
   if(q.tall&&p.clear)return;
   if(q.tall&&s.decks.some(d=>d.l<stop+.3*v&&d.r>x-.3*v&&d.y>p.y-460&&d.y<p.y))return;
   return {name,q,x,stop,tail};
 };
 let best=[],most=-1e9;
 (function extend(parts,end,last,worth){
   const n=parts.length,idle=(to-end-(last?.tail||0))/v;
   const total=worth-1.2*Math.max(0,idle-.45)**1.6;
   if(total>most){most=total;best=parts}
   if(n===5)return;
   const before=last?last.q.hard:tale.last,want=before===3?1:clamp(tale.heat+(n%2?.4:0),1,3);
   let any=false;
   for(const [i,name] of names.entries()){
     // Never two hard ones in a row.
     if(before===3&&patterns[name].hard===3)continue;
     const pick=fits(name,end,last);if(!pick)continue;any=true;
     const seen=parts.findLastIndex(q=>q.name===name);
     const ago=seen>=0?n-seen:n+tale.count-(tale.used[name]??-99);
     // A district's own ideas first, each once before any comes round again,
     // and valued by how long they play. Filler only plugs a hole.
     const own=i<tale.list.length,fresh=ago>50?2.6:ago===1?-3:1.2-2.4/ago;
     const value=own?fresh*(.5+.5*((pick.stop-pick.x)/v+.6))-.8*Math.abs(pick.q.hard-want)+(want>2.4&&pick.q.hard===3?1.2:0):-.35-(ago>50?0:1.6/ago);
     extend([...parts,pick],pick.stop,pick,worth+value);
   }
   // Nothing suits the space under this ceiling. Carry on beyond it.
   const lid=!any&&lids.find(c=>c.r>end-.4*v&&end<c.r+.4*v);
   if(lid&&lid.r+.41*v<to)extend(parts,lid.r+.41*v,null,worth);
 })([],from,null,0);
 if(!best.length)return;
 for(const q of best){tale.used[q.name]=tale.count++;tale.last=q.q.hard;s.plan.push({name:q.name,hard:q.q.hard,roof:p.i,act:p.act})}
 // Under a ceiling the parts keep their places. Elsewhere they spread out.
 const last=best.at(-1),share=lids.length?0:Math.min((to-last.stop-last.tail)/(best.length+1),.14*v);
 best.forEach((q,i)=>q.q.make(kit(s,p),q.x+share*(i+1),v));
}
// The parts a pattern is made of. A dry kit only measures.
function kit(s,p,dry=false){
 const v=s.speed;
 const block=(x,w,h,kind)=>{p.fixed=true;s.blocks.push({l:x,r:x+w,y:p.y-h,b:p.y,p,kind,n:s.blocks.length})};
 const k={
   coin(x,h){s.coinsList.push({x,y:p.y-h,id:s.coinsList.length})},
   // Coins hang on the path the bird really takes, so following them works.
   flight(x,h,up,t,n=3){for(let i=1;i<=n;i++){const u=t*(i+.35)/(n+1.2);k.coin(x+u*v,h+35+up*u-PULL/2*u*u)}},
   over(x){k.flight(x-TAP*v,0,610,2*TAP)},
   into(x,h=72){k.flight(x-tapTo(h)*v,0,610,tapTo(h))},
   leap(x,h,from=0){k.flight(x,from,640,leapTo(h,from))},
   // A low sign. Returns where a jump buffered underneath leaves the ground.
   slide(x,w){k.bar(x,w);for(let q=x+30;q<x+w-10;q+=52)k.coin(q,22);return x+w+12},
   // Hats one bounce apart at any height, with coins along each bounce.
   row(x,list){
     list.forEach((item,i)=>{
       const [type,h=0,pace=0]=Array.isArray(item)?item:[item],top=hatTop(type,type==='monkey'?0:h);
       if(i){const [was,h0=0]=Array.isArray(list[i-1])?list[i-1]:[list[i-1]],low=hatTop(was,was==='monkey'?0:h0),up=was==='lid'?438:513,t=hopTo(top-low,up);k.flight(x,low,up,t,2);x+=t*v}
       const at=x+meets(type,v,pace);
       if(type==='rider')k.rider(at,h);else if(type==='crow')k.crow(at,h,pace);
       else if(type==='wok'||type==='lid')k.cook(at,type,pace);else k.foe(at,type,h);
     });
     return x;
   },
   spice(x,h){s.peppers.push({x,y:p.y-h})},
   crate(x){block(x-26,52,46,'crate')},
   step(x,w,h){block(x,w,h,'step')},
   cook(x,type,walk=0){const e={x,y:p.y,n:s.chefs.length,type,p,dead:false};if(walk){e.walk=walk;e.lo=x-150}s.chefs.push(e)},
   rider(x,h){s.chefs.push({x,y:p.y-h,n:s.chefs.length,type:'wok',p,dead:false,fly:h})},
   bar(x,w){p.fixed=true;s.ceilings.push({l:x,r:x+w,y:p.y-100,b:p.y-56,low:true,grab:20,ceiling:true,p})},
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
   cloth(x,h,w){p.fixed=true;s.decks.push({l:x-w/2,r:x+w/2,y:p.y-h,deck:true,floor:true,live:true,gad:'cloth',stall:h})}
 };
 if(dry)for(const n of ['coin','spice','crate','step','cook','rider','bar','vent','foe','crow','gust','zap','dash','shelf','cloth'])k[n]=()=>{};
 return k;
}
