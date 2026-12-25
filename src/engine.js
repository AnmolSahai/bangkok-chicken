// The runner's rail moves in depth between roofs. Objects and their shadows
// follow that same curve, including the return trip after missing a gap.
function routeZ(x){
 if(s.boss)return 0;
 // Asked for every part drawn, so start from the roof the last one stood on.
 const all=s.roofs;let i=Math.min(railAt,all.length-1);
 while(i&&x<=all[i-1].r)i--;
 while(i<all.length-1&&x>all[i].r)i++;
 railAt=i;
 const p=all[i],z=railZ(p);
 if(!i||x>=p.l)return z;
 const q=all[i-1],a=clamp((x-q.r)/(p.l-q.r),0,1);
 return mix(railZ(q),z,a*a*(3-2*a));
}
let railAt=0;
const railZ=p=>p.rail??=p.i?53*sin(1.64*p.i+s.stage):0;
const smooth7=t=>clamp(t,0,1)**2*(3-2*clamp(t,0,1));
// Software WebGL benefits more from fewer samples than fewer draws.
function softwareGL(){
 const ctx=document.createElement('canvas').getContext('webgl2');
 if(!ctx)return true;
 const ext=ctx.getExtension('WEBGL_debug_renderer_info');
 const name=ext?ctx.getParameter(ext.UNMASKED_RENDERER_WEBGL):'';
 ctx.getExtension('WEBGL_lose_context')?.loseContext();
 return /swiftshader|llvmpipe|software rasterizer/i.test(name);
}
function createWorld(){
 const lite=softwareGL();
 const element=$('world');
 const gl=element.getContext('webgl2',{alpha:false,stencil:true,antialias:!lite,powerPreference:'high-performance'})||element.getContext('webgl',{alpha:false,stencil:true,antialias:!lite});
 if(!gl)return null;
 const renderer=new T.WebGLRenderer({canvas:element,context:gl,alpha:false,stencil:true,antialias:!lite});
 const camera=new T.PerspectiveCamera(40,1,240,7000),scene=new T.Scene();
 const uni={mist:{value:new T.Color()},sun:{value:new T.Color()},haze:{value:new T.Color()},sky:{value:new T.Color()},
   aspect:{value:1},orb:{value:new T.Vector3()},fogZ:{value:0},light:{value:1}};
 // Color attributes are authored in display space. All solid primitives use
 // the same soft key, lavender bounce and warm edge light, batched per shape.
 // Lighting runs per pixel. Software renderers fall back to per vertex.
 const paintGL=`
 uniform vec3 mist, sun;
 uniform float fogZ,light;
 vec3 paint(vec3 n,vec3 wp,vec3 base){
   vec3 toEye=normalize(cameraPosition-wp);
   vec3 key=normalize(vec3(-.55,.77,.52));
   float d=dot(n,key);
   vec3 skyLight=mix(vec3(.48,.4,.60),vec3(.85,.85,.87),n.y*.5+.5);
   vec3 bounce=skyLight+vec3(.15,.15,.12)*smoothstep(-.84,.34,d);
   vec3 c=base*(bounce+.155*max(0.,d)*vec3(1.,.81,.47));
   c+=.12*pow(max(0.,dot(n,normalize(key+toEye))),16.)*smoothstep(.21,1.,base.r+base.g);
   float rim=pow(clamp(1.-dot(n,toEye),0.,1.),3.)*smoothstep(-.45,.64,n.y);
   c+=rim*sun*.17;
   c-=max(0.,.34-dot(toEye,n))*.13;
   c-=max(c-.91,vec3(0.))*.42;
   float z=max(0.,fogZ-wp.z);
   c*=mix(vec3(.84,.84,1.),vec3(1.),light);
   float fog=smoothstep(160.,2460.,z)*.32+.44*smoothstep(155.,630.,z);
   vec3 veil=mix(mist,mix(mist,vec3(.69,.82,.99),.42*light),smoothstep(970.,1800.,z));
   return mix(c,veil,fog);
 }`;
 const place=`
   vec4 wp=instanceMatrix*vec4(position,1.);
   vec3 d0=instanceMatrix[0].xyz, d1=instanceMatrix[1].xyz, d2=instanceMatrix[2].xyz;`;
 // Trim often shares a plane with the piece behind it. Nudging each instance
 // toward the camera by draw order settles every tie, so nothing shimmers.
 const settle=renderer.capabilities.isWebGL2?'gl_Position.z-=float(gl_InstanceID)*4e-7*gl_Position.w;':'';
 const facing=`normalize(mat3(instanceMatrix)*(normal/vec3(dot(d0,d0),dot(d1,d1),dot(d2,d2))))`;
 const solid=new T.ShaderMaterial(lite?{uniforms:uni,vertexShader:`varying vec3 rgb;${paintGL}
 void main(){${place}
   rgb=paint(${facing},wp.xyz,instanceColor);
   gl_Position=projectionMatrix*viewMatrix*wp;${settle}
 }`,fragmentShader:`varying vec3 rgb;void main(){gl_FragColor=vec4(rgb,1.);}`}:
 {uniforms:uni,vertexShader:`varying vec3 vn,vp,vc;
 void main(){${place}
   vn=${facing};vp=wp.xyz;vc=instanceColor;
   gl_Position=projectionMatrix*viewMatrix*wp;${settle}
 }`,fragmentShader:`varying vec3 vn,vp,vc;${paintGL}
 void main(){gl_FragColor=vec4(paint(normalize(vn),vp,vc),1.);}`});
 // Boxes get a rounded edge from the same maths as a true fillet: near an
 // edge the normal leans toward its neighbour, so every corner catches light.
 const bevelled=lite?solid:new T.ShaderMaterial({uniforms:uni,vertexShader:`
 varying vec3 at,vp,vc,half3;varying mat3 turn;
 void main(){${place}
   vec3 size=vec3(length(d0),length(d1),length(d2));
   at=position*size;half3=size*.5;turn=mat3(d0/size.x,d1/size.y,d2/size.z);
   vp=wp.xyz;vc=instanceColor;
   gl_Position=projectionMatrix*viewMatrix*wp;${settle}
 }`,fragmentShader:`varying vec3 at,vp,vc,half3;varying mat3 turn;${paintGL}
 void main(){
   float r=min(3.2,.42*min(half3.x,min(half3.y,half3.z)));
   vec3 q=max(abs(at)-half3+r,vec3(0.))*sign(at);
   gl_FragColor=vec4(paint(normalize(turn*(q+at*1e-5)),vp,vc),1.);
 }`});
 const shadow=new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:`
   varying vec2 st;void main(){st=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.0);}
 `,fragmentShader:`varying vec2 st;void main(){float v=dot(st,st);gl_FragColor=vec4(.117,.039,.19,${lite?'.44':'.34'}*(1.-smoothstep(.0,.98,v)));}`});
 const skyDome=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:uni,depthWrite:false,
   vertexShader:`varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,1.,1.);}`,
   fragmentShader:`varying vec2 at;uniform vec3 sky, haze, sun,orb;uniform float aspect;
    void main(){
     vec3 c=mix(haze,sky,smoothstep(.35,.985,at.y));
     float d=length((at-orb.xy)*vec2(aspect,1.))/orb.z;
     c+=sun*(.26*exp(-.66*d)+.135*exp(-.17*d));
     c=mix(c,vec3(1.,.985,.81),1.-smoothstep(.98,1.,d));
     gl_FragColor=vec4(c,1.);
    }`}));
 skyDome.frustumCulled=false;skyDome.renderOrder=5;scene.add(skyDome);
 const batches=[];
 function batch(geo,count,mat=solid){
   const m=new T.InstancedMesh(geo,mat,count);
   m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);
   m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(count*3),3).setUsage(T.DynamicDrawUsage);
   scene.add(m);batches.push(m);return m;
 }
 const box=batch(new T.BoxGeometry(1,1,1),4700,bevelled),sphere=batch(new T.SphereGeometry(.5,lite?10:28,lite?7:18),2600),
  lo=batch(new T.SphereGeometry(.5,lite?6:14,lite?4:9),2000),rod=batch(new T.CylinderGeometry(.5,.5,1,lite?9:24),2250),
  cone=batch(new T.CylinderGeometry(0,.5,1,lite?10:20),900),blob=batch(new T.PlaneGeometry(1,1),96,shadow);
 // Silhouette ink follows animated limbs in perspective, even on a turn.
 // Cylinders blend cap and side normals so their outline never splits.
 const inkOf=round=>new T.ShaderMaterial({vertexShader:`
   void main(){${place}
     vec4 eye=viewMatrix*wp;
     vec3 m=${round?facing:'normalize(mat3(d0/length(d0),d1/length(d1),d2/length(d2))*normalize(vec3(position.x*2.,position.y*1.3,position.z*2.)))'};
     vec2 n=(mat3(viewMatrix)*m).xy;
     n*=min(1.,length(n)*1.8)/max(.001,length(n));
     vec4 p=projectionMatrix*eye;
     p.xy+=n*vec2(projectionMatrix[0][0],projectionMatrix[1][1])*2.25;
     vec4 back=projectionMatrix*(eye-vec4(0.,0.,18.,0.));
     p.z=back.z/back.w*p.w;
     gl_Position=p;
   }`,fragmentShader:`void main(){gl_FragColor=vec4(.17,.105,.19,1.);}`});
 const rimBall=batch(new T.SphereGeometry(.5,lite?10:24,lite?7:15),900,inkOf(true));
 const rimRod=batch(new T.CylinderGeometry(.5,.5,1,lite?10:24),500,inkOf(false));
 // Characters cast their real silhouette. Each part is flattened along the
 // light onto the roof it stands over, clipped to that roof, and drawn once
 // per pixel so overlapping limbs never darken twice.
 const flat=new T.ShaderMaterial({transparent:true,depthWrite:false,
   stencilWrite:true,stencilRef:1,stencilFunc:517,stencilZPass:7681,vertexShader:`
   attribute vec4 area;varying vec3 at;varying vec4 zone;varying float high;
   void main(){
     vec4 wp=instanceMatrix*vec4(position,1.);
     high=max(0.,wp.y-area.x);
     wp.x+=high*.36;wp.z-=high*.34;wp.y=area.x+1.5;
     at=wp.xyz;zone=area;gl_Position=projectionMatrix*viewMatrix*wp;
   }`,fragmentShader:`varying vec3 at;varying vec4 zone;varying float high;
   void main(){
     float deck=step(500.,zone.w),z=at.z-zone.w+deck*1000.;
     if(at.x<zone.y||at.x>zone.z||abs(z)>mix(79.,47.,deck))discard;
     gl_FragColor=vec4(.15,.05,.24,.30*(1.-smoothstep(70.,330.,high)));
   }`});
 function caster(geo,count){
   geo.setAttribute('area',new T.InstancedBufferAttribute(new Float32Array(count*4),4).setUsage(T.DynamicDrawUsage));
   const m=batch(geo,count,flat);m.renderOrder=3;m.area=geo.attributes.area;return m;
 }
 const casts=lite?null:new Map([[box,caster(new T.BoxGeometry(1,1,1),200)],[sphere,caster(new T.SphereGeometry(.5,14,9),700)],
   [rod,caster(new T.CylinderGeometry(.5,.5,1,12),300)],[cone,caster(new T.CylinderGeometry(0,.5,1,8),160)]]);
 if(casts)casts.set(lo,casts.get(sphere));
 let ground=null;
 let layer=0;
 const pos=new T.Vector3(),scale=new T.Vector3(),quat=new T.Quaternion(),euler=new T.Euler(),up=new T.Vector3(0,1,0),dir=new T.Vector3();
 const mm=new T.Matrix4(),tmp=new T.Matrix4(),stack=Array.from({length:24},()=>new T.Matrix4());
 let index=0,blend=0,stain=0,lane=false,distant=false;
 function begin(){
   const colors=stageColors();uni.sky.value=colors[0];uni.haze.value=colors[1];uni.sun.value=colors[3];
   uni.mist.value=colors[1].clone().lerp(colors[0],.2);
   uni.aspect.value=W/H;uni.orb.value.set(.78-.13*farX/s.finish,.665-.14*farX/s.finish,Math.min(48/H,.073));
   uni.light.value=stageLight();
   const factor=lite?Math.min(1,Math.sqrt(543000/(canvas.width*canvas.height))):1;
   const rw=Math.round(canvas.width*factor),rh=Math.round(canvas.height*factor);
   if(element.width!==rw||element.height!==rh)renderer.setSize(rw,rh,false);
   const D=1310;
   const centerX=viewX+W*.5+shake*sin(time*81),centerY=Y-H*.5-cameraY+shake*sin(time*104)*.52;
   const tilt=.131+.024*startCam+.026*s.slide;
   const yaw=-.083-.143*startCam+.045*climbCam+.052*sin(farX*.0021);
   const z=cameraDepth;uni.fogZ.value=z;
   camera.aspect=W/H;camera.fov=Math.atan(H*(1+punch+(!s.boss&&H<920?startCam*.166:0))/(2*D))*360/PI;
   camera.position.set(centerX+sin(yaw)*cos(tilt)*D,centerY+sin(tilt)*D,z+cos(yaw)*cos(tilt)*D);
   camera.lookAt(centerX,centerY,z);camera.updateProjectionMatrix();camera.updateMatrixWorld();
   for(const m of batches)m.count=0;
   lane=false;distant=true;layer=index=blend=0;
   return colors;
 }
 function end(){
   for(const m of batches){
     m.visible=m.count>0;
     if(!m.visible)continue;
     for(const a of m.area?[m.instanceMatrix,m.area]:[m.instanceMatrix,m.instanceColor]){
       a.clearUpdateRanges();a.addUpdateRange(0,m.count*a.itemSize);a.needsUpdate=true;
     }
   }
   renderer.render(scene,camera);
 }
 function push(x,y,z,rx=0,ry=0,rz=0,k=1,ky=1){
   if(lane&&!index)z+=routeZ(x);
   pos.set(x,y,z);scale.set(k/Math.sqrt(ky),k*ky,k/Math.sqrt(ky));quat.setFromEuler(euler.set(rx,ry,rz));
   tmp.compose(pos,quat,scale);stack[index+1].multiplyMatrices(stack[index],tmp);index++;
 }
 function draw(m,x,y,z,w,h,d,c,a=0,b=0,r=0,rot=false){
   if(!(w>0&&h>0&&d>0))return;
   if(lane&&!index)z+=routeZ(x);
   if(!rot&&!(a||b||r)){
     tmp.set(w,0,0,x,0,h,0,y,0,0,d,z,0,0,0,1);
   }else{
     if(!rot)quat.setFromEuler(euler.set(a,b,r));
     tmp.compose(pos.set(x,y,z),quat,scale.set(w,h,d));
   }
   const n=m.count++,mat=index?mm.multiplyMatrices(stack[index],tmp):tmp;m.setMatrixAt(n,mat);
   if((layer===4||layer===3)&&w>=10&&d>=7&&(m===sphere||m===lo||m===rod)){
     const rim=m===rod?rimRod:rimBall;
     if(layer===4||w>=14)rim.setMatrixAt(rim.count++,mat);
   }
   if(ground&&w>=5){
     const m2=casts.get(m),i=m2.count++;
     m2.setMatrixAt(i,mat);m2.area.setXYZW(i,...ground);
   }
   if(typeof c==='string')c=parseInt(c.slice(1),16);
   const j=n*3,ar=m.instanceColor.array;
   ar[j]=mix(c>>16,stain>>16,blend)/255;
   ar[j+1]=mix((c>>8)&255,(stain>>8)&255,blend)/255;
   ar[j+2]=mix(c&255,stain&255,blend)/255;
 }
 function beam(x,y,z,x2,y2,z2,w,c){
   dir.set(x2-x,y2-y,z2-z);const len=dir.length();
   quat.setFromUnitVectors(up,dir.normalize());
   draw(rod,(x+x2)/2,(y+y2)/2,(z+z2)/2,w,len,w,c,0,0,0,true);
 }
 // Compile every shader and allocate every buffer now. Left alone, the driver
 // does both the first time a shape appears, in the middle of a run.
 function warm(){
   begin();tmp.makeScale(1e-4,1e-4,1e-4);tmp.setPosition(0,-1e5,0);
   for(const m of batches){m.setMatrixAt(0,tmp);m.count=1}
   renderer.compile(scene,camera);end();
 }
 return {begin,end,push,lite,warm,layer(v){layer=v},rod:beam,pop(){index--},tint(c,a){stain=c;blend=a},
   cast(p){ground=p&&casts?[-p.y,p.l,p.r,routeZ(s.boss?0:clamp(s.x,p.l,p.r))*(p.deck?1:0)+(p.deck?1000:routeZ(p.l+1))]:null},
   course(){lane=true;distant=false},
   box:draw.bind(null,box),cyl:draw.bind(null,rod),cone:draw.bind(null,cone),
   ball(x,y,z,w,h,d,c,rx,ry,rz){draw(w<14||distant&&w<110?lo:sphere,x,y,z,w,h,d,c,rx,ry,rz)},
   shadow(x,y,z,w,d,angle=0){push(x,y+1,z,0,0,angle);draw(blob,0,0,0,w,d,1,0,-PI*.5);index--},
   near(x,margin=150){return x>=viewX-margin-50&&x<=viewX+W+margin+50},
   project(x,y,z=0){const q=pos.set(x,y,z+routeZ(x)).project(camera);return [(1+q.x)*W/2,(1-q.y)*H/2]},
   debug(){return [batches.map(m=>m.count),renderer.info.render.triangles,index,renderer.info.render.calls]},
   renderer};
}
const world7=createWorld()||fallback7();
