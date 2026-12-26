// Market Dash. Doing nothing hops what is low and survives a lot, but the
// coins, the hats and the eggs are up where the jumps are.
//   Morning Market  hop, bounce, glide. Falling lands on the canal walk
//   Khao San Road   hats, planks that give way, roofs of moving tuk-tuks
//   Golden Mount    steam to ride, a wall climb, a long glide down
//   Night Market    all of it together, then woks up to the bell
level('Market Dash',k=>{
 const {U,G,B,P,lucky,cloth,planks,tuk,steam,chef,walker,rider,spike,wok,post,egg,coins,J,T,act,raft,lift,ride,zip,red,blue,naga,rocket,dog,monkey,croc,lantern,crow,lion,boss}=k;
 // ---- 1. Morning Market ----
 act(0);
 G(-20,30,0);
 J(6.1);B(8,10,1,0);
 J(12);chef(14.1,0);
 for(const x of [21,22,23])lucky(x,2.95);J(19.7,.12);
 // The canal walk catches anyone who misses, and leads back up.
 G(30,38,-6,'quay');for(let i=0;i<5;i++)G(38+i*2,40+i*2,i-5,'quay');coins(32,37,-5.3);coins(38.6,47,-3.4,2);
 J(29,.2);P(33,38.6,0,'pier');
 J(38,1.3);G(48,88,0);
 J(52);for(const x of [54.2,57.7,61.2])chef(x,0);T(60);
 P(65.3,79,5.2);egg(70,6.4);chef(75.4,5.2);J(73.2);B(68,70,2,0);coins(71,77,.6);
 J(86.8,.25);G(90.6,104,1);
 cloth(99,102,2,true);J(97);T(98);
 // ---- 2. Khao San Road ----
 act(103);
 G(104,128,5);P(105.5,113,11.2);coins(106,112,11.8);
 walker(121,5,112,124);J(116.6);
 J(126.4,.2);post(130.2,4);post(133.7,4);T(132.6);post(139.3,4);G(143,154,5);
 J(148.6);B(150.4,152.4,6,5);
 planks(154,5,5);J(161.2,.24);planks(165.2,6,5);G(174.8,188,5);
 J(177.5,.12);for(const x of [178.5,179.5])lucky(x,7.95);
 // Traffic. Below the roofs is the road, and steps back up.
 G(188,219.5,1.3,'quay');G(219.5,221.5,2.3,'quay');G(221.5,223.5,3.3,'quay');G(223.5,226,4.3,'quay');coins(192,218,2);
 J(186.8,.2);tuk(190.4,4.8);J(193.6,.1);tuk(197,4.8);rider(197,4.8);T(197);egg(202.3,10.4);
 tuk(204.4,4.8);J(207.6,.18);tuk(211,4.8);J(214.2,.18);tuk(217.6,4.8);J(220.9,.3);
 G(226,256,4.8);
 // ---- 3. Golden Mount ----
 act(232);const s={flags:[{x:U(229),y:-U(4.8)},{x:U(400),y:-U(13)}]};
 J(238.6,.2);spike(241,4.8);J(247,.4);spike(249,4.8);spike(250.4,4.8);
 // Hold over the steam to ride it. Let go to drop to the ledges.
 J(255.2,3.3);steam(259,263,-2,11.5);P(260.6,267.6,4.4);P(271.8,278.4,5.4);coins(262,267,5.1);coins(273,277.6,6.1);
 steam(270,274,0,14.5);egg(274.2,15.2);
 G(279,302,9);
 chef(299.6,9);J(296.4,.15);T(298);B(295.9,298,31,13.7,'tower');G(302,321,25);
 for(let i=0;i<4;i++)J('wall',.12);
 J(309);for(const x of [311.2,314.7])chef(x,25);
 // The long glide. Ledges below for whoever lets go.
 J(320.2,4.1);P(326,330.5,20.5);P(334.5,339,17.5);P(342.5,346,14.5);
 coins(326.6,330,21.2);coins(335,338.6,18.2);egg(337,22);
 G(349.5,378,13);
 // ---- 4. Night Market ----
 act(345);
 J(355.9);chef(358.1,13);spike(361.6,13);chef(363.8,13);T(356);
 J(369.2,.12);for(const x of [370.4,371.4,372.4])lucky(x,15.95);
 cloth(375,378,14,true);J(373.2);T(374);
 P(380,394,20.4);for(const x of [385,388.5])chef(x,20.4);J(382.9);
 planks(378.8,11,13);coins(382,394,13.7);
 G(396,410,13);
 // The staircase: short, short, long, then again, then long all the way up.
 J(408.6,.2);
 let x=412.2,h=13.4;
 for(const [k,long] of [0,0,1,0,0,1,1,1].entries()){wok(x,h);if(long)T(x-1.6);if(k===5)egg(x+2.4,h+5.4);x+=long?4.5:3.15;h+=long?3:.8}
 x-=4.5;h-=3;G(x+2.4,x+44,h);
 s.finish=U(x+3.2);s.bellFoot=-U(h);
 return s;
});
