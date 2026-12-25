let W=1000,H=620,Y=420,anchor=210,viewX=0,time=0,s,shake=0,particles=[],tossed=[],labels=[],dust=[],echo=[];
// Follow the course with a soft vertical dead zone. The entire shaft stays
// framed while the character changes direction on a wall push.
let cameraY=0,farX=0,cameraDepth=0,startCam=0,climbCam=0;
function floorLine(){return cameraY}
function camTarget(){
 if(s.boss)return {x:-anchor,y:0};
 let y=0;
 for(const j of s.jumps){
   const a=j.edge-(j.launch?40:115),b=j.land.l+(j.launch?180:67);
   if(s.x<a)break;
   const f=clamp((s.x-a)/(b-a),0,1);
   y=mix(j.y,j.land.y,f*f*(3-2*f));
 }
 let x=s.x-anchor;
 const m=s.wall?.m||s.wallLeap?.m||s.exitRamp||s.walls.find(z=>z.right-s.x>0&&z.right-s.x<840);
 if(m){
   const pin=Math.max((m.left+m.right-W)*.5,m.right-31-anchor-502);
   if(s.wall||s.wallLeap)x=pin;
   else if(s.exitRamp){
     const t=clamp((s.x-m.right+31)/849,0,1);
     x-=((m.right-31)-anchor-pin)*(1-t*t*(3-2*t));
   }else{
     const t=clamp((s.x-m.right+840)/809,0,1);
     x-=((m.right-31)-anchor-pin)*t*t*(3-2*t);
   }
 }
 const climb=!!(s.wall||s.wallLeap||s.exitRamp);
 const bound=climb?Math.min(128,H*.145):Math.min(232,H*.32);
 let aim=s.exitRamp&&s.ground?slopeY(s.exitRamp,s.x+51):s.y;
 if(s.wall)aim=Math.min(aim,s.wall.m.y-s.wall.index*165-77);
 if(s.wallLeap)aim-=58*(1-s.wallLeap.age/s.wallLeap.duration);
 if(s.wall||s.wallLeap)aim=Math.min(aim,m.y-103);
 const extra=Math.max(0,y-aim-bound);
 // Make room for the egg above each cook before the takeoff.
 let look=0;
 if(!climb&&H<920){
   for(const e of s.chefs){
     if(!e.gold)continue;
     const d=e.x-s.x;
     if(d< -410||d>800)continue;
     look=Math.max(look,clamp((800-d)/405,0,1)*clamp((d+410)/315,0,1));
   }
 }
 look*=Math.min(104,Math.max(0,560-Y))*(s.state==='ready'?.70:1);
 return {x,y:y-Math.max(look,climb?extra:extra*.72)};
}
function centerCam(){
 const a=camTarget();
 viewX=a.x;cameraY=a.y;
 farX=s.boss?s.finish:s.x;
 startCam=s.state==='ready'?1:0;cameraDepth=routeZ(s.x);
 climbCam=s.wall||s.wallLeap?1:0;
}
function chase(dt){
 const a=camTarget();
 viewX=s.boss?a.x:mix(viewX,a.x,1-Math.exp(-dt*14));
 cameraY=mix(cameraY,a.y,1-Math.exp(-dt*(s.exitRamp?10:s.wall||s.wallLeap?8:5.9)));
 cameraY=Math.min(cameraY,s.y+Y-155);
 farX=Math.max(farX,s.x);
 startCam=mix(startCam,s.state==='ready'?1:0,1-Math.exp(-dt*3.4));
 climbCam=mix(climbCam,s.wall||s.wallLeap?1:0,1-Math.exp(-dt*4));
 cameraDepth=mix(cameraDepth,routeZ(s.x+21),1-Math.exp(-dt*5));
}
