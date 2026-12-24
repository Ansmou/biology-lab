/* Biology, World 3 "The Amazing Body", chapter 1: What's for Dinner? (8+). Toy: sort. Opens "The Case of the Puffed-Out Team"; clue 1: six of the
   eleven Hawks had no breakfast. Charter line 1: "Eat breakfast: a mix of foods." No "good" or "bad" foods, no weight, no dieting. */
(function(){
PL.word({id:'balanced-diet',w:'balanced diet',say:'BAL-unst DY-ut',room:'3.1',mean:'Eating some of each kind of food the body needs, in the right amounts, with fibre and water too.',ex:'Roti, daal, carrots, an orange and water make a good start to a balanced diet.',root:'"Diet" comes from a Greek word, diaita, which means a way of living.',formal:'A balanced diet contains all the nutrients the body needs, in the right amounts.'});
PL.word({id:'carbohydrate',w:'carbohydrate',say:'kar-boh-HY-drayt',room:'3.1',mean:'The part of food that gives us most of our energy. Rice, roti and potatoes are full of it.',ex:'Rafi ate rice before practice, for the carbohydrate.',root:'"Carbo" is from the Latin word for coal, and "hydrate" is from the Greek word for water.',formal:'Carbohydrates, such as starch and sugars, are nutrients used by the body as a source of energy.'});
PL.word({id:'protein',w:'protein',say:'PROH-teen',room:'3.1',mean:'The part of food that helps the body grow and mend itself. Daal, eggs, chicken and beans are rich in it.',ex:'Daal is a good source of protein.',root:'From a Greek word, protos, which means first.',formal:'Proteins are nutrients used by the body for growth and for the repair of tissues.'});

NEXT.concept({id:'diet-groups',name:'Food groups and their jobs',world:'w3',room:'3.1',sum:'Carbohydrates give energy, and proteins help us grow and mend. Fats store energy and help to keep us warm. Vitamins and minerals are needed in tiny amounts. Too little vitamin C can cause scurvy, and too little vitamin D can cause rickets.',dinner:'Look at the plates on the table. Which food is there for energy, and which one is there for growing?',home:'With a grown-up, take three foods from the kitchen. Say which group each one helps with most.'});
NEXT.concept({id:'diet-balance',name:'A mix is best',world:'w3',room:'3.1',sum:'No one food has everything the body needs. A balanced diet is a mix of foods, with fruit, vegetables, fibre and water.',dinner:'If you could eat just one food for ever, what would you be missing?',home:'Plan a lunchbox together with something for energy, something for growing, a fruit or vegetable, and water.'});

NEXT.misc({id:'diet-onefood',c:'diet-balance',kid:'A body needs many different things. One kind of food cannot bring them all.',parent:'Your child may think one favourite food is enough, as long as it fills you up.',talk:'Ask: what does a samosa bring? What does it not bring?'});
NEXT.misc({id:'diet-fatnone',c:'diet-balance',kid:'It is easy to think that no fat at all is best. The body needs some, to store energy and to keep warm.',parent:'Your child may have heard that it is best to eat no fat at all.',talk:'Ask: what jobs does fat do in the body? So how much do we need: none, some or lots?'});
NEXT.misc({id:'diet-carbgrow',c:'diet-groups',kid:'Rice and roti are mainly for energy. For growing and mending, look for daal, eggs, chicken or beans.',parent:'Your child may mix up the jobs of carbohydrate and protein.',talk:'Ask: which food would you pick to run a race? Which one helps you grow?'});
NEXT.misc({id:'diet-proteinquick',c:'diet-groups',kid:'Eggs and chicken help you grow and mend. For energy to run, think of rice, roti or potatoes.',parent:'Your child may think protein foods are the main source of energy.',talk:'Ask: what is the main job of an egg? And the main job of rice?'});
NEXT.misc({id:'diet-milkvitc',c:'diet-groups',kid:'Milk brings calcium for strong bones. For vitamin C, think of oranges, guavas and peppers.',parent:'Your child may think milk has every vitamin.',talk:'Ask: what is milk best known for? Which fruits are known for vitamin C?'});
NEXT.misc({id:'diet-scurvyd',c:'diet-groups',kid:'Two vitamins, two illnesses. Too little C can cause scurvy, and too little D can cause rickets.',parent:'Your child may swap scurvy and rickets.',talk:'Ask: the sailors had no fresh fruit. Which vitamin were they missing?'});
NEXT.misc({id:'diet-waterno',c:'diet-balance',kid:'Water has no energy in it, but every part of the body needs it. It is part of a balanced diet.',parent:'Your child may leave water out, because it is not a food.',talk:'Ask: what happens to a plant with no water? Does a body need water too?'});

NEXT.episode({
  id:'w3-dinner',title:'What’s for Dinner?',world:'w3',room:'3.1',age:'8+',
  serial:'The Case of the Puffed-Out Team',opener:'The Hillside Hawks run out of puff in every second half. Eight clues, two weeks, one big match!',
  concepts:['diet-groups','diet-balance'],words:['balanced-diet','carbohydrate','protein'],
  scene:'glasshouse',
  hook:[
    {who:'narrator',say:'Late summer. A box lands on the workbench with a thump. Inside is a football, and a clipboard with a blank page. At the top it says "Healthy Team Charter".'},
    {who:'rafi',face:'cheer',say:'It is from Nurse Shabnam! She coaches the Hillside Hawks, and that is OUR team! I am the goalkeeper. Inaya scores the goals. I mostly watch them.'},
    {who:'shabnam',face:'happy',radio:true,say:'Hello, Hawks! I have a puzzle. In every second half, the whole team gets out of breath and slows down. The big match is in two weeks. Can you find out why?'},
    {who:'idris',face:'smug',say:'I look after the team’s kit. I have washed eleven shirts and lost only one sock. Where shall we begin?'},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'I have begun. I asked all eleven Hawks about last Friday. Six of them had no breakfast.'},
    {who:'rafi',face:'smug',scene:'kitchen',holds:{rafi:'lunchbox'},say:'Well, look at MY lunchbox. Perfect! Samosa, samosa, samosa.'},
    {who:'idris',face:'think',say:'Samosas are a sometimes food, Rafi. They are lovely. But three of them are not a whole lunch.'},
    {who:'kachu',face:'smug',say:'Kachu... eats only... dandelions.'},
    {who:'inaya',face:'think',say:'So what SHOULD be on a Hawk’s plate?'}
  ],
  predict:{q:'Rafi’s lunchbox has three samosas and nothing else. What does it need most?',c:'diet-balance',truth:'mix',opts:[
    {k:'mix',label:'Other foods, like daal and fruit',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="54" r="38" fill="#fff" stroke="#8fb8d0" stroke-width="4"/><path d="M50 54 L50 20 A34 34 0 0 1 84 54Z" fill="#f2cf6a"/><path d="M50 54 H84 A34 34 0 0 1 50 88Z" fill="#c98a3a"/><path d="M50 54 V88 A34 34 0 0 1 16 54Z" fill="#64b058"/><path d="M50 54 H16 A34 34 0 0 1 50 20Z" fill="#f0943a"/></svg>'},
    {k:'none',label:'Nothing: food is food',icon:'<svg viewBox="0 0 100 100"><path d="M50 16 L88 80 Q50 92 12 80Z" fill="#d9a441" stroke="#a8702a" stroke-width="4" stroke-linejoin="round"/><path d="M34 62 q6 4 12 0 M54 58 q6 4 12 0" stroke="#a8702a" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',m:'diet-onefood'},
    {k:'more',label:'Two more samosas',icon:'<svg viewBox="0 0 100 100"><path d="M30 20 L54 60 Q30 68 6 60Z" fill="#d9a441" stroke="#a8702a" stroke-width="3" stroke-linejoin="round"/><path d="M70 40 L94 80 Q70 88 46 80Z" fill="#d9a441" stroke="#a8702a" stroke-width="3" stroke-linejoin="round"/></svg>',m:'diet-onefood'}]},
  toyTip:'Tap a food, then tap the job it helps with most. A wrong box sends it back with a clue.',
  toy:{type:'sort',prompt:'Which job does each food help with most?',
    bins:[{id:'carb',label:'Carbohydrate: energy'},{id:'prot',label:'Protein: growing'},{id:'fat',label:'Fat: stored energy'},{id:'vit',label:'Vitamins and minerals'}],
    items:[
      {t:'Daal',bin:'prot',hint:'It is rich in protein, for growing and mending.',m:'diet-carbgrow'},
      {t:'Rice',bin:'carb',hint:'Rice is mostly starch, a kind of carbohydrate.',m:'diet-carbgrow'},
      {t:'Orange',bin:'vit',hint:'It is known for its vitamin C.'},
      {t:'Ghee',bin:'fat',hint:'It is made of butter fat.'},
      {t:'Egg',bin:'prot',hint:'Eggs are rich in protein, for growing and mending.',m:'diet-proteinquick'},
      {t:'Roti',bin:'carb',hint:'It is made of flour, which is full of starch.',m:'diet-carbgrow'},
      {t:'Milk’s calcium',bin:'vit',hint:'Calcium is a mineral. It helps to build bones and teeth.'},
      {t:'Chicken',bin:'prot',hint:'It is rich in protein, for growing and mending.',m:'diet-proteinquick'},
      {t:'Potato',bin:'carb',hint:'Potatoes store lots of starch.'},
      {t:'Cooking oil',bin:'fat',hint:'Oil is a liquid fat.'}
    ]},
  reveal:[
    {who:'inaya',face:'happy',scene:'kitchen',say:function(E){return E.pred==='mix'?'You said the lunchbox needs other foods too. Right! Each group of foods does its own job.':E.pred==='more'?'You said two more samosas. Rafi likes the way you think! But five samosas still do the same jobs as one.':'You said nothing is missing. But look at the boxes: samosas are mostly carbohydrate and fat. Two of the jobs are hardly done.';}},
    {who:'idris',face:'happy',say:'Rice, roti and potatoes are full of {{carbohydrate}}. That gives the body energy, to run, to think and to keep warm.'},
    {who:'idris',face:'happy',say:'Daal, eggs, chicken and beans are rich in {{protein}}. The body uses it to grow and to mend itself.'},
    {who:'idris',face:'think',say:'Fats, like ghee and oil, are a store of energy, and they help to keep us warm. We need some, just not a lot.'},
    {who:'inaya',face:'happy',holds:{inaya:'sketchbook'},say:'Vitamins and minerals are needed in tiny amounts. Calcium helps to build bones and teeth. Vitamin C helps cuts to heal.'},
    {who:'idris',face:'think',say:'Long ago, sailors spent months at sea with no fresh fruit. Many got an illness called scurvy, from too little vitamin C.'},
    {who:'idris',face:'think',say:'Too little vitamin D can make growing bones soft. That is called rickets. We get vitamin D from sunlight on our skin, and from foods such as eggs and oily fish.'},
    {who:'idris',face:'happy',say:'Two more helpers. Fibre is the tough part of plants, and it keeps food moving through us. And water: every part of the body needs it.'},
    {who:'rafi',face:'cheer',say:'Ready! Rule 1 of the charter: SAMOSAS.'},
    {who:'inaya',face:'smug',say:'No.'},
    {who:'idris',face:'happy',say:'Many foods do more than one job. Daal has protein, carbohydrate and fibre. Eating a mix, in the right amounts, is called a {{balanced-diet}}.'},
    {who:'kachu',face:'worry',say:'Dandelions... are not... a mix?'},
    {who:'idris',face:'happy',say:'A tortoise can eat dandelions, Kachu. But you need a mix of leafy plants too. Here: clover, dandelions and some dark leafy greens.'},
    {who:'narrator',say:'Kachu looks into her bowl for eleven whole minutes. Then she takes one very large bite.'},
    {who:'idris',face:'worry',say:'My tea has gone cold. I was reading the back of a lentil packet. It was a very good packet.'},
    {who:'shabnam',face:'happy',radio:true,say:'Well done, Hawks! So line 1 of the charter is: "Eat breakfast: a mix of foods."'},
    {who:'inaya',face:'smug',say:'Eating a mix of foods, with fruit, vegetables and water, gives the body what it needs.'}
  ],
  why:[
    {q:'But WHY does food matter before a match?',a:'Running uses a lot of energy. The body gets it from food, so a player who has eaten well has more energy left for the second half.'},
    {q:'But WHY do we need any fat at all?',a:'Fat stores energy for later and helps to keep the body warm. It also helps the body to take in some vitamins.'},
    {q:'So must I stop eating samosas?',a:'Not at all. Samosas are a sometimes food. They bring lots of energy but not many vitamins, so give them some company on the plate.'}
  ],
  turn:[
    {type:'teach',c:'diet-balance',q:'Kachu says: "Water is not food. So a Hawk can leave it out." What do you tell her?',opts:[{t:'Right: a balanced diet is just about the food',m:'diet-waterno'},'No: every part of the body needs water to work',{t:'Right, if the Hawk has plenty of rice instead',m:'diet-waterno'}],a:1,hint:'What did Dr Idris say about water and the body?',why:'Water is not food, but every part of the body needs it. A balanced diet has water in it too.'},
    {type:'fill',c:'diet-groups',q:'Daal, eggs and chicken are rich in ___, which helps us grow and mend.',bank:[{t:'carbohydrate',m:'diet-carbgrow'},'protein','vitamin C'],a:'protein',hint:'One of these is for energy, like the starch in rice. Which one is for growing?',why:'Protein is the part of food the body uses to grow and to mend itself.',uses:['protein']},
    {c:'diet-groups',q:'Tomorrow there is a long run. Which food is richest in carbohydrate, for energy?',opts:['A bowl of rice',{t:'A boiled egg',m:'diet-proteinquick'},'A glass of water'],a:0,hint:'Foods full of starch are rich in carbohydrate.',why:'Rice is mostly starch, a carbohydrate, so it brings lots of energy. An egg is richer in protein.'},
    {c:'diet-groups',q:'Which of these would you pick to get plenty of vitamin C?',opts:[{t:'A big cup of milk',m:'diet-milkvitc'},'A spoon of cooking oil','A fresh, juicy orange'],a:2,hint:'What did the sailors have too little of?',why:'Oranges are known for their vitamin C. Milk is known for its calcium.'},
    {c:'diet-groups',q:'Too little vitamin D can make growing bones soft. What is this illness called?',opts:[{t:'Scurvy',m:'diet-scurvyd'},'Rickets','A cold'],a:1,hint:'The sailors with no fruit had the other one.',why:'Too little vitamin D can cause rickets. Too little vitamin C can cause scurvy.'},
    {type:'num',hard:true,c:'diet-balance',q:'There are 11 Hawks in the team. 6 of them had no breakfast last Friday. How many did have breakfast?',a:5,unit:'Hawks',min:0,max:11,step:1,hint:'Take the 6 away from the 11.',why:'11 - 6 = 5 Hawks had breakfast.'},
    {transfer:true,c:'diet-balance',q:'You are packing a picnic for a day of walking in the hills. Which basket has the best mix?',opts:[{t:'Fruit and salad only, with no fat in it at all',m:'diet-fatnone'},{t:'Four packets of crisps and a big fizzy drink',m:'diet-onefood'},'Roti, daal, boiled eggs, carrots and water'],a:2,hint:'Look for energy, growing, vitamins and water.',why:'Roti brings energy, daal and eggs bring protein, carrots bring vitamins and fibre, and there is water too.'}
  ],
  more:[
    {c:'diet-groups',q:'Yoghurt is made from milk. What is it best known for?',opts:['Calcium, for strong bones and teeth',{t:'Vitamin C, for helping cuts to heal',m:'diet-milkvitc'},'Starch, for energy to run and play'],a:0,why:'Milk and yoghurt are rich in calcium, a mineral that helps to build bones and teeth. For vitamin C, fresh fruit is a better choice.'},
    {type:'fill',c:'diet-groups',q:'Bread, pasta and potatoes give us energy, because they are rich in ___.',bank:[{t:'protein',m:'diet-proteinquick'},'calcium','carbohydrate'],a:'carbohydrate',why:'Bread, pasta and potatoes are full of starch. Starch is a carbohydrate, and the body uses it for energy.'},
    {c:'diet-balance',q:'A boy eats plain pasta at every meal, every day. What is the trouble with that?',opts:[{t:'There is no trouble, as pasta fills him up well',m:'diet-onefood'},'He gets energy, but too little of other things',{t:'Pasta can have oil on it, and we need no fat',m:'diet-fatnone'}],a:1,why:'Pasta brings energy. But he is missing the protein, vitamins and minerals that other foods bring.'},
    {c:'diet-balance',q:'It is a hot day and a runner has eaten a good lunch. What else does her body need?',opts:[{t:'Nothing: a good lunch is enough for a day',m:'diet-waterno'},'A second lunch, exactly like the first one','Plenty of water, before and after her run'],a:2,why:'A body loses water when it is hot and when it runs. Drinking puts the water back.'}
  ],
  recall:[
    {c:'photo-food',q:'Children eat lunch. An apple tree has no mouth. How does the tree get its food?',opts:[{t:'It eats the soil through its roots',m:'photo-soil'},'Its leaves make food, using light',{t:'It eats the sunlight as it comes down',m:'photo-sunfood'}],a:1,hint:'What do green leaves do with light, water and carbon dioxide?',why:'Leaves use light to turn carbon dioxide and water into sugar. Animals and people cannot do that, so they must eat.'},
    {c:'alive-signs',q:'Living things show seven signs of life. A robot cleaner rolls round a room, but it never feeds or grows. Is it alive?',opts:['No: it is missing most of the signs',{t:'Yes: it moves about all by itself',m:'alive-moves'},{t:'Yes: showing one sign of life is enough',m:'alive-onesign'}],a:0,hint:'Moving is one sign. Where are the others?',why:'The robot moves, but it cannot feed, grow or do the other signs of life. It is not alive.'},
    {c:'gene-variation',q:'Genes are the recipe a living thing carries. What decides how tall a mango tree grows?',opts:[{t:'Its genes and nothing else',m:'gene-onlygenes'},{t:'Just the water and the sun',m:'gene-onlylife'},'Its genes, and sun and water'],a:2,hint:'Think of a tall kind of tree in poor, dry soil.',why:'Genes set part of the plan. Sun, water and good soil decide how well the tree can follow it.'}
  ],
  gadget:{id:'lunchbox',name:'Lunchbox',line:'A lunchbox with a little of everything: a Hawk’s secret weapon.'},
  next:{beats:[
    {who:'shabnam',face:'think',scene:'kitchen',radio:true,say:'One more thing. Last Friday, some Hawks ate a big lunch ten minutes before kick-off. They were puffed out again.'},
    {who:'rafi',face:'wow',say:'Wait, wait, wait. Where does food GO after you swallow it?'},
    {who:'idris',face:'happy',say:'Tomorrow, we will follow one bite of roti.'},
    {who:'rafi',face:'cheer',say:'I volunteer to look after the roti.'}
  ],teaser:'The Long Food Tunnel'}
});
})();
