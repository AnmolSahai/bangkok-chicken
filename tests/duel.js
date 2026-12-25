// Replays use ordinary press and release with no internal assistance.
function crown(s,emit=()=>{},delay=.24,hold=.22,fruit=.42){
 let releaseTime=-1,seen=null,latency=0;
 for(let i=0;i<STEP**-1*66&&s.state==='run';i++){
  if(s.age>=releaseTime&&s.held)release(s);
  const b=s.boss,shot=s.shots.find(q=>q.type==='roll');
  let cue=b.mode==='charge'?'charge':shot&&shot.x<203&&shot.x>0?'roll':null;
  if(cue!==seen){latency=0;seen=cue}
  if(cue&&latency<delay&&latency+STEP>=delay){
    press(s,emit);releaseTime=s.age+(cue==='charge'?hold:fruit)
  }
  latency+=STEP;
  advance(s,STEP,emit);
 }
 return [s.hearts,s.state,s.found,s.boss.hp,s.age];
}
