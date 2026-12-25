/* Biology, World 4 "The Web of Life", chapter 3: Slow Change (10+). Toy: Twenty Moths (canvas). No case clue here: a stop on the walk home.
   Told with plants and animals only; nothing for or against anybody's belief; human origins are left for families (the grown-ups page says so).
   House rules: no animal changes because it wants, needs or tries to; one animal does not change into another in its life; "best" depends on the place;
   say "pass on their features", and nothing about how. No moth is shown hurt: it fades.
   Numbers the toy and the story share (pretend): 20 moths each spring. On dark bark, from the start, dark moths are 4, 8, 12, 16 (pale 16, 12, 8, 4).
   The rule: the bird finds 10 of the 20, mostly the easy-to-see ones, and next spring there are 20 again in the same mix as the 10 that were left. */
(function(){
PL.word({id:'evolution',w:'evolution',say:'ee-vuh-LOO-shun',room:'4.3',mean:'A slow change in a kind of living thing, over very many years.',ex:'Fossils help scientists to study evolution.',root:'From a Latin word, evolutio, which means unrolling, like opening a rolled-up book.',formal:'Evolution is the change in the inherited features of a population over many generations.'});
PL.word({id:'natural-selection',w:'natural selection',say:'NACH-uh-rul sih-LEK-shun',room:'4.3',mean:'The living things that suit their place best tend to live longest and pass on their features. So those features slowly become more common.',ex:'By natural selection, dark moths became common on dark bark.',root:'Select comes from a Latin word, seligere, which means to pick out. Here it means that the ones that suit the place live longest.',formal:'In natural selection, individuals with features that suit their environment are more likely to survive and pass on those features.'});
PL.word({id:'fossil',w:'fossil',say:'FOSS-ul',room:'4.3',mean:'The remains or the shape of a living thing from long ago, kept in rock.',ex:'The fossil of a shell was in the rock, high up on the hill.',root:'From a Latin word, fossilis, which means dug up.',formal:'Fossils are the preserved remains or traces of organisms from long ago.'});

NEXT.concept({id:'change-select',name:'The ones that suit the place live on',world:'w4',room:'4.3',sum:'Living things of one kind are not all the same. The ones that suit their place best tend to live longest and pass on their features. So those features slowly become more common. No animal chooses to change, and what is "best" depends on the place.',dinner:'On snow, which rabbit is easier for an eagle to see: a white one or a brown one? And on brown earth?',home:'Hide 10 green and 10 orange bits of wool in the grass. Give somebody one minute to find as many as they can. Which colour was found the most?'});
NEXT.concept({id:'change-long',name:'Slow change over a very long time',world:'w4',room:'4.3',sum:'Evolution is slow change in a kind of living thing over very many years. Fossils are clues to animals and plants of long ago. This chapter is about animals and plants only: human origins are not in the app and are left for families.',dinner:'How can anybody know what an animal looked like millions of years ago?',home:'With a grown-up, press a leaf or a shell into clay, then lift it off. What does the shape tell you, and what can it not tell you?'});

NEXT.misc({id:'change-wanted',c:'change-select',kid:'It is easy to say that the moths turned dark to be safe. But no moth can choose its colour. The dark ones were dark already, and more of them lived on.',parent:'Your child may think animals change because they want or need to. Most children (and many adults) say this at first.',talk:'Ask: if a pale moth wished very hard, could it turn dark? So how did the group get darker?'});
NEXT.misc({id:'change-onelife',c:'change-long',kid:'One animal does not evolve. It is the whole group that slowly changes, over very many years.',parent:'Your child may think one animal can evolve in its own lifetime, as in some games and cartoons.',talk:'Ask: in the toy, did any one moth change colour? What did change?'});
NEXT.misc({id:'change-darkbest',c:'change-select',kid:'Dark was good on dark bark. Put the same moths on pale bark, and the pale ones are harder to see. The best colour depends on the place.',parent:'Your child may think one feature is the best everywhere.',talk:'Ask: a thick fur coat is good in the snow. Is it good in a desert?'});
NEXT.misc({id:'change-nochange',c:'change-long',kid:'Kinds of living things can change, but so slowly that nobody notices from day to day. Fossils help us to see it.',parent:'Your child may think animals and plants have always been just as they are today.',talk:'Ask: what can a fossil show us that no living animal can?'});
NEXT.misc({id:'change-readone',c:'change-select',kid:'That is how many there were, not how many MORE. Take the first number away from the last one.',parent:'Your child read one number from the question in place of finding the difference.',talk:'Ask: there were 5 apples and now there are 9. How many more is that?'});

var MO=function(x,y,s,dark){var w=dark?'#4a3d38':'#efe9da',e=dark?'#2a211e':'#a89c84';return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 -9 Q12 -9 23 9 Q12 14 0 8 Q-12 14 -23 9 Q-12 -9 0 -9Z" fill="'+w+'" stroke="'+e+'" stroke-width="1.8"/><path d="M0 -10 V9" stroke="'+e+'" stroke-width="4" stroke-linecap="round"/></g>';};
var BK='<svg viewBox="0 0 100 100"><rect x="6" y="4" width="88" height="92" rx="10" fill="#6b574b"/><path d="M26 6 Q32 50 24 94 M74 6 Q68 50 76 94" fill="none" stroke="#54443b" stroke-width="3"/>';

NEXT.episode({
  id:'w4-change',title:'Slow Change',world:'w4',room:'4.3',age:'10+',
  concepts:['change-select','change-long'],words:['evolution','natural-selection','fossil'],
  scene:'forest',sky:'moths',guest:'kamran',
  hook:[
    {who:'narrator',say:'Nobody moves. Kamran holds the torch still. More moths flutter in from the dark, and settle on the old trunk.'},
    {who:'rafi',face:'wow',say:'There is a pale one! And there! And there! Three moths. That is all of them.'},
    {who:'narrator',say:'Then a piece of bark takes off, and flies past the end of his nose.'},
    {who:'rafi',face:'worry',say:'WAAAH! The TREE is flying!'},
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},say:'That was a dark moth, Rafi. There are four dark ones. They were here the whole time.'},
    {who:'idris',face:'worry',say:'One of them is on my lens! I am so sorry, moth. I thought you were a smudge.'},
    {who:'kachu',face:'smug',say:'Kachu... looks like rock. Kachu... very clever.'},
    {who:'rafi',face:'think',say:'But WHY are there two colours? Did the dark ones paint themselves?'},
    {who:'kamran',face:'think',say:'Here is a clue. Moths like these rest on the bark all day long. Which ones will a hungry bird find first?'}
  ],
  predict:{q:'Birds hunt the moths on a dark trunk. After three years, which colour will most of the moths be?',c:'change-select',truth:'dark',opts:[
    {k:'dark',label:'Most will be dark',icon:BK+MO(32,24,.8,1)+MO(70,30,.8,1)+MO(48,50,.8,1)+MO(28,74,.8,1)+MO(72,78,.8,0)+'</svg>'},
    {k:'pale',label:'Most will be pale, as before',icon:BK+MO(32,24,.8,0)+MO(70,30,.8,0)+MO(48,50,.8,0)+MO(28,74,.8,0)+MO(72,78,.8,1)+'</svg>',m:'change-nochange'},
    {k:'learn',label:'All dark: they learn to match',icon:BK+MO(50,26,1,0)+'<path d="M50 42 V60 M43 54 L50 62 L57 54" stroke="#ffd34d" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'+MO(50,78,1,1)+'</svg>',m:'change-wanted'}]},
  toyTip:'Press Run 3 years and watch the trunk. Each year a bird comes by. Then turn on Pale bark and run 3 more years.',
  toy:function(api){
    var S=api.state,INK='#17395c',GREY='#46647f',PI=Math.PI;
    /* 20 places on the trunk: 4 across, 5 down, a little uneven; and the order in which places get the dark moths at the start */
    var P=[],i,j;for(i=0;i<5;i++)for(j=0;j<4;j++)P.push({x:52+j*78+((i*7+j*13)%5-2)*4+(i%2?10:-6),y:38+i*63+((i*5+j*11)%5-2)*4,a:((i*3+j*5)%7-3)*.13});
    var FIRST=[5,10,3,16];
    /* m = how many moths match the bark now -> how many match next spring. 10 are left each year: half of the new number match */
    var NEXTM={0:0,2:4,4:8,8:12,12:16,16:18,18:18};
    S.pale=false;S.t=0;reset();
    function reset(){S.dark=P.map(function(q,i){return FIRST.indexOf(i)>=0;});S.year=0;S.hist=[];S.run=-1;S.lost={};S.step=-1;S.flip=0;}
    function nd(){return S.dark.filter(function(d){return d;}).length;}
    function pick(list,n,seed){var l=list.slice(),o=[],k=seed*7+3;while(o.length<n&&l.length){k=(k*13+5)%97;o.push(l.splice(k%l.length,1)[0]);}return o;}
    function hunt(){   /* one summer: the bird finds 10 of the 20 */
      var match=[],easy=[],i,m,left;for(i=0;i<20;i++)(S.dark[i]!==S.pale?match:easy).push(i);
      m=NEXTM[match.length];if(m==null)m=match.length;left=m/2;S.lost={};
      pick(match,match.length-left,S.year+1).concat(pick(easy,easy.length-(10-left),S.year+2)).forEach(function(q){S.lost[q]=1;});
    }
    function spring(){   /* 20 again: every gap takes the colour of one of the 10 that were left */
      var stay=[],gap=[],i;for(i=0;i<20;i++)(S.lost[i]?gap:stay).push(i);gap.forEach(function(g,k){S.dark[g]=S.dark[stay[k%stay.length]];});S.lost={};
    }
    var Y=2.3;   /* seconds for one year */
    api.button('Run 3 years ▶',function(){if(S.run>=0)return;S.run=0;S.year=0;S.step=0;S.hist=[nd()];S.lost={};S.from=nd();api.say('Year 0: '+(20-nd())+' pale moths and '+nd()+' dark ones. Here comes a hungry bird...');},'go big');
    api.toggle('Pale bark',function(on){S.pale=on;S.run=-1;S.lost={};S.hist=[];S.year=0;api.say(on?'The bark is clean and pale now. The moths are the same ones. Which will the bird find this time?':'The bark is dark again.');});
    api.button('Start again',function(){reset();api.say('16 pale moths and 4 dark ones, as at the start.');});
    api.onTick(function(dt){
      dt=clamp(dt,.001,.1);S.t+=dt;if(S.run<0)return;S.run+=dt;
      var y=Math.min(2,Math.floor(S.run/Y)),u=(S.run-y*Y)/Y;
      if(S.step===0&&u>=.25&&S.year===y){hunt();S.step=1;}
      if(S.step===1&&(u>=.8||S.run>=(y+1)*Y||S.run>=3*Y)){spring();S.year++;S.hist.push(nd());S.step=0;}
      if(S.year===3&&S.run>=3*Y){S.run=-1;var d=nd();api.ran({pale:S.pale,from:S.from,dark:d});
        api.say('After 3 years: '+(20-d)+' pale and '+d+' dark. '+(S.pale?(S.from>10?'On pale bark, the pale ones came back!':'On pale bark, the pale ones are hard to see, so they do well.'):(S.from<10?'No moth changed colour. More dark ones were left each time. Now try Pale bark.':'On dark bark, the dark ones go on doing well.')));}
    });
    function moth(x,y,a,dark,al){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(1.12,1.12);ctx.globalAlpha=al;ctx.fillStyle=dark?'#51433c':'#ece5d3';ctx.strokeStyle=dark?'#75645a':'#b3a78e';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(0,-9);ctx.quadraticCurveTo(12,-9,23,9);ctx.quadraticCurveTo(12,14,0,8);ctx.quadraticCurveTo(-12,14,-23,9);ctx.quadraticCurveTo(-12,-9,0,-9);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.strokeStyle=dark?'#2f2622':'#8a7f6a';ctx.lineCap='round';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,-9);ctx.lineTo(0,8);ctx.stroke();ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(8,0);ctx.lineTo(11,2);ctx.moveTo(13,6);ctx.lineTo(16,7);ctx.moveTo(-8,0);ctx.lineTo(-11,2);ctx.moveTo(-13,6);ctx.lineTo(-16,7);ctx.stroke();ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(-1,-10);ctx.lineTo(-6,-16);ctx.moveTo(1,-10);ctx.lineTo(6,-16);ctx.stroke();ctx.restore();ctx.globalAlpha=1;}
    function bird(x,y){var f=Math.sin(S.t*16);ctx.save();ctx.translate(x,y);ctx.fillStyle='#3f6f9a';ctx.beginPath();ctx.ellipse(0,0,22,11,-.1,0,PI*2);ctx.fill();ctx.beginPath();ctx.moveTo(-18,0);ctx.lineTo(-38,-7);ctx.lineTo(-36,8);ctx.closePath();ctx.fill();circ(20,-7,9,'#3f6f9a');ctx.fillStyle='#f4e2c0';ctx.beginPath();ctx.ellipse(4,5,13,6,0,0,PI*2);ctx.fill();ctx.fillStyle='#f0a030';ctx.beginPath();ctx.moveTo(28,-9);ctx.lineTo(39,-5);ctx.lineTo(28,-3);ctx.closePath();ctx.fill();circ(22,-9,2.4,'#fff');circ(22.6,-9,1.3,'#1d1410');ctx.fillStyle='#2f5677';ctx.beginPath();ctx.moveTo(-8,-3);ctx.quadraticCurveTo(-4,-30*f-4,10,-3);ctx.closePath();ctx.fill();ctx.restore();}
    api.onDraw(function(){
      var i,q,al,u=0,y=0,d=nd(),b,h;
      if(S.run>=0){y=Math.min(2,Math.floor(S.run/Y));u=(S.run-y*Y)/Y;}
      ctx.fillStyle=S.pale?'#d6cdb9':'#5b4a40';ctx.fillRect(0,0,336,340);
      ctx.strokeStyle=S.pale?'#c0b59d':'#483a32';ctx.lineWidth=4;ctx.lineCap='round';for(i=0;i<7;i++){ctx.beginPath();ctx.moveTo(20+i*50,-4);ctx.bezierCurveTo(34+i*50,90,8+i*50,220,24+i*50,344);ctx.stroke();}
      if(S.pale){ctx.fillStyle='rgba(150,170,130,.45)';[[70,96,20],[210,60,16],[290,190,22],[120,250,18],[236,300,16]].forEach(function(c){ctx.beginPath();ctx.ellipse(c[0],c[1],c[2],c[2]*.6,.4,0,PI*2);ctx.fill();});}
      for(i=0;i<20;i++){q=P[i];al=S.lost[i]?clamp(1-(u-.3)/.22,0,1):1;if(al>0)moth(q.x,q.y,q.a,S.dark[i],al);}
      if(S.run>=0&&u<.62)bird(-50+u/.62*440,70+y*80+Math.sin(u*9)*46);
      ctx.fillStyle='#f3ecd9';ctx.fillRect(336,0,184,340);line2(336,0,336,340,'#a8936c',3);
      txt(S.run>=0||S.hist.length?'Year '+S.year:'Year 0',428,30,23,INK,'center');
      moth(376,58,0,false,1);txt('pale  '+(20-d),408,64,20,INK);
      moth(376,92,0,true,1);txt('dark  '+d,408,98,20,INK);
      txt('20 in all',428,130,17,GREY,'center');
      /* one bar for each spring of this run: dark at the bottom, pale on top */
      h=S.hist.length?S.hist:[d];
      for(i=0;i<4;i++){b=350+i*42;rr2(b,146,32,130,4);ctx.fillStyle='#e4dac2';ctx.fill();
        if(i<h.length){ctx.fillStyle='#fffdf4';ctx.fillRect(b,146,32,130*(20-h[i])/20);ctx.fillStyle='#51433c';ctx.fillRect(b,146+130*(20-h[i])/20,32,130*h[i]/20);ctx.strokeStyle='#8a7a5c';ctx.lineWidth=1.6;ctx.strokeRect(b,146,32,130);txt(String(h[i]),b+16,270,17,'#fff','center');}
        txt(String(i),b+16,295,17,INK,'center');}
      txt('year',428,313,17,GREY,'center','700');txt('pretend numbers',428,333,17,GREY,'center','700');
    });
  },
  reveal:[
    {who:'kamran',face:'happy',scene:'forest',say:function(E){return E.pred==='pale'?'You said most would be pale, as before. But the pale ones stood out on the dark bark, so the bird found most of those. Each spring, there were more dark moths.':E.pred==='learn'?'You said they would all learn to match. But look again: no moth ever changed its colour. The bird found the pale ones first, so more dark ones were left.':'You said most would be dark. Yes! The bird found the pale ones first, so each year more of the dark ones were left.';}},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'The kittens were not all the same, and nor are the moths. That is {{variation}}. And a moth’s colour is in its genes, so it is passed down.'},
    {who:'idris',face:'happy',say:'That is right. The ones that suit their place best tend to live longest, and to pass on their features. So, little by little, those features become more common. That is {{natural-selection}}.'},
    {who:'rafi',face:'think',say:'So no moth turned dark? Not even one that really, really wanted to?'},
    {who:'idris',face:'smug',say:'Not even that one. Each moth stays the colour it is. It is the group that changes.'},
    {who:'kamran',face:'think',say:'And dark is not always best. On clean, pale bark, the pale ones are the hard ones to see. It depends on the place.'},
    {who:'idris',face:'think',say:'This really happened to the peppered moths of Britain. Long ago, factory smoke turned the tree trunks black. Near the city of Manchester, dark moths were very rare in 1848. By 1895, more than nine in ten were dark.'},
    {who:'inaya',face:'smug',say:'Then people cleaned the air. The trunks grew pale again, and the pale moths came back. Biston betularia, if you please.'},
    {who:'idris',face:'happy',say:'A slow change like that, in a kind of living thing over very many years, is called {{evolution}}. The moths took about fifty years. Over millions of years, the changes can be very big.'},
    {who:'rafi',face:'think',say:'Millions? Who was there to write it down?'},
    {who:'idris',face:'happy',holds:{idris:'lens'},say:'Nobody. But rocks keep clues. A {{fossil}} is the remains or the shape of a living thing from long ago. Look, I have a drawing in my pocket. This animal is called Pakicetus.'},
    {who:'inaya',face:'wow',say:'"Four legs. As big as a goat, or perhaps a wolf. Its fossils were found in the rocks of northern Pakistan. It lived nearly 50 million years ago." And scientists think it is an early relative of... whales!'},
    {who:'rafi',face:'wow',say:'Whales... WALKED? In PAKISTAN?'},
    {who:'idris',face:'smug',say:'Their early relatives did, long before there were whales like the ones we know. From legs to flippers took millions of years.'},
    {who:'kachu',face:'worry',say:'Kachu... is slow. Is Kachu... evolution?'},
    {who:'idris',face:'happy',say:'No, Kachu. One tortoise does not evolve. You are just slow, and we like you that way.'},
    {who:'inaya',face:'happy',say:'So: no moth decides to change. The moths that match the bark live on, so slowly the whole group changes.'}
  ],
  why:[
    {q:'Did the dark moths choose to be dark?',a:'No. They were dark already, just as some kittens are black. On dark bark they were harder to find, so more of them lived on and passed on their colour.'},
    {q:'Is dark always the best colour?',a:'No. On pale bark, a dark moth is the easy one to see. A feature is not good or bad by itself. It depends on the place.'},
    {q:'But HOW do we know about animals from so long ago?',a:'From fossils. Mud covered some dead animals and plants, and very slowly it turned to rock. Scientists can work out how old the rock is, and compare the shapes with those of animals today.'}
  ],
  turn:[
    {type:'teach',c:'change-select',q:'Kachu says: "The bird found the pale ones first. So more dark ones were left." Rafi says: "No, the moths turned dark because they wanted to." Who is right?',opts:['Kachu: dark moths were harder to find',{t:'Rafi: moths can pick a safer colour',m:'change-wanted'},{t:'Rafi: each one went dark as it grew old',m:'change-onelife'}],a:0,hint:'In the toy, did any one moth change its colour?',why:'Kachu is right. No moth changed colour. The dark ones were there already, and more of them lived on.'},
    {type:'num',c:'change-select',q:'On the dark trunk there were 4 dark moths at the start, and 16 dark moths in year 3. How many more dark moths is that?',a:12,unit:'moths',min:0,max:20,step:1,wrong:{16:'change-readone',4:'change-readone',20:'change-readone'},hint:'Start at 4 and count up to 16.',why:'16 - 4 = 12 more dark moths (pretend numbers). No moth changed colour, but the group did.'},
    {c:'change-select',q:'Pale moths and dark moths fly to a wood of birch trees. Birch bark is nearly white, and birds hunt there. Which moths are more likely to live on?',opts:[{t:'The dark ones, as dark is the best colour',m:'change-darkbest'},{t:'Both the same, as nothing ever changes',m:'change-nochange'},'The pale ones, as they are harder to see'],a:2,hint:'Which ones would you find first?',why:'On white bark a dark moth stands out and a pale one is hard to see. The colour that helps depends on the place.'},
    {type:'fill',c:'change-long',q:'Year after year, more of the moths near a smoky city were dark. No moth changed colour, but the whole group did. This slow change is called ___.',bank:[{t:'metamorphosis',m:'change-onelife'},'evolution','germination'],a:'evolution',hint:'A caterpillar turning into a butterfly happens to one animal, in one life. This word is about a whole kind.',why:'Evolution is slow change in a whole kind of living thing. Metamorphosis happens to one animal, and germination is a seed starting to grow.',uses:['evolution']},
    {c:'change-long',q:'A scientist wants to know how long the legs of an animal were, 40 million years ago. What should she look at?',opts:['Its fossils, kept in layers of rock','A photo in a very old library book',{t:'The legs of any animal alive today',m:'change-nochange'}],a:0,hint:'Nobody was there with a pencil. What did the mud keep?',why:'Fossils are the remains or the shapes of living things from long ago. They can show us animals that are not alive today.'},
    {hard:true,c:'change-long',q:'In very old rock, scientists find a family of animals with long legs. In newer rock, the legs of that family are short. In rock that is newer still, there are flippers. What is the best explanation?',opts:[{t:'One animal lost its legs as it grew old',m:'change-onelife'},'The family changed over millions of years',{t:'They wished to swim, so their legs shrank',m:'change-wanted'}],a:1,hint:'Can one animal change its own legs into flippers?',why:'No animal changes its own body like that. In a whole group, small changes added up over millions of years.'},
    {transfer:true,c:'change-select',q:'Green beetles and brown beetles live in a green field, and birds hunt them. Year after year there is less rain, and the field turns brown. What will most likely happen over many years?',opts:[{t:'There will be more green ones, as green is best',m:'change-darkbest'},{t:'Each green one will turn itself brown to hide',m:'change-wanted'},'More will be brown, as those are harder to spot'],a:2,hint:'Which ones are easy to see on brown grass?',why:'On brown grass the green ones stand out, so birds find more of those. More brown ones are left to pass on their colour.'}
  ],
  more:[
    {c:'change-select',q:'White rabbits and brown rabbits live in a land of snow. An eagle hunts them. Which rabbits are more likely to live on?',opts:[{t:'The brown ones, as dark fur is best',m:'change-darkbest'},'The white ones, as snow hides them',{t:'The ones that wish hardest to live',m:'change-wanted'}],a:1,why:'A white rabbit is hard to see on snow. So more white ones live on and pass on their colour.'},
    {type:'fill',c:'change-select',q:'The living things that suit their place best tend to live longest, and pass on their features. This is called natural ___.',bank:['selection',{t:'learning',m:'change-wanted'},'growth'],a:'selection',why:'It is called natural selection. The features are passed down: no animal learns them or chooses them.'},
    {c:'change-long',q:'A girl splits a flat stone and finds the shape of a fern leaf inside it. What has she found?',opts:['A fossil of a fern from long ago',{t:'A fern that turned to stone last week',m:'change-onelife'},'A drawing that a neat snail has made'],a:0,why:'The leaf was covered by mud, and the mud turned to rock over a very long time. Its shape stayed: that is a fossil.'},
    {c:'change-long',q:'A lizard lives for ten years. Can that one lizard evolve into a new kind of animal?',opts:[{t:'Yes, if it tries as hard as it can',m:'change-wanted'},{t:'Yes, as ten years is a very long time',m:'change-onelife'},'No: evolution happens to a group, very slowly'],a:2,why:'One animal does not evolve. Evolution is slow change in a whole kind of living thing, over very many years.'}
  ],
  recall:[
    {c:'habitat-features',q:'An adaptive feature helps a living thing to live in its home. A heron has long legs, which help it to stand in water. Why does it have them?',opts:['It hatched as a heron, and herons have long legs',{t:'It stood in the water until its legs got longer',m:'habitat-grew-feature'},{t:'It wanted to keep dry, so its legs grew and grew',m:'habitat-grew-feature'}],a:0,hint:'Can needing a feature make it grow?',why:'Long legs are passed down in herons. Standing in water does not make an animal’s legs grow longer.'},
    {c:'chain-energy',q:'In a food chain, the arrow shows where the energy goes. A hen eats a worm. What does the arrow do?',opts:[{t:'It points from the hen to the worm',m:'chain-arrow-backwards'},'It points from the worm to the hen',{t:'It points from the hen to the Sun',m:'chain-sun-not-start'}],a:1,hint:'Who gets the energy?',why:'The worm is eaten by the hen. The energy goes into the hen, so the arrow points to the hen.'},
    {c:'gene-variation',q:'Variation means differences between living things of one kind. Which of these is an example?',opts:['A pigeon, a crow and a duck on one roof',{t:'Pigeons that are exact copies of each other',m:'gene-copyparent'},'Pigeons of one flock, some grey, some white'],a:2,hint:'One kind of living thing, but not all the same.',why:'The pigeons are one kind of bird, and their colours are different: that is variation. A pigeon and a crow are two different kinds.'}
  ],
  gadget:{id:'moth-cards',name:'Moth Cards',line:'Pale bark or dark bark: which moth would a bird spot first?'},
  next:{beats:[
    {who:'narrator',scene:'forest',say:'Kamran switches off the torch, and the moths go back to being bark.'},
    {who:'kamran',face:'think',say:'Moths need old trees too. So did our owls. The hollow chinar stood near the compost yard. But it is too dark to look for it now.'},
    {who:'idris',face:'happy',say:'Then we will go in daylight, straight after breakfast.'},
    {who:'rafi',face:'cheer',say:'AFTER breakfast! Dr Idris, that is your best idea yet.'}
  ],teaser:'Where did the owls’ tree go?'}
});
})();
