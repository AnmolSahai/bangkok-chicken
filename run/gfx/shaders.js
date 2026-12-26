// Every shader of the picture, in the order the passes use them.
const GL_HEAD=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DShadow;
`;
const GL_COMMON=`
const float PI=3.14159265;
uniform vec3 eye;        // camera centre x,y and distance to the plane
uniform vec2 span;       // half width and height of the view at the plane
uniform float time;
uniform vec3 sunDir,sunCol,zenith,horizon,groundCol;
uniform float night;
float sat(float x){return clamp(x,0.,1.);}
float hash1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float hash3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float noise2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash1(i),hash1(i+vec2(1,0)),f.x),mix(hash1(i+vec2(0,1)),hash1(i+vec2(1,1)),f.x),f.y);}
float noise3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),
  mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm2(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*noise2(p);p=p*2.03+17.1;a*=.5;}return s;}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
// Light from the whole sky and what the ground gives back, by direction.
vec3 irradiance(vec3 n){vec3 side=mix(horizon,zenith,.35);return mix(mix(groundCol,side,sat(n.y+1.)),mix(side,zenith*1.25,sat(n.y)),step(0.,n.y))+horizon*.16*sat(n.z);}
vec3 skyward(vec3 d,float rough){float y=d.y+.06*rough;vec3 c=mix(horizon*1.15,zenith,smoothstep(0.,.65,y));return mix(c,groundCol*.8,smoothstep(.12+.5*rough,-.12-.5*rough,y));}
// Where a pixel is in the world. The camera never turns, so this is exact.
const float NEAR=600.,FAR=7000.;
float far7(float z){return NEAR*FAR/(FAR-z*(FAR-NEAR));}
vec3 place(vec2 uv,float dist){vec2 q=uv*2.-1.;return vec3(eye.xy+q*span*dist/eye.z,eye.z-dist);}
vec3 screen(vec3 p){float d=eye.z-p.z;return vec3((p.xy-eye.xy)*eye.z/(d*span)*.5+.5,d);}
`;
// ---- Instances ----
const GL_INSTANCE=`
layout(location=0) in vec3 pos;layout(location=1) in vec3 nor;
layout(location=2) in vec4 m0;layout(location=3) in vec4 m1;layout(location=4) in vec4 m2;
layout(location=5) in vec4 tone;layout(location=6) in vec4 stuff;
uniform mat4 view;uniform bool boxy;
void model(out vec3 wp,out vec3 wn,out vec3 lp){
 vec3 a=vec3(m0.x,m1.x,m2.x),b=vec3(m0.y,m1.y,m2.y),c=vec3(m0.z,m1.z,m2.z),o=vec3(m0.w,m1.w,m2.w);
 vec3 size=vec3(length(a),length(b),length(c));mat3 turn=mat3(a/size.x,b/size.y,c/size.z);
 if(boxy){
  // A real rounded edge of one radius, whatever the box is stretched to.
  vec3 h=size*.5;float r=min(3.4,.36*min(h.x,min(h.y,h.z)));
  lp=sign(pos)*(h-r)+nor*r;wn=turn*nor;
 }else{lp=pos*size;wn=normalize(turn*(nor/size));}
 wp=o+turn*lp;
}`;
const VS_SOLID=GL_HEAD+GL_INSTANCE+`
out vec3 vp,vn,vl;out vec3 vc;flat out vec4 vs;flat out int vm;
void main(){vec3 w,n,l;model(w,n,l);vp=w;vn=n;vl=l+vec3(m0.w,m1.w,m2.w)*step(200.,length(vec3(m0.x,m1.x,m2.x)))*0.;vc=tone.rgb;vm=int(tone.a*255.+.5);vs=stuff;gl_Position=view*vec4(w,1.);}`;
const VS_SHADOW=GL_HEAD+GL_INSTANCE+`void main(){vec3 w,n,l;model(w,n,l);gl_Position=view*vec4(w,1.);}`;
const FS_EMPTY=GL_HEAD+`void main(){}`;
const VS_INK=GL_HEAD+GL_INSTANCE+`uniform vec2 px;
void main(){vec3 w,n,l;model(w,n,l);vec4 p=view*vec4(w,1.);vec2 e=n.xy/max(.001,length(n.xy))*min(1.,length(n.xy)*1.8);p.xy+=e*px*p.w;vec4 q=view*vec4(w-vec3(0,0,16),1.);p.z=q.z/q.w*p.w;gl_Position=p;}`;
const FS_INK=GL_HEAD+`layout(location=0) out vec4 o;layout(location=1) out vec4 a;void main(){o=vec4(.018,.009,.022,1.);a=vec4(.02,.01,.03,1.);}`;
// Physically based: energy-conserving diffuse and a GGX highlight, lit by one
// sun with real shadows and by the sky. Surfaces are procedural: grain, weave,
// brush marks and wear are worked out here, not painted.
const FS_SOLID=GL_HEAD+GL_COMMON+`
in vec3 vp,vn,vl,vc;flat in vec4 vs;flat in int vm;
layout(location=0) out vec4 o;layout(location=1) out vec4 alb;
uniform sampler2DShadow shade;uniform mat4 sunView;uniform bool shadows;uniform float detail,haze;uniform vec2 texel;
float sunlit(vec3 p,vec3 n){
 if(!shadows)return 1.;
 vec3 q=(sunView*vec4(p+n*5.,1.)).xyz*.5+.5;if(q.x<.003||q.y<.003||q.x>.997||q.y>.997||q.z>1.)return 1.;
 float a=ign(gl_FragCoord.xy)*6.283,s=0.;mat2 r=mat2(cos(a),sin(a),-sin(a),cos(a));
 const vec2 k[5]=vec2[5](vec2(0.),vec2(1.1,.3),vec2(-.5,1.2),vec2(-1.,-.7),vec2(.6,-1.1));
 for(int i=0;i<5;i++)s+=texture(shade,vec3(q.xy+r*k[i]*texel*1.5,q.z-.0014));return s*.2;
}
float relief(vec3 p,float fine,out float worn){
 worn=0.;
 if(vm==1){vec3 q=p.x*p.x>0.?p:p;float g=noise3(vec3(q.x*.05,q.y*.42,q.z*.36))+.5*fine*noise3(vec3(q.x*.12,q.y*1.5,q.z*1.1));worn=noise3(q*.04)*.7+.3*g;return g*.55;}
 if(vm==3){float g=noise3(p*.07)*.6+noise3(p*.22)*.35+fine*noise3(p*.8)*.12;worn=g;return g*.8;}
 if(vm==4){worn=.5;return .22*(sin(p.x*2.2)*sin(p.y*2.2+p.z*2.2));}
 if(vm==5){float g=noise3(p*.16)+.6*noise3(p*.5);worn=g*.7;return g*1.7;}
 if(vm==2){worn=noise3(p*.06);return .05*fine*noise3(p*1.1);}
 if(vm==0){worn=noise3(p*.028)*.8+.2*noise3(p*.11);return .10*fine*noise3(p*.5);}
 return 0.;
}
void main(){
 vec3 n=normalize(vn),v=normalize(vec3(eye.xy,eye.z)-vp),l=sunDir;
 vec3 base=pow(vc,vec3(2.2));float rough=vs.x,metal=vs.y,glow=vs.z*8.;
 if(detail>.5&&vm!=7&&vm!=8){
  vec3 dx=dFdx(vp),dy=dFdy(vp);float w,fine=sat(1.75-length(dx)*1.25),h=relief(vl,fine,w);float hx=dFdx(h),hy=dFdy(h);
  vec3 r1=cross(dy,n),r2=cross(n,dx);float d=dot(dx,r1);vec3 g=sign(d)*(hx*r1+hy*r2);
  float fade=sat(1.5-length(dx)*.28);n=normalize(abs(d)*n-g*1.3*fade);
  base*=mix(1.,mix(.72,1.18,w),(vm==0?.35:vm==2?.25:.75)*fade);rough=clamp(rough+(w-.5)*.22*fade,.05,1.);
  if(vm==0||vm==3){// Weather collects low down and in the corners.
   base*=mix(1.,.86+.14*sat(vn.y+.8),.6);}
 }
 float nl=sat(dot(n,l)),nv=max(.04,dot(n,v)),sh=nl>0.||vm==5||vm==7?sunlit(vp,normalize(vn)):0.;
 vec3 h=normalize(l+v);float nh=sat(dot(n,h)),vh=sat(dot(v,h)),a=max(.03,rough*rough),a2=a*a;
 vec3 f0=mix(vec3(.04),base,metal);
 float dn=nh*nh*(a2-1.)+1.,D=a2/(PI*dn*dn),k=(rough+1.)*(rough+1.)*.125,G=1./((nl*(1.-k)+k)*(nv*(1.-k)+k)*4.);
 vec3 F=f0+(1.-f0)*pow(1.-vh,5.);vec3 diffuse=base*(1.-metal);
 float wrap=vm==7?sat((dot(n,l)+.38)/1.38):nl;
 vec3 c=(diffuse*wrap/PI*(1.-F*.6)+min(vec3(9.),F*D*G)*nl)*sunCol*sh*PI*.44;
 // Leaves let light through; feathers and skin glow a little at the edge.
 if(vm==5)c+=diffuse*vec3(.9,1.15,.35)*sat(dot(-n,l)*.6+.35)*sunCol*(.25+.55*sh)*.42;
 vec3 e=irradiance(n)*.62;c+=diffuse*e;
 vec3 r=reflect(-v,n),Fe=f0+(max(vec3(1.-rough),f0)-f0)*pow(1.-nv,5.);
 c+=(metal>.5?skyward(r,rough)*.85+vec3(.10,.08,.06)+sunCol*.5*pow(sat(dot(r,l)),6.):skyward(r,rough)*.55)*Fe*(1.-rough*.45);
 if(vm==7)c+=base*(horizon*.55+sunCol*.06)*pow(1.-nv,2.5);
 // Whoever matters gets a little light of their own, so night never hides them.
 if(vm==7)c+=diffuse*(vec3(.20,.21,.24)*night+vec3(.07))*(.6+.4*n.z);
 c+=base*glow;
 // Air between here and the horizon, for when the full fog is switched off.
 float z=max(0.,-vp.z-90.);c=mix(c,mix(horizon,groundCol+horizon*.6,.25)*.95,haze*(1.-exp(-z*.00105)));
 o=vec4(c,1.);alb=vec4(diffuse,1.);
}`;
// ---- Screen passes ----
const VS_FULL=GL_HEAD+`out vec2 uv;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);uv=p*.5+.5;gl_Position=vec4(p,1.,1.);}`;
// The view sees a slice of sky far wider than its own lens would, so the
// whole range from horizon to zenith is always in the picture.
const GL_SKYDIR=`uniform vec2 sunAt;uniform float skyline,aspect;
vec3 skyDir(vec2 uv){float e=(uv.y-skyline)*1.25,a=(uv.x-sunAt.x)*1.35*min(aspect,1.8);return normalize(vec3(sin(a)*cos(e),sin(max(e,-.05)),cos(a)*cos(e)));}`;
const FS_SKY=GL_HEAD+GL_COMMON+GL_SKYDIR+`
in vec2 uv;out vec4 o;uniform float sunEl,hazeK,cloudy,bright;uniform vec3 tint,hue0,hue1;uniform float drift;
const vec3 AIR=vec3(5.8e-6,13.5e-6,33.1e-6);const float R0=6360e3,R1=6420e3;
float cut(vec3 p,vec3 d,float r){float b=dot(p,d),c=dot(p,p)-r*r,h=b*b-c;return h<0.?-1.:-b+sqrt(h);}
vec3 scatter(vec3 d,vec3 s){
 d.y=max(d.y,.012);d=normalize(d);vec3 p=vec3(0,R0+10.,0);float len=cut(p,d,R1),st=len/12.,mu=dot(d,s),g=.76;
 float pr=3./(16.*PI)*(1.+mu*mu),pm=3./(8.*PI)*((1.-g*g)*(1.+mu*mu))/((2.+g*g)*pow(1.+g*g-2.*g*mu,1.5)),mie=21e-6*hazeK;
 vec3 r=vec3(0),m=vec3(0);float or=0.,om=0.;
 for(int i=0;i<12;i++){vec3 q=p+d*st*(float(i)+.5);float h=length(q)-R0,hr=exp(-h/8000.)*st,hm=exp(-h/1200.)*st;or+=hr;om+=hm;
  float ls=cut(q,s,R1)/4.,lr=0.,lm=0.;for(int j=0;j<4;j++){float hh=max(0.,length(q+s*ls*(float(j)+.5))-R0);lr+=exp(-hh/8000.)*ls;lm+=exp(-hh/1200.)*ls;}
  vec3 a=exp(-(AIR*(or+lr)+mie*1.1*(om+lm)));r+=a*hr;m+=a*hm;}
 return (r*AIR*pr+m*mie*pm)*22.;
}
float cloudAt(vec2 p){float c=1.-cloudy;return smoothstep(c*.82+.1,c*.82+.44,fbm2(p)+.22*(fbm2(p*3.1+7.)-.5));}
void main(){
 vec3 s=vec3(0,sin(sunEl),cos(sunEl)),d=skyDir(uv);
 vec3 c=scatter(d,s)*mix(vec3(1),tint*1.25,.75)*bright;
 // Air alone gives greys at dusk that no one remembers. Lean towards the
 // colours of the place, at the brightness the air worked out.
 float y=sat(d.y*1.35),lum=dot(c,vec3(.25,.65,.1));vec3 want=mix(hue1,hue0,smoothstep(.02,.8,y));want*=lum/max(.05,dot(want,vec3(.25,.65,.1)));
 c=mix(c,want,.5+.12*y);c=mix(vec3(dot(c,vec3(.25,.65,.1))),c,1.18);
 vec3 dark=mix(tint*vec3(.42,.52,.95)*.5,tint*vec3(.42,.52,.95)*.12,smoothstep(0.,.8,d.y));c=mix(c,dark,night);
 // Clouds lie on a flat layer high above. Their own thickness shades them.
 float t=1.;if(d.y>.02&&cloudy>.05){
  vec2 p=d.xz/(d.y+.16)*1.25+vec2(drift,time*.006);float k=cloudAt(p)*smoothstep(.02,.16,d.y);
  vec2 to=normalize(vec2(-d.x,.6))*.13;float thick=cloudAt(p+to)*.6+cloudAt(p+to*2.2)*.4;
  vec3 sunC=mix(sunCol*.62,vec3(.32,.38,.6),night),lit=sunC*(exp(-thick*2.1)*1.15+.16)+mix(zenith,horizon,.5)*.8;
  float edge=pow(sat(dot(d,s)),14.);lit+=sunC*edge*(1.-k)*1.6;
  float far=smoothstep(.02,.34,d.y);k*=.92;c=mix(c,mix(c*1.08,lit,.35+.65*far),k);t=1.-k;}
 o=vec4(c,t);
}`;
const FS_BACK=GL_HEAD+GL_COMMON+GL_SKYDIR+`
in vec2 uv;layout(location=0) out vec4 o;layout(location=1) out vec4 a;uniform sampler2D sky;uniform float sunEl;
void main(){
 vec4 c=texture(sky,uv);c.rgb*=.8;vec2 q=(uv-sunAt)*vec2(aspect,1.);float r=length(q);
 vec3 disc=mix(pow(sunCol,vec3(1.7))*2.3,vec3(2.3,2.4,2.2),night);float edge=mix(.031,.036,night);
 float on=smoothstep(edge,edge*.93,r)*mix(.25,1.,c.a);if(night>.5)on*=.86+.14*noise2(q*90.);
 c.rgb+=disc*on+mix(sunCol,vec3(.5,.6,.9),night)*(.05/(1.+r*r*260.)+.10*exp(-r*7.))*mix(.5,1.,c.a);
 if(night>.02){vec2 g=uv*vec2(aspect,1.)*46.,i=floor(g),f=fract(g)-.5;float h=hash1(i),b=step(.86,h)*smoothstep(.1,.0,length(f-(vec2(hash1(i+3.),hash1(i+9.))-.5)*.7));c.rgb+=b*vec3(.9,.95,1.1)*(.5+.5*sin(time*(1.+3.*h)+h*40.))*night*c.a*smoothstep(skyline,skyline+.4,uv.y);}
 o=vec4(c.rgb,1.);a=vec4(0);
}`;
// One bounce of light between nearby surfaces, gathered in screen space. Each
// pixel looks out in a few directions; what it hits gives it colour and takes
// away sky. Emissive things light their surroundings this way too.
const FS_BOUNCE=GL_HEAD+GL_COMMON+`
in vec2 uv;out vec4 o;uniform sampler2D depth,color;uniform vec2 size;uniform int rays;
void main(){
 float z=texture(depth,uv).r;if(z>=.99999){o=vec4(0,0,0,1);return;}
 float d=far7(z);vec3 p=place(uv,d);vec2 e=1./size;
 vec3 r=place(uv+vec2(e.x,0),far7(texture(depth,uv+vec2(e.x,0)).r))-p,l=p-place(uv-vec2(e.x,0),far7(texture(depth,uv-vec2(e.x,0)).r));
 vec3 u=place(uv+vec2(0,e.y),far7(texture(depth,uv+vec2(0,e.y)).r))-p,b=p-place(uv-vec2(0,e.y),far7(texture(depth,uv-vec2(0,e.y)).r));
 vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(b.z)?u:b));
 vec3 t=normalize(abs(n.y)<.9?cross(n,vec3(0,1,0)):cross(n,vec3(1,0,0))),q=cross(n,t);
 float j=ign(gl_FragCoord.xy),occ=0.;vec3 sum=vec3(0);
 for(int i=0;i<rays;i++){
  float f=(float(i)+j)/float(rays),a=6.2832*fract(float(i)*.618034+j*7.),c=sqrt(1.-f),s=sqrt(f);
  vec3 dir=t*cos(a)*s+q*sin(a)*s+n*c;float len=mix(9.,118.,fract(f*3.7+j));
  vec3 at=screen(p+n*2.5+dir*len);if(at.x<0.||at.y<0.||at.x>1.||at.y>1.)continue;
  float dz=at.z-far7(texture(depth,at.xy).r);
  if(dz>1.5&&dz<150.){float w=1.-len/160.;occ+=w;sum+=min(texture(color,at.xy).rgb,vec3(6.))*w;}
 }
 o=vec4(sum/float(rays),1.-.95*occ/float(rays));
}`;
const FS_BLUR=GL_HEAD+GL_COMMON+`
in vec2 uv;out vec4 o;uniform sampler2D map,depth;uniform vec2 dir;
void main(){float d=far7(texture(depth,uv).r),w=1.;vec4 s=texture(map,uv);
 for(int i=1;i<=3;i++)for(int k=-1;k<=1;k+=2){vec2 q=uv+dir*float(i*k)*1.35;float g=exp(-float(i*i)*.16)*exp(-abs(far7(texture(depth,q).r)-d)*.07);s+=texture(map,q)*g;w+=g;}
 o=s/w;}`;
// Fog with depth to it. Every ray is walked through the air; each step asks
// the shadow map if the sun gets there, which is what makes shafts of light.
const FS_FOG=GL_HEAD+GL_COMMON+`
in vec2 uv;out vec4 o;uniform sampler2D depth;uniform sampler2DShadow shade;uniform mat4 sunView;uniform bool shadows;
uniform float thick,low,base;uniform int steps;uniform vec2 sunAt;uniform float aspect;
float density(vec3 p){
 float h=exp(-max(0.,p.y-base)/low),n=noise3(vec3(p.x*.0042-time*.05,p.y*.009,p.z*.004+time*.02))*.65+.35*noise3(vec3(p.x*.013+time*.06,p.y*.02,p.z*.011));
 return thick*(.30*exp(-max(0.,p.y-base)/620.)+1.35*h*n)*smoothstep(-40.,-300.,p.z);
}
void main(){
 float d=far7(texture(depth,uv).r);vec3 a=place(uv,eye.z+20.),b=place(uv,min(d,eye.z+2300.));if(b.z>a.z-1.){o=vec4(0,0,0,1);return;}
 vec3 st=(b-a)/float(steps);float len=length(st),t=1.,j=ign(gl_FragCoord.xy+fract(time)*0.);vec3 sum=vec3(0);
 vec2 q=(uv-sunAt)*vec2(aspect,1.);float toSun=exp(-dot(q,q)*3.2),phase=.10+.95*toSun*toSun;
 for(int i=0;i<steps;i++){
  vec3 p=a+st*(float(i)+j);float k=density(p)*len;float s=1.;
  if(shadows){vec3 c=(sunView*vec4(p,1.)).xyz*.5+.5;if(c.x>0.&&c.y>0.&&c.x<1.&&c.y<1.&&c.z<1.)s=texture(shade,vec3(c.xy,c.z-.002));}
  vec3 e=horizon*.62+zenith*.25+sunCol*phase*s*.40;float w=1.-exp(-k);sum+=t*w*e;t*=1.-w;
 }
 o=vec4(sum,t);
}`;
// Puts light, bounce and fog together, taking care not to smear across edges.
const FS_MERGE=GL_HEAD+GL_COMMON+`
in vec2 uv;out vec4 o;uniform sampler2D color,albedo,depth,bounce,fog;uniform vec2 small;uniform bool useBounce,useFog;
vec4 careful(sampler2D m,float d){
 vec2 g=uv*small-.5,i=floor(g),f=g-i;vec4 s=vec4(0);float w=0.;
 for(int y=0;y<2;y++)for(int x=0;x<2;x++){vec2 q=(i+vec2(x,y)+.5)/small;float k=(x==0?1.-f.x:f.x)*(y==0?1.-f.y:f.y)*exp(-min(12.,abs(far7(texture(depth,q).r)-d)*.02))+1e-4;s+=texture(m,q)*k;w+=k;}
 return s/w;}
void main(){
 vec3 c=texture(color,uv).rgb;float z=texture(depth,uv).r,d=far7(z);
 if(useBounce&&z<.99999){vec4 g=careful(bounce,d);vec3 al=texture(albedo,uv).rgb;c=c*mix(1.,g.a,.72)+g.rgb*al*1.15;}
 if(useFog){vec4 f=careful(fog,d);c=c*f.a+f.rgb;}
 o=vec4(c,1.);
}`;
// ---- Water ----
const GL_WAVES=`
uniform float chop;
vec3 wave(vec2 p,out vec2 slope){
 float h=0.;slope=vec2(0);const vec4 k[5]=vec4[5](vec4(.0105,.006,2.6,1.1),vec4(-.017,.011,1.7,1.5),vec4(.028,.021,1.0,2.1),vec4(-.044,.03,.6,2.7),vec4(.075,-.05,.34,3.6));
 for(int i=0;i<5;i++){float a=dot(p,k[i].xy)+time*k[i].w;h+=k[i].z*sin(a);slope+=k[i].z*cos(a)*k[i].xy;}
 slope*=chop;return vec3(0,h*chop,0);}`;
const VS_WATER=GL_HEAD+GL_COMMON+GL_WAVES+`
layout(location=0) in vec2 g;uniform mat4 view;uniform vec4 area;uniform float level;uniform bool front;uniform float drop;
out vec3 vp;out float under;
void main(){vec2 sl;vec3 p;if(front){p=vec3(mix(area.x,area.y,g.x),level,area.w);p+=wave(p.xz,sl);under=g.y;p.y=mix(p.y,level-drop,g.y);}
 else{p=vec3(mix(area.x,area.y,g.x),level,mix(area.z,area.w,g.y));p+=wave(p.xz,sl);under=0.;}
 vp=p;gl_Position=view*vec4(p,1.);}`;
const FS_WATER=GL_HEAD+GL_COMMON+GL_WAVES+`
in vec3 vp;in float under;out vec4 o;
uniform sampler2D color,depth,sky;uniform vec3 deepCol,shallowCol;uniform bool front;uniform float level,haze;uniform int march;uniform vec2 sunAt;
float ripples(vec2 p){return noise2(p*.05+vec2(time*.5,-time*.3))+.5*noise2(p*.12+vec2(-time*.7,time*.4))+.25*noise2(p*.27+time*.9);}
void main(){
 vec2 sl;wave(vp.xz,sl);vec2 at=gl_FragCoord.xy/vec2(textureSize(depth,0));float here=eye.z-vp.z;
 if(front){
  // Cut through the water like an aquarium: colour deepens, light wavers.
  float d=level-vp.y;vec2 q=vp.xy*.021;float w=0.;for(int i=0;i<3;i++){q+=vec2(sin(q.y*1.7+time*.9),cos(q.x*1.6-time*.7))*.55;w+=abs(sin(q.x+q.y));}w=pow(sat(1.-w*.38),2.6);
  vec2 rf=at+vec2(sin(vp.y*.05+time*1.6),cos(vp.x*.04+time*1.2))*.0035;vec3 back=texture(color,rf).rgb;
  float a=1.-exp(-d*.008-.62);vec3 body=mix(shallowCol,deepCol,sat(d/330.))*(horizon*.6+zenith*.5+sunCol*.16);
  float shaft=pow(noise2(vec2(vp.x*.018+vp.y*.009-time*.12,time*.1)),3.)*exp(-d*.006);
  vec3 c=mix(back*shallowCol*1.5,body,a)+sunCol*shallowCol*(w*.35*exp(-d*.012)+shaft*.55);
  float lip=smoothstep(9.,0.,d);c=mix(c,(horizon+sunCol*.35)*.95,lip*.55);o=vec4(c,1.);return;}
 float e=.8/max(1.,here*.0006);float r0=ripples(vp.xz),rx=ripples(vp.xz+vec2(1.6,0)),rz=ripples(vp.xz+vec2(0,1.6));
 vec3 n=normalize(vec3(-sl.x*2.2-(rx-r0)*1.5*e*chop,1.,-sl.y*2.2-(rz-r0)*1.5*e*chop));
 vec3 v=normalize(vec3(eye.xy,eye.z)-vp);float nv=max(.02,dot(n,v)),F=.02+.98*pow(1.-nv,5.);F=min(F,.82);
 vec3 r=reflect(-v,n);r.y=abs(r.y);
 // Reflections: walk the mirrored ray across the picture until it meets something.
 vec3 mirror=skyward(r,.1);vec2 flip=vec2(at.x+n.x*.03,sat(2.*screen(vec3(vp.x,level,-1500.)).y-at.y+n.z*.04));mirror=mix(mirror,texture(sky,flip).rgb,.7);
 float st=26.;vec3 p=vp;for(int i=0;i<march;i++){p+=r*st;st*=1.34;vec3 q=screen(p);if(q.x<0.||q.x>1.||q.y>1.||q.y<0.)break;float dz=q.z-far7(texture(depth,q.xy).r);
  if(dz>0.&&dz<st*1.6+30.){float edge=sat(min(q.x,1.-q.x)*12.)*sat((1.-q.y)*8.);mirror=mix(mirror,texture(color,q.xy).rgb,edge*.9);break;}}
 // What is below, bent and dimmed by the depth of water over it.
 vec2 rf=at+n.xz*vec2(.022,.014);float bd=far7(texture(depth,rf).r);if(bd<here){rf=at;bd=far7(texture(depth,at).r);}
 float thick=max(0.,bd-here);vec3 fall=exp(-thick*vec3(.011,.0052,.0044));vec3 body=mix(deepCol,shallowCol,.35+.4*sat(sl.y*9.+.4))*(horizon*.75+zenith*.4+sunCol*.22);
 vec3 c=mix(body,texture(color,rf).rgb*shallowCol*1.6,fall*.8);
 // Light coming through the backs of the waves.
 c+=shallowCol*sunCol*.16*pow(sat(.5+sl.x*7.),2.);
 c=mix(c,mirror,F);
 vec3 h=normalize(sunDir*vec3(1,1,-1)+v);float sp=pow(sat(dot(n,h)),420.)*26.+pow(sat(dot(n,h)),90.)*1.1;c+=sunCol*sp*(1.-night*.5);
 // Foam on crests, and wherever something stands in the water.
 float near=1.-smoothstep(0.,26.,far7(texture(depth,at).r)-here),lace=smoothstep(.55,.9,noise2(vp.xz*.09+time*.5)+.4*noise2(vp.xz*.3-time*.6));
 float foam=sat(near*(.55+lace)+lace*smoothstep(.055,.13,length(sl))*.8);c=mix(c,(horizon+sunCol*.55)*.9,foam*.8);
 float z=max(0.,-vp.z-120.);c=mix(c,horizon*.98,haze*(1.-exp(-z*.00115)));
 o=vec4(c,1.);
}`;
// ---- Particles ----
// Weather that nobody has to keep track of: each speck's whole life follows
// from its number and the time, so thousands cost no more than one draw.
const VS_AIR=GL_HEAD+GL_COMMON+`
layout(location=0) in vec2 q;layout(location=1) in vec4 seed;
uniform mat4 view;uniform vec3 room,move;uniform vec4 look;uniform vec3 c0,c1;uniform float swirl,stretch,amount,spin;uniform vec2 origin;
out vec2 vq;out vec4 vc;flat out float kind;out float vd;
void main(){
 vec3 p=seed.xyz*room+move*time*(.7+.6*seed.w)+swirl*vec3(sin(time*(.6+seed.w)+seed.x*40.),cos(time*(.5+seed.z)+seed.y*40.)*.6,sin(time*.4+seed.w*50.)*.4);
 p.xy-=origin;p=mod(p,room);p.xy+=origin;p.z-=room.z-70.;p.xy-=room.xy*.5;
 float sz=look.x*(.55+.9*seed.w),tw=mix(1.,.5+.5*sin(time*(2.+5.*seed.z)+seed.x*60.),look.w);
 vec2 dir=normalize(move.xy+vec2(1e-4)),e=q*sz;float a=seed.w*6.28+time*spin*(seed.z-.5);
 if(stretch>1.)e=dir*q.y*sz*stretch+vec2(-dir.y,dir.x)*q.x*sz;else e=mat2(cos(a),sin(a),-sin(a),cos(a))*(q*sz*vec2(1.,mix(1.,.35+.65*abs(sin(time*spin*.7+seed.x*30.)),step(.01,spin))));
 vec3 edge=abs(fract((p-vec3(origin-room.xy*.5,0.))/room)-.5);
 vc=vec4(mix(c0,c1,seed.z),look.z*tw*step(seed.y*.999,amount)*smoothstep(.5,.42,max(edge.x,edge.y)));kind=look.y;vq=q;vd=eye.z-p.z;
 gl_Position=view*vec4(p+vec3(e,0.),1.);}`;
const VS_SPRITE=GL_HEAD+GL_COMMON+`
layout(location=0) in vec2 q;layout(location=1) in vec4 at;layout(location=2) in vec4 col;layout(location=3) in vec4 ex;
uniform mat4 view;out vec2 vq;out vec4 vc;flat out float kind;out float vd;
void main(){float a=ex.x;vec2 e=mat2(cos(a),sin(a),-sin(a),cos(a))*(q*at.w*vec2(1.,ex.y));vec3 p=ex.z>3.5?at.xyz+vec3(q.x*at.w,0.,-q.y*at.w*ex.y):at.xyz+vec3(e,0.);vq=q;vc=col;kind=ex.z;vd=eye.z-p.z;gl_Position=view*vec4(p,1.);}`;
// kinds: 0 smoke, 1 glow, 2 streak, 3 petal, 4 shadow on the floor
const FS_SPRITE=GL_HEAD+GL_COMMON+`
in vec2 vq;in vec4 vc;flat in float kind;in float vd;out vec4 o;uniform sampler2D depth;
void main(){
 float r=length(vq),a;vec3 c=vc.rgb;float solid=1.;
 if(kind<.5){float n=noise2(vq*2.2+vc.a*9.+gl_FragCoord.xy*0.)*.6+.4*noise2(vq*5.+3.);a=smoothstep(1.,.12,r+(n-.5)*.7);c*=.8+.35*(vq.y*.5+.5);}
 else if(kind<1.5){a=exp(-r*r*5.)+.6*smoothstep(.24,.05,r);solid=0.;}
 else if(kind<2.5){a=(1.-abs(vq.x))*smoothstep(1.,.2,abs(vq.y));solid=.15;}
 else if(kind<3.5){a=smoothstep(1.,.86,length(vq*vec2(1.7,1.)-vec2(.25*vq.y,0.)));c*=.75+.4*sat(vq.y+.4);}
 else{a=smoothstep(1.,.1,r);c=vec3(0);}
 a*=vc.a;if(kind<3.5){float d=far7(texelFetch(depth,ivec2(gl_FragCoord.xy),0).r);a*=sat((d-vd)/(kind<.5?46.:8.)+.0);}
 if(a<.004)discard;if(kind<.5||kind>2.5&&kind<3.5)c*=horizon*.7+zenith*.45+sunCol*.34+.06;
 o=vec4(c*a,a*solid);
}`;
// ---- Finish ----
const FS_DOWN=GL_HEAD+`in vec2 uv;out vec4 o;uniform sampler2D map;uniform vec2 px;uniform bool first;
vec3 g(vec2 d){vec3 c=texture(map,uv+d*px).rgb;return first?c/(1.+max(c.r,max(c.g,c.b))):c;}
void main(){vec3 c=g(vec2(0))*4.+g(vec2(1,1))+g(vec2(-1,1))+g(vec2(1,-1))+g(vec2(-1,-1));c*=.125;if(first){c/=max(.05,1.-max(c.r,max(c.g,c.b)));float l=max(c.r,max(c.g,c.b));c*=smoothstep(.95,2.6,l);}o=vec4(c,1);}`;
const FS_UP=GL_HEAD+`in vec2 uv;out vec4 o;uniform sampler2D map;uniform vec2 px;
void main(){vec3 c=texture(map,uv).rgb*4.;for(int y=-1;y<=1;y+=2)for(int x=-1;x<=1;x+=2)c+=texture(map,uv+vec2(x,y)*px).rgb*2.;c+=texture(map,uv+vec2(px.x*2.,0)).rgb+texture(map,uv-vec2(px.x*2.,0)).rgb+texture(map,uv+vec2(0,px.y*2.)).rgb+texture(map,uv-vec2(0,px.y*2.)).rgb;o=vec4(c/16.,1.);}`;
const FS_FINAL=GL_HEAD+`in vec2 uv;out vec4 o;uniform sampler2D map,bloom;uniform float expo,glow,hurt;uniform vec2 px;
vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){
 vec3 c=texture(map,uv).rgb;
 // A touch of sharpening keeps small shapes clear after the filtering.
 vec3 b=(texture(map,uv+vec2(px.x,0)).rgb+texture(map,uv-vec2(px.x,0)).rgb+texture(map,uv+vec2(0,px.y)).rgb+texture(map,uv-vec2(0,px.y)).rgb)*.25;c=max(vec3(0),c+(c-b)*.18);
 c+=texture(bloom,uv).rgb*glow;c*=expo;float l=dot(c,vec3(.21,.72,.07));c=mix(vec3(l),c,1.14);c=film(max(c,0.)*.82);
 vec2 q=uv-.5;c*=1.-dot(q,q)*.36;c=pow(c,vec3(1./2.2));o=vec4(c+(ign(gl_FragCoord.xy)-.5)/255.,1.);
}`;
