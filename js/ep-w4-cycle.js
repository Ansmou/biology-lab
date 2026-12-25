/* Biology, World 4 "The Web of Life", chapter 4: Round and Round (10+). Toy: Leaf Jars and the Carbon Trip (canvas). Clue 3 of "The Case of the Missing
   Owls": the old hollow chinar was cut down last winter because a dead branch might fall on the path. It kept people safe: nobody is blamed.
   House rules: respiration is not breathing (fungi and plants respire with no lungs); worms and woodlice "help"; look at fungi, never touch or taste.
   Numbers the toy and the story share (pretend): a leaf of 10 squares after 4 weeks: warm and damp 2 left, cold and damp 7 left, warm and dry 9 left.
   Carbon map: 1 arrow out of the air, 4 into it (plant, animal and decomposer respiration, burning). "Burn more" lifts the bar from 4 to 8. */
(function(){
PL.word({id:'decomposer',w:'decomposer',say:'dee-kum-POH-zur',room:'4.4',mean:'A living thing that feeds on dead things and breaks them down. Most decomposers are bacteria and fungi.',ex:'The mushrooms on the old log are decomposers.',root:'From de-, undo, and compose, put together. A decomposer takes dead things apart.',formal:'A decomposer is an organism that gets its energy from dead or waste organic material.'});
PL.word({id:'carbon-cycle',w:'carbon cycle',say:'KAR-bun SY-kul',room:'4.4',mean:'The way carbon goes round and round, from the air into living things and back into the air.',ex:'A leaf, a snail and the air are all part of the carbon cycle.',root:'Cycle comes from a Greek word, kyklos, which means a circle or a wheel.',formal:'The carbon cycle is the movement of carbon between the air, living things and fossil fuels, by photosynthesis, feeding, respiration, decomposition and combustion.'});
PL.word({id:'fossil-fuel',w:'fossil fuel',say:'FOSS-ul FYOO-ul',room:'4.4',mean:'Coal, oil or gas. They formed over millions of years from things that were once alive.',ex:'Most cars burn a fossil fuel.',root:'From fossil, something dug up, and fuel, something people burn for its energy.',formal:'Fossil fuels are coal, oil and natural gas, formed from the remains of living organisms over millions of years.'});

NEXT.concept({id:'carbon-decomposers',name:'Decomposers: nature’s recyclers',world:'w4',room:'4.4',sum:'Many bacteria and fungi are decomposers: they feed on dead things and break them down. Earthworms and woodlice help by breaking dead leaves into small bits. It goes fastest where it is warm and damp.',dinner:'Where do the leaves go that fell in the park last autumn?',home:'With a grown-up, put a leaf in a jar of damp soil and one in a dry jar. Leave the lids on, but loose. Look through the glass once a week for a month. Do not open or sniff the jars, as mould may grow. Wash your hands after, and let the grown-up throw it all away. Skip this one if anybody at home has asthma or gets ill easily.'});
NEXT.concept({id:'carbon-cycle',name:'Carbon goes round and round',world:'w4',room:'4.4',sum:'Plants take carbon dioxide out of the air to make food. Animals eat the plants. Plants, animals and decomposers respire, and burning uses fuel, so carbon dioxide goes back into the air. Fossil fuels took millions of years to form.',dinner:'The carbon in your roti was once in the air. How did it get onto your plate?',home:'Write air, plant, animal and mushroom on four pieces of paper. Move a button round them, and say how the carbon gets from each one to the next.'});

NEXT.misc({id:'carbon-dead-disappear',c:'carbon-decomposers',kid:'Nothing just vanishes. Tiny living things feed on the leaf, and bit by bit it turns into gas, water and dark, crumbly soil.',parent:'Your child may think dead leaves simply disappear.',talk:'Ask: a heap of leaves is smaller after a year. Where did the rest go?'});
NEXT.misc({id:'carbon-dead-useless',c:'carbon-decomposers',kid:'A dead log is a home and a dinner for lots of living things. Beetles, woodlice and fungi all use it.',parent:'Your child may think dead leaves and wood are just rubbish.',talk:'Ask: who might live in a dead log? What might they eat?'});
NEXT.misc({id:'carbon-worms-only',c:'carbon-decomposers',kid:'Worms help a lot, and you can see them. But most of the work is done by bacteria and fungi, and those are very small.',parent:'Your child may think earthworms do all the breaking down.',talk:'Ask: an apple goes brown and soft in a bowl with no worms in it. So who is at work?'});
NEXT.misc({id:'carbon-plants-no-resp',c:'carbon-cycle',kid:'It is easy to think plants just take carbon dioxide in. Plant cells respire too, day and night, and that gives some out.',parent:'Your child may think plants never give out carbon dioxide.',talk:'Ask: a tree is alive at night. How does it get energy out of its food?'});
NEXT.misc({id:'carbon-cold-rots-faster',c:'carbon-decomposers',kid:'Think of a fridge. Food keeps longer in there, because the cold slows bacteria and fungi down.',parent:'Your child may think dead things break down fastest in the cold.',talk:'Ask: why do we keep milk in the fridge and not by the stove?'});
NEXT.misc({id:'carbon-fossil-fast',c:'carbon-cycle',kid:'Coal, oil and gas took millions of years to form. We cannot wait for more.',parent:'Your child may think fossil fuels form in years or hundreds of years.',talk:'Ask: if coal takes millions of years to form, can we wait for more of it?'});
NEXT.misc({id:'carbon-left-not-lost',c:'carbon-decomposers',kid:'That is how many squares are left. The question asks how many are gone.',parent:'Your child read how much was left in place of how much had gone.',talk:'Ask: you had 10 grapes and 3 are left. How many did you eat?'});
NEXT.misc({id:'carbon-burning-takes-in',c:'carbon-cycle',kid:'A fire takes in oxygen. It gives out carbon dioxide.',parent:'Your child may think that burning soaks up carbon dioxide.',talk:'Ask: wood has carbon in it. When the wood has burned away, where is that carbon?'});

NEXT.episode({
  id:'w4-cycle',title:'Round and Round',world:'w4',room:'4.4',age:'10+',
  concepts:['carbon-decomposers','carbon-cycle'],words:['decomposer','carbon-cycle','fossil-fuel'],
  scene:'compost',
  hook:[
    {who:'narrator',scene:'glasshouse',say:'The next morning is bright and cold. Kamran is up on the hill with his radio. Inaya takes the garden log book down from its shelf and blows off the dust.'},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'"Old hollow chinar, by the compost yard. Cut down last winter. One dead branch was hanging over the path and might fall."'},
    {who:'idris',face:'worry',say:'So that was the owls’ tree! We cut it down to keep people safe. That was right. But none of us knew that somebody lived in it.'},
    {who:'narrator',scene:'compost',say:'In the compost yard there is a stump as wide as a table. Next to it lies a thick log, and in the log is a huge, dark hollow.'},
    {who:'inaya',face:'happy',holds:{inaya:'sketchbook'},say:'Clue 3! The owls’ tree is here, lying on its side. And its hollow has mushrooms growing on it. We look, and we do not touch.'},
    {who:'narrator',say:'Dr Idris sits down on a log to think. Then he jumps up and tells the log that he is sorry.'},
    {who:'rafi',face:'worry',say:'So the owls’ tree is just rubbish now?'},
    {who:'kamran',radio:true,face:'smug',say:'KSSHT! Kamran here! Did I hear "rubbish"? Dead wood is NOT rubbish! Ask yourselves where it goes!'},
    {who:'kachu',face:'worry',say:'Kachu... is very still. Kachu... is not... compost.'}
  ],
  predict:{q:'An old leaf falls on the compost heap. What will happen to it?',c:'carbon-decomposers',truth:'tiny',opts:[
    {k:'tiny',label:'Tiny living things break it down',icon:'<svg viewBox="0 0 100 100"><path d="M14 62 Q30 20 84 20 Q80 72 34 76 Q22 76 14 62Z" fill="#c98a3a"/><path d="M12 80 Q40 52 78 26" fill="none" stroke="#7a4a1c" stroke-width="4" stroke-linecap="round"/><g fill="#f6ecd2"><circle cx="40" cy="62" r="7"/><circle cx="62" cy="46" r="8"/><circle cx="66" cy="28" r="5"/></g><g fill="#5a8f3a"><circle cx="38" cy="62" r="3"/><circle cx="44" cy="58" r="2.4"/><circle cx="60" cy="48" r="3"/><circle cx="66" cy="43" r="2.4"/><circle cx="66" cy="28" r="2.4"/></g></svg>'},
    {k:'gone',label:'It just vanishes by itself',icon:'<svg viewBox="0 0 100 100"><path d="M14 62 Q30 20 84 20 Q80 72 34 76 Q22 76 14 62Z" fill="none" stroke="#b9a988" stroke-width="4" stroke-dasharray="6 8" stroke-linecap="round"/><path d="M30 88 l3 -8 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3z M78 78 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2z" fill="#ffd34d"/></svg>',m:'carbon-dead-disappear'},
    {k:'same',label:'It stays the same for ever',icon:'<svg viewBox="0 0 100 100"><path d="M14 62 Q30 20 84 20 Q80 72 34 76 Q22 76 14 62Z" fill="#c98a3a"/><path d="M12 80 Q40 52 78 26 M36 62 L34 48 M50 50 L48 36 M46 54 L62 56" fill="none" stroke="#7a4a1c" stroke-width="4" stroke-linecap="round"/></svg>',m:'carbon-dead-useless'}]},
  toyTip:'Press Wait 4 weeks and watch three leaves in three jars. Then press Follow the carbon. After its trip, tap a place to send it on.',
  toy:function(api){
    var S=api.state,INK='#17395c',GREY='#46647f',PI=Math.PI;
    /* squares left out of 10 at the start and after weeks 1, 2, 3, 4 */
    var J=[{n:['warm','damp'],x:88,left:[10,8,6,4,2],bg:'#f7dcb4',wet:1},{n:['cold','damp'],x:260,left:[10,9,9,8,7],bg:'#cfe4f2',wet:1},{n:['warm','dry'],x:432,left:[10,10,10,9,9],bg:'#f7dcb4',wet:0}];
    var LF=[[0,-3],[-1,-2],[0,-2],[-1,-1],[0,-1],[1,-1],[-1,0],[0,0],[1,0],[0,1]];   /* ten squares in the shape of a leaf */
    var GO=[9,0,6,3,1,8,2,5,7,4];                                                      /* the order in which they are eaten */
    /* the carbon map: places (x, y = middle, w, h) and arrows (from, to, what it is called) */
    var P={air:{n:'Air',x:260,y:34,w:504,h:52},plants:{n:'Plants',x:80,y:164,w:118,h:66},animals:{n:'Animals',x:226,y:164,w:118,h:66},dead:{n:'Dead things',x:372,y:164,w:118,h:66},fuel:{n:'Coal, oil, gas',x:440,y:268,w:146,h:56}};
    var AR=[{f:'air',t:'plants',d:[[44,62],[44,129]],s:'Photosynthesis: a leaf makes food from it.'},{f:'plants',t:'air',d:[[108,129],[108,62]],s:'Respiration: plants give some back.'},{f:'plants',t:'animals',d:[[141,164],[165,164]],s:'Eating: an animal eats the plant.'},
      {f:'animals',t:'air',d:[[226,129],[226,62]],s:'Respiration: animals give it back.'},{f:'animals',t:'dead',d:[[287,164],[311,164]],s:'When an animal dies, its carbon is still in it.'},{f:'plants',t:'dead',d:[[90,199],[120,226],[330,226],[352,199]],s:'Dead leaves fall to the ground.'},
      {f:'dead',t:'air',d:[[372,129],[372,62]],s:'Tiny living things break it down.'},{f:'dead',t:'fuel',d:[[416,199],[416,238]],s:'Buried for millions of years.'},{f:'fuel',t:'air',d:[[484,238],[484,62]],s:'Burning: people burn the fuel.'}];
    var TOUR=['plants','animals','dead','air'];
    S.t=0;S.view='jars';S.wait=-1;S.week=0;S.at='air';S.mv=null;S.tour=-1;S.bar=4;S.puff=0;S.msg='';
    api.button('Wait 4 weeks ▶',function(){S.view='jars';S.wait=0;S.week=0;S.tour=-1;S.mv=null;api.say('Three jars, and the same kind of dead leaf in each. Week by week...');},'go big');
    api.button('Follow the carbon',function(){S.view='map';S.wait=-1;S.at='air';S.mv=null;S.tour=0;S.msg='';api.say('Follow the yellow dot. It is a bit of carbon, and it starts in the air.');});
    api.button('Burn more',function(){S.view='map';S.wait=-1;if(S.tour>=0){S.tour=-1;S.mv=null;}if(S.bar<8){S.bar++;S.puff=1.4;S.msg='Burning: carbon goes into the air.';api.say('More coal, oil and gas is burned. Carbon dioxide in the air goes up to '+S.bar+(S.bar===8?'. That is twice what we began with.':'.'));}else api.say('The bar is full at 8. Press Start again to go back to 4.');});
    api.button('Start again',function(){S.wait=-1;S.week=0;S.at='air';S.mv=null;S.tour=-1;S.bar=4;S.puff=0;S.msg='';api.say(S.view==='map'?'The carbon is back in the air.':'Three fresh dead leaves: 10 squares each.');});
    function send(to){var i;for(i=0;i<AR.length;i++)if(AR[i].f===S.at&&AR[i].t===to){S.mv={i:i,u:0};S.msg=AR[i].s;return true;}return false;}
    api.onPointer({down:function(x,y){
      if(S.view!=='map'||S.mv||S.tour>=0)return;var k=null,q;for(q in P)if(Math.abs(x-P[q].x)<=P[q].w/2+3&&Math.abs(y-P[q].y)<=P[q].h/2+3)k=q;
      if(!k||k===S.at)return;if(!send(k))api.say('No arrow goes straight there. Follow an arrow that leaves the yellow dot.');
    }});
    api.onTick(function(dt){
      dt=clamp(dt,.001,.1);S.t+=dt;if(S.puff>0)S.puff-=dt;
      if(S.wait>=0){S.wait+=dt;S.week=Math.min(4,Math.floor(S.wait/1.15));if(S.wait>=5.2){S.wait=-1;S.week=4;api.ran({warm:2,cold:7,dry:9});api.say('After 4 weeks: 2 squares left, then 7, then 9. Warm and damp is fastest. Now press Follow the carbon.');}}
      if(S.mv){S.mv.u+=dt/1.05;if(S.mv.u>=1){S.at=AR[S.mv.i].t;S.mv=null;if(S.tour<0&&S.at==='air')api.say('Back in the air! Where will it go next?');}}
      else if(S.tour>=0){if(S.tour<TOUR.length){S.gap=(S.gap||0)+dt;if(S.gap>.35){S.gap=0;send(TOUR[S.tour]);S.tour++;}}else{S.tour=-1;api.ran({warm:2,cold:7,dry:9});api.say('All the way round! Now you try: tap a place to send the carbon there.');}}
    });
    function jar(j){
      var n=j.left[S.week],i,g,x=j.x,top=64,gone={},c;
      txt(j.n[0]+', '+j.n[1],x,40,20,INK,'center');
      ctx.fillStyle=j.bg;rr2(x-70,top,140,196,20);ctx.fill();ctx.fillStyle='#8a6a48';rr2(x-66,top+154,132,38,14);ctx.fill();
      if(j.wet){ctx.fillStyle='rgba(80,150,210,.75)';[[-52,30],[50,52],[-46,96],[54,120],[-56,136],[40,22]].forEach(function(q){ctx.beginPath();ctx.moveTo(x+q[0],top+q[1]-6);ctx.quadraticCurveTo(x+q[0]+6,top+q[1]+3,x+q[0],top+q[1]+5);ctx.quadraticCurveTo(x+q[0]-6,top+q[1]+3,x+q[0],top+q[1]-6);ctx.fill();});}
      for(i=0;i<10-n;i++)gone[GO[i]]=1;
      for(i=0;i<10;i++){g=LF[i];c=[x+g[0]*26-12.5,top+100+g[1]*26-12.5];if(!gone[i]){rr2(c[0],c[1],25,25,4);ctx.fillStyle=i%2?'#c98a3a':'#b9782c';ctx.fill();ctx.strokeStyle='#8a5520';ctx.lineWidth=1.6;ctx.stroke();}else{ctx.strokeStyle='rgba(138,85,32,.28)';ctx.lineWidth=1.4;ctx.setLineDash([3,4]);ctx.strokeRect(c[0]+2,c[1]+2,21,21);ctx.setLineDash([]);}}
      line2(x,top+139,x,top+153,'#8a5520',4);
      if(S.wait>=0||S.week>0)for(i=0;i<(n<5?9:n<8?4:2);i++)circ(x+Math.sin(i*2.4+S.t*.9)*34,top+66+Math.cos(i*3.1+S.t*.7)*56,3.6,'#5a8f3a');
      ctx.strokeStyle='#8fb8d0';ctx.lineWidth=4;rr2(x-70,top,140,196,20);ctx.stroke();ctx.fillStyle='#8e9aa6';rr2(x-58,top-12,116,14,5);ctx.fill();
      txt(n+' of 10 left',x,286,20,'#a2571f','center');
    }
    function along(d,u){var i,L=0,l=[],s;for(i=1;i<d.length;i++){s=Math.hypot(d[i][0]-d[i-1][0],d[i][1]-d[i-1][1]);l.push(s);L+=s;}u*=L;for(i=0;i<l.length;i++){if(u<=l[i]||i===l.length-1){s=clamp(u/l[i],0,1);return [d[i][0]+(d[i+1][0]-d[i][0])*s,d[i][1]+(d[i+1][1]-d[i][1])*s];}u-=l[i];}}
    function pic(k,x,y){
      if(k==='plants'){ctx.strokeStyle='#4f9a47';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y+13);ctx.lineTo(x,y-6);ctx.stroke();ctx.fillStyle='#64b058';[[-10,-4,-.6],[10,-7,.6],[0,-14,1.57]].forEach(function(q){ctx.beginPath();ctx.ellipse(x+q[0],y+q[1],11,5.5,q[2]===1.57?1.57:q[2],0,PI*2);ctx.fill();});}
      if(k==='animals'){ctx.fillStyle='#b98a5a';ctx.beginPath();ctx.ellipse(x,y+1,18,9,0,0,PI*2);ctx.fill();ctx.fillRect(x-13,y+5,4,11);ctx.fillRect(x+9,y+5,4,11);circ(x-19,y-7,7,'#b98a5a');ctx.strokeStyle='#7a5a3a';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(x-18,y-13);ctx.quadraticCurveTo(x-10,y-20,x-8,y-12);ctx.stroke();circ(x-21,y-8,1.6,'#2b1d16');ctx.fillStyle='#e8dcc8';ctx.beginPath();ctx.moveTo(x-22,y-1);ctx.lineTo(x-19,y+6);ctx.lineTo(x-16,y-1);ctx.fill();}
      if(k==='dead'){ctx.fillStyle='#8a5a34';rr2(x-24,y-4,48,17,7);ctx.fill();circ(x-20,y+4.5,7,'#d8b97c','#8a5a34',2);ctx.fillStyle='#f0dcc0';ctx.fillRect(x+3,y-10,5,8);ctx.beginPath();ctx.arc(x+5.5,y-9,8,PI,0);ctx.fillStyle='#d97a5a';ctx.fill();}
    }
    api.onDraw(function(){
      var i,k,p,a,d,q,m;
      if(S.view==='jars'){
        ctx.fillStyle='#f6efdc';ctx.fillRect(0,0,520,340);ctx.fillStyle='#c9a46a';ctx.fillRect(0,258,520,10);J.forEach(jar);
        txt(S.week===0?'The start':'Week '+S.week+' of 4',14,324,21,INK);circ(262,318,4.5,'#5a8f3a');txt('tiny living things',274,324,17,GREY);txt('(pretend)',506,324,17,GREY,'right','700');return;
      }
      ctx.fillStyle='#dff0fa';ctx.fillRect(0,0,520,214);ctx.fillStyle='#b58f63';ctx.fillRect(0,214,520,126);ctx.fillStyle='#7fb868';ctx.fillRect(0,206,520,11);
      rr2(8,8,504,52,18);ctx.fillStyle='#b9dcf0';ctx.fill();ctx.strokeStyle=S.at==='air'&&!S.mv?'#e0a82a':'#8fb8d0';ctx.lineWidth=S.at==='air'&&!S.mv?4:2.4;ctx.stroke();
      txt('Air: carbon dioxide',24,40,19,INK);for(i=0;i<8;i++){rr2(226+i*24,22,19,24,4);ctx.fillStyle=i<S.bar?(i<4?'#5f7486':'#c0533a'):'rgba(255,255,255,.65)';ctx.fill();}txt(String(S.bar),432,43,25,S.bar>4?'#a2371f':INK,'center');
      for(i=0;i<AR.length;i++){a=AR[i];d=a.d;m=S.mv&&S.mv.i===i;q=m?'#e0a02a':a.t==='air'?'#6b7480':a.f==='air'?'#3f9a47':'#8a5a34';if(d.length===4){ctx.strokeStyle=q;ctx.lineWidth=m?6:4;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(d[0][0],d[0][1]);ctx.lineTo(d[1][0],d[1][1]);ctx.lineTo(d[2][0],d[2][1]);ctx.stroke();arrow(d[2][0],d[2][1],d[3][0],d[3][1],q,m?6:4);}else arrow(d[0][0],d[0][1],d[1][0],d[1][1],q,m?6:4);}
      for(k in P){if(k==='air')continue;p=P[k];rr2(p.x-p.w/2,p.y-p.h/2,p.w,p.h,12);ctx.fillStyle=k==='fuel'?'#4a4048':'#fffaf0';ctx.fill();ctx.strokeStyle=S.at===k&&!S.mv?'#ffd34d':'#cdb98c';ctx.lineWidth=S.at===k&&!S.mv?5:2.4;ctx.stroke();
        if(k==='fuel'){txt('Coal, oil, gas',p.x,p.y+6,18,'#fff','center');}else{pic(k,p.x,p.y-12);txt(p.n,p.x,p.y+26,17,INK,'center');}}
      if(S.puff>0)for(i=0;i<3;i++){q=clamp((1.4-S.puff)*1.1-i*.18,0,1);if(q>0&&q<1){a=along(AR[8].d,q);circ(a[0],a[1],6,'#6b7480','#fff',1.6);}}
      panel(8,240,346,92,'#fffaf0','#cdb98c');
      wrapMid(S.msg||(S.at==='air'?'The carbon is in the air.':'Tap a place to send it on.'),181,268,330);txt('pretend numbers',181,322,17,GREY,'center','700');
      if(S.mv)a=along(AR[S.mv.i].d,S.mv.u);else a=S.at==='air'?[486,34]:S.at==='fuel'?[370,244]:[P[S.at].x+46,P[S.at].y-19];
      circ(a[0],a[1],12+Math.sin(S.t*5)*1.4,'rgba(255,211,77,.45)');circ(a[0],a[1],9.5,'#ffd34d','#a2571f',2.4);txt('C',a[0],a[1]+6,17,'#6b3a10','center');
    });
    function wrapMid(s,x,y,w){ctx.font='800 18px Quicksand, sans-serif';var ws=s.split(' '),ln=[''],k=0;ws.forEach(function(z){if(ctx.measureText(ln[k]+z).width>w){k++;ln.push('');}ln[k]+=z+' ';});ln.forEach(function(z,i){txt(z.trim(),x,y+i*22,18,INK,'center');});}
  },
  reveal:[
    {who:'idris',face:'happy',scene:'compost',say:function(E){return E.pred==='gone'?'You said it just vanishes by itself. The squares did go. But something was eating them, too small for us to see.':E.pred==='same'?'You said it stays the same for ever. The leaf in the dry jar hardly changed. But in the warm, damp jar, tiny living things ate nearly all of it.':'You said tiny living things break it down. That is just what they did, and they were quickest in the warm, damp jar.';}},
    {who:'idris',face:'happy',say:'They feed on dead things. Most of them are {{bacteria}}, or fungi like these mushrooms. A living thing that breaks dead things down is called a {{decomposer}}.'},
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},say:'So the mushrooms are eating the log. Very politely. And the woodlice?'},
    {who:'idris',face:'happy',say:'Woodlice and earthworms help. They break dead leaves into small bits, and then the bacteria and fungi can work faster.'},
    {who:'rafi',face:'cheer',say:'So compost is worm salad!'},
    {who:'idris',face:'think',say:'Decomposers respire, as you and I do. They get energy out of the dead leaf, and they give {{carbon-dioxide}} back to the air.'},
    {who:'rafi',face:'wow',say:'Mushrooms have LUNGS?'},
    {who:'inaya',face:'think',say:'No, Rafi. {{respiration|Respiration}} is not breathing. It goes on inside living cells, and mushrooms have cells.'},
    {who:'idris',face:'happy',say:'Now follow the carbon. A leaf takes carbon dioxide from the air to make food. A goat eats the leaf. The leaf, the goat and the decomposers all respire, so carbon goes back into the air. That is the {{carbon-cycle}}.'},
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},say:'Riddle time! I was in the air, then in a pear. I was in a snail, and then back in the air. What am I?'},
    {who:'rafi',face:'cheer',say:'Carbon! Or a very lucky pear.'},
    {who:'idris',face:'think',say:'Some dead things were buried deep down, long before they could rot away. Over millions of years they turned into coal, oil and gas. Each of those is a {{fossil-fuel}}.'},
    {who:'inaya',face:'think',say:'And when people burn them, the old carbon goes into the air as carbon dioxide. It took millions of years to store, and a fire can let it out in one evening.'},
    {who:'idris',face:'worry',say:'My tea has given all its warmth to the air as well. I wish THAT went round in a cycle.'},
    {who:'idris',face:'smug',say:'So: decomposers recycle dead things, and carbon goes round from air to plants to animals and back.'}
  ],
  why:[
    {q:'But WHY did the leaf in the dry jar hardly change?',a:'Bacteria and fungi need water to live and grow. With hardly any water, they can do very little. That is why dried apricots keep for so long.'},
    {q:'Is there any carbon in ME?',a:'Yes, lots. It came in your food. Plants took it from the air to make food, and then you ate the plants, or an animal that had eaten plants.'},
    {q:'What if there were no decomposers?',a:'Dead leaves and logs would pile up. The minerals inside them would stay locked up, and new plants would run short of them.'}
  ],
  turn:[
    {type:'teach',c:'carbon-decomposers',q:'Kachu cannot decide. Is a dead log just rubbish, or is it good for something? Help her.',opts:[{t:'It is rubbish: it lies there and helps nobody',m:'carbon-dead-useless'},{t:'It is neither: it will vanish all by itself',m:'carbon-dead-disappear'},'It is useful: decomposers feed on it'],a:2,hint:'Who was living on the owls’ old log?',why:'A dead log feeds bacteria, fungi and beetles. They break it down, and its carbon and minerals are used again.'},
    {type:'num',c:'carbon-decomposers',q:'A dead leaf of 10 squares sits in a warm, damp jar. After 4 weeks, 2 squares are left. How many squares are gone?',a:8,unit:'squares',min:0,max:12,step:1,wrong:{2:'carbon-left-not-lost'},hint:'Start with 10 and take away the ones that are left.',why:'10 - 2 = 8 squares are gone. Decomposers broke them down (pretend numbers).'},
    {type:'order',c:'carbon-cycle',q:'Follow one bit of carbon. Put its trip in order, starting in the air.',items:['Carbon dioxide drifts in the air','A wheat plant uses it to make food','A sparrow eats the wheat seeds','The sparrow’s cells respire and let it out'],hint:'Who can take carbon out of the air and turn it into food?',why:'Air, plant, animal, and back to the air. Plants take carbon dioxide in, and respiration gives it back.'},
    {c:'carbon-decomposers',q:'Three jars hold the same kind of dead leaf. Which leaf breaks down the slowest?',opts:['The leaf in the warm, dry jar',{t:'The leaf in the warm, damp jar',m:'carbon-cold-rots-faster'},'The leaf in the cold, damp jar'],a:0,hint:'What do bacteria and fungi need as well as warmth?',why:'Decomposers need water. In the dry jar they could do almost nothing, so that leaf hardly changed.'},
    {c:'carbon-cycle',q:'It is night in a wood. A campfire is burning next to a tree. What gives carbon dioxide to the air?',opts:[{t:'Just the fire, as a tree gives out none',m:'carbon-plants-no-resp'},'Both: the fire burns and the tree respires',{t:'Just the tree, as a fire takes that gas in',m:'carbon-burning-takes-in'}],a:1,hint:'Is the tree alive at night? What do living cells do all the time?',why:'Burning wood gives out carbon dioxide. The tree’s cells respire day and night, so it gives some out too.'},
    {type:'fill',hard:true,c:'carbon-cycle',q:'All the coal in one mine has been dug up and burned. New coal would take ___ of years to form.',bank:[{t:'tens',m:'carbon-fossil-fast'},{t:'hundreds',m:'carbon-fossil-fast'},'millions'],a:'millions',hint:'Most coal is older than the dinosaurs.',why:'Buried plants turn into coal very slowly, over millions of years. So nobody can wait for new coal.',uses:['fossil-fuel']},
    {transfer:true,c:'carbon-decomposers',q:'An apple falls in a park, and nobody picks it up. After some weeks it is brown and soft. What is breaking it down?',opts:[{t:'Only earthworms, coming up from under it',m:'carbon-worms-only'},'Mainly bacteria and fungi, feeding on it',{t:'Nothing: an old apple is just rubbish',m:'carbon-dead-useless'}],a:1,hint:'Most of them are too small to see.',why:'Bacteria and fungi are the main decomposers. Worms and woodlice may help with the small bits.'}
  ],
  more:[
    {c:'carbon-decomposers',q:'One slice of bread is left in a warm, damp bag, and one in a cold fridge. Which one goes mouldy first? (Mould is a fungus.)',opts:[{t:'The cold one, as food goes off in the cold',m:'carbon-cold-rots-faster'},'The warm, damp one, as fungi like it there','Both on one day, as it is the same bread'],a:1,why:'Fungi grow faster where it is warm and damp. The fridge slows them down, so food keeps longer in there.'},
    {c:'carbon-decomposers',q:'Leaves fall in a wood every autumn. Why is the wood not full to the top with old leaves?',opts:['Decomposers break the old leaves down',{t:'Old leaves vanish on their own',m:'carbon-dead-disappear'},{t:'Earthworms eat every single one',m:'carbon-worms-only'}],a:0,why:'Bacteria and fungi feed on the dead leaves, with help from worms and woodlice. So the leaves are used again.'},
    {type:'fill',c:'carbon-cycle',q:'A plant takes carbon dioxide out of the air when it ___.',bank:[{t:'burns in a fire',m:'carbon-burning-takes-in'},{t:'respires at night',m:'carbon-plants-no-resp'},'makes its food'],a:'makes its food',why:'A plant uses carbon dioxide, water and light to make its food. Respiring and burning both give carbon dioxide out.'},
    {c:'carbon-cycle',q:'A lorry burns fuel made from oil, and carbon dioxide comes out. Where did that carbon come from?',opts:[{t:'From plants that died the winter before last',m:'carbon-fossil-fast'},{t:'From the air that the engine is soaking up',m:'carbon-burning-takes-in'},'From things that lived millions of years ago'],a:2,why:'Oil is a fossil fuel. It formed from tiny living things that died millions of years ago, and their carbon was still in it.'}
  ],
  recall:[
    {c:'chain-energy',q:'A producer makes its own food. Who is the producer here?',opts:[{t:'A parrot, eating a ripe mango',m:'chain-consumer-makes-food'},'A mango tree, full of leaves',{t:'A farmer, who grows mangoes',m:'chain-consumer-makes-food'}],a:1,hint:'Who can make food with light?',why:'The mango tree makes its own food with light. The parrot and the farmer have to eat, so they are consumers.'},
    {c:'habitat-home',q:'A habitat gives an animal what it needs. A farmer mends a barn, but leaves one big, dark hole open under the roof. Which bird needs a hole like that for its nest?',opts:['A barn owl, as it likes a big hollow',{t:'No bird, as they all nest on branches',m:'habitat-owl-any-tree'},{t:'A pet hen, as people built the barn',m:'habitat-house-only'}],a:0,hint:'This bird hunts mice at night.',why:'Barn owls nest in a big hollow, in an old tree or in a barn. That is how they got their name.'},
    {c:'resp-cells',q:'Respiration releases energy from food in living cells. Does a rose bush respire?',opts:[{t:'No: it has no lungs to breathe with',m:'resp-breathing'},{t:'No: it makes food, so it has no need',m:'resp-plantsno'},'Yes: in its living cells, day and night'],a:2,hint:'Do living cells need energy at night?',why:'All living cells need energy, so plants respire day and night. It is not breathing, so they need no lungs.'}
  ],
  gadget:{id:'carbon-token',name:'Carbon Token',line:'Round and round: the carbon in a leaf was once in the air.'},
  next:{beats:[
    {who:'inaya',face:'happy',scene:'compost',holds:{inaya:'sketchbook'},say:'Let us keep the old logs. We can pile them up at the forest edge, for the beetles and the fungi.'},
    {who:'rafi',face:'happy',say:'Good plan! ...Wait. I can smell bread. Warm bread!'},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'And I can see crumbs. A whole trail of them, with tiny footprints next to it. They come out of the café. And they go to the Glasshouse.'},
    {who:'rafi',face:'wow',say:'Somebody is feeding our mice!'}
  ],teaser:'Who is feeding the mice?'}
});
})();
