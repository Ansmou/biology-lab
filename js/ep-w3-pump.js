/* Biology, World 3 "The Amazing Body", chapter 3: The Pump (8+). Toy: The Two Loops (canvas). Clue 3 of "The Case of the Puffed-Out Team": hearts
   that train get stronger. Charter line 3: "Train the heart: be active every day."
   Numbers the toy and the story share (pretend): 80 beats a minute at rest, 130 while skipping. The picture shows the heart as if it faces you, so the
   heart's right side is on the picture's left. Blood is dark red with less oxygen, never blue. */
(function(){
PL.word({id:'artery',w:'artery',say:'AR-tuh-ree',room:'3.3',mean:'A tube that carries blood away from the heart.',ex:'You can feel the pulse of an artery at your wrist.',root:'From a Greek word, arteria. For more than one, say arteries.',formal:'An artery is a blood vessel that carries blood away from the heart.'});
PL.word({id:'vein',w:'vein',say:'VAYN',room:'3.3',mean:'A tube that brings blood back to the heart.',ex:'The blood came back from the legs in a vein.',root:'From a Latin word, vena, which means a blood tube.',formal:'A vein is a blood vessel that carries blood towards the heart.'});
PL.word({id:'circulation',w:'circulation',say:'sur-kyuh-LAY-shun',room:'3.3',mean:'The trip of the blood, round and round the body, pumped by the heart.',ex:'Skipping gets your circulation going faster.',root:'From a Latin word, circulus, which means a ring or a circle.',formal:'The circulatory system is a system of blood vessels with a pump, the heart, that moves blood round the body.'});

NEXT.concept({id:'heart-pump',name:'A pump with two loops',world:'w3',room:'3.3',sum:'The heart is a muscle that pumps blood. Its right side sends blood to the lungs, and its left side sends it round the body. Blood carries food and oxygen to the cells and takes waste away.',dinner:'Blood has been called a bus. What gets on, what gets off, and where?',home:'With a grown-up, find your pulse with two fingers on the inside of your wrist. Count for one minute sitting down. Do star jumps for one minute, then count again straight away.'});
NEXT.concept({id:'heart-vessels',name:'Arteries away, veins back',world:'w3',room:'3.3',sum:'Arteries carry blood away from the heart and veins bring it back. Blood is red all the way round, and darker red when it has less oxygen. The heart beats faster in exercise.',dinner:'Which way does the blood go in an artery, and which way in a vein?',home:'Make a fist and squeeze it once a second. How long can you go on? Your heart does this all day and all night.'});

NEXT.misc({id:'heart-blueblood',c:'heart-vessels',kid:'Blood is red all the way round. With less oxygen in it, it is a darker red. Blue is just for drawings.',parent:'Your child may think blood in veins is blue, because books colour it blue.',talk:'Ask: why do you think books use two colours? What colour is a drop of blood on a scratch?'});
NEXT.misc({id:'heart-arteryback',c:'heart-vessels',kid:'A for artery, A for away. Arteries carry blood away from the heart, and veins bring it back.',parent:'Your child may swap arteries and veins.',talk:'Ask: which word starts with the same letter as "away"?'});
NEXT.misc({id:'heart-sidesswap',c:'heart-pump',kid:'The heart’s right side sends blood to the lungs. Its left side sends blood round the body.',parent:'Your child may swap the jobs of the two sides of the heart.',talk:'Ask: which side has the longer trip to push for, the one to the lungs or the one to the toes?'});
NEXT.misc({id:'heart-slowexercise',c:'heart-vessels',kid:'Put a hand on your chest after a run. The heart beats faster, to send more food and oxygen to the muscles.',parent:'Your child may think the heart slows down to save energy in exercise.',talk:'Ask: which needs more food and oxygen, a sitting leg or a running leg? How can the heart help?'});
NEXT.misc({id:'heart-oneloop',c:'heart-pump',kid:'It is easy to picture one big loop. There are two: heart to lungs and back, then heart to body and back.',parent:'Your child may think blood goes round once and misses the heart between the lungs and the body.',talk:'Ask: after the lungs, where does the blood go before it sets off for the toes?'});
NEXT.misc({id:'heart-oxygenonly',c:'heart-pump',kid:'Oxygen is one part of the load. Blood carries food to the cells too, and takes waste away.',parent:'Your child may think blood carries oxygen and nothing else.',talk:'Ask: where did the tiny bits of food go after the small intestine? Who carries them?'});

NEXT.episode({
  id:'w3-pump',title:'The Pump',world:'w3',room:'3.3',age:'8+',
  concepts:['heart-pump','heart-vessels'],words:['artery','vein','circulation'],
  scene:'pitch',guest:'shabnam',
  hook:[
    {who:'narrator',say:'Late afternoon on the football pitch. The Hawks are skipping with ropes. Rafi has somehow tied his to the goalpost.'},
    {who:'shabnam',face:'cheer',say:'Good evening, Hawks! PEEEP! Oh dear. Sorry. That whistle is louder than I am. Now, who asked if blood has a bus?'},
    {who:'rafi',face:'cheer',say:'Me! And Dr Idris says it has a pump. Where? Can I see it?'},
    {who:'shabnam',face:'happy',say:'You cannot see it, but you can hear it. I will hold the end on your shirt. Now listen.'},
    {who:'rafi',face:'wow',say:'Lub-dub. Lub-dub. Is that ME? I have a drummer in there!'},
    {who:'kachu',face:'think',say:'Kachu’s heart... is also... a bit late.'},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'It has been going since before breakfast, and nobody told it to. What is the heart doing in there? And what does it do when we skip?'}
  ],
  predict:{q:'You skip with a rope for two whole minutes. What does your heart do?',c:'heart-vessels',truth:'faster',opts:[
    {k:'faster',label:'Beats faster',icon:'<svg viewBox="0 0 100 100"><path d="M50 82 L20 50 Q8 32 24 22 Q40 14 50 34 Q60 14 76 22 Q92 32 80 50Z" fill="#e2574c" stroke="#a8322a" stroke-width="4"/><path d="M4 30 q-3 14 2 26 M96 30 q3 14 -2 26" stroke="#e2574c" stroke-width="4" fill="none" stroke-linecap="round"/></svg>'},
    {k:'slower',label:'Beats slower, to save energy',icon:'<svg viewBox="0 0 100 100"><path d="M50 82 L20 50 Q8 32 24 22 Q40 14 50 34 Q60 14 76 22 Q92 32 80 50Z" fill="#c98a86" stroke="#8a4a46" stroke-width="4"/><text x="50" y="58" font-size="20" font-weight="700" text-anchor="middle" fill="#fff">zzz</text></svg>',m:'heart-slowexercise'}]},
  toyTip:'Press Start pumping and follow one drop of blood all the way round. Then switch on Skipping.',
  toy:function(api){
    var S=api.state,INK='#17395c',GREY='#46647f',PI=Math.PI,BR='#e5383b',DK='#7a1f2b';
    var REST=80,SKIP=130;
    /* the blood's path: from the body, up into the heart's right side, up to the lungs, across, down into the left side, down to the body, across */
    var P=[[92,296],[92,214],[132,196],[132,146],[92,116],[92,44],[238,44],[238,116],[198,146],[198,196],[238,214],[238,296],[92,296]];
    var L=[0],i;for(i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
    var TOT=L[P.length-1],N=24,LUNG=(L[5]+L[6])/2,BODY=(L[11]+L[12])/2;
    S.pos=0;S.on=false;S.skip=false;S.names=true;S.ph=0;S.beats=0;S.said=false;S.t=0;
    api.button('Start pumping ▶',function(){S.on=true;S.beats=0;S.said=false;api.say('Small blue dots are oxygen, picked up at the lungs. Small yellow dots are food. The blood drops both off in the body.');},'go big');
    api.toggle('Skipping',function(on){S.skip=on;api.say(on?'Skipping: '+SKIP+' beats a minute. The muscles need more food and oxygen, so the heart speeds up.':'Resting: '+REST+' beats a minute.');});
    api.toggle('Hide the names',function(on){S.names=!on;});
    api.onTick(function(dt){
      dt=clamp(dt,.001,.1);S.t+=dt;if(!S.on)return;
      var r=(S.skip?SKIP:REST)/60,b0=Math.floor(S.ph);S.ph+=dt*r;
      if(Math.floor(S.ph)>b0)S.beats++;
      var k=S.ph%1;S.pos=(S.pos+dt*r*(k<.45?.15:.045))%1;
      if(S.beats>=8&&!S.said){S.said=true;api.ran({rest:REST,skip:SKIP});api.say('Heart to lungs and back, then heart to body and back: two loops. '+(S.skip?'Skipping makes it '+SKIP+' beats a minute.':'Now try it with Skipping on.'));}
    });
    function at(u){var d=(u%1)*TOT,j=1;while(j<P.length-1&&L[j]<d)j++;var f=(d-L[j-1])/(L[j]-L[j-1]);return [P[j-1][0]+(P[j][0]-P[j-1][0])*f,P[j-1][1]+(P[j][1]-P[j-1][1])*f,d];}
    function bright(d){return d>LUNG&&d<BODY;}
    function path(a,b,w,col){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(P[a][0],P[a][1]);for(var j=a+1;j<=b;j++)ctx.lineTo(P[j][0],P[j][1]);ctx.stroke();}
    api.onDraw(function(){
      var j,q,k=S.ph%1,sq=S.on&&k<.3?Math.sin(k/.3*PI)*.09:0;
      ctx.fillStyle='#f6ecd6';ctx.fillRect(0,0,520,340);
      /* lungs and body */
      rr2(58,14,214,58,24);ctx.fillStyle='#f7c6d2';ctx.fill();ctx.strokeStyle='#d98a9c';ctx.lineWidth=3;ctx.stroke();
      rr2(58,268,214,56,16);ctx.fillStyle='#d7e6c4';ctx.fill();ctx.strokeStyle='#8fae74';ctx.lineWidth=3;ctx.stroke();
      path(0,12,20,'#fffaf0');path(0,12,16,'#f2c4c0');
      /* the heart, facing you */
      ctx.save();ctx.translate(165,171);ctx.scale(1-sq,1-sq);
      ctx.beginPath();ctx.moveTo(0,50);ctx.bezierCurveTo(-74,8,-62,-52,-26,-46);ctx.bezierCurveTo(-8,-44,0,-32,0,-26);ctx.bezierCurveTo(0,-32,8,-44,26,-46);ctx.bezierCurveTo(62,-52,74,8,0,50);ctx.closePath();
      ctx.fillStyle='#e8867e';ctx.fill();ctx.strokeStyle='#a8322a';ctx.lineWidth=4;ctx.stroke();line2(0,-26,0,48,'#a8322a',4);ctx.restore();
      for(j=0;j<N;j++){q=at(S.pos+j/N);circ(q[0],q[1],6.5,bright(q[2])?BR:DK,'#fff',1.5);}
      /* food and oxygen dropped off at the body, oxygen picked up at the lungs */
      if(S.on){for(j=0;j<4;j++){var a=(S.t*.7+j*.25)%1;ctx.globalAlpha=1-a;circ(118+j*32,286-a*12,3.5,j%2?'#f2b134':'#4a9fe0');circ(118+j*32,62-a*14,3.5,'#4a9fe0');ctx.globalAlpha=1;}}
      txt('lungs',165,32,18,INK,'center');txt('body',165,319,18,INK,'center');
      txt('heart’s',46,166,17,GREY,'center');txt('right side',46,186,17,GREY,'center');txt('heart’s',286,166,17,GREY,'center');txt('left side',286,186,17,GREY,'center');
      if(S.names){txt('artery',80,102,17,'#a2371f','right');txt('vein',252,102,17,'#a2371f','left');txt('vein',80,244,17,'#a2371f','right');txt('artery',252,244,17,'#a2371f','left');
        txt('away ↑',80,122,17,GREY,'right');txt('↓ back',252,122,17,GREY,'left');txt('back ↑',80,264,17,GREY,'right');txt('↓ away',252,264,17,GREY,'left');}
      /* pulse timer */
      panel(338,12,174,140,'#fffaf0','#cdb98c');
      txt('Pulse Timer',425,38,18,INK,'center');txt(String(S.skip?SKIP:REST),425,88,44,'#e2574c','center');
      txt('beats a minute',425,114,17,GREY,'center');txt(S.skip?'skipping':'resting',425,140,18,INK,'center');
      panel(338,162,174,122,'#fffaf0','#cdb98c');
      circ(356,182,7,BR);txt('lots of oxygen',370,188,17,INK,'left');circ(356,208,7,DK);txt('less oxygen',370,214,17,INK,'left');
      txt('Books draw this',425,244,17,GREY,'center');txt('blue. It is dark red.',425,266,17,GREY,'center');
      txt('pretend numbers',425,322,17,'#8a7a5a','center','700');
    });
  },
  reveal:[
    {who:'shabnam',face:'happy',scene:'pitch',say:function(E){return E.pred==='slower'?'You said slower, to save energy. It is the other way round, Hawk. Busy muscles need more, so the heart speeds up.':'You said faster. Quite right, Hawk! Busy muscles need more, so the heart speeds up.';}},
    {who:'shabnam',face:'happy',say:'Your heart is a muscle, about as big as your own fist. It has four rooms inside. When it squeezes, it pushes blood out into tubes.'},
    {who:'idris',face:'think',say:'A tube that carries blood away from the heart is an {{artery}}. A tube that brings it back is a {{vein}}.'},
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},say:'A for artery, A for away. I shall never mix them up again.'},
    {who:'shabnam',face:'think',say:'The heart is really two pumps, side by side. Its right side sends blood to the lungs, to pick up oxygen. Its left side sends that blood round the body.'},
    {who:'shabnam',face:'happy',say:'Two loops, round and round, all day and all night. We call it the {{circulation}}.'},
    {who:'idris',face:'happy',say:'On its way round the body, blood drops off food and oxygen for the cells. It takes waste away too.'},
    {who:'rafi',face:'cheer',say:'So blood IS a bus! A bus with snacks!'},
    {who:'inaya',face:'think',say:'In my book, the blood in some of the tubes is blue.'},
    {who:'shabnam',face:'smug',say:'That is just for drawings. Blood is red all the way round. When it has less oxygen in it, it is a dark red.'},
    {who:'shabnam',face:'happy',say:'Blood is full of cells. Red blood cells carry the oxygen. White blood cells fight germs. We will meet those another day.'},
    {who:'shabnam',face:'happy',say:'Now find your pulse. Two fingers, on the inside of your wrist. Each little bump is one heartbeat.'},
    {who:'rafi',face:'think',say:'One, two, three, samosa, five...'},
    {who:'narrator',say:'Dr Idris pats all his pockets for his lens. Kachu walks up with the cord in her mouth. She has walked all the way from the bench.'},
    {who:'kachu',face:'cheer',say:'Kachu... is fast... today.'},
    {who:'shabnam',face:'cheer',say:'A heart that trains gets stronger, and it pushes out more blood with each beat. So here is line 3 of the charter: "Train the heart: be active every day."'},
    {who:'shabnam',face:'smug',say:'The heart pumps blood out in arteries and back in veins, and it goes faster when we exercise.'}
  ],
  why:[
    {q:'But WHY does the blood need two loops?',a:'In the first loop, blood picks up oxygen in the lungs. Then the heart gives it a new push for the long trip round the body.'},
    {q:'But WHY do some veins look blue through the skin?',a:'The blood inside them is dark red. Skin changes the light that comes back to your eyes, so the tubes look blue from outside.'},
    {q:'Does the heart ever have a rest?',a:'It has a tiny rest between one beat and the next. But it goes on beating day and night, even while you sleep.'}
  ],
  turn:[
    {type:'teach',c:'heart-pump',q:'Kachu asks: "What is a heart for?" What do you tell her?',opts:[{t:'It pumps oxygen round the body, and nothing else',m:'heart-oxygenonly'},{t:'It pushes blood once round, lungs and body in one go',m:'heart-oneloop'},'It pumps blood that carries food and oxygen about'],a:2,hint:'What does the "bus" drop off, and how many loops does it make?',why:'The heart pumps blood. The blood brings food and oxygen to the cells and takes waste away, in two loops.'},
    {type:'fill',c:'heart-vessels',q:'The tubes that bring blood back to the heart are called ___.',bank:['veins',{t:'arteries',m:'heart-arteryback'},'lungs'],a:'veins',hint:'Remember the trick: A is for "away".',why:'Veins bring blood back to the heart. Arteries carry it away.',uses:['vein']},
    {c:'heart-vessels',q:'Blood on its way back from the legs has less oxygen in it. What colour is it?',opts:[{t:'Blue, as in books',m:'heart-blueblood'},'Red, but darker','Clear, like water'],a:1,hint:'What did Nurse Shabnam say about the drawings?',why:'Blood is red all the way round. With less oxygen in it, it is a darker red.'},
    {c:'heart-pump',q:'Which side of the heart sends blood to the lungs?',opts:['The heart’s right side',{t:'The heart’s left side',m:'heart-sidesswap'},{t:'Neither: blood skips the lungs',m:'heart-oneloop'}],a:0,hint:'The other side has the longer trip, all the way to the toes.',why:'The right side sends blood to the lungs to pick up oxygen. The left side sends it round the body.'},
    {c:'heart-pump',q:'Blood passes a busy leg muscle. What does it drop off there?',opts:[{t:'Oxygen, and nothing else',m:'heart-oxygenonly'},'Food and oxygen, for the cells','Waste, for the muscle to keep'],a:1,hint:'Where did the tiny bits of food go, after the small intestine?',why:'Blood brings both food and oxygen to the cells. It takes their waste away.'},
    {type:'num',hard:true,c:'heart-vessels',q:'You count 20 beats in 15 seconds. A minute is four lots of 15 seconds. How many beats is that in one minute?',a:80,unit:'beats',min:0,max:160,step:10,hint:'Add up four lots of 20.',why:'20 + 20 + 20 + 20 = 80 beats in a minute.'},
    {transfer:true,c:'heart-vessels',q:'A girl on a bicycle rides from a flat road up a steep hill. What happens to her pulse?',opts:[{t:'It slows down, to save energy for the hill',m:'heart-slowexercise'},'It stays the same until she gets off','It speeds up, as her legs are working harder'],a:2,hint:'What do hard-working muscles need more of?',why:'Her leg muscles need more food and oxygen, so her heart beats faster. She can feel that in her pulse.'}
  ],
  more:[
    {c:'heart-vessels',q:'Blood runs down an artery to your foot. How does it get back to your heart?',opts:['It goes back in the veins',{t:'It turns round in the same artery',m:'heart-arteryback'},'It stays there until you run'],a:0,why:'Arteries take blood away from the heart. Veins bring it home again.'},
    {c:'heart-vessels',q:'A boy’s pulse is 85 beats a minute on the sofa. He plays chase for five minutes. Which pulse fits now?',opts:[{t:'60 beats a minute',m:'heart-slowexercise'},'125 beats a minute','85 beats a minute'],a:1,why:'Playing chase makes his muscles work hard, so his heart beats faster. 125 is the only number that has gone up.'},
    {c:'heart-pump',q:'Blood has just picked up oxygen in the lungs. Where does it go next?',opts:[{t:'Straight to the toes',m:'heart-oneloop'},{t:'Into the heart’s right side',m:'heart-sidesswap'},'Back to the heart'],a:2,why:'Blood goes back to the heart first, into its left side. Then it gets a push for the trip round the body.'},
    {type:'fill',c:'heart-pump',q:'The heart is made of ___, and it squeezes to push the blood along.',bank:['bone','muscle','fat'],a:'muscle',why:'The heart is a strong muscle. It squeezes, rests for a moment and squeezes again, all through your life.'}
  ],
  recall:[
    {c:'digest-journey',q:'You finish a bowl of noodles. Where will most of the useful bits pass into your blood?',opts:[{t:'In the stomach',m:'digest-stomachall'},'In the small intestine',{t:'In the large intestine',m:'digest-largeabsorb'}],a:1,hint:'It is the long, folded part of the food tunnel.',why:'The small intestine is long and folded, with lots of wall. Most of the tiny bits pass into the blood there.'},
    {c:'digest-enzyme',q:'An enzyme in the stomach has just cut up a bit of egg. What happens to the enzyme?',opts:['It can go on and cut up more egg',{t:'It is used up, like a burnt match',m:'digest-usedup'},{t:'It eats the egg and grows bigger',m:'digest-enzymealive'}],a:0,hint:'Think of a good pair of scissors.',why:'Enzymes are not used up by their work, and they are not alive. One enzyme can do the same job again and again.'},
    {c:'diet-balance',q:'A poster says: "Never eat any fat." What is true about fat?',opts:[{t:'The poster is right: no fat is best',m:'diet-fatnone'},{t:'Eat just fat, as it stores energy',m:'diet-onefood'},'The body needs some, but not a lot'],a:2,hint:'What two jobs does fat do in the body?',why:'Fat stores energy and helps to keep us warm. We need some of it, as part of a mix.'}
  ],
  gadget:{id:'pulse-timer',name:'Pulse Timer',line:'Two fingers on the wrist, one minute, and your heart tells you how hard it worked.'},
  next:{beats:[
    {who:'shabnam',face:'cheer',scene:'pitch',say:'PEEEP! Practice match tomorrow, Hawks. It is Friday! Bring your lungs!'},
    {who:'rafi',face:'smug',say:'I always bring my lungs.'},
    {who:'inaya',face:'think',say:'Nurse Shabnam? Why does the changing room smell of smoke on Fridays?'},
    {who:'shabnam',face:'think',say:'Does it? Hmm. Write that down, Inaya.'}
  ],teaser:'Breathing In, Breathing Out'}
});
})();
