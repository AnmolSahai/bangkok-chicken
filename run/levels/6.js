// Songkran Splash. The water festival: everything is wet and most of it is
// aimed at the bird. Jets lift, slides run, and the big clay jars fire.
//   The Soi        the first jets, the first slide, a jar at the corner
//   The Moat       jets on a beat across open water
//   Foam Party     three slides, one after another, with jumps between
//   Temple Fair    jars up into the lights, and a last jet to the bell
level('Songkran Splash',k=>{
 const {U,G,B,P,lucky,cloth,planks,chef,walker,spike,wok,post,egg,coins,J,T,act,raft,pool,slide,ramp,jet,jar,dog,monkey,crow}=k;
 const s={flags:[]};
 // ---- 1. The Soi ----
 act(0);pool(21,33,-3);
 G(-20,21.4,0);J(8);chef(10.1,0);J(15.4,.12);for(const x of [16.8,17.8])lucky(x,2.95);
 J(20.8,.05);jet(22.2,26.2,-3,9,2.4,1.5,.5);raft(26,31.6,0,.8);
 G(33,49,0);P(28.6,37,6);coins(36,46,.7);
 // Down the slide and off the lip.
 slide(37,6,50,.6);J(41);chef(43.4,3.34);J(46.6);spike(48.9,1.06);ramp(50,.6,53.4,2,900);egg(57.6,6);
 G(58.4,83,1);J(61);chef(63.2,1);J(66.8);walker(71,1,62,74);B(72.8,74.8,2,1);
 jar(81.6,1.9);jar(87,5.6);jar(92.4,9.3);
 // ---- 2. The Moat ----
 act(94);pool(118,146,7);
 G(96.4,118,12);J(101);for(const x of [103.1,106.6])chef(x,12);J(111.4,.12);for(const x of [112.8,113.8])lucky(x,14.95);
 J(117.2,3.6);jet(118.8,122.4,7,18,2.4,1.5,.5);raft(122.6,127,11.4,.8);jet(128,131.6,7,20,2.4,1.5,.5);egg(133.4,20.4);raft(132.4,137,11.4,.8);coins(123,126.4,12.2);coins(133,136.6,12.2);
 G(140,168,12);J(146);dog(154,12,9);J(150.8);spike(160,12);J(157.8,.2);
 // ---- 3. Foam Party ----
 act(162);
 jar(166.6,12.9,1250);P(170.6,176,18.4);
 slide(176,18.4,188,12);J(178.6);chef(181,15.73);J(187.2,.1);
 slide(189.6,11.8,202,5.6);J(192.9);chef(195.3,8.95);J(201.2,.1);
 slide(203.8,5.4,216,.8);J(207.3);chef(209.8,3.1);J(212.6);spike(214.6,1.3);ramp(216,.8,219.4,2.2,980);egg(222.6,6.6);
 G(224,262,2);s.flags.push({x:U(231),y:-U(2)});
 J(236.4,.05);jet(238.2,241.4,2,11,2.4,1.5,.5);P(243,251,9.4);chef(247.4,9.4);J(245.2);walker(256,2,246,258);
 J(260.8,.24);planks(265,7,2);G(276.6,300,2);
 // ---- 4. Temple Fair ----
 act(276);s.flags.push({x:U(280),y:-U(2)});
 J(284.4);monkey(287,2,1.6,1);J(290.8);chef(293,2);
 // Four jars, corner to corner, up into the lights.
 jar(298,2.9);jar(303.4,6.6);jar(308.8,10.3);jar(314.2,14);P(318.4,332,17.8);for(const x of [323.4,326.9])chef(x,17.8);J(321.3);T(325.6);egg(330.2,23);
 slide(332,17.8,348,9.6);ramp(348,9.6,351.4,11,960);J(337);chef(339.4,14);J(343);spike(345.4,10.95);
 G(355.6,374,9);spike(362.4,9);J(360.4,.22);
 J(372.8,3.4);jet(374.6,378.2,3,16,2.4,1.5,.5);jet(383,386.6,3,21,2.4,1.5,.5);egg(388.4,21.8);jet(392.2,395.8,3,26,2.4,1.5,.5);
 G(396.8,440,18);s.finish=U(398);s.bellFoot=-U(18);
 return s;
});
