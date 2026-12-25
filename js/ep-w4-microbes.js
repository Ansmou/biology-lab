/* Biology, World 4 "The Web of Life", chapter 5: Tiny Helpers (10+). Toy: Four Balloons and the Bacteria Clock (canvas). Clue 4 of "The Case of the
   Missing Owls": crumbs from the café's open bread bin feed the mice. The cook is at the market and is not blamed.
   House rules: yeast is a fungus, alive, and lets out carbon dioxide (nothing else is said about what it makes, and never "only" gas); some microbes
   are germs, most do no harm; nobody eats bread a mouse has been at.
   Numbers the toy and the story share (pretend): balloons after 30 minutes 12 cm (yeast, sugar, warm water), 3 cm (cold water), 0 (no sugar), 0 (no
   yeast). Bacteria clock: 1, 2, 4, 8 at 0, 20, 40, 60 minutes. */
(function(){
PL.word({id:'microbe',w:'microbe',say:'MY-krohb',room:'4.5',mean:'A living thing too small to see without a microscope, such as a bacterium or a yeast.',ex:'There are microbes in soil, in yoghurt and on your skin.',root:'From two Greek words: mikros, small, and bios, life.',formal:'A microbe, or microorganism, is an organism that is too small to be seen without a microscope.'});
PL.word({id:'yeast',w:'yeast',say:'YEEST',room:'4.5',mean:'A tiny fungus that feeds on sugar and lets out bubbles of gas.',ex:'The baker stirred some yeast into the dough.',root:'From a very old English word, gist. It has a German cousin, Gischt, which means sea foam.',formal:'Yeast is a single-celled fungus used in making bread.'});
PL.word({id:'biotechnology',w:'biotechnology',say:'by-oh-tek-NOL-uh-jee',room:'4.5',mean:'Using living things, often microbes, to make useful things.',ex:'Making yoghurt is a very old kind of biotechnology.',root:'From a Greek word, bios, life, and the word technology.',formal:'Biotechnology is the use of living organisms, or parts of them, to make useful products.'});

NEXT.concept({id:'microbe-yeast',name:'Yeast: tiny, alive and hungry',world:'w4',room:'4.5',sum:'Yeast is a microbe and a fungus. It feeds on sugar and respires, and it lets out carbon dioxide. The bubbles puff up bread dough. It works faster in the warm than in the cold.',dinner:'What makes the little holes in a slice of bread?',home:'With a grown-up, stir a spoon of dried yeast and a spoon of sugar into a cup of warm water. Look again after 15 minutes. What do you see? Do not drink it: pour it away.'});
NEXT.concept({id:'microbe-helpers',name:'Microbes that help us',world:'w4',room:'4.5',sum:'Many microbes are useful. Bacteria turn milk into yoghurt, and some make medicines such as insulin. Using living things to make useful things is biotechnology. Some microbes are germs, so we still wash our hands.',dinner:'Which foods in our kitchen were made with help from microbes?',home:'With a grown-up, look for "live cultures" on a yoghurt pot. What does it tell you about how the yoghurt was made?'});

NEXT.misc({id:'microbe-all-germs',c:'microbe-helpers',kid:'Some microbes make us ill, and we call those germs. But most do us no harm, and many help us.',parent:'Your child may think every microbe is a germ.',talk:'Ask: who puffed up the bread? Who thickened the yoghurt? Did they make us ill?'});
NEXT.misc({id:'microbe-not-alive',c:'microbe-yeast',kid:'Dried yeast looks like dust, but it is resting, a bit like a dry seed. Give it warm water and sugar, and it wakes up.',parent:'Your child may think yeast is just a powder.',talk:'Ask: flour is a powder too. Would flour and warm water blow up a balloon in the same way?'});
NEXT.misc({id:'microbe-yeast-plant',c:'microbe-yeast',kid:'Yeast is a fungus, like a mushroom. It has no green parts, and it cannot make its own food.',parent:'Your child may think yeast (or bacteria) are tiny plants.',talk:'Ask: a plant makes food with light. What does yeast need to be given?'});
NEXT.misc({id:'microbe-cold-best',c:'microbe-yeast',kid:'It can seem that a cool place is best. But microbes slow down in the cold and speed up in the warm.',parent:'Your child may think microbes grow fastest in the cold.',talk:'Ask: why do we keep yoghurt in the fridge?'});
NEXT.misc({id:'microbe-gas-oxygen',c:'microbe-yeast',kid:'Yeast respires, and that lets out carbon dioxide, just as you do. It does not give out oxygen.',parent:'Your child may think the gas in the balloon is oxygen.',talk:'Ask: which gas do we breathe out more of than we breathe in?'});
NEXT.misc({id:'microbe-gas-air',c:'microbe-yeast',kid:'The balloon was closed, so no air from the room could get in. The gas came from the yeast.',parent:'Your child may think the balloon filled with air from the room.',talk:'Ask: the bottle with no yeast had air in it too. Why did its balloon stay flat?'});
NEXT.misc({id:'microbe-add-not-double',c:'microbe-helpers',kid:'Every one of them splits in two, not just one. So the number doubles each time.',parent:'Your child added the same number each time in place of doubling.',talk:'Ask: 4 bacteria each split in two. How many are there now?'});
NEXT.misc({id:'microbe-read-one',c:'microbe-yeast',kid:'That is how wide one balloon is. To find how much wider, take the small number away from the big one.',parent:'Your child read one number in place of finding the difference.',talk:'Ask: one ribbon is 7 cm and one is 5 cm. How much longer is the first?'});

var BT=function(liq,b,extra){return '<svg viewBox="0 0 100 100"><path d="M38 48 H62 V58 Q76 64 76 76 V88 Q76 96 68 96 H32 Q24 96 24 88 V76 Q24 64 38 58Z" fill="#e4f3fb" stroke="#8fb8d0" stroke-width="3.5"/><path d="M26 78 H74 V87 Q74 94 67 94 H33 Q26 94 26 87Z" fill="'+liq+'"/>'+(b?'<path d="M50 48 Q22 44 24 24 Q27 4 50 4 Q73 4 76 24 Q78 44 50 48Z" fill="#e2574c"/>':'<path d="M44 48 V40 Q34 34 40 30 L52 36 Q58 40 56 48Z" fill="#e2574c"/>')+extra+'</svg>';};

NEXT.episode({
  id:'w4-microbes',title:'Tiny Helpers',world:'w4',room:'4.5',age:'10+',
  concepts:['microbe-yeast','microbe-helpers'],words:['microbe','yeast','biotechnology'],
  scene:'kitchen',
  hook:[
    {who:'narrator',say:'Nose to the ground, Inaya follows the crumbs. Past the tap. Up the step. Into the café kitchen. The cook is at the market, and the room smells of warm bread.'},
    {who:'rafi',face:'wow',say:'The bread bin! The lid is wide open!'},
    {who:'narrator',say:'A mouse looks out of the bread bin. It looks at Rafi. Then it runs off with a crust as big as its head.'},
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},say:'Clue 4. The open bread bin has been feeding the mice.'},
    {who:'rafi',face:'worry',say:'Are there germs in the bread now? Shall I test it? I could test all of it. With my mouth.'},
    {who:'idris',face:'think',say:'Nobody eats bread that a mouse has been at, Rafi. Some tiny living things do make us ill. But many of them help us. One of them puffed up this bread.'},
    {who:'narrator',say:'He points to a bowl of dough in a warm corner. At breakfast it filled half of the bowl. Now it is pushing up its cloth like a hat.'},
    {who:'kachu',face:'think',say:'Dough... is... alive?'},
    {who:'rafi',face:'think',say:'Ha! Dough is not... wait. Then what IS puffing it up?'}
  ],
  predict:{q:'Each bottle has a balloon on top. Which balloon will grow the biggest?',c:'microbe-yeast',truth:'warm',opts:[
    {k:'warm',label:'Yeast, sugar and warm water',icon:BT('#f2c25a',1,'<path d="M86 60 q-6 -8 0 -16 M94 60 q-6 -8 0 -16" fill="none" stroke="#e2574c" stroke-width="3.4" stroke-linecap="round"/><g fill="#fff"><circle cx="40" cy="86" r="3"/><circle cx="54" cy="82" r="3.6"/><circle cx="62" cy="89" r="2.6"/></g>')},
    {k:'cold',label:'Yeast, sugar and cold water',icon:BT('#cfe0c0',0,'<g stroke="#4a8fc4" stroke-width="3.4" stroke-linecap="round"><path d="M88 44 V64 M79 49 L97 59 M97 49 L79 59"/></g><g fill="#fff"><circle cx="40" cy="86" r="3"/><circle cx="54" cy="82" r="3.6"/></g>'),m:'microbe-cold-best'},
    {k:'none',label:'Just sugar and warm water',icon:BT('#f6e2b0',0,'<path d="M86 60 q-6 -8 0 -16 M94 60 q-6 -8 0 -16" fill="none" stroke="#e2574c" stroke-width="3.4" stroke-linecap="round"/>'),m:'microbe-not-alive'}]},
  toyTip:'Press Wait 30 minutes and watch four balloons. Then press Bacteria clock to see how fast some bacteria grow in number.',
  toy:function(api){
    var S=api.state,INK='#17395c',GREY='#46647f',PI=Math.PI;
    /* w = how wide the balloon is after 30 minutes, in cm (8 pixels for each cm) */
    var B=[{x:66,w:12,l:['yeast','sugar','warm water'],c:'#f2c25a',y:1},{x:196,w:3,l:['yeast','sugar','cold water'],c:'#dfe3b4',y:1},{x:326,w:0,l:['yeast','no sugar','warm water'],c:'#ead9b4',y:1},{x:456,w:0,l:['no yeast','sugar','warm water'],c:'#f6e8c4',y:0}];
    S.t=0;S.view='jars';S.run=-1;S.f=0;S.gas=false;S.min=0;S.pop=1;S.auto=-1;
    api.button('Wait 30 minutes ▶',function(){S.view='jars';S.run=0;S.f=0;S.auto=-1;api.say('Four bottles, four balloons. Tick, tock...');},'go big');
    api.toggle('Show the gas',function(on){S.gas=on;S.view='jars';S.auto=-1;api.say(on?'The grey dots are carbon dioxide. The yeast lets it out.':'The gas is hidden again. (You cannot see carbon dioxide.)');});
    api.button('Bacteria clock',function(){if(S.view!=='clock'){S.view='clock';S.run=-1;S.min=0;S.pop=1;S.auto=0;api.say('One bacterium, in a warm place with lots of food. Watch the clock.');}else if(S.auto<0){S.min=0;S.pop=1;S.auto=0;api.say('Back to one bacterium. Watch again.');}});
    api.button('Start again',function(){S.run=-1;S.f=0;S.min=0;S.pop=1;S.auto=-1;api.say(S.view==='clock'?'One bacterium. Press Bacteria clock to start.':'Four flat balloons again.');});
    api.onTick(function(dt){
      dt=clamp(dt,.001,.1);S.t+=dt;S.pop=Math.min(1,S.pop+dt*2);
      if(S.run>=0){S.run+=dt;S.f=clamp(S.run/5,0,1);if(S.run>=5.6){S.run=-1;S.f=1;api.ran({warm:12,cold:3,noSugar:0,noYeast:0});api.say('Yeast, sugar and warm water: 12 cm wide. With cold water, 3 cm. No sugar, or no yeast: flat!');}}
      if(S.auto>=0){S.auto+=dt;if(S.auto>=1.5){S.auto=0;S.min+=20;S.pop=0;if(S.min>=60){S.auto=-1;api.ran({warm:12,cold:3,noSugar:0,noYeast:0});api.say('1, 2, 4, 8 in one hour! Every one of them splits in two, so the number doubles each time.');}}}
    });
    function bottle(b){
      var x=b.x,y=132,w=b.w*S.f*8,i,q,r;
      ctx.fillStyle='#eaf5fb';ctx.strokeStyle='#8fb8d0';ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(x-13,y);ctx.lineTo(x+13,y);ctx.lineTo(x+13,y+18);ctx.quadraticCurveTo(x+38,y+30,x+38,y+50);ctx.lineTo(x+38,y+92);ctx.quadraticCurveTo(x+38,y+102,x+28,y+102);ctx.lineTo(x-28,y+102);ctx.quadraticCurveTo(x-38,y+102,x-38,y+92);ctx.lineTo(x-38,y+50);ctx.quadraticCurveTo(x-38,y+30,x-13,y+18);ctx.closePath();ctx.fill();
      ctx.fillStyle=b.c;ctx.beginPath();ctx.moveTo(x-36,y+56);ctx.lineTo(x+36,y+56);ctx.lineTo(x+36,y+92);ctx.quadraticCurveTo(x+36,y+100,x+28,y+100);ctx.lineTo(x-28,y+100);ctx.quadraticCurveTo(x-36,y+100,x-36,y+92);ctx.closePath();ctx.fill();
      ctx.beginPath();ctx.moveTo(x-13,y);ctx.lineTo(x-13,y+18);ctx.quadraticCurveTo(x-38,y+30,x-38,y+50);ctx.lineTo(x-38,y+92);ctx.quadraticCurveTo(x-38,y+102,x-28,y+102);ctx.lineTo(x+28,y+102);ctx.quadraticCurveTo(x+38,y+102,x+38,y+92);ctx.lineTo(x+38,y+50);ctx.quadraticCurveTo(x+38,y+30,x+13,y+18);ctx.lineTo(x+13,y);ctx.stroke();
      if(b.y)for(i=0;i<7;i++)circ(x-26+((i*37)%53),y+90-((i*11)%9),3,'#a87a3a');
      if(b.w>0&&(S.run>=0||S.f>0))for(i=0;i<(b.w>5?9:3);i++){q=(S.t*(b.w>5?.75:.28)+i*.37)%1;circ(x-24+((i*29)%49),y+94-q*38,2+q*2.4,'rgba(255,255,255,.9)','#d9b45a',1);}
      /* the balloon: as wide as the ruler says */
      if(w>6){r=w/2;ctx.fillStyle='#e2574c';ctx.beginPath();ctx.moveTo(x-9,y);ctx.bezierCurveTo(x-r*1.05,y-r*.75,x-r*1.16,y-r*2.1,x,y-r*2.12);ctx.bezierCurveTo(x+r*1.16,y-r*2.1,x+r*1.05,y-r*.75,x+9,y);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(255,255,255,.65)';ctx.lineWidth=3;if(r>20){ctx.beginPath();ctx.arc(x-r*.12,y-r*1.2,r*.62,PI*1.05,PI*1.4);ctx.stroke();}}
      else{ctx.fillStyle='#e2574c';ctx.beginPath();ctx.moveTo(x-10,y+2);ctx.quadraticCurveTo(x-20,y-14,x-30,y+6);ctx.quadraticCurveTo(x-32,y+18,x-24,y+16);ctx.quadraticCurveTo(x-20,y,x+10,y+2);ctx.closePath();ctx.fill();}
      rr2(x-15,y-3,30,9,4);ctx.fillStyle='#b8372e';ctx.fill();
      if(S.gas&&b.w>0&&S.f>.15)for(i=0;i<(b.w>5?14:3);i++){r=Math.max(6,w/2-7);circ(x+Math.sin(i*2.4+S.t*.6)*r*.72*((i%3+1)/3),y-w*.53+Math.cos(i*1.9+S.t*.5)*r*.72*((i%4+1)/4),3.4,'#5f6a74','#fff',1);}
      for(i=0;i<3;i++)txt(b.l[i],x,260+i*20,17,/^no/.test(b.l[i])?'#a2371f':/cold/.test(b.l[i])?'#2e6ea8':INK,'center');
      txt(Math.round(b.w*S.f)+' cm',x,w>6?y-w*1.06-9:y-22,20,INK,'center');
    }
    function germ(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#7fbf8a';ctx.strokeStyle='#3f8a5a';ctx.lineWidth=2.4;rr2(-21,-12,42,24,12);ctx.fill();ctx.stroke();circ(-7,-2,2.4,'#2b1d16');circ(7,-2,2.4,'#2b1d16');ctx.lineWidth=1.8;ctx.strokeStyle='#2b1d16';ctx.beginPath();ctx.arc(0,1,5,.15*PI,.85*PI);ctx.stroke();ctx.restore();}
    api.onDraw(function(){
      var i,n,x,a;
      if(S.view==='jars'){ctx.fillStyle='#f6ecd6';ctx.fillRect(0,0,520,340);ctx.fillStyle='#b8804a';ctx.fillRect(0,234,520,8);B.forEach(bottle);
        txt(Math.round(S.f*30)+' minutes',196,30,20,INK,'left');txt('pretend numbers',334,30,17,GREY,'left','700');txt('How wide is each balloon?',196,56,17,GREY,'left');
        if(S.gas)txt('grey dots: carbon dioxide',260,333,17,GREY,'center');return;}
      ctx.fillStyle='#e9f3ec';ctx.fillRect(0,0,520,340);
      circ(72,76,52,'#fff','#8a9aa6',5);for(i=0;i<12;i++){a=i*PI/6;line2(72+Math.cos(a)*42,76+Math.sin(a)*42,72+Math.cos(a)*48,76+Math.sin(a)*48,'#8a9aa6',3);}a=-PI/2+S.min/60*PI*2;ctx.lineCap='round';line2(72,76,72+Math.cos(a)*38,76+Math.sin(a)*38,'#e2574c',5);circ(72,76,5,'#2b1d16');
      n=Math.pow(2,S.min/20);txt(S.min+' minutes',146,56,24,INK);txt(n+(n===1?' bacterium':' bacteria'),146,96,30,'#2f7a4a');txt('Each one splits in two every 20 minutes.',146,126,17,GREY);
      rr2(20,146,480,154,26);ctx.fillStyle='#fdf6e2';ctx.fill();ctx.strokeStyle='#cdb98c';ctx.lineWidth=3;ctx.stroke();
      for(i=0;i<n;i++){x=n===1?260:n===2?190+i*140:86+(i%4)*116;a=n<=4?224:190+Math.floor(i/4)*68;if(n>1&&S.pop<1&&i%2)x-=(1-S.pop)*(n===2?100:76);germ(x,a+Math.sin(S.t*3+i)*2.4,n<=2?1.7:1.35);}
      txt('A warm place with lots of food. Not real size.',260,328,17,GREY,'center','700');
    });
  },
  reveal:[
    {who:'idris',face:'happy',scene:'kitchen',say:function(E){return E.pred==='cold'?'You said cold water. The yeast in there did wake up, but it was slow, so that balloon stayed small. In warm water it worked much faster.':E.pred==='none'?'You said just sugar and warm water. But that balloon stayed flat. There was nobody in the bottle to eat the sugar!':'You said yeast, sugar and warm water. Quite right! That one had something living in it, plenty of food, and a nice warm bath.';}},
    {who:'idris',face:'happy',say:'A living thing too small to see without a microscope is called a {{microbe}}. {{yeast|Yeast}} is one of them. It is a tiny fungus, a cousin of the mushroom.'},
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},say:'Baker’s yeast is Saccharomyces cerevisiae.'},
    {who:'rafi',face:'think',say:'Sack of... my cheese... very easy? Hello, yeast. I will call you Yeast.'},
    {who:'idris',face:'think',say:'Yeast feeds on sugar and respires, and it lets out carbon dioxide. The gas blew up the balloon. In dough, the bubbles are trapped, so the dough puffs up. Look at the holes in a slice of bread!'},
    {who:'kachu',face:'worry',say:'So... dough... IS alive?'},
    {who:'idris',face:'happy',say:'The yeast in it is, until it goes into the hot oven. You were right, Kachu.'},
    {who:'kachu',face:'wow',say:'Kachu... was... RIGHT? Somebody... write it... down.'},
    {who:'inaya',face:'happy',holds:{inaya:'sketchbook'},say:'It is in the sketchbook, with the date. And this pot is yoghurt. {{bacteria|Bacteria}} feed on the sugar in milk, and the milk turns thick and sour.'},
    {who:'idris',face:'happy',say:'Using living things to make useful things is called {{biotechnology}}. People have made bread and yoghurt for thousands of years. And some washing powders have {{enzyme|enzymes}} made by microbes, to break up food stains.'},
    {who:'rafi',face:'smug',say:'My shirt would like to thank those microbes.'},
    {who:'idris',face:'think',say:'Here is a newer kind. Some people need a medicine called insulin. Scientists gave bacteria the human recipe for it, a {{gene}}. Now the bacteria make it. Doctors have used it since the 1980s.'},
    {who:'inaya',face:'think',say:'But some microbes do make us ill. In a warm place with lots of food, some bacteria can split in two every 20 minutes.'},
    {who:'idris',face:'think',say:'So we wash our hands, we use the fridge, and we shut the bread bin. Now, where is my lens? It was here a minute ago.'},
    {who:'narrator',say:'It is in the flour. So is the end of his beard.'},
    {who:'inaya',face:'happy',say:'So: yeast and some bacteria are tiny helpers that make bread rise, make yoghurt and even make medicines.'}
  ],
  why:[
    {q:'But WHY is warm better than hot?',a:'Warm water wakes yeast up and speeds it up. Very hot water kills it. That is one reason why bread stops puffing up once it gets really hot in the oven.'},
    {q:'But WHY did nothing happen with no sugar?',a:'The yeast in that bottle was alive, but it had no food. With no food it could not let out enough gas to lift the balloon.'},
    {q:'If yeast is in the bread, am I eating it?',a:'Yes, but the hot oven has killed it, and it does you no harm. In live yoghurt the bacteria are still alive, and those are the friendly kind.'}
  ],
  turn:[
    {type:'teach',c:'microbe-helpers',q:'Kachu is writing a thank-you label for a pot of yoghurt. Who should she thank for turning the milk into yoghurt?',opts:['Some bacteria, which feed on the sugar in milk',{t:'Nobody, as bacteria are germs that make us ill',m:'microbe-all-germs'},{t:'The fridge, where bacteria work at their fastest',m:'microbe-cold-best'}],a:0,hint:'Are all microbes germs?',why:'Some bacteria feed on the sugar in milk, and that makes it thick and sour. They do us no harm. A cold fridge slows them down.'},
    {type:'num',c:'microbe-yeast',q:'With warm water, the balloon grew 12 cm wide. With cold water, it grew 3 cm wide. How many centimetres wider is the first balloon?',a:9,unit:'cm',min:0,max:15,step:1,wrong:{12:'microbe-read-one',3:'microbe-read-one'},hint:'Start at 3 and count up to 12.',why:'12 - 3 = 9 cm wider (pretend numbers). Yeast works faster in the warm, so it lets out more gas in 30 minutes.'},
    {c:'microbe-yeast',q:'Yeast is feeding on sugar in a closed bottle. The balloon on top fills up. What is filling it?',opts:[{t:'Oxygen, which the yeast is giving out',m:'microbe-gas-oxygen'},'Carbon dioxide, which the yeast lets out',{t:'Air from the room, which leaks in slowly',m:'microbe-gas-air'}],a:1,hint:'Which gas do living things let out when they respire?',why:'The yeast respires and lets out carbon dioxide. The same gas makes the bubbles in bread dough.'},
    {type:'fill',c:'microbe-helpers',q:'The bacteria in yoghurt are too small to see, and they do us no harm. Each one is a kind of ___.',bank:[{t:'plant',m:'microbe-yeast-plant'},{t:'germ',m:'microbe-all-germs'},'microbe'],a:'microbe',hint:'One of these words is just for the ones that make us ill.',why:'A microbe is any living thing too small to see without a microscope. A germ is a microbe that makes us ill.',uses:['microbe']},
    {c:'microbe-yeast',q:'What is yeast?',opts:[{t:'A powder that has never been alive',m:'microbe-not-alive'},{t:'A small green plant that needs light',m:'microbe-yeast-plant'},'A tiny living fungus that eats sugar'],a:2,hint:'It is a cousin of the mushroom.',why:'Yeast is a fungus, and each one is a single tiny cell. Dried yeast is resting, and it wakes up in warm water.'},
    {type:'num',hard:true,c:'microbe-helpers',q:'Some bacteria split in two every 20 minutes. One becomes 2, then 4, then 8 after 60 minutes. How many are there after 80 minutes?',a:16,unit:'bacteria',min:0,max:30,step:1,wrong:{5:'microbe-add-not-double',9:'microbe-add-not-double',10:'microbe-add-not-double',12:'microbe-add-not-double'},hint:'That is one more split. What does each of the 8 do?',why:'Each of the 8 splits in two, so 8 + 8 = 16. The number doubles every 20 minutes.'},
    {transfer:true,c:'microbe-yeast',q:'A shop keeps its fresh milk in a cold fridge. Why does the milk stay good for longer in there?',opts:['Microbes work slowly in the cold',{t:'Microbes work best in the cold',m:'microbe-cold-best'},'The cold kills every microbe in it'],a:0,hint:'What did the cold bottle’s balloon look like?',why:'Cold slows microbes down, so the milk takes longer to turn sour. It does not kill them all, so even cold milk turns sour in the end.'}
  ],
  more:[
    {c:'microbe-yeast',q:'Two bowls of the same dough stand in two rooms. One room is warm and one is very cold. Which dough puffs up first?',opts:[{t:'The cold one, as yeast likes the cold',m:'microbe-cold-best'},'The warm one, as yeast is faster there',{t:'Neither, as dough has no life in it',m:'microbe-not-alive'}],a:1,why:'Yeast is alive, and it works faster in the warm. It lets out more gas, so that dough puffs up first.'},
    {type:'fill',c:'microbe-yeast',q:'A baker stirs yeast into warm water. To get bubbles, she has to give it some ___ to feed on.',bank:['sugar',{t:'sunlight',m:'microbe-yeast-plant'},'salt'],a:'sugar',why:'Yeast is a fungus, so it cannot make food with light as a plant does. It feeds on sugar and lets out bubbles of carbon dioxide.'},
    {c:'microbe-helpers',q:'Some people need a medicine called insulin. How is a lot of it made today?',opts:[{t:'Not by microbes, as they all make us ill',m:'microbe-all-germs'},'It is pressed out of the leaves of a plant','Bacteria make it, with the help of a human gene'],a:2,why:'Scientists gave bacteria the human gene for insulin. A gene is a kind of recipe, and the bacteria follow it. That is biotechnology.'},
    {type:'num',c:'microbe-helpers',q:'One bacterium splits in two. Twenty minutes later, each of those splits in two as well. How many bacteria are there now?',a:4,unit:'bacteria',min:0,max:10,step:1,wrong:{3:'microbe-add-not-double'},why:'One becomes 2. Then both of them split, so 2 + 2 = 4.'}
  ],
  recall:[
    {c:'carbon-decomposers',q:'Decomposers break down dead things. Which living things do most of that work?',opts:['Bacteria and fungi',{t:'Worms and beetles',m:'carbon-worms-only'},{t:'None: things just fade',m:'carbon-dead-disappear'}],a:0,hint:'One of them grows on old logs, with a cap and a stalk.',why:'Bacteria and fungi feed on dead things and break them down. Worms and beetles help with the small bits.'},
    {c:'chain-energy',q:'A consumer gets its energy by eating other living things. Which of these is a consumer?',opts:[{t:'A sunflower, turning to the light',m:'chain-producer-eats'},'A sparrow, eating sunflower seeds','The Sun, shining on the sunflower'],a:1,hint:'Who has to eat?',why:'The sparrow has to eat, so it is a consumer. The sunflower is a producer, and the Sun is not alive.'},
    {c:'germ-spread',q:'Pathogens are germs that cause illness. Are all bacteria pathogens?',opts:[{t:'Yes: every kind of them makes us ill',m:'germ-allbad'},{t:'Yes: you can see them on dirty hands',m:'germ-seeable'},'No: most kinds of them do us no harm'],a:2,hint:'Think of the ones that live in your gut and help you.',why:'Only some bacteria cause illness. Most do no harm, and many are useful.'}
  ],
  gadget:{id:'yeast-balloon',name:'Yeast Balloon',line:'Tiny helpers, big puff: yeast feeds on sugar and lets out gas.'},
  next:{beats:[
    {who:'narrator',scene:'kitchen',say:'Dr Idris throws away the bread the mice could reach. He wipes the bin clean, shuts it and washes his hands. He leaves the cook a kind note: "The mice loved your bread, so I had to throw it away. Please keep the lid on."'},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'That is all four clues. We know why the owls went, and why the mice came.'},
    {who:'kamran',radio:true,face:'cheer',say:'KSSHT! Kamran here! I have two owl boxes and a very long ladder. Meet me at the forest edge at dusk!'},
    {who:'rafi',face:'cheer',say:'We are going to bring them HOME!'}
  ],teaser:'Can we bring the owls home?'}
});
})();
