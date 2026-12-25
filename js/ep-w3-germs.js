/* Biology, World 3 "The Amazing Body", chapter 7: Germs and Defenders (8+). Toy: Four Gates (canvas). Clue 7 of "The Case of the Puffed-Out Team":
   one water bottle for eleven mouths. Charter line 7: "One water bottle each, washed." Cartoon germs are funny, never scary; nobody is shown ill; a
   vaccine is a plaster on an arm and nothing closer.
   Numbers the toy and the story share (pretend): 12 germs, 3 at each gate; no defence lets 3 in; nose, stomach acid and plaster let 1 in; soap lets 0
   in. So all off = 12 in, all four on = 3 in. White blood cells catch them in 6 days, or in 2 days after a vaccine. */
(function(){
PL.word({id:'pathogen',w:'pathogen',say:'PATH-uh-jun',room:'3.7',mean:'A germ that causes illness.',ex:'Soap washes pathogens off your hands.',root:'From two Greek words: pathos, suffering, and a word for "making".',formal:'A pathogen is an organism that causes disease.'});
PL.word({id:'bacteria',w:'bacteria',say:'bak-TEER-ee-uh',room:'3.7',mean:'Tiny living things, each made of one cell with no nucleus. Some cause illness, but most do no harm, and many help us.',ex:'You need a microscope to see bacteria.',root:'From a Greek word, bakterion, which means a little rod. For just one, say bacterium.',formal:'Bacteria are single-celled organisms (prokaryotes) that have no nucleus.'});
PL.word({id:'vaccine',w:'vaccine',say:'VAK-seen',room:'3.7',mean:'A medicine that teaches your white blood cells to know a germ before they ever meet the real one.',ex:'After the vaccine, Rafi had a plaster on his arm and a biscuit in his hand.',root:'From a Latin word, vacca, a cow. The first vaccine used a mild cow illness to protect people from a worse one.',formal:'A vaccine contains weakened or dead pathogens, or parts of them, which cause the body to make antibodies and memory cells.'});

NEXT.concept({id:'germ-spread',name:'How germs get about',world:'w3',room:'3.7',sum:'Pathogens are germs that cause illness. They spread by touch, in coughs and sneezes, on shared things, in dirty food and water, and on some animals. Most bacteria do no harm, and many help us.',dinner:'How many ways could a germ get from one person to another in this room?',home:'Wash your hands with soap while you sing a song that lasts 20 seconds. Do the backs, the thumbs and between the fingers.'});
NEXT.concept({id:'germ-defence',name:'The body’s defenders',world:'w3',room:'3.7',sum:'Skin, nose hairs, mucus and stomach acid help to keep germs out. White blood cells fight the ones that get in. Clean hands, clean water and vaccines help them.',dinner:'Which defenders does your body have, from the outside to the inside?',home:'Draw a castle for your body. Put in the walls (skin), the traps (nose hairs and mucus), the moat (stomach acid) and the guards (white blood cells).'});

NEXT.misc({id:'germ-allbad',c:'germ-spread',kid:'Most bacteria do us no harm. Some turn milk into yoghurt, and some live in your gut and help you.',parent:'Your child may think all bacteria are harmful.',talk:'Ask: what turns fresh milk into yoghurt? Does yoghurt make us ill?'});
NEXT.misc({id:'germ-quickrinse',c:'germ-defence',kid:'A quick rinse leaves lots of germs behind. Soap and 20 seconds of rubbing wash most of them off.',parent:'Your child may think a splash of water is enough.',talk:'Ask: if your hands are oily, does a quick splash clean them? What does soap do?'});
NEXT.misc({id:'germ-vaccinesick',c:'germ-defence',kid:'It is easy to think a vaccine gives you the illness. Most hold a weakened or dead germ, or a harmless part of one, for the body to practise on.',parent:'Your child may think a vaccine makes you ill so that you get better.',talk:'Ask: why does a team play a practice match before the real one?'});
NEXT.misc({id:'germ-sharebottle',c:'germ-spread',kid:'People can pass on a germ before they feel ill. That is why each Hawk needs a bottle.',parent:'Your child may think sharing is safe if the other person looks well.',talk:'Ask: can you tell by looking whether somebody has a germ?'});
NEXT.misc({id:'germ-seeable',c:'germ-spread',kid:'Germs are far too small to see. Hands that look clean can still have lots of them.',parent:'Your child may think germs are visible, or that clean-looking means germ-free.',talk:'Ask: how do scientists see bacteria? Could you see them on a spoon?'});
NEXT.misc({id:'germ-bactnucleus',c:'germ-spread',kid:'Your cells have a nucleus. A bacterium is one small cell without a nucleus.',parent:'Your child may think bacteria are built just like our own cells.',talk:'Ask: what is the control room of your cells called? Do bacteria have one?'});

NEXT.episode({
  id:'w3-germs',title:'Germs and Defenders',world:'w3',room:'3.7',age:'8+',
  concepts:['germ-spread','germ-defence'],words:['pathogen','bacteria','vaccine'],
  scene:'clinic',guest:'shabnam',
  hook:[
    {who:'narrator',say:'Next day, at the clinic. One water bottle stands alone in the middle of the table. Nobody wants to sit next to it.'},
    {who:'rafi',face:'worry',say:'Are there germs in there? Are they bugs? Do they have legs? Shall I fetch my net?'},
    {who:'shabnam',face:'smug',say:'Put the net down, Hawk. In this clinic, a bug is an insect. Most sore throats come from germs, and germs are far too small for a net.'},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'Three Hawks have sore throats. And eleven of us drank from that bottle.'},
    {who:'shabnam',face:'happy',say:'The three are at home, resting and telling each other jokes on the phone. They will be fine.'},
    {who:'kachu',face:'smug',say:'Kachu... has own dish. Kachu... does not... share.'},
    {who:'idris',face:'think',say:'Very wise. So here is our puzzle. How did a germ get from one throat to the next?'},
    {who:'inaya',face:'think',say:'And when a germ gets in, who fights back?'}
  ],
  predict:{q:'Rafi rinses his hands with plain water for two seconds. Are the germs gone?',c:'germ-defence',truth:'no',opts:[
    {k:'no',label:'No: he needs soap and more time',icon:'<svg viewBox="0 0 100 100"><rect x="18" y="50" width="54" height="32" rx="10" fill="#8fd0f5" stroke="#4a8fc4" stroke-width="4"/><g fill="#e8f6ff" stroke="#8fb8d0" stroke-width="2"><circle cx="34" cy="36" r="9"/><circle cx="54" cy="28" r="12"/><circle cx="74" cy="42" r="8"/><circle cx="82" cy="24" r="6"/></g></svg>'},
    {k:'yes',label:'Yes: water washes them away',icon:'<svg viewBox="0 0 100 100"><path d="M20 26 H56 Q68 26 68 40 V48" fill="none" stroke="#8e9aa6" stroke-width="12"/><path d="M68 56 q-10 16 0 26 q10 -10 0 -26z" fill="#4a9fe0"/></svg>',m:'germ-quickrinse'}]},
  toyTip:'Press Germs arrive with everything off. Then switch the defenders on, one at a time, and send the germs again.',
  toy:function(api){
    var S=api.state,INK='#17395c',GREY='#46647f',PI=Math.PI;
    /* gates: hand, nose, mouth, cut finger. x, y = the gate; sx, sy = where its germs start */
    var G=[{k:'soap',x:70,y:208,sx:-16,sy:120,let:0},{k:'nose',x:172,y:82,sx:60,sy:-16,let:1},{k:'acid',x:172,y:108,sx:290,sy:-16,let:1},{k:'plaster',x:274,y:208,sx:360,sy:130,let:1}];
    var COL=['#7fbf4a','#b98ac9','#f29a4a','#5fb8c4'];
    S.def={soap:false,nose:false,acid:false,plaster:false};S.vac=false;S.p=-1;S.t=0;S.inn=null;S.days=null;S.ready=false;
    function letIn(g){return S.def[g.k]?g.let:3;}
    function total(){var n=0;G.forEach(function(g){n+=letIn(g);});return n;}
    api.button('Germs arrive! ▶',function(){S.p=0;S.inn=0;S.days=null;S.run={vac:S.vac,lets:G.map(letIn),tot:total()};api.say('Twelve cartoon germs, three for each gate. Who gets in?');},'go big');
    [['Soap, 20 seconds','soap'],['Nose hairs and mucus','nose'],['Stomach acid','acid'],['Plaster on the cut','plaster']].forEach(function(q){
      api.toggle(q[0],function(on){S.def[q[1]]=on;S.p=-1;S.inn=null;S.days=null;api.say(q[0]+': '+(on?'on':'off')+'. Now press Germs arrive.');});});
    api.toggle('Vaccine',function(on){S.vac=on;S.p=-1;S.inn=null;S.days=null;api.say(on?'The white blood cells have had a practice match. They know this germ now.':'The white blood cells have not met this germ yet.');});
    var A=2.6;   /* seconds of the arrival; the catching takes 5 s (6 pretend days) or 1.7 s (2 pretend days) */
    api.onTick(function(dt){
      dt=clamp(dt,.001,.1);S.t+=dt;if(S.p<0||!S.run)return;
      var c=S.run.vac?1.7:5,q=S.p;S.p=Math.min(A+c,S.p+dt);S.inn=S.p>=A?S.run.tot:null;
      if(S.p>=A)S.days=Math.round((S.p-A)/c*(S.run.vac?2:6));
      if(q<A+c&&S.p>=A+c){api.ran({allOff:12,allOn:3,slow:6,fast:2});api.say(S.run.tot+' got in. White blood cells caught them in '+(S.run.vac?2:6)+' days.'+(S.run.tot===12?' Now switch some defenders on.':S.run.vac?' That practice match helped!':''));}
    });
    function germ(x,y,r,col,sad){var i,a;ctx.strokeStyle=col;ctx.lineWidth=3;ctx.lineCap='round';for(i=0;i<8;i++){a=i*PI/4+S.t;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r*.8,y+Math.sin(a)*r*.8);ctx.lineTo(x+Math.cos(a)*r*1.4,y+Math.sin(a)*r*1.4);ctx.stroke();}
      circ(x,y,r,col);circ(x-r*.35,y-r*.2,r*.24,'#fff');circ(x+r*.35,y-r*.2,r*.24,'#fff');circ(x-r*.3,y-r*.2,r*.11,'#2b1d16');circ(x+r*.4,y-r*.2,r*.11,'#2b1d16');
      ctx.strokeStyle='#2b1d16';ctx.lineWidth=1.8;ctx.beginPath();if(sad)ctx.arc(x,y+r*.62,r*.3,PI*1.15,PI*1.85);else ctx.arc(x,y+r*.15,r*.38,.15*PI,.85*PI);ctx.stroke();}
    function wbc(x,y,r){ctx.beginPath();for(var i=0;i<=18;i++){var a=i/18*PI*2,rr=r*(1+.13*Math.sin(a*4+S.t*3));ctx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}ctx.closePath();ctx.fillStyle='rgba(255,255,255,.95)';ctx.fill();ctx.strokeStyle='#8a7ab8';ctx.lineWidth=2.5;ctx.stroke();circ(x-r*.3,y-r*.1,2.4,'#4a3a6a');circ(x+r*.3,y-r*.1,2.4,'#4a3a6a');ctx.beginPath();ctx.arc(x,y+r*.12,r*.28,.1*PI,.9*PI);ctx.stroke();}
    function hawk(){
      ctx.lineCap='round';ctx.strokeStyle='#2f8f4a';ctx.lineWidth=30;ctx.beginPath();ctx.moveTo(132,160);ctx.lineTo(86,196);ctx.moveTo(212,160);ctx.lineTo(258,196);ctx.stroke();
      ctx.strokeStyle='#f4f1e8';ctx.lineWidth=34;ctx.beginPath();ctx.moveTo(152,288);ctx.lineTo(148,334);ctx.moveTo(192,288);ctx.lineTo(196,334);ctx.stroke();
      rr2(118,140,108,152,30);ctx.fillStyle='#2f8f4a';ctx.fill();
      circ(72,208,17,'#c68a5a');circ(272,208,17,'#c68a5a');circ(172,84,48,'#c68a5a');
      ctx.fillStyle='#1d1a18';ctx.beginPath();ctx.arc(172,74,49,PI,0);ctx.quadraticCurveTo(172,50,123,74);ctx.fill();
      circ(155,78,6,'#fff');circ(189,78,6,'#fff');circ(156,79,3,'#2b1d16');circ(190,79,3,'#2b1d16');
      ctx.strokeStyle='#8a5a34';ctx.lineWidth=3;ctx.beginPath();ctx.arc(172,88,6,.1*PI,.9*PI);ctx.stroke();ctx.strokeStyle='#8a2f2f';ctx.lineWidth=4;ctx.beginPath();ctx.arc(172,98,15,.15*PI,.85*PI);ctx.stroke();
      /* a window on the shirt: inside the body */
      rr2(128,152,88,120,20);ctx.fillStyle='#fde3e7';ctx.fill();ctx.strokeStyle='#d98a9c';ctx.lineWidth=3;ctx.stroke();
      if(S.vac){ctx.save();ctx.translate(108,176);ctx.rotate(-.65);rr2(-12,-6,24,12,5);ctx.fillStyle='#f1c9a0';ctx.fill();ctx.strokeStyle='#a8703a';ctx.lineWidth=1.5;ctx.stroke();ctx.restore();}
      if(S.def.plaster){ctx.save();ctx.translate(276,206);ctx.rotate(.5);rr2(-13,-6,26,12,5);ctx.fillStyle='#f1c9a0';ctx.fill();ctx.strokeStyle='#a8703a';ctx.lineWidth=1.5;ctx.stroke();ctx.restore();}else line2(270,202,281,210,'#c0533a',4);
      if(S.def.soap){circ(58,198,8,'rgba(232,246,255,.95)','#8fb8d0',1.5);circ(76,194,10,'rgba(232,246,255,.95)','#8fb8d0',1.5);circ(66,218,9,'rgba(232,246,255,.95)','#8fb8d0',1.5);circ(84,214,7,'rgba(232,246,255,.95)','#8fb8d0',1.5);}
      if(S.def.nose){line2(169,90,168,94,'#3a2a1a',2);line2(172,91,172,96,'#3a2a1a',2);line2(175,90,176,94,'#3a2a1a',2);}
    }
    api.onDraw(function(){
      var i,j,g,u,x,y,n,idx=0,c,done;
      ctx.fillStyle='#e6f3f1';ctx.fillRect(0,0,520,340);hawk();
      if(S.def.acid){ctx.fillStyle='rgba(180,214,74,.75)';rr2(132,248,80,20,9);ctx.fill();txt('acid',172,264,17,'#4a5a1a','center');}
      c=S.run&&S.run.vac?1.7:5;
      for(i=0;i<4;i++){g=G[i];
        for(j=0;j<3;j++){
          if(S.p<0){x=clamp(g.sx,22,322)+(i%3===0?0:(j-1)*22);y=clamp(g.sy,20,320)+(i%3===0?(j-1)*24:0);germ(x,y,8,COL[i],false);continue;}
          n=S.run.lets[i];u=clamp((S.p-j*.25)/1.5,0,1);x=g.sx+(g.x-g.sx)*u;y=g.sy+(g.y-g.sy)*u;
          if(j<n){
            if(u>=1){var tx=144+(idx%4)*19,ty=172+Math.floor(idx/4)*24,w=clamp((S.p-j*.25-1.5)/.6,0,1);done=S.p>A&&(S.p-A)/c>(idx+1)/(S.run.tot+.01);idx++;if(done)continue;germ(g.x+(tx-g.x)*w,g.y+(ty-g.y)*w,7,COL[i],false);}
            else{idx++;germ(x,y,8,COL[i],false);}
          }else{var b=clamp((S.p-j*.25-1.5)/1,0,1);if(u<1)germ(x,y,8,COL[i],false);else if(b<1){ctx.globalAlpha=1-b;germ(g.x+(g.sx-g.x)*b*.5,g.y+(g.sy-g.y)*b*.5+b*20,8,COL[i],true);ctx.globalAlpha=1;}}
        }}
      if(S.p>A){var f=clamp((S.p-A)/c,0,1),k=Math.min(11,Math.floor(f*S.run.tot));for(i=0;i<3;i++)wbc(144+((k+i*2)%4)*19+Math.sin(S.t*4+i)*4,176+Math.floor(((k+i*3)%12)/4)*24+Math.cos(S.t*3+i)*4,11);}
      else{wbc(150,236,10);wbc(192,236,10);}
      panel(330,8,182,104,'#fffaf0','#cdb98c');txt('Got in',421,36,19,INK,'center');txt(S.inn===null?'?':String(S.inn),421,86,44,'#a2371f','center');txt('of 12',470,86,17,GREY,'left');
      panel(330,122,182,104,'#fffaf0','#cdb98c');txt('Caught in',421,150,19,INK,'center');txt(S.days===null?'?':S.days+(S.days===1?' day':' days'),421,196,34,'#5a4a9a','center');txt(S.vac?'vaccine: yes':'vaccine: not yet',421,218,17,GREY,'center');
      wbc(352,262,12);txt('white blood cell',370,268,17,INK,'left');
      txt('pretend numbers',421,322,17,'#5a7a78','center','700');
    });
  },
  reveal:[
    {who:'shabnam',face:'happy',scene:'clinic',say:function(E){return E.pred==='yes'?'You said water washes them away. A quick rinse gets rid of a few, but lots of germs hold on. Soap and 20 seconds of rubbing wash most of them off. (In our game soap stops them all, to keep it simple.)':'You said he needs soap and more time. Quite right, Hawk! Soap and 20 seconds of rubbing wash most of them off. (In our game soap stops them all, to keep it simple.)';}},
    {who:'shabnam',face:'think',say:'A germ that causes illness is called a {{pathogen}}. Some pathogens are {{bacteria}}: tiny living things, each just one cell, with no nucleus. Others are viruses, which are smaller still.'},
    {who:'rafi',face:'think',say:'So all bacteria are baddies?'},
    {who:'shabnam',face:'happy',say:'No! Most do no harm, and many are helpful. Some of them turn milk into yoghurt. Some live in your gut and help you with your food.'},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'I have a list of how the bad ones get about. By touch. In a cough or a sneeze. On a shared bottle. In dirty water or food. On flies.'},
    {who:'idris',face:'happy',say:'But your body is a bit like a castle. Skin is the wall. Little hairs and sticky mucus in the nose are the traps. And there is acid in your stomach that kills many germs.'},
    {who:'shabnam',face:'happy',say:'If a few still get in, white blood cells go after them. Some of them swallow germs whole!'},
    {who:'rafi',face:'cheer',say:'Like me with samosas!'},
    {who:'shabnam',face:'think',say:'And a {{vaccine}} is like a practice match for those white blood cells. Most vaccines hold weakened or dead germs, or harmless bits of them. So the body learns what the real germ looks like.'},
    {who:'rafi',face:'worry',say:'But does it give you the illness?'},
    {who:'shabnam',face:'happy',say:'No. Your arm may be sore for two or three days, and you may feel a bit hot or tired. That soon passes. Then, if the real germ comes along, your body knows it and can fight it fast.'},
    {who:'kachu',face:'smug',say:'Kachu’s shell... is a wall... too.'},
    {who:'idris',face:'happy',say:'The best wall in the garden, Kachu.'},
    {who:'narrator',say:'Rafi goes to wash his hands with soap. He sings while he does it. Five minutes later, the tap is off, his hands are dry, and he is on verse nine.'},
    {who:'rafi',face:'cheer',say:'Rule 9: samosas! With WASHED hands!'},
    {who:'inaya',face:'smug',say:'Rule 7 comes first: "One water bottle each, washed."'},
    {who:'shabnam',face:'smug',say:'Washing hands, clean water and vaccines help our body’s defenders to stop germs.'}
  ],
  why:[
    {q:'But WHY does soap work better than water?',a:'Germs stick to the oil on your skin. Soap lifts off the oil, and the rubbing and rinsing carry the germs away with it.'},
    {q:'But WHY do we need vaccines, if we have white blood cells?',a:'The first time they meet a germ, white blood cells need some days to learn how to beat it. A vaccine lets them learn before the real germ comes.'},
    {q:'Why sneeze into a tissue, or into my elbow?',a:'A sneeze sends out lots of tiny drops, and germs can ride in them. A tissue or your elbow catches the drops. That keeps them off your hands, which touch so many things.'}
  ],
  turn:[
    {type:'teach',c:'germ-defence',q:'Kachu says: "A vaccine puts the illness into you, so it is better not to have one." What do you tell her?',opts:[{t:'You are right: it gives you a small illness',m:'germ-vaccinesick'},'No: it lets your body practise in a safe way','No: it is a soap that washes your insides'],a:1,hint:'What does a team play before the real match?',why:'Most vaccines hold weakened or dead germs, or harmless parts of them. White blood cells learn from these, and then they can fight the real germ fast.'},
    {type:'fill',c:'germ-spread',q:'A germ that causes illness is called a ___.',bank:['pathogen',{t:'vaccine',m:'germ-vaccinesick'},'vitamin'],a:'pathogen',hint:'One of these protects you, and one of these is in fruit.',why:'A pathogen is a germ that causes illness. A vaccine helps the body to fight it.',uses:['pathogen']},
    {c:'germ-spread',q:'What are bacteria?',opts:[{t:'Little insects that you can see on dirty hands',m:'germ-seeable'},{t:'Cells just like ours, each with a nucleus in it',m:'germ-bactnucleus'},'Tiny living things made of one cell, no nucleus'],a:2,hint:'Far too small to see, and missing a control room.',why:'Each bacterium is one tiny cell with no nucleus. You need a microscope to see it.'},
    {c:'germ-spread',q:'Your friend feels fine and offers you a drink from his bottle. What is the best plan?',opts:['Use your own: people can spread germs and feel well',{t:'Take a sip: a person who feels fine has no germs',m:'germ-sharebottle'},{t:'Look inside first, and drink if you see no germs',m:'germ-seeable'}],a:0,hint:'Did the first Hawk with a sore throat know that a germ was in the bottle?',why:'People can pass on a germ before they feel ill, and nobody can see it. One bottle each is safest.'},
    {c:'germ-defence',q:'You have been digging in the garden, and now it is lunchtime. What should you do?',opts:[{t:'Rinse your hands quickly under the tap',m:'germ-quickrinse'},'Wash your hands with soap for 20 seconds',{t:'Just eat, if your hands look quite clean',m:'germ-seeable'}],a:1,hint:'Can you tell by looking whether all the germs are gone?',why:'Soap and 20 seconds of rubbing wash germs off, even the ones on hands that look clean.'},
    {type:'num',hard:true,c:'germ-defence',q:'Hand washing should last 20 seconds. Rafi’s samosa song lasts 5 seconds. How many times should he sing it?',a:4,unit:'times',min:0,max:10,step:1,hint:'Count in fives until you get to 20.',why:'5 + 5 + 5 + 5 = 20, so he sings it 4 times.'},
    {transfer:true,c:'germ-spread',q:'A label on a pot of yoghurt says "contains live bacteria". Is the yoghurt bad for you?',opts:[{t:'Yes: all bacteria make people ill',m:'germ-allbad'},{t:'Yes: you could see them wriggling',m:'germ-seeable'},'No: many kinds of bacteria are helpful'],a:2,hint:'Are all bacteria pathogens?',why:'Yoghurt is made with the help of friendly bacteria. Only some kinds of bacteria cause illness.'}
  ],
  more:[
    {c:'germ-spread',q:'Somebody sneezes on a crowded bus, and does not cover it. How can the germs reach other people?',opts:['In tiny drops that people breathe in',{t:'They cannot, unless you can see them',m:'germ-seeable'},'They walk along the seats on six legs'],a:0,why:'A sneeze sends out tiny drops that can carry germs. Other people may breathe them in, or touch them.'},
    {c:'germ-spread',q:'A cook has a cold. Why should she wash her hands with soap before she cuts up fruit?',opts:[{t:'So that her hands look clean and tidy',m:'germ-seeable'},'So that germs do not get on the fruit','So that the fruit tastes a bit sweeter'],a:1,why:'Germs from her hands could get on the fruit, and then into other people. Soap washes them off.'},
    {type:'fill',c:'germ-defence',q:'When germs get past the skin, ___ blood cells find them and fight them.',bank:['red',{t:'blue',m:'heart-blueblood'},'white'],a:'white',why:'White blood cells fight germs. Red blood cells carry oxygen.'},
    {c:'germ-defence',q:'A girl had a measles vaccine last year. Now she meets the real measles germ. What is likely to happen?',opts:['Her body knows the germ and beats it fast',{t:'The vaccine makes her ill with it once more',m:'germ-vaccinesick'},'The vaccine rinses the germ off her skin'],a:0,why:'Her white blood cells have practised. They know the germ, so they can fight it quickly, and she will most likely stay well.'}
  ],
  recall:[
    {c:'nerve-reflex',q:'A cold, wet leaf lands on your neck, and you jump before you think. What was that?',opts:[{t:'A decision, made by your brain first',m:'nerve-reflexthink'},{t:'A hormone, going round in the blood',m:'nerve-hormonenerve'},'A reflex, with the thinking left out'],a:2,hint:'Which came first, the jump or the thought?',why:'A reflex is a fast action that comes before the thinking.'},
    {c:'nerve-messages',q:'Somebody tickles your foot, and you know about it at once. How did the news get to your brain?',opts:['Along nerves, in a flash',{t:'Slowly, just like a snail',m:'nerve-slowpost'},{t:'It did not: feet decide',m:'nerve-musclesdecide'}],a:0,hint:'What works a bit like wires in the body?',why:'Skin notices the tickle and sends a very fast message along nerves to the brain.'},
    {c:'diet-groups',q:'Oranges, guavas and peppers are known for something that helps cuts to heal. What is it?',opts:[{t:'Calcium',m:'diet-milkvitc'},'Vitamin C',{t:'Vitamin D',m:'diet-scurvyd'}],a:1,hint:'The sailors at sea had too little of it.',why:'Fresh fruit and vegetables bring vitamin C. Milk is known for calcium, and sunlight helps the skin to make vitamin D.'}
  ],
  gadget:{id:'soap-bar',name:'Soap Bar',line:'Twenty seconds of bubbles: the cheapest shield in the world.'},
  next:{beats:[
    {who:'narrator',scene:'clinic',say:'Now every Hawk has a bottle with a name on it. Dr Idris is writing the last label. Then he stops, and his nose twitches.'},
    {who:'idris',face:'worry',say:'Ah... ah... ATCHOO! Into my elbow, you see. Oh dear. I think I have a cold.'},
    {who:'rafi',face:'wow',say:'Quick! The strongest germ-killing medicine you have!'},
    {who:'shabnam',face:'smug',say:'Which medicine, Hawk?'},
    {who:'inaya',face:'think',say:'And tomorrow is Friday. Match day. Smoky day.'}
  ],teaser:'Choices That Matter'}
});
})();
