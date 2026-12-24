/* Biology, World 3 "The Amazing Body", chapter 6: Messages in a Flash (8+). Toy: Reaction Ruler (canvas). Clue 6 of "The Case of the Puffed-Out Team":
   a late night makes messages slow. Charter line 6: "Sleep well before a match."
   `hormone` means adrenaline and nothing else in this app (Family standard).
   Falling-ruler rule: time = square root of (2 x distance / 9.8): 10 cm 0.14 s, 15 cm 0.17 s, 20 cm 0.20 s, 30 cm 0.25 s. No question depends on the
   child's own catch: they use the fixed panels (pretend): Rafi slept well 15 cm = 0.17 s, Rafi after a late night 30 cm = 0.25 s. */
(function(){
PL.word({id:'nerve',w:'nerve',say:'NURV',room:'3.6',mean:'A bundle of long, thin cells that carries fast electrical messages between the brain and the rest of the body.',ex:'A nerve carried the message from Rafi’s eye to his brain.',root:'From a Latin word, nervus, which means a sinew: the tough cord that joins a muscle to a bone.',formal:'Nerves are bundles of neurones that carry electrical impulses between the central nervous system and the rest of the body.'});
PL.word({id:'reflex',w:'reflex',say:'REE-fleks',room:'3.6',mean:'A fast action that your body does by itself, before you think about it.',ex:'Blinking when something flies at your eye is a reflex.',root:'From a Latin word, reflexus, which means bent back.',formal:'A reflex action is an automatic and rapid response to a stimulus, which helps to protect the body.'});
PL.word({id:'hormone',w:'hormone',say:'HOR-mohn',room:'3.6',mean:'A message that travels in the blood. It is slower than a nerve message, and its effect lasts longer.',ex:'Adrenaline is the hormone that makes your heart race before a penalty kick.',root:'From a Greek word, horman, which means to set in motion.',formal:'A hormone is a chemical substance, produced by a gland and carried by the blood, which alters the activity of one or more target organs.'});

NEXT.concept({id:'nerve-messages',name:'Nerves: the fast messages',world:'w3',room:'3.6',sum:'Eyes, ears, nose, tongue and skin send messages along nerves to the brain, and the brain sends messages to the muscles. It is very fast, and good sleep keeps it quick. A hormone is a slower message, in the blood.',dinner:'A ball is flying towards you. Which parts of your body pass the message on, one after another?',home:'Ask a grown-up to drop a ruler between your finger and thumb. How soon can you catch it? Try five times.'});
NEXT.concept({id:'nerve-reflex',name:'Reflexes: no thinking needed',world:'w3',room:'3.6',sum:'A reflex is a fast action that happens before you think, such as blinking or pulling your hand off something hot. Reflexes help to protect the body.',dinner:'Can you stop yourself from blinking when somebody claps near your face? Why not?',home:'Look in a mirror in a dim room, then switch on the light. Watch the black dot in your eye shrink. That is a reflex too.'});

NEXT.misc({id:'nerve-slowpost',c:'nerve-messages',kid:'Nerve messages are very fast. One can get from your toe to your brain in a tiny part of a second.',parent:'Your child may picture messages that creep slowly through the body.',talk:'Ask: when you stub your toe, how long is it before you know about it?'});
NEXT.misc({id:'nerve-reflexthink',c:'nerve-reflex',kid:'In a reflex, your body moves first, and the thinking comes after. That is why it is so quick.',parent:'Your child may think every movement is decided by the brain first.',talk:'Ask: when you touch something hot, do you decide to move your hand, or has it moved already?'});
NEXT.misc({id:'nerve-hormonenerve',c:'nerve-messages',kid:'It is easy to mix up the two kinds of message. Nerve messages race along nerves, and hormones travel in the blood.',parent:'Your child may mix up nerves, reflexes and hormones.',talk:'Ask: which one is quicker, and which one goes round in the blood?'});
NEXT.misc({id:'nerve-longerfaster',c:'nerve-messages',kid:'Catch the ruler sooner and it has not fallen far. So a small number of centimetres means a quick catch.',parent:'Your child may read a bigger distance on the ruler as a faster catch.',talk:'Ask: if you waited longer before you caught it, would the ruler fall further or less far?'});
NEXT.misc({id:'nerve-sleepno',c:'nerve-messages',kid:'A tired brain passes messages on more slowly. After a good sleep, reactions are quicker.',parent:'Your child may think sleep makes no difference to how fast we react.',talk:'Ask: when are you better at catching a ball, after a good sleep or after a late night?'});
NEXT.misc({id:'nerve-musclesdecide',c:'nerve-messages',kid:'Muscles do as they are told. The message to move comes to them along a nerve.',parent:'Your child may think muscles decide to move by themselves.',talk:'Ask: who tells your hand to wave? How does the hand find out?'});

NEXT.episode({
  id:'w3-messages',title:'Messages in a Flash',world:'w3',room:'3.6',age:'8+',
  concepts:['nerve-messages','nerve-reflex'],words:['nerve','reflex','hormone'],
  scene:'pitch',
  hook:[
    {who:'narrator',say:'Next evening on the pitch. Rafi stands in goal with his gloves on. He is yawning so widely that a moth thinks about moving in.'},
    {who:'inaya',face:'cheer',say:'Ready, Rafi? Here comes an easy one!'},
    {who:'rafi',face:'worry',say:'Got it! ...Oh. No. It has gone in. It went in quite a while ago.'},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'That is six easy ones. You saw the ball. You wanted to catch it. But your hands were late.'},
    {who:'kachu',face:'happy',say:'Kachu... likes... late.'},
    {who:'idris',face:'think',say:'Your eyes saw the ball, but your hands had to catch it. So a message had to get from one to the other. And I have a ruler that can measure how long it takes.'},
    {who:'rafi',face:'think',say:'How does "BALL COMING!" get from my eyes to my hands? And why was it so slow?'}
  ],
  predict:{q:'Dr Idris drops a ruler and Rafi catches it. When will the ruler fall further before he catches it?',c:'nerve-messages',truth:'late',opts:[
    {k:'late',label:'After a very late night',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#2b3a5a"/><circle cx="66" cy="34" r="18" fill="#f4f1d8"/><circle cx="58" cy="30" r="16" fill="#2b3a5a"/><rect x="26" y="26" width="14" height="60" rx="2" fill="#f2d27a"/></svg>'},
    {k:'slept',label:'After a good, long sleep',icon:'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="#cfeaf7"/><circle cx="66" cy="34" r="16" fill="#ffd34d"/><rect x="26" y="14" width="14" height="60" rx="2" fill="#f2d27a"/></svg>',m:'nerve-sleepno'}]},
  toyTip:'Press Drop, then tap the picture to catch the ruler. Watch how far it falls. Try the knee tap too.',
  toy:function(api){
    var S=api.state,INK='#17395c',GREY='#46647f',PI=Math.PI;
    /* the ruler is drawn 4.9 pixels to a centimetre. Its 0 starts between the fingers, so the mark at the fingers is the distance fallen.
       It is 100 cm long (0.45 s to fall past). A 40 cm ruler is gone in 0.29 s, which hardly leaves a child time to see it and tap. */
    var MAX=100,PX=4.9,FY=230;
    S.view='ruler';S.st='ready';S.wait=0;S.fall=0;S.cm=0;S.last=null;S.t=0;S.kn=0;S.show=0;S.ran=false;S.due=0;S.best=null;
    function tOf(cm){return Math.sqrt(2*cm/100/9.8);}
    function f2(v){return v.toFixed(2);}
    api.button('Drop! ▶',function(){S.view='ruler';S.st='wait';S.wait=.9+Math.random()*1.4;S.fall=0;S.cm=0;S.last=null;api.say('Watch the ruler... Tap the picture as soon as it falls!');},'go big');
    api.button('Knee tap',function(){S.view='knee';S.kn=.0001;S.st='ready';api.say('Tap, kick! The leg kicks before the brain has thought about it. That is a reflex.');});
    api.toggle('Show the table',function(on){S.show=on?1:0;if(on&&S.view==='knee')S.view='ruler';});
    /* every end of a drop (caught, too soon, missed) says so, and the first one opens the way on 1.6 s later, whatever is tapped next */
    function end(st,msg){S.st=st;if(!S.ran&&!(S.due>0))S.due=1.6;api.say(msg);}
    function caught(){
      var c=Math.round(S.cm);
      if(c<5){end('early','A lucky guess! Even the quickest people need longer than that. Press Drop to try again.');return;}
      S.last=c;if(S.best===null||c<S.best)S.best=c;
      end('done','You caught it at '+c+' cm. That took about '+f2(tOf(c))+' seconds. A screen is not a real ruler, so just try to beat your own best.');
    }
    api.onPointer({down:function(){
      if(S.view!=='ruler')return;
      if(S.st==='wait'){end('early','Too soon! Wait until it falls. Press Drop to try again.');return;}
      if(S.st==='fall')caught();
    }});
    api.onTick(function(dt){
      dt=clamp(dt,.001,.1);S.t+=dt;
      if(S.st==='wait'){S.wait-=dt;if(S.wait<=0){S.st='fall';S.fall=0;}}
      else if(S.st==='fall'){S.fall+=dt;S.cm=Math.min(MAX,.5*9.8*S.fall*S.fall*100);if(S.cm>=MAX)end('missed','Slippery ruler! Press Drop and try again. Then look at Rafi’s two catches.');}
      if(S.due>0){S.due-=dt;if(S.due<=0){S.ran=true;api.ran({rested:15,tired:30});}}
      if(S.view==='knee'&&S.kn>0)S.kn=Math.min(1,S.kn+dt/2.2);
    });
    function ruler(){
      var z=FY+S.cm*PX,i,yy;
      ctx.fillStyle='#f6ecd6';ctx.fillRect(0,0,520,340);
      /* the hand that drops */
      rr2(66,4,64,24,10);ctx.fillStyle='#a0663e';ctx.fill();
      ctx.save();ctx.beginPath();ctx.rect(0,0,230,302);ctx.clip();
      rr2(78,z-MAX*PX-6,40,MAX*PX+10,4);ctx.fillStyle='#f2d27a';ctx.fill();ctx.strokeStyle='#b78a1a';ctx.lineWidth=3;ctx.stroke();
      for(i=0;i<=MAX;i++){yy=z-i*PX;if(yy>-4&&yy<344)line2(78,yy,78+(i%10===0?18:i%5===0?13:7),yy,'#6b4a2a',i%10===0?2.4:1.2);}
      for(i=0;i<10;i++){yy=z-i*10*PX;if(yy>-14&&yy<350)txt(String(i*10),101,yy+(i===0?-2:6),17,'#6b4a2a','left');}
      ctx.restore();
      /* the hand that catches */
      var cl=S.st==='done'?0:9;rr2(48-cl,FY-13,34,26,10);ctx.fillStyle='#c68a5a';ctx.fill();ctx.strokeStyle='#8a5a34';ctx.lineWidth=2;ctx.stroke();rr2(114+cl,FY-13,34,26,10);ctx.fillStyle='#c68a5a';ctx.fill();ctx.stroke();
      panel(8,301,180,33,'#fffaf0','#cdb98c');
      txt(S.st==='ready'?'press Drop':S.st==='wait'?'wait for it...':S.st==='fall'?'TAP!':S.st==='early'?'too soon!':S.st==='missed'?'missed it!':'caught at '+S.last+' cm',98,324,19,S.st==='fall'?'#a2371f':INK,'center');
      if(S.show){
        panel(222,10,290,160,'#fffaf0','#cdb98c');txt('ruler fell',298,36,17,GREY,'center');txt('time to catch',430,36,17,GREY,'center');
        [10,15,20,30].forEach(function(c,k){txt(c+' cm',298,66+k*27,19,INK,'center');txt(f2(tOf(c))+' seconds',430,66+k*27,19,INK,'center');});
      }else{
        panel(222,10,290,160,'#fffaf0','#cdb98c');txt('Your catch',367,38,19,INK,'center');
        txt(S.last===null?'? cm':S.last+' cm',367,88,38,'#2e6ea8','center');
        txt(S.last===null?'':'about '+f2(tOf(S.last))+' seconds',367,118,18,GREY,'center');
        txt(S.best===null?'less far = quicker':'your best: '+S.best+' cm',367,152,18,'#2f6a35','center');
      }
      panel(222,180,290,62,'#e6f3fb','#8fb8d0');circ(246,211,13,'#ffd34d','#c9912f',2);txt('Rafi, slept well',268,205,18,INK,'left');txt('15 cm = '+f2(tOf(15))+' seconds',268,230,18,INK,'left');
      panel(222,250,290,62,'#e2e0f2','#8a86b8');circ(246,281,13,'#f4f1d8','#8a86b8',2);circ(241,278,11,'#e2e0f2');txt('Rafi, late night',268,275,18,INK,'left');txt('30 cm = '+f2(tOf(30))+' seconds',268,300,18,INK,'left');
      txt('Rafi’s catches: pretend numbers',367,332,17,'#8a7a5a','center','700');
    }
    function knee(){
      var u=S.kn,hit=clamp(u/.22,0,1),kick=u>.24?Math.sin(clamp((u-.24)/.4,0,1)*PI):0,a=PI/2-kick*.85,kx=250,ky=150;
      ctx.fillStyle='#f6ecd6';ctx.fillRect(0,0,520,340);ctx.fillStyle='#8a5a34';ctx.fillRect(40,176,150,16);ctx.fillRect(56,192,14,110);ctx.fillRect(160,192,14,110);
      ctx.lineCap='round';ctx.strokeStyle='#2b3a67';ctx.lineWidth=46;ctx.beginPath();ctx.moveTo(70,ky);ctx.lineTo(kx,ky);ctx.stroke();
      ctx.beginPath();ctx.moveTo(kx,ky);ctx.lineTo(kx+Math.cos(a)*112,ky+Math.sin(a)*112);ctx.stroke();
      ctx.save();ctx.translate(kx+Math.cos(a)*130,ky+Math.sin(a)*130);ctx.rotate(a-PI/2);rr2(-20,-6,58,26,10);ctx.fillStyle='#2a9d8f';ctx.fill();ctx.restore();
      ctx.save();ctx.translate(kx+84-hit*28,ky-62+hit*56-(u>.24?34:0));ctx.rotate(-.7);ctx.fillStyle='#a8683a';ctx.fillRect(-6,0,12,-70);rr2(-20,-6,40,22,7);ctx.fillStyle='#e2574c';ctx.fill();ctx.restore();
      /* the short path: knee, spinal cord, leg */
      if(u>.2){var p=clamp((u-.2)/.14,0,1);line2(kx-8,ky-14,96,ky-44,'#f2a03a',4,[8,6]);circ(kx-8+(96-kx+8)*p,ky-14-30*p,8,'#ffd34d','#c9912f',2);}
      circ(92,ky-46,13,'#f7c6d2','#c95a6e',3);txt('spinal cord',92,ky-68,17,GREY,'center');
      txt('Knee tap',424,34,24,INK,'center');txt('the message goes',424,64,17,GREY,'center');txt('to the spinal cord',424,86,17,GREY,'center');txt('and straight back',424,108,17,GREY,'center');
      txt(u>.24?'KICK!':'...',446,276,26,'#a2371f','center');txt('no thinking:',446,302,18,INK,'center');txt('a reflex',446,324,18,INK,'center');
    }
    api.onDraw(function(){if(S.view==='knee')knee();else ruler();});
  },
  reveal:[
    {who:'inaya',face:'happy',scene:'pitch',say:function(E){return E.pred==='slept'?'You said after a good sleep. It is the other way round. After a late night, Rafi’s ruler fell 30 cm. After a good sleep, it fell just 15.':'You said after a late night. Yes! Tired, Rafi’s ruler fell 30 cm. After a good sleep, it fell just 15.';}},
    {who:'idris',face:'happy',say:'Your eyes, ears, nose, tongue and skin notice things. They send messages along {{nerve|nerves}}: bundles of long, thin cells that work a bit like wires.'},
    {who:'idris',face:'think',say:'The message races to the brain. The brain decides, "Catch!" Then a new message races down other nerves to the muscles in your hand.'},
    {who:'rafi',face:'cheer',say:'Eyes, brain, hands. Eyes, brain, hands. Eyes, brain, SAMOSA.'},
    {who:'inaya',face:'happy',holds:{inaya:'sketchbook'},say:'Sleep helps the brain to pass messages on quickly. That is why Rafi’s hands were late today. He was half asleep.'},
    {who:'idris',face:'happy',say:'Some actions are quicker still, because the thinking is left out. You blink. You snatch your hand from a hot pan. That is a {{reflex}}.'},
    {who:'narrator',say:'To show them, Dr Idris taps just below his own knee. His leg kicks out by itself, and knocks over his cup of tea.'},
    {who:'idris',face:'smug',say:'It was cold anyway. The message went to my spinal cord, inside my backbone, and straight back to the leg. My brain found out afterwards.'},
    {who:'rafi',face:'think',say:'Before a penalty kick, my heart goes boom, boom, boom. Is that a reflex?'},
    {who:'idris',face:'think',say:'That is a different kind of message: a {{hormone}}. It travels in the blood. This one is called adrenaline. It is slower than a nerve message, but it lasts longer.'},
    {who:'inaya',face:'smug',say:'A bee has nerves too. Apis melodica, if you please.'},
    {who:'idris',face:'happy',say:'Apis mellifera, Inaya. Though a musical bee would be lovely.'},
    {who:'narrator',say:'A ball rolls past Kachu, very slowly. In a flash, her head pops into her shell.'},
    {who:'kachu',face:'smug',say:'Kachu... has... reflexes.'},
    {who:'rafi',face:'cheer',say:'The fastest thing Kachu has ever done! And here is line 6 of the charter: "Sleep well before a match."'},
    {who:'inaya',face:'smug',say:'Nerves carry messages super fast, and reflexes protect us before we even think.'}
  ],
  why:[
    {q:'But WHY do reflexes leave out the thinking?',a:'Thinking takes time. If your hand is on something hot, every moment counts. A reflex moves your hand first, and you feel the "ouch" after that.'},
    {q:'But WHY does the black dot in my eye change size?',a:'The dot is a hole that lets light in. In bright light it shrinks, and in the dark it opens wide. That is a reflex, so it happens by itself.'},
    {q:'Are nerves really wires?',a:'They work a bit like wires, because their messages are electrical. But nerves are made of living cells, not metal.'}
  ],
  turn:[
    {type:'fill',c:'nerve-reflex',q:'You blink when a fly zooms at your eye, before you think about it. That fast action is called a ___.',bank:[{t:'hormone',m:'nerve-hormonenerve'},'reflex',{t:'decision',m:'nerve-reflexthink'}],a:'reflex',hint:'The knee kick was one of these too.',why:'A reflex is a fast action that happens without thinking. Blinking protects your eyes.',uses:['reflex']},
    {c:'nerve-messages',q:'How do messages travel along your nerves?',opts:['Very fast, a bit like signals in a wire',{t:'Slowly, a bit like letters in the post',m:'nerve-slowpost'},{t:'Round and round, carried in the blood',m:'nerve-hormonenerve'}],a:0,hint:'Think how soon you know about it when you stub your toe.',why:'Nerve messages are electrical and very fast. Messages carried in the blood are hormones, and they are slower.'},
    {c:'nerve-messages',q:'Two friends try the ruler test. One catches it at 10 cm, and the other at 30 cm. Which catch was quicker?',opts:[{t:'The 30 cm one, as 30 is more than 10',m:'nerve-longerfaster'},'They were both just as quick','The 10 cm one, as it fell less far'],a:2,hint:'If you wait longer, does the ruler fall further?',why:'The ruler falls until somebody catches it. Less far means less time, so 10 cm is the quicker catch.'},
    {c:'nerve-messages',q:'You decide to wave to a friend. How does your hand find out?',opts:[{t:'The muscles in the hand decide on their own',m:'nerve-musclesdecide'},'The brain sends a message along nerves','The bones push the hand up and down'],a:1,hint:'Who decides, and what carries the message?',why:'Your brain decides to wave. It sends a message along nerves to the muscles, and the muscles move your hand.'},
    {type:'teach',c:'nerve-reflex',q:'Kachu found a note on the clinic door: "Something hot? Your hand will pull away before you think." Is the note right?',opts:[{t:'No: you have to decide to move your hand first',m:'nerve-reflexthink'},{t:'No: your muscles would wait for a hormone',m:'nerve-hormonenerve'},'Yes: it is a reflex, so thinking comes later'],a:2,hint:'What did Dr Idris’s leg do before his brain found out?',why:'Pulling away from something hot is a reflex. The hand moves first, and you think about it afterwards.'},
    {type:'num',hard:true,c:'nerve-messages',q:'After a good sleep, Rafi’s ruler fell 15 cm. After a late night, it fell 30 cm. How many times as far is that?',a:2,unit:'times',min:0,max:10,step:1,hint:'How many 15s fit into 30?',why:'15 + 15 = 30, so it fell 2 times as far. The tired catch took longer, so the ruler had more time to fall.'},
    {transfer:true,c:'nerve-messages',q:'A girl has a swimming race and a tennis match tomorrow. She wants to be quick. What will help most tonight?',opts:['A good, long sleep before both of them',{t:'Staying up late, as sleep changes nothing',m:'nerve-sleepno'},'Sitting still, to save up her messages'],a:0,hint:'When were Rafi’s catches quicker?',why:'After a good sleep, the brain passes messages on more quickly. That helps at the start of a race, and with catching a ball too.'}
  ],
  more:[
    {c:'nerve-reflex',q:'Which of these is a reflex?',opts:[{t:'Choosing a book to read',m:'nerve-reflexthink'},'Writing your own name','Sneezing at some pepper'],a:2,why:'A sneeze happens by itself when something tickles your nose. Choosing and writing both need thinking.'},
    {c:'nerve-reflex',q:'Why are reflexes useful?',opts:[{t:'They give you more time to think',m:'nerve-reflexthink'},'They protect the body very quickly','They help your bones to grow long'],a:1,why:'Reflexes leave out the thinking, so they are very quick. They help to keep eyes, hands and lungs safe.'},
    {c:'nerve-messages',q:'A bell rings, and you turn your head. Which part noticed the bell first?',opts:['Your ears, which sent a message on',{t:'Your neck, which turned by itself',m:'nerve-musclesdecide'},'Your brain, which hears with no help'],a:0,why:'Ears notice sound and send a message along nerves to the brain. Then the brain tells the neck muscles to turn.'},
    {type:'fill',c:'nerve-messages',q:'Before a race, adrenaline makes your heart beat faster. It travels in the blood, so it is a ___.',bank:[{t:'nerve',m:'nerve-hormonenerve'},{t:'reflex',m:'nerve-hormonenerve'},'hormone'],a:'hormone',why:'A hormone is a message carried by the blood. It is slower than a nerve message, and its effect lasts longer.'}
  ],
  recall:[
    {c:'resp-cells',q:'Which of these is the best way to say what respiration is?',opts:[{t:'Taking big breaths of fresh air',m:'resp-breathing'},'Getting energy out of food in cells',{t:'What the lungs do when you run',m:'resp-lungsonly'}],a:1,hint:'It is not the delivery van. It is the cooking.',why:'Respiration happens inside living cells. It releases energy from food, usually with the help of oxygen.'},
    {c:'resp-recipe',q:'A dancer has lots of energy after a bowl of rice. Where was that energy before she used it?',opts:['Stored in the food that she ate',{t:'Nowhere: her cells had to make it',m:'resp-energymade'},{t:'In the oxygen that cells give out',m:'resp-oxygenout'}],a:0,hint:'Think of a parcel, and what is inside it.',why:'The energy was in the rice. Her cells released it by respiration.'},
    {c:'lung-exchange',q:'Limewater goes cloudy when plenty of carbon dioxide goes through it. Whose bubbles turn it cloudy?',opts:[{t:'A pump’s, blowing in some room air',m:'lung-co2kept'},'Neither one, as air never changes','A person’s, blowing out a breath'],a:2,hint:'Which air has been inside a body, picking up waste?',why:'Breathed-out air has about a hundred times more carbon dioxide than room air, so it turns limewater cloudy.'}
  ],
  gadget:{id:'reaction-ruler',name:'Reaction Ruler',line:'The less it falls, the quicker the message got there.'},
  next:{beats:[
    {who:'narrator',scene:'pitch',say:'Nurse Shabnam hurries across the pitch with her clipboard.'},
    {who:'shabnam',face:'worry',say:'Three Hawks have missed practice. They are at home with sore throats. And look what I found by the bench: one water bottle, for eleven mouths!'},
    {who:'inaya',face:'think',say:'Eleven mouths... Is it germs?'},
    {who:'rafi',face:'worry',say:'I had a sip. Twice.'}
  ],teaser:'Germs and Defenders'}
});
})();
