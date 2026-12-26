let W=1000,H=620,Y=420,anchor=210,viewX=0,time=0,s,shake=0,particles=[],tossed=[],labels=[],dust=[],echo=[];
// Follow the course with a soft vertical dead zone. The entire shaft stays
// framed while the character changes direction on a wall push.
let cameraY=0,farX=0,cameraDepth=0,startCam=0,climbCam=0,punch=0;
const lens={};
// Where the eye sits: how far back, how high and how far round the street.
// `soft` veils whatever stands behind the course.
function aim7(){
 return {D:1310,tilt:.131+.024*startCam+.026*s.slide,yaw:-.083-.143*startCam+.045*climbCam+.052*sin(farX*.0021),soft:0};
}
function floorLine(){return cameraY}
// How much the view belongs to a wall shaft: eases in on the approach, holds
// through the climb, and lets go on the way down the far side.
function shaftNear(){
 const m=s.walls.find(z=>s.x>z.left-420&&s.x<z.bottom);
 if(!m)return 0;
 return smooth7((s.x-m.left+420)/400)*(1-smooth7((s.x-m.lip)/(m.bottom-m.lip)));
}
// On split levels the view follows the floor the bird is on, and dips on the
// way in so that every floor can be seen before one has to be chosen.
function levelView(y){
 if(s.ground||s.mantle||lens.lane===undefined)lens.lane=s.y;
 else if(s.y>lens.lane+60)lens.lane=s.y-60;
 for(const q of s.splits){
   if(s.x<q.l-560||s.x>q.r+300)continue;
   // Once the bird is below the street there is only one place it can land.
   if(q.low!==null&&!s.ground&&s.vy>0&&s.y>q.y+12&&s.x<q.r)lens.lane=Math.max(lens.lane,q.low);
   const near=smooth7((s.x-q.l+560)/360),past=1-smooth7((s.x-q.r+90)/330),k=near*past;
   const inside=smooth7((s.x-q.l+40)/160);
   const peek=q.low===null?0:Math.max(0,q.low-y+Y-H+30)*mix(1,.4,inside);
   const lane=clamp(lens.lane-y,-RISE-60,DROP)*.7*inside;
   return y+k*(lane>0?Math.max(lane,peek):lane+peek);
 }
 return y;
}
function camTarget(){
 if(s.boss)return {x:-anchor,y:0,k:0};
 let y=0;
 for(const j of s.jumps){
   const a=(j.via==='levels'?j.land.l-420:j.edge)-(j.launch?40:115),b=j.land.l+(j.launch?180:67);
   if(s.x<a)break;
   const f=clamp((s.x-a)/(b-a),0,1);
   y=mix(j.y,j.land.y,f*f*(3-2*f));
 }
 y=levelView(y);
 const k=shaftNear();
 // Inside a shaft both walls are already in frame, so bouncing between them
 // never drags the city from side to side. Anywhere else the view goes back
 // with the bird, and opens up space on the side it is heading for.
 let fx=s.x;
 if(lens.fx!==undefined&&fx<lens.fx)fx=Math.max(fx,Math.min(lens.fx,fx+mix(24,190,s.rewind>0?0:k)));
 lens.fx=fx;
 // Both faces of a shaft stay in frame, even on a narrow phone.
 const x=fx-anchor-Math.max(k*Math.max(0,360-anchor),(lens.back||0)*Math.max(0,Math.min(300,W*.4)-anchor));
 const bound=mix(Math.min(232,H*.32),Math.min(150,H*.2),k);
 const aim=s.exitRamp&&s.ground?slopeY(s.exitRamp,s.x+51):s.y;
 const extra=Math.max(0,y-aim-bound);
 // Make room for the egg above each cook before the takeoff.
 let look=0;
 if(H<920){
   for(const e of s.chefs){
     if(!e.gold)continue;
     const d=e.x-s.x;
     if(d< -410||d>800)continue;
     look=Math.max(look,clamp((800-d)/405,0,1)*clamp((d+410)/315,0,1));
   }
 }
 look*=Math.min(104,Math.max(0,560-Y))*(s.state==='ready'?.70:1);
 return {x,k,y:y-Math.max(look*(1-k),extra*mix(.72,1,k))};
}
function centerCam(){
 lens.fx=lens.lane=undefined;lens.back=lens.b=0;
 const a=camTarget();
 viewX=a.x;cameraY=a.y;
 farX=s.boss?s.finish:s.x;
 lens.fx=lens.lane=undefined;
 startCam=s.state==='ready'?1:0;cameraDepth=routeZ(s.x);
 climbCam=shaftNear();
 lens.x=lens.y=lens.z=lens.p=punch=0;
}
function chase(dt){
 const back=s.state==='run'&&!s.boss&&(s.dir<0||s.rewind>0);
 lens.back=follow(lens,'b',lens.back||0,back?1:0,back?11:4.5,dt);
 const a=camTarget();
 viewX=s.boss?a.x:follow(lens,'x',viewX,a.x,s.rewind>0?24:mix(24,9,a.k),dt);
 cameraY=follow(lens,'y',cameraY,a.y,s.exitRamp&&s.ground?17:mix(10.5,8,a.k),dt);
 if(s.state==='run'&&cameraY>s.y+Y-155){cameraY=s.y+Y-155;lens.y=Math.min(lens.y,s.vy)}
 // The lens widens with speed and tightens on the winning blow.
 const fast=clamp((-s.vy-520)/420,0,1)*.035+(s.rush>0?.03:0)+.008*flowTier(s)+(s.dive?-.018:0);
 punch=follow(lens,'p',punch,reduced?0:s.state==='clear'&&s.boss?-.13:s.state==='run'?fast:0,7,dt);
 farX=Math.max(farX,s.x);
 startCam=mix(startCam,s.state==='ready'?1:0,1-Math.exp(-dt*3.4));
 climbCam=mix(climbCam,a.k,1-Math.exp(-dt*4));
 cameraDepth=follow(lens,'z',cameraDepth,routeZ(s.x+21),9,dt);
}
