// The picture, pass by pass. Every shape in the game is modelled in code and
// drawn as an instance of one of a few procedural meshes, so a whole street
// is a dozen draw calls. Falls back to the plain painter without WebGL 2.
const smooth7=t=>clamp(t,0,1)**2*(3-2*clamp(t,0,1));
const TIERS=[
 {name:'Low',budget:1100000,shadow:0,detail:0,rays:0,fog:0,samples:0,bloom:0,march:5,air:.4},
 {name:'Medium',budget:1500000,shadow:1024,detail:1,rays:0,fog:9,samples:2,bloom:4,march:8,air:.7},
 {name:'High',budget:2600000,shadow:2048,detail:1,rays:8,fog:16,samples:4,bloom:5,march:14,air:1}
];
// What a colour is made of. Paint by default; gold is metal, browns are wood,
// greys are stone, and thin warm panes are lit windows.
const stuff7=new Map();
function made(c,shape,thin,layer,big){
 const key=c*16+shape*4+(thin?2:0)+(big?1:0)+(layer>=4?2**29:layer===3?2**30:0);let m=stuff7.get(key);if(m)return m;
 const r=(c>>16)/255,g=(c>>8&255)/255,b=(c&255)/255,v=Math.max(r,g,b),lo=Math.min(r,g,b),d=v-lo,sat=v?d/v:0;
 let h=!d?0:v===r?((g-b)/d+6)%6:v===g?(b-r)/d+2:(r-g)/d+4;h*=60;
 //  id, roughness, metal, glow
 if(layer>=4)m=v<.3?[7,.34,0,0]:h>30&&h<56&&sat>.8&&v>.95&&shape===3?[2,.3,.9,0]:[7,.62,0,0];
 else if(h>33&&h<54&&sat>.6&&v>.84)m=[2,layer===3?.2:.34,.92,layer===3?.05:0];
 else if(layer===3)m=[0,.3,0,.02];
 else if(thin&&h>22&&h<58&&sat>.22&&sat<=.62&&v>.86)m=[8,.35,0,.16];
 else if(thin&&h>165&&h<215&&v>.62)m=[6,.07,0,.03];
 else if(h>70&&h<172&&sat>.2)m=shape===1||shape===5?[5,.72,0,0]:[0,.6,0,0];
 else if(h>10&&h<42&&sat>.3&&sat<.82&&v<.93)m=[1,.62,0,0];
 else if(sat<.17&&v<.93)m=[3,.74,0,0];
 else if(v<.32)m=[0,.5,0,0];
 else m=[0,shape===1?.5:.56,0,0];
 stuff7.set(key,m);return m;
}
function createWorld(){
 const element=$('world'),gl=element.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'high-performance'});
 if(!gl||!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float'))return null;
 gl.getExtension('OES_texture_float_linear');
 const info=gl.getExtension('WEBGL_debug_renderer_info'),soft=/swiftshader|llvmpipe|software/i.test(info?gl.getParameter(info.UNMASKED_RENDERER_WEBGL):'');
 // ---- Programs ----
 const compile=(type,src)=>{const o=gl.createShader(type);gl.shaderSource(o,src);gl.compileShader(o);return o};
 function program(vs,fs){
   const p=gl.createProgram(),a=compile(gl.VERTEX_SHADER,vs),b=compile(gl.FRAGMENT_SHADER,fs);gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);
   const at={};let ready=false;
   return {use(){
     if(!ready){ready=true;if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error((gl.getShaderInfoLog(a)||'')+(gl.getShaderInfoLog(b)||'')+(gl.getProgramInfoLog(p)||''));}
     gl.useProgram(p);return this},
    set(o){for(const k in o){const l=at[k]??=gl.getUniformLocation(p,k);if(l===null)continue;const v=o[k];
      if(v?.unit!==undefined){gl.activeTexture(gl.TEXTURE0+v.unit);gl.bindTexture(gl.TEXTURE_2D,v.tex);gl.uniform1i(l,v.unit)}
      else if(v===true||v===false)gl.uniform1i(l,v?1:0);else if(v?.int!==undefined)gl.uniform1i(l,v.int);
      else if(typeof v==='number')gl.uniform1f(l,v);else if(v.length===2)gl.uniform2f(l,...v);else if(v.length===3)gl.uniform3f(l,...v);else if(v.length===4)gl.uniform4f(l,...v);else gl.uniformMatrix4fv(l,false,v)}return this}};
 }
 const P={solid:program(VS_SOLID,FS_SOLID),shadow:program(VS_SHADOW,FS_EMPTY),ink:program(VS_INK,FS_INK),sky:program(VS_FULL,FS_SKY),back:program(VS_FULL,FS_BACK),bounce:program(VS_FULL,FS_BOUNCE),
   blur:program(VS_FULL,FS_BLUR),fog:program(VS_FULL,FS_FOG),merge:program(VS_FULL,FS_MERGE),water:program(VS_WATER,FS_WATER),air:program(VS_AIR,FS_SPRITE),sprite:program(VS_SPRITE,FS_SPRITE),
   down:program(VS_FULL,FS_DOWN),up:program(VS_FULL,FS_UP),final:program(VS_FULL,FS_FINAL)};
 // ---- Meshes, all grown from formulas ----
 function roundBox(steps){
   const v=[],ix=[];
   for(let ax=0;ax<3;ax++)for(const sg of [-1,1]){
     const u=(ax+1)%3,w=(ax+2)%3,line=[];for(const side of [-1,1])for(let i=0;i<steps;i++)line.push([side,side<0?1-i/Math.max(1,steps-1):i/Math.max(1,steps-1)]);
     const n=line.length,base=v.length/6;
     for(const [sb,tb] of line)for(const [sa,ta] of line){const p=[0,0,0],q=[0,0,0];p[ax]=sg;p[u]=sa;p[w]=sb;q[ax]=sg;if(steps>1){q[u]=sa*Math.tan(ta*PI/4);q[w]=sb*Math.tan(tb*PI/4)}const l=hypot(...q);v.push(...p,q[0]/l,q[1]/l,q[2]/l)}
     for(let j=0;j<n-1;j++)for(let i=0;i<n-1;i++){const a=base+j*n+i,b=a+1,c=a+n,d=c+1;sg>0?ix.push(a,b,d,a,d,c):ix.push(a,d,b,a,c,d)}
   }
   return [v,ix];
 }
 // A profile spun round the y axis: points of [radius, height, normal out, normal up].
 function lathe(line,sides){
   const v=[],ix=[],n=line.length;
   for(let i=0;i<=sides;i++){const a=i/sides*2*PI,c=cos(a),s_=sin(a);for(const [r,y,no,nu] of line){const l=hypot(no,nu)||1;v.push(r*c,y,r*s_,no*c/l,nu/l,no*s_/l)}}
   for(let i=0;i<sides;i++)for(let j=0;j<n-1;j++){const a=i*n+j,b=a+1,c=a+n,d=c+1;ix.push(a,b,d,a,d,c)}
   return [v,ix];
 }
 const ball=(a,b)=>lathe(Array.from({length:b+1},(_,i)=>{const t=-PI/2+PI*i/b;return [.5*cos(t),.5*sin(t),cos(t),sin(t)]}),a);
 const rod=lathe([[0,-.5,0,-1],[.45,-.5,0,-1],[.485,-.485,1,-1],[.5,-.45,1,0],[.5,.45,1,0],[.485,.485,1,1],[.45,.5,0,1],[0,.5,0,1]],18);
 const cone=lathe([[0,-.5,0,-1],[.46,-.5,0,-1],[.5,-.47,1,.2],[.02,.49,1,.5],[0,.5,0,1]],16);
 // A leaf: a tapering blade that folds along its rib and droops at the tip.
 function leaf(){const v=[],ix=[],n=7;for(let i=0;i<=n;i++){const t=i/n,w=.5*sin(PI*Math.min(1,t*.92+.06))**.75,z=t*t*.9,y=t*(1-.18*t*t);for(const q of [-1,0,1]){v.push(q*w,y,z-abs(q)*.10*w*2+.05,q*.35,-t*.9,1)}}for(let i=0;i<n;i++)for(let q=0;q<2;q++){const a=i*3+q;ix.push(a,a+1,a+4,a,a+4,a+3)}return [v,ix]}
 const STRIDE7=56,meshes=[roundBox(1),roundBox(2),ball(20,14),ball(10,7),rod,cone,leaf()].map(([v,ix])=>{const vb=gl.createBuffer(),ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.bindVertexArray(null);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);return {vb,ib,n:ix.length}});
 const BOX=0,ROUND=1,BALL=2,SMALL=3,ROD=4,CONE=5,LEAF=6;
 function list(mesh,cap=256){
   const vao=gl.createVertexArray(),buf=gl.createBuffer(),l={mesh,vao,buf,n:0,cap:0,room:0};
   l.grow=c=>{const f=new Float32Array(c*14);if(l.f)f.set(l.f);l.f=f;l.u=new Uint8Array(f.buffer);l.cap=c};l.grow(cap);
   gl.bindVertexArray(vao);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,mesh.ib);gl.bindBuffer(gl.ARRAY_BUFFER,mesh.vb);
   for(const i of [0,1]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12)}
   gl.bindBuffer(gl.ARRAY_BUFFER,buf);
   for(let i=0;i<3;i++){gl.enableVertexAttribArray(2+i);gl.vertexAttribPointer(2+i,4,gl.FLOAT,false,STRIDE7,i*16);gl.vertexAttribDivisor(2+i,1)}
   for(let i=0;i<2;i++){gl.enableVertexAttribArray(5+i);gl.vertexAttribPointer(5+i,4,gl.UNSIGNED_BYTE,true,STRIDE7,48+i*4);gl.vertexAttribDivisor(5+i,1)}
   gl.bindVertexArray(null);return l;
 }
 const solids=meshes.map((m,i)=>list(m,i<4?1500:700)),inkBall=list(meshes[BALL],500),inkRod=list(meshes[ROD],300),everything=[...solids,inkBall,inkRod];
 const drawList=l=>{if(l.n){gl.bindVertexArray(l.vao);gl.drawElementsInstanced(gl.TRIANGLES,l.mesh.n,gl.UNSIGNED_SHORT,0,l.n);calls++}};
 let calls=0;
 // Sprites, weather and the water's grid.
 const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 const MAXP=1400,puffs=new Float32Array(MAXP*12),puffBuf=gl.createBuffer(),puffVao=gl.createVertexArray();let puffN=0;
 gl.bindVertexArray(puffVao);gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,puffBuf);gl.bufferData(gl.ARRAY_BUFFER,puffs.byteLength,gl.DYNAMIC_DRAW);
 for(let i=0;i<3;i++){gl.enableVertexAttribArray(1+i);gl.vertexAttribPointer(1+i,4,gl.FLOAT,false,48,i*16);gl.vertexAttribDivisor(1+i,1)}
 const SEEDS=900,airVao=gl.createVertexArray(),seeds=gl.createBuffer();{const f=new Float32Array(SEEDS*4);let q=12345;for(let i=0;i<f.length;i++)f[i]=(q=(q*16807)%2147483647)/2147483647;
   gl.bindVertexArray(airVao);gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,seeds);gl.bufferData(gl.ARRAY_BUFFER,f,gl.STATIC_DRAW);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,0,0);gl.vertexAttribDivisor(1,1)}
 const NX=150,NZ=46,waterVao=gl.createVertexArray();let waterN;{const v=[],ix=[];for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++)v.push(i/NX,1-(1-j/NZ)**1.0);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i;ix.push(a,a+1,a+NX+2,a,a+NX+2,a+NX+1)}
   gl.bindVertexArray(waterVao);const a=gl.createBuffer(),b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,a);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);waterN=ix.length}
 const fullVao=gl.createVertexArray();gl.bindVertexArray(null);
 const full=()=>{gl.bindVertexArray(fullVao);gl.drawArrays(gl.TRIANGLES,0,3);calls++};
 // ---- Render targets ----
 let tier=soft?1:matchMedia('(pointer:coarse)').matches?1:2,T7=null;
 function texture(w,h,fmt,type,internal,filter=gl.LINEAR){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,internal,w,h,0,fmt,type,null);for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,filter);for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);return t}
 const half=(w,h)=>texture(w,h,gl.RGBA,gl.HALF_FLOAT,gl.RGBA16F);
 function target(tex,w,h,depth){const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);[].concat(tex).forEach((t,i)=>gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0+i,gl.TEXTURE_2D,t,0));if(depth)gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,depth,0);if(Array.isArray(tex)&&tex.length>1)gl.drawBuffers(tex.map((_,i)=>gl.COLOR_ATTACHMENT0+i));return {f,w,h,tex:[].concat(tex)[0],all:[].concat(tex)}}
 function build(w,h){
   if(T7)for(const o of T7.trash)o();
   const q=TIERS[tier],t=T7={w,h,tier,trash:[]};
   const color=half(w,h),albedo=texture(w,h,gl.RGBA,gl.UNSIGNED_BYTE,gl.RGBA8,gl.NEAREST),depth=texture(w,h,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,gl.DEPTH_COMPONENT24,gl.NEAREST);
   t.color=color;t.albedo=albedo;t.depth=depth;t.main=target([color,albedo],w,h,depth);
   let n=q.samples;if(n){const a=gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES)||[];n=Math.min(n,a[0]||0)}
   if(n>1){const f=gl.createFramebuffer(),r=[gl.RGBA16F,gl.RGBA8,gl.DEPTH_COMPONENT24].map(k=>{const b=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,b);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,n,k,w,h);return b});
     gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,r[0]);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT1,gl.RENDERBUFFER,r[1]);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,r[2]);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]);
     if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE)t.multi=f;t.trash.push(()=>{gl.deleteFramebuffer(f);r.forEach(b=>gl.deleteRenderbuffer(b))})}
   const make=(a,b)=>{const T=target(half(a,b),a,b);t.trash.push(()=>{gl.deleteTexture(T.tex);gl.deleteFramebuffer(T.f)});return T},div=k=>[Math.max(2,Math.ceil(w/k)),Math.max(2,Math.ceil(h/k))];
   t.sky=make(...div(3));t.merged=make(w,h);{t.wet=target(t.merged.tex,w,h)}
   if(q.rays){t.b0=make(...div(2));t.b1=make(...div(2))}
   if(q.fog){t.f0=make(...div(3));t.f1=make(...div(3))}
   t.mips=[];for(let i=0;i<q.bloom;i++)t.mips.push(make(...div(2**(i+1))));
   if(q.shadow){const m=texture(q.shadow,q.shadow,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,gl.DEPTH_COMPONENT24,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);
     const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,m,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);t.shade=m;t.shadeF=f;t.trash.push(()=>{gl.deleteTexture(m);gl.deleteFramebuffer(f)})}
   t.trash.push(()=>{for(const x of [color,albedo,depth])gl.deleteTexture(x);gl.deleteFramebuffer(t.main.f)});
 }
 // A stand-in, since every sampler in a shader must have something behind it.
 const none=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,none);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,1,1,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);
 // ---- What the game draws with ----
 const pos=new T.Vector3(),scale=new T.Vector3(),quat=new T.Quaternion(),euler=new T.Euler(),up=new T.Vector3(0,1,0),dir=new T.Vector3(),mm=new T.Matrix4(),tmp=new T.Matrix4(),stack=Array.from({length:24},()=>new T.Matrix4());
 let index=0,layer=0,blend=0,stain=0,shine=0,cx=0,cy=0,waters=[],now7=null,tones=null;
 function put(l,e,c,m){
   if(l.n>=l.cap)l.grow(l.cap*2);const o=l.n++*14,f=l.f,u=l.u,b=o*4+48;
   f[o]=e[0];f[o+1]=e[4];f[o+2]=e[8];f[o+3]=e[12];f[o+4]=e[1];f[o+5]=e[5];f[o+6]=e[9];f[o+7]=e[13];f[o+8]=e[2];f[o+9]=e[6];f[o+10]=e[10];f[o+11]=e[14];
   u[b]=mix(c>>16,stain>>16,blend);u[b+1]=mix(c>>8&255,stain>>8&255,blend);u[b+2]=mix(c&255,stain&255,blend);u[b+3]=m[0];
   u[b+4]=m[1]*255;u[b+5]=m[2]*255;u[b+6]=Math.min(1,m[3]+shine)*255;u[b+7]=0;
 }
 const night7=()=>now7?now7.night:0;
 function draw(shape,x,y,z,w,h,d,c,a=0,b=0,r=0,rot=false){
   if(!(w>0&&h>0&&d>0))return;
   if(!rot&&!(a||b||r))tmp.set(w,0,0,x,0,h,0,y,0,0,d,z,0,0,0,1);
   else{if(!rot)quat.setFromEuler(euler.set(a,b,r));tmp.compose(pos.set(x,y,z),quat,scale.set(w,h,d))}
   const e=(index?mm.multiplyMatrices(stack[index],tmp):tmp).elements,far=e[14];
   if(typeof c==='string')c=parseInt(c.slice(1),16);
   const m=made(c,shape,shape===0&&d<=7,layer,w>200);
   const l=shape===0?solids[far>-240&&w>9&&h>9&&d>9?ROUND:BOX]:shape===1?solids[w<13||far<-700&&w<90?SMALL:BALL]:solids[shape===2?ROD:shape===3?CONE:LEAF];
   put(l,e,c,m);
   if(layer===4&&w>=10&&d>=7||layer===3&&w>=16){if(shape===1)put(inkBall,e,c,m);else if(shape===2)put(inkRod,e,c,m)}
 }
 function push(x,y,z,rx=0,ry=0,rz=0,k=1,ky=1){
   pos.set(x,y,z);scale.set(k/Math.sqrt(ky),k*ky,k/Math.sqrt(ky));quat.setFromEuler(euler.set(rx,ry,rz));tmp.compose(pos,quat,scale);stack[index+1].multiplyMatrices(stack[index],tmp);index++;
 }
 function beam(x,y,z,x2,y2,z2,w,c){dir.set(x2-x,y2-y,z2-z);const len=dir.length();quat.setFromUnitVectors(up,dir.normalize());draw(2,(x+x2)/2,(y+y2)/2,(z+z2)/2,w,len,w,c,0,0,0,true)}
 function puff(x,y,z,size,c,alpha=1,kind=0,rot=0,long=1,boost=1){
   if(puffN>=MAXP||alpha<=0||size<=0)return;if(index){pos.set(x,y,z).applyMatrix4(stack[index]);x=pos.x;y=pos.y;z=pos.z}
   const k=lit(typeof c==='string'?parseInt(c.slice(1),16):c);puffs.set([x,y,z,size,k[0]*boost,k[1]*boost,k[2]*boost,alpha,rot,long,kind,0],puffN++*12);
 }
 function begin(){
   tones=stageColors();now7=skyNow();
   for(const l of everything)l.n=0;puffN=0;waters=[];index=layer=blend=shine=calls=0;
   cx=viewX+W*.5+shake*sin(time*81);cy=Y-H*.5-cameraY+shake*sin(time*104)*.52;return tones;
 }
 // ---- One frame ----
 const view=new Float32Array(16),sunView=new Float32Array(16),NEAR7=600,FAR7=7000;
 function sunMatrix(l,size){
   const n=v=>{const k=hypot(...v);return v.map(q=>q/k)},x=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],R=n(x([0,1,0],l)),U=x(l,R),C=[cx,cy,-330],E=[W*.5+260,H*.5+260,520],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],ext=a=>abs(a[0])*E[0]+abs(a[1])*E[1]+abs(a[2])*E[2];
   const ex=ext(R),ey=ext(U),ez=ext(l)+500,sx=2*ex/size,sy=2*ey/size,ox=Math.round(dot(C,R)/sx)*sx,oy=Math.round(dot(C,U)/sy)*sy,oz=dot(C,l);
   for(let i=0;i<3;i++){sunView[i*4]=R[i]/ex;sunView[i*4+1]=U[i]/ey;sunView[i*4+2]=-l[i]/ez;sunView[i*4+3]=0}sunView[12]=-ox/ex;sunView[13]=-oy/ey;sunView[14]=oz/ez;sunView[15]=1;
 }
 function end(){
   const q=TIERS[tier],w=element.width,h=element.height;if(!w||!h)return;
   if(!T7||T7.w!==w||T7.h!==h||T7.tier!==tier)build(w,h);
   const t=T7,D=2100,o=now7,sx=.70-.10*farX/s.finish,sunEl=Math.max(o.deg,.8)*PI/180,skyline=clamp((Y+150)/H>1?.04:1-(Y+150)/H,.03,.45);
   // Down the lens: x and y scaled by distance, z for the depth buffer.
   const px=D/(W*.5),py=D/(H*.5);view.fill(0);view[0]=px;view[5]=py;view[8]=0;view[10]=-(FAR7+NEAR7)/(FAR7-NEAR7);view[11]=-1;view[12]=-cx*px;view[13]=-cy*py;view[14]=(FAR7+NEAR7)/(FAR7-NEAR7)*D-2*FAR7*NEAR7/(FAR7-NEAR7);view[15]=D;
   const lift=clamp(o.deg/40,0,1),l0=[.46,mix(.62,.95,lift),.50],ll=hypot(...l0),sun=l0.map(v=>v/ll),ground=[tones[2].r,tones[2].g,tones[2].b].map((v,i)=>v**2.2*(o.sun[i]*.24+o.horizon[i]*.5)+o.horizon[i]*.12);
   const world={eye:[cx,cy,D],span:[W*.5,H*.5],time:time%3000,sunDir:sun,sunCol:o.sun,zenith:o.zenith,horizon:o.horizon,groundCol:ground,night:o.night,view};
   const aspect=W/H,skyU={sunAt:[sx,1-(.30+.16*farX/s.finish)-.02*o.night],skyline,aspect},shaded=!!t.shade,shadeTex={tex:t.shade||none,unit:7};
   if(shaded)sunMatrix(sun,q.shadow);
   for(const l of everything)if(l.n){gl.bindBuffer(gl.ARRAY_BUFFER,l.buf);if(l.room<l.cap){gl.bufferData(gl.ARRAY_BUFFER,l.f.byteLength,gl.DYNAMIC_DRAW);l.room=l.cap}gl.bufferSubData(gl.ARRAY_BUFFER,0,l.f,0,l.n*14)}
   if(puffN){gl.bindBuffer(gl.ARRAY_BUFFER,puffBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,puffs,0,puffN*12)}
   gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);gl.depthMask(true);
   const to=(T_)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,T_?T_.f:null);gl.viewport(0,0,T_?T_.w:w,T_?T_.h:h)};
   const shapes=p=>{for(const [i,l] of solids.entries()){if(!l.n)continue;p.set({boxy:i<2});if(i===LEAF)gl.disable(gl.CULL_FACE);else gl.enable(gl.CULL_FACE);drawList(l)}gl.disable(gl.CULL_FACE)};
   // 1. What the sun can see.
   if(shaded){gl.bindFramebuffer(gl.FRAMEBUFFER,t.shadeF);gl.viewport(0,0,q.shadow,q.shadow);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.6,3);shapes(P.shadow.use().set({view:sunView}));gl.disable(gl.POLYGON_OFFSET_FILL)}
   // 2. The sky, small, since nothing in it is sharp.
   gl.disable(gl.DEPTH_TEST);to(t.sky);P.sky.use().set({...world,...skyU,sunEl,hazeK:o.haze,cloudy:o.cloud,bright:o.bright,tint:o.tint,hue0:[tones[0].r,tones[0].g,tones[0].b].map(v=>v**2.2),hue1:[tones[1].r,tones[1].g,tones[1].b].map(v=>v**2.2),drift:cx*.00016});full();
   // 3. Everything solid, lit.
   gl.bindFramebuffer(gl.FRAMEBUFFER,t.multi||t.main.f);gl.viewport(0,0,w,h);gl.clear(gl.DEPTH_BUFFER_BIT);
   gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
   P.solid.use().set({...world,shade:shadeTex,sunView,shadows:shaded,detail:q.detail,haze:q.fog?.42:.62,texel:[1/(q.shadow||1),1/(q.shadow||1)]});shapes(P.solid);
   gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT);P.ink.use().set({view,px:[2.9/w*(w/W)*.62,2.9/h*(h/H)*.62],boxy:false});drawList(inkBall);drawList(inkRod);gl.cullFace(gl.BACK);gl.disable(gl.CULL_FACE);
   gl.depthMask(false);P.back.use().set({...world,...skyU,sunEl,sky:{tex:t.sky.tex,unit:0}});full();gl.depthMask(true);
   if(t.multi){gl.bindFramebuffer(gl.READ_FRAMEBUFFER,t.multi);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,t.main.f);
     for(const i of [0,1]){gl.readBuffer(gl.COLOR_ATTACHMENT0+i);gl.drawBuffers(i?[gl.NONE,gl.COLOR_ATTACHMENT1]:[gl.COLOR_ATTACHMENT0,gl.NONE]);gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT|(i?0:gl.DEPTH_BUFFER_BIT),gl.NEAREST)}
     gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,null)}
   gl.disable(gl.DEPTH_TEST);
   const depth={tex:t.depth,unit:1},color={tex:t.color,unit:0};
   // 4. One bounce between surfaces.
   if(q.rays){to(t.b0);P.bounce.use().set({...world,depth,color,size:[t.b0.w,t.b0.h],rays:{int:q.rays}});full();
     to(t.b1);P.blur.use().set({...world,depth,map:{tex:t.b0.tex,unit:0},dir:[1/t.b0.w,0]});full();to(t.b0);P.blur.set({map:{tex:t.b1.tex,unit:0},dir:[0,1/t.b0.h]});full()}
   // 5. Light through the air.
   if(q.fog){to(t.f0);P.fog.use().set({...world,...skyU,depth,shade:shadeTex,sunView,shadows:shaded,steps:{int:q.fog},thick:.00050*mix(1,1.4,clamp((o.haze-1)/2,0,1)),low:210,base:-cameraY-190});full();
     to(t.f1);P.blur.use().set({...world,depth,map:{tex:t.f0.tex,unit:0},dir:[1/t.f0.w,0]});full();to(t.f0);P.blur.set({map:{tex:t.f1.tex,unit:0},dir:[0,1/t.f0.h]});full()}
   to(t.merged);P.merge.use().set({...world,color,depth,albedo:{tex:t.albedo,unit:2},bounce:{tex:q.rays?t.b0.tex:t.color,unit:3},fog:{tex:q.fog?t.f0.tex:t.color,unit:4},small:q.rays&&!q.fog?[t.b0.w,t.b0.h]:q.fog?[t.f0.w,t.f0.h]:[w,h],useBounce:!!q.rays,useFog:!!q.fog});full();
   // 6. Water, which bends and mirrors all of the above.
   if(waters.length){P.water.use().set({...world,color,depth,sky:{tex:t.sky.tex,unit:2},march:{int:q.march},haze:q.fog?.9:.6,sunAt:skyU.sunAt});gl.bindVertexArray(waterVao);
     for(const a of waters){const set={area:[a.x0,a.x1,a.z0,a.z1],level:a.y,chop:a.chop,drop:a.drop||0,deepCol:lit(a.deep),shallowCol:lit(a.shallow)};
       gl.enable(gl.SCISSOR_TEST);gl.scissor(0,0,w,h);
       // Depth is tested by hand against the scene, since this target has none.
       for(const front of a.drop?[false,true]:[false]){P.water.set({...set,front});gl.bindVertexArray(waterVao);gl.bindFramebuffer(gl.FRAMEBUFFER,wetTarget(t).f);gl.viewport(0,0,w,h);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.drawElements(gl.TRIANGLES,waterN,gl.UNSIGNED_SHORT,0);calls++}
       gl.disable(gl.SCISSOR_TEST)}
     gl.disable(gl.DEPTH_TEST)}
   // 7. Particles.
   gl.bindFramebuffer(gl.FRAMEBUFFER,t.merged.f);gl.viewport(0,0,w,h);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
   const room=[W*1.35+160,H*1.3+120,820];
   P.air.use().set({...world,depth,room,origin:[cx,cy]});
   for(let k=0;k<4;k++){const u=within(k);if(u<.04)continue;for(const a of airs[s.stage][k]){const n=Math.round(a.n*q.air*clamp(W*H/900000,.6,1.5));gl.bindVertexArray(airVao);P.air.set({move:a.move,look:[a.size,a.kind,a.alpha*u,a.twinkle||0],c0:lit(a.c0).map(v=>v*(a.boost||1)),c1:lit(a.c1).map(v=>v*(a.boost||1)),swirl:a.swirl||0,stretch:a.long||1,amount:1,spin:a.spin||0});gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,Math.min(SEEDS,n));calls++}}
   if(puffN){P.sprite.use().set({...world,depth});gl.bindVertexArray(puffVao);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,puffN);calls++}
   gl.disable(gl.BLEND);
   // 8. Glare, film, screen.
   let src=t.merged;
   if(t.mips.length){P.down.use();for(const [i,m] of t.mips.entries()){to(m);P.down.set({map:{tex:src.tex,unit:0},px:[1/src.w,1/src.h],first:i===0});full();src=m}
     P.up.use();gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);for(let i=t.mips.length-1;i>0;i--){const m=t.mips[i];to(t.mips[i-1]);P.up.set({map:{tex:m.tex,unit:0},px:[1/m.w,1/m.h]});full()}gl.disable(gl.BLEND)}
   to(null);P.final.use().set({map:{tex:t.merged.tex,unit:0},bloom:{tex:t.mips[0]?.tex||t.sky.tex,unit:1},glow:t.mips.length?mix(.10,.16,o.night):0,expo:mix(1.0,1.32,o.night)*(o.bright>1.2?1.04:1),px:[1/w,1/h]});full();
   gl.bindVertexArray(null);
 }
 // Water needs the scene's depth to hide behind things, and the scene's depth
 // as a texture to look through. A copy keeps the two apart.
 function wetTarget(t){
   if(!t.wetF){const d=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,d);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,t.w,t.h);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t.merged.tex,0);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,d);t.wetF={f};t.trash.push(()=>{gl.deleteFramebuffer(f);gl.deleteRenderbuffer(d)})}
   if(t.wetAt!==frameNo){t.wetAt=frameNo;gl.bindFramebuffer(gl.READ_FRAMEBUFFER,t.main.f);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,t.wetF.f);gl.blitFramebuffer(0,0,t.w,t.h,0,0,t.w,t.h,gl.DEPTH_BUFFER_BIT,gl.NEAREST)}
   return t.wetF;
 }
 let frameNo=0;
 const api={fancy:true,lite:false,renderer:true,begin,end(){frameNo++;end()},push,pop(){index--},rod:beam,puff,
   layer(v){layer=v},tint(c,a){stain=c;blend=a},shine(v){shine=v},cast(){},course(){},
   box:draw.bind(null,0),ball:draw.bind(null,1),cyl:draw.bind(null,2),cone:draw.bind(null,3),leaf:draw.bind(null,4),
   shadow(x,y,z,w,d){puff(x,y+2,z,w*.62,0,.42,4,0,d/w)},
   water(a){waters.push(a)},
   near(x,m=150){return x>=viewX-m-50&&x<=viewX+W+m+50},
   project(x,y,z=0){const k=2100/(2100-z);return [W/2+(x-cx)*k,H/2-(y-cy)*k]},
   resize(w,h){if(element.width!==w||element.height!==h){element.width=w;element.height=h}},
   get tier(){return tier},set tier(v){tier=clamp(v,0,2)},get budget(){return TIERS[tier].budget*(soft?.35:1)},
   warm(){},debug(){return [everything.map(l=>l.n),puffN,calls]},gl};
 // Prove it works before relying on it.
 try{for(const k in P)P[k].use()}catch(e){console.warn(e);return null}
 return gl.getError()?null:api;
}
const world7=createWorld()||fallback7();
