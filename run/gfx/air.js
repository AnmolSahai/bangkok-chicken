// What drifts through the air in each district of each level.
const airs=(()=>{
 const motes={n:120,kind:1,size:3.2,alpha:.5,c0:0xffe6b0,c1:0xfff6dc,move:[9,5,0],swirl:26,twinkle:1,boost:1.4};
 const leaf=(a,b,n=46)=>({n,kind:3,size:9,alpha:1,c0:a,c1:b,move:[-46,-42,6],swirl:34,spin:3.4});
 const petals={n:60,kind:3,size:6.5,alpha:1,c0:0xffb0cf,c1:0xffe2ee,move:[-34,-34,4],swirl:30,spin:3};
 const rain={n:620,kind:2,size:1.5,alpha:.5,c0:0xbfe2ff,c1:0xe8f6ff,move:[-230,-1500,0],long:26,boost:1.2};
 const drizzle={...rain,n:260,alpha:.42,c0:0x9fb0ff,c1:0xffa0e4};
 const flies={n:64,kind:1,size:9,alpha:.95,c0:0xd8ff7a,c1:0xfff08a,move:[5,3,0],swirl:60,twinkle:1,boost:3.2};
 const embers={n:80,kind:1,size:4.4,alpha:.9,c0:0xff9a3c,c1:0xffd27a,move:[14,58,0],swirl:26,twinkle:1,boost:3};
 const sparks={n:90,kind:2,size:1.8,alpha:.8,c0:0xffc070,c1:0xffe8b0,move:[-900,-30,0],long:30,boost:2.4};
 const mist={n:26,kind:0,size:92,alpha:.13,c0:0xffffff,c1:0xeaf6ff,move:[-22,3,0],swirl:16};
 const paper={n:150,kind:3,size:7,alpha:1,c0:0xffc83a,c1:0xff4f7a,move:[-20,-62,0],swirl:34,spin:7};
 const paper2={...paper,n:110,c0:0x4fe0c8,c1:0xffffff,move:[-32,-54,0]};
 const spray={n:70,kind:1,size:3,alpha:.5,c0:0xe8fbff,c1:0xffffff,move:[-26,12,0],swirl:20,twinkle:1,boost:1.2};
 return [
  [[motes],[motes,{...embers,n:34}],[motes,leaf(0xffb47a,0xffe08a,34)],[embers]],
  [[spray,motes],[leaf(0xa8d060,0xf0d060,40),{...flies,n:26}],[rain,mist],[spray,mist]],
  [[leaf(0x7fc24a,0xe6df71,54),motes],[mist,spray],[leaf(0xff8a4a,0xffc15a,50),motes],[{...mist,n:34,alpha:.16},{...flies,n:40,c0:0xffffff,c1:0xe6d0ff}]],
  [[motes,{...mist,n:14}],[drizzle],[sparks,{...mist,n:12,c0:0x8894c0,c1:0x9aa6d0}],[spray,motes]],
  [[petals,motes],[flies,petals],[paper,paper2,embers],[{...motes,n:170,boost:2.2},petals]]
 ];
})();
