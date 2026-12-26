// Canal Dash. Nothing here stays still. Boats go down, crocodiles come up,
// and one ferry takes the bird along for the ride.
//   Floating Market   sinking boats, crocodiles for stepping stones, a ferry
//   Stilt Village     an awning up to the roofs, then a zip line over the water
//   Storm Docks       containers on cranes, a climb between the stacks
//   River Mouth       all of it on open water, and a last line up to the bell
level('Canal Dash',k=>{
 const {U,G,B,P,lucky,cloth,planks,steam,chef,walker,spike,wok,post,pool,egg,coins,J,T,act,raft,lift,ride,zip,dog,croc,crow}=k;
 const s={flags:[]};pool(-60,600,-3);
 // ---- 1. Floating Market ----
 act(0);
 G(-20,20,0);J(8.4);chef(10.5,0);
 J(19.2,.1);raft(21.4,26.6,0);J(25.8,.12);raft(28.6,33.8,0);J(33,.12);raft(35.8,41,0);J(40.2,.3);
 G(43.6,60,0);J(46.6);B(48.4,50.4,1,0);J(54,.12);for(const x of [55.4,56.4])lucky(x,2.95);
 J(59.2,.16);croc(63,-.2,6.5);croc(66.5,-.2,7);croc(70,-.2,7);G(73,85,0);
 J(76.4);chef(78.6,0);
 // The ferry. It keeps pace, so everything ahead comes to the bird.
 J(84.2,.08);ride(86.5,95,-.2,128);
 J(91.6);crow(101,1.1,120,11);
 coins(98,102,1.2);J(104,.4);egg(107,4.4);
 crow(125,1.1,120,15);J(114.6);
 J(134.8,.25);
 // ---- 2. Stilt Village ----
 act(122);
 G(138.6,152,1);P(141,147,5.4);coins(141.6,146.4,6);J(141.4);chef(143.6,1);
 cloth(147.4,150.4,2,true);T(146);
 G(152,162,6);J(154);chef(156.2,6);
 // The line runs down over the water. Hop off it for the egg, and back on.
 J(161,.3);zip(163.4,10.6,192,3.6);J(174,.12);egg(176,8.7);
 raft(176,181,0,.5);raft(184,189,0,.5);coins(177,180.4,.7);
 G(193.4,212,1);walker(206,1,196,210);J(201.6);dog(219,1,14);
 J(210.6,.2);post(214.6,.6);post(218.1,.6);T(217.4);G(222.4,236,1);
 // ---- 3. Storm Docks ----
 act(228);s.flags.push({x:U(230),y:-U(1)});
 J(234.6,.2);lift(238.4,243.6,1.2,-1.8,4.2);J(242.6,.25);lift(246.8,252,2.7,-1.8,4.2);J(251,.25);lift(255.2,260.4,4.2,-1.8,4.2);J(259.6,.25);
 G(263.6,284,6);J(268);B(269.8,271.8,7,6);spike(275.4,6);J(273.6,.2);
 chef(281.3,6);J(278.4,.1);T(280);B(277.8,279.8,25,10.7,'tower');G(284,302,21);
 for(let i=0;i<4;i++)J('wall',.12);
 J(289.2);chef(291.4,21);J(296.4,.12);lucky(297.8,23.95);lucky(298.8,23.95);
 // ---- 4. River Mouth ----
 act(296);
 // All that height, spent in one long line.
 J(301,.2);zip(303,25,336,3.6,1.6);J(318,.12);egg(319.4,14.9);
 G(338,352,0);s.flags.push({x:U(341),y:0});spike(346.4,0);J(344.4,.2);
 J(351,.12);raft(353.6,358.6,0);J(357.4,.16);croc(361.2,-.2,6.5);T(359.6);egg(364,5.4);raft(365.8,371,0);
 J(370.5,.2);wok(374.4,.3);wok(377.7,1);T(376);G(383,392,1);J(385);chef(387,1);
 J(391,.1);ride(393,401.6,.6,436);crow(406,1.9,120,10);J(397.4);
 wok(412,2.4);J(408.4,.2);T(410);egg(414.6,8.6);wok(427.4,2.2);J(424.2,.2);
 // The last line runs uphill.
 J(443.4,.35);zip(445,5.4,470,17,.6);
 wok(473.7,14.2);wok(476.7,14.9);T(474.8);
 G(479.4,520,15);
 s.finish=U(480.2);s.bellFoot=-U(15);
 return s;
});
