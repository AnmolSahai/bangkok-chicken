// Island Hopper. Sea, sand and nothing to stand on for long.
//   The Bay          jellyfish to bounce along, platforms that swing
//   The Sea Cave     a surfboard through the dark, over urchins, under rock
//   Limestone Cliffs up between the karsts, then a line out over the water
//   Full Moon Beach  jellyfish and swings together, by moonlight
level('Island Hopper',k=>{
 const {U,G,B,P,lucky,cloth,planks,steam,chef,walker,spike,wok,post,egg,coins,J,T,act,raft,ride,zip,pool,swing,jelly,monkey,crow,dog}=k;
 const s={flags:[]};pool(-60,640,-3);
 // ---- 1. The Bay ----
 act(0);
 G(-20,20,0);J(7.6);chef(9.7,0);J(13.4,.12);for(const x of [14.8,15.8])lucky(x,2.95);
 J(19,.1);jelly(22.6,-.4);jelly(26.2,-.4);jelly(29.8,-.4);T(28);egg(32.6,5.2);jelly(35.5,-.4);
 G(38.6,56,0);J(42);B(43.8,45.8,2,0);monkey(50.6,0,1.8,1);J(48.4);
 J(55.5,0.23);swing(62,66.6,.8);J(69.2,.2);swing(76,80.6,1.8);J(83.4,.2);
 G(87,104,2);J(91);chef(93.1,2);J(97);chef(99.1,2);
 // ---- 2. The Sea Cave ----
 act(98);
 // The board keeps pace. Urchins do not get out of the way.
 J(103,.1);ride(105.2,109.4,.4,158,'surf');
 J(112.3,0.2);spike(114.4,.4);J(120.3,0.2);spike(122.4,.4);
 B(126,138,14,3.5,'rock');coins(127,137,1.1);
 J(140.4);jelly(143.2,1.4);T(141);egg(146.4,7.2);J(153.3,.35);spike(155.2,.4);spike(156.4,.4);
 J(161.4,.24);G(165,186,1);s.flags.push({x:U(168),y:-U(1)});
 // ---- 3. Limestone Cliffs ----
 act(162);
 J(171);chef(173.2,1);
 J(178.4,.15);chef(181.6,1);T(180);B(177.9,180,23,5.7,'rock');G(184,204,18);
 for(let i=0;i<4;i++)J('wall',.12);
 J(190.6);monkey(192.8,18,1.6,1);J(197,.12);for(const x of [198.4,199.4])lucky(x,20.95);
 J(203,.3);zip(205.2,22.6,232,12,1.4);J(215,.12);egg(216.4,18.8);crow(246,15,120,32);
 P(233.6,238,8.2);J(234.4,3.2);steam(238,242,-3,17);P(243.6,248.6,8.6);steam(249.4,253.4,-3,20);P(254.6,258,9);egg(254,20.6);
 G(259,280,10);
 // ---- 4. Full Moon Beach ----
 act(258);s.flags.push({x:U(262),y:-U(10)});
 J(266);chef(268.1,10);J(272);chef(274.2,10);
 J(279.4,0.24);swing(286,290.6,10.6);J(293.6,0.15);jelly(297,11);jelly(300.6,11.4);T(299);jelly(305.4,11.7);T(304);swing(313.8,318.4,11.4);
 J(320.6,.2);jelly(324.8,12);T(323);jelly(330.2,12.8);jelly(333.7,13.4);T(332.4);egg(336.2,19.4);jelly(339,14.4);T(337.6);
 G(341.6,375,16);J(348);chef(350.1,16);J(355.6,.12);for(const x of [357,358])lucky(x,18.95);J(362.4,.24);spike(365,16);
 cloth(370.4,373.4,17,true);J(368.2);T(369.4);G(375,412,19);s.finish=U(375.8);s.bellFoot=-U(19);
 return s;
});
