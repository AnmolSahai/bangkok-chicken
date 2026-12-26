// Night Express. Fast and mechanical. Everything here runs on a beat.
//   Hua Lamphong    carriage roofs, one tap apart, with signals overhead
//   Sukhumvit       neon that switches with every jump
//   MRT Tunnel      a low ceiling, so only short jumps, and what lives in it
//   Rama VIII       girders on winches, a cable to the top and one back down
level('Night Express',k=>{
 const {U,G,B,P,lucky,cloth,planks,steam,chef,walker,spike,wok,post,egg,coins,J,T,act,raft,lift,ride,zip,red,blue,lights,dog,crow,lantern}=k;
 const s={flags:[]};
 // ---- 1. Hua Lamphong ----
 act(0);
 G(-20,14,0);J(13,.08);G(15.6,25,0);J(24,.08);G(26.6,36,0);J(29);chef(31.1,0);J(35,.08);G(37.6,49,0);
 // Signals. High ones to run under, and one to run over.
 B(41,42.6,7.4,2.5,'signal');coins(40,44,.7);crow(58,1.7,110,16);
 J(48,.08);G(50.6,62,0);
 J(56.4,.3);P(59,70,3.7,'gantry');egg(64,5);J(73,.08);
 G(63.6,74,0);coins(65,72,.7);spike(68.4,0);
 G(75.6,92,0);J(77.6);dog(89,0,11);J(83.8);
 J(91.2,.3);wok(95.6,1.2);wok(99.1,1.4);T(97.6);G(104.4,118,1);
 // ---- 2. Sukhumvit ----
 act(100);s.flags.push({x:U(107),y:-U(1)});
 J(110,.12);for(const x of [111.4,112.4])lucky(x,3.95);
 lights(114.6,156);
 J(117,.12);blue(119.6,124.4,1);J(123.4,.12);red(126,130.8,1);J(129.8,.12);blue(132.4,137.2,1.8);
 J(136.2,.3);red(140,144.8,3.4);J(143.8,.3);blue(147.6,152.4,5);egg(145.8,7.7);
 J(151.4,.2);G(154.8,172,6);
 J(158);chef(160.2,6);cloth(166.4,169.4,7,true);J(164.6);T(165.6);
 P(171.6,183,13);for(const x of [176.4,179.9])chef(x,13);J(174.4);T(178.4);egg(183.4,18.4);
 // ---- 3. MRT Tunnel ----
 act(186);
 J(186,1.6);P(186.6,192,8.4,'gantry');P(193,197.4,5.4,'gantry');coins(187.4,191.4,9.1);
 G(198,216,3);B(203,226,18,6.5,'roof');J(200.6);crow(230,4.6,120,23);
 B(208.4,210.4,4,3);J(206.8);J(215.3,.06);G(218.2,240,3);B(226,240,18,6.5,'roof');dog(234.4,3,8);J(230);
 // Down a level, where the fans are.
 G(240,258,-3);B(243,260.8,18,.6,'roof');coins(246,252,-2.3);J(248);chef(250.2,-3);
 J(257,2.6);steam(261.4,267.8,-12,9.5);
 G(271,284,6);
 // ---- 4. Rama VIII ----
 act(268);s.flags.push({x:U(274),y:-U(6)});
 J(278);chef(280.1,6);
 J(283.3,.1);lift(285.6,291,5.6,-2.4,4.2,'girder');J(290.2,.25);lift(294.4,299.8,7.8,-2.4,4.2,'girder');
 // Up one cable, over the top, and down the other.
 J(299,.4);zip(301.4,14.6,322,26,.4);P(324.4,330,25);J(329,.3);zip(331,29.8,362,10,2.4);J(345,.12);egg(346.6,19.9);
 G(365,382,7);walker(376,7,367,378);J(371.6);
 // The switches again, as a staircase.
 lights(378.6,412);
 J(380.8,.3);blue(384,388.8,8.6);J(387.8,.3);red(391,395.8,10.4);J(394.8,.3);blue(398,402.8,12.2);J(401.8,.3);red(405,409.8,14);
 J(408.8,.2);wok(412.8,14.8);wok(416,15.6);T(414.4);egg(418.6,20.8);wok(420.6,18.4);wok(423.8,19.2);T(422.2);
 G(426.2,470,19);
 s.finish=U(427);s.bellFoot=-U(19);
 return s;
});
