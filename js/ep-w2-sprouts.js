/* Biology, World 2 "Wings and Seeds", chapter 4: Seeds, Sprouts and Cuttings (10+). Toy: Four Jars (canvas). Clue 4 of "The Case of the Empty Branches":
   every tree in Row 1 is a graft of the Old Wall Tree, every tree in Row 2 a graft of the Hill Tree. No guest (Baba Yusuf is at the honey market).
   Numbers the toy and the story share (pretend): 4 jars x 5 moong beans = 20; only Jar B (damp, warm) sprouts, 5 beans, by day 3, in the dark too. */
(function(){
PL.word({id:'germination',w:'germination',say:'jur-mih-NAY-shun',room:'2.4',mean:'A seed waking up and starting to grow. It needs water, air and warmth.',ex:'After three warm, damp days, the germination of the beans had begun.',root:'From a Latin word, germen, which means a sprout or a bud.',formal:'Germination is the start of growth of a seed. It needs water, oxygen and a suitable temperature.'});
PL.word({id:'cutting',w:'cutting',say:'KUT-ing',room:'2.4',mean:'A piece of a plant that can grow into a whole new plant. The new plant is a copy of the first one.',ex:'The mint cutting grew roots in a glass of water.',root:'From the word cut: a gardener cuts a piece off a plant.',formal:'A cutting is a piece of a plant that is used to grow a new plant with the same genes as the original.'});

NEXT.concept({id:'sprout-needs',name:'What wakes a seed',world:'w2',room:'2.4',sum:'A seed needs water, air and warmth to sprout. Most seeds, like beans, need no light and no soil to start, as their first food is packed inside. A dry seed is alive and resting.',dinner:'Four jars of beans. One is dry, one is damp and warm, one is damp and cold, and one is deep under water. Which one sprouts, and what is missing in each of the others?',home:'With a grown-up, put five dry beans on damp cotton wool in a warm place. Keep them damp and look every day. Do not eat them, and wash your hands after.'});
NEXT.concept({id:'sprout-copy',name:'Copies from cuttings and grafts',world:'w2',room:'2.4',sum:'A cutting or a graft is a piece of one plant, so it grows into an exact copy of that plant. A plant grown from a seed can be a little different.',dinner:'If you grow a new mint plant from a piece of mint, what will it be like? Why?',home:'With a grown-up, stand a mint stem in a glass of water by a window. Change the water every few days and watch for roots.'});

NEXT.misc({id:'sprout-light',c:'sprout-needs',kid:'Beans sprout in the dark too. Under the soil, a bean has no light at all.',parent:'Children often think every seed needs sunlight to start growing.',talk:'Ask: when you plant a bean in the soil, how much light reaches it? Does it still come up?'});
NEXT.misc({id:'sprout-soil',c:'sprout-needs',kid:'Damp cotton wool is enough to start a bean. Its first food is packed inside the seed.',parent:'Your child may think a seed cannot start without soil.',talk:'Ask: what was in the jar where the beans sprouted? Was there any soil?'});
NEXT.misc({id:'sprout-drydead',c:'sprout-needs',kid:'It is easy to think a hard, dry bean is dead. It is alive and resting, and water can wake it.',parent:'Your child may think a dry seed is dead.',talk:'Ask: people keep seeds in packets all winter. Why do they still grow in spring?'});
NEXT.misc({id:'sprout-noair',c:'sprout-needs',kid:'A seed needs air as well as water. Deep under water there is hardly any air, so it cannot get going.',parent:'Your child may think that more water is always better for a seed.',talk:'Ask: which jar had the most water? What did its beans have too little of?'});
NEXT.misc({id:'sprout-cold',c:'sprout-needs',kid:'Warmth helps to wake a seed. In a cold fridge, damp beans stay asleep.',parent:'Your child may forget that a seed needs warmth.',talk:'Ask: Jar B and Jar C were both damp. What was different?'});
NEXT.misc({id:'sprout-mixed',c:'sprout-copy',kid:'A cutting comes from one plant, so there is nothing to mix. It is a copy of that plant.',parent:'Your child may think a cutting is a mix of two plants.',talk:'Ask: how many plants did the mint piece come from?'});
NEXT.misc({id:'sprout-cuttingdiff',c:'sprout-copy',kid:'Plant a piece of mint and you get mint. A piece of a plant does not turn into another kind.',parent:'Your child may think a cutting can grow into a different kind of plant.',talk:'Ask: if you grow a new plant from a piece of a red rose, what colour will its flowers be?'});
NEXT.misc({id:'sprout-rootup',c:'sprout-needs',kid:'Turn a bean any way you like. Its root still bends down, and its shoot still bends up.',parent:'Your child may think a seed planted upside down grows upside down.',talk:'Ask: a farmer drops seeds any way up. Why do all the shoots still come out at the top?'});

NEXT.episode({
  id:'w2-sprouts',title:'Seeds, Sprouts and Cuttings',world:'w2',room:'2.4',age:'10+',
  concepts:['sprout-needs','sprout-copy'],words:['germination','cutting'],
  scene:'glasshouse',
  hook:[
    {who:'rafi',face:'cheer',say:'I have my apricot stone! I will plant it in the best soil, in the sunniest spot, and I will eat apricots by Friday!'},
    {who:'idris',face:'smug',say:'An apricot stone can wait a whole winter before it wakes, Rafi. Plant it, but never eat the seed inside: it can make you ill. I have something faster to show you.'},
    {who:'narrator',say:'Four jars stand on the bench under a cloth. Three days ago, Dr Idris put five dry moong beans in each one, on cotton wool. No soil. Not one crumb.'},
    {who:'rafi',face:'wow',say:'Moong beans? That is DAAL! You put lunch in jars!'},
    {who:'idris',face:'think',say:'Jar A is dry and warm. Jar B is damp and warm. Jar C is damp, but it lives in the fridge. Sorry, Jar C. In Jar D, the beans lie deep under water, with hardly any air.'},
    {who:'rafi',face:'smug',say:'Then I know the answer: none of them! Seeds need soil and sun. Everybody knows that.'},
    {who:'kachu',face:'think',say:'Kachu... looked under cloth. Kachu... knows. Kachu... forgot.'},
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},say:'Riddle time! Four jars of beans, all fast asleep. From which one will a green shoot peep?'}
  ],
  predict:{q:'Dr Idris lifts the cloth after three days. Which jar has sprouts?',c:'sprout-needs',truth:'warm',opts:[
    {k:'warm',label:'Jar B: damp and warm',icon:'<svg viewBox="0 0 100 100"><path d="M26 20 H74 V84 Q74 92 66 92 H34 Q26 92 26 84Z" fill="#e4f3fb" stroke="#8fb8d0" stroke-width="4"/><path d="M27 70 Q50 60 73 70 V84 Q73 91 66 91 H34 Q27 91 27 84Z" fill="#bfe3f5"/><path d="M62 30 q-6 10 0 14 q6 -4 0 -14z" fill="#2f8fe0"/><circle cx="40" cy="38" r="9" fill="#ffd34d"/></svg>'},
    {k:'cold',label:'Jar C: damp and cold',icon:'<svg viewBox="0 0 100 100"><path d="M26 20 H74 V84 Q74 92 66 92 H34 Q26 92 26 84Z" fill="#e4f3fb" stroke="#8fb8d0" stroke-width="4"/><path d="M27 70 Q50 60 73 70 V84 Q73 91 66 91 H34 Q27 91 27 84Z" fill="#bfe3f5"/><path d="M62 30 q-6 10 0 14 q6 -4 0 -14z" fill="#2f8fe0"/><path d="M40 28 V48 M31 33 L49 43 M49 33 L31 43" stroke="#4a8fc4" stroke-width="3" stroke-linecap="round"/></svg>',m:'sprout-cold'},
    {k:'dry',label:'Jar A: dry and warm',icon:'<svg viewBox="0 0 100 100"><path d="M26 20 H74 V84 Q74 92 66 92 H34 Q26 92 26 84Z" fill="#fdf8ea" stroke="#c9b98a" stroke-width="4"/><path d="M27 72 Q50 64 73 72 V84 Q73 91 66 91 H34 Q27 91 27 84Z" fill="#fff"/><circle cx="50" cy="40" r="10" fill="#ffd34d"/></svg>',m:'sprout-drydead'}]},
  toyTip:'Press Wait 3 days and watch the four jars. Then try it with the lights off, flip a bean, and look at the mint.',
  toy:function(api){
    var S=api.state,INK='#17395c',GREY='#46647f',PI=Math.PI;
    var JX=[68,196,324,452],NM=['A','B','C','D'],L1=['Dry','Damp','Damp','Under water'],L2=['warm','warm','cold (fridge)','hardly any air'];
    S.view='jars';S.day=0;S.run=false;S.dark=false;S.t=0;S.f=0;S.m=0;S.sv=0;S.sync=false;
    api.button('Wait 3 days ▶',function(){S.view='jars';S.day=0;S.run=true;dots(0);},'go big');
    var st=api.stepper('Day',0,3,0,function(v){S.sv=v;if(S.sync)return;S.view='jars';S.run=false;S.day=v;});
    /* the Day dots follow the clock, so Less and More go on from the day on screen */
    function dots(n){var b=st&&st.querySelectorAll?st.querySelectorAll('.step'):[],k=0;if(b.length<2||typeof b[0].onclick!=='function')return;S.sync=true;while(S.sv!==n&&k++<4)b[S.sv<n?1:0].onclick();S.sync=false;}
    /* how far Jar B has grown, 0 to 1: nothing to see on days 0 and 1, small sprouts on day 2, tall ones on day 3 (the counter uses it too) */
    function grown(){return S.day<2?0:clamp(.35+(S.day-2)*.65,0,1);}
    api.toggle('Lights off',function(on){S.dark=on;S.view='jars';S.run=false;S.day=0;dots(0);api.say(on?'Lights off. Now wait 3 days again: what happens in Jar B?':'Lights on again.');});
    api.button('Flip a bean',function(){S.view='flip';S.run=false;S.day=0;dots(0);S.f=0;api.say('This bean was turned over when its root pointed down. Watch which way the root grows now.');});
    api.button('Mint cutting',function(){S.view='mint';S.run=false;S.day=0;dots(0);S.m=0;api.say('A piece of mint in water. In about 2 weeks it has roots of its own. (Pretend time, to keep it simple.)');});
    api.onTick(function(dt){
      dt=clamp(dt,.001,.1);S.t+=dt;
      if(S.run){S.day+=dt*.62;if(S.day<3)dots(Math.floor(S.day));else{dots(3);S.day=3;S.run=false;api.ran({sprouted:5,total:20,dark:S.dark});
        api.say('Day 3. Jar B: 5 sprouts'+(S.dark?', even in the dark':'')+'. Jars A, C and D: none. That makes 5 out of 20.');}}
      if(S.view==='flip')S.f=Math.min(1,S.f+dt/4);
      if(S.view==='mint')S.m=Math.min(1,S.m+dt/5);
    });
    function ease(u){return u*u*(3-2*u);}
    function bean(x,y,s,a){ctx.save();ctx.translate(x,y);ctx.rotate(a||0);ctx.beginPath();ctx.ellipse(0,0,8*s,5.6*s,0,0,PI*2);ctx.fillStyle='#6f9a3f';ctx.fill();ctx.strokeStyle='#3f5f22';ctx.lineWidth=1.6;ctx.stroke();ctx.fillStyle='#f4f1dc';ctx.fillRect(-2.4*s,-1.3*s,4.8*s,2.2*s);ctx.restore();}
    function jar(k){
      var x=JX[k],top=74,h=150,w=104,g=k===1?grown():0,i,bx,by,sp;
      if(k===2){rr2(x-60,62,120,176,10);ctx.fillStyle=S.dark?'#4a5a6a':'#dfe8ee';ctx.fill();ctx.strokeStyle='#8fa6b8';ctx.lineWidth=3;ctx.stroke();}
      rr2(x-w/2,top,w,h,14);ctx.fillStyle=S.dark?'rgba(120,150,175,.55)':'rgba(228,243,251,.9)';ctx.fill();
      if(k===3){ctx.fillStyle=S.dark?'#3f6f93':'#a9d6ee';ctx.fillRect(x-w/2+3,top+26,w-6,h-40);}
      /* cotton wool: puffy, bluish when damp */
      for(i=0;i<7;i++)circ(x-42+i*14,top+h-16-(i%2)*5,13,k===0?(S.dark?'#b9b6ae':'#ffffff'):(S.dark?'#9fb4c2':'#d9ecf6'));
      for(i=0;i<5;i++){
        bx=x-36+i*18;by=top+h-32-(i%2)*4;
        if(g>0){
          sp=ease(g);
          ctx.strokeStyle='#f7f3df';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(bx+5,by+2);ctx.quadraticCurveTo(bx+11,by+6*sp,bx+6,by+4+22*sp);ctx.stroke();
          ctx.strokeStyle=S.dark?'#e6e2a8':'#8fc46a';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(bx,by-3);ctx.quadraticCurveTo(bx-4,by-20*sp,bx+2,by-6-50*sp*(S.dark?1.12:1));ctx.stroke();
          if(g>.6){ctx.fillStyle=S.dark?'#efe89a':'#5fa84f';ctx.beginPath();ctx.ellipse(bx-3,by-8-50*sp*(S.dark?1.12:1),7,4,-.6,0,PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(bx+7,by-8-50*sp*(S.dark?1.12:1),7,4,.6,0,PI*2);ctx.fill();}
        }
        bean(bx,by,1,(i%3-1)*.4);
      }
      rr2(x-w/2,top,w,h,14);ctx.strokeStyle=S.dark?'#9fb8cc':'#8fb8d0';ctx.lineWidth=4;ctx.stroke();
      if(k===3){for(i=0;i<3;i++)line2(x-30+i*22,top+30,x-18+i*22,top+30,'rgba(255,255,255,.8)',3);}
      circ(x-w/2+16,top+4,15,'#ffd166','#c9912f',2);txt(NM[k],x-w/2+16,top+11,19,INK,'center');
      txt(L1[k],x,264,18,S.dark?'#fff':INK,'center');txt(L2[k],x,286,17,S.dark?'#d6e4ee':GREY,'center');
    }
    function drawJars(){
      var k,n=grown()>0?5:0;
      ctx.fillStyle=S.dark?'#22303d':'#f6ecd6';ctx.fillRect(0,0,520,340);
      ctx.fillStyle=S.dark?'#3a2d22':'#c99a62';ctx.fillRect(0,226,520,16);
      for(k=0;k<4;k++)jar(k);
      txt('Day '+Math.floor(S.day+.0001),16,40,30,S.dark?'#fff':INK,'left');
      txt('Sprouted: '+n+' out of 20',504,40,21,S.dark?'#ffe9a8':'#2f6a35','right');
      txt(S.dark?'lights off, pretend numbers':'pretend numbers',260,324,17,S.dark?'#c9d6e0':'#8a7a5a','center','700');
    }
    function drawFlip(){
      var g=S.f,turn=ease(clamp(g/.25,0,1))*PI,b=ease(clamp((g-.3)/.7,0,1)),cx=170,cy=178;
      ctx.fillStyle='#f6ecd6';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#e6d2a8';ctx.fillRect(0,250,520,90);
      ctx.save();ctx.translate(cx,cy);ctx.rotate(turn);
      ctx.strokeStyle='#d9cfa0';ctx.lineWidth=13;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(24,14);ctx.lineTo(28,52);ctx.stroke();
      ctx.strokeStyle='#8fc46a';ctx.beginPath();ctx.moveTo(-18,-14);ctx.lineTo(-24,-48);ctx.stroke();ctx.restore();
      if(b>0){ /* after the turn the old root tip is up on the left, the old shoot tip is down on the right: both bend back as they grow */
        ctx.strokeStyle='#d9cfa0';ctx.lineWidth=13;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(cx-28,cy-52);ctx.bezierCurveTo(cx-34,cy-52-34*b,cx-34-52*b,cy-52-30*b,cx-34-50*b,cy-52+18*b);ctx.lineTo(cx-34-50*b,cy-52+150*b*b);ctx.stroke();
        ctx.strokeStyle='#8fc46a';ctx.beginPath();ctx.moveTo(cx+24,cy+48);ctx.bezierCurveTo(cx+28,cy+48+30*b,cx+30+48*b,cy+48+28*b,cx+30+48*b,cy+48-14*b);ctx.lineTo(cx+30+48*b,cy+48-150*b*b);ctx.stroke();
        if(b>.8){ctx.fillStyle='#5fa84f';ctx.beginPath();ctx.ellipse(cx+66,cy-106,16,8,-.6,0,PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(cx+92,cy-106,16,8,.6,0,PI*2);ctx.fill();}
      }
      bean(cx,cy,4.4,turn);
      panel(316,70,192,150,'#fffaf0','#cdb98c');
      txt(g<.28?'Turned over...':b<.95?'Growing...':'Look!',412,104,21,INK,'center');
      txt('root bends down',412,144,19,'#8a6a10','center');txt('shoot bends up',412,176,19,'#2f6a35','center');txt('any way up',412,206,17,GREY,'center');
      arrow(486,232,486,276,'#8a6a10',5);arrow(340,276,340,232,'#5fa84f',5);
    }
    function sprig(x,y,s,roots){
      var i,l;ctx.strokeStyle='#5a8a3f';ctx.lineWidth=6*s;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-120*s);ctx.stroke();
      for(i=0;i<4;i++){l=y-46*s-i*24*s;ctx.fillStyle=i%2?'#4f9a47':'#64b058';ctx.beginPath();ctx.ellipse(x-18*s,l,19*s,9*s,.35,0,PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(x+18*s,l,19*s,9*s,-.35,0,PI*2);ctx.fill();}
      if(roots>0){ctx.strokeStyle='#fffdf0';ctx.lineWidth=3;for(i=0;i<6;i++){ctx.beginPath();ctx.moveTo(x,y-4-(i%3)*7);ctx.quadraticCurveTo(x+(i-2.5)*7*roots,y+6*roots,x+(i-2.5)*13*roots,y+(18+(i%2)*10)*roots);ctx.stroke();}}
    }
    function drawMint(){
      ctx.fillStyle='#f6ecd6';ctx.fillRect(0,0,520,340);ctx.fillStyle='#c99a62';ctx.fillRect(0,270,520,16);
      /* the first mint in its pot */
      sprig(110,206,1.05,0);sprig(82,210,.8,0);sprig(140,210,.8,0);ctx.fillStyle='#c4693f';ctx.beginPath();ctx.moveTo(62,206);ctx.lineTo(160,206);ctx.lineTo(148,270);ctx.lineTo(74,270);ctx.closePath();ctx.fill();ctx.fillStyle='#d98a5a';ctx.fillRect(56,200,110,12);
      arrow(182,150,238,150,'#a8783a',5);txt('one piece',210,136,17,GREY,'center');
      /* the cutting in water */
      rr2(268,150,96,120,10);ctx.fillStyle='rgba(228,243,251,.9)';ctx.fill();ctx.fillStyle='#a9d6ee';ctx.fillRect(271,186,90,80);
      sprig(316,216,1.05,ease(S.m));rr2(268,150,96,120,10);ctx.strokeStyle='#8fb8d0';ctx.lineWidth=4;ctx.stroke();
      txt('first mint',110,308,18,INK,'center');txt('mint cutting',316,308,18,INK,'center');
      txt('Day '+Math.round(S.m*14),448,120,28,INK,'center');txt(S.m<.2?'no roots yet':'new roots',448,158,18,'#2f6a35','center');txt('same leaves:',448,200,18,INK,'center');txt('an exact copy',448,224,18,INK,'center');
      txt('about 2 weeks, pretend time',260,30,17,'#8a7a5a','center','700');
    }
    api.onDraw(function(){if(S.view==='flip')drawFlip();else if(S.view==='mint')drawMint();else drawJars();});
  },
  reveal:[
    {who:'idris',face:'happy',scene:'glasshouse',say:function(E){
      if(E.pred==='cold')return 'You said Jar C, damp and cold. It had water and air, but no warmth, so its beans stayed asleep. Jar B is the one: five sprouts out of five.';
      if(E.pred==='dry')return 'You said Jar A, dry and warm. It had warmth and air, but no water, so its beans went on resting. Jar B is the one: five sprouts out of five.';
      return 'You said Jar B, damp and warm. Yes! Five sprouts out of five, and none in any other jar.';}},
    {who:'idris',face:'think',say:'A seed waking up and starting to grow is called {{germination}}. Jar B had all three things a seed needs: water, air and warmth. Each of the other jars had one thing missing.'},
    {who:'rafi',face:'wow',say:'But there is no soil! And they sprouted even with the lights off!'},
    {who:'idris',face:'happy',say:'The bean carries its first food inside it. So it can start with no soil and no light. Later, when it has green leaves, it needs light to make its own food.'},
    {who:'inaya',face:'think',say:'Is that true for every seed?'},
    {who:'idris',face:'smug',say:'A good scientist’s question. For most seeds, yes. Others, like some lettuces, wait for a little light.'},
    {who:'inaya',face:'happy',holds:{inaya:'sketchbook'},say:'And the dry beans in Jar A are not dead. They are alive and resting, just like the bean seed on our Life Checklist.'},
    {who:'rafi',face:'cheer',say:'So may I eat Jar B?'},
    {who:'idris',face:'worry',say:'You may not. Jar B is evidence.'},
    {who:'narrator',say:'Kachu has found a dandelion clock, a round, fluffy ball of seeds. She blows. The seeds float across the Glasshouse. Three of them land in Dr Idris’s tea.'},
    {who:'kachu',face:'cheer',say:'It is... DANDELION!'},
    {who:'inaya',face:'wow',say:'Kachu! For once, it really is!'},
    {who:'idris',face:'happy',say:'The tea was cold anyway. Now, a new plant with no seed at all. This piece of mint stood in water for two weeks, and it grew roots. A piece like this is called a {{cutting}}.'},
    {who:'idris',face:'think',say:'It is a piece of one mint plant, so it grows into an exact copy of it. A seed is different. A plant grown from a seed can be a little unlike the others.'},
    {who:'narrator',scene:'orchard',say:'Baba Yusuf is at the honey market today, but he said they may look at his trees. Veils on. Inaya finds a small tag on every trunk.'},
    {who:'inaya',face:'wow',holds:{inaya:'sketchbook'},say:'All five tags in Row 1 say "Graft of the Old Wall Tree". And in Row 2 they all say "Graft of the Hill Tree"!'},
    {who:'idris',face:'think',say:'A graft is a twig from one tree, joined onto the roots of another. The twig grows into all the branches, flowers and fruit. It is a copy of its first tree, like a cutting.'},
    {who:'idris',face:'smug',say:'So: seeds need water, air and warmth to sprout, and a cutting grows into a copy of the plant it came from.'}
  ],
  why:[
    {q:'But WHY does water wake a seed?',a:'A dry seed is resting. Water soaks in, the seed swells and its coat splits. Then it can start to use the food packed inside it.'},
    {q:'But WHY does a seed need air?',a:'Growing takes energy. The seed uses oxygen from the air to get energy out of its food.'},
    {q:'How does a root know which way is down?',a:'The tip of the root senses the pull of the Earth. If it points the wrong way, it bends as it grows until it points down.'}
  ],
  turn:[
    {type:'num',c:'sprout-needs',q:'Four jars hold 5 beans each, so 20 beans in all. Only the 5 beans in the damp, warm jar sprout. How many beans do not sprout?',a:15,unit:'beans',min:0,max:24,step:1,wrong:{'20':'sprout-soil'},hint:'Start with all the beans, then take away the ones that sprouted.',why:'20 - 5 = 15 beans did not sprout. Each of those three jars had something missing.'},
    {c:'sprout-needs',q:'Jar B sprouted with the lights off, on cotton wool. What does that show about beans?',opts:[{t:'They need a little sunlight to sprout',m:'sprout-light'},'They can sprout without light or soil',{t:'They find some soil in the cotton wool',m:'sprout-soil'}],a:1,hint:'Which two things did Jar B not have at all?',why:'Jar B had water, air and warmth, but no light and no soil. It still sprouted, so beans can start without those two.'},
    {type:'teach',c:'sprout-copy',q:'Kachu is writing a label for a pot with a new mint cutting in it. Which label is right?',opts:[{t:'A mix, because it is made from two mint plants',m:'sprout-mixed'},{t:'A new kind, because a piece changes as it grows',m:'sprout-cuttingdiff'},'A copy, because it is a piece of the first mint'],a:2,hint:'How many plants did the piece come from?',why:'The cutting is a piece of one mint plant. So it grows into an exact copy of that plant.'},
    {c:'sprout-needs',q:'Rafi plants a bean upside down by mistake. Which way will it grow?',opts:['The root bends down and the shoot bends up',{t:'The root grows up and out of the soil',m:'sprout-rootup'},{t:'It cannot grow, as it is the wrong way up',m:'sprout-rootup'}],a:0,hint:'Think of the bean you flipped over. Which way did its root bend?',why:'Roots bend down and shoots bend up, whichever way the seed lies.'},
    {c:'sprout-needs',q:'Someone wants bean sprouts as soon as possible. What is the best plan?',opts:[{t:'Cover the beans with lots of deep water',m:'sprout-noair'},'Keep the beans damp and warm, with air',{t:'Keep the beans damp, and in the fridge',m:'sprout-cold'}],a:1,hint:'Which jar won, and what did it have?',why:'Damp gives water, the open jar gives air, and warmth does the rest. Deep water has hardly any air, and a fridge is too cold.'},
    {hard:true,c:'sprout-needs',q:'Dr Idris boiled the water for Jar D, then let it cool before he poured it in. Why did he boil it?',opts:[{t:'To keep the beans warm for three days',m:'sprout-cold'},'To help the water soak in much faster','To drive out the air mixed in the water'],a:2,hint:'What was Jar D meant to have none of?',why:'Water has a little air mixed into it. Boiling drives most of it out, so the beans in Jar D had water but hardly any air.'},
    {transfer:true,c:'sprout-needs',q:'A sack of dry wheat has stood in a dark, warm shed for months. No seed has sprouted. Why not?',opts:['The wheat is dry, so its seeds are still resting',{t:'It is dark, and wheat seeds need light to sprout',m:'sprout-light'},{t:'The seeds have dried out, so they are all dead',m:'sprout-drydead'}],a:0,hint:'Warmth: yes. Air: yes. What is missing?',why:'The sack has warmth and air but no water. The seeds are alive and resting. Farmers keep grain dry so that it does not sprout.'}
  ],
  more:[
    {type:'fill',c:'sprout-needs',q:'A pumpkin seed has water and air, but it lies in icy mud. To sprout, it still needs ___.',bank:[{t:'sunlight',m:'sprout-light'},{t:'richer soil',m:'sprout-soil'},'warmth'],a:'warmth',why:'A seed needs water, air and warmth. This one has the first two, so it waits for warmer days.'},
    {c:'sprout-needs',q:'Rain floods a field just after the peas are planted. For two weeks they lie deep under water, and none come up. Why?',opts:[{t:'They had no light to help them start',m:'sprout-light'},'They had water but hardly any air',{t:'They needed even more water to wake',m:'sprout-noair'}],a:1,why:'Seeds need air as well as water. Deep under water there is hardly any air, so the peas could not get going.'},
    {c:'sprout-copy',q:'A gardener grows 6 new plants from cuttings of one red rose. What colour will their flowers be?',opts:['Red, as each plant is a copy',{t:'Pink, as a cutting is a mix',m:'sprout-mixed'},{t:'Six colours, one for each',m:'sprout-cuttingdiff'}],a:0,why:'Each cutting is a piece of the same red rose, so each new plant is a copy with red flowers.'},
    {c:'sprout-copy',q:'A farmer has one apple tree with perfect apples. She wants more trees just like it. What should she do?',opts:['Plant the seeds from its best apples',{t:'Join two trees to get a perfect mix',m:'sprout-mixed'},'Graft its twigs onto other apple roots'],a:2,why:'A graft is a twig joined onto other roots. The twig is a piece of the perfect tree, so it grows into a copy. An apple tree grown from a seed is often quite different.'}
  ],
  recall:[
    {c:'cycle-metamorph',q:'A beetle grub lives in the soil and has no wings. Later, a beetle with wings climbs out. What happened?',opts:[{t:'The grub just got bigger, as a kitten does',m:'cycle-babycopy'},'Its body changed shape, by metamorphosis',{t:'A beetle ate the worm and took its place',m:'cycle-caterpillarworm'}],a:1,hint:'A grub is a larva. What happens to a larva?',why:'A grub is a beetle’s larva. It becomes a pupa, its body changes shape, and the adult beetle comes out.'},
    {c:'pollen-fruit',q:'A plum tree flowers in a week when no insects visit it. In summer it has no plums. Why?',opts:['No pollen was carried to its flowers',{t:'No bee was there to make the plums',m:'pollen-beesmake'},{t:'Its petals fell, and petals are the fruit',m:'pollen-petalsfruit'}],a:0,hint:'What do insects carry from flower to flower?',why:'With no visitors, no pollen reached the flowers. No pollen, no fruit.'},
    {c:'water-path',q:'A big plant needs a lot of water. Which part takes most of it in?',opts:[{t:'The leaves, whenever it rains on them',m:'water-leafdrink'},{t:'The flowers, which pass it down the stem',m:'water-flowerdrink'},'The roots, through hairs in the soil'],a:2,hint:'After the rain has soaked away, where is the water?',why:'Water soaks into the tiny root hairs from the soil. Then it climbs up the stem to the leaves.'}
  ],
  gadget:{id:'sprout-jar',name:'Sprout Jar',line:'A jar, damp cotton wool and a bean: water, air and warmth do the rest.'},
  next:{beats:[
    {who:'inaya',face:'think',scene:'orchard',holds:{inaya:'sketchbook'},say:'So every tree in Row 1 is a copy of the Old Wall Tree.'},
    {who:'rafi',face:'cheer',say:'Five copies! Like five Kachus!'},
    {who:'kachu',face:'wow',say:'Five... Kachus?'},
    {who:'idris',face:'think',say:'Copies share the same recipe inside. Tomorrow Baba Yusuf is back, and he will bring his blossom notes.'}
  ],teaser:'Same Family, Not the Same'}
});
})();
