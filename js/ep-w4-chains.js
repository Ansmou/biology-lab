/* Biology, World 4 "The Web of Life", chapter 1: Who Eats Whom? (8+). Toy: Arrow Cards (canvas). Clue 1 of "The Case of the Missing Owls": no owls
   means more mice. The owls are MISSING, never dead or hurt; no animal is shown being eaten.
   Numbers the toy and the story share (pretend): mice in months 1, 2, 3 are 10, 20, 40 with no owls, and 10, 10, 10 with two owls. The whole web has
   9 arrows, 1 producer (grass) and 6 consumers (mouse, barn owl, grasshopper, sparrow, frog, snake); the Sun is neither. */
(function(){
PL.word({id:'food-chain',w:'food chain',say:'FOOD chayn',room:'4.1',mean:'A line that shows who eats whom. Each arrow points to the eater, the way the energy goes.',ex:'Grass, mouse, barn owl: that is a food chain.',root:'From chain, as each living thing is joined to the next one, like the links of a chain.',formal:'A food chain shows the transfer of energy from one organism to the next, beginning with a producer.'});
PL.word({id:'producer',w:'producer',say:'pruh-DYOO-sur',room:'4.1',mean:'A living thing that makes its own food, usually with light. Green plants are producers.',ex:'Grass is a producer, and so is a mango tree.',root:'From a Latin word, producere, which means to bring forth.',formal:'A producer is an organism that makes its own organic nutrients, usually using energy from sunlight, through photosynthesis.'});
PL.word({id:'consumer',w:'consumer',say:'kun-SYOO-mur',room:'4.1',mean:'A living thing that gets its energy by eating other living things.',ex:'A mouse, an owl and Rafi are all consumers.',root:'From a Latin word, consumere, which means to use up.',formal:'A consumer is an organism that gets its energy by feeding on other organisms.'});

NEXT.concept({id:'chain-energy',name:'Food chains: follow the energy',world:'w4',room:'4.1',sum:'Energy starts at the Sun. Plants are producers: they make their own food with light. Animals are consumers: they get energy by eating. In a food chain the arrow points from the food to the eater.',dinner:'Pick one thing on your plate. Can you follow its energy all the way back to the Sun?',home:'Write Sun, grass, goat and person on four bits of paper. Lay them out with paper arrows. Which way should each arrow point?'});
NEXT.concept({id:'chain-balance',name:'When one link goes missing',world:'w4',room:'4.1',sum:'The living things in a food web depend on each other. When a hunter goes missing, the animals it ate can grow in number, and the plants they eat can run low.',dinner:'What would happen in a garden if all the birds went away?',home:'With a grown-up, sit quietly outside for ten minutes. List every living thing you see, and draw who eats whom.'});

NEXT.misc({id:'chain-arrow-backwards',c:'chain-energy',kid:'The arrow points to the eater. It shows the way the energy goes: from the food to the one who eats it.',parent:'Your child may draw food-chain arrows from the hunter to the food. This is the most common slip in the topic.',talk:'Ask: when a goat eats grass, where does the energy in the grass go?'});
NEXT.misc({id:'chain-sun-not-start',c:'chain-energy',kid:'Many people begin with the plant. But the plant gets its energy from sunlight, so the energy starts at the Sun.',parent:'Your child may think the energy in a food chain starts in the plant or in the soil.',talk:'Ask: what does a leaf need before it can make any food?'});
NEXT.misc({id:'chain-owls-dont-matter',c:'chain-balance',kid:'Take away one kind of animal, and things change for the others too. With fewer hunters, more of the hunted are left.',parent:'Your child may think that losing one kind of animal changes nothing for the rest.',talk:'Ask: if every cat left the street, what might the mice do?'});
NEXT.misc({id:'chain-fewer-mice',c:'chain-balance',kid:'It is easy to think that everybody does badly without owls. For the mice, no owls means fewer hunters.',parent:'Your child may think the hunted animals also go down in number when the hunter goes.',talk:'Ask: who was eating the mice? Who is eating them now?'});
NEXT.misc({id:'chain-producer-eats',c:'chain-energy',kid:'Plants do not eat soil. A producer makes its own food, with light.',parent:'Your child may still think that plants feed on soil, so they count as eaters.',talk:'Ask: where in a plant is the food made, and what does the plant need for it?'});
NEXT.misc({id:'chain-consumer-makes-food',c:'chain-energy',kid:'An animal cannot make food out of light. It has to eat, so it is a consumer.',parent:'Your child may think animals can make their own food too, or may swap the words producer and consumer.',talk:'Ask: could a cat stand in the sunshine all day and not need any dinner?'});

var MS=function(x,y,s){return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M14 4 Q26 8 28 -4" fill="none" stroke="#8a6a5a" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="16" ry="10" fill="#a88a72"/><circle cx="-9" cy="-9" r="5.5" fill="#c9a890"/><circle cx="-12" cy="-1" r="1.8" fill="#2b1d16"/><circle cx="-17" cy="2" r="1.8" fill="#6b4a3a"/></g>';};

NEXT.episode({
  id:'w4-chains',title:'Who Eats Whom?',world:'w4',room:'4.1',age:'8+',
  serial:'The Case of the Missing Owls',opener:'The barn owls have vanished and the mice are feasting! Can you bring the owls home?',
  concepts:['chain-energy','chain-balance'],words:['food-chain','producer','consumer'],
  scene:'forest',sky:'dusk',guest:'kamran',
  hook:[
    {who:'narrator',scene:'glasshouse',sky:'day',say:'Autumn has come to the Glasshouse, and everybody wears a scarf. Inaya pulls open a seed drawer. Every packet has a small hole in it, with tiny tooth marks.'},
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},sky:'day',say:'Mus musculus, the house mouse. It likes our sunflower seeds.'},
    {who:'narrator',sky:'day',say:'Something small scurries behind a pot. Rafi swings his net, very gently. He catches his own woolly hat, the one with ears.'},
    {who:'kamran',face:'happy',holds:{kamran:'owl-feather'},sky:'day',say:'Salaam! I am Kamran, the forest ranger. This feather is from last year. Two barn owls used to hunt along the edge of your garden. Nobody has seen them since last winter.'},
    {who:'inaya',face:'wow',sky:'day',say:'Tyto alba! Then my riddle was about THEM. "I hoot at night, but not tonight."'},
    {who:'kamran',face:'smug',sky:'day',say:'Ah, but barn owls do not hoot. They screech. Like this: SKREEEEE!'},
    {who:'idris',face:'worry',sky:'day',say:'The kettle! My tea is ready! ...No. My tea is cold. Then what was that?'},
    {who:'narrator',scene:'forest',say:'At dusk, they wait at the edge of the forest. No owls come. But the long grass is full of small rustles. Mice, and lots of them.'},
    {who:'rafi',face:'think',say:'No owls, and mice everywhere. But WHY would missing owls mean more mice?'}
  ],
  predict:{q:'Two barn owls used to hunt mice here every night. Now the owls are gone. What will happen to the number of mice?',c:'chain-balance',truth:'more',opts:[
    {k:'more',label:'More and more mice',icon:'<svg viewBox="0 0 100 100">'+MS(28,26,.8)+MS(70,24,.8)+MS(50,48,.8)+MS(24,68,.8)+MS(72,68,.8)+MS(48,88,.8)+'</svg>'},
    {k:'fewer',label:'Fewer and fewer mice',icon:'<svg viewBox="0 0 100 100">'+MS(50,54,1.3)+'</svg>',m:'chain-fewer-mice'},
    {k:'same',label:'No change at all',icon:'<svg viewBox="0 0 100 100">'+MS(50,28,1)+MS(28,62,1)+MS(72,62,1)+'<path d="M36 82 H64 M36 91 H64" stroke="#46647f" stroke-width="5" stroke-linecap="round"/></svg>',m:'chain-owls-dont-matter'}]},
  toyTip:'Build the chain: tap a card, then tap where its energy goes next. Then press Run the autumn, with no owls and with the owls back.',
  toy:function(api){
    var S=api.state,INK='#17395c',GREY='#46647f',PI=Math.PI;
    /* x, y = middle of the card; w = its width (all are 62 high). web:1 = comes with "Grow the web" */
    var C={sun:{n:'Sun',x:44,y:130,w:76},grass:{n:'Grass',x:146,y:130,w:76},mouse:{n:'Mouse',x:268,y:204,w:76},owl:{n:'Barn owl',x:400,y:214,w:92},
      sparrow:{n:'Sparrow',x:172,y:34,w:82,web:1},hopper:{n:'Grasshopper',x:268,y:112,w:112,web:1},frog:{n:'Frog',x:396,y:62,w:76,web:1},snake:{n:'Snake',x:470,y:140,w:76,web:1}};
    var KEYS=['sun','grass','mouse','owl','sparrow','hopper','frog','snake'];
    /* every arrow: from the food to the eater. The first three are the chain, the other six are the rest of the web: 9 in all */
    var A=[['sun','grass'],['grass','mouse'],['mouse','owl'],['grass','hopper'],['grass','sparrow'],['hopper','sparrow'],['hopper','frog'],['frog','snake'],['mouse','snake']];
    var MICE={gone:[10,20,40],back:[10,10,10]},SEED={gone:[1,.6,.15],back:[.9,.9,.9]};
    S.t=0;S.back=false;reset();
    function reset(){S.sel=null;S.on=[false,false,false];S.web=0;S.run=-1;S.mon=0;}
    function chainDone(){return S.on[0]&&S.on[1]&&S.on[2];}
    api.button('Run the autumn ▶',function(){S.sel=null;S.on=[true,true,true];S.run=0;S.mon=1;api.say(S.back?'Two owls hunt along the grass again. Count the mice...':'An autumn with no owls. Count the mice...');},'go big');
    api.toggle('Owls back',function(on){S.back=on;S.run=-1;S.mon=0;api.say(on?'The two owls are back in the chain. Now run the autumn again.':'The owls are missing again.');});
    api.button('Grow the web',function(){S.sel=null;S.on=[true,true,true];S.web=.01;S.run=-1;S.mon=0;api.say('Lots of chains, joined together: 9 arrows. A green dot makes its own food. An orange dot has to eat.');});
    api.button('Start again',function(){reset();api.say('Tap a card, then tap where its energy goes next.');});
    function name(k){return k==='sun'?'the Sun':k==='owl'?'the barn owl':k==='grass'?'the grass':'the '+C[k].n.toLowerCase();}
    function cap(s){return s.charAt(0).toUpperCase()+s.slice(1);}
    api.onPointer({down:function(x,y){
      var k=null;KEYS.forEach(function(q){var c=C[q];if(c.web&&!S.web)return;if(Math.abs(x-c.x)<=c.w/2+4&&Math.abs(y-c.y)<=35)k=q;});
      if(!k){S.sel=null;return;}
      if(!S.sel){S.sel=k;return;}
      var from=S.sel,i,hit=-1,rev=-1;S.sel=null;if(from===k)return;
      for(i=0;i<A.length;i++){if(A[i][0]===from&&A[i][1]===k)hit=i;if(A[i][0]===k&&A[i][1]===from)rev=i;}
      if(hit>=0){if(hit<3)S.on[hit]=true;
        api.say(hit===0?'Yes! The grass uses the energy in sunlight to make its food.':chainDone()&&hit<3?'The chain is ready! Now press Run the autumn.':'Yes! '+cap(name(k))+' eats '+(from==='grass'?'grass or its seeds':name(from))+', so the arrow points to the eater.');}
      else if(rev>=0)api.say(rev===0?'Nearly! The energy goes the other way: from the Sun to the grass.':'Nearly! Turn it round. Arrows point to the eater.');
      else api.say('No arrow goes there. Who eats '+(from==='sun'?'nothing, but uses sunlight':name(from))+'?');
    }});
    api.onTick(function(dt){
      dt=clamp(dt,.001,.1);S.t+=dt;if(S.web>0)S.web=Math.min(1.8,S.web+dt);
      if(S.run>=0){S.run+=dt;S.mon=Math.min(3,1+Math.floor(S.run/1.7));
        if(S.run>=5.4){S.run=-1;S.mon=3;api.ran({back:S.back,gone:40,with:10});api.say(S.back?'With two owls hunting, the mice stay at 10, and there are plenty of seeds.':'No owls: 10 mice, then 20, then 40! And the seeds are nearly gone. Now try it with the owls back.');}}
    });
    function mouse(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle='#8a6a5a';ctx.lineWidth=2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(12,3);ctx.quadraticCurveTo(22,6,23,-4);ctx.stroke();ctx.fillStyle='#a88a72';ctx.beginPath();ctx.ellipse(0,0,14,8.5,0,0,PI*2);ctx.fill();circ(-7,-8,4.6,'#c9a890');circ(-10,-1,1.6,'#2b1d16');circ(-14,1.5,1.6,'#6b4a3a');ctx.restore();}
    function pic(k,x,y){var i;ctx.lineCap='round';ctx.lineJoin='round';
      if(k==='sun'){ctx.strokeStyle='#ffb02e';ctx.lineWidth=3;for(i=0;i<8;i++){var a=i*PI/4+S.t*.4;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*13,y+Math.sin(a)*13);ctx.lineTo(x+Math.cos(a)*18,y+Math.sin(a)*18);ctx.stroke();}circ(x,y,10,'#ffd34d','#e0a82a',2);}
      if(k==='grass'){ctx.lineWidth=3;ctx.strokeStyle='#4f9a47';[[-12,-8],[-5,-16],[4,-17],[12,-9]].forEach(function(q){ctx.beginPath();ctx.moveTo(x+q[0]*.35,y+16);ctx.quadraticCurveTo(x+q[0]*.4,y,x+q[0],y+q[1]);ctx.stroke();});ctx.fillStyle='#d9a441';[[-5,-14],[4,-15],[-6,-8],[6,-8]].forEach(function(q){ctx.beginPath();ctx.ellipse(x+q[0],y+q[1],3,4.6,0,0,PI*2);ctx.fill();});}
      if(k==='mouse')mouse(x-1,y+3,1.1);
      if(k==='owl'){ctx.fillStyle='#d9a45a';ctx.beginPath();ctx.ellipse(x,y+7,11,12,0,0,PI*2);ctx.fill();ctx.fillStyle='#fffaf0';ctx.beginPath();ctx.ellipse(x,y+9,7,10,0,0,PI*2);ctx.fill();ctx.strokeStyle='#c98f4a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y-11);ctx.bezierCurveTo(x-7,y-22,x-18,y-13,x-11,y-2);ctx.quadraticCurveTo(x-6,y+4,x,y+5);ctx.quadraticCurveTo(x+6,y+4,x+11,y-2);ctx.bezierCurveTo(x+18,y-13,x+7,y-22,x,y-11);ctx.closePath();ctx.fill();ctx.stroke();circ(x-5,y-6,2.3,'#2b1d16');circ(x+5,y-6,2.3,'#2b1d16');circ(x,y-1,1.6,'#d08a6a');}
      if(k==='hopper'){ctx.strokeStyle='#4f8a2f';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x+2,y+4);ctx.lineTo(x+10,y-10);ctx.lineTo(x+17,y+12);ctx.moveTo(x-8,y+6);ctx.lineTo(x-11,y+13);ctx.moveTo(x-1,y+7);ctx.lineTo(x-3,y+13);ctx.stroke();ctx.fillStyle='#7fbf4a';ctx.beginPath();ctx.ellipse(x,y+3,17,5.5,-.08,0,PI*2);ctx.fill();circ(x-14,y,5,'#7fbf4a');circ(x-15,y-1,1.6,'#2b1d16');ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x-16,y-5);ctx.lineTo(x-23,y-13);ctx.stroke();}
      if(k==='sparrow'){ctx.fillStyle='#a8703a';ctx.beginPath();ctx.moveTo(x+8,y);ctx.lineTo(x+22,y-2);ctx.lineTo(x+20,y+6);ctx.closePath();ctx.fill();ctx.beginPath();ctx.ellipse(x,y+3,13,9,-.15,0,PI*2);ctx.fill();ctx.fillStyle='#ead9bd';ctx.beginPath();ctx.ellipse(x-4,y+7,8,5,0,0,PI*2);ctx.fill();circ(x-9,y-5,7,'#8a5a34');circ(x-11,y-6,1.7,'#1d1410');ctx.fillStyle='#4a3a2a';ctx.beginPath();ctx.moveTo(x-15,y-6);ctx.lineTo(x-22,y-3);ctx.lineTo(x-15,y-1);ctx.closePath();ctx.fill();}
      if(k==='frog'){ctx.fillStyle='#5fa84f';ctx.beginPath();ctx.ellipse(x,y+6,16,9.5,0,0,PI*2);ctx.fill();circ(x-8,y-5,5.4,'#5fa84f');circ(x+8,y-5,5.4,'#5fa84f');circ(x-8,y-6,2.6,'#fff');circ(x+8,y-6,2.6,'#fff');circ(x-8,y-6,1.4,'#2b1d16');circ(x+8,y-6,1.4,'#2b1d16');ctx.strokeStyle='#2f6a35';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y+2,8,.15*PI,.85*PI);ctx.stroke();}
      if(k==='snake'){ctx.strokeStyle='#b8862f';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(x+20,y+10);ctx.bezierCurveTo(x+8,y-8,x+4,y+22,x-6,y+6);ctx.quadraticCurveTo(x-11,y-4,x-14,y-6);ctx.stroke();circ(x-15,y-7,5.4,'#b8862f');circ(x-17,y-8,1.6,'#2b1d16');ctx.strokeStyle='#c0533a';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x-20,y-5);ctx.lineTo(x-26,y-3);ctx.stroke();}
    }
    function edge(c,dx,dy){var tx=dx?(c.w/2+3)/Math.abs(dx):9,ty=dy?34/Math.abs(dy):9;return Math.min(tx,ty);}
    function arr(i,ghost){var a=C[A[i][0]],b=C[A[i][1]],dx=b.x-a.x,dy=b.y-a.y,s=edge(a,dx,dy),e=1-edge(b,dx,dy);if(ghost)line2(a.x+dx*s,a.y+dy*s,a.x+dx*e,a.y+dy*e,'#b9ab8c',3,[5,6]);else arrow(a.x+dx*s,a.y+dy*s,a.x+dx*e,a.y+dy*e,'#d9622a',4.5);}
    api.onDraw(function(){
      var i,k,c,gone,n,f,row;
      ctx.fillStyle='#e9f3dc';ctx.fillRect(0,0,520,340);
      for(i=0;i<A.length;i++){
        if(i<3){if(!S.on[i])continue;arr(i,i===2&&!S.back&&(S.run>=0||S.mon>0));}
        else if(S.web&&S.web>(i-3)*.24)arr(i);
      }
      for(i=0;i<KEYS.length;i++){k=KEYS[i];c=C[k];
        if(c.web&&!S.web){rr2(c.x-c.w/2,c.y-31,c.w,62,10);ctx.strokeStyle='#c4cfae';ctx.lineWidth=2;ctx.setLineDash([5,6]);ctx.stroke();ctx.setLineDash([]);continue;}
        gone=k==='owl'&&!S.back&&(S.run>=0||S.mon>0);
        rr2(c.x-c.w/2,c.y-31,c.w,62,10);ctx.fillStyle=S.sel===k?'#fff0b8':'#fffaf0';ctx.fill();ctx.strokeStyle=S.sel===k?'#e0a82a':'#cdb98c';ctx.lineWidth=S.sel===k?4:2.4;ctx.stroke();
        if(gone){ctx.globalAlpha=.28;pic(k,c.x,c.y-7);ctx.globalAlpha=1;txt('missing',c.x,c.y+25,17,'#a2371f','center');}
        else{pic(k,c.x,c.y-7);txt(c.n,c.x,c.y+25,17,INK,'center');}
        if(S.web&&k!=='sun')circ(c.x+c.w/2-9,c.y-22,6.5,k==='grass'?'#3f9a47':'#f08a3a','#fff',2);
      }
      if(S.web){circ(16,184,6.5,'#3f9a47','#fff',2);txt('makes its food',28,190,17,INK);circ(16,208,6.5,'#f08a3a','#fff',2);txt('has to eat',28,214,17,INK);txt('9 arrows in all',10,238,17,'#a2571f');}
      else if(!chainDone()){txt('Tap a card, then tap',10,196,17,INK);txt('where its energy',10,218,17,INK);txt('goes next.',10,240,17,INK);}
      /* the autumn: 3 months, one mouse in the picture for each mouse in the grass */
      panel(6,252,508,84,'#fffaf0','#cdb98c');
      n=S.mon?(S.back?MICE.back:MICE.gone)[S.mon-1]:10;f=S.mon?(S.back?SEED.back:SEED.gone)[S.mon-1]:.9;
      txt(S.mon?'Month '+S.mon+' of 3':'Autumn',18,278,20,INK);txt(S.back?'2 owls':'no owls',18,302,17,S.back?'#2f7a3a':'#a2371f');txt('pretend numbers',18,326,17,GREY,'left','700');
      for(i=0;i<n;i++){row=Math.floor(i/10);mouse(186+(i%10)*16+Math.sin(S.t*3+i)*1.2,267+row*18,.4);}
      txt(n+' mice',356,280,24,INK);txt('seeds: '+(f>.8?'plenty':f>.4?'fewer':'very few'),356,304,17,GREY);
      rr2(356,313,146,14,6);ctx.fillStyle='#e6dcc4';ctx.fill();rr2(356,313,Math.max(14,146*f),14,6);ctx.fillStyle=f>.4?'#d9a441':'#c0533a';ctx.fill();
    });
  },
  reveal:[
    {who:'kamran',face:'happy',scene:'forest',say:function(E){return E.pred==='fewer'?'You said fewer mice. It feels sad here with no owls. But not for a mouse! With nobody hunting them, there were more mice every month.':E.pred==='same'?'You said no change at all. But two owls catch a lot of mice. With no owls, there were more mice every month.':'You said more and more mice. Yes! With nobody hunting them, there were more mice every month.';}},
    {who:'idris',face:'happy',say:'Look at the cards. Grass uses energy from the Sun. The mouse eats the grass seeds. The barn owl eats the mouse. A line like that is called a {{food-chain}}.'},
    {who:'rafi',face:'think',say:'So does the arrow mean "eats"?'},
    {who:'kamran',face:'think',say:'Nearly. It means "is eaten by". The arrow points to the eater, because that is the way the energy goes.'},
    {who:'idris',face:'happy',say:'Grass makes its own food, using light. So it is a {{producer}}. I must thank it. Thank you, grass.'},
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},say:'A mouse and an owl cannot make food. They have to eat, so each one is a {{consumer}}. An animal that eats plants is a herbivore. One that eats meat is a carnivore.'},
    {who:'kachu',face:'think',say:'Kachu... eats... dandelion. Is Kachu... a herbi-thing?'},
    {who:'inaya',face:'happy',say:'A herbivore, Kachu. And a consumer too.'},
    {who:'kachu',face:'smug',say:'Kachu... has... two jobs. Kachu... needs... a nap.'},
    {who:'kamran',face:'happy',say:'In a real forest, most animals eat more than one thing. So lots of chains join up, and that makes a food web.'},
    {who:'rafi',face:'cheer',say:'I want to be in the web! Sun, wheat, samosa, RAFI! Can I join it now? With two samosas?'},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'I am writing down Clue 1. No owls, so more mice. That is who is in our seed drawers.'},
    {who:'kamran',face:'think',say:'And more mice eat more seeds. When one link goes missing, the whole web can change.'},
    {who:'idris',face:'smug',say:'So: energy starts at the Sun, goes into plants, then into the animals that eat them.'}
  ],
  why:[
    {q:'But WHY does the arrow point to the eater?',a:'It shows where the energy goes. The energy in the seeds goes into the mouse. Then the energy in the mouse goes into the owl.'},
    {q:'But WHY do food chains start with a plant?',a:'Animals cannot make their own food, and plants can. So the first living thing in most chains is a plant. In the sea it is often something too small to see, which floats and uses light just as a plant does.'},
    {q:'Will there be more and more mice for ever?',a:'No. More mice eat more seeds. When the seeds run low, there is not enough food for them all, so the number stops going up.'}
  ],
  turn:[
    {type:'teach',c:'chain-energy',q:'Kachu works it out in steps. Step 1: "A cat eats a mouse." Step 2: "So the arrow goes from the cat to the mouse." Where is her slip?',opts:[{t:'In step 1: mice make their own food from light',m:'chain-consumer-makes-food'},'In step 2: the arrow has to point to the cat',{t:'There is no slip: arrows point to the food',m:'chain-arrow-backwards'}],a:1,hint:'Which way does the energy go when the cat has its dinner?',why:'The energy goes from the mouse into the cat. So the arrow points to the eater, the cat.'},
    {type:'fill',c:'chain-energy',q:'A green plant is called a ___, because it makes its own food.',bank:[{t:'consumer',m:'chain-producer-eats'},'carnivore','producer'],a:'producer',hint:'One of these words means "makes". The others are about eating.',why:'A producer makes its own food with light. A consumer has to eat, and a carnivore eats meat.',uses:['producer']},
    {c:'chain-energy',q:'Goats eat grass on a hill. Which arrow belongs in the food chain?',opts:['grass → goat, as the goat eats the grass',{t:'goat → grass, as the goat finds the grass',m:'chain-arrow-backwards'},{t:'grass → Sun, as the grass grows upwards',m:'chain-sun-not-start'}],a:0,hint:'Say it with "is eaten by" in place of the arrow.',why:'The grass is eaten by the goat. The energy goes from the grass to the goat, so the arrow does too.'},
    {type:'num',c:'chain-balance',q:'Look back at the autumn with no owls. How many mice were there in month 3?',a:40,unit:'mice',min:0,max:60,step:10,wrong:{10:'chain-owls-dont-matter'},hint:'There were 10 in month 1 and 20 in month 2. The number doubled each time.',why:'10, then 20, then 40. With no owls to hunt them, the number of mice doubled each month (pretend numbers).'},
    {hard:true,type:'num',c:'chain-balance',q:'The mice went from 10 to 40. How many times as many is that?',a:4,unit:'times',min:0,max:10,step:1,hint:'Count in tens until you get to 40.',why:'10 + 10 + 10 + 10 = 40, so 40 is 4 times as many as 10.'},
    {hard:true,c:'chain-energy',q:'In our web, a snake eats frogs and mice. Which two arrows belong to the snake?',opts:[{t:'snake → frog, and snake → mouse',m:'chain-arrow-backwards'},{t:'Sun → snake, and grass → snake',m:'chain-consumer-makes-food'},'frog → snake, and mouse → snake'],a:2,hint:'Two arrows end at the snake. Where do they come from?',why:'The energy goes from the frog and from the mouse into the snake. So both arrows point to the snake.'},
    {transfer:true,c:'chain-energy',q:'Here is a chain from a pond: pondweed → tadpole → fish → heron. Where does its energy come from first?',opts:[{t:'The pondweed, as it is the first in the line',m:'chain-sun-not-start'},'The Sun, as pondweed uses light to make food',{t:'The heron, as it is the biggest and strongest',m:'chain-arrow-backwards'}],a:1,hint:'What does pondweed need before it can make any food?',why:'Pondweed is a producer. It makes food with the energy in sunlight, so the energy starts at the Sun.'}
  ],
  more:[
    {c:'chain-energy',q:'A caterpillar eats a cabbage leaf. Then a robin eats the caterpillar. Which one is the producer?',opts:[{t:'The robin, as it eats last of all',m:'chain-consumer-makes-food'},{t:'The caterpillar, as it grows so fast',m:'chain-consumer-makes-food'},'The cabbage, as it makes its food'],a:2,why:'A producer makes its own food, and the cabbage does that with light. The caterpillar and the robin have to eat.'},
    {type:'fill',c:'chain-energy',q:'A sheep cannot make its own food. It has to eat, so it is a ___.',bank:['consumer',{t:'producer',m:'chain-consumer-makes-food'},'food chain'],a:'consumer',why:'A consumer gets its energy by eating other living things. A producer makes its own food.'},
    {c:'chain-balance',q:'Ladybirds eat the greenfly on a rose bush. One day the ladybirds all fly away. What will most likely happen to the greenfly?',opts:['There will be more, as fewer get eaten',{t:'There will be fewer, as they are lonely',m:'chain-fewer-mice'},{t:'Nothing, as ladybirds do not matter',m:'chain-owls-dont-matter'}],a:0,why:'The ladybirds were hunting the greenfly. With no hunters, more greenfly are left on the bush.'},
    {c:'chain-balance',q:'Hares eat grass, and foxes eat hares. One year there is no rain, and hardly any grass grows. What may happen to the foxes?',opts:[{t:'Nothing at all, as foxes do not eat grass',m:'chain-owls-dont-matter'},'They find less to eat, as there are fewer hares',{t:'They make their own food until the rain comes',m:'chain-consumer-makes-food'}],a:1,why:'Less grass means fewer hares. Fewer hares means less food for foxes. When one link changes, the others change too.'}
  ],
  recall:[
    {c:'photo-food',q:'Green plants make their own food. A rice plant is busy making some. What is it using?',opts:[{t:'Soil and water, soaked up by its roots',m:'photo-soil'},'Carbon dioxide and water, with light',{t:'Sunlight, and not one other thing',m:'photo-sunfood'}],a:1,hint:'Think of what the leaves take in, as well as the roots.',why:'A leaf turns carbon dioxide and water into sugar. It uses light to do it.'},
    {c:'photo-light',q:'A water plant in a fish tank gives off bubbles of oxygen while it makes food. When will you see the most bubbles?',opts:['At noon on a bright day',{t:'At night, while it rests',m:'photo-dark'},{t:'It is the same day or night',m:'photo-dark'}],a:0,hint:'What does a leaf need for making food?',why:'Making food needs light. Brighter light means more food and more bubbles, and in the dark there are none.'},
    {c:'alive-sorting',q:'Living things show all seven signs of life. The Sun gives us light and warmth. Is the Sun alive?',opts:[{t:'Yes: it burns brightly, day after day',m:'alive-fire'},{t:'Yes: it moves across the sky each day',m:'alive-moves'},'No: it cannot feed or sense the world'],a:2,hint:'Does it show all seven signs, or just one that looks like life?',why:'The Sun shines, but it does not feed, sense or show the other signs. It is not alive, but plants and animals need its light and warmth.'}
  ],
  gadget:{id:'arrow-cards',name:'Arrow Cards',line:'Arrows point to the eater: follow the energy from the Sun.'},
  next:{beats:[
    {who:'kamran',face:'think',scene:'forest',say:'So that is why the mice are feasting. But owls do more than hunt. Where do they live? An owl needs the right home.'},
    {who:'rafi',face:'cheer',say:'A nest! Up a tree! Made of sticks!'},
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},say:'Riddle time! I need a hole, not a nest of sticks. Find my home, and the mice stop their tricks.'},
    {who:'kachu',face:'smug',say:'Kachu... brings... own home.'}
  ],teaser:'What home does an owl need?'}
});
})();
