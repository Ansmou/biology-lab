/* Biology, World 1 "The Green Glasshouse", chapter 1: Is It Alive? (room 1.1). Toy: sort. Opens the case of the drooping jasmine. */
(function(){
PL.word({id:'living-thing',w:'living thing',say:'LIV-ing thing',room:'1.1',mean:'Something that is alive now. It shows all seven signs of life, like a daisy, a snail or you.',ex:'A daisy is a living thing, even though it stays in one place.',root:'"Living" comes from an old English word for "to be alive".',ur:'جاندار',formal:'A living organism carries out all seven life processes.'});
PL.word({id:'life-processes',w:'life processes',say:'LIFE PRO-ses-iz',room:'1.1',mean:'The seven jobs every living thing does: moving, getting energy out of food, sensing, growing, making more of its kind, getting rid of waste and feeding. Remember MRS GREN.',ex:'Growing is one of the life processes.',root:'"Process" comes from a Latin word for "going forward".',ur:'زندگی کے عمل',formal:'Movement, respiration, sensitivity, growth, reproduction, excretion and nutrition (MRS GREN).'});

NEXT.concept({id:'alive-signs',name:'The seven signs of life',world:'w1',room:'1.1',sum:'Living things show all seven life processes (MRS GREN): movement, respiration, sensitivity, growth, reproduction, excretion and nutrition. One sign alone does not make something alive.',dinner:'Fire grows and a car moves. Why is neither of them alive?',home:'Pick a plant at home. Find three of the seven signs of life on it, with a grown-up.'});
NEXT.concept({id:'alive-sorting',name:'Alive now, once alive, never alive',world:'w1',room:'1.1',sum:'Things can be alive now, alive once (wood, cotton, a dry leaf) or never alive (a rock, fire, a car). A dry seed is alive and resting.',dinner:'Is a wooden spoon alive? Was it ever?',home:'Sort five things in your kitchen into alive now, was alive once and never alive.'});

NEXT.misc({id:'alive-moves',c:'alive-signs',kid:'Think of a toy car. It moves, but it never grows or feeds, so moving alone does not make it alive.',parent:'Children often use movement as the one sign of life.',talk:'Ask: does a cloud move? Does a rock rolling downhill? Are they alive?'});
NEXT.misc({id:'alive-fire',c:'alive-sorting',kid:'It is easy to think fire is alive, as it grows and uses wood. But fire cannot sense the world, so it does not show all seven signs.',parent:'Fire seems to grow and feed, so children count it as alive.',talk:'Ask: can a fire see, hear or feel anything? What signs does it miss?'});
NEXT.misc({id:'alive-seeddead',c:'alive-sorting',kid:'A dry seed is alive and resting. Give it water and warmth, and it can wake up and grow.',parent:'A dry seed shows no signs, so children call it dead.',talk:'Ask: what happens when you put a dry bean in wet soil?'});
NEXT.misc({id:'alive-plantsnot',c:'alive-signs',kid:'Many people first think plants are not alive, as they do not walk. But plants grow, feed, sense light and make seeds.',parent:'Children expect living things to move around like animals.',talk:'Ask: how can you tell a plant is alive if it never walks?'});
NEXT.misc({id:'alive-onesign',c:'alive-signs',kid:'Watch a cloud: it grows and it moves. It does not do all seven things, so it is not alive.',parent:'Children often accept one sign, such as growing or moving, as proof of life.',talk:'Ask: a candle flame grows. Does that make it alive? What else would it need?'});
NEXT.misc({id:'alive-woodnever',c:'alive-sorting',kid:'Wood came from a tree and cotton came from a plant. Both were alive once.',parent:'Children treat things made from plants as plain materials, not as once-living.',talk:'Ask: where does a wooden spoon come from? A cotton shirt?'});
NEXT.misc({id:'alive-breathing',c:'alive-signs',kid:'At first it can seem that getting energy from food is just breathing. But living things, even seeds, release energy from food.',parent:'Children mix up respiration with breathing.',talk:'Ask: a bean seed has no lungs. How might it get energy out of its stored food?'});

NEXT.episode({
  id:'w1-alive',title:'Is It Alive?',world:'w1',room:'1.1',age:'8+',
  serial:'The Case of the Drooping Jasmine',opener:'Dr Idris\'s jasmine is drooping, and the Spring Show is on Saturday! Can you find out why?',
  concepts:['alive-signs','alive-sorting'],words:['living-thing','life-processes'],
  guest:'nasreen',
  hook:[
    {who:'idris',face:'worry',say:'Good morning, little jasmine. I am so sorry you are drooping. Your soil is wet, and still you droop. The Spring Show is on Saturday: one week!'},
    {who:'nasreen',face:'smug',say:'Dr Idris, if it is dead, just say so. I will find you another jasmine. I have forty in the shed and no patience.'},
    {who:'rafi',face:'worry',say:'Dead?! Wait, wait, wait! Is it dead? How do you even KNOW if a thing is alive?'},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'A riddle for you. A car can move, a fire can grow. Are they alive? I do not know.'},
    {who:'rafi',face:'cheer',say:'I will catch something alive with my net! Got one! ...Oh. It is my hat.'},
    {who:'nasreen',face:'happy',scene:'meadow',say:'Come down to the meadow, all of you. Bring the jasmine in the wheelbarrow. We will test everything we find.'},
    {who:'kachu',face:'think',say:'Sorry I am late. I set off at breakfast. Kachu... thinks... is it... dandelion?'},
    {who:'nasreen',face:'smug',say:'After the sorting, Kachu. Our list is: bean seed, Kachu, mushroom, daisy, wooden spoon, dry leaf, cotton shirt, rock, fire and a toy car. Which of these things are alive?'}
  ],
  predict:{q:'Nasreen holds up a dry bean seed. It is hard and it sits still. Is it alive?',c:'alive-sorting',truth:'yes',opts:[
    {k:'yes',label:'Yes, it is resting',icon:'<svg viewBox="0 0 100 100"><ellipse cx="50" cy="56" rx="26" ry="18" fill="#b07a3a" stroke="#7a5326" stroke-width="3"/><path d="M34 52 q16 -14 32 0" fill="none" stroke="#d9a860" stroke-width="3" stroke-linecap="round"/><text x="50" y="26" font-size="20" font-weight="700" text-anchor="middle" fill="#5a7a3a">Zzz</text></svg>'},
    {k:'no',label:'No, it is dead',icon:'<svg viewBox="0 0 100 100"><ellipse cx="50" cy="60" rx="26" ry="18" fill="#9a8a7a" stroke="#6a5a4a" stroke-width="3"/><path d="M38 40 l10 10 m0 -10 l-10 10 M54 40 l10 10 m0 -10 l-10 10" stroke="#6a5a4a" stroke-width="4" stroke-linecap="round"/></svg>',m:'alive-seeddead'},
    {k:'moves',label:'Only if it moves',icon:'<svg viewBox="0 0 100 100"><ellipse cx="40" cy="60" rx="24" ry="16" fill="#b07a3a" stroke="#7a5326" stroke-width="3"/><path d="M72 50 h18 m-6 -8 l8 8 l-8 8" fill="none" stroke="#e2574c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>',m:'alive-moves'}]},
  toyTip:'Tap a thing, then tap the box it belongs in. A wrong box sends it back with a clue.',
  toy:{type:'sort',prompt:'Alive now, once alive, or never alive?',
    bins:[{id:'now',label:'Alive now'},{id:'once',label:'Was alive once'},{id:'never',label:'Never alive'}],
    items:[
      {t:'Bean seed',bin:'now',hint:'It is resting. Give it water and it grows.',m:'alive-seeddead'},
      {t:'Kachu',bin:'now',hint:'She moves, feeds, grows and senses. Slowly.'},
      {t:'Mushroom',bin:'now',hint:'A fungus: it feeds and grows.'},
      {t:'Daisy',bin:'now',hint:'It grows, feeds and makes seeds, even though it stays put.',m:'alive-plantsnot'},
      {t:'Wooden spoon',bin:'once',hint:'Wood came from a tree.',m:'alive-woodnever'},
      {t:'Dry leaf',bin:'once',hint:'It fell from a living plant, but it does not live now.'},
      {t:'Cotton shirt',bin:'once',hint:'Cotton grows on a plant.',m:'alive-woodnever'},
      {t:'Rock',bin:'never',hint:'A rock never grew or fed.'},
      {t:'Fire',bin:'never',hint:'It moves and grows, but does it do all seven?',m:'alive-fire'},
      {t:'Toy car',bin:'never',hint:'It moves, but can it grow, or sense the world?',m:'alive-moves'}
    ]},
  reveal:[
    {who:'nasreen',face:'happy',scene:'meadow',say:function(E){return E.pred==='yes'?'You said the seed is alive and resting. Right! A dry seed waits for water and warmth, then it wakes up and grows.':(E.pred==='no'?'You said the seed is dead. Fair guess: it looks like a pebble! But it is alive and resting, and water wakes it up.':'You said it is alive only if it moves. Careful: the seed sits still, yet it is alive and resting.');}},
    {who:'idris',face:'smug',say:'Four things are alive now, three were alive once, and three were never alive. Every {{living-thing}} shows seven signs. They are the {{life-processes}}. A resting seed shows them when it wakes.'},
    {who:'idris',face:'think',say:'The seven signs spell a funny name: MRS GREN. Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition.'},
    {who:'idris',face:'happy',say:'Reproduction means making more of its kind, as a daisy makes seeds. Respiration means getting energy out of food. Excretion means getting rid of waste. We meet those last two properly later.'},
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},say:'Fire grows and uses wood, but it cannot sense the world around it. A car moves, but it cannot grow at all. Neither is alive.'},
    {who:'nasreen',face:'smug',say:'The spoon came from a tree and the shirt from cotton, a plant. They were alive once, so they went in the middle box.'},
    {who:'idris',face:'worry',say:'Now the jasmine. Checklist ready. Lens ready... where is my lens?'},
    {who:'nasreen',face:'happy',say:'Round your neck, Dr Idris.'},
    {who:'idris',face:'happy',say:'So it is. It hides there every day. Now, look: a new green shoot is growth. A tiny bud means it will make flowers and seeds. The leaves turned to the window: that is sensing light.'},
    {who:'nasreen',face:'cheer',say:'Three ticks on the Life Checklist already! Plants do the other four too, but those are harder to see. The jasmine is alive!'},
    {who:'rafi',face:'think',say:'So it is not dead. Then why does it droop?'},
    {who:'idris',face:'happy',say:'Living things move, feed, grow, sense, get energy, get rid of waste and make more of themselves.'}
  ],
  why:[
    {q:'But WHY is a dry seed alive if it does nothing?',a:'It is resting and using almost no energy. Give it water and warmth and it wakes up and grows. A pebble never would.'},
    {q:'Fire grows and eats wood! Why is it not alive?',a:'Growing is only one sign. A living thing shows all seven, and fire cannot sense the world around it.'},
    {q:'But plants never walk. Are they really alive?',a:'Yes! Plants move slowly, grow, sense light and make seeds. Walking is not one of the seven.'}
  ],
  turn:[
    {type:'teach',c:'alive-signs',q:'Kachu says: "A daisy never walks anywhere, so it is not alive." What do you tell her?',opts:[{t:'You are right, as living things must walk',m:'alive-plantsnot'},'It is alive: it feeds, grows and senses light',{t:'It is alive, because one sign is enough',m:'alive-onesign'}],a:1,hint:'Think about the seven signs. Is walking one of them?',why:'A daisy grows, feeds, senses light and makes seeds. It does not need to walk.'},
    {type:'fill',c:'alive-signs',q:'A ___ thing shows all seven life processes.',bank:['living',{t:'moving',m:'alive-moves'},{t:'growing',m:'alive-onesign'}],a:'living',hint:'One sign alone is not enough. Which word means all seven together?',why:'A living thing shows all seven life processes together. Moving alone or growing alone is not enough.',uses:['living-thing','life-processes']},
    {c:'alive-sorting',q:'A campfire grows bigger and uses up logs. Is it alive?',opts:[{t:'Yes, it grows and feeds on wood',m:'alive-fire'},{t:'Yes, it moves and dances about',m:'alive-moves'},'No, it does not show all seven'],a:2,hint:'Can a fire see, hear or feel anything?',why:'Fire grows and uses wood, but it cannot sense the world. A living thing shows all seven signs, so fire is not alive.'},
    {c:'alive-signs',q:'A bean seed has no lungs. Does it still get energy out of its stored food?',opts:['Yes, every living thing does',{t:'No, that just means breathing',m:'alive-breathing'},{t:'No, a dry seed is not alive',m:'alive-seeddead'}],a:0,hint:'The seed is alive and resting. What does every living thing get from food?',why:'Every living thing gets energy out of food. A resting seed does it very slowly. That is respiration, and it is not the same as breathing.'},
    {c:'alive-sorting',q:'A cotton shirt is made from a plant. What can you say about the shirt?',opts:[{t:'It was never alive',m:'alive-woodnever'},'It was alive once','It is alive now'],a:1,hint:'Where does cotton come from?',why:'Cotton grew on a plant, so the shirt is made of something that was alive once.'},
    {c:'alive-signs',transfer:true,q:'A cloud grows bigger and drifts across the sky. Is it alive?',opts:[{t:'Yes, because it grows in the sky',m:'alive-onesign'},{t:'Yes, because it drifts about',m:'alive-moves'},'No, it does not show all seven signs'],a:2,hint:'Count the signs of life a cloud really shows.',why:'A cloud grows and moves, but it does not feed, sense or make more clouds of its own kind. It is not alive.'}
  ],
  more:[
    {c:'alive-signs',q:'A kite dips and swoops in the wind. A boy says it is alive. Is he right?',opts:['No, it cannot grow or feed itself',{t:'Yes, anything that moves is alive',m:'alive-moves'},{t:'Yes, one sign of life is enough',m:'alive-onesign'}],a:0,why:'The kite moves because the wind pushes it. It does not grow, feed or make more kites, so it is not alive.'},
    {c:'alive-signs',type:'fill',q:'A kitten was tiny in spring and is much bigger by autumn. This sign of life is called ___.',bank:['growth','movement',{t:'breathing',m:'alive-breathing'}],a:'growth',why:'Getting bigger is growth, one of the seven signs. Movement is a different sign, such as a kitten jumping.'},
    {c:'alive-sorting',q:'A paper bag is made from the wood of a tree. What can you say about the bag?',opts:[{t:'It was never alive, like glass',m:'alive-woodnever'},'It was alive once, as a tree','It is alive now, since it bends'],a:1,why:'The paper came from a tree, so it was alive once. The bag is not alive now.'},
    {c:'alive-sorting',q:'Three things lie in a drawer. Which one was never alive?',opts:[{t:'A wooden ruler',m:'alive-woodnever'},{t:'A dry pine cone',m:'alive-woodnever'},'A glass marble'],a:2,why:'Glass is made from melted sand, which never lived. The ruler and the pine cone both came from living trees.'}
  ],
  recall:[
    {c:'alive-signs',q:'How many signs of life does a living thing show?',opts:[{t:'Only one, like moving',m:'alive-onesign'},'Any two of them will do','All seven signs'],a:2,hint:'Each letter in MRS GREN stands for one sign.',why:'A living thing shows all seven signs: MRS GREN.'},
    {c:'alive-sorting',q:'A dry twig lies on the path. It snapped off a tree years ago. What can you say about it?',opts:[{t:'It was never alive at all',m:'alive-woodnever'},'It was alive once, on the tree','It is alive now, but resting'],a:1,hint:'It came from something living.',why:'The twig grew on a living tree, so it was alive once. It is not a seed, so it will not wake up and grow.'}
  ],
  gadget:{id:'life-checklist',name:'Life Checklist',line:'Seven boxes to tick. If one stays empty, it is not alive.'},
  next:{beats:[
    {who:'inaya',face:'think',scene:'meadow',holds:{inaya:'sketchbook'},say:'Look, under that jasmine leaf. A little red bug with black spots.'},
    {who:'rafi',face:'worry',say:'Wait, wait, wait! A jasmine-eating monster bug! That is our suspect!'},
    {who:'nasreen',face:'smug',say:'Maybe. Before you blame a bug, you need to know its name.'}
  ],teaser:'What is that bug?'}
});
})();
