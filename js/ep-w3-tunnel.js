/* Biology, World 3 "The Amazing Body", chapter 2: The Long Food Tunnel (10+). Toy: Food Tunnel (canvas). Clue 2 of "The Case of the Puffed-Out Team":
   a big lunch just before kick-off is still in the stomach. Charter line 2: "Big meals a few hours before a match, not just before."
   Numbers the toy and the story share (pretend): starch chain 12 beads, the mouth cuts 4 and leaves 8; protein chain 6 bits, the stomach makes 3 pieces
   of 2; small intestine: 12 sugar beads and 6 protein bits into the blood; large intestine: 5 water drops back in. Scissors: 1 pair, still sharp. */
(function(){
PL.word({id:'digestion',w:'digestion',say:'dy-JES-chun',room:'3.2',mean:'Breaking food down into bits so tiny that they can pass into the blood.',ex:'Digestion begins in the mouth, with teeth and spit.',root:'From a Latin word, digerere, which means to spread out or share out.',formal:'Digestion is the breakdown of food into small, soluble substances that can be absorbed into the blood.'});
PL.word({id:'enzyme',w:'enzyme',say:'EN-zym',room:'3.2',mean:'A tiny helper, made by living cells, that speeds up a job. The ones in your gut cut big food bits into small ones. An enzyme is not alive, and it can be used again and again.',ex:'An enzyme in your spit starts to cut up the starch in roti.',root:'From Greek words that mean "in yeast". A German scientist, Wilhelm Kühne, chose the name in 1877.',formal:'An enzyme is a protein that speeds up a chemical reaction and is not used up by it.'});
PL.word({id:'absorption',w:'absorption',say:'ub-ZORP-shun',room:'3.2',mean:'Tiny bits of food passing through the wall of the gut into the blood.',ex:'Most absorption happens in the small intestine.',root:'From a Latin word, absorbere, which means to swallow down.',formal:'Absorption is the movement of small food substances through the wall of the intestine into the blood.'});

NEXT.concept({id:'digest-journey',name:'The food tunnel',world:'w3',room:'3.2',sum:'Food goes from the mouth down the oesophagus to the stomach, then the small intestine, then the large intestine. Most digestion and absorption happen in the small intestine. The large intestine takes back water.',dinner:'Where is your dinner now, and where will it be in two hours?',home:'With a grown-up, stretch 4 metres of string along the floor. A grown-up’s small intestine is often 3 to 5 metres long, all folded up inside.'});
NEXT.concept({id:'digest-enzyme',name:'Enzymes: scissors for food',world:'w3',room:'3.2',sum:'Enzymes cut big food bits into tiny ones that can pass into the blood. They are not alive and are not used up. The ones in our bodies work best at about 37 °C.',dinner:'Chew a piece of plain roti for one whole minute. Does it begin to taste a little sweet? Why?',home:'Chew plain bread slowly for a minute with a grown-up and notice the taste. An enzyme in spit is turning starch into sugar.'});

NEXT.misc({id:'digest-stomachall',c:'digest-journey',kid:'It is easy to think the stomach does it all. It churns the food and starts the job, but the small intestine does most of it.',parent:'Your child may think digestion happens only in the stomach.',talk:'Ask: after the stomach, where does the food go? What happens there?'});
NEXT.misc({id:'digest-largeabsorb',c:'digest-journey',kid:'By the time food gets to the large intestine, most of the useful bits are in the blood. The main job there is to take back water.',parent:'Your child may swap the jobs of the small and the large intestine.',talk:'Ask: which one is longer and thinner? Which one takes back water at the end?'});
NEXT.misc({id:'digest-enzymealive',c:'digest-enzyme',kid:'An enzyme is a tool, not a creature. It does not feed, grow or do the other signs of life.',parent:'Your child may think enzymes are tiny living things.',talk:'Ask: are scissors alive? Do they still do a job? How is an enzyme like that?'});
NEXT.misc({id:'digest-usedup',c:'digest-enzyme',kid:'Think of real scissors: snip, and they are ready for the next snip. An enzyme is not used up by its work.',parent:'Your child may think an enzyme can only be used once.',talk:'Ask: after scissors cut one piece of paper, what can they do next?'});
NEXT.misc({id:'digest-wrongorder',c:'digest-journey',kid:'Mouth, oesophagus, stomach, small intestine, large intestine. Food travels them in that order.',parent:'Your child may mix up the order of the stops.',talk:'Ask: what comes between the mouth and the stomach?'});
NEXT.misc({id:'digest-bigbits',c:'digest-enzyme',kid:'Big lumps cannot get through the wall of the gut. Food is cut into tiny bits first.',parent:'Your child may think lumps of food go straight into the blood.',talk:'Ask: could a lump of roti fit through a wall with holes too small to see?'});

NEXT.episode({
  id:'w3-tunnel',title:'The Long Food Tunnel',world:'w3',room:'3.2',age:'10+',
  concepts:['digest-journey','digest-enzyme'],words:['digestion','enzyme','absorption'],
  scene:'kitchen',
  hook:[
    {who:'narrator',say:'Next day, in the garden café. One small bite of roti sits on a big white plate. Rafi is guarding it.'},
    {who:'rafi',face:'worry',say:'I have looked after it for a whole hour. It is a very lonely roti. I think it wants to be eaten.'},
    {who:'idris',face:'happy',say:'Then eat it, Rafi. Slowly! For science. Chew, and tell us what you notice.'},
    {who:'rafi',face:'wow',say:'Mmf. It is getting... sweet? I did not put any sugar on it!'},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'I am drawing the way it goes. There is one long tube, from the mouth all the way to the other end. It has bends in it.'},
    {who:'kachu',face:'smug',say:'Kachu... thinks... food goes straight... to the legs.'},
    {who:'inaya',face:'think',say:'Some Hawks ate a big lunch ten minutes before kick-off. So where was that lunch when the match began? And how does food ever get out of the tube and into the rest of the body?'}
  ],
  predict:{q:'Where in the tunnel do most of the useful bits of food pass into the blood?',c:'digest-journey',truth:'small',opts:[
    {k:'small',label:'In the small intestine',icon:'<svg viewBox="0 0 100 100"><path d="M20 24 H74 Q86 24 86 35 Q86 46 74 46 H28 Q16 46 16 57 Q16 68 28 68 H76 Q88 68 88 80" fill="none" stroke="#e58a94" stroke-width="13" stroke-linecap="round"/></svg>'},
    {k:'stomach',label:'In the stomach',icon:'<svg viewBox="0 0 100 100"><path d="M40 8 V32 Q22 40 22 60 Q22 90 54 90 Q84 88 82 56 Q80 34 60 38 Q54 40 54 30 V8" fill="#e58a94" stroke="#b85a68" stroke-width="4" stroke-linejoin="round"/></svg>',m:'digest-stomachall'},
    {k:'large',label:'In the large intestine',icon:'<svg viewBox="0 0 100 100"><path d="M24 88 V34 Q24 20 40 20 H64 Q78 20 78 34 V72 Q78 86 62 86" fill="none" stroke="#c98a6a" stroke-width="19" stroke-linecap="round"/></svg>',m:'digest-largeabsorb'}]},
  toyTip:'Press Follow the bite to see the whole trip. Then use Next stop to go slowly, and press the scissors at each stop.',
  toy:function(api){
    var S=api.state,INK='#17395c',GREY='#46647f',PI=Math.PI;
    var ST=[['Mouth',58,70],['Oesophagus',58,150],['Stomach',84,226],['Small intestine',176,150],['Large intestine',208,74]];
    var LINE=['Teeth chew. Spit has an enzyme that cuts starch.','No new enzymes here, just a squeeze downwards.','It churns, and an enzyme cuts protein.','Enzymes finish the job. Then the tiny bits go through the wall.','Water goes back into the body. Fibre goes on.'];
    function reset(){S.auto=false;S.at=0;S.t=0;S.cut=[false,false,false,false,false];S.snip=0;S.pass=0;S.names=S.names!==false;S.said=false;S.bx=ST[0][1];S.by=ST[0][2];}
    S.names=true;reset();S.clock=0;
    function cutHere(auto,quiet){
      if(S.at===1){if(!auto)api.say('The oesophagus adds no enzymes. It squeezes the food along.');return;}
      if(S.at===4){if(!auto)api.say('Nothing left to cut here. 5 drops of water go back into the body.');return;}
      if(S.cut[S.at]){if(!auto)api.say('That is cut already. The scissors are still sharp, ready for the next job.');return;}
      S.cut[S.at]=true;S.snip=1;S.pass=0;if(quiet)return;
      if(S.at===0)api.say('Snip! 4 beads of starch are now sugar. The chain has 8 beads left.');
      if(S.at===2)api.say('Snip! The protein chain is now 3 pieces. They still need more cutting.');
      if(S.at===3)api.say('All cut up: 12 sugar beads, 6 tiny protein bits, and the fat in tiny bits. Through the wall they go!');
    }
    function step(quiet){cutHere(true,quiet);S.at++;S.t=0;S.snip=0;S.pass=0;if(!quiet)api.say(ST[S.at][0]+'. '+LINE[S.at]);}
    api.button('Follow the bite ▶',function(){reset();S.auto=true;api.say('Down it goes! Watch the starch, the protein and the fat.');},'go big');
    api.button('Next stop',function(){S.auto=false;if(S.at>=4){reset();api.say('Back to the mouth with a new bite.');return;}step(false);});
    api.button('Enzyme scissors',function(){S.auto=false;cutHere(false);});
    api.toggle('Hide the names',function(on){S.names=!on;});
    api.onTick(function(dt){
      dt=clamp(dt,.001,.1);S.clock+=dt;S.t+=dt;if(S.snip>0)S.snip=Math.max(0,S.snip-dt/.9);
      S.bx+=(ST[S.at][1]-S.bx)*Math.min(1,dt*3.2);S.by+=(ST[S.at][2]-S.by)*Math.min(1,dt*3.2);
      if(S.cut[3]||S.at===4)S.pass=Math.min(1,S.pass+dt/2);
      if(S.auto&&S.at<4){if(S.t>.7&&S.at!==1&&!S.cut[S.at])cutHere(true,true);if(S.t>(S.at===3?2.7:1.45))step(true);}
      if(S.at===4&&S.t>1&&!S.said){var au=S.auto;S.said=true;S.auto=false;api.ran({sugar:12});if(au)api.say('Trip over: 12 sugar beads in the blood, and the scissors are still sharp. Now go slowly with Next stop.');}
    });
    function tube(x1,pts,w,col,edge){var i;ctx.lineCap='round';ctx.lineJoin='round';for(var k=0;k<2;k++){ctx.strokeStyle=k?col:edge;ctx.lineWidth=k?w-5:w;ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);ctx.stroke();}}
    function on(k){return S.at===k;}
    function body(){
      var c1='#f3b8b4',e1='#c07a7a',hot='#ffd98a',i;
      /* large intestine first (it frames the small one, which joins it at the top) */
      tube(0,[[190,74],[250,74],[250,290]],30,on(4)?hot:'#e8bfa0','#b98a66');
      tube(0,[[58,60],[58,190]],22,on(1)?hot:c1,e1);
      /* stomach */
      ctx.beginPath();ctx.moveTo(50,186);ctx.bezierCurveTo(22,206,28,262,74,264);ctx.bezierCurveTo(112,264,126,238,112,216);ctx.bezierCurveTo(98,204,78,216,68,186);ctx.closePath();ctx.fillStyle=on(2)?hot:c1;ctx.fill();ctx.strokeStyle=e1;ctx.lineWidth=3;ctx.stroke();
      /* small intestine: a folded tube, from the stomach to the start of the large intestine */
      tube(0,[[112,224],[134,224],[134,206],[218,206],[218,178],[134,178],[134,150],[218,150],[218,122],[190,122],[190,78]],17,on(3)?hot:c1,e1);
      /* mouth */
      ctx.beginPath();ctx.ellipse(58,52,40,24,0,0,PI*2);ctx.fillStyle=on(0)?hot:c1;ctx.fill();ctx.strokeStyle=e1;ctx.lineWidth=3;ctx.stroke();
      for(i=0;i<5;i++){ctx.fillStyle='#fff';ctx.fillRect(34+i*10,34,8,8);ctx.fillRect(34+i*10,62,8,7);}
      /* the bite */
      circ(S.bx,S.by,12,'#c98a3a','#6b4426',2);circ(S.bx-4,S.by-3,2.5,'#f1d9a0');circ(S.bx+4,S.by+3,2.5,'#f1d9a0');
    }
    function tag(s,x,y){ctx.font='800 17px Quicksand, sans-serif';var w=ctx.measureText(s).width;rr2(x-4,y-15,w+8,20,6);ctx.fillStyle='rgba(255,250,238,.88)';ctx.fill();txt(s,x,y,17,GREY,'left');}
    function scis(x,y,open){ctx.save();ctx.translate(x,y);ctx.strokeStyle='#6b7480';ctx.lineWidth=5;ctx.lineCap='round';ctx.save();ctx.rotate(-open);ctx.beginPath();ctx.moveTo(-8,10);ctx.lineTo(20,-12);ctx.stroke();circ(-13,14,7,null,'#e2574c',4);ctx.restore();ctx.save();ctx.rotate(open);ctx.strokeStyle='#8e9aa6';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-8,-10);ctx.lineTo(20,12);ctx.stroke();circ(-13,-14,7,null,'#e2574c',4);ctx.restore();ctx.restore();}
    api.onDraw(function(){
      var i,k=S.at,x,y,free,ch,p=S.pass;
      ctx.fillStyle='#f6ecd6';ctx.fillRect(0,0,520,340);
      body();
      /* close-up panel */
      panel(284,8,230,250,'#fffaf0','#cdb98c');
      txt((k+1)+'. '+ST[k][0],399,34,20,INK,'center');
      /* starch: 12 beads. free = turned into sugar */
      free=S.cut[3]?12:S.cut[0]?4:0;ch=12-free;
      if(k<4){
        for(i=0;i<ch;i++){x=302+i*17;if(i<ch-1)line2(x,62,x+17,62,'#8a6a10',3);}
        for(i=0;i<ch;i++)circ(302+i*17,62,7,'#f2c94c','#8a6a10',1.5);
        for(i=0;i<free;i++){x=302+(12-free+i)*17;y=62+(S.cut[3]?0:4*Math.sin(S.clock*3+i));if(S.cut[3])y=62+p*158;ctx.globalAlpha=1-(S.cut[3]?p*.15:0);circ(x,y,6,'#ffe27a','#c9912f',1.5);ctx.globalAlpha=1;}
        txt(S.cut[3]?'':free?ch+' in the chain, '+free+' sugar':ch+' beads in the chain',399,90,17,'#8a6a10','center');
        /* protein: 6 bits */
        for(i=0;i<6;i++){var gap=S.cut[3]?(i-2.5)*9:S.cut[2]?(Math.floor(i/2)-1)*14:0;x=330+i*24+gap;y=116+(S.cut[3]?p*122:0);
          if(!S.cut[3]&&i<5&&(!S.cut[2]||i%2===0))line2(x,y,x+24,y,'#4a8fc4',4);ctx.fillStyle='#7fb8e0';ctx.strokeStyle='#2e6ea8';ctx.lineWidth=1.5;rr2(x-7,y-7,14,14,3);ctx.fill();ctx.stroke();}
        if(!S.cut[3])txt(S.cut[2]?'protein: 3 pieces':'protein: 1 chain of 6',399,146,17,'#2e6ea8','center');
        /* fat */
        if(S.cut[3]){for(i=0;i<8;i++)circ(322+i*22,168+p*74,4.5,'#ffcf6b','#c9912f',1);}else{circ(376,170,11,'#ffcf6b','#c9912f',1.5);circ(420,170,11,'#ffcf6b','#c9912f',1.5);txt('fat',399,200,17,'#a2701a','center');}
      }else{
        for(i=0;i<5;i++){y=80+((S.clock*40+i*30)%110);x=314+i*42;ctx.beginPath();ctx.moveTo(x,y-9);ctx.quadraticCurveTo(x+9,y+5,x,y+7);ctx.quadraticCurveTo(x-9,y+5,x,y-9);ctx.fillStyle='#4a9fe0';ctx.fill();}
        txt('5 water drops go back',399,62,17,'#2e6ea8','center');
      }
      if(S.cut[3]){ctx.strokeStyle='#c07a7a';ctx.lineWidth=5;ctx.setLineDash([13,9]);ctx.beginPath();ctx.moveTo(292,206);ctx.lineTo(506,206);ctx.stroke();ctx.setLineDash([]);
        ctx.fillStyle='rgba(168,40,40,.16)';ctx.fillRect(287,210,224,45);if(p>=1||k===4)txt('sugar in the blood: 12',399,k===4?238:198,17,'#a2371f','center');}
      if(S.snip>0)scis(399,k===3?120:k===2?118:62,.45*Math.abs(Math.sin(S.snip*12))+.05);
      /* names */
      if(S.names){tag('mouth',104,34);tag('oesophagus',38,122);tag('stomach',28,288);tag('small intestine',114,172);tag('large intestine',150,54);}
      txt('Scissors: 1 pair, still sharp',399,284,17,INK,'center');
      txt('pretend numbers, not real size',390,322,17,'#8a7a5a','center','700');
    });
  },
  reveal:[
    {who:'idris',face:'happy',scene:'kitchen',say:function(E){
      if(E.pred==='stomach')return 'You said the stomach. It churns the food and makes a good start. But most of the useful bits pass into the blood later, in the small intestine.';
      if(E.pred==='large')return 'You said the large intestine. By then most of the useful bits are gone already. They pass into the blood before that, in the small intestine.';
      return 'You said the small intestine. Yes! It is long and folded, and most of the useful bits pass into the blood there.';}},
    {who:'idris',face:'happy',say:'Breaking food into bits tiny enough for the blood is called {{digestion}}. It starts in the mouth, with teeth and spit.'},
    {who:'rafi',face:'wow',say:'So my own SPIT made the roti sweet?'},
    {who:'idris',face:'smug',say:'It did. In spit there is a helper called an {{enzyme}}. It cut some of the starch into sugar. Enzymes are like scissors for food.'},
    {who:'inaya',face:'think',say:'Then the food goes down the oesophagus, the tube from the mouth to the stomach. It squeezes the food along.'},
    {who:'rafi',face:'cheer',say:'Even upside down? I could eat roti in a handstand!'},
    {who:'idris',face:'worry',say:'It would still go to your stomach. But never try it, Rafi. You could choke. We sit down to eat.'},
    {who:'idris',face:'happy',say:'The stomach churns the food, and its acid kills many germs. Another enzyme starts on the protein there. A big meal can take a few hours, often about four, to leave the stomach.'},
    {who:'inaya',face:'wow',holds:{inaya:'sketchbook'},say:'Ten minutes before kick-off! So their lunch was still sitting in their stomachs, waiting. No wonder it was hard to run.'},
    {who:'idris',face:'think',say:'In the small intestine, enzymes finish the cutting. The tiny bits pass through the wall into the blood. That is called {{absorption}}.'},
    {who:'idris',face:'happy',say:'The large intestine takes back most of the water that is left. The rest, such as fibre, goes out as waste when you go to the toilet.'},
    {who:'idris',face:'think',say:'Enzymes are not alive, and they are not used up. The ones in your body work best at about 37 °C, which is just how warm you are inside.'},
    {who:'inaya',face:'smug',say:'Riddle time! I snip all day, but never grow blunt. I wait in your spit, and for starch I hunt.'},
    {who:'kachu',face:'think',say:'So food... does not go... to the legs?'},
    {who:'idris',face:'happy',say:'Not straight there, Kachu. First it is cut up tiny. Then the blood can carry it to the legs, and everywhere else.'},
    {who:'rafi',face:'smug',say:'Line 2 of the charter: "Big meals a few hours before a match, not just before." And line 2b: guard your roti.'},
    {who:'idris',face:'smug',say:'So: our gut and its enzymes cut food into tiny bits that soak into the blood.'}
  ],
  why:[
    {q:'But WHY must food be cut up so small?',a:'The wall of the gut has no big holes. Only tiny bits can pass through it into the blood, and lumps cannot.'},
    {q:'But WHY is the small intestine so long?',a:'A long, folded tube has a lot of wall. More wall means more places where tiny bits of food can pass into the blood.'},
    {q:'Do enzymes wear out?',a:'An enzyme is not used up when it cuts. It can do the same job again and again. The body does make new ones as time goes by.'}
  ],
  turn:[
    {type:'order',c:'digest-journey',q:'Put the stops of the food tunnel in order, starting where the food goes in.',items:['mouth','oesophagus','stomach','small intestine','large intestine'],hint:'Think about swallowing. Which tube takes the food down to the stomach?',why:'Mouth, oesophagus, stomach, small intestine, large intestine. Food travels through them in this order.'},
    {type:'num',c:'digest-enzyme',q:'A chain of starch has 12 beads. The enzyme in the mouth cuts off 4 of them. How many beads are left in the chain?',a:8,unit:'beads',min:0,max:16,step:1,hint:'Take the 4 beads away from the 12.',why:'12 - 4 = 8 beads are left. The small intestine cuts those later.'},
    {type:'teach',c:'digest-enzyme',q:'Kachu works it out: "1. Food goes to the small intestine. 2. It is still in big lumps. 3. It passes into the blood." Find the slip.',opts:[{t:'No slip: lumps of food float along in the blood',m:'digest-bigbits'},{t:'Step 1: only the stomach deals with food',m:'digest-stomachall'},'Step 2: enzymes have cut it into tiny bits by then'],a:2,hint:'What do the enzymes do before anything goes through the wall?',why:'Enzymes finish cutting the food in the small intestine. Only tiny bits can pass through the wall into the blood.'},
    {c:'digest-enzyme',q:'An enzyme has just cut a chain of starch. What about the enzyme now?',opts:['It is ready to cut another chain',{t:'It is used up and cannot cut again',m:'digest-usedup'},{t:'It needs a rest and some food first',m:'digest-enzymealive'}],a:0,hint:'Think of a pair of scissors after one snip of paper.',why:'An enzyme is not used up by its work. It is not alive either, so it does not need food or a rest.'},
    {c:'digest-journey',q:'What is the main job of the large intestine?',opts:[{t:'To cut up the food with most of the enzymes',m:'digest-largeabsorb'},'To take water back into the body','To squeeze food down to the stomach'],a:1,hint:'By then, most of the food bits are in the blood. What else does the body want to keep?',why:'Most food bits have gone into the blood by then. The large intestine takes back water, and the rest goes out as waste.'},
    {type:'fill',hard:true,c:'digest-enzyme',q:'The enzyme in spit cuts long chains of starch into ___.',bank:['protein','sugar','fat'],a:'sugar',hint:'What did Rafi taste when he chewed the plain roti?',why:'Starch is a long chain of sugar bits. When the enzyme cuts the chain, you can taste the sugar.'},
    {transfer:true,c:'digest-journey',q:'You eat a cheese sandwich on a train. Where will most of it be digested and pass into your blood?',opts:[{t:'In the stomach, where it lands first',m:'digest-stomachall'},{t:'In the large intestine, near the end',m:'digest-largeabsorb'},'In the small intestine, the long one'],a:2,hint:'Which part is the longest, with the most wall?',why:'The mouth and stomach make a start, but the small intestine does most of the cutting and nearly all of the absorption.'}
  ],
  more:[
    {c:'digest-journey',q:'A girl swallows a bite of apple. It has just left her mouth. Where is it now?',opts:['In the oesophagus, the tube going down',{t:'In the stomach, being mixed and churned',m:'digest-wrongorder'},{t:'In the small intestine, being cut up small',m:'digest-wrongorder'}],a:0,why:'After the mouth comes the oesophagus. It squeezes the bite down to the stomach.'},
    {c:'digest-journey',q:'A swimmer eats a huge lunch and wants to race five minutes later. Where is most of the lunch?',opts:['In her blood already, giving her energy','In her stomach, still being churned',{t:'In her large intestine, nearly finished',m:'digest-wrongorder'}],a:1,why:'A big meal can take about four hours to leave the stomach. After five minutes, hardly any of it has reached the blood.'},
    {type:'fill',c:'digest-enzyme',q:'The body’s tiny "scissors" that cut food into small bits are called ___.',bank:[{t:'germs',m:'digest-enzymealive'},'vitamins','enzymes'],a:'enzymes',why:'Enzymes cut big food bits into small ones. They are made by the body and are not alive.'},
    {c:'digest-enzyme',q:'Why does plain bread begin to taste a little sweet if you chew it for a whole minute?',opts:[{t:'Tiny living things in the bread wake up',m:'digest-enzymealive'},'Teeth squeeze hidden sugar out of the crust','An enzyme in spit turns some starch to sugar'],a:2,why:'Bread is full of starch. The enzyme in spit cuts some of it into sugar, and sugar tastes sweet.'}
  ],
  recall:[
    {c:'diet-groups',q:'A wall needs bricks, and a growing body needs protein. Which of these foods is richest in protein?',opts:[{t:'A bowl of rice',m:'diet-carbgrow'},'A bowl of beans','A ripe orange'],a:1,hint:'Which one helps you to grow and mend, like daal?',why:'Beans are rich in protein, just like daal. Rice is mostly carbohydrate, for energy.'},
    {c:'diet-balance',q:'A cook says: "Chips are tasty, so let us eat only chips." What would the family be missing?',opts:['Protein, vitamins and more',{t:'Nothing, as chips are food',m:'diet-onefood'},{t:'Water, but they do not need it',m:'diet-waterno'}],a:0,hint:'Which jobs do chips do? Which jobs are left?',why:'Chips bring energy and fat. The body also needs protein, vitamins, minerals, fibre and water.'},
    {c:'diet-groups',q:'Long ago, sailors at sea for months had no fresh fruit. Which illness did many of them get?',opts:[{t:'Rickets, as they had no vitamin D',m:'diet-scurvyd'},'A cold, as the sea is so wet','Scurvy, as they had no vitamin C'],a:2,hint:'Fresh fruit is known for one vitamin. Which one?',why:'Fresh fruit brings vitamin C. Too little vitamin C causes scurvy.'}
  ],
  gadget:{id:'enzyme-scissors',name:'Enzyme Scissors',line:'Snip, snip! Big food in, tiny bits out, and the scissors stay sharp.'},
  next:{beats:[
    {who:'rafi',face:'think',scene:'kitchen',say:'So the tiny bits go into the blood. Then what? Does blood have a bus?'},
    {who:'idris',face:'happy',say:'It has something better. It has a pump.'},
    {who:'inaya',face:'happy',say:'And Nurse Shabnam has a stethoscope, for listening to it.'},
    {who:'kachu',face:'happy',say:'Kachu... would like... a bus.'}
  ],teaser:'The Pump'}
});
})();
