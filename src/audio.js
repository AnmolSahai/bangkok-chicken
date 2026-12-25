let audio=null,muted=false,samples={},soundTimes={},best=0;
const recordKey='kick.high.1';
try{best=Number(localStorage.getItem(recordKey))||0;muted=localStorage.getItem('kick.quiet')==='true'}catch{}
// Decoding happens behind the title screen, so the first jump has nothing to
// wait for. Browsers only let the sound start on a tap.
function loadSound(){
  if(audio||muted)return;
  try{
    audio=new (window.AudioContext||window.webkitAudioContext)();
    for(const [name,base] of Object.entries(audioData)){
      const data=Uint8Array.from(atob(base),n=>n.charCodeAt(0));
      audio.decodeAudioData(data.buffer,buffer=>samples[name]=buffer,()=>{});
    }
  }catch{}
}
function initSound(){
  if(muted)return;
  loadSound();
  try{if(audio.state!=='running')audio.resume().catch(()=>{})}catch{}
}
function play(kind,gain=1,speed=1){
  if(muted||!samples[kind]||audio.state!=='running')return;
  if((audio.currentTime-(soundTimes[kind]??-5))<(kind==='coin' ? .05 : .03))return;
  soundTimes[kind]=audio.currentTime;
  const player=audio.createBufferSource(),volume=audio.createGain();
  player.buffer=samples[kind];player.playbackRate.value=speed;volume.gain.value=gain;
  player.connect(volume);volume.connect(audio.destination);player.start();
}
function soundLabel(){
  const button=$('sound'),lab=muted?'Enable sound':'Mute sound';
  button.title=lab+' (M)';button.setAttribute('aria-label',lab);button.setAttribute('aria-pressed',muted?'true':'false');
}
$('sound').onclick=()=>{
  muted=!muted;initSound();soundLabel();
  try{localStorage.setItem('kick.quiet',String(muted))}catch{}
  $('game').focus({preventScroll:true});
};
