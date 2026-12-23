/* Biology, World 1 chapter 4 of 6, "Plants Make Their Own Food" (photosynthesis, chlorophyll, carbon dioxide, the starch test).
   Serial: "The Case of the Drooping Jasmine", clue 4: the jasmine leaf has light and makes starch, so it is not hungry. Room 1.4. */
(function(){
/* ---------- the words this chapter introduces ---------- */
PL.word({id:'photosynthesis',w:'photosynthesis',say:'foh-toh-SIN-thuh-sis',room:'1.4',mean:'How a green plant makes its own food: it uses light to turn carbon dioxide and water into sugar, and it gives out oxygen.',ex:'The pondweed made bubbles of oxygen by photosynthesis, and the bubbles came faster under a brighter lamp.',root:'From two Greek words: "photo", light, and "synthesis", putting together. Photosynthesis means putting things together with light.',ur:'ضیائی تالیف',formal:'The process in which plants make glucose from carbon dioxide and water, using light energy trapped by chlorophyll, and release oxygen. Carbon dioxide + water -> glucose + oxygen (in the light, with chlorophyll). The glucose is used for energy and growth and is stored as starch.'});
PL.word({id:'chlorophyll',w:'chlorophyll',say:'KLOR-uh-fil',room:'1.4',mean:'The green stuff in leaves that traps light. It sits inside tiny green parts in the cells of green plants.',ex:'The chlorophyll in the leaf traps the light, so the leaf can make food.',root:'From two Greek words: "chloros", pale green, and "phyllon", a leaf. It means "the green of the leaf".',ur:'سبزینہ',formal:'The green pigment that absorbs light energy for photosynthesis. It is found inside chloroplasts in the cells of the green parts of plants.'});
PL.word({id:'carbon-dioxide',w:'carbon dioxide',say:'KAR-bun dy-OK-side',room:'1.4',mean:'A gas in the air. There is only a little of it, but plants take it in through their leaves and use it to make food. We breathe it out.',ex:'The leaf took in carbon dioxide from the air and water from the roots to make sugar.',root:'"Carbon" comes from the Latin for charcoal. "Dioxide" means it has two parts of oxygen joined to the carbon.',ur:'کاربن ڈائی آکسائیڈ',formal:'A gas, CO2, about 0.04% of air. Plants take it in for photosynthesis. Animals and plants release it in respiration.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'photo-food',name:'Plants make their own food',world:'w1',room:'1.4',
  sum:'Plants make their own food, sugar, from carbon dioxide and water, using light trapped by chlorophyll. Extra sugar is stored as starch. Soil gives water and minerals, not food. Plants also use oxygen to get energy out of their food, day and night, like us.',
  dinner:'A pot of soil sits under a growing bean for weeks, and the soil level barely drops. Where did the bean get its food? (From air and water, using light.) Does a plant need oxygen at night? (Yes, to get energy out of its food.)',
  home:'Ask a grown-up to help: put a pot plant in a dark cupboard for a week and another on the window sill. Compare the leaves, and see how the shoots lean towards the window. Wash your hands after touching soil.'});
NEXT.concept({id:'photo-light',name:'No light, no food-making',world:'w1',room:'1.4',
  sum:'More light means more bubbles of oxygen from pondweed. With no light there are none. Starch is found only where light fell on the leaf. Shoots grow towards the light.',
  dinner:'Why did the half of the leaf under foil stay orange-brown after the iodine drop? (No light reached it, so it made no starch.)',
  home:'Lay a coin or a paper star on a green leaf of a pot plant for a few days, with a grown-up. Take it off and look: the covered part may look paler, because it got no light.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'photo-soil',c:'photo-food',kid:'Look at a pot after weeks of growing: it is still full. A plant makes food from air and water, using light. Soil gives water and minerals.',parent:'Your child may think a plant eats the soil it grows in.',talk:'Ask: "A tree grows for years in the same spot. Does the ground get lower and lower?"'});
NEXT.misc({id:'photo-dark',c:'photo-light',kid:'With no light, a leaf cannot make new food. Pondweed in the dark makes no bubbles of oxygen.',parent:'Your child may think photosynthesis goes on in the dark.',talk:'Ask: "What happened to the bubbles when the lamp was off? What does that tell you?"'});
NEXT.misc({id:'photo-gasswap',c:'photo-food',kid:'It is easy to swap the two gases round. To make food, a plant takes in carbon dioxide and gives out oxygen. It uses some oxygen too, for energy.',parent:'Your child may have swapped the gases: plants take in carbon dioxide for food-making.',talk:'Ask: "The bubbles from pondweed are oxygen. So is oxygen going in or coming out when food is made?"'});
NEXT.misc({id:'photo-iodine',c:'photo-light',kid:'Check the leaf test: the lit half turned blue-black, so that half has starch. The orange-brown half has none.',parent:'Your child may have reversed the iodine test colours.',talk:'Ask: "Which half turned blue-black, the half that had light or the half under foil? What does that say about starch?"'});
NEXT.misc({id:'photo-sunfood',c:'photo-food',kid:'Many people first think sunlight is the food. Light is the energy a leaf uses to make sugar from carbon dioxide and water.',parent:'Your child may think plants eat sunlight rather than use it to make sugar.',talk:'Ask: "Can the leaf make sugar in a dark cupboard? So what does the light do?"'});
NEXT.misc({id:'photo-norespire',c:'photo-food',kid:'Plants use oxygen day and night to get energy out of food, just like us. In bright daylight they make more than they use.',parent:'Your child may think plants only give out oxygen and never use any.',talk:'Ask: "Does a plant need energy at night? Where does it get it from?"'});
NEXT.misc({id:'photo-paint',c:'photo-food',kid:'Chlorophyll is more than a colour. It traps the light that a leaf uses to make food.',parent:'Your child may think chlorophyll only gives leaves their colour.',talk:'Ask: "Why would a plant need to be green? What could the green stuff be doing with the light?"'});

/* ---------- numbers the toy and the story share ----------
   Lamp dark / dim / medium / bright gives 0 / 4 / 8 / 12 bubbles a minute ("pretend numbers" on the canvas).
   Iodine on a leaf half-covered in foil all day: lit half blue-black, foil half orange-brown.
   Window side on: the bean shoot bends towards the window. ran() after the iodine drop. */

function ico(inner){return '<svg viewBox="0 0 100 100" aria-hidden="true">'+inner+'</svg>';}
function bubbles(n){var s='<rect x="30" y="20" width="40" height="66" rx="8" fill="#d6edf7" stroke="#8fb8d0" stroke-width="4"/><path d="M36 86 q4 -26 -2 -44 M50 86 q-4 -30 2 -50 M64 86 q4 -22 -2 -40" stroke="#3f9a3a" stroke-width="4" fill="none"/>',i,pts=[[44,48],[56,40],[50,60],[62,32],[40,30],[58,56]];
  for(i=0;i<n;i++)s+='<circle cx="'+pts[i][0]+'" cy="'+pts[i][1]+'" r="3.5" fill="#fff" stroke="#8fb8d0" stroke-width="1.5"/>';return ico(s);}

NEXT.episode({
  id:'w1-leaf',title:'Plants Make Their Own Food',world:'w1',room:'1.4',age:'8+',scene:'glasshouse',
  concepts:['photo-food','photo-light'],
  words:['photosynthesis','chlorophyll','carbon-dioxide'],

  hook:[
    {who:'narrator',say:'In the Glasshouse, a jar of pondweed waits beside the brightest lamp. Rafi leans over the drooping jasmine, holding something small between two fingers.'},
    {who:'rafi',face:'cheer',say:'Poor jasmine, you look hungry! Here is a crumb of my samosa. I saved it. I almost did not eat it. Almost.'},
    {who:'idris',face:'worry',holds:{idris:'lens'},say:'Thank you, Rafi, but the jasmine says no. It has no mouth. Please keep the crumb out of the pot.'},
    {who:'rafi',face:'wow',say:'Wait, wait, wait! Then what does a plant eat? Soil, right? The roots are in the soil. The soil gets eaten.'},
    {who:'idris',face:'think',say:'If plants ate soil, the pot would empty. Has it, Rafi? Go and look.'},
    {who:'narrator',say:'Rafi looks. The pot is as full as the day it was filled, right up to the blue rim.'},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'Same pot, same soil, and the jasmine has been growing for weeks. So where does a plant\'s food come from?'}
  ],

  predict:{
    q:'The blinds are down. Dr Idris switches the lamp OFF over the jar of pondweed. How many bubbles come out in a minute?',
    c:'photo-light',truth:'none',
    opts:[
      {k:'none',label:'None at all',icon:bubbles(0)},
      {k:'same',label:'Just as many as before',icon:bubbles(5),m:'photo-dark'},
      {k:'more',label:'More: it is resting',icon:bubbles(6),m:'photo-dark'}
    ]
  },
  toyTip:'Turn the lamp from dark to bright. The bubbles are speeded up, so read the counter. Then press "Iodine drop", and switch on "Window side".',

  toy:function(api){
    var S=api.state,PI=Math.PI;
    var INK='#17395c',GREY='#46647f';
    var BUB=[0,4,8,12],LN=['dark','dim','medium','bright'];
    S.lamp=2;S.list=[];S.acc=0;S.clock=0;S.iod=0;S.drop=false;S.win=false;S.bend=0;

    api.stepper('Lamp: dark · dim · medium · bright',1,4,3,function(v){
      S.lamp=v-1;
      api.say('Lamp '+LN[S.lamp]+': '+BUB[S.lamp]+' bubbles a minute. (Pretend numbers, to keep it simple.)'+(S.lamp===0?' No light, no bubbles.':''));
    });
    api.button('Iodine drop',function(){
      S.drop=true;S.iod=0;
      api.say('The lit half turned blue-black: starch! The half under foil all day stays orange-brown: no starch.');
      api.ran({lamp:S.lamp,bubbles:BUB[S.lamp],iodine:true});
    },'go big');
    api.toggle('Window side',function(on){
      S.win=on;
      api.say(on?'Light now comes from the window side. Watch the bean shoot lean towards it.':'No window light: the shoot grows straight up.');
    });
    api.cleanup=function(){S.list=[];};

    api.onTick(function(dt){
      var i,b,rate=BUB[S.lamp]/6;
      dt=clamp(dt,.001,.05);S.clock+=dt;
      S.acc+=dt*rate;
      while(S.acc>=1){S.acc-=1;if(S.list.length<30)S.list.push({x:60+Math.random()*50,y:236,vy:60+Math.random()*30,ph:Math.random()*6});}
      for(i=S.list.length-1;i>=0;i--){b=S.list[i];b.y-=b.vy*dt;if(b.y<128)S.list.splice(i,1);}
      if(S.drop&&S.iod<1)S.iod=Math.min(1,S.iod+dt/2);
      S.bend+=((S.win?1:0)-S.bend)*Math.min(1,dt*1.6);
    });

    function lerp(a,b,t){return a+(b-a)*t;}
    function mix(c1,c2,t){var a=parseInt(c1.slice(1),16),b=parseInt(c2.slice(1),16),r=Math.round(lerp(a>>16,b>>16,t)),g=Math.round(lerp((a>>8)&255,(b>>8)&255,t)),bl=Math.round(lerp(a&255,b&255,t));return '#'+((r<<16)|(g<<8)|bl).toString(16).padStart(6,'0');}

    /* ---- A: pondweed jar and lamp ---- */
    function drawJar(){
      var i,b,n=BUB[S.lamp],glow=S.lamp/3;
      panel(4,6,170,328,'rgba(255,253,246,.9)','#cfe0ee');
      txt('Pondweed',89,28,19,'#7a4a12','center');
      /* lamp and light */
      if(S.lamp>0){ctx.fillStyle='rgba(255,236,140,'+(.12+glow*.28)+')';ctx.beginPath();ctx.moveTo(70,66);ctx.lineTo(108,66);ctx.lineTo(150,150);ctx.lineTo(28,150);ctx.closePath();ctx.fill();}
      ctx.fillStyle='#46647f';ctx.beginPath();ctx.moveTo(68,66);ctx.lineTo(110,66);ctx.lineTo(100,42);ctx.lineTo(78,42);ctx.closePath();ctx.fill();
      circ(89,68,7,S.lamp>0?'#ffe27a':'#9aa7b3');
      /* jar */
      rr2(44,126,90,126,10);ctx.fillStyle='rgba(191,228,245,.8)';ctx.fill();ctx.strokeStyle='#8fb8d0';ctx.lineWidth=4;ctx.stroke();
      for(i=0;i<4;i++){ctx.strokeStyle='#3f9a3a';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(62+i*15,248);ctx.quadraticCurveTo(62+i*15+(i%2?9:-9),200,64+i*15+Math.sin(S.clock*2+i)*3,168);ctx.stroke();}
      for(i=0;i<S.list.length;i++){b=S.list[i];circ(b.x+Math.sin(S.clock*3+b.ph)*3,b.y,4,'rgba(255,255,255,.9)','#8fb8d0',1.5);}
      /* counter */
      rr2(30,262,118,40,10);ctx.fillStyle=n>0?'#dff3e3':'#eceff2';ctx.fill();
      txt(String(n),89,291,26,INK,'center');
      txt('bubbles a minute',89,320,17,GREY,'center');
      txt('pretend numbers',89,150,17,'#a2371f','center');
    }
    /* ---- B: the leaf under foil and the iodine drop ---- */
    function leafPath(){ctx.beginPath();ctx.moveTo(184,130);ctx.quadraticCurveTo(260,52,338,130);ctx.quadraticCurveTo(260,208,184,130);ctx.closePath();}
    function drawLeaf(){
      var t=S.iod,cl=mix('#5fae4a','#d9a04a',t),cr=mix('#5fae4a','#1d1b4a',t);
      panel(178,6,168,328,'rgba(255,253,246,.9)','#cfe0ee');
      txt('Leaf test',262,28,19,'#7a4a12','center');
      ctx.save();leafPath();ctx.clip();
      ctx.fillStyle=cl;ctx.fillRect(180,50,80,170);ctx.fillStyle=cr;ctx.fillRect(260,50,90,170);
      if(!S.drop){ctx.fillStyle='#c7ced4';ctx.fillRect(180,50,80,170);line2(190,60,250,200,'rgba(255,255,255,.7)',3);line2(214,60,258,160,'rgba(255,255,255,.5)',3);}
      ctx.restore();
      leafPath();ctx.strokeStyle='#3f7d3a';ctx.lineWidth=3;ctx.stroke();
      line2(186,130,336,130,S.drop?'rgba(255,255,255,.25)':'#3f7d3a',2);
      if(S.drop&&t<.5){circ(262,60+t*160,7,'#c46a1a');rr2(256,18,12,34,4);ctx.fillStyle='#8a6a4a';ctx.fill();}
      txt(S.drop?'foil half:':'under foil',262,244,17,GREY,'center');
      txt(S.drop?'orange-brown':'all day',262,266,17,'#9a5a12','center');
      txt(S.drop?'light half:':'in the light',262,296,17,GREY,'center');
      txt(S.drop?'blue-black':'all day',262,318,17,S.drop?'#1d1b4a':GREY,'center');
    }
    /* ---- C: the bean pot and the window ---- */
    function drawBean(){
      var bx=430,top=178,tx=bx+S.bend*38,ty=top+S.bend*8,w=S.win?1:0.15;
      panel(350,6,166,328,'rgba(255,253,246,.9)','#cfe0ee');
      txt('Bean pot',433,28,19,'#7a4a12','center');
      /* window */
      rr2(468,44,40,100,6);ctx.fillStyle=S.win?'#fff4b8':'#a9b8c6';ctx.fill();ctx.strokeStyle='#8a5a34';ctx.lineWidth=4;ctx.stroke();
      line2(488,44,488,144,'#8a5a34',3);line2(468,94,508,94,'#8a5a34',3);
      if(S.win){var k;for(k=0;k<3;k++)arrow(462,70+k*34,420-Math.sin(S.clock*4+k)*4,86+k*34,'#e8b830',3);}
      /* pot, stem, leaves */
      ctx.fillStyle='#c4764a';ctx.beginPath();ctx.moveTo(396,262);ctx.lineTo(462,262);ctx.lineTo(454,306);ctx.lineTo(404,306);ctx.closePath();ctx.fill();
      ctx.fillStyle='#6b4426';ctx.fillRect(394,254,70,10);
      ctx.strokeStyle='#4f9a47';ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(bx,256);ctx.quadraticCurveTo(bx,top+30,tx,ty);ctx.stroke();
      ctx.fillStyle='#64b058';ctx.beginPath();ctx.ellipse(tx-14,ty-4,16,8,-.5,0,PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(tx+14,ty-8,16,8,.5,0,PI*2);ctx.fill();
      txt(S.win?'leans to the light':'grows straight up',433,326,17,GREY,'center');
      ctx.globalAlpha=1;
    }

    api.onDraw(function(){
      ctx.fillStyle='#e9f3dc';ctx.fillRect(0,0,520,340);
      drawJar();drawLeaf();drawBean();
    });
  },

  reveal:[
    {who:'idris',face:'happy',say:function(E){return E.pred==='none'?'You said none. Right! With the lamp off, the pondweed made 0 bubbles.':(E.pred==='same'?'You said just as many. Not quite: with the lamp off, the pondweed made 0 bubbles.':'You said more, because it rests. Not quite: with the lamp off, the pondweed made 0 bubbles.');}},
    {who:'idris',face:'smug',holds:{idris:'lens'},say:'The brighter the lamp, the more bubbles. The bubbles are mostly oxygen. The pondweed is making something, and it needs light to do it.'},
    {who:'inaya',face:'think',say:'A leaf takes in {{carbon-dioxide}}, a gas in the air. The roots bring water up. The leaf joins them together, but only when light is there.'},
    {who:'idris',face:'happy',say:'What traps the light? Think of the leaf {{cell|cells}} we saw. In the green ones are tiny green parts called chloroplasts, full of {{chlorophyll}}, the green stuff that traps light.'},
    {who:'idris',face:'cheer',say:'With light, the leaf turns carbon dioxide and water into sugar, and oxygen comes out as bubbles. That is {{photosynthesis}}: making food with light. The leaf, an {{organ}}, is a tiny food factory.'},
    {who:'inaya',face:'think',say:'The sugar feeds the plant. Extra sugar is stored as starch: a store of food made of lots of sugar joined in a chain. The soil gives water and minerals, tiny bits that keep it healthy, but not food.'},
    {who:'idris',face:'smug',say:'Now the starch test. This plant stood in the dark first, to use up its old starch. Goggles on: iodine can hurt eyes. The hot step is a grown-up job. Iodine is orange-brown, and turns blue-black with starch.'},
    {who:'inaya',face:'happy',say:'The half in the light turned blue-black: it made starch. The half under foil all day stayed orange-brown. No light, no starch.'},
    {who:'kachu',face:'think',say:'Kachu... eats... dandelion. Dandelion... eats... sunlight?'},
    {who:'idris',face:'cheer',say:'Nearly! It makes food USING sunlight. The light is the energy, not the food. And look at the bean pot: the shoot leans towards the window, for more light.'},
    {who:'rafi',face:'think',say:'So plants never need oxygen? They just give it away?'},
    {who:'idris',face:'happy',say:'They need some too, day and night, to get energy out of their food, like us. In bright light they make more oxygen than they use, so bubbles come out. My tea is cold again.'},
    {who:'idris',face:'happy',holds:{idris:'lens'},say:'Now our jasmine. I put a leaf through the same test. Goggles on, iodine dropped... Blue-black! It has light, and it is making starch. It is not hungry.'}
  ],

  why:[
    {q:'But WHY does a plant not need to eat?',a:'It makes its own food in its leaves. It uses light to turn carbon dioxide and water into sugar. The sugar feeds the plant, and extra sugar is stored as starch.'},
    {q:'But WHY do the bubbles come faster in brighter light?',a:'More light means the leaf makes food faster. Making food also makes oxygen, and the oxygen leaves as bubbles. So, up to a point, more light gives more bubbles.'},
    {q:'But WHY is the leaf green?',a:'The green is chlorophyll, the stuff that traps light. It is not there just for its colour. Without it, the leaf could not make food.'},
    {q:'But WHY do plants need oxygen if they give it out?',a:'Like us, a plant gets energy out of its food, and for that it uses oxygen, day and night. In bright daylight it makes more oxygen than it uses, so some leaves the plant.'}
  ],

  turn:[
    {type:'num',c:'photo-light',q:'Look at the toy. With the lamp on bright, how many bubbles come out in a minute?',a:12,unit:'bubbles a minute',min:0,max:16,step:1,
      hint:'Set the lamp to bright, then read the counter. These are pretend numbers.',
      why:'On bright, the toy shows 12 bubbles a minute. More light, more bubbles.'},
    {c:'photo-food',q:'A leaf makes food in the light. Which gas does it take in from the air to make it?',
      opts:[{t:'Oxygen, which we all breathe in',m:'photo-gasswap'},'Carbon dioxide, which we breathe out',{t:'None: all it needs is in the soil',m:'photo-soil'}],a:1,
      hint:'The bubbles from the pondweed were oxygen. Is oxygen going in or coming out?',
      why:'The leaf takes in carbon dioxide and gives out oxygen. The gas comes from the air, not from the soil.'},
    {c:'photo-light',q:'The foil half of a leaf stays orange-brown after the iodine drop. What does that tell you?',
      opts:[{t:'Orange-brown means it is full of starch',m:'photo-iodine'},'The iodine did not reach that half','It had no light, so no starch was made'],a:2,
      hint:'Which colour means starch? Look at the lit half.',
      why:'Iodine turns blue-black where there is starch. The foil half got no light, so it made no starch and stayed orange-brown.'},
    {type:'fill',c:'photo-food',q:'The green stuff called ___ traps light inside the leaf.',bank:['chlorophyll',{t:'soil',m:'photo-soil'},{t:'paint',m:'photo-paint'}],a:'chlorophyll',
      hint:'It is more than a colour, and it is not in the ground. It does a job inside the leaf.',
      why:'Chlorophyll traps the light that the leaf uses to make food. It is not just a colour.'},
    {type:'teach',c:'photo-food',q:'Kachu cannot decide. Does a dandelion get its food from the soil, or does it make it? Help her.',
      opts:[{t:'It takes it from the soil through its roots',m:'photo-soil'},'It makes its own, using light, air and water',{t:'Sunlight is its food, and it soaks it up',m:'photo-sunfood'}],a:1,
      hint:'Remember the full pot. And what did the leaf do with the light?',
      why:'A plant makes its own food in its leaves from carbon dioxide and water, using light. Light is the energy, not the food.'},
    {type:'num',hard:true,c:'photo-light',q:'How many more bubbles a minute does the toy show on bright than on dim?',a:8,unit:'more bubbles',min:0,max:16,step:1,
      hint:'Read the counter on bright, then on dim. Take the smaller number from the bigger one.',
      why:'Bright gives 12 and dim gives 4. 12 - 4 = 8 more bubbles a minute.'},
    {c:'photo-food',transfer:true,q:'A houseplant sits in a dark room all night. What is true?',
      opts:[{t:'It keeps making food all night, in the dark',m:'photo-dark'},{t:'Plants never need oxygen, so it needs none',m:'photo-norespire'},'It needs oxygen to use its food for energy'],a:2,
      hint:'Does a plant need energy at night? Where does it come from?',
      why:'A plant gets energy out of its food with oxygen, day and night. With no light it makes no new food.'}
  ],

  more:[
    {c:'photo-food',q:'A gardener adds minerals to a tomato pot. What are they for the plant?',
      opts:[{t:'Its food, so it has no need to make any',m:'photo-soil'},'Things that keep it healthy, not its food','The gas it takes in to make its sugar with'],a:1,
      why:'Minerals help to keep a plant healthy. The plant still makes its own food in its leaves.'},
    {type:'fill',c:'photo-food',q:'A melon leaf makes sugar in the sun. Sunlight gives the leaf the ___ to do this.',bank:['energy',{t:'food',m:'photo-sunfood'},{t:'soil',m:'photo-soil'}],a:'energy',
      why:'Light is the energy for making food. The food itself is the sugar that the leaf makes.'},
    {c:'photo-light',q:'A shed has no window and no lamp. Can a strawberry plant inside it make new food?',
      opts:['No: it needs light to make food',{t:'Yes: it makes food in the dark as well',m:'photo-dark'},{t:'Yes: rich soil gives it all its food',m:'photo-soil'}],a:0,
      why:'A plant needs light to make food. In a dark shed there is none, even with good soil.'},
    {c:'photo-light',q:'A pot of cress sits beside a sunny window. Which way will its shoots bend?',
      opts:['Away from the window, to stay in the shade',{t:'Down into the pot, to eat some of the soil',m:'photo-soil'},'Towards the window, where there is more light'],a:2,
      why:'Shoots grow towards light. More light helps the leaves to make food.'}
  ],

  recall:[
    {c:'key-names',q:'A key has to tell a garden snail from an earthworm. Which question works best?',
      opts:['Does it have a shell?',{t:'Is it a dull brown colour?',m:'key-colour'},'Is it nice to look at?'],a:0,
      hint:'You need a clear yes for one creature and a clear no for the other.',
      why:'A garden snail has a shell and an earthworm has none, so this question splits them. Both can be brown, and people disagree about what is nice.'},
    {c:'cell-parts',q:'A cell from the white inside of a potato, which grows in dark soil, goes under the lens. What is inside?',
      opts:[{t:'Green parts, like every plant cell has',m:'cell-allgreen'},'A wall and nucleus, no green parts','Nothing at all: a potato is solid inside'],a:1,
      hint:'Remember the onion skin. Do green parts grow where there is no light?',
      why:'A potato grows in the dark, so its cells have a wall and a nucleus, but no tiny green parts. Only cells in green parts have them.'},
    {c:'cell-levels',q:'The heart is an organ. Which list goes from smallest to biggest?',
      opts:[{t:'The heart, then tissue, then cell',m:'cell-orderflip'},'Tissue, then cell, then the heart','Cell, then tissue, then the heart'],a:2,
      hint:'Cells join into tissues. Tissues join into an organ.',
      why:'Cells make tissues, and tissues make an organ such as the heart. So an organ is bigger than a tissue.'}
  ],

  gadget:{id:'starch-dropper',name:'Starch Dropper',line:'One drop. Blue-black means the leaf made food.'},

  next:{
    beats:[
      {who:'inaya',face:'think',say:'Not dead, not a pest, not hungry. And the soil is always wet. So it must have plenty of water.'},
      {who:'nasreen',face:'smug',radio:true,say:'Must it? Bring that jasmine to the potting shed. Let\'s look at its roots.'},
      {who:'rafi',face:'cheer',say:'Roots! I love roots. Carrots are roots. Is it lunch yet?'}
    ],
    teaser:'Thirsty roots'
  }
});
})();
