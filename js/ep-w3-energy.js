/* Biology, World 3 "The Amazing Body", chapter 5: Energy From Food (10+). Toy: One Busy Cell (canvas). Clue 5 of "The Case of the Puffed-Out Team":
   in a flat-out sprint, oxygen cannot arrive fast enough. Charter line 5: "Warm up and pace yourself: muscles need food and air."
   House rule: respiration is NOT breathing, and energy is "released" from food, never "made".
   Numbers the toy and the story share (pretend): breaths a minute 20 rest, 25 walk, 40 run; heartbeats a minute 80 rest, 100 walk, 130 run. */
(function(){
PL.word({id:'respiration',w:'respiration',say:'res-puh-RAY-shun',room:'3.5',mean:'Getting energy out of food, inside living cells. Most of the time it uses oxygen. It is not the same as breathing.',ex:'Respiration goes on in your cells all day and all night.',root:'From a Latin word, respirare, which means to breathe out. In biology it now means what the cells do.',formal:'Aerobic respiration is the chemical reactions in cells that use oxygen to break down nutrient molecules to release energy.'});
PL.word({id:'glucose',w:'glucose',say:'GLOO-kohz',room:'3.5',mean:'A simple sugar that the blood brings to the cells. Cells get energy out of it.',ex:'The starch in roti is cut up into glucose.',root:'From a Greek word, gleukos, which means sweet grape juice.',formal:'Glucose is a simple sugar used by cells in respiration.'});

NEXT.concept({id:'resp-cells',name:'Respiration: in every living cell',world:'w3',room:'3.5',sum:'Respiration happens inside living cells, all the time, in animals and in plants, day and night. It is not breathing. Breathing just brings in the oxygen.',dinner:'Is your little toe respiring right now? Is the plant on the window sill?',home:'Put your hand near a sleeping cat, or on your own arm. Feel the warmth? Some of it comes from respiration in the cells.'});
NEXT.concept({id:'resp-recipe',name:'The recipe that releases energy',world:'w3',room:'3.5',sum:'Glucose and oxygen go in, carbon dioxide and water come out, and energy is released. The energy was in the food all along. In a hard sprint, oxygen cannot arrive fast enough, so muscles tire.',dinner:'What goes into the recipe, and what comes out? What is it all for?',home:'With a grown-up, run on the spot for one minute. Count your breaths for a minute before and after. Why did the number change?'});

NEXT.misc({id:'resp-breathing',c:'resp-cells',kid:'Breathing moves air in and out of the lungs. Respiration happens inside cells, and gets energy out of food.',parent:'This is the most common mix-up in the topic: your child may use the word respiration to mean breathing.',talk:'Ask: which one happens in the lungs, and which one happens in the cells of your toes?'});
NEXT.misc({id:'resp-lungsonly',c:'resp-cells',kid:'Toes, ears, brain, heart: living cells everywhere respire. The lungs just bring in the oxygen.',parent:'Your child may think respiration happens only in the lungs.',talk:'Ask: a leg muscle needs energy. Does it wait for the lungs to make it, or does it get it out of food itself?'});
NEXT.misc({id:'resp-plantsno',c:'resp-cells',kid:'Plants respire too, day and night. In daylight they make their food as well.',parent:'Your child may think that plants make food instead of respiring.',talk:'Ask: a plant grows at night too. Where does it get the energy from?'});
NEXT.misc({id:'resp-energymade',c:'resp-recipe',kid:'It is easy to say that cells make energy. The energy was in the food all along, and respiration releases it.',parent:'Your child may say that energy is made or created.',talk:'Ask: a torch cannot shine without a battery in it. What do your cells need before they can release any energy?'});
NEXT.misc({id:'resp-oxygenout',c:'resp-recipe',kid:'Oxygen goes into this recipe. Carbon dioxide and water come out of it.',parent:'Your child may mix up what goes in and what comes out, or mix respiration up with photosynthesis.',talk:'Ask: which gas do we breathe in to use, and which one do we breathe out as waste?'});
NEXT.misc({id:'resp-restnone',c:'resp-cells',kid:'Even asleep, your heart beats and your body stays warm. That takes energy, so the cells go on respiring.',parent:'Your child may think that respiration happens only during exercise.',talk:'Ask: what is your body still doing while you sleep? Where does that energy come from?'});

NEXT.episode({
  id:'w3-energy',title:'Energy From Food',world:'w3',room:'3.5',age:'10+',
  concepts:['resp-cells','resp-recipe'],words:['respiration','glucose'],
  scene:'pitch',
  hook:[
    {who:'narrator',say:'Tuesday evening on the pitch. Nurse Shabnam is busy at the clinic, but she has left her whistle on the bench. Kachu is sitting on it. Peep.'},
    {who:'kachu',face:'smug',say:'Kachu... is... in charge.'},
    {who:'rafi',face:'cheer',say:'Two laps! No warm-up! As fast as I can! Watch me GO!'},
    {who:'narrator',say:'Lap one: Rafi is a rocket. Lap two: Rafi is a rocket that has stopped for a sit-down.'},
    {who:'rafi',face:'worry',say:'My legs... are empty. Who... emptied my legs?'},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'I ran at a steady pace, and I have some left. We ate the same lunch. We breathed the same air.'},
    {who:'idris',face:'think',say:'We breathe with our lungs. Yet it is the leg muscles that need the oxygen. What do they use it for?'},
    {who:'inaya',face:'think',say:'And where does the energy for running come from?'}
  ],
  predict:{q:'Your body gets energy out of the food you eat. Where does that happen?',c:'resp-cells',truth:'all',opts:[
    {k:'all',label:'In living cells, everywhere',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="20" r="13" fill="#c68a5a"/><path d="M32 36 H68 L74 66 H62 V94 H52 V70 H48 V94 H38 V66 H26Z" fill="#e8b07a"/><g fill="#ffd34d" stroke="#c9912f" stroke-width="1.5"><circle cx="50" cy="18" r="4"/><circle cx="40" cy="46" r="4"/><circle cx="60" cy="46" r="4"/><circle cx="31" cy="60" r="4"/><circle cx="69" cy="60" r="4"/><circle cx="43" cy="84" r="4"/><circle cx="57" cy="84" r="4"/></g></svg>'},
    {k:'lungs',label:'In the lungs, and nowhere else',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="20" r="13" fill="#c68a5a"/><path d="M32 36 H68 L74 66 H62 V94 H52 V70 H48 V94 H38 V66 H26Z" fill="#e8b07a"/><ellipse cx="42" cy="50" rx="7" ry="11" fill="#e58a94"/><ellipse cx="58" cy="50" rx="7" ry="11" fill="#e58a94"/></svg>',m:'resp-lungsonly'},
    {k:'run',label:'In the legs, when we run',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="20" r="13" fill="#c68a5a"/><path d="M32 36 H68 L74 66 H62 V94 H52 V70 H48 V94 H38 V66 H26Z" fill="#e8b07a"/><path d="M38 68 H48 V94 H38Z M52 68 H62 V94 H52Z" fill="#ffd34d" stroke="#c9912f" stroke-width="1.5"/></svg>',m:'resp-restnone'}]},
  toyTip:'Press Sprint and watch one muscle cell at work. Then change the pace, and look at a leaf at night.',
  toy:function(api){
    var S=api.state,INK='#17395c',GREY='#46647f',PI=Math.PI;
    var NM=['Rest','Walk','Run'],BRE=[20,25,40],HEA=[80,100,130],K=[2,3,5];
    S.pace=0;S.sp=-1;S.rec=false;S.leaf=false;S.t=0;S.ph=0;
    api.button('Sprint! ▶',function(){S.sp=0;S.leaf=false;api.say('Flat out! Glucose and oxygen rush in...');},'go big');
    api.stepper('Pace: rest, walk, run',1,3,1,function(v){S.pace=v-1;S.sp=-1;S.leaf=false;api.say(NM[S.pace]+': '+BRE[S.pace]+' breaths and '+HEA[S.pace]+' heartbeats a minute. (Pretend numbers.)');});
    api.toggle('Show the recipe',function(on){S.rec=on;});
    api.button('Leaf at night',function(){S.leaf=true;S.sp=-1;api.say('A leaf cell in the dark. It cannot make food now, but it goes on getting energy out of the food it has.');});
    api.onTick(function(dt){
      dt=clamp(dt,.001,.1);S.t+=dt;
      var v=S.leaf?.3:S.sp>=0?(S.sp<4.4?1.15:S.sp<6.4?.4:.6):[.38,.5,.8][S.pace];S.ph=(S.ph+dt*v)%1000;
      if(S.sp>=0){S.sp+=dt;if(S.sp>=8){S.sp=-1;api.ran({rest:20,walk:25,run:40});api.say('In a flat-out sprint, oxygen could not arrive fast enough. After a rest, the cell caught up again.');}}
    });
    function hexa(x,y,r){var i;ctx.beginPath();for(i=0;i<6;i++)ctx.lineTo(x+r*Math.cos(i*PI/3),y+r*Math.sin(i*PI/3));ctx.closePath();ctx.fillStyle='#ffd34d';ctx.fill();ctx.strokeStyle='#c9912f';ctx.lineWidth=2;ctx.stroke();}
    function spark(x,y,s){var i,a;ctx.strokeStyle='#ff9a2f';ctx.lineWidth=4;ctx.lineCap='round';for(i=0;i<8;i++){a=i*PI/4+S.t*2;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*7*s,y+Math.sin(a)*7*s);ctx.lineTo(x+Math.cos(a)*17*s,y+Math.sin(a)*17*s);ctx.stroke();}circ(x,y,8*s,'#ffe27a');}
    api.onDraw(function(){
      var leaf=S.leaf,puff=S.sp>=4.4&&S.sp<6.4,sprint=S.sp>=0,k=leaf?2:sprint?(puff?6:S.sp>=6.4?3:7):K[S.pace],i,u,my,x,ox,p=sprint?2:S.pace,w=sprint?clamp((S.sp-6.4)/1.5,0,1):0,br=Math.round(BRE[p]-(sprint?w*(BRE[2]-BRE[0]):0)),he=Math.round(HEA[p]-(sprint?w*(HEA[2]-HEA[0]):0));   /* at rest after a sprint, both numbers come down bit by bit */
      ctx.fillStyle=leaf?'#26324a':'#f6ecd6';ctx.fillRect(0,0,520,340);
      if(leaf){circ(474,38,20,'#f4f1d8');circ(466,34,18,'#26324a');for(i=0;i<9;i++)circ(30+i*46,14+(i*29)%36,1.8,'#fff');}
      /* the cell */
      if(leaf){rr2(118,78,284,176,14);ctx.fillStyle='#b9d99a';ctx.fill();ctx.strokeStyle='#3f7d3a';ctx.lineWidth=9;ctx.stroke();for(i=0;i<5;i++){ctx.beginPath();ctx.ellipse(150+i*56,236,17,9,0,0,PI*2);ctx.fillStyle='#5f8f4a';ctx.fill();}}
      else{rr2(112,84,296,164,60);ctx.fillStyle='#f7cfc4';ctx.fill();ctx.strokeStyle='#c9705a';ctx.lineWidth=5;ctx.stroke();for(i=0;i<4;i++)line2(150,112+i*36,370,112+i*36,'rgba(201,112,90,.25)',3);}
      circ(330,118,19,'#b98ac9','#7a4a8a',3);
      /* dots: in from the left, a spark in the middle, out to the right */
      for(i=0;i<k;i++){
        u=(S.ph+i/k)%1;my=170+((i*53)%4)*19;ox=!(puff&&i%2===1);
        if(u<.46){x=-14+u/.46*(236+14);hexa(x,my-9,9);if(ox)circ(x,my+11,7.5,'#4a9fe0','#fff',1.5);}
        else if(u<.58){if(ox)spark(250,my,1+Math.sin((u-.46)/.12*PI)*.5);else{hexa(250,my-9,9);txt('?',250,my+20,20,'#a2371f','center');}}
        else if(ox){x=262+(u-.58)/.42*272;circ(x,my-9,7.5,'#8a8f96','#fff',1.5);circ(x,my+11,6.5,'#a9dcf5','#4a9fe0',1.5);}
      }
      txt(leaf?'Leaf cell at night':'Muscle cell',260,276,19,leaf?'#fff':INK,'center');
      /* key */
      hexa(14,100,7);txt('glucose',26,106,17,leaf?'#fff':INK,'left');circ(14,126,6.5,'#4a9fe0','#fff',1);txt('oxygen',26,132,17,leaf?'#fff':INK,'left');
      circ(506,100,6.5,'#8a8f96','#fff',1);txt('carbon',494,98,17,leaf?'#fff':INK,'right');txt('dioxide',494,116,17,leaf?'#fff':INK,'right');circ(506,142,6,'#a9dcf5','#4a9fe0',1);txt('water',494,148,17,leaf?'#fff':INK,'right');
      if(!leaf){
        panel(8,8,164,58,'#fffaf0','#cdb98c');txt(sprint?(S.sp<4.4?'Sprint!':S.sp<6.4?'Puffed out!':'Resting...'):NM[S.pace],90,46,25,puff?'#a2371f':INK,'center');
        panel(180,8,162,58,'#fffaf0','#cdb98c');txt(String(br),226,48,30,'#2e6ea8','center');txt('breaths',298,34,17,GREY,'center');txt('a minute',298,54,17,GREY,'center');
        panel(350,8,162,58,'#fffaf0','#cdb98c');txt(String(he),381,48,30,'#e2574c','center');txt('heartbeats',463,34,17,GREY,'center');txt('a minute',463,54,17,GREY,'center');
      }
      if(puff){panel(136,104,170,46,'#fff','#a2371f');txt('Not enough',221,123,18,'#a2371f','center');txt('oxygen!',221,143,18,'#a2371f','center');}
      if(S.rec){panel(8,284,504,30,'#fffaf0','#cdb98c');txt('glucose + oxygen → carbon dioxide + water',260,305,18,INK,'center');}
      else txt('energy released: the orange sparks',260,304,17,leaf?'#ffd9a0':'#a2571f','center');
      txt('pretend numbers, not real size',260,332,17,leaf?'#c9d3e6':'#8a7a5a','center','700');
    });
  },
  reveal:[
    {who:'idris',face:'happy',scene:'pitch',say:function(E){
      if(E.pred==='lungs')return 'You said in the lungs, and nowhere else. The lungs bring in the oxygen. But the energy is released in living cells, all over the body.';
      if(E.pred==='run')return 'You said in the legs, when we run. Leg cells do it, and they do it faster when you run. But every other living cell does it too, even at rest.';
      return 'You said in living cells, everywhere. Yes! Legs, brain, ears and toes: each cell gets energy out of food for itself.';}},
    {who:'idris',face:'happy',say:'Remember how food is cut into tiny bits? One of those bits is a simple sugar called {{glucose}}. The blood takes it to cells all over the body.'},
    {who:'idris',face:'think',say:'Inside the cell, glucose meets oxygen. Energy is released, and carbon dioxide and water come out. That is called {{respiration}}.'},
    {who:'inaya',face:'happy',holds:{inaya:'sketchbook'},say:'I have drawn it as a recipe card. In: glucose and oxygen. Out: carbon dioxide and water. Released: energy!'},
    {who:'rafi',face:'think',say:'So respiration is a long word for breathing?'},
    {who:'idris',face:'smug',say:'No, though many people mix them up. Breathing is the delivery van that brings the oxygen. Respiration is the cooking, and it goes on inside the cells.'},
    {who:'idris',face:'worry',say:'Plants do it too, day and night. Sorry, grass. I did not mean to leave you out.'},
    {who:'inaya',face:'think',say:'When I run, my muscle cells need more energy. So I breathe faster and my heart beats faster, to bring them more oxygen and glucose.'},
    {who:'idris',face:'think',say:'And in a flat-out sprint, the oxygen cannot arrive fast enough. Then muscles tire, and you have to slow down and puff.'},
    {who:'rafi',face:'smug',say:'Aha. So that was the sit-down part.'},
    {who:'kachu',face:'smug',say:'Kachu... does not... respire. Kachu... is resting.'},
    {who:'idris',face:'happy',say:'Resting cells respire too, Kachu. Your heart is beating, and your cells are at work all the time.'},
    {who:'kachu',face:'wow',say:'Kachu... is at WORK? Then Kachu... needs... a nap.'},
    {who:'inaya',face:'smug',say:'Riddle time! I am not breathing, though I need air. In every living cell, I am always there.'},
    {who:'idris',face:'worry',say:'My tea has gone cold again. It has no warmth left to release.'},
    {who:'inaya',face:'happy',say:'A warm-up gets the heart and lungs going before the hard part starts. So line 5 of the charter is: "Warm up and pace yourself: muscles need food and air."'},
    {who:'idris',face:'smug',say:'So: living cells get energy from food, using oxygen. That is respiration. Breathing just brings in the air.'}
  ],
  why:[
    {q:'But WHY do cells need energy when I am asleep?',a:'Your heart still beats, your lungs still fill, and your body keeps warm and grows. All of that needs energy.'},
    {q:'But WHY do we not say that energy is made?',a:'The energy was in the food before you ate it. Respiration just releases it, a bit like opening a parcel.'},
    {q:'What happens in the muscles when oxygen runs short?',a:'For a short time they get a little energy out of glucose without oxygen. That leaves lactic acid behind. Rest and deep breaths help the body to clear it.'}
  ],
  turn:[
    {type:'teach',c:'resp-cells',q:'Kachu cannot decide. Is respiration the same as breathing, or not? Help her.',opts:[{t:'The same: both mean air going in and going out',m:'resp-breathing'},{t:'Not the same: it is what the lungs do afterwards',m:'resp-lungsonly'},'Not the same: it gets energy from food, in cells'],a:2,hint:'Which one is the delivery van, and which one is the cooking?',why:'Breathing moves air in and out of the lungs. Respiration happens inside living cells and gets energy out of food.'},
    {type:'fill',c:'resp-cells',q:'Getting energy out of food, inside a living cell, is called ___.',bank:[{t:'breathing',m:'resp-breathing'},'respiration','digestion'],a:'respiration',hint:'Digestion cuts the food up first. This comes later, in the cells.',why:'Respiration releases energy from glucose inside the cells. Digestion cuts food up, and breathing moves air.',uses:['respiration']},
    {type:'num',c:'resp-recipe',q:'A Hawk takes 25 breaths a minute when walking, and 40 breaths a minute when running. How many more breaths is that?',a:15,unit:'breaths',min:0,max:60,step:5,hint:'Count up from 25 to 40.',why:'40 - 25 = 15 more breaths a minute. The muscle cells need more oxygen when they work harder.'},
    {c:'resp-cells',q:'It is midnight. What are the cells of the grass on the pitch doing?',opts:['Respiring, just as they do by day',{t:'Nothing, as plants do not respire',m:'resp-plantsno'},{t:'Resting, so they need no energy',m:'resp-restnone'}],a:0,hint:'Does a plant need energy to stay alive and grow at night?',why:'Plant cells respire day and night. In the dark they cannot make food, so they use food they have stored.'},
    {c:'resp-recipe',q:'A runner’s leg muscles need energy. Where does that energy come from?',opts:[{t:'Her cells make it, out of nothing at all',m:'resp-energymade'},'It was in her food, and her cells release it',{t:'It comes with the oxygen that cells give out',m:'resp-oxygenout'}],a:1,hint:'Think of opening a parcel. What was inside it all along?',why:'The energy is stored in food. Respiration uses oxygen to release it from the glucose.'},
    {type:'num',hard:true,c:'resp-recipe',q:'A Hawk’s heart beats 100 times a minute when walking and 130 times when running. How many more beats is that in 2 minutes?',a:60,unit:'beats',min:0,max:120,step:10,hint:'Find how many more in one minute, and then double it.',why:'130 - 100 = 30 more beats in one minute. In 2 minutes that is 30 + 30 = 60.'},
    {transfer:true,c:'resp-cells',q:'A cat is fast asleep on a sunny wall. Are its cells respiring?',opts:[{t:'No, as it is not running or playing',m:'resp-restnone'},{t:'Just the cells inside its lungs are',m:'resp-lungsonly'},'Yes, its cells need energy all the time'],a:2,hint:'Is its heart still beating? Is it still warm?',why:'The sleeping cat’s heart beats, it breathes and it keeps warm. Its living cells all need energy, so they all go on respiring.'}
  ],
  more:[
    {c:'resp-cells',q:'You are sitting still and reading. Which of your cells are respiring?',opts:[{t:'None, until you get up and move',m:'resp-restnone'},'Living cells all over your body',{t:'Your lung cells and no others',m:'resp-lungsonly'}],a:1,why:'Living cells need energy all the time, so they respire even when you sit still.'},
    {c:'resp-cells',q:'A pot plant stands in a dark room all night. Does it use any oxygen?',opts:['Yes, to get energy out of its food',{t:'No, plants just give oxygen out',m:'resp-plantsno'},{t:'No, it stops living until sunrise',m:'resp-restnone'}],a:0,why:'Plants respire day and night, and that uses oxygen. In bright light they give out more oxygen than they use.'},
    {type:'fill',c:'resp-recipe',q:'To release energy, cells use glucose from food and ___ from the air.',bank:[{t:'carbon dioxide',m:'resp-oxygenout'},'water','oxygen'],a:'oxygen',why:'Glucose and oxygen go in. Carbon dioxide and water come out, and energy is released.'},
    {c:'resp-recipe',q:'A cell has just used some glucose and oxygen. What does it send out as waste?',opts:[{t:'Fresh oxygen, ready to use again',m:'resp-oxygenout'},{t:'Some new energy that it has made',m:'resp-energymade'},'Carbon dioxide, and some water too'],a:2,why:'Carbon dioxide and water come out of the recipe. The blood takes the carbon dioxide to the lungs, and you breathe it out.'}
  ],
  recall:[
    {c:'lung-exchange',q:'Somebody blows up a party balloon. What is the air inside it like?',opts:['It has more carbon dioxide than room air',{t:'It is just the same as the air in the room',m:'lung-co2kept'},{t:'It has no oxygen left in it at all',m:'lung-nooxygenout'}],a:0,hint:'The air has been inside somebody’s lungs. What was swapped there?',why:'In the lungs, some oxygen went into the blood and carbon dioxide came out. So breathed-out air has less of one and more of the other.'},
    {c:'lung-breathing',q:'You breathe in. Which way does your diaphragm move?',opts:[{t:'Up, to push the air inside',m:'lung-diaphragmup'},'Down, to make more room',{t:'It stays still: lungs pull',m:'lung-lungsmuscle'}],a:1,hint:'Which way gives the lungs more space?',why:'The diaphragm moves down, the lungs have more room, and air comes in.'},
    {c:'heart-pump',q:'The heart has two sides. Where does the left side send the blood?',opts:[{t:'To the lungs and no further',m:'heart-sidesswap'},'Back to the same side again','Round the body, to the cells'],a:2,hint:'The other side sends it to the lungs. This side has the longer trip.',why:'The left side pumps blood round the whole body. The right side pumps it to the lungs.'}
  ],
  gadget:{id:'jog-counter',name:'Jog Counter',line:'Faster legs, faster breaths: the muscle cells are asking for more.'},
  next:{beats:[
    {who:'narrator',scene:'pitch',say:'Inaya kicks one last ball at the goal. Rafi watches it come. He watches it go past. Then he jumps.'},
    {who:'rafi',face:'worry',say:'I was up very late last night, watching a match on TV.'},
    {who:'inaya',face:'smug',say:'Your feet got the message late.'},
    {who:'idris',face:'happy',say:'The message! That is a lovely way to say it. Tomorrow, we race a falling ruler.'}
  ],teaser:'Messages in a Flash'}
});
})();
