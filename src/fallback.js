// Canvas painter for devices without a WebGL context. It consumes the same
// primitive stream, model transforms and camera as the hardware renderer.
function fallback7(){
 const element=$('world'),ctx=element.getContext('2d',{alpha:false});
 const cam=new T.PerspectiveCamera(40,1,12,11000),vp=new T.Matrix4(),shape=new T.Matrix4();
 const stack=Array.from({length:24},()=>new T.Matrix4()),p=new T.Vector3(),v=new T.Vector3(),up=new T.Vector3(0,1,0);
 const q=new T.Quaternion(),euler=new T.Euler(),tmp=new T.Matrix4(),tr=new T.Matrix4();
 let index,layer,lane,stain,blend,mist,n;
 const pool=[],queue=[];
 const rgb=(r,g,b)=>'rgb('+Math.round(r)+','+Math.round(g)+','+Math.round(b)+')';
 const paint=c=>rgb(c.r*255,c.g*255,c.b*255);
 function begin(){
   lane=false;layer=index=blend=stain=n=0;queue.length=0;
   const colors=stageColors();
   mist=colors[1].clone().lerp(colors[0],.2);
   if(element.width!==canvas.width||element.height!==canvas.height){
     element.width=canvas.width;element.height=canvas.height;
   }
   ctx.setTransform(element.width/W,0,0,element.height/H,0,0);
   const sky=ctx.createLinearGradient(0,0,0,H*.72);
   sky.addColorStop(0,paint(colors[0]));sky.addColorStop(1,paint(colors[1]));
   ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
   const sx=W*(.78-.13*farX/s.finish),sy=H*(.335+.14*farX/s.finish),r=Math.min(48,H*.073);
   const sun=ctx.createRadialGradient(sx,sy,r*.98,sx,sy,r*4.5);
   sun.addColorStop(0,'#fffbd1');sun.addColorStop(.01,'#ffdf7755');sun.addColorStop(1,'#ffdf7700');
   ctx.fillStyle=sun;ctx.fillRect(0,0,W,H);
   const D=1310;
   const centerX=viewX+W*.5+shake*sin(time*81),centerY=Y-H*.5-cameraY+shake*sin(time*104)*.52;
   const tilt=.131+.024*startCam+.026*s.slide;
   const yaw=-.083-.143*startCam+.045*climbCam+.052*sin(farX*.0021);
   const z=cameraDepth;
   cam.aspect=W/H;cam.fov=Math.atan(H/(2*D))*360/PI;
   cam.position.set(centerX+sin(yaw)*cos(tilt)*D,centerY+sin(tilt)*D,z+cos(yaw)*cos(tilt)*D);
   cam.lookAt(centerX,centerY,z);cam.updateProjectionMatrix();cam.updateMatrixWorld();
   vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
   return colors;
 }
 function push(x,y,z,rx=0,ry=0,rz=0,k=1,ky=1){
   if(lane&&!index)z+=routeZ(x);
   tmp.compose(p.set(x,y,z),q.setFromEuler(euler.set(rx,ry,rz)),v.set(k/Math.sqrt(ky),k*ky,k/Math.sqrt(ky)));
   stack[index+1].multiplyMatrices(stack[index],tmp);index++;
 }
 function draw(kind,x,y,z,w,h,d,c,a=0,b=0,r=0,rot=false){
   if(!(w>0&&h>0&&d>0))return;
   if(lane&&!index)z+=routeZ(x);
   if(!rot)q.setFromEuler(euler.set(a,b,r));
   tmp.compose(p.set(x,y,z),q,v.set(w,h,d));
   tr.multiplyMatrices(stack[index],tmp);
   const e=tr.elements,depth=e[14],dz=cameraDepth-depth;
   const fog=.57*smooth7((dz-150)/2340)+.32*smooth7((dz-155)/475);
   if(typeof c==='string')c=parseInt(c.slice(1),16);
   const light=s.stage===3?.9:1;
   const item=pool[n]||(pool[n]={m:new T.Matrix4()});
   item.kind=kind;item.m.copy(tr);
   item.r=mix(light*mix(c>>16,stain>>16,blend),255*mist.r,fog);
   item.g=mix(light*mix(c>>8&255,stain>>8&255,blend),255*mist.g,fog);
   item.b=mix(mix(c&255,stain&255,blend),255*mist.b,fog);
   item.order=layer*1e5+depth+.095*e[13];
   item.lit=dz<330;
   queue.push(item);n++;
 }
 function beam(x,y,z,x2,y2,z2,w,c){
   v.set(x2-x,y2-y,z2-z);const len=v.length();
   q.setFromUnitVectors(up,v.normalize());
   draw(1,(x+x2)/2,(y+y2)/2,(z+z2)/2,w,len,w,c,0,0,0,true);
 }
 // Box corner bits correspond to local x, y and z. Faces wind outward.
 const faces=[[0,2,3,1],[4,5,7,6],[0,4,6,2],[1,3,7,5],[0,1,5,4],[2,6,7,3]];
 const points=Array.from({length:8},()=>({x:0,y:0}));
 function vertex(i,a,b,c){
   const e=shape.elements,sc=.5/Math.max(6,e[3]*a+e[7]*b+e[11]*c+e[15]);
   const pt=points[i];
   pt.x=W*(.5+(e[0]*a+e[4]*b+e[8]*c+e[12])*sc);
   pt.y=H*(.5-(e[1]*a+e[5]*b+e[9]*c+e[13])*sc);
   return pt;
 }
 function shade(o,l=1){return rgb(o.r*l,o.g*l,o.b*(.85*l+.15))}
 function solid(o){
   for(let i=0;i<8;i++)vertex(i,(i&1)-.5,(i>>1&1)-.5,(i>>2)-.5);
   const e=o.m.elements;
   for(let i=0;i<6;i++){
     const f=faces[i],a=points[f[0]],b=points[f[1]],c=points[f[2]],d=points[f[3]];
     if((b.x-a.x)*(c.y-a.y)>=(c.x-a.x)*(b.y-a.y))continue;
     const j=[8,8,0,0,4,4][i];
     const light=(-.25*e[j]+.33*e[j+1]+.12*e[j+2])*(i%2?1:-1)/hypot(e[j],e[j+1],e[j+2]);
     ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
     ctx.lineTo(c.x,c.y);ctx.lineTo(d.x,d.y);ctx.closePath();
     ctx.fillStyle=shade(o,.84+light*(o.lit?1:.54));ctx.fill();
   }
 }
 // Principal radii of the projected ellipsoid. The same calculation
 // flattens the two circular end caps of a cylinder into ellipses.
 function rounded(o,x,y){
   const e=shape.elements,z=e[15],u=e[12]/z,vv=e[13]/z;
   let xx=0,yy=0,xy=0;
   for(let j=0;j<12;j+=4){
     if(j===4&&(o.kind===1||o.kind===2))continue;
     const a=(e[j]-u*e[j+3])*W/(4*z),b=-(e[j+1]-vv*e[j+3])*H/(4*z);
     xx+=a*a;yy+=b*b;xy+=a*b;
   }
   const diff=hypot(xx-yy,2*xy);
   const ra=Math.sqrt((xx+yy+diff)*.5),rb=Math.sqrt(Math.max(.015,(xx+yy-diff)*.5));
   const angle=.5*atan2(2*xy,xx-yy);
   if(!(ra>.15))return;
   ctx.fillStyle=shade(o);
   if(o.kind===1||o.kind===2){
     const a=vertex(0,0,-.5,0),b=vertex(1,0,.5,0);
     const rx=ra*cos(angle),ry=ra*sin(angle),k=o.kind===1?1:0;
     if(o.lit&&ra>3){
       const g=ctx.createLinearGradient(x-rx,y-ry,x+rx,y+ry);
       g.addColorStop(0,shade(o,.85));g.addColorStop(.34,shade(o,1.1));g.addColorStop(1,shade(o,.74));ctx.fillStyle=g;
     }
     ctx.beginPath();ctx.moveTo(a.x-rx,a.y-ry);ctx.lineTo(b.x-k*rx,b.y-k*ry);
     ctx.lineTo(b.x+k*rx,b.y+k*ry);ctx.lineTo(a.x+rx,a.y+ry);ctx.closePath();ctx.fill();
     const end=e[7]<0?b:a;
     if(end===b&&!k)return;
     ctx.fillStyle=shade(o,end===b?1.11:.81);
     x=end.x;y=end.y;
   }else if(o.kind===4)ctx.fillStyle='rgba(31,8,40,.29)';
   else if(o.lit&&ra>4){
     const g=ctx.createRadialGradient(x-ra*.22,y-rb*.24,0,x,y,ra);
     g.addColorStop(0,shade(o,1.16));g.addColorStop(.51,shade(o,1));g.addColorStop(1,shade(o,.73));ctx.fillStyle=g;
   }
   ctx.beginPath();ctx.ellipse(x,y,ra,rb,angle,0,2*PI);ctx.fill();
 }
 function end(){
   queue.sort((a,b)=>a.order-b.order);
   for(const item of queue){
     shape.multiplyMatrices(vp,item.m);
     const e=shape.elements,z=e[15];
     if(z<1)continue;
     if(abs(e[12])>z+.6*(abs(e[0])+abs(e[4])+abs(e[8])+abs(e[3])+abs(e[7])+abs(e[11])))continue;
     if(abs(e[13])>z+.6*(abs(e[1])+abs(e[5])+abs(e[9])+abs(e[3])+abs(e[7])+abs(e[11])))continue;
     if(item.kind===0)solid(item);
     else rounded(item,W*.5*(1+e[12]/z),H*.5*(1-e[13]/z));
   }
 }
 return {begin,end,push,rod:beam,pop(){index--},tint(c,a){stain=c;blend=a},
   course(){lane=true;layer=1},layer(value){layer=value},
   box:draw.bind(null,0),cyl:draw.bind(null,1),cone:draw.bind(null,2),ball:draw.bind(null,3),
   shadow(x,y,z,w,d,angle=0){push(x,y+1,z,0,0,angle);draw(4,0,0,0,w,d,.001,0,-PI*.5);index--},
   near(x,margin=150){return x>=viewX-margin-50&&x<=viewX+W+margin+50},
   project(x,y,z=0){const point=p.set(x,y,z+routeZ(x)).project(cam);return [(1+point.x)*W/2,(1-point.y)*H/2]},
   debug(){return [[queue.length],0,index,0]},renderer:null};
}
