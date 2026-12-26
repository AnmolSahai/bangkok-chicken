// Jungle Climb. The one that goes up. Monkeys, cables and wind, from the forest
// floor to temples in the sky.
//   Khao Yai Jungle    monkeys to time, planks, a long cable through the trees
//   Erawan Falls       wind up the falls, stones that drop, a double climb
//   Tiger Cave Temple  a thousand steps, with everyone coming down them
//   Doi Inthanon       islands, and sky lanterns for stepping stones
level('Jungle Climb',k=>{
 const {U,G,B,P,lucky,cloth,planks,steam,chef,walker,spike,wok,post,egg,coins,J,T,act,raft,lift,ride,zip,dog,croc,crow,monkey,lantern}=k;
 const s={flags:[]};
 // ---- 1. Khao Yai Jungle ----
 act(0);
 G(-20,34,0);
 monkey(13,0,2.6,1.1);J(8);
 P(17,24,3.6);P(26.5,33,7);J(15.4,.45);coins(18,23,4.3);J(23.6,.45);egg(29.4,8.2);
 monkey(23,0,2.4,1);coins(21,31,.7);
 J(32.6,.14);G(37.6,52,2);J(41);monkey(43.4,2,0);J(48.4);B(50,52,3,2);
 planks(52,7,3);J(62.2,.2);planks(66.2,5,3);G(74,108,3);
 J(77);chef(79.1,3);monkey(82.7,3,1.6,1);T(81);
 cloth(91,94,4,true);J(89);T(90);P(95,104,9.6);
 // The long cable. Two crows are using it as well.
 J(103,.3);zip(105.2,14.8,138,7,2.2);J(117,.12);egg(118.5,11.2);crow(150,8.4,120,30);
 // The forest floor, for anyone who misses it.
 coins(97,106,3.8);P(110.6,117,3.4);P(120,126.4,3.8);monkey(124,3.8,1.6,1);P(129.6,136.4,3.6);coins(111.4,116.4,4.1);coins(130.4,135.4,4.3);
 // ---- 2. Erawan Falls ----
 act(128);
 G(140,154,4);J(145);chef(147.2,4);
 J(153.2,3.4);steam(157.5,161.5,-4,11.5);P(159.6,166,3.6);coins(161,165.4,4.3);P(169.6,176.4,5.6);coins(170.6,176,6.3);steam(169,173,-2,15);egg(173.4,15.6);
 G(178,186,9);J(181);monkey(183.3,9,2,1);planks(186,6,9);J(194.8,.2);G(198.6,214,9);
 // Up between the rocks, twice.
 J(208.4,.15);chef(211.6,9);T(210);B(207.9,210,30,13.7,'tower');G(214,223.4,23);
 for(let i=0;i<4;i++)J('wall',.12);
 B(217.4,219.4,42,27.8,'tower');G(223.4,240,33.6);J(220.1,.3);
 for(let i=0;i<3;i++)J('wall',.12);
 // ---- 3. Tiger Cave Temple ----
 act(222);s.flags.push({x:U(229),y:-U(33.6)});
 J(233.3,.08);monkey(235.7,33.6,1.6,1);
 for(let i=0;i<8;i++)G(240+i*2.4,242.4+i*2.4,34.6+i);
 J(241.5,.3);spike(243.7,35.6);J(248.8,.3);spike(251,38.6);
 G(259.2,274,42.6);walker(270,42.6,262,273);J(265.7);
 // Cable cars, going up.
 J(273.2,.1);lift(275.6,281,42.4,-2.2,4.4,'gondola');J(280.2,.25);lift(284.4,289.8,44.4,-2.2,4.4,'gondola');J(289.2,.25);
 G(293,310,47);J(297,.12);for(const x of [298.4,299.4])lucky(x,49.95);dog(306.8,47,9);J(301,.12);
 // ---- 4. Doi Inthanon ----
 act(300);
 J(309.2,.2);lantern(313.2,46.8);lantern(316.8,47.2);T(315);lantern(322.5,47.6);egg(319.6,53.2);G(326.4,336,47);
 J(330);crow(345,48.2,120,18);
 J(335.2,4.6);steam(339.6,343.6,40,55);steam(351,355,42,59);steam(362.6,366.6,44,62);egg(356,59.2);
 G(371,386,55);s.flags.push({x:U(374),y:-U(55)});
 J(378);monkey(380.2,55,1.6,1);J(384.6,.2);
 // Lanterns drifting up, and the bell above the clouds.
 let x=388.4,h=55.2;
 for(const [k,long] of [0,1,0,1,1,0,1].entries()){lantern(x,h);if(long)T(x-1.8);x+=long?4.5:3.2;h+=long?2.8:.7}
 x-=4.5;h-=2.8;G(x+2.4,x+44,h);
 s.finish=U(x+3.2);s.bellFoot=-U(h);
 return s;
});
