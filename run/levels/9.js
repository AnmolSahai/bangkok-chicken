// Sky Tower. A hundred floors, mostly by the outside.
//   The Lobby        express lifts, and floors of glass that will not last
//   The Scaffold     hooks and beams swinging from the cranes
//   The Cloud Line   window cleaners' lifts, wind, and a very long way down
//   The Spire        all of it, faster, to the bell at the very top
level('Sky Tower',k=>{
 const {U,G,B,P,lucky,cloth,planks,steam,chef,walker,spike,wok,post,egg,coins,J,T,act,lift,zip,red,blue,lights,swing,elevator,glass,crow,dog,belt,jar,lantern}=k;
 const s={flags:[]};
 // ---- 1. The Lobby ----
 act(0);
 G(-20,20,0);J(7);chef(9.1,0);J(13,.12);for(const x of [14.4,15.4])lucky(x,2.95);
 // Step in, and wait. Or do not wait.
 elevator(20,25,0,12);G(25,48,12);coins(20.8,24,3,1.4);coins(20.8,24,8,1.4);
 J(30);chef(32.1,12);J(35.9);walker(42,12,34,46);
 J(47,.1);glass(49.6,6,12);J(61.1,0.17);glass(64.2,5,12.6);egg(66.4,15.3);J(65);J(73.4,.2);
 G(77,93.6,13);J(81);chef(83.1,13);J(88,.2);spike(90.3,13);
 // ---- 2. The Scaffold ----
 act(88);
 J(92.6,.2);swing(99.2,103.4,13.6,9,.45,2.6,0,'hook');J(105.6,.25);egg(107.8,18.2);swing(112.8,117.4,14.6,9,.45,2.6,0,'hook');J(119.6,.25);
 G(123.4,142,15.4);J(128);chef(130.1,15.4);J(133.4);walker(139.6,15.4,131,141);
 elevator(142,147,15.4,14);coins(142.8,146,19,1.4);coins(142.8,146,24,1.4);
 // ---- 3. The Cloud Line ----
 act(146);
 G(147,163,29.4);s.flags.push({x:U(150),y:-U(29.4)});J(154);chef(156.1,29.4);
 J(162,.1);lift(164.4,169.6,29.2,-2,4.2,'cradle');J(168.8,0.29);lift(172.8,178,31,-2,4.2,'cradle');J(177.3,0.28);
 G(181.2,198,33.4);J(186);dog(193,33.4,9);J(190);
 J(197,3.5);steam(201.6,205.6,20,42);steam(213.6,217.6,20,45);egg(218.2,45.6);
 G(223.4,240,36);J(228);crow(238,37.6,130,16);
 J(239,.3);zip(241.2,40.6,268,31,1.6);J(252,.12);egg(253.4,36.2);
 G(271,290,27.6);J(275.4);chef(277.5,27.6);J(281.6,.24);spike(284.2,27.6);
 // ---- 4. The Spire ----
 act(282);
 J(289,.1);glass(291.6,6,27.6);J(302.8,.18);G(306,311,28);
 elevator(311,316,28,16);coins(311.8,315,33,1.4);coins(311.8,315,38,1.4);
 G(316,332,44);s.flags.push({x:U(319),y:-U(44)});J(323);chef(325.1,44);
 J(331.3,0.23);swing(337.8,342.4,44.6,9,.45,2.6,0,'hook');J(344.6,.25);glass(348.4,4,45.6);J(355.7,0.27);
 wok(359.4,46);wok(362.6,46.8);T(361);egg(365.2,52);wok(367.1,49.6);T(365.6);
 G(370.2,420,50.4);s.finish=U(371.6);s.bellFoot=-U(50.4);
 return s;
});
