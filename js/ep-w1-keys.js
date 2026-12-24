/* Biology, World 1 "The Green Glasshouse", chapter 2: Sorting the Living World (room 1.2). Toy: canvas (the Branching Key). Clue 2: the bug is a ladybird. */
(function(){
PL.word({id:'kingdom',w:'kingdom',say:'KING-dum',room:'1.2',mean:'One of the biggest groups of living things, like animals, plants or fungi. Living things in a kingdom share big things.',ex:'A snail and a sparrow are both in the animal kingdom.',root:'From "king" and "-dom", an old ending for the place or the power that someone has.',ur:'مملکت (جانداروں کا بڑا گروہ)',formal:'The kingdoms are animals, plants, fungi, bacteria and protoctists.'});
PL.word({id:'species',w:'species',say:'SPEE-sheez',room:'1.2',mean:'One kind of living thing. All the seven-spot ladybirds in the world are one species.',ex:'You and Rafi are the same species, Homo sapiens.',root:'From a Latin word that means "kind" or "look".',ur:'نوع',formal:'A species is one kind of organism. Its members share the same main features.'});
PL.word({id:'key',w:'key',say:'KEE',room:'1.2',mean:'A list of yes-or-no questions that leads you to the name of a living thing. Not the kind that opens a door!',ex:'The key asked, "Has it got feathers?" and the answer was yes.',root:'The same word as a door key, but a different meaning: it unlocks a name, not a lock.',ur:'شناختی کلید',formal:'A dichotomous key names an organism through a series of paired choices.'});

NEXT.concept({id:'key-groups',name:'Kingdoms and species',world:'w1',room:'1.2',sum:'Living things are sorted into big groups called kingdoms (animals, plants, fungi, and two more) by what they share. A species is one kind of living thing. A spider is not an insect, and a mushroom is not a plant.',dinner:'A mushroom grows in the garden. Is it a plant? What kingdom is it in?',home:'Find an animal and a plant outdoors with a grown-up. If you see a wild mushroom, look but do not touch. Which kingdom is each in?'});
NEXT.concept({id:'key-names',name:'A key names a living thing',world:'w1',room:'1.2',sum:'A key names a living thing with yes-or-no questions, one at a time. Each question splits a group in two, so 6 creatures need 5 questions in the key.',dinner:'Can you name a creature in the garden with five yes-or-no questions?',home:'Make a key with two yes-or-no questions to tell a cat, a fish and a bird apart.'});

NEXT.misc({id:'key-spiderinsect',c:'key-groups',kid:'A spider has 8 legs and 2 body parts. An insect has 6 legs and 3 body parts.',parent:'Children often call every small creature with legs an insect.',talk:'Ask: how many legs does a spider have? How many does a ladybird have?'});
NEXT.misc({id:'key-mushroomplant',c:'key-groups',kid:'It is easy to think a mushroom is a plant, as it grows in soil. It is a fungus, a kingdom of its own.',parent:'Mushrooms grow in soil, so children often file them with plants.',talk:'Ask: does a mushroom have leaves, or green parts? What does it grow from?'});
NEXT.misc({id:'key-oneeach',c:'key-names',kid:'Try it with two creatures: one question splits them. Each extra creature needs one more question, so 6 creatures need 5.',parent:'Children expect one question per creature rather than a branching tree.',talk:'Ask: if a question splits a group in two, how many splits make six single creatures?'});
NEXT.misc({id:'key-colour',c:'key-groups',kid:'Put a green frog beside a green leaf. The colour matches, but one is an animal and one is part of a plant.',parent:'Colour is the first thing children see, so they group by it.',talk:'Ask: is a red ladybird more like a red poppy or a black beetle? Why?'});
NEXT.misc({id:'key-doorkey',c:'key-names',kid:'Many people first think of a door key. This key opens a name: it asks yes-or-no questions until you know the living thing.',parent:'Children know "key" only as the thing that opens a lock.',talk:'Ask: what other things have two meanings, like key or bat?'});
NEXT.misc({id:'key-specieskingdom',c:'key-groups',kid:'A species is one kind, like the seven-spot ladybird. A kingdom is a huge group of many kinds.',parent:'Children mix up the sizes of the groups.',talk:'Ask: is "animals" one species or a kingdom? Is the seven-spot ladybird?'});
NEXT.misc({id:'key-allbugs',c:'key-groups',kid:'At first it can seem that small creatures are all insects. Snails, worms and spiders are small, but they are not insects.',parent:'Children call all small creatures bugs or insects.',talk:'Ask: how many legs does an insect have? Does a snail have any?'});

NEXT.episode({
  id:'w1-keys',title:'Sorting the Living World',world:'w1',room:'1.2',age:'8+',
  concepts:['key-groups','key-names'],words:['kingdom','species','key'],
  guest:'nasreen',scene:'meadow',
  hook:[
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},say:'Here is my sketch of the bug. Red back, black spots, six legs. It sat very still on the jasmine leaf, so I drew every spot.'},
    {who:'rafi',face:'worry',say:'Arrest it! Nobody droops our jasmine! I have my net. Well, I have my hat in my net.'},
    {who:'nasreen',face:'think',say:'The meadow has hundreds of creatures. Each one has a name. How do you name just one?'},
    {who:'inaya',face:'happy',say:'Ask questions, one at a time. Each one has a yes or no answer. A list like that is called a key.'},
    {who:'rafi',face:'wow',say:'A key? Will it unlock the bug?'},
    {who:'idris',face:'happy',say:'Ha! No door, Rafi. This kind of key opens a name. Words can mean two things: a door key, and a key for naming.'},
    {who:'kachu',face:'think',say:'Sorry, Kachu is late again. Kachu... thinks... what is a key? Is it... dandelion?'},
    {who:'inaya',face:'think',say:'Think about my bug. Which questions would name it for sure?'}
  ],
  predict:{q:'A key must name 6 creatures. How many different yes-or-no questions must the whole key hold?',c:'key-names',truth:'five',opts:[
    {k:'five',label:'Five questions',icon:'<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="56" font-weight="700" text-anchor="middle" fill="#4a8fc4" font-family="Quicksand,sans-serif">5</text></svg>'},
    {k:'six',label:'Six questions',icon:'<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="56" font-weight="700" text-anchor="middle" fill="#e2574c" font-family="Quicksand,sans-serif">6</text></svg>',m:'key-oneeach'},
    {k:'three',label:'Three questions',icon:'<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="56" font-weight="700" text-anchor="middle" fill="#8a6a4a" font-family="Quicksand,sans-serif">3</text></svg>'}]},
  toyTip:'Tap a creature card, then press YES or NO for each question. Or press NAME THEM ALL and watch.',
  toy:function(api){
    var S=api.state;
    var CR=[{n:'ladybird',legs:6,shell:0,feath:0},{n:'spider',legs:8,shell:0,feath:0},{n:'snail',legs:0,shell:1,feath:0},
            {n:'earthworm',legs:0,shell:0,feath:0},{n:'sparrow',legs:2,shell:0,feath:1},{n:'frog',legs:4,shell:0,feath:0}];
    var ND={1:{x:280,y:24,q:'Has legs?',yes:3,no:2},2:{x:130,y:72,q:'Has a shell?',yes:'snail',no:'earthworm'},3:{x:330,y:72,q:'Has feathers?',yes:'sparrow',no:4},
            4:{x:385,y:124,q:'More than 6 legs?',yes:'spider',no:5},5:{x:440,y:176,q:'Exactly 6 legs?',yes:'ladybird',no:'frog'}};
    var LF={snail:[75,124],earthworm:[176,124],sparrow:[275,124],spider:[335,176],ladybird:[393,224],frog:[482,224]};
    var CARD_X=2,CARD_W=84,CARD_STEP=86,CARD_Y=268,CARD_H=68;
    function art(n){return (/^[aeiou]/.test(n)?'An ':'A ')+n;}
    function truth(node,c){if(node===1)return c.legs>0;if(node===2)return !!c.shell;if(node===3)return !!c.feath;if(node===4)return c.legs>6;return c.legs===6;}
    function whyNot(node,c){var a=art(c.n);
      if(node===1)return c.legs?a+' has '+c.legs+' legs.':a+' has no legs.';
      if(node===2)return c.shell?a+' has a shell.':a+' has no shell.';
      if(node===3)return c.feath?a+' has feathers.':a+' has no feathers.';
      if(node===4)return a+' has '+c.legs+' legs'+(c.legs>6?': more than 6.':', not more than 6.');
      return c.legs===6?a+' has exactly 6 legs.':a+' has '+c.legs+' legs, not 6.';}
    function count(){var n=0;for(var i=0;i<6;i++)if(S.named[i])n++;return n;}
    function reset(){S.sel=-1;S.node=0;S.trail=[];S.named=[0,0,0,0,0,0];S.asked=[0,0,0,0,0,0];S.msg='';S.bad=null;S.leaf='';S.auto=false;S.t=0;S.pulse=0;S.ranDone=false;S.show=S.show||false;}
    reset();S.show=false;
    function pick(i){S.sel=i;S.node=1;S.trail=[];S.bad=null;S.leaf='';S.msg='';}
    function nextUnnamed(){for(var i=0;i<6;i++)if(!S.named[i])return i;return -1;}
    function answer(a){
      if(S.sel<0||S.node<1)return;
      var c=CR[S.sel],node=S.node;
      if(a!==truth(node,c)){S.bad={node:node,a:a,t:1.6};S.msg='Not quite. '+whyNot(node,c)+' Try again!';if(window.SFX&&SFX.almost)SFX.almost();return;}
      var n=ND[node],to=a?n.yes:n.no;
      S.trail.push({from:node,to:to,a:a});S.bad=null;
      if(typeof to==='number'){S.node=to;S.msg='';if(window.SFX&&SFX.tap)SFX.tap();}
      else{
        S.node=0;S.leaf=to;S.named[S.sel]=1;S.asked[S.sel]=S.trail.length;
        S.msg=art(to)+'! Named with '+S.trail.length+' questions.';
        if(window.SFX&&SFX.ok)SFX.ok();
        if(S.auto)S.t=-.15;
        if(count()===6&&!S.ranDone){S.ranDone=true;S.auto=false;api.ran({named:6,asked:S.asked.slice(),questions:5});api.say('All six named, with a key of only 5 questions!');}
      }
    }
    api.button('YES',function(){if(!S.auto)answer(true);},'');
    api.button('NO',function(){if(!S.auto)answer(false);},'');
    api.button('NAME THEM ALL ▶',function(){if(count()===6)reset();S.auto=true;S.t=0;},'go big');
    api.toggle('Show the questions',function(on){S.show=on;});
    api.button('Start again',function(){reset();},'sm');
    api.onTick(function(dt){
      S.pulse+=dt;
      if(S.bad){S.bad.t-=dt;if(S.bad.t<=0)S.bad=null;}
      if(!S.auto)return;
      S.t+=dt;if(S.t<.22)return;S.t=0;
      if(S.node<1){var i=nextUnnamed();if(i<0){S.auto=false;return;}pick(i);return;}
      answer(truth(S.node,CR[S.sel]));
    });
    api.onPointer({down:function(x,y){
      if(S.auto)return;
      for(var i=0;i<6;i++){var cx=CARD_X+i*CARD_STEP;if(x>=cx&&x<=cx+CARD_W&&y>=CARD_Y&&y<=CARD_Y+CARD_H){pick(i);if(window.SFX&&SFX.tap)SFX.tap();return;}}
    }});
    function childPos(to){return typeof to==='number'?[ND[to].x,ND[to].y]:LF[to];}
    function inTrail(from,to){for(var i=0;i<S.trail.length;i++)if(S.trail[i].from===from&&S.trail[i].to===to)return true;return false;}
    function visited(node){for(var i=0;i<S.trail.length;i++)if(S.trail[i].from===node)return true;return false;}
    function icon(i,cx,cy){
      var dk='#2b1d16';
      if(i===0){circ(cx,cy+1,13,'#e2574c');line2(cx,cy-12,cx,cy+14,dk,2);circ(cx,cy-14,5,dk);dot(cx-6,cy-3,2.6,dk);dot(cx+6,cy-3,2.6,dk);dot(cx-5,cy+7,2.6,dk);dot(cx+5,cy+7,2.6,dk);}
      else if(i===1){for(var k=0;k<4;k++){line2(cx-5,cy-3+k*3,cx-21,cy-13+k*9,dk,2);line2(cx+5,cy-3+k*3,cx+21,cy-13+k*9,dk,2);}circ(cx,cy,9,'#5a4a5a');circ(cx,cy-9,5,'#5a4a5a');}
      else if(i===2){line2(cx-20,cy+11,cx+14,cy+11,'#b8c27a',8);circ(cx-4,cy-2,12,'#c9a06a');circ(cx-4,cy-2,6,'#8a6a3a');circ(cx+17,cy+8,5,'#b8c27a');line2(cx+17,cy+5,cx+21,cy-5,'#8a9a4a',2);}
      else if(i===3){ctx.strokeStyle='#e8909a';ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(cx-22,cy+6);ctx.quadraticCurveTo(cx-11,cy-12,cx,cy+3);ctx.quadraticCurveTo(cx+11,cy+16,cx+22,cy-5);ctx.stroke();}
      else if(i===4){ctx.fillStyle='#a8784a';ctx.beginPath();ctx.ellipse(cx,cy+2,15,10,-.2,0,7);ctx.fill();circ(cx+13,cy-7,7,'#a8784a');dot(cx+15,cy-8,1.8,dk);ctx.fillStyle='#f2b134';ctx.beginPath();ctx.moveTo(cx+19,cy-8);ctx.lineTo(cx+26,cy-5);ctx.lineTo(cx+19,cy-4);ctx.fill();line2(cx-3,cy+10,cx-3,cy+18,dk,2);line2(cx+3,cy+10,cx+3,cy+18,dk,2);}
      else{ctx.fillStyle='#5fb05a';ctx.beginPath();ctx.ellipse(cx,cy+3,16,11,0,0,7);ctx.fill();circ(cx-8,cy-8,5,'#5fb05a');circ(cx+8,cy-8,5,'#5fb05a');dot(cx-8,cy-9,2,dk);dot(cx+8,cy-9,2,dk);line2(cx-10,cy+12,cx-18,cy+18,'#4a9a4a',3);line2(cx+10,cy+12,cx+18,cy+18,'#4a9a4a',3);}
    }
    api.onDraw(function(){
      var i,k,n,id,p,q,to,a,col,w;
      ctx.fillStyle='#eef7e2';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#dff0cf';ctx.fillRect(0,236,520,104);
      /* counter and kingdoms shelf */
      txt('Questions in this key: 5',4,19,17,'#17395c','left','800');
      txt('Living things named: '+count()+' of 6',4,41,17,'#17395c','left','800');
      txt('Kingdoms',516,19,17,'#46647f','right','800');
      txt('Animals: '+count(),516,41,17,'#17395c','right','800');
      txt('Plants: 1',516,63,17,'#17395c','right','800');
      txt('Fungi: 1',516,85,17,'#17395c','right','800');
      /* branches */
      for(id=1;id<=5;id++){n=ND[id];
        [true,false].forEach(function(ans){
          to=ans?n.yes:n.no;p=childPos(to);
          var onPath=inTrail(id,to),isBad=S.bad&&S.bad.node===id&&S.bad.a===ans;
          col=isBad?'#e2574c':(onPath?'#3f9a48':'#9a8a70');
          line2(n.x,n.y,p[0],p[1],col,onPath||isBad?6:3);
        });}
      for(id=1;id<=5;id++){n=ND[id];
        [true,false].forEach(function(ans){
          to=ans?n.yes:n.no;p=childPos(to);var f=(id===5)?.42:.6,lx=n.x+(p[0]-n.x)*f,ly=n.y+(p[1]-n.y)*f,lab=ans?'yes':'no';   /* question 5's branches are short: its labels sit nearer the circle, clear of the name tags */
          rr2(lx-18,ly-12,36,22,8);ctx.fillStyle='rgba(255,255,255,.92)';ctx.fill();
          txt(lab,lx,ly+6,17,ans?'#2f7a3a':'#b8372e','center','800');
        });}
      /* question circles */
      for(id=1;id<=5;id++){n=ND[id];
        col=(S.node===id)?'#ffd166':(visited(id)?'#bfe6a8':'#ffffff');
        circ(n.x,n.y,16,col,S.node===id?'#c98a22':'#6b4a2a',S.node===id?4:2.5);
        txt(String(id),n.x,n.y+6,17,'#2b1d16','center','800');
      }
      /* leaves */
      Object.keys(LF).forEach(function(nm){
        var ln=(S.named[CR.map(function(c){return c.n;}).indexOf(nm)]===1);w=ln?nm.length*9.4+16:32;p=LF[nm];
        var isBadLeaf=S.bad&&((S.bad.a?ND[S.bad.node].yes:ND[S.bad.node].no)===nm);
        rr2(p[0]-w/2,p[1]-13,w,26,13);ctx.fillStyle=isBadLeaf?'#ffc9c0':(S.leaf===nm?'#ffe08a':(ln?'#bfe6a8':'#f2efe6'));ctx.fill();
        ctx.strokeStyle=isBadLeaf?'#e2574c':'#8a7a5a';ctx.lineWidth=2;ctx.stroke();
        txt(ln?nm:'?',p[0],p[1]+6,17,'#2b1d16','center','700');
      });
      /* banner */
      var msg=S.msg;
      if(!msg){msg=S.sel<0?'Tap a creature, then answer the key.':(S.node>0?'Q'+S.node+' for the '+CR[S.sel].n+': '+ND[S.node].q:'Tap another creature.');}
      rr2(6,240,508,26,10);ctx.fillStyle=S.bad?'#ffe3de':'#ffffff';ctx.fill();
      txt(msg,260,259,17,S.bad?'#b8372e':'#17395c','center','800');
      /* creature cards */
      for(i=0;i<6;i++){var cx=CARD_X+i*CARD_STEP,sel=(S.sel===i);
        rr2(cx,CARD_Y,CARD_W,CARD_H,12);ctx.fillStyle=sel?'#fff3b0':(S.named[i]?'#dff3d0':'#ffffff');ctx.fill();
        var pulse=(S.sel<0&&!S.auto)?(.5+.5*Math.sin(S.pulse*4)):0;
        ctx.strokeStyle=sel?'#c98a22':(pulse>.6?'#e2a02a':'#8a7a5a');ctx.lineWidth=sel||pulse>.6?4:2;ctx.stroke();
        icon(i,cx+CARD_W/2,CARD_Y+27);
        ctx.fillStyle='#2b1d16';ctx.font='700 17px Quicksand, sans-serif';ctx.textAlign='center';ctx.fillText(CR[i].n,cx+CARD_W/2,CARD_Y+60,CARD_W-10);ctx.textAlign='left';   /* the last number keeps a long name (earthworm) inside its card */
        if(S.named[i]){line2(cx+66,CARD_Y+10,cx+71,CARD_Y+16,'#2f7a3a',4);line2(cx+71,CARD_Y+16,cx+79,CARD_Y+5,'#2f7a3a',4);}
      }
      /* the list of questions (toggle) */
      if(S.show){
        rr2(10,52,300,160,12);ctx.fillStyle='rgba(255,253,246,.96)';ctx.fill();ctx.strokeStyle='#8a7a5a';ctx.lineWidth=2;ctx.stroke();
        txt('The questions of the key',22,78,17,'#46647f','left','800');
        for(id=1;id<=5;id++)txt(id+'.  '+ND[id].q,24,78+id*25,17,'#17395c','left','800');
      }
    });
    api.cleanup=function(){S.auto=false;};
  },
  reveal:[
    {who:'inaya',face:'happy',say:function(E){return E.pred==='five'?'You said five questions. Right! Each question splits a group in two, so six creatures need five.':(E.pred==='six'?'You said six, one for each creature. Close, but questions are shared. Each one splits a group in two, so six creatures need five.':'You said three. Look at the whole key: each question splits a group in two, so six creatures need five questions.');}},
    {who:'idris',face:'smug',say:'This list of questions is a {{key}}. It names a {{living-thing}} with yes-or-no questions, one at a time.'},
    {who:'idris',face:'think',say:'Scientists sort every living thing into huge groups called {{kingdom|kingdoms}}. Animals are one kingdom. Plants are another. Fungi are a third.'},
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},say:'A mushroom is a fungus, not a plant. Two more kingdoms are bacteria and protoctists. We meet them later.'},
    {who:'rafi',face:'cheer',say:'So where do people go? With the animals? Then I will catch one more for the list! ...Got it. It is my hat again.'},
    {who:'inaya',face:'happy',say:'Yes. Scientists sort people with the animals, because our bodies work in much the same way. Our scientific name is Homo sapiens. Yours is Homo hungrius, Rafi, but that one is a joke.'},
    {who:'idris',face:'happy',say:'A {{species}} is one kind of living thing. All humans are one species. All the seven-spot ladybirds in the world are one species too.'},
    {who:'idris',face:'think',say:'A spider has 8 legs and 2 body parts, so it is not an insect. An insect has 6 legs and 3 body parts. Snails and earthworms are not insects either.'},
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},say:'Now my bug. Has legs? Yes. Feathers? No. More than 6 legs? No. Exactly 6 legs? Yes! It is a ladybird: Coccinella septempunctata.'},
    {who:'nasreen',face:'cheer',say:'Ladybirds eat greenfly, tiny insects that suck the juice out of plants. That bug is a friend of the jasmine, not a pest.'},
    {who:'rafi',face:'happy',say:'I take back the arrest. Off you go, little ladybird!'},
    {who:'inaya',face:'happy',say:'We sort living things into groups by what they share, and a key names them with yes-or-no questions.'}
  ],
  why:[
    {q:'But WHY not just sort them by colour?',a:'Colour can fool you. A green frog and a green leaf match, but one is an animal and one is part of a plant. Groups come from what bodies share, like legs or feathers.'},
    {q:'How can six creatures need only five questions?',a:'Each question splits one group into two smaller groups. Five splits turn one big group into six single creatures.'},
    {q:'A mushroom grows in soil. Why is it not a plant?',a:'Growing in soil does not make something a plant. A mushroom has no green parts and no leaves. It is a fungus, a kingdom of its own.'}
  ],
  turn:[
    {type:'teach',c:'key-groups',q:'Kachu says: "Sort them by what their bodies share." Rafi says: "No, sort them by colour!" Who is right?',opts:[{t:'Rafi: colour is the easiest thing to see',m:'key-colour'},'Kachu: what bodies share shows what is alike','Neither: sort them by size, big or small'],a:1,hint:'A green frog and a green leaf match. Are they the same kind of thing?',why:'Kachu is right. Colour can fool you, so living things are sorted by what they really share, like legs, shells or feathers.'},
    {type:'num',c:'key-names',q:'How many questions does the key ask to name the ladybird? Follow its lit path in the toy.',a:4,unit:'questions',min:1,max:6,step:1,wrong:{'6':'key-oneeach'},hint:'Count the question circles that lit up on the ladybird path.',why:'Legs? Feathers? More than 6 legs? Exactly 6 legs? That is 4 questions. The whole key holds 5, but a ladybird does not need them all.'},
    {c:'key-groups',q:'A spider is waiting on its web. Is it an insect?',opts:[{t:'Yes, it has legs like an insect',m:'key-spiderinsect'},{t:'Yes, all tiny creatures are',m:'key-allbugs'},'No, it has 8 legs, not 6'],a:2,hint:'How many legs does an insect have?',why:'An insect has 6 legs and 3 body parts. A spider has 8 legs, so it is not an insect.'},
    {c:'key-groups',q:'Which kingdom is a mushroom in?',opts:[{t:'Plants, as it grows in soil',m:'key-mushroomplant'},'Fungi, a group of its own','Animals, as it has no leaves'],a:1,hint:'A mushroom has no leaves or green parts.',why:'A mushroom is a fungus. Fungi are a kingdom of their own, not plants.'},
    {type:'fill',c:'key-groups',q:'The house sparrow is just one kind of bird. Scientists call one kind a ___.',bank:['species',{t:'kingdom',m:'key-specieskingdom'},'key'],a:'species',hint:'Do you need the word for a huge group, or for one kind?',why:'A species is one kind, like the seven-spot ladybird. A kingdom is a huge group of many kinds.',uses:['species','kingdom']},
    {type:'num',hard:true,c:'key-names',q:'A key for 8 creatures needs how many questions? Think of 6 creatures and 5 questions.',a:7,unit:'questions',min:1,max:10,step:1,wrong:{'8':'key-oneeach'},hint:'For 6 creatures the key had 5 questions. How is 5 related to 6?',why:'Each question splits a group in two. For 8 creatures you need 7 splits, one fewer than the number of creatures.'},
    {c:'key-names',transfer:true,q:'A park ranger uses a key to name the trees in a park. What does that key do?',opts:['It names a tree by yes-or-no questions',{t:'It opens a gate so people can get in',m:'key-doorkey'},'It marks each tree with a dab of paint'],a:0,hint:'Remember: a key for naming is a list of questions.',why:'A key for naming asks yes-or-no questions, such as "Does it have needles?", until the tree has its name.'}
  ],
  more:[
    {c:'key-groups',q:'Think of an orange goldfish, an orange marigold and a grey mouse. Which two share a kingdom?',opts:[{t:'Goldfish and marigold',m:'key-colour'},'Goldfish and grey mouse','Grey mouse and marigold'],a:1,why:'A goldfish and a mouse are both animals. A marigold is a plant, even though its colour matches the fish.'},
    {c:'key-groups',q:'You lift a log and find three small creatures. Which one is an insect?',opts:['An ant, with 6 legs',{t:'A slug, with no legs',m:'key-allbugs'},{t:'A woodlouse, with 14 legs',m:'key-allbugs'}],a:0,why:'An insect has 6 legs and 3 body parts, like the ant. Slugs and woodlice are small too, but they are not insects.'},
    {c:'key-names',type:'num',q:'A key names 3 pets. "Has fur?" Yes: cat. No: go on to "Has feathers?" Yes: parrot. No: lizard. How many questions name the lizard?',a:2,unit:'questions',min:1,max:5,step:1,wrong:{'3':'key-oneeach'},why:'Has fur? No. Has feathers? No. After those 2 questions, the lizard is the last pet left.'},
    {c:'key-names',q:'You are writing a key to tell a duck from a fish. Which question works best?',opts:['Does it have feathers?',{t:'Is it a pretty colour?',m:'key-colour'},'Would you like to keep it?'],a:0,why:'A duck has feathers and a fish has none, so the yes or no answer tells them apart.'}
  ],
  recall:[
    {c:'alive-signs',q:'A toy robot cat walks and miaows. Is it a living thing?',opts:[{t:'Yes, it moves and makes sounds',m:'alive-onesign'},'Yes, it has a face and a tail','No, it misses most of the signs'],a:2,hint:'Do one or two signs make a living thing?',why:'A living thing shows all seven signs of life. The toy only moves and makes sounds.'},
    {c:'alive-sorting',q:'A pumpkin seed has sat dry in a packet all winter. What is it?',opts:['Alive, but still resting',{t:'Dead, it cannot grow',m:'alive-seeddead'},'Never alive, like a stone'],a:0,hint:'What happens when a dry seed gets water and warmth?',why:'A dry seed is alive and resting. With water and warmth it wakes up and grows.'},
    {c:'alive-sorting',q:'A candle flame flickers and grows taller. Is it alive?',opts:[{t:'Yes, it feeds on the wax',m:'alive-fire'},'No, it cannot sense things',{t:'Yes, it moves by itself',m:'alive-moves'}],a:1,hint:'Can a flame see, hear or feel anything?',why:'A flame grows and uses up wax, but it cannot sense the world. A living thing shows all seven signs.'}
  ],
  gadget:{id:'branching-key',name:'Branching Key',line:'One question at a time, and every living thing gets its name.'},
  next:{beats:[
    {who:'idris',face:'think',say:'The ladybird is innocent. So why is my jasmine still drooping? Let\'s ask the leaf, very close up.'},
    {who:'rafi',face:'wow',say:'Closer than close? With your lens?'},
    {who:'idris',face:'happy',say:'Even closer. If I can find my lens... Ah, round my neck. Tomorrow: the old microscope.'}
  ],teaser:'Closer than close'}
});
})();
