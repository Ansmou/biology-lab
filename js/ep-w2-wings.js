/* Biology, World 2 "Wings and Seeds", chapter 2: Egg to Wings (8+). Toy: Life-Cycle Wheel (canvas). Clue 2 of "The Case of the Empty Branches":
   8 to 14 March was a cold week and the bees stayed in the hive. The honeycomb "cells" are called wax rooms here: in this app a cell is the living unit.
   Numbers the toy and the story share: honeybee worker egg 3 days + larva 6 + pupa 12 = 21 days ("about, not exact"); cold week about 9 °C, 0 visits. */
(function(){
PL.word({id:'life-cycle',w:'life cycle',say:'LIFE SY-kul',room:'2.2',mean:'The stages a living thing goes through as it grows up.',ex:'Egg, larva, pupa, adult: that is the life cycle of a bee.',root:'"Cycle" comes from a Greek word, kyklos, which means a circle or a wheel.',formal:'A life cycle is the series of stages in the life of an organism.'});
PL.word({id:'metamorphosis',w:'metamorphosis',say:'met-uh-MOR-fuh-sis',room:'2.2',mean:'A big change of body shape as an animal grows up, like a caterpillar turning into a butterfly.',ex:'A tadpole turns into a frog by metamorphosis.',root:'From two Greek words: meta, a change, and morphe, a shape.',formal:'Metamorphosis is a marked change in body form between the young stage and the adult stage of an animal.'});
PL.word({id:'larva',w:'larva',say:'LAR-vuh',room:'2.2',mean:'The young stage of an insect that looks nothing like the adult, such as a grub or a caterpillar.',ex:'A caterpillar is the larva of a butterfly or a moth.',root:'From a Latin word, larva, which can mean a mask. The young insect hides what it will become. For more than one, say larvae.',formal:'A larva is the immature, feeding stage of an animal that undergoes metamorphosis.'});

NEXT.concept({id:'cycle-stages',name:'The stages of a life',world:'w2',room:'2.2',sum:'A bee and a butterfly have four stages: egg, larva, pupa, adult. The stages come in the same order every time.',dinner:'What are the four stages in the life of a butterfly, in order?',home:'Draw a wheel with four pictures: egg, caterpillar, chrysalis, butterfly. Add arrows, then tell someone the story of the wheel.'});
NEXT.concept({id:'cycle-metamorph',name:'Changing shape: metamorphosis',world:'w2',room:'2.2',sum:'Some animals change their whole body shape as they grow up: a larva becomes a bee, a tadpole becomes a frog. Others, such as tortoises and cats, start as small copies and just grow.',dinner:'A tadpole and a kitten both grow up. Which one changes its whole shape?',home:'With a grown-up, look at a pond, a garden or a book for a caterpillar or a tadpole. Look, do not touch. What will it turn into?'});

NEXT.misc({id:'cycle-babycopy',c:'cycle-metamorph',kid:'Some young animals are small copies, like a kitten. A caterpillar is not one of them: its whole body changes shape.',parent:'Your child may think every young animal looks like a small adult.',talk:'Ask: does a caterpillar look like a small butterfly? What about a kitten and a cat?'});
NEXT.misc({id:'cycle-caterpillarworm',c:'cycle-stages',kid:'A caterpillar or a grub is a young insect. An earthworm is a different animal, and it stays a worm all its life.',parent:'Children often call larvae and caterpillars worms.',talk:'Ask: what will a caterpillar become? What will an earthworm become?'});
NEXT.misc({id:'cycle-pupadead',c:'cycle-metamorph',kid:'The pupa looks still, but inside it is busy. Its body is being rebuilt.',parent:'Your child may think a pupa that does not move is dead.',talk:'Ask: what goes into the chrysalis, and what comes out? So was it really doing nothing?'});
NEXT.misc({id:'cycle-tadpolefish',c:'cycle-metamorph',kid:'It is easy to take a tadpole for a fish, as it has gills and a tail. Watch it for some weeks: it grows legs.',parent:'Your child may think a tadpole is a kind of small fish.',talk:'Ask: does a fish ever grow legs and hop out of the pond? What does a tadpole do?'});
NEXT.misc({id:'cycle-order',c:'cycle-stages',kid:'Egg comes first, then larva, then pupa, then adult. The stages do not run backwards.',parent:'Your child may mix up the order of the stages.',talk:'Ask: which comes just before the wings, the egg or the pupa?'});
NEXT.misc({id:'cycle-smallbaby',c:'cycle-metamorph',kid:'At first it can seem that a small bee is a baby. When a bee comes out with wings, it has finished growing.',parent:'Children often think small flying insects are babies that will get bigger.',talk:'Ask: when does a bee do its growing, as a larva or after it has wings?'});
NEXT.misc({id:'cycle-coldfly',c:'cycle-stages',kid:'Bees like warm days. When it is colder than about 12 °C, most of them stay in the hive.',parent:'Your child may think bees fly in any weather.',talk:'Ask: when do you see bees at the flowers, on a warm day or on a cold one?'});
NEXT.misc({id:'cycle-dayslength',c:'cycle-stages',kid:'The larva stage starts on the day the egg stage ends. Count on from that day, and do not start again from zero.',parent:'Your child may mix up how long a stage lasts and the day on which it ends.',talk:'Ask: if the egg takes 3 days, on which day does the larva stage start? When does it end?'});

NEXT.episode({
  id:'w2-wings',title:'Egg to Wings',world:'w2',room:'2.2',age:'8+',
  concepts:['cycle-stages','cycle-metamorph'],words:['life-cycle','metamorphosis','larva'],
  scene:'orchard',guest:'yusuf',
  hook:[
    {who:'narrator',say:'Next morning, three white hives hum under the apricot trees. Everyone has a bee veil on. They stand well back and keep still.'},
    {who:'yusuf',face:'happy',say:'Good morning, Hive Three. We have visitors. They will be polite.'},
    {who:'idris',face:'happy',say:'I will rest my tea on the roof of Hive One. Only for a moment.'},
    {who:'yusuf',face:'think',holds:{yusuf:'frame'},say:'Look at this honeycomb from there. In this wax room, a tiny egg. In that one, something fat, white and wriggly. And these wax rooms have lids on.'},
    {who:'rafi',face:'wow',say:'Where are the baby bees with little wings? And are those... WORMS? Hello, wriggler! Would you like a samosa?'},
    {who:'yusuf',face:'smug',say:'No, thank you. The other bees bring it food. They are better cooks than you.'},
    {who:'kachu',face:'think',say:'Kachu... was a caterpillar... once?'},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'I do not think so, Kachu. But here is a puzzle for my sketchbook. How does a white, wriggly thing become a bee?'}
  ],
  predict:{q:'What is the fat, white, wriggly thing in the wax room?',c:'cycle-stages',truth:'young',opts:[
    {k:'young',label:'A young bee that will change shape',icon:'<svg viewBox="0 0 100 100"><path d="M50 8 L86 29 V71 L50 92 L14 71 V29Z" fill="#f7d98a" stroke="#c9912f" stroke-width="5"/><path d="M34 58 Q30 34 52 34 Q72 36 66 54 Q60 64 52 56" fill="none" stroke="#fffdf4" stroke-width="15" stroke-linecap="round"/><text x="50" y="86" font-size="20" font-weight="700" text-anchor="middle" fill="#7a5326">?</text></svg>'},
    {k:'worm',label:'A worm that lives in the hive',icon:'<svg viewBox="0 0 100 100"><path d="M14 62 Q28 40 42 58 T70 56 T88 46" fill="none" stroke="#d98a78" stroke-width="13" stroke-linecap="round"/><circle cx="86" cy="44" r="2.4" fill="#2b1d16"/></svg>',m:'cycle-caterpillarworm'}]},
  toyTip:'Press Run 21 days and watch the wheel. Then step through the stages, and try the frog wheel and the cold week.',
  toy:function(api){
    var S=api.state,INK='#17395c',GREY='#46647f',PI=Math.PI;
    /* stage starts (day) and lengths: egg 0-3, larva 3-9, pupa 9-21, adult from day 21 */
    var START=[0,3,9,21],LEN=[3,6,12],NM=['egg','larva','pupa','adult'],FN=['spawn','tadpole','froglet','frog'];
    S.mode='bee';S.day=0;S.run=false;S.t=0;S.ft=0;S.frun=false;
    function stageOf(d){return d>=21?3:d>=9?2:d>=3?1:0;}
    api.button('Run 21 days ▶',function(){S.mode='bee';S.day=0;S.run=true;S.frun=false;},'go big');
    api.stepper('Stage',1,4,1,function(v){
      S.mode='bee';S.run=false;S.frun=false;S.day=START[v-1];
      api.say(v<4?('Stage '+v+', '+NM[v-1]+': it lasts about '+LEN[v-1]+' days.'):'Stage 4, adult: a bee with wings, out of its wax room.');
    });
    api.button('Frog wheel',function(){S.mode='frog';S.run=false;S.ft=0;S.frun=true;api.say('A frog’s wheel: spawn, tadpole, froglet, frog. From spawn to froglet takes about 4 months, and it depends on the warmth.');});
    api.button('Cold week',function(){S.mode='cold';S.run=false;S.frun=false;api.say('About 9 °C outside. The bees huddle together in the hive and keep the young ones warm. Nobody flies out.');});
    api.onTick(function(dt){
      dt=clamp(dt,.001,.1);S.t+=dt;
      if(S.run){S.day+=dt*3;if(S.day>=21){S.day=21;S.run=false;api.ran({animal:'bee',day:21});api.say('Day 21: out she comes, with wings. She is full size already.');}}
      if(S.frun){S.ft+=dt/1.5;if(S.ft>=3){S.ft=3;S.frun=false;}}
    });
    function hex(x,y,r,fill,st){var i;ctx.beginPath();for(i=0;i<6;i++)ctx.lineTo(x+r*Math.cos(PI/6+i*PI/3),y+r*Math.sin(PI/6+i*PI/3));ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=st||'#c9912f';ctx.lineWidth=4;ctx.stroke();}
    function ell(x,y,rx,ry,f,rot,st){ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot||0,0,PI*2);ctx.fillStyle=f;ctx.fill();if(st){ctx.strokeStyle=st;ctx.lineWidth=2;ctx.stroke();}}
    function bee(x,y,s,flap){
      ctx.save();ctx.translate(x,y);ctx.scale(s,s);
      ell(-3,-13,8,13,'rgba(214,236,250,.95)',-.5+flap,'#8fb8d0');ell(7,-13,8,13,'rgba(214,236,250,.95)',.35-flap,'#8fb8d0');
      ell(0,0,19,11,'#f2b134',0,'#6b4426');ctx.fillStyle='#4a2f1a';ctx.fillRect(-9,-10,5,20);ctx.fillRect(1,-10.5,5,21);
      circ(18,-1,8,'#6b4426');circ(20,-3,2,'#fff');line2(20,-8,26,-15,'#4a2f1a',2);line2(16,-8,19,-17,'#4a2f1a',2);
      line2(-6,10,-9,17,'#4a2f1a',2);line2(1,11,0,18,'#4a2f1a',2);line2(8,10,11,17,'#4a2f1a',2);ctx.restore();
    }
    function beePic(k,x,y,r){
      var w=Math.sin(S.t*4)*2;
      if(k<3){hex(x,y,r,k===2?'#fbe7b4':'#f7d98a');}else hex(x,y,r,'#eef7ff','#8fb8d0');
      if(k===0){ell(x,y+4,4,11,'#fffef8',.35,'#b9a878');}
      if(k===1){ctx.strokeStyle='#b9a878';ctx.lineWidth=r*.46+3;ctx.lineCap='round';ctx.beginPath();ctx.arc(x,y+2,r*.4,.62*PI+w*.03,1.92*PI);ctx.stroke();ctx.strokeStyle='#fffef8';ctx.lineWidth=r*.46;ctx.beginPath();ctx.arc(x,y+2,r*.4,.62*PI+w*.03,1.92*PI);ctx.stroke();for(var j=0;j<4;j++){var g=(.85+j*.28)*PI;line2(x+Math.cos(g)*r*.2,y+2+Math.sin(g)*r*.2,x+Math.cos(g)*r*.6,y+2+Math.sin(g)*r*.6,'#ddd3b4',2);}circ(x+r*.4*Math.cos(1.95*PI),y+2+r*.4*Math.sin(1.95*PI),r*.17,'#c9912f');}
      if(k===2){ell(x-2,y+6,r*.52,r*.3,'#fffef8',0,'#b9a878');circ(x+r*.46,y+4,r*.2,'#fffef8','#b9a878',2);ell(x-3,y-1,r*.3,r*.13,'#e6dcc0',-.3,'#b9a878');circ(x+r*.52,y+3,2.6,'#8a6a8a');
        line2(x-r*.2,y-r*.62,x+r*.2,y-r*.62,'#c9912f',5);}
      if(k===3)bee(x,y+3,r/34,Math.sin(S.t*20)*.12);
    }
    function frogPic(k,x,y,r){
      circ(x,y,r,k===3?'#dff0d0':'#cfe9f6','#8fb8d0',4);var i,w=Math.sin(S.t*5)*3;
      if(k===0){var P=[[-12,-8],[4,-12],[14,2],[-4,4],[-14,10],[6,14]];for(i=0;i<P.length;i++){circ(x+P[i][0],y+P[i][1],9,'rgba(244,252,246,.95)','#9ac0a8',1.5);circ(x+P[i][0],y+P[i][1],3,'#2b1d16');}}
      if(k===1){ctx.strokeStyle='#4a5a34';ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-4,y);ctx.quadraticCurveTo(x+10,y+w,x+24,y-w);ctx.stroke();ell(x-10,y,13,10,'#4a5a34');circ(x-16,y-3,2.4,'#fff');line2(x-4,y-8,x-1,y-15,'#c98a78',3);line2(x-4,y+8,x-1,y+15,'#c98a78',3);}
      if(k>1){var s=k===2?.8:1.12,c=k===2?'#6f8f3f':'#5fa03f';
        if(k===2){ctx.strokeStyle=c;ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x+10,y+4);ctx.lineTo(x+24,y+6+w*.5);ctx.stroke();}
        line2(x+8*s,y+8*s,x+17*s,y+17*s,c,6*s);line2(x+17*s,y+17*s,x+6*s,y+18*s,c,5*s);line2(x-6*s,y+8*s,x-12*s,y+18*s,c,5*s);
        ell(x,y+2,16*s,11*s,c,-.25);circ(x-12*s,y-8*s,5.4*s,c);circ(x-12*s,y-9*s,3,'#fff');circ(x-13*s,y-9*s,1.6,'#2b1d16');}
    }
    var CX=150,CY=160,RR=92,POS=[[0,-1],[1,0],[0,1],[-1,0]];
    function wheel(now,pic,names){
      var i,a0,p;
      ctx.strokeStyle='#d8c48a';ctx.lineWidth=9;ctx.beginPath();ctx.arc(CX,CY,RR,0,PI*2);ctx.stroke();
      for(i=0;i<3;i++){a0=-PI/2+i*PI/2+PI/4;p=[CX+RR*Math.cos(a0),CY+RR*Math.sin(a0)];ctx.save();ctx.translate(p[0],p[1]);ctx.rotate(a0+PI/2);ctx.fillStyle='#a8783a';ctx.beginPath();ctx.moveTo(-9,-10);ctx.lineTo(11,0);ctx.lineTo(-9,10);ctx.closePath();ctx.fill();ctx.restore();}
      for(i=0;i<4;i++){p=[CX+RR*POS[i][0],CY+RR*POS[i][1]];if(i===now)circ(p[0],p[1],44,'rgba(255,209,102,.55)');pic(i,p[0],p[1],i===now?36:30);}
      txt(names[now],CX,CY+7,23,INK,'center');
    }
    function bar(x,y,w){
      var i,xx=x,ww,cols=['#fff3c4','#ffd98a','#f7b84a'],done=S.day/21*w;
      for(i=0;i<3;i++){ww=LEN[i]/21*w;ctx.fillStyle=cols[i];ctx.fillRect(xx,y,ww,26);xx+=ww;}
      ctx.fillStyle='rgba(63,125,58,.35)';ctx.fillRect(x,y,done,26);ctx.strokeStyle='#8a6a3a';ctx.lineWidth=2;ctx.strokeRect(x,y,w,26);
      line2(x+done,y-7,x+done,y+33,'#3f7d3a',4);
    }
    api.onDraw(function(){
      var i,k,a;
      ctx.fillStyle='#f6ecd6';ctx.fillRect(0,0,520,340);
      if(S.mode==='cold'){
        ctx.fillStyle='#b9c4cd';ctx.fillRect(0,0,520,250);ctx.fillStyle='#8fae84';ctx.fillRect(0,250,520,90);
        cloud(70,60,1.7);cloud(230,40,1.4);cloud(400,70,1.8);
        for(i=0;i<16;i++){a=(S.t*120+i*47)%250;line2(20+(i*33)%500,a,16+(i*33)%500,a+12,'#8fa6b8',2);}
        ctx.fillStyle='#6b4426';ctx.fillRect(70,268,12,30);ctx.fillRect(238,268,12,30);
        rr2(56,130,208,140,8);ctx.fillStyle='#fbfaf4';ctx.fill();ctx.strokeStyle='#b8b09a';ctx.lineWidth=4;ctx.stroke();
        ctx.fillStyle='#8e9aa6';ctx.beginPath();ctx.moveTo(44,132);ctx.lineTo(160,96);ctx.lineTo(276,132);ctx.closePath();ctx.fill();
        rr2(72,146,176,104,8);ctx.fillStyle='#7a5a2a';ctx.fill();
        for(i=0;i<12;i++){k=[0,1,2,3,0.5,1.5,2.5,3.5,0,1,2,3];bee(112+k[i]*30+Math.sin(S.t*6+i)*1.5,178+Math.floor(i/4)*26,.62,0);}
        panel(300,120,200,150,'#fffaf0','#8a6a3a');txt('9 °C',400,158,30,INK,'center');txt('Visits today: 0',400,196,20,'#a2371f','center');txt('the bees huddle',400,226,17,GREY,'center');txt('to keep warm',400,248,17,GREY,'center');
        txt('pretend numbers',400,322,17,'#4a5a3a','center','700');return;
      }
      if(S.mode==='frog'){
        k=Math.min(3,Math.floor(S.ft+.001));wheel(k,frogPic,FN);
        txt('Frog',396,54,26,INK,'center');
        txt(['eggs in jelly','gills and a tail','legs and lungs','a grown frog'][k],396,96,20,'#7a4a12','center');
        panel(288,122,216,112,'#fffaf0','#cdb98c');txt('Spawn to froglet:',396,152,18,INK,'center');txt('about 4 months',396,180,20,INK,'center');txt('depends on warmth',396,212,17,GREY,'center');
        txt('times are about, not exact',396,322,17,'#8a7a5a','center','700');return;
      }
      k=stageOf(S.day);wheel(k,beePic,NM);
      txt('Day '+Math.floor(S.day+.0001),396,64,40,INK,'center');
      txt(k<3?(NM[k]+': about '+LEN[k]+' days'):'adult: wings, full size',396,104,20,'#7a4a12','center');
      bar(290,140,212);
      txt('0',290,200,17,GREY,'center');txt('21 days',502,200,17,GREY,'right');
      txt(['a tiny white egg','it eats and grows','lid on, changing shape','out of the wax room'][k],396,240,19,INK,'center');
      txt('days are about, not exact',396,322,17,'#8a7a5a','center','700');
    });
  },
  reveal:[
    {who:'inaya',face:'happy',scene:'orchard',say:function(E){return E.pred==='worm'?'You said it was a worm. It does look like one! But a worm stays a worm. This one grows legs and wings, because it is a young bee.':'You said it was a young bee that will change shape. Yes! No wings and no legs yet, but they are coming.';}},
    {who:'idris',face:'happy',say:'A young insect like that is called a {{larva}}. You know another one already. A caterpillar is a butterfly’s larva.'},
    {who:'yusuf',face:'happy',say:'First, an egg. Then the larva eats, and eats, and grows. Then my bees close its wax room with a lid. Inside, it becomes a pupa.'},
    {who:'idris',face:'think',say:'A pupa hardly moves, but its body is being rebuilt. Legs, eyes and wings all form. A big change of body shape like that is called {{metamorphosis}}.'},
    {who:'rafi',face:'wow',say:'It goes in as a noodle and comes out with WINGS!'},
    {who:'idris',face:'happy',say:'Egg, larva, pupa, adult. The stages a living thing goes through as it grows up are its {{life-cycle}}. A butterfly has the same four. Its pupa is called a chrysalis.'},
    {who:'rafi',face:'smug',holds:{inaya:'sketchbook'},say:'Inaya, your arrow says "larva", but it points at a bee with wings.'},
    {who:'inaya',face:'worry',say:'The bee moved. My arrow did not.'},
    {who:'yusuf',face:'think',scene:'stream',say:'Now, the stream. Stay beside me. We look, and we do not touch. See those dots in jelly? That is frogspawn: frogs’ eggs.'},
    {who:'idris',face:'happy',say:'Each egg hatches into a tadpole. It has gills and a tail, like a fish, but it is a young frog. Slowly it grows legs and lungs, and its tail shrinks. Then it is a froglet, a tiny frog.'},
    {who:'rafi',face:'cheer',say:'Another shape-changer! Hop on, little legs!'},
    {who:'kachu',face:'worry',say:'And Kachu? Was Kachu... a tadpole?'},
    {who:'idris',face:'happy',say:'No, Kachu. You hatched from an egg as a tiny tortoise, shell and all. After that you just grew. Not every animal changes shape.'},
    {who:'idris',face:'worry',scene:'orchard',say:'My tea! It has been on the hive roof all morning. It is as cold as March.'},
    {who:'yusuf',face:'think',say:'March, yes. Let me read you my diary. "8 to 14 March: cold week, about 9 °C. Bees stayed in the hive all week."'},
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},say:'So: a bee goes egg, larva, pupa, adult. A frog goes spawn, tadpole, froglet, frog.'}
  ],
  why:[
    {q:'But WHY does a small bee not grow into a big bee?',a:'A bee does its growing as a larva. When it comes out with wings, its hard outer skin cannot stretch, so it stays that size.'},
    {q:'Is a pupa just asleep?',a:'No. It looks still from outside, but inside it is very busy. The larva’s body is being changed into the body of a bee.'},
    {q:'But WHY do bees stay in when it is cold?',a:'A bee needs warm muscles to fly. Below about 12 °C most bees stay in the hive and huddle close, which keeps the young ones warm too.'}
  ],
  turn:[
    {type:'order',c:'cycle-stages',q:'Put the life of a honeybee in order. Start at the egg.',items:['egg','larva','pupa','adult bee'],hint:'The wriggly eater comes before the still one with a lid on its room.',why:'Egg, larva, pupa, adult. The larva eats and grows, the pupa changes shape, and the adult has wings.'},
    {type:'num',c:'cycle-stages',q:'A bee is an egg for 3 days. Then it is a larva for 6 days. On which day does it become a pupa?',a:9,unit:'days old',min:0,max:21,step:1,wrong:{'6':'cycle-dayslength','12':'cycle-dayslength','3':'cycle-dayslength'},hint:'The larva stage starts when the egg stage ends. Count on from there.',why:'3 days as an egg and 6 more as a larva: 3 + 6 = 9.'},
    {c:'cycle-metamorph',q:'A tadpole swims past. It has gills and a tail. What is it?',opts:['A young frog that will grow legs',{t:'A small fish from the stream',m:'cycle-tadpolefish'},{t:'A grown-up frog, but very small',m:'cycle-babycopy'}],a:0,hint:'What did the frog wheel show after the tadpole?',why:'A tadpole is a young frog. It grows legs and lungs, and its tail shrinks.'},
    {c:'cycle-metamorph',q:'Under its wax lid, a bee pupa has hardly moved for days. What is happening?',opts:[{t:'It has died, as it lies so still',m:'cycle-pupadead'},{t:'It is turning back into a larva',m:'cycle-order'},'Its body is being rebuilt'],a:2,hint:'What went in under the lid, and what comes out on day 21?',why:'Inside the still pupa, legs, eyes and wings are forming. It looks quiet, but it is alive and changing.'},
    {type:'teach',c:'cycle-metamorph',q:'Kachu says: "That bee with wings is tiny. It is a baby, so it will grow bigger." What do you tell her?',opts:[{t:'Right: small bees are babies and big ones are adults',m:'cycle-smallbaby'},'It has its wings, so it has finished growing already',{t:'Not yet: first it has to turn into a pupa again',m:'cycle-order'}],a:1,hint:'In which stage does a bee do its growing?',why:'A bee grows as a larva. A bee with wings is an adult, and its hard outer skin cannot stretch, so it stays the same size.'},
    {c:'cycle-stages',q:'In the cold week it was about 9 °C all week. What did the bees do?',opts:['They huddled together in the hive',{t:'They flew to the flowers as usual',m:'cycle-coldfly'},'They flew away to a warmer land'],a:0,hint:'Think of Baba Yusuf’s diary. How many bees went out that week?',why:'Below about 12 °C, most bees stay in the hive and keep close together to stay warm.'},
    {transfer:true,c:'cycle-metamorph',q:'A striped caterpillar is munching leaves in a park. What will it become?',opts:[{t:'A long worm, once it is full',m:'cycle-caterpillarworm'},{t:'A much bigger caterpillar, for life',m:'cycle-babycopy'},'A butterfly or a moth, with wings'],a:2,hint:'A caterpillar is a larva. Which stages come after the larva?',why:'A caterpillar is a larva. It becomes a pupa, its body changes shape, and out comes a butterfly or a moth.'}
  ],
  more:[
    {type:'fill',c:'cycle-stages',q:'A butterfly’s pupa hangs under a twig. Just before this stage, it was a ___.',bank:[{t:'butterfly',m:'cycle-order'},'caterpillar',{t:'tiny egg',m:'cycle-order'}],a:'caterpillar',why:'The order is egg, caterpillar (the larva), pupa, butterfly. The caterpillar comes just before the pupa.'},
    {c:'cycle-stages',q:'A caterpillar is a larva. What does a larva do for most of its time?',opts:[{t:'It flies about to look for flowers',m:'cycle-order'},{t:'It lies still and changes its shape',m:'cycle-order'},'It eats a lot and grows bigger'],a:2,why:'The larva is the stage that eats and grows. The pupa changes shape, and the adult has the wings.'},
    {c:'cycle-metamorph',q:'Which of these young animals will change its whole body shape as it grows up?',opts:[{t:'A kitten, a young cat',m:'cycle-babycopy'},'A maggot, the larva of a fly',{t:'A chick, which grows into a hen',m:'cycle-babycopy'}],a:1,why:'A maggot has no legs or wings, and it turns into a fly that has both. A kitten or a chick already has its legs, and it mainly grows.'},
    {c:'cycle-metamorph',q:'A froglet sits by a pond. It has four legs and a short tail. What happens next?',opts:['Its tail shrinks and it goes on growing',{t:'It grows gills and lives like a fish',m:'cycle-tadpolefish'},{t:'It lies still as a pupa under a lid',m:'cycle-order'}],a:0,why:'A froglet loses the last of its tail and grows into an adult frog. Frogs have no pupa stage.'}
  ],
  recall:[
    {c:'vert-arthropod',q:'Something small crawls up a garden wall. It has 8 legs and 2 body parts. What is it?',opts:[{t:'An insect, as it is small and crawls',m:'vert-spiderinsect'},'A spider, which is not an insect',{t:'A worm, as worms crawl along too',m:'vert-wormarthropod'}],a:1,hint:'How many legs does an ant have? Does that match?',why:'A spider has 8 legs and 2 body parts. An insect has 6 legs and 3. Both are arthropods.'},
    {c:'vert-groups',q:'A snake has a backbone and dry, scaly skin. Which animal is in the same group?',opts:[{t:'A frog, which has damp skin',m:'vert-frogreptile'},'An earthworm, which has no legs','A tortoise, as it is scaly too'],a:2,hint:'Which one has dry, scaly skin and a backbone as well?',why:'Snakes and tortoises are reptiles: they have a backbone and dry, scaly skin. A frog is an amphibian.'},
    {c:'alive-signs',q:'Living things show seven signs of life. An icicle hangs from a roof and gets longer every night. Is it alive?',opts:['No: it cannot feed or sense anything',{t:'Yes: anything that gets bigger is alive',m:'alive-onesign'},{t:'Yes: it drips, so it is moving',m:'alive-moves'}],a:0,hint:'Is getting bigger enough? Which signs are missing?',why:'An icicle gets bigger as water freezes onto it, but it cannot feed, sense or do the other signs of life. It is not alive.'}
  ],
  gadget:{id:'lifecycle-wheel',name:'Life-Cycle Wheel',line:'Spin it to follow a life: egg, larva, pupa, adult.'},
  next:{beats:[
    {who:'yusuf',face:'think',scene:'orchard',say:'In the cold week, no bee left the hive. Hmm.'},
    {who:'inaya',face:'think',say:'But Row 2 has fruit. So something reached those flowers.'},
    {who:'rafi',face:'smug',say:'I still say sparrows. Sneaky ones.'},
    {who:'yusuf',face:'happy',say:'Tomorrow, watch my bees on the clover under the trees. Bees and flowers have a deal.'}
  ],teaser:'Flowers at Work'}
});
})();
