/* Biology, World 3 "The Amazing Body", chapter 4: Breathing In, Breathing Out (8+). Toy: Balloon Lungs (canvas). Clue 4 of "The Case of the
   Puffed-Out Team": a smoky smell on Fridays. Charter line 4: "Clean air for our lungs." Nobody names where the smoke comes from before chapter 8.
   Numbers the toy and the story share (pretend): 20 breaths a minute resting, 40 jogging; oxygen dots into the blood with each breath: 10 in clean
   air, 4 in smoky air. Limewater: cloudy after 5 breaths out, clear after 5 pumps of room air. Nurse Shabnam handles it, goggles on. */
(function(){
PL.word({id:'gas-exchange',w:'gas exchange',say:'GAS iks-CHAYNJ',room:'3.4',mean:'The swap in the lungs. Oxygen goes from the air into the blood, and carbon dioxide goes from the blood into the air.',ex:'Gas exchange happens in the tiny air sacs of the lungs.',root:'"Exchange" means giving one thing and getting another.',formal:'Gas exchange is the movement of oxygen into the blood and of carbon dioxide out of it, across the thin walls of the air sacs (alveoli).'});
PL.word({id:'diaphragm',w:'diaphragm',say:'DY-uh-fram',room:'3.4',mean:'The big, thin muscle under the lungs. When it moves down, air comes in.',ex:'When Rafi had hiccups, his diaphragm was jumping.',root:'From a Greek word, diaphragma, which means a wall between two rooms.',formal:'The diaphragm is a sheet of muscle below the lungs that causes breathing movements.'});
PL.word({id:'excretion',w:'excretion',say:'ik-SKREE-shun',room:'3.4',mean:'Getting rid of waste that was made inside the body, such as carbon dioxide.',ex:'Breathing out carbon dioxide is one kind of excretion.',root:'From a Latin word, excernere, which means to sift out.',formal:'Excretion is the removal of the waste products of metabolism and substances in excess of requirements.'});

NEXT.concept({id:'lung-exchange',name:'Oxygen in, carbon dioxide out',world:'w3',room:'3.4',sum:'In the tiny air sacs of the lungs, oxygen passes into the blood and carbon dioxide passes out of it. Breathed-out air has less oxygen and much more carbon dioxide. Getting rid of carbon dioxide is a kind of excretion.',dinner:'What is different about the air you breathe out? Is there any oxygen left in it?',home:'Breathe gently on a cold window or mirror. The mist is water from inside your body, carried out in your breath.'});
NEXT.concept({id:'lung-breathing',name:'How air gets in and out',world:'w3',room:'3.4',sum:'The diaphragm, a muscle under the lungs, moves down and air comes in. It moves up and air goes out. Lungs need clean air: smoke harms them.',dinner:'Which muscle does the work when you take a deep breath?',home:'Lie down with a small toy on your tummy. Breathe slowly and watch the toy rise and sink as your diaphragm moves.'});

NEXT.misc({id:'lung-nooxygenout',c:'lung-exchange',kid:'We use some of the oxygen in each breath, not all of it. There is still oxygen in the air we breathe out.',parent:'Your child may think we breathe in oxygen and breathe out carbon dioxide, with nothing else in the air.',talk:'Ask: is breathed-out air a different gas, or the same mix with a bit less of one thing and more of another?'});
NEXT.misc({id:'lung-lungsmuscle',c:'lung-breathing',kid:'It is easy to think the lungs pull the air in. They are soft and stretchy, and the diaphragm under them does the work.',parent:'Your child may think the lungs are muscles.',talk:'Ask: a balloon cannot fill itself. What makes room for the air in the bottle model?'});
NEXT.misc({id:'lung-diaphragmup',c:'lung-breathing',kid:'Down makes room, so air comes in. Up takes the room away, so air goes out.',parent:'Your child may swap the two movements of the diaphragm.',talk:'Ask: when you make a box bigger, does air go in or out?'});
NEXT.misc({id:'lung-co2kept',c:'lung-exchange',kid:'Carbon dioxide is waste, so the body sends it out. There is much more of it in the breath that leaves you.',parent:'Your child may think breathed-out air is the same as the air that went in.',talk:'Ask: why did the limewater go cloudy with breathed-out air but not with room air?'});
NEXT.misc({id:'lung-excretefood',c:'lung-exchange',kid:'Leftover food was never part of the body’s cells. It just passes through the tunnel. Excretion is for waste the body has made.',parent:'Your child may think that passing out undigested food is excretion.',talk:'Ask: was the fibre ever used by a cell? Was the carbon dioxide made by a cell?'});
NEXT.misc({id:'lung-smokeok',c:'lung-breathing',kid:'Smoke does not just blow away inside you. It bothers the lungs, and less oxygen gets into the blood.',parent:'Your child may think that breathing smoke does no harm.',talk:'Ask: what do your eyes and throat feel like near smoke? What might your lungs feel?'});

NEXT.episode({
  id:'w3-breath',title:'Breathing In, Breathing Out',world:'w3',room:'3.4',age:'8+',
  concepts:['lung-exchange','lung-breathing'],words:['gas-exchange','diaphragm','excretion'],
  scene:'pitch',guest:'shabnam',
  hook:[
    {who:'narrator',say:'Friday afternoon. The practice match has reached the second half. A thin haze hangs by the changing room, but everyone is watching the ball.'},
    {who:'rafi',face:'worry',say:'Huff. Puff. Can we... stop? My legs want to sit down, and the rest of me agrees with them.'},
    {who:'shabnam',face:'think',say:'PEEEP! Two minutes, Hawks. Sit, sip some water, breathe. Look at that. The whole team is puffed out again.'},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'Some of us are coughing a bit, too. I am writing it down. "Smoky smell. Fridays only?"'},
    {who:'idris',face:'happy',scene:'clinic',say:'Come into the clinic, where the air is clear. I have built a pair of lungs from two balloons and a very big mango juice bottle.'},
    {who:'rafi',face:'cheer',say:'So THAT is why we had mango juice every day this week!'},
    {who:'kachu',face:'happy',say:'Kachu... breathes... very... slowly.'},
    {who:'inaya',face:'think',say:'Tortoises do most things slowly. We breathe all day long, and faster when we run. What do lungs do with all that air? And does it matter if the air is smoky?'}
  ],
  predict:{q:'Limewater is a clear liquid that goes cloudy when it meets plenty of carbon dioxide. Nurse Shabnam sends breathed-out air through it. What happens?',c:'lung-exchange',truth:'cloudy',opts:[
    {k:'cloudy',label:'It goes cloudy',icon:'<svg viewBox="0 0 100 100"><path d="M28 14 H72 V80 Q72 92 60 92 H40 Q28 92 28 80Z" fill="#eef3f5" stroke="#8fb8d0" stroke-width="4"/><path d="M30 40 H70 V80 Q70 90 60 90 H40 Q30 90 30 80Z" fill="#dfe4e6"/><g fill="#fff"><circle cx="42" cy="56" r="8"/><circle cx="56" cy="64" r="9"/><circle cx="46" cy="76" r="8"/></g></svg>'},
    {k:'clear',label:'It stays clear',icon:'<svg viewBox="0 0 100 100"><path d="M28 14 H72 V80 Q72 92 60 92 H40 Q28 92 28 80Z" fill="#f4fbff" stroke="#8fb8d0" stroke-width="4"/><path d="M30 40 H70 V80 Q70 90 60 90 H40 Q30 90 30 80Z" fill="#cfeaf7"/><path d="M38 50 V80" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>',m:'lung-co2kept'}]},
  toyTip:'Press Breathe, or pull the rubber sheet down with your finger. Then try Jogging, Smoky air and the limewater test.',
  toy:function(api){
    var S=api.state,INK='#17395c',GREY='#46647f',PI=Math.PI;
    var REST=20,JOG=40,CLEAN=10,SMOKY=4;
    S.view='lungs';S.v=0;S.on=false;S.ph=0;S.n=0;S.jog=false;S.smoke=false;S.drag=false;S.full=false;S.t=0;S.lw=0;S.dir=0;S.pv=0;S.said=false;
    function done(){if(S.said)return;S.said=true;api.ran({rest:REST,jog:JOG,clean:CLEAN,smoky:SMOKY});api.say('Down: air in. Up: air out. With each breath, oxygen passes into the blood and carbon dioxide passes out.');}
    api.button('Breathe ▶',function(){S.view='lungs';S.on=true;S.drag=false;S.full=false;S.ph=0;S.v=0;S.pv=0;S.dir=1;S.n=0;S.said=false;},'go big');
    api.toggle('Jogging',function(on){S.jog=on;S.view='lungs';api.say(on?'Jogging: '+JOG+' breaths a minute.':'Resting: '+REST+' breaths a minute.');});
    api.toggle('Smoky air',function(on){S.smoke=on;S.view='lungs';api.say(on?'Smoky air: just '+SMOKY+' dots of oxygen get into the blood with each breath.':'Clean air: '+CLEAN+' dots of oxygen get into the blood with each breath.');});
    api.button('Limewater test',function(){S.view='lime';S.on=false;S.drag=false;S.lw=0;api.say('This test is a job for a grown-up. Nurse Shabnam has her goggles on. Five breaths go through one jar, and five pumps of room air through the other.');});
    api.onPointer({
      down:function(x,y){if(S.view==='lungs'&&x<266&&y>190){S.drag=true;S.on=false;S.v=clamp((y-236)/56,0,1);}},
      move:function(x,y){if(S.drag)S.v=clamp((y-236)/56,0,1);},
      up:function(){S.drag=false;}
    });
    api.onTick(function(dt){
      dt=clamp(dt,.001,.1);S.t+=dt;
      if(S.view==='lime'){S.lw=Math.min(1,S.lw+dt/5);return;}
      if(S.on){S.ph+=dt/(S.jog?1.2:2.4);if(S.ph>=1){S.ph-=1;S.n++;if(S.n>=3)done();}S.v=.5-.5*Math.cos(S.ph*PI*2);}
      if(Math.abs(S.v-S.pv)>.01){S.dir=S.v>S.pv?1:-1;S.pv=S.v;}
      if(S.drag){if(S.v>.85)S.full=true;if(S.full&&S.v<.15){S.full=false;S.n++;if(S.n>=3)done();}}
    });
    function balloon(x,y,r){ctx.beginPath();ctx.ellipse(x,y,r*.86,r*1.12,0,0,PI*2);ctx.fillStyle=S.smoke?'#c9a3a3':'#f29aa8';ctx.fill();ctx.strokeStyle=S.smoke?'#8a6a6a':'#c95a6e';ctx.lineWidth=3;ctx.stroke();circ(x-r*.3,y-r*.45,r*.16,'rgba(255,255,255,.7)');if(S.smoke)for(var i=0;i<6;i++)circ(x-r*.4+((i*13)%17)/17*r*.8,y-r*.4+((i*7)%11)/11*r*.9,2.4,'#5a4a4a');}
    function lungsView(){
      var v=S.v,sy=236+v*46,i,u,x,y,n=S.smoke?SMOKY:CLEAN,inn=S.dir>0;
      ctx.fillStyle=S.smoke?'#e3dcd2':'#f6ecd6';ctx.fillRect(0,0,520,340);
      if(S.smoke)for(i=0;i<16;i++)circ((i*61+S.t*9)%270,20+(i*37)%60,3,'rgba(90,80,80,.5)');
      /* the bottle */
      ctx.beginPath();ctx.moveTo(112,26);ctx.lineTo(112,60);ctx.quadraticCurveTo(38,72,38,120);ctx.lineTo(38,236);ctx.lineTo(232,236);ctx.lineTo(232,120);ctx.quadraticCurveTo(232,72,158,60);ctx.lineTo(158,26);ctx.closePath();
      ctx.fillStyle='rgba(214,237,247,.75)';ctx.fill();ctx.strokeStyle='#8fb8d0';ctx.lineWidth=5;ctx.stroke();
      ctx.strokeStyle='#8e9aa6';ctx.lineWidth=11;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(135,10);ctx.lineTo(135,88);ctx.lineTo(92,112);ctx.moveTo(135,88);ctx.lineTo(178,112);ctx.stroke();
      balloon(90,150,26+16*v);balloon(180,150,26+16*v);
      /* the rubber sheet: the diaphragm */
      ctx.beginPath();ctx.moveTo(38,232);ctx.quadraticCurveTo(135,sy*2-232,232,232);ctx.strokeStyle='#e2574c';ctx.lineWidth=9;ctx.stroke();circ(135,sy+3,9,'#fff','#e2574c',4);
      if(S.dir&&(S.on||S.drag)){if(inn)arrow(178,14,178,48,'#4a9fe0',5);else arrow(178,48,178,14,'#8a8f96',5);}
      txt('lungs',135,218,17,GREY,'center');txt('diaphragm',262,302,17,'#a2371f','right');
      txt(!S.dir?'pull the red sheet down':inn?'moves down: air in':'moves up: air out',135,326,17,INK,'center');
      /* close-up: one air sac and the blood beside it */
      panel(280,8,234,322,'#fffaf0','#cdb98c');
      txt('One tiny air sac',397,34,18,INK,'center');
      circ(397,104,54,S.smoke?'#d6c6c4':'#fde3e7','#d98a9c',4);if(S.smoke)for(i=0;i<9;i++)circ(362+(i*29)%72,74+(i*17)%60,3,'#5a4a4a');
      ctx.fillStyle='#7a1f2b';ctx.fillRect(290,176,107,30);ctx.fillStyle=S.smoke?'#a62a34':'#e5383b';ctx.fillRect(397,176,107,30);txt('blood',500,170,17,'#a2371f','right');
      for(i=0;i<n;i++){u=inn?clamp(v*1.25-i/n*.25,0,1):S.dir?1:0;x=366+(i*23)%64;y=80+(i*13)%40;if(inn||!S.dir)circ(x+u*(424+i*8-x),y+u*(191-y),4.6,'#4a9fe0','#fff',1);else circ(424+i*8,191,4.6,'#4a9fe0','#fff',1);}
      if(S.dir)for(i=0;i<6;i++){u=inn?0:clamp((1-v)*1.25-i*.04,0,1);x=300+i*13;circ(x+u*(372+(i*17)%50-x),191+u*(90+(i*11)%36-191),4.6,'#8a8f96','#fff',1);}
      circ(300,232,6,'#4a9fe0');txt('oxygen in: '+n+' dots',314,238,17,INK,'left');circ(300,258,6,'#8a8f96');txt('carbon dioxide out',314,264,17,INK,'left');
      txt((S.jog?JOG:REST)+' breaths a minute',397,294,18,'#a2371f','center');txt('pretend numbers',397,318,17,'#8a7a5a','center','700');
    }
    function limeView(){
      var u=S.lw,k,x,i,c;ctx.fillStyle='#e6f3f1';ctx.fillRect(0,0,520,340);ctx.fillStyle='#8cc8c4';ctx.fillRect(0,272,520,68);
      for(k=0;k<2;k++){
        x=k?380:140;c=k?0:u;
        rr2(x-62,84,124,178,14);ctx.fillStyle='rgba(255,255,255,.75)';ctx.fill();
        ctx.fillStyle=k?'#cfeaf7':'rgb('+Math.round(207+c*30)+','+Math.round(234+c*4)+','+Math.round(247-c*8)+')';ctx.fillRect(x-58,140,116,116);
        if(!k)for(i=0;i<Math.floor(c*26);i++)circ(x-48+(i*37)%98,152+(i*23)%94,9,'rgba(255,255,255,.75)');
        ctx.strokeStyle='#8e9aa6';ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x+20,56);ctx.lineTo(x+20,236);ctx.stroke();
        if(u<1)for(i=0;i<5;i++)circ(x+20+Math.sin(S.t*6+i)*9,236-((S.t*60+i*22)%92),5,'rgba(255,255,255,.9)','#8fb8d0',1.5);
        rr2(x-62,84,124,178,14);ctx.strokeStyle='#8fb8d0';ctx.lineWidth=4;ctx.stroke();
        txt(k?'room air':'breathed-out air',x,40,19,INK,'center');
        txt((k?'pumps: ':'breaths: ')+Math.min(5,Math.floor(u*5+.001)),x,296,18,INK,'center');
        txt(u<1?'':k?'still clear':'cloudy!',x,322,20,k?'#1f6a98':'#a2371f','center');
      }
    }
    api.onDraw(function(){if(S.view==='lime')limeView();else lungsView();});
  },
  reveal:[
    {who:'shabnam',face:'happy',scene:'clinic',say:function(E){return E.pred==='clear'?'You said it stays clear. With a few pumps of room air it does. But breathed-out air has much more carbon dioxide in it, so the limewater goes cloudy.':'You said it goes cloudy. It does, Hawk! Breathed-out air has much more carbon dioxide in it than room air.';}},
    {who:'shabnam',face:'happy',say:'Air goes in through your nose, where little hairs and sticky mucus trap dust. Then it goes down a tube to the lungs.'},
    {who:'idris',face:'think',say:'Lungs cannot pull in air by themselves. A big, thin muscle under them does the work. It is called the {{diaphragm}}.'},
    {who:'idris',face:'happy',say:'It moves down, the lungs have more room, and air comes in. It moves up, and air goes out.'},
    {who:'rafi',face:'wow',say:'HIC! What was that?'},
    {who:'shabnam',face:'smug',say:'That was a hiccup, Hawk. Your diaphragm just jumped by itself.'},
    {who:'shabnam',face:'think',say:'Deep in the lungs are millions of tiny air sacs with very thin walls. Oxygen passes through into the blood. Carbon dioxide passes the other way. That swap is called {{gas-exchange}}.'},
    {who:'inaya',face:'wow',say:'It spreads across by itself, like the smell of the samosa. That is {{diffusion}}!'},
    {who:'shabnam',face:'happy',say:'It is! And the air you breathe out still has oxygen in it, just less. But it has about a hundred times more carbon dioxide than the air round us.'},
    {who:'idris',face:'think',say:'Carbon dioxide is waste, made by your cells. Getting rid of waste made inside the body is called {{excretion}}. Your two kidneys do it too: they clean the blood and make urine.'},
    {who:'rafi',face:'cheer',say:'So every time I breathe out, I am putting out the rubbish!'},
    {who:'inaya',face:'think',say:'And what about smoky air?'},
    {who:'shabnam',face:'think',say:'Smoke bothers the lungs, and it makes people cough. Less oxygen gets into the blood. Lungs do their best work in clean air.'},
    {who:'narrator',say:'Rafi swings his net to catch some clean air. He catches the end of Dr Idris’s scarf.'},
    {who:'shabnam',face:'happy',say:'Line 4 of the charter, then: "Clean air for our lungs."'},
    {who:'shabnam',face:'smug',say:'We breathe in oxygen, and we breathe out carbon dioxide, a waste gas the body gets rid of.'}
  ],
  why:[
    {q:'But WHY do the air sacs have such thin walls?',a:'Oxygen has to pass through the wall to reach the blood. When the wall is thin, the trip is very short.'},
    {q:'But WHY do I puff when I run?',a:'Your muscles are using more oxygen and making more carbon dioxide. So you breathe faster and deeper, to bring one in and send the other out.'},
    {q:'Is leftover food from the gut excretion too?',a:'No, not in biology. Leftover food just passes through the tunnel. Excretion is for waste that the body itself has made.'}
  ],
  turn:[
    {type:'teach',c:'lung-exchange',q:'Kachu says: "There is still some oxygen in the air we breathe out." Rafi says: "No, we have used it all up!" Who is right?',opts:[{t:'Rafi: breathed-out air has no oxygen left',m:'lung-nooxygenout'},'Kachu: we use some of the oxygen, not all',{t:'Neither: the air comes out just as it went in',m:'lung-co2kept'}],a:1,hint:'What did Nurse Shabnam say about the air we breathe out?',why:'Kachu is right. Breathed-out air has less oxygen, but there is still plenty in it. It has much more carbon dioxide too.'},
    {type:'fill',c:'lung-breathing',q:'The big, thin muscle under the lungs is called the ___.',bank:['diaphragm','stomach','air sac'],a:'diaphragm',hint:'It jumps when you have hiccups.',why:'The diaphragm is the muscle under the lungs. It moves down to let air in, and up to push air out.',uses:['diaphragm']},
    {c:'lung-breathing',q:'Two balloons hang inside a bottle. A rubber sheet covers the bottom. You pull the sheet down. What happens to the balloons?',opts:['They fill up with air',{t:'They go flat, as air is pushed out',m:'lung-diaphragmup'},{t:'Nothing: balloons must fill themselves',m:'lung-lungsmuscle'}],a:0,hint:'Does pulling the sheet down make more room or less?',why:'Pulling the sheet down makes more room, so air comes in and the balloons fill. The diaphragm does the same for your lungs.'},
    {c:'lung-exchange',q:'Excretion means getting rid of waste made inside the body. Which of these is excretion?',opts:[{t:'Leftover food going out of the gut',m:'lung-excretefood'},'Sneezing out some dust','Breathing out carbon dioxide'],a:2,hint:'Which one was made by the body’s own cells?',why:'Cells make carbon dioxide as waste, and we breathe it out. Leftover food and dust were not made by the body.'},
    {c:'lung-breathing',q:'What happens when somebody breathes smoky air?',opts:['Less oxygen gets into their blood',{t:'Nothing: the smoke blows out again',m:'lung-smokeok'},{t:'Their lungs get stronger from it',m:'lung-smokeok'}],a:0,hint:'What do lungs need to pass into the blood? Does smoke help with that?',why:'Smoke bothers the lungs, and less oxygen gets through to the blood. That is one reason to keep away from smoke.'},
    {type:'num',hard:true,c:'lung-breathing',q:'A Hawk takes 20 breaths a minute on the bench and 40 breaths a minute when jogging. How many more is that?',a:20,unit:'breaths',min:0,max:60,step:5,hint:'Start at 20 and count up to 40.',why:'40 - 20 = 20 more breaths a minute, to bring in more oxygen.'},
    {transfer:true,c:'lung-exchange',q:'On a very cold morning, your breath makes a little cloud. What is your breath taking out of your body?',opts:[{t:'Nothing: it is just the cold air going back out',m:'lung-co2kept'},'All of the oxygen that you have breathed in','Water and carbon dioxide, from inside you'],a:2,hint:'The cloud is made of tiny drops. Drops of what?',why:'Your breath carries out water and carbon dioxide. In cold air, the water turns into tiny drops, and you see a cloud.'}
  ],
  more:[
    {c:'lung-exchange',q:'A diver breathes out a stream of bubbles under the sea. What is in the bubbles?',opts:[{t:'Fresh air, just as she breathed it in',m:'lung-co2kept'},'Air with less oxygen in it than before',{t:'Carbon dioxide and nothing else at all',m:'lung-nooxygenout'}],a:1,why:'She used some of the oxygen, but not all of it. The bubbles have less oxygen and more carbon dioxide than fresh air.'},
    {type:'fill',c:'lung-exchange',q:'In the air sacs, oxygen goes into the blood and ___ comes out of it.',bank:['carbon dioxide','leftover food','smoke'],a:'carbon dioxide',why:'The two gases swap places in the air sacs. Oxygen goes in, and carbon dioxide, a waste gas, comes out.'},
    {c:'lung-breathing',q:'A singer takes a deep breath before a long song. How does the air get into her lungs?',opts:[{t:'Her lungs pull it in, like two strong muscles',m:'lung-lungsmuscle'},{t:'Her diaphragm moves up and pushes it in',m:'lung-diaphragmup'},'Her diaphragm moves down and makes room for it'],a:2,why:'The diaphragm moves down, so the lungs have more room and air comes in.'},
    {c:'lung-breathing',q:'A roti burns, and the kitchen fills with smoke. What is best for your lungs?',opts:['Go out to clean air and tell a grown-up',{t:'Stay and take big breaths to clear it',m:'lung-smokeok'},{t:'Stay there: a bit of smoke is just steam',m:'lung-smokeok'}],a:0,why:'Smoke bothers the lungs, so move into clean air and tell a grown-up straight away.'}
  ],
  recall:[
    {c:'heart-vessels',q:'Blood leaves the heart and sets off for your hand. Which kind of tube is it in?',opts:[{t:'A vein, going out',m:'heart-arteryback'},'An artery, going away','The gut, going down'],a:1,hint:'Which word starts like "away"?',why:'Arteries carry blood away from the heart. It will come back from your hand in a vein.'},
    {c:'heart-pump',q:'Blood goes round and round the body. What does it bring to the cells?',opts:[{t:'Just oxygen',m:'heart-oxygenonly'},'Just water and waste','Food and oxygen'],a:2,hint:'One thing comes from the lungs and one from the gut.',why:'Blood picks up food from the gut and oxygen from the lungs, and it brings both to the cells.'},
    {c:'digest-journey',q:'What is left of a meal reaches the large intestine. What goes back into the body there?',opts:['Mostly water',{t:'Most of the food',m:'digest-largeabsorb'},'Teeth and spit'],a:0,hint:'Most of the useful food bits have gone into the blood already.',why:'The large intestine takes water back into the body. Most of the food bits passed into the blood before that.'}
  ],
  gadget:{id:'balloon-lungs',name:'Balloon Lungs',line:'Pull down, air in. Push up, air out. Your diaphragm does this all day.'},
  next:{beats:[
    {who:'shabnam',face:'think',scene:'pitch',say:'Now a puzzle for you. We breathe with our lungs. So why do our LEG muscles need oxygen?'},
    {who:'rafi',face:'think',say:'My legs ran out of... something. I felt it go.'},
    {who:'idris',face:'happy',say:'Next practice, we will find out what the oxygen is FOR.'},
    {who:'kachu',face:'think',say:'Is it for... dandelions?'}
  ],teaser:'Energy From Food'}
});
})();
