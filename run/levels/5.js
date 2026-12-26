// Palace Parade. The last one, with a bit of everything, and the head chef
// turning up three times to be jumped on.
//   Grand Palace   ghost dancers who take two, and the first meeting
//   Lotus Garden   lily pads, fountains and crocodiles, by moonlight
//   Naga Parade    along the back of a naga, with rockets to ride
//   Golden Hall    everything at once, then the last meeting and the bell
level('Palace Parade',k=>{
 const {U,G,B,P,lucky,cloth,planks,steam,chef,walker,spike,wok,post,egg,coins,J,T,act,raft,lift,ride,zip,red,blue,lights,naga,rocket,dog,croc,crow,monkey,lantern,lion,boss,charger,float,pool}=k;
 const s={flags:[]};
 // ---- 1. Grand Palace ----
 act(0);
 G(-20,36,0);
 J(8);lion(11.2,0);J(16.6,.12);for(const x of [18,19])lucky(x,2.95);
 J(23.6);chef(25.8,0);spike(29.2,0);T(24.4);
 J(34.6,.22);G(38.6,64,1);J(41.6);walker(47.6,1,40,52);J(50.4,.45);P(53,61,4.8);egg(56,6);chef(58.6,4.8);J(56.6);
 J(63,.2);post(66.8,.6);post(70.3,.6);T(69);G(75,102,1);
 J(78,.1);lion(82,1);J(92.2,.25);charger(100,1);
 // ---- 2. Lotus Garden ----
 act(98);pool(100,204,-2.6);
 J(101.2,.12);raft(103.8,108.4,.4,1.4);J(107.4,.12);raft(110.2,114.8,.4,1.4);J(113.8,.12);raft(116.6,121.2,.4,1.4);
 J(119.6,3.5);raft(125,130,0,1.2);raft(132.4,137.4,0,1.2);raft(140,144.6,.4,1.2);coins(126,129,.8);steam(123.6,127.6,-2.6,9);steam(135.6,139.6,-2.6,12);egg(140.2,12.8);
 G(146,161,1);s.flags.push({x:U(149),y:-U(1)});spike(153.4,1);J(151.6,.2);
 J(160.2,.14);croc(163.6,-.2,6.5);croc(167.1,-.2,7);T(165.4);croc(172.7,-.2,7);raft(175.6,180,0,2);J(179,.25);
 // ---- 3. Naga Parade ----
 act(180);
 G(182.6,196,1);J(187.6,.1);lion(192,1);
 naga(196,223,1,.7);wok(204,3.4);wok(207.5,3.6);J(200.4,.25);coins(210,220,2.8);
 G(223,234,1);rocket(230,1.8);
 // Up among the lanterns, and down on another one.
 lantern(236.3,11);lantern(239.8,11.4);T(238);lantern(245.5,11.8);egg(242.6,17.2);naga(246.6,273,9.6,1);
 // A lower way round, with an awning back up to the naga.
 P(236.6,246,4.4,'gantry');cloth(242.4,245.4,5.4,true);coins(237.4,241.6,5.1);
 J(259,.3);boss(263,11,{fly:1,hp:1});
 P(273,284,9.6,'gantry');rocket(280.4,10.4);J(284.6,3.9);P(289,295,14.5,'gantry');P(298.6,305,10.5,'gantry');coins(289.6,294.4,15.2);coins(299.4,304.4,11.2);
 egg(299.4,17.4);G(310.4,332,9);
 // ---- 4. Golden Hall ----
 act(304);s.flags.push({x:U(315),y:-U(9)});
 J(322);chef(324.1,9);spike(327.6,9);J(325.8,.25);
 // His float. He charges, and every hit makes him quicker.
 J(331.2,.1);float(333,348,8.8,412);for(let i=0;i<3;i++)J('boss',.2);
 J(426,.15);G(429.4,448,9);J(433,.1);lion(437.4,9);
 cloth(443,446,10,true);J(441);T(442);
 wok(449.2,13.4);wok(452.7,14);T(451);egg(455.3,19.4);wok(457.6,15.8);T(456.4);
 P(462,469,17,'gantry');rocket(466.4,17.8);
 G(470.2,515,20.5);
 s.finish=U(471.6);s.bellFoot=-U(20.5);
 return s;
});
