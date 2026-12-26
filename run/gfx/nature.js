// Things that grow or gather, each one different, all from a number.
const rand7=n=>{const v=sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
// A coconut palm: a leaning trunk of rings and two crowns of drooping fronds.
function palm9(D,x,y,z,k,id){
 const t=reduced?0:time,h=250+90*rand7(id+3),bend=(rand7(id)-.5)*110,wind=sin(t*.9+id*1.7)*.05,n=9;
 D.push(x,y,z,0,0,0,k);let px=0,py=0;
 for(let i=1;i<=n;i++){const u=i/n,qx=bend*u*u+wind*90*u*u,qy=h*u;D.rod(px,py,0,qx,qy,0,21-9*u,i%2?0xa8764a:0x966740);px=qx;py=qy}
 for(let r=0;r<2;r++)for(let i=0;i<8;i++){
   const a=i/8*2*PI+r*.4+id,tilt=.95+r*.42+.1*sin(t*1.3+i+id)+.12*rand7(id*9+i),c=[0x5fae4e,0x4a9a4a,0x7cc05a,0x3f8a48][(i+r+id&3)>>>0];
   D.push(px,py-4,0,0,a,0);D.push(0,0,0,tilt,0,0);D.leaf(0,0,0,34+8*r,126+26*rand7(id+i),70,c);D.pop();D.pop();
 }
 for(let i=0;i<4;i++)D.ball(px+13*cos(i*1.7+id),py-15,13*sin(i*1.7+id),17,19,17,0x8a5a34);
 D.pop();
}
// A tree that forks: each branch splits in two or three, shorter every time.
function tree9(D,x,y,z,k,id,greens=[0x4f9a4a,0x6ab35a,0x3f8648]){
 const t=reduced?0:time;let q=id*31;const r=()=>rand7(++q);
 D.push(x,y,z,0,0,0,k);
 (function grow(bx,by,bz,ax,az,len,w,deep){
   const sway=.012*(4-deep)*sin(t*1.1+id+by*.01),tx=bx+sin(ax+sway)*len,ty=by+cos(ax)*cos(az)*len,tz=bz+sin(az)*len;D.rod(bx,by,bz,tx,ty,tz,w,0x7a5236);
   if(!deep){const s=58+34*r();D.ball(tx,ty+8,tz,s*1.35,s,s*1.2,greens[(q+id)%3|0]);for(let i=0;i<4;i++)D.leaf(tx+(r()-.5)*s,ty+(r()-.2)*s*.6,tz+s*.45,16,34,16,greens[i%3],r()*1.2,r()*6.3,(r()-.5)*2);return}
   const n=2+(r()>.55);for(let i=0;i<n;i++)grow(tx,ty,tz,ax+(i-(n-1)/2)*(.62+.3*r())+(r()-.5)*.2,az+(r()-.5)*.9,len*(.66+.12*r()),w*.66,deep-1);
 })(0,0,0,(rand7(id)-.5)*.2,0,92,21,3);
 D.pop();
}
function bush9(D,x,y,z,w,id,greens=[0x4f9a4a,0x6ab35a,0x3f8648]){
 const t=reduced?0:time;
 for(let i=0;i<4;i++)D.ball(x+(i-1.5)*w*.27,y+w*.12+w*.06*rand7(id+i),z+w*.12*sin(i*3+id),w*.42,w*(.32+.14*rand7(id*3+i)),w*.36,greens[(i+id&3)%3]);
 for(let i=0;i<9;i++)D.leaf(x+(i-4)*w*.11,y+w*.05,z+w*.16,w*.07,w*(.30+.16*rand7(id+i*7)),w*.14,greens[i%3],.25+.3*rand7(i+id),0,(i-4)*-.17+.05*sin(t*1.6+i+id));
}
// What collects on the front of a Bangkok building: air conditioners, pipes,
// pots, washing, and more cable than anyone needs.
function clutter9(D,l,r,y,z,id){
 const n=Math.floor((r-l)/150);
 for(let i=0;i<n;i++){
   const x=l+150*(i+.5),v=rand7(id*13+i),u=x+40*(rand7(id+i*5)-.5);if(!D.near(x,120))continue;
   if(v<.34){// An air conditioner and its drip pipe.
     const h=y-190-60*rand7(i+id);D.box(u,h,z+20,58,40,34,0xdfe3e0);D.cyl(u-8,h,z+38,31,3,31,0x3a4250,PI/2);for(let j=0;j<5;j++)D.box(u-8,h-11+j*5.5,z+40,29,1.6,2,0xb9c2c4);D.box(u+20,h,z+38,9,30,2,0xa9b2b4);D.rod(u+26,h-16,z+8,u+26,h-190,z+8,5,0x9aa4a8);
   }else if(v<.6){// Pots on a rail.
     const h=y-178;D.box(u,h,z+14,92,6,28,0x7a5236);for(let j=0;j<3;j++){const a=u-30+j*30;D.cyl(a,h+12,z+16,18,20,18,0xb5603c);for(let q=0;q<5;q++)D.leaf(a,h+20,z+16,8,26+8*rand7(j+q+i),13,[0x4f9a4a,0x6ab35a,0x8fc25a][q%3],.5,q*1.3+i,0);if(j===1)D.ball(a+3,h+42,z+20,11,11,11,0xff7fa8)}
   }else if(v<.8){// Washing on a pole.
     const h=y-182,t=reduced?0:time;D.rod(u-52,h,z+22,u+52,h,z+22,4,0xb9c2c4);for(let j=0;j<4;j++)D.box(u-36+j*24,h-19,z+22,19,34+6*(j%2),2.5,[0xf6f0e2,0x3f8fc0,0xffc23a,0xe8566a][(j+i)%4],.12*sin(t*2+j+i),0,.05*sin(t*2.4+j));
   }else{D.rod(u,y-36,z+7,u,y-520,z+7,8,0x8a949a);for(let j=0;j<4;j++)D.cyl(u,y-90-j*120,z+7,13,7,13,0x6b757c);D.box(u+30,y-150,z+6,30,40,12,0xa9b2ac);D.box(u+30,y-146,z+13,22,16,2,0x4a545a)}
 }
 // Each span hangs from bracket to bracket in its own shallow curve.
 const span=(r-l)/Math.max(1,Math.round((r-l)/330));
 for(let k=0;k<2;k++)for(let i=0;i<Math.round((r-l)/span*9);i++){const d=span/9,a=l+i*d;if(!D.near(a,60))continue;const f=j=>{const u=(j%9)/9;return y-31-k*5-(20+13*k)*4*u*(1-u)};D.rod(a,f(i%9),z+9+k*2,a+d,i%9===8?y-31-k*5:f(i%9+1),z+9+k*2,2.2,0x22202c)}
}
