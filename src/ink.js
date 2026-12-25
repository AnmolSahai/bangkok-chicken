const $=id=>document.getElementById(id);
const canvas=$('court'),context=canvas.getContext('2d');
let g=context;
const INK='#252035',CREAM='#fffdf4',SUN='#ffdc39',RED='#ff5038';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const random=(a,b)=>a+Math.random()*(b-a);
function at(x,y,rot=0,k=1,sy=k){
  g.save();g.translate(x,y);if(rot)g.rotate(rot);g.scale(k,sy);
}
function back(){g.restore()}
function paint(fill,stroke,w){
  if(fill){g.fillStyle=fill;g.fill()}
  if(stroke){g.lineWidth=w;g.strokeStyle=stroke;g.stroke()}
}
const shapes=new Map();
function path(d,fill=null,stroke=INK,w=2.6){
  if(!shapes.has(d))shapes.set(d,new Path2D(d));
  const p=shapes.get(d);
  if(fill){g.fillStyle=fill;g.fill(p)}
  if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke(p)}
}
function box(x,y,w,h,r,fill,stroke=null,sw=2.8){
  g.beginPath();g.roundRect(x,y,w,h,r);paint(fill,stroke,sw)
}
function oval(x,y,rx,ry,fill,s=null,w=2.6){
  g.beginPath();g.ellipse(x,y,rx,ry,0,0,PI*2);paint(fill,s,w);
}
function dot(x,y,r,fill,s,w){oval(x,y,r,r,fill,s,w)}
function line(x,y,u,v,color,w){
  g.beginPath();g.moveTo(x,y);g.lineTo(u,v);paint(null,color,w);
}
function text(str,x,y,font,size,color=INK,stroke,width=4){
  g.font=size+'px "'+font+'",sans-serif';g.textAlign='center';g.textBaseline='middle';
  if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.strokeText(str,x,y)}
  g.fillStyle=color;g.fillText(str,x,y);
}
function star(x,y,size,a,c=SUN){
  at(x,y,a,size/22);
  path('M0 -22L6.8 -8L22 -6L10 5L13 20L0 13L-13 20L-10 5L-22 -6L-6.8 -8Z',c,INK,2.6);
  back();
}
function hero(flap=0,hot=false){
  path('M-22 2 Q-35 -15 -38 -5 Q-41 1 -33 4 Q-42 10 -26 13 Z',CREAM,INK,3.5);
  path('M-13 -21 C-25 -40 -7 -42 -6 -34 C-5 -52 14 -49 11 -35 C24 -47 34 -24 16 -21Z',RED,INK,3.6);
  path('M-1 -38L2 -41',null,'#ffac87',2.6);
  path('M11 9 Q11 23 22 18 Q29 15 21 3Z',RED,INK,3);
  path('M-27 2 C-27 -17 -15 -27 4 -27 C28 -27 29 -8 28 4 Q28 26 2 25 Q-28 25 -27 2Z',CREAM,INK,3.5);
  path('M-23 7 Q-14 23 14 15 L24 9 Q19 26 -6 23 Q-21 20 -23 7','#e1dde0',null);
  path('M20 -6 Q26 -10 39 -1 Q34 5 21 5Z','#ffac18',INK,3);
  if(hot)path('M5 -17L17 -13',null,INK,3.5);
  dot(12,-9,4,INK);dot(13,-10,1.3,'white');
  oval(10,1,5,2.8,'#ffa789');
  at(-7,4,flap);
  path('M2 -1 Q-14 -12 -25 -4 Q-23 2 -19 3 Q-24 9 -12 10 Q-10 15 0 10 Q5 7 4 4',CREAM,INK,3.2);back();
  if(!hot){
    path('M-8 24L-8 30L-3 30M10 24L11 30L17 29',null,INK,3);
  }
}
function graphics(c){g=c.getContext('2d');g.lineJoin='round';g.lineCap='round';return g}
function makeSprite(w,h,render,ratio=2){
  const el=document.createElement('canvas');el.width=w*ratio;el.height=h*ratio;
  const prev=g;graphics(el);at(el.width/2,el.height/2,0,ratio);render();back();g=prev;
  return el;
}
function stamp(img,x=0,y=0,k=1){g.drawImage(img,x-img.width*k/4,y-img.height*k/4,img.width*k/2,img.height*k/2)}
