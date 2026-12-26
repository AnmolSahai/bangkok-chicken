// Kitchen Showdown. The head chef's own kitchen, everything ten times too
// big and most of it switched on. He is at the end of it, and he is cross.
//   The Pantry    belts that hurry the bird along, cleavers for steps
//   The Stove     burners to jump, a belt that runs the wrong way, a kettle
//   The Sink      plates that go under, taps on a timer, a rail of ladles
//   The Pass      five rounds with the chef, then up the wedding cake
level('Kitchen Showdown',k=>{
 const {U,G,B,P,lucky,cloth,planks,steam,chef,walker,spike,wok,post,egg,coins,J,T,act,raft,zip,pool,rocket,jet,jar,belt,slam,flame,showdown,slide,ramp,swing,dog,lantern}=k;
 const s={flags:[]};
 // ---- 1. The Pantry ----
 act(0);
 G(-20,18,0);J(7);chef(9.1,0);J(12.6);chef(14.7,0);
 belt(18,42,0,140);J(24,.12);for(const x of [25.4,26.4])lucky(x,2.95);J(32.6,.25);spike(35.2,0);
 J(41.2,.16);G(44.6,60,1);J(47.4);walker(53.6,1,46,58);
 J(59,.15);slam(61.8,65.8,1.8,-12,10,'cleaver');J(65,.25);slam(68.4,72.4,3,-12,10,'cleaver');J(71.6,.25);slam(75,79,4.2,-12,10,'cleaver');J(78.3,0.22);
 G(81.6,128,5);J(86);chef(88.1,5);T(87);egg(90.8,11);
 // ---- 2. The Stove ----
 act(94);
 flame(100.4,102.2,5,1.4,1.8,1,.1);J(98.9,0.33);flame(107.2,109,5,1.4,1.8,1,.1);J(105.7,0.33);chef(114,5);J(111.9);flame(122.2,124.6,5,1.4,1.8,1,.1);J(120.7,0.4);
 s.flags.push({x:U(112.4),y:-U(5)});
 // This belt runs the other way: every jump on it comes up short.
 belt(128,152,5,-110);J(131);chef(132.6,5);J(137.2,.25);spike(139.4,5);J(144.4,.35);flame(146,147.6,5,1.3,1.8,1,.1);
 G(152,164,5);J(156);walker(161,5,154,163);
 // The kettle whistles, and up it goes.
 J(162.8,3.4);jet(164.8,168.4,-3,14,2.4,1.5,.5);jet(173,176.6,-3,18,2.4,1.5,.5);egg(178,18.6);
 // ---- 3. The Sink ----
 act(180);pool(180,262,5);
 G(183,196,9);J(187);chef(189.1,9);
 J(195,.12);raft(198,202.4,8.6,1.6);J(201.4,.12);raft(204.4,208.8,8.6,1.6);J(208.1,0.15);raft(210.8,215.2,8.6,1.6);
 J(214.6,0.25);swing(220.8,225.4,9.6,9,.45,2.6,0,'ladle');J(227.6,.25);egg(229.8,14.9);swing(234.8,239.4,10.6,9,.45,2.6,0,'ladle');J(241.6,.25);
 G(245.4,262,11.4);J(249.6);dog(256.4,11.4,9);
 // ---- 4. The Pass ----
 act(260);s.flags.push({x:U(259.6),y:-U(11.4)});
 // Five rounds. Every third time he comes over the top: stay down for that.
 J(261.2,.1);showdown(263,278,11,438);for(let i=0;i<5;i++)J('boss',.2);
 // The wedding cake, one tier at a time.
 J(451.4,.15);G(454,466,11);jar(464.6,11.9);jar(470,15.6);
 P(474.4,480,17.6);egg(477.4,18.9);J(479,0.25);P(482,488,19.4);egg(489,23.2);J(487.2,0.28);
 G(491,530,21);s.finish=U(494);s.bellFoot=-U(21);
 return s;
});
