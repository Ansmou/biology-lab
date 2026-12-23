/* Biology, World 1, chapter 5: Thirsty Roots (8+). Toy: Dye Jar (canvas). Clue 5 of the Drooping Jasmine: a white crust on the pot. */
(function(){
PL.word({id:'root-hair',w:'root hair',say:'ROOT hair',room:'1.5',mean:'A tiny thread that sticks out of a root into the soil. Each one is a long, thin part of a single cell, and it soaks up water.',ex:'The cress seedling had a fuzz of white root hairs.',root:'Root comes from an old English word, rot. A root hair is a hair-thin thread on a root.',ur:'جڑ کے بال',formal:'A root hair is a long, thin extension of a root epidermal cell that increases the surface area for absorbing water and minerals.'});
PL.word({id:'xylem',w:'xylem',say:'ZY-lem',room:'1.5',mean:'The tiny tubes that carry water up from the roots, through the stem, into the leaves.',ex:'The blue water climbed the celery in its xylem tubes.',root:'From the Greek word xylon, which means wood.',ur:'زائلم (پانی کی نالیاں)',formal:'Xylem is the tissue made of hollow tubes that carries water and dissolved minerals up from the roots to the leaves.'});
PL.word({id:'transpiration',w:'transpiration',say:'tran-spih-RAY-shun',room:'1.5',mean:'Water escaping from a plant, as an invisible gas, through tiny holes in its leaves.',ex:'Transpiration is fastest on a hot, windy day.',root:'From Latin: trans means across and spirare means to breathe.',ur:'تعرق (پتوں سے پانی کا اڑنا)',formal:'Transpiration is the loss of water vapour from a plant, mainly through the stomata in the leaves.'});

NEXT.concept({id:'water-path',name:'How water climbs a plant',world:'w1',room:'1.5',sum:'Water soaks into tiny root hairs from the soil, then climbs up thin tubes called xylem through the root, stem and leaves.',dinner:'A plant has no mouth. So how does water get from the soil to the very top leaf?',home:'Stand a white flower or a celery stick in water with a few drops of food colour. Look at it after a few hours.'});
NEXT.concept({id:'water-leaves',name:'Water escaping from leaves',world:'w1',room:'1.5',sum:'Most of the water that climbs a plant escapes from tiny holes in the leaves, mostly on the underside. This is transpiration, and it is faster when it is sunny, hot, windy or dry.',dinner:'Why does washing dry faster on a windy day? Could a leaf be like washing on a line?',home:'Put a clear bag over one leaf of a plant on a sunny sill for an afternoon. Look for tiny drops inside the bag.'});

NEXT.misc({id:'water-leafdrink',c:'water-path',kid:'It is easy to think leaves drink like a cloth. Most of a plant’s water goes in at the roots.',parent:'Children often think plants drink through their leaves, like rain on a cloth.',talk:'Ask: where would you put the water so the plant can drink it? Which end is the "straw"?'});
NEXT.misc({id:'water-down',c:'water-leaves',kid:'Stand a white flower in blue water. The colour creeps up the stem, towards the petals.',parent:'Children may think water flows down a plant like rain down a roof.',talk:'Ask: if you stand a flower in blue water, where does the blue show up first?'});
NEXT.misc({id:'water-keepall',c:'water-leaves',kid:'Many people first think a plant holds on to its water. Most of it escapes from the leaves as invisible gas.',parent:'Children often think a plant keeps all the water it takes in.',talk:'Ask: where did the drops on the clear bag come from?'});
NEXT.misc({id:'water-wind',c:'water-leaves',kid:'Wind carries away the damp air round a leaf, so water escapes faster.',parent:'Children may think wind slows down water loss.',talk:'Ask: does washing dry faster on a windy day? Why would a leaf be any different?'});
NEXT.misc({id:'water-tophole',c:'water-leaves',kid:'Turn a leaf over. Most of its tiny holes are there, on the underside.',parent:'Children often picture the holes on the top, where the sun shines.',talk:'Ask: if you had a microscope, which side of a leaf would you check first for the tiny holes?'});
NEXT.misc({id:'water-hairthick',c:'water-path',kid:'A root hair is far thinner than the hair on your head. It is a tiny part of one cell.',parent:'Children may think root hairs are thick, like the hair on our heads.',talk:'Ask: how could a hair be made of just one cell? What would it look like under a lens?'});
NEXT.misc({id:'water-flowerdrink',c:'water-path',kid:'At first it can seem that the flower drinks first. Water comes in at the roots, and the flower gets it last.',parent:'Children may think the flower or the top of a plant takes in the water.',talk:'Ask: in the blue-water jar, which part turned blue first, and why?'});

NEXT.episode({
  id:'w1-roots',title:'Thirsty Roots',world:'w1',room:'1.5',age:'8+',concepts:['water-path','water-leaves'],words:['root-hair','xylem','transpiration'],
  scene:'potting',guest:'nasreen',
  hook:[
    {who:'nasreen',face:'happy',say:'Welcome to my potting shed, detectives! Wipe your boots, then hand me that jasmine. Let us look at its feet.'},
    {who:'narrator',say:'Nasreen slides the jasmine out of its blue pot. The roots are wet, white and fine as thread.'},
    {who:'rafi',face:'smug',say:'Wet soil means a happy plant! Case closed. Is it snack time?'},
    {who:'nasreen',face:'think',say:'Wet soil is just the start, Rafi. The water has to get IN, and then all the way UP to the top. How does it climb?'},
    {who:'rafi',face:'worry',say:'Wait, wait, wait! The plant has no mouth and no straw. How does water get from the roots to the top?'}
  ],
  predict:{q:'Blue water in the jar. Where will the blue appear first?',c:'water-path',truth:'stalk',opts:[
    {k:'stalk',label:'Low in the stalk',icon:'<svg viewBox="0 0 100 100"><rect x="40" y="10" width="20" height="80" rx="8" fill="#bfe3a0"/><rect x="46" y="52" width="8" height="38" rx="4" fill="#2f8fe0"/></svg>'},
    {k:'petals',label:'In the petals first',icon:'<svg viewBox="0 0 100 100"><rect x="40" y="40" width="20" height="55" rx="8" fill="#bfe3a0"/><g fill="#8fc8f5"><ellipse cx="50" cy="16" rx="9" ry="13"/><ellipse cx="34" cy="26" rx="9" ry="13" transform="rotate(-50 34 26)"/><ellipse cx="66" cy="26" rx="9" ry="13" transform="rotate(50 66 26)"/></g></svg>',m:'water-flowerdrink'},
    {k:'leaves',label:'Nowhere: leaves drink',icon:'<svg viewBox="0 0 100 100"><rect x="44" y="40" width="12" height="55" rx="6" fill="#bfe3a0"/><ellipse cx="30" cy="30" rx="20" ry="9" fill="#5fae5a"/><ellipse cx="70" cy="30" rx="20" ry="9" fill="#5fae5a"/><path d="M26 6 V18 M34 6 V18 M66 6 V18 M74 6 V18" stroke="#2f8fe0" stroke-width="4" stroke-linecap="round"/></svg>',m:'water-leafdrink'}]},
  toyTip:'A celery stick and a white flower stand in blue water. Change the hours and watch the blue climb. Then try the Sun or the Fan and press Start the clock.',
  toy:function(api){
    var S=api.state;
    var HRS=[0,2,4,8,12,24],DYE=[0,.35,1,1,1,1],NEEDS=[30,20,10];
    S.ti=0;S.dye=0;S.edge=0;S.tint=0;S.sun=false;S.fan=false;S.path=false;S.run=false;S.p=0;S.need=30;S.spin=0;S.t=0;
    var st=api.stepper('Hours: 0',0,5,0,function(v){S.ti=v;setLab(v);});
    function setLab(v){var l=st&&st.querySelector&&st.querySelector('.lab');if(l)l.textContent='Hours: '+HRS[v];}
    api.toggle('Sun',function(on){S.sun=on;});
    api.toggle('Fan',function(on){S.fan=on;});
    api.button('Start the clock',function(){S.need=NEEDS[(S.sun?1:0)+(S.fan?1:0)];S.p=0;S.run=true;if(window.SFX&&SFX.tap)SFX.tap();},'go big');
    api.toggle('Show the path',function(on){S.path=on;});
    api.onTick(function(dt){
      S.t+=dt;
      S.dye+=(DYE[S.ti]-S.dye)*Math.min(1,dt*1.6);
      S.edge+=((S.ti>=4?1:0)-S.edge)*Math.min(1,dt*1.6);
      S.tint+=((S.ti>=5?1:(S.ti>=4?.25:0))-S.tint)*Math.min(1,dt*1.6);
      S.spin+=dt*(S.fan?14:0);
      if(S.run){S.p+=dt/4;if(S.p>=1){S.p=1;S.run=false;api.ran({need:S.need});api.say('Misted! Read the clock. Try the Sun and the Fan, then start the clock again.');}}
    });
    function mix(a,b,t){return 'rgb('+Math.round(a[0]+(b[0]-a[0])*t)+','+Math.round(a[1]+(b[1]-a[1])*t)+','+Math.round(a[2]+(b[2]-a[2])*t)+')';}
    function petal(cx,cy,ang){
      ctx.save();ctx.translate(cx,cy);ctx.rotate(ang);
      ctx.beginPath();ctx.ellipse(0,-15,9,15,0,0,7);
      ctx.fillStyle=mix([255,255,255],[120,190,245],S.tint*.8);ctx.fill();
      ctx.strokeStyle=mix([205,214,220],[47,143,224],S.edge);ctx.lineWidth=2+S.edge*1.5;ctx.stroke();
      ctx.restore();
    }
    function leaf(x,y,rx,ry,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,7);ctx.fillStyle='#5fae5a';ctx.fill();ctx.strokeStyle='#3f7d3a';ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.moveTo(-rx+4,0);ctx.lineTo(rx-4,0);ctx.stroke();ctx.restore();}
    function badge(n,x,y){circ(x,y,11,'#e8742a','#fff',2);txt(String(n),x,y+6,17,'#fff','center','800');}
    api.onDraw(function(){
      ctx.fillStyle='#f6ecd6';ctx.fillRect(0,0,520,340);
      /* left: celery and a white flower in blue water */
      txt('Celery and a flower',120,22,17,'#17395c','center');
      rr2(85,250,70,72,8);ctx.fillStyle='#dff1f8';ctx.fill();ctx.strokeStyle='#8fb8d0';ctx.lineWidth=3;ctx.stroke();
      rr2(88,266,64,53,6);ctx.fillStyle='#4aa3e8';ctx.fill();
      leaf(93,112,13,6,.5);leaf(113,112,13,6,-.5);
      rr2(95,116,16,198,6);ctx.fillStyle='#bfe3a0';ctx.fill();ctx.strokeStyle='#8fbf6a';ctx.lineWidth=2;ctx.stroke();
      rr2(135,84,10,230,4);ctx.fillStyle='#8cc474';ctx.fill();ctx.strokeStyle='#5f9a4c';ctx.lineWidth=2;ctx.stroke();
      var top=266-S.dye*(266-118),ftop=266-S.dye*(266-86);
      if(S.dye>.01){ctx.fillStyle='#2f8fe0';ctx.fillRect(100,top,6,266-top+30);ctx.fillRect(138,ftop,4,266-ftop+30);}
      for(var i=0;i<6;i++)petal(140,76,-1.25+i*.5);
      circ(140,76,6,'#ffd166');
      txt('Hours: '+HRS[S.ti],10,60,20,'#17395c','left');
      /* right: a leafy pot in a clear bag */
      txt('Plant in a bag',340,22,17,'#17395c','center');
      if(S.sun){ctx.fillStyle='#ffd166';circ(470,48,16,'#ffd166','#f2a81c',2);for(var r=0;r<8;r++){var a=r*Math.PI/4;line2(470+Math.cos(a)*22,48+Math.sin(a)*22,470+Math.cos(a)*31,48+Math.sin(a)*31,'#f2a81c',3);}}
      else{circ(470,48,16,'#e3e0d8','#c9c4b8',2);}
      txt(S.sun?'Sun on':'Sun off',470,92,17,'#46647f','center');
      ctx.fillStyle='#8a5a34';ctx.beginPath();ctx.moveTo(310,272);ctx.lineTo(370,272);ctx.lineTo(364,316);ctx.lineTo(316,316);ctx.closePath();ctx.fill();
      ctx.fillStyle='#5a3a22';ctx.fillRect(311,272,58,12);
      ctx.strokeStyle='#f3ead2';ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(340,284);ctx.lineTo(328,304);ctx.moveTo(340,284);ctx.lineTo(352,306);ctx.moveTo(340,284);ctx.lineTo(340,310);ctx.stroke();
      ctx.strokeStyle='#4f8f45';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(340,272);ctx.lineTo(340,130);ctx.stroke();
      leaf(312,150,26,10,-.4);leaf(368,172,28,10,.3);leaf(312,214,26,10,.25);leaf(366,232,26,10,-.2);leaf(340,126,12,18,0);
      rr2(285,80,110,192,18);ctx.fillStyle=S.sun?'rgba(255,236,170,.30)':'rgba(215,238,250,.28)';ctx.fill();ctx.strokeStyle='#8fb8d0';ctx.lineWidth=3;ctx.stroke();
      var nd=Math.floor(S.p*18);
      for(var d=0;d<nd;d++){var dx=296+((d*37)%88),dy=92+((d*53)%150);circ(dx,dy,4,'rgba(255,255,255,.95)','#9ac4de',1.5);}
      /* fan */
      ctx.save();ctx.translate(262,175);circ(0,0,15,'#fff','#8e9aa6',2);ctx.rotate(S.spin);
      for(var b=0;b<3;b++){ctx.rotate(Math.PI*2/3);ctx.beginPath();ctx.ellipse(0,-8,4,8,0,0,7);ctx.fillStyle=S.fan?'#4a8fc4':'#b4bec8';ctx.fill();}
      ctx.restore();
      txt(S.fan?'Fan on':'Fan off',262,212,17,'#46647f','center');
      if(S.fan){for(var w=0;w<3;w++){var wy=160+w*15,wx=((S.t*60+w*9)%14);line2(272+wx,wy,282+wx*.4,wy,'#8fb8d0',2);}}
      /* clock */
      circ(466,262,26,'#fff','#17395c',3);
      for(var k=0;k<12;k++){var ka=k*Math.PI/6;line2(466+Math.cos(ka)*21,262+Math.sin(ka)*21,466+Math.cos(ka)*25,262+Math.sin(ka)*25,'#8e9aa6',2);}
      var mins=S.p*S.need,ha=-Math.PI/2+mins/60*Math.PI*2;
      line2(466,262,466+Math.cos(ha)*19,262+Math.sin(ha)*19,'#e2574c',3);circ(466,262,3,'#17395c');
      txt(Math.round(mins)+' min',466,312,18,'#17395c','center');
      /* the path */
      if(S.path){
        arrow(322,286,334,300,'#e8742a',4);badge(1,314,282);
        arrow(352,306,343,282,'#e8742a',4);badge(2,364,298);
        arrow(340,262,340,142,'#e8742a',5);badge(3,356,248);
        arrow(364,186,380,212,'#e8742a',4);badge(4,393,204);   /* a short arrow leaving the underside of a leaf: a long one read as water going back down */
        txt('1 soil',408,126,17,'#e8742a','left');txt('2 root hairs',408,150,17,'#e8742a','left');txt('3 tubes up',408,174,17,'#e8742a','left');txt('4 out of leaf',408,198,17,'#e8742a','left');
      }
      txt('pretend numbers',260,336,17,'#8a7a5a','center','700');
    });
  },
  reveal:[
    {who:'nasreen',face:'happy',say:function(E){
      if(E.pred==='stalk')return 'You said low in the stalk. Yes! The blue starts at the bottom and climbs. The petals turn blue last.';
      if(E.pred==='petals')return 'You said the petals first. Look again: the stalk turned blue first, low down. The petals came last.';
      return 'You said nowhere. But the blue did go in, at the bottom of the stalk, and it climbed all the way up.';}},
    {who:'idris',face:'happy',say:'Aha, my lens! It was round my neck all along. Now look at the root of this cress seedling. See the white fluff?'},
    {who:'idris',face:'think',say:'The fluff is made of {{root-hair|root hairs}}. Each one is a tiny part of a single {{cell}} that pokes into the soil. It is far thinner than a hair on your head.'},
    {who:'kachu',face:'think',say:'Kachu... drinks... with mouth. Jasmine drinks... with feet?'},
    {who:'nasreen',face:'smug',say:'Close! The roots do the drinking, and they sit underground a bit like feet. A plant has no mouth at all.'},
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},say:'Apium graveolens is the scientific name for celery. Look at the blue lines in its stalk! They are tiny tubes full of blue water.'},
    {who:'idris',face:'happy',say:'Those tubes are called {{xylem}}. They run up the root and the stem and into every leaf, like thin straws. The water climbs inside them.'},
    {who:'idris',face:'think',say:'A second set of tubes does a different job. It carries sugar, made in the leaves by {{photosynthesis}}, to the rest of the plant.'},
    {who:'idris',face:'wow',say:'At the top, water slips out of the leaf as an invisible gas, through tiny holes, mostly under the leaf. That is {{transpiration}}. Sun and wind make it faster.'},
    {who:'nasreen',face:'think',say:'Our toy is pretend, remember. A real bag would keep the wind out. On a leaf with no bag, wind really does speed things up.'},
    {who:'rafi',face:'cheer',say:'More water, more happy plant! Glug, glug, glug...'},
    {who:'nasreen',face:'smug',say:'Plants drown too, young man. Roots need air as well as water.'},
    {who:'nasreen',face:'happy',say:'So remember: roots drink water, tiny tubes carry it up, and it escapes from the leaves.'},
    {who:'narrator',say:'They tuck the jasmine back into its blue pot and wash the soil off their hands. Inaya takes one last look at the pot, and stops.'},
    {who:'inaya',face:'wow',say:'Look! A white crust rings the rim of the pot, and it dusts the top of the soil too. What is it?'},
    {who:'nasreen',face:'think',say:'I will not taste it. I know it by sight. That is salt. I have seen it on pots by the sea-shore.'}
  ],
  why:[
    {q:'But WHY does the water climb up? Nobody is pushing it!',a:'As water escapes from the leaves, more is pulled up the tubes behind it. It is a bit like drinking through a straw.'},
    {q:'But WHY are most of the tiny holes under the leaf?',a:'The underside is out of the hot sun, so the plant loses less water than if the holes sat on top.'},
    {q:'But WHY does a plant need so much water?',a:'Some is used to make food, and water inside the cells keeps the plant firm. With too little, a plant droops.'}
  ],
  turn:[
    {type:'teach',c:'water-path',q:'Kachu found a label on an old watering can: "Spray the leaves. Plants drink through their leaves." Is the label right?',opts:[{t:'Yes, leaves soak up the spray and send it downwards',m:'water-leafdrink'},'No, roots take water in and tiny tubes carry it up',{t:'No, the flower drinks it first, then shares it',m:'water-flowerdrink'}],a:1,hint:'Think about the blue water in the jar. Where did it go in, and which way did it climb?',why:'Most water goes in at the roots and climbs up the xylem tubes to the leaves.'},
    {type:'num',c:'water-leaves',q:'In the toy, switch the Sun and the Fan both on and start the clock. How many minutes did the bag take to mist?',a:10,unit:'min',min:0,max:40,step:10,wrong:{'30':'water-wind'},hint:'Press Sun, press Fan, then Start the clock. Read the number under the clock.',why:'With Sun and Fan both on, the clock reads 10 minutes. Wind and sun make water escape faster.'},
    {c:'water-path',q:'Rafi builds a big model. Thick string stands for a hair from his head. What should stand for a root hair?',opts:[{t:'The same string, as hairs are all alike',m:'water-hairthick'},'A fat rope, as roots must be strong','Fine thread, much thinner than the string'],a:2,hint:'A root hair is part of one cell. How big are cells?',why:'One cell is too small to see without help, and a root hair is part of just one. So its model must be much thinner than the head hair.'},
    {c:'water-leaves',q:'Inaya has a microscope and a bean leaf. Which side should she check first to find the most tiny holes?',opts:[{t:'The side facing the sun',m:'water-tophole'},'The side facing down','The edge round the rim'],a:1,hint:'On which side would the holes lose less water on a hot day?',why:'Most of the holes are on the underside of the leaf, the side facing down.'},
    {c:'water-leaves',q:'The roots take in a big cup of water. What happens to most of it?',opts:['It escapes from the leaves as an invisible gas',{t:'The plant stores every drop and gets much heavier',m:'water-keepall'},{t:'It flows back down the tubes to the soil',m:'water-down'}],a:0,hint:'Think of the drops on the clear bag. Where did they come from?',why:'Most of the water escapes from the leaves as an invisible gas. The plant keeps only a small share.'},
    {type:'num',hard:true,c:'water-leaves',q:'Use the toy. How many minutes faster is Sun and Fan together than still air with neither on?',a:20,unit:'min',min:0,max:40,step:10,hint:'Start the clock with neither on and note the minutes. Then with both on. Take one from the other.',why:'Still air took 30 minutes and Sun and Fan together took 10, so 30 - 10 = 20 minutes faster.'},
    {transfer:true,c:'water-leaves',q:'Wet washing hangs on a line. Which day dries it fastest?',opts:[{t:'A calm day, as wind slows drying',m:'water-wind'},'A cloudy day with no wind','A dry, windy day with bright sun'],a:2,hint:'Think of how the Sun and the Fan changed the clock in the toy.',why:'Wind and sun carry water away faster, from washing and from leaves.'}
  ],
  more:[
    {c:'water-path',q:'A tall lily stands in a vase. Its flower is high above the water. How does water reach it?',opts:[{t:'The petals soak it up from the air',m:'water-flowerdrink'},'Up thin tubes inside the stem',{t:'Leaves drink it from the air',m:'water-leafdrink'}],a:1,why:'Water goes into the cut stem and climbs the xylem tubes to the flower.'},
    {c:'water-path',type:'fill',q:'A tomato plant grows in a pot. It takes in most of its water through its ___.',bank:['roots',{t:'leaves',m:'water-leafdrink'},{t:'flowers',m:'water-flowerdrink'}],a:'roots',why:'Water soaks into the roots from the soil, then climbs up to the rest of the plant.'},
    {c:'water-leaves',q:'A tree has plenty of water at its roots. The day turns warm and windy. What happens to the water in its leaves?',opts:[{t:'It escapes more slowly, as wind holds it in',m:'water-wind'},{t:'It stays in, as trees keep every drop',m:'water-keepall'},'It escapes faster from tiny holes, mostly underneath'],a:2,why:'Warm, moving air carries water away from the leaves faster, just as it dries a puddle faster.'},
    {c:'water-leaves',q:'Grease can block the tiny holes in an oak leaf. On which side would grease save the most water?',opts:['On the lower side',{t:'On the sunny top side',m:'water-tophole'},{t:'Neither, it loses none',m:'water-keepall'}],a:0,why:'Most of the tiny holes are underneath, so blocking that side saves the most water.'}
  ],
  recall:[
    {c:'cell-parts',q:'Of these two, which cell has a stiff wall round it: an onion skin cell or a cheek cell?',opts:['Just the onion skin cell',{t:'Both, as cheeks have walls too',m:'cell-animalwall'},'Neither cell has a wall'],a:0,hint:'Plant cells have a wall. Which of the two is from a plant?',why:'Plant cells such as onion skin have a wall. Animal cells, like cheek cells, do not.'},
    {c:'photo-food',q:'A bean plant stands in a pot of soil on a sunny sill. What does it use to make its food?',opts:[{t:'Soil, which it eats bit by bit',m:'photo-soil'},{t:'Sunlight, which is its food',m:'photo-sunfood'},'Water and carbon dioxide, using light'],a:2,hint:'Soil gives water and minerals. What else goes into making sugar?',why:'Plants make their own food from carbon dioxide and water, using light trapped by chlorophyll.'},
    {c:'photo-light',q:'Pondweed gives off lots of bubbles under a bright lamp. What happens to the bubbles if the lamp is switched off?',opts:[{t:'They carry on as before in the dark',m:'photo-dark'},'They slow down or stop','They get faster and faster'],a:1,hint:'The bubbles show food being made. What does that need?',why:'Making food needs light, so with no light there are fewer bubbles or none.'}
  ],
  gadget:{id:'dye-jar',name:'Dye Jar',line:'Blue water in, blue petals out. Watch the climb.'},
  next:{beats:[
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'Wet soil. A salty crust. And cells pulled in from their walls. These clues fit together somehow.'},
    {who:'idris',face:'happy',say:'I have an idea, and it needs a potato, some salt and a ruler.'},
    {who:'rafi',face:'cheer',say:'A potato? Finally, a case with snacks!'}
  ],teaser:'The salty squeeze'}
});
})();
