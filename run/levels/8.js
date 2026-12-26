// Lost Temple. The ruins are still coming down, and some of them have not
// decided whether they are there at all.
//   Ayutthaya      pillars that crash down just in time to stand on
//   The Overgrown  stones that blink in and out, with a rhythm to learn
//   The Crypt      a low, dark run with boulders in it
//   Storm Summit   up the last tower, and across the sky on what is left
level('Lost Temple',k=>{
 const {U,G,B,P,lucky,cloth,planks,steam,chef,walker,spike,wok,post,egg,coins,J,T,act,lift,zip,slam,blink,boulder,monkey,crow,dog,slide,ramp,swing}=k;
 const s={flags:[]};
 // ---- 1. Ayutthaya ----
 act(0);
 G(-20,24,0);J(7);chef(9.1,0);boulder(21,0);J(14.7,0.32);
 J(22.8,.15);slam(25.4,29.4,.8,-16);J(28.4,.2);slam(32,36,2,-15);J(35.2,.25);slam(38.6,42.6,3.2,-14);J(41.6,.2);
 G(45.4,66,4);J(50);monkey(52.3,4,1.8,1);boulder(65.2,4);J(58.9,0.32);
 J(65,.15);slam(67.8,71.4,4.6,-14);J(70.4,.12);post(74.2,4);T(72);egg(77,10.2);slam(78.4,82.4,4.6,-14);J(81.4,.2);
 // ---- 2. The Overgrown ----
 act(82);
 G(85,102,5);J(89);chef(91.1,5);J(95.2,.12);for(const x of [96.6,97.6])lucky(x,7.95);
 J(101,.15);blink(103.8,108.4,5.4,2,.25);J(107.7,0.22);blink(111,115.6,6.4,2,.25);J(114.9,0.22);blink(118.2,122.8,7.4,2,.25);J(122.2,0.24);
G(125.6,146,8);s.flags.push({x:U(129),y:-U(8)});
 J(133.6);dog(140.6,8,9);J(140,.12);for(const x of [141.4,142.4])lucky(x,10.95);
 // ---- 3. The Crypt ----
 act(146);
 slide(146,8,160,1,'stair');J(151);chef(153.4,4.3);
 G(160,186,1);B(163,177,16,5,'rock');J(166);chef(168.2,1);J(171.6,.06);B(173.4,175.4,2,1);egg(181.4,5);
 boulder(184.6,1);J(178.8,.3);
 J(185,.12);blink(187.4,192,1,2,.25);B(188,206,16,5,'rock');J(191,.1);G(193.6,220,1);J(197.4);monkey(199.7,1,1.2,.9);
 boulder(214.6,1);J(208.8,.3);
 // ---- 4. Storm Summit ----
 act(204);
 J(215.6,.15);chef(218.8,1);T(217);B(215.1,217.2,24,5.7,'tower');G(221.2,242,18);
 for(let i=0;i<4;i++)J('wall',.12);
 s.flags.push({x:U(225),y:-U(18)});J(230);chef(232.1,18);T(231);egg(234.8,24);
 J(240.9,.15);blink(243.6,248,18.6,2,.25);J(247,.2);slam(250.6,254.6,19.6,4);J(253.9,0.23);blink(257.2,261.6,20.6,2,.25);J(260.6,.2);slam(264.2,268.2,21.6,6);
 J(267,.2);swing(273.8,278.4,20.8,9,.45,2.6,0,'bell');J(281,0.37);
 G(285,304,22);J(289);chef(291.1,22);boulder(302,22);J(296.4,.3);
 J(303,3.6);steam(307.6,311.6,6,31);P(312.8,318.4,20.6);steam(319.4,323.4,6,34);egg(324.6,34.6);
 G(329.6,344,24);J(334);monkey(336.3,24,1.6,1);J(343,.15);
 // Whatever is still up there, one after another.
 blink(345.6,349.8,24.8,2,.25);J(348.8,.2);slam(352.4,356.2,26,10);J(355.6,0.24);post(359.4,26.4);T(357);post(365.2,27);T(362);egg(361.8,32.8);blink(368.8,373.6,28,2,.25);J(372.6,.2);
 G(374.6,420,27);s.finish=U(375.4);s.bellFoot=-U(27);
 return s;
});
