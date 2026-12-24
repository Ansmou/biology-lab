/* Biology, World 1, chapter 6: Squeezing Through the Wall (10+). Toy: Raisin Jar (canvas, two parts). SOLVES "The Case of the Drooping Jasmine". */
(function(){
PL.word({id:'diffusion',w:'diffusion',say:'dih-FYOO-zhun',room:'1.6',mean:'Tiny bits spreading out by themselves, from where there are lots of them to where there are few.',ex:'The smell of the samosa reached the far end of the room by diffusion.',root:'From Latin: diffundere, which means to pour out in all directions.',ur:'نفوذ (پھیلاؤ)',formal:'Diffusion is the net movement of particles from a region of higher concentration to a region of lower concentration, down a concentration gradient.'});
PL.word({id:'osmosis',w:'osmosis',say:'oz-MOH-sis',room:'1.6',mean:'Water moving through a membrane towards the saltier side. Water moves towards a more sugary side too.',ex:'By osmosis, water left the potato cells in the salty dish.',root:'From a Greek word, osmos, which means a push.',ur:'اوسموسس (پانی کا جھلی سے گزرنا)',formal:'Osmosis is the net movement of water molecules through a partially permeable membrane from a region of higher water concentration to a region of lower water concentration.'});
PL.word({id:'membrane',w:'membrane',say:'MEM-brain',room:'1.6',mean:'A thin, choosy skin round a cell. It lets water through but holds back salt and sugar.',ex:'The membrane inside the cell wall held back the salt.',root:'From a Latin word, membrana, which means a thin skin.',ur:'جھلی',formal:'The cell membrane is a partially permeable layer that controls which substances enter and leave the cell.'});

NEXT.concept({id:'osmo-spread',name:'Diffusion: spreading out',world:'w1',room:'1.6',sum:'In diffusion, tiny bits spread out from where there are lots of them to where there are few. It happens in air and in water, with no wind or stirring needed.',dinner:'How can you smell dinner from another room when nobody is blowing the smell to you?',home:'Drop one drop of food colour into a still glass of water. Watch it spread for ten minutes without stirring.'});
NEXT.concept({id:'osmo-water',name:'Osmosis: water through a membrane',world:'w1',room:'1.6',sum:'Water moves through a cell membrane towards the saltier side. In plain water cells swell and in salty water cells shrink, so a salty soil can make a plant droop.',dinner:'Why do wrinkly raisins swell in water, and why does a potato strip go floppy in salty water?',home:'Ask a grown-up to cut two potato strips. Put one in plain water and one in salty water for an hour. Bend each one, feel the difference, then throw them away.'});

NEXT.misc({id:'osmo-saltin',c:'osmo-water',kid:'It is easy to think salt rushes into the cell. The membrane holds the salt back, and water moves out towards it.',parent:'Children often think salt moves into the cell and swells it.',talk:'Ask: which moves through the membrane, the water or the salt? Which way does the water go?'});
NEXT.misc({id:'osmo-wind',c:'osmo-spread',kid:'Put a drop of food colour in still water. It spreads with no wind and no stirring.',parent:'Children may think a smell needs wind or a breeze to cross a room.',talk:'Ask: can you smell toast from the next room with the windows shut? What carried the smell?'});
NEXT.misc({id:'osmo-wall',c:'osmo-water',kid:'Water goes through the cell wall easily. The choosy skin is the membrane just inside it.',parent:'Children may think the cell wall blocks water.',talk:'Ask: which part of the cell is the choosy skin, the wall or the membrane?'});
NEXT.misc({id:'osmo-length',c:'osmo-water',kid:'At first it can seem that 46 is the change. The strip went from 50 to 46, so it changed by 4.',parent:'Children may report the new length as the change.',talk:'Ask: it was 50 and now it is 46. How far did it move?'});
NEXT.misc({id:'osmo-swap',c:'osmo-water',kid:'Soak a raisin in plain water and it swells, as water goes in. Salty water pulls water out of cells.',parent:'Children may swap which water swells the cells and which shrinks them.',talk:'Ask: in which dish did the strip stay firm? Where did the water go in that dish?'});
NEXT.misc({id:'osmo-wetok',c:'osmo-water',kid:'Many people first think wet soil means a happy plant. Salty water in the soil pulls water out of the plant.',parent:'Children may think wet soil always means a plant has enough water.',talk:'Ask: how could a plant be short of water in wet soil? What might be mixed into the water?'});
NEXT.misc({id:'osmo-saltfood',c:'osmo-water',kid:'Salt is not plant food. Too much of it pulls water out of the plant’s cells.',parent:'Children may think salt feeds plants, so more is better.',talk:'Ask: what does a plant make its food from? Is salt on that list?'});

NEXT.episode({
  id:'w1-squeeze',title:'Squeezing Through the Wall',world:'w1',room:'1.6',age:'10+',concepts:['osmo-spread','osmo-water'],words:['diffusion','osmosis','membrane'],
  scene:'glasshouse',
  hook:[
    {who:'narrator',say:'Back in the Glasshouse, Rafi opens a warm samosa at one end of the long bench. It is a very good samosa.'},
    {who:'rafi',face:'cheer',say:'A potato samosa! That is nearly a potato for the case. Nearly.'},
    {who:'kachu',face:'happy',say:'Kachu... smells... samosa. Kachu... is... first!'},
    {who:'inaya',face:'smug',say:'Kachu sits at the far end of the room, and for once she is not late. Nobody blew the smell over to her. So how did it travel?'},
    {who:'idris',face:'think',scene:'potting',say:'Good question! Now, I have cut some potato strips. Knives are a grown-up job. Here is a bigger question: can water move like that too, through a cell?'},
    {who:'rafi',face:'worry',say:'Wait, wait, wait! What does salty water do to a cell?'}
  ],
  predict:{q:'A potato strip sits in salty water. What happens to it?',c:'osmo-water',truth:'shorter',opts:[
    {k:'shorter',label:'Shorter and floppy',icon:'<svg viewBox="0 0 100 100"><path d="M14 40 Q50 36 70 62" stroke="#e9d29a" stroke-width="14" fill="none"/><path d="M14 80 H80" stroke="#8fb8d0" stroke-width="3"/></svg>'},
    {k:'longer',label:'Longer: salt rushes in',icon:'<svg viewBox="0 0 100 100"><path d="M10 50 H92" stroke="#e9d29a" stroke-width="14" fill="none"/><path d="M30 20 V34 M50 20 V34 M70 20 V34" stroke="#2f8fe0" stroke-width="4" stroke-linecap="round"/></svg>',m:'osmo-saltin'},
    {k:'nothing',label:'Nothing: the wall stops water',icon:'<svg viewBox="0 0 100 100"><path d="M18 56 H72" stroke="#e9d29a" stroke-width="14"/><rect x="8" y="30" width="10" height="50" fill="#3f7d3a"/><rect x="72" y="30" width="10" height="50" fill="#3f7d3a"/></svg>',m:'osmo-wall'}]},
  toyTip:'Press Open the samosa and watch the dots. Then press Wait 30 minutes and look at the two strips.',
  toy:function(api){
    var S=api.state;
    var SQX=[25,145,265,385],SQW=110,SQY=70,SQH=110;
    S.part=1;S.t1=0;S.go1=false;S.q=0;S.go2=false;S.arrows=false;S.t=0;S.dots=[];
    var i,j,tq;
    for(i=0;i<20;i++){
      tq=Math.floor(i/5);j=i%5;
      S.dots.push({sx:40+((i*23)%50),sy:118+((i*31)%46),tx:SQX[tq]+20+((j*37+tq*11)%70),ty:SQY+18+((j*53+tq*7)%74),delay:tq*.6+j*.15,dur:1.6+tq*.9,ph:i*1.7});
    }
    api.button('Open the samosa',function(){S.part=1;S.t1=0;S.go1=true;},'go big');
    api.button('Wait 30 minutes',function(){S.part=2;S.q=0;S.go2=true;},'go big');
    api.toggle('Show the water arrows',function(on){S.arrows=on;});
    function ease(u){return u*u*(3-2*u);}
    function dotPos(d){var u=ease(clamp((S.t1-d.delay)/d.dur,0,1)),w=(u>0&&u<1)?Math.sin(S.t1*5+d.ph)*4:0;return {x:d.sx+(d.tx-d.sx)*u+w,y:d.sy+(d.ty-d.sy)*u+w*.7};}
    api.onTick(function(dt){
      S.t+=dt;
      if(S.go1){S.t1+=dt;if(S.t1>=7.2){S.go1=false;api.say('Pretend numbers: 20 smell dots end up 5 in each square. Nobody blew them. That is diffusion.');}}
      if(S.go2){S.q+=dt/5;if(S.q>=1){S.q=1;S.go2=false;api.ran({plain:53,salty:46});api.say('Look: the plain strip is firm and 3 mm longer. The salty strip is floppy and 4 mm shorter.');}}
    });
    function cell(cx,cy,inset,col){
      rr2(cx-40,cy-26,80,52,10);ctx.fillStyle='#e6f3d6';ctx.fill();
      rr2(cx-40+inset,cy-26+inset,80-2*inset,52-2*inset,Math.max(3,10-inset*.4));ctx.fillStyle=col;ctx.fill();ctx.strokeStyle='#2f8f5a';ctx.lineWidth=2;ctx.stroke();
      rr2(cx-40,cy-26,80,52,10);ctx.strokeStyle='#3f7d3a';ctx.lineWidth=4;ctx.stroke();
    }
    function dish(x0,name,salty,len,sag,inset,dir,doneLabel,chg){
      var cx=x0+35,cy=245,k;
      txt(name,x0+85,22,17,'#17395c','center');
      /* ruler */
      line2(x0,92,x0+180,92,'#46647f',2);
      for(k=0;k<=6;k++)line2(x0+k*30,92,x0+k*30,k%5===0?102:98,'#46647f',2);
      txt('0',x0,84,17,'#46647f','center');txt('50 mm',x0+150,84,17,'#46647f','center');
      /* dish */
      rr2(x0-30,104,230,82,10);ctx.fillStyle=salty?'#d6e9f3':'#bfe3f5';ctx.fill();ctx.strokeStyle='#8fb8d0';ctx.lineWidth=3;ctx.stroke();
      if(salty){for(k=0;k<9;k++)circ(x0-10+k*22,112+(k*7)%9,2,'#fff');}
      line2(x0+150,92,x0+150,186,'#e2574c',2,[5,4]);
      /* strip */
      ctx.strokeStyle='#e9d29a';ctx.lineWidth=12;ctx.lineCap='butt';ctx.beginPath();ctx.moveTo(x0,140);
      if(sag>0.5)ctx.quadraticCurveTo(x0+len*3*.55,140,x0+len*3,140+sag);else ctx.lineTo(x0+len*3,140);
      ctx.stroke();ctx.lineCap='round';
      ctx.fillStyle='#6b4a2a';ctx.fillRect(x0-8,128,10,24);
      txt('strip: '+Math.round(len)+' mm',x0-24,178,17,'#17395c','left');
      /* cell */
      cell(cx,cy,inset,'#bfe3a0');
      if(S.arrows){
        var a=dir>0?[-48,-30]:[-30,-48],b=dir>0?[48,30]:[30,48],l=dir>0?[-62,-44]:[-44,-62];
        arrow(cx-15,cy+a[0],cx-15,cy+a[1],'#2f8fe0',3);arrow(cx+15,cy+a[0],cx+15,cy+a[1],'#2f8fe0',3);
        arrow(cx-15,cy+b[0],cx-15,cy+b[1],'#2f8fe0',3);arrow(cx+15,cy+b[0],cx+15,cy+b[1],'#2f8fe0',3);
        arrow(cx+l[0],cy,cx+l[1],cy,'#2f8fe0',3);
      }
      if(S.q>=1){txt(chg,x0+95,242,24,salty?'#e2574c':'#2f8f5a','left');txt(salty?'floppy':'firm',x0+95,268,17,'#17395c','left');}
      txt(S.q<=0?'Normal cells':(doneLabel+(S.arrows?(dir>0?': water in':': water out'):'')),x0+85,313,17,'#17395c','center');
    }
    api.onDraw(function(){
      ctx.fillStyle='#f6ecd6';ctx.fillRect(0,0,520,340);
      var k,d,p;
      if(S.part===1){
        txt('Smell dots in a room, seen from above',260,22,17,'#17395c','center');
        for(k=0;k<4;k++){rr2(SQX[k],SQY,SQW,SQH,8);ctx.fillStyle='#fffaf0';ctx.fill();ctx.strokeStyle='#cdb98c';ctx.lineWidth=3;ctx.stroke();}
        ctx.fillStyle='#d9a441';ctx.beginPath();ctx.moveTo(34,176);ctx.lineTo(60,176);ctx.lineTo(47,152);ctx.closePath();ctx.fill();
        ctx.beginPath();ctx.ellipse(SQX[3]+82,SQY+88,16,11,0,0,7);ctx.fillStyle='#8a7a3a';ctx.fill();circ(SQX[3]+101,SQY+86,5,'#8a7a3a');
        var cnt=[0,0,0,0];
        for(k=0;k<20;k++){d=S.dots[k];p=dotPos(d);circ(p.x,p.y,5,'#e2574c');var q=clamp(Math.floor((p.x-SQX[0])/120),0,3);cnt[q]++;}
        for(k=0;k<4;k++)txt(String(cnt[k]),SQX[k]+SQW/2,214,26,'#17395c','center');
        txt('dots in each square',260,250,17,'#46647f','center');
        txt('samosa',SQX[0]+SQW/2,60,17,'#46647f','center');txt('Kachu',SQX[3]+SQW/2,60,17,'#46647f','center');   /* above the squares, clear of the counts */
      }else{
        var pl=50+3*S.q,sl=50-4*S.q;
        txt(S.q>0?('Waiting: '+Math.round(S.q*30)+' min'):'Two dishes, two strips',260,56,20,'#17395c','center','800');
        dish(50,'Plain water',false,pl,0,6-5*S.q,1,'Cells swell','+3 mm');
        dish(300,'Salty water',true,sl,S.q*40,6+9*S.q,-1,'Cells shrink','-4 mm');
      }
      txt('pretend numbers',260,336,17,'#8a7a5a','center','700');
    });
  },
  reveal:[
    {who:'idris',face:'happy',say:function(E){
      if(E.pred==='shorter')return 'You said shorter and floppy. Yes! Salty water pulled water out of the potato, so the strip shrank.';
      if(E.pred==='longer')return 'You said longer, with salt rushing in. Look again: the salty strip got shorter. The plain one grew.';
      return 'You said nothing happens, because the wall stops water. But water slips through the wall easily, and the salty strip shrank.';}},
    {who:'idris',face:'think',say:'First the samosa. A smell is made of tiny bits. They spread from where there are lots to where there are few. Moving air can speed this up, but no wind is needed. That is {{diffusion}}.'},
    {who:'idris',face:'happy',say:'It works in water too. A drop of tea in a cup of milk slowly spreads out, even if nobody stirs.'},
    {who:'rafi',face:'cheer',say:'So that is why my milk goes brown by itself!'},
    {who:'idris',face:'think',say:'Now the potato. Every strip is made of {{cell|cells}}. The cell wall lets water pass easily. Just inside it sits the {{membrane}}, a thin, choosy skin.'},
    {who:'idris',face:'smug',say:'The membrane lets water through, but holds back salt and sugar. So water moves towards the saltier side. That is {{osmosis}}.'},
    {who:'idris',face:'think',say:'The juice inside a cell has some salt and sugar in it. So next to plain water, the cell is the saltier side.'},
    {who:'idris',face:'happy',say:'In plain water, water moves into the cells. They swell, and the strip is firm. In salty water, water moves out. The cells shrink, and the strip goes floppy.'},
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},say:'In plain water, firm and proud. In salty water, bent and bowed.'},
    {who:'inaya',face:'wow',say:'Wait! The jasmine’s cells under the microscope were pulled in from their walls, just like the salty cells. And the pot had a salty crust!'},
    {who:'idris',face:'think',scene:'glasshouse',say:'Then salty water has been reaching the jasmine’s roots. But from where? Let us follow its drip pipe.'},
    {who:'narrator',say:'They follow the drip pipe along the bench. It ends at the mangrove bed, where it joins the blue hose full of salty water.'},
    {who:'inaya',face:'wow',say:'The valve handle is turned the wrong way! And look: scuff marks shaped like a shell, beside the warm valve.'},
    {who:'kachu',face:'worry',say:'Kachu... naps... by warm pipe. Kachu... bumped... shiny handle. Kachu... is sorry.'},
    {who:'idris',face:'happy',say:'Thank you for telling us, Kachu. It was an accident, and now we know.'},
    {who:'idris',face:'think',say:'Mangroves are plants that can live in salty water. The jasmine cannot. Salty water pulled the water out of its cells, so it drooped.'},
    {who:'rafi',face:'worry',say:'So wet soil did not mean a happy plant after all.'},
    {who:'idris',face:'happy',say:'We will rinse the soil with plain water and put a label on every hose.'},
    {who:'idris',face:'smug',say:'Water moves into cells in plain water and out of them in salty water, so salt water made the jasmine droop.'},
    {who:'narrator',say:'On Saturday, at the Spring Show, the jasmine stands up straight. Rafi eats three samosas, and Inaya sketches the prize card.'}
  ],
  why:[
    {q:'But WHY does water move towards the saltier side?',a:'The membrane holds the salt back, so the water moves across instead. It spreads out a bit like the smell did.'},
    {q:'But WHY did the cell wall not stop the water?',a:'The wall is like a net with big holes, so water slips through. The choosy skin is the membrane just inside it.'},
    {q:'But can a plant droop in wet soil?',a:'Yes. If the water in the soil is salty, it pulls water out of the roots. The plant is surrounded by water and still thirsty.'}
  ],
  turn:[
    {type:'teach',c:'osmo-water',q:'Kachu checks a cell in plain water. "1. The juice in a cell is saltier than plain water. 2. Water moves to the saltier side. 3. So water leaves the cell." Find the slip.',opts:[{t:'No slip: plain water really does make cells shrink',m:'osmo-swap'},'Step 3: water moves into the cell, so it swells',{t:'Step 3: no water moves, as the wall blocks it',m:'osmo-wall'}],a:1,hint:'Which side is saltier in step 1? Follow the water from there.',why:'Cell juice has some salt and sugar in it, and plain water has hardly any. So the cell is the saltier side, and water moves in.'},
    {type:'num',c:'osmo-water',q:'The plain-water strip was 50 mm. After 30 minutes it was 53 mm. How many mm longer is it?',a:3,unit:'mm',min:0,max:10,step:1,wrong:{'4':'osmo-swap'},hint:'Take the old length away from the new length.',why:'53 - 50 = 3 mm longer.'},
    {c:'osmo-water',q:'The salty strip is now 46 mm. It started at 50 mm. How has it changed?',opts:[{t:'It is 46 mm shorter now',m:'osmo-length'},{t:'It is 4 mm longer, as salt got in',m:'osmo-saltin'},'It is 4 mm shorter than before'],a:2,hint:'Compare the two lengths. Which one is bigger, and by how much?',why:'50 - 46 = 4, so the salty strip is 4 mm shorter.'},
    {c:'osmo-spread',q:'Rafi opens a samosa in a shut room with no wind. Why can Kachu still smell it across the room?',opts:['The smell bits spread on their own',{t:'A breeze must have crept in to carry it',m:'osmo-wind'},'Hard sniffing pulls the smell across'],a:0,hint:'Think of the dots in Part 1. Did anything blow them?',why:'Smell bits spread from where there are lots to where there are few, even in still air.'},
    {c:'osmo-water',q:'The jasmine stood in wet soil, but salty water reached its roots. Why did it droop?',opts:[{t:'Salt is plant food, and it had eaten too much',m:'osmo-saltfood'},'Salty water pulled water out of its cells',{t:'It had enough water, so it was just tired',m:'osmo-wetok'}],a:1,hint:'Remember the salty strip. What happened to its cells?',why:'Salty water pulls water out of cells, so the plant droops even in wet soil.'},
    {type:'num',hard:true,c:'osmo-water',q:'After 30 minutes the plain strip was 53 mm and the salty strip was 46 mm. How many mm longer is the plain strip?',a:7,unit:'mm',min:0,max:10,step:1,hint:'Take the shorter length away from the longer length.',why:'53 - 46 = 7 mm longer.'},
    {transfer:true,c:'osmo-water',q:'Dry, wrinkly raisins sit in a glass of plain water overnight. What happens, and why?',opts:[{t:'They swell, as sugar rushes in from the glass',m:'osmo-saltin'},{t:'They stay wrinkly, as skins stop water',m:'osmo-wall'},'They swell, because water moves into their cells'],a:2,hint:'Think of the plain-water strip. Which way did the water move?',why:'Raisins are packed with sugar. Sugar pulls water just as salt does, so water moves into the raisin cells and they swell.'}
  ],
  more:[
    {c:'osmo-spread',q:'A drop of blue ink goes into a jar of still water. Nobody stirs it. What happens?',opts:[{t:'It stays put until stirred',m:'osmo-wind'},'The colour spreads out on its own','It gathers into one tight spot'],a:1,why:'Ink bits spread from where there are lots to where there are few, with no stirring.'},
    {c:'osmo-spread',q:'A sugar lump breaks up at one end of a tray of still water. Where do the tiny sugar bits go?',opts:[{t:'Nowhere, until a breeze or spoon moves them',m:'osmo-wind'},'Back together, into a new lump','Out to the water that has few of them'],a:2,why:'The bits are crowded near the lump and few further away, so they slowly spread along the tray.'},
    {c:'osmo-water',q:'A limp lettuce leaf soaks in a bowl of plain water. What do you expect later?',opts:['It firms up as water goes in',{t:'It gets limper as water leaves',m:'osmo-swap'},{t:'No change: walls shut water out',m:'osmo-wall'}],a:0,why:'In plain water, water moves into the cells and they swell, so the leaf turns firm.'},
    {c:'osmo-water',type:'num',q:'A carrot stick is 60 mm long. After soaking in salty water it is 55 mm. How many mm shorter is it?',a:5,unit:'mm',min:0,max:60,step:1,wrong:{'55':'osmo-length'},why:'60 - 55 = 5 mm shorter. Salty water pulled water out of its cells.'}
  ],
  recall:[
    {c:'photo-food',q:'Which gas does a green leaf take in from the air to help make its sugar?',opts:[{t:'Fresh oxygen',m:'photo-gasswap'},'Carbon dioxide','Steam from the soil'],a:1,hint:'A leaf swaps one gas for another. Which gas does it need for food?',why:'A leaf takes in carbon dioxide to make sugar, and it gives out oxygen.'},
    {c:'water-path',q:'A rose bush grows in a sunny garden. How does it take in most of its water?',opts:[{t:'Through its leaves, like a cloth',m:'water-leafdrink'},{t:'Through its flowers first',m:'water-flowerdrink'},'Through its roots, down in the soil'],a:2,hint:'Which part of a plant has tiny hairs that soak up water?',why:'Plants take in most of their water through their root hairs and send it up the xylem tubes.'},
    {c:'water-leaves',q:'Clear plastic is taped over both sides of an apple leaf. Later, tiny drops form. Which side has more?',opts:['The underside, with more holes',{t:'The top side, which faces the sun',m:'water-tophole'},{t:'Neither, as leaves keep their water',m:'water-keepall'}],a:0,hint:'Water leaves through tiny holes. Where are most of them?',why:'Water escapes as a gas through tiny holes, and most are underneath. So more drops form on that side.'}
  ],
  gadget:{id:'raisin-jar',name:'Raisin Jar',line:'Wrinkly raisins plus plain water: watch them swell overnight.'},
  next:{beats:[
    {who:'narrator',say:'At the Spring Show, a beekeeper with a grey beard stops to smell the jasmine.'},
    {who:'idris',face:'happy',say:'That was Baba Yusuf. He says one whole row of his apricot trees has no fruit at all this summer.'},
    {who:'inaya',face:'smug',say:'Riddle time! The blossom came, the blossom went. Where have all the apricots been sent?'}
  ],teaser:'Wings and Seeds',to:'w2-backbone'}
});
})();
