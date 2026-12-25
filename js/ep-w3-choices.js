/* Biology, World 3 "The Amazing Body", chapter 8: Choices That Matter (10+). Toy: sort. SOLVES "The Case of the Puffed-Out Team": leaves burned by the
   pitch every Friday at noon sent smoke into the changing room and over the pitch. Charter line 8: "Keep smoke away from the pitch."
   Rules: medicines come from a grown-up, exactly as the doctor or the label says; no illegal drug is named; no character smokes; the Family
   standard's list of things never mentioned applies. Dr Idris has the cold, so nobody who is ill plays in the match. */
(function(){
PL.word({id:'drug',w:'drug',say:'DRUG',room:'3.8',mean:'Anything taken into the body that changes how the body works. Medicines are drugs too.',ex:'A cough medicine is a drug, so a grown-up measures it.',root:'Perhaps from an old Dutch word for "dry", as many medicines were once dried plants.',formal:'A drug is any substance taken into the body that modifies or affects chemical reactions in the body.'});
PL.word({id:'antibiotic',w:'antibiotic',say:'an-tee-by-OT-ik',room:'3.8',mean:'A medicine that kills bacteria or stops them growing. It does not work on viruses.',ex:'The doctor gave an antibiotic for the infected cut.',root:'From two Greek words: anti, against, and bios, life.',formal:'Antibiotics are drugs used to treat bacterial infections. They do not affect viruses.'});
PL.word({id:'virus',w:'virus',say:'VY-rus',room:'3.8',mean:'A kind of germ, much smaller than most bacteria. It is not a cell. Colds, flu and measles are caused by viruses.',ex:'A cold is caused by a virus, so antibiotics do not help.',root:'From a Latin word, virus, which means slime or poison.',formal:'A virus is a pathogen that is not made of cells. It has genetic material inside a protein coat.'});

NEXT.concept({id:'drug-medicine',name:'Medicines, used the right way',world:'w3',room:'3.8',sum:'A drug is anything taken in that changes how the body works, so medicines are drugs. They help when a grown-up gives them exactly as the doctor or the label says. Smoke of any kind harms the lungs and heart.',dinner:'What three things should a medicine label tell you?',home:'Ask a grown-up to show you an empty medicine box. Find who it is for, how much and how often. Leave real medicines to grown-ups.'});
NEXT.concept({id:'drug-antibiotic',name:'Antibiotics: bacteria, not viruses',world:'w3',room:'3.8',sum:'Antibiotics kill bacteria. They do not work on viruses, which cause colds and flu. Some bacteria are resistant, so antibiotics are kept for when a doctor says they are needed.',dinner:'Why would a doctor not give an antibiotic for a cold?',home:'With a grown-up, make a poster for the kitchen: "Got a cold? Rest, drinks and time." Draw somebody sneezing into an elbow.'});

NEXT.misc({id:'drug-medicinenot',c:'drug-medicine',kid:'A drug is anything that changes how the body works. So medicines are drugs too, and very useful ones.',parent:'Your child may think the word drug means only something bad.',talk:'Ask: what does a cough medicine change in the body? So is it a drug?'});
NEXT.misc({id:'drug-antibioticcold',c:'drug-antibiotic',kid:'Colds and flu are caused by viruses. Antibiotics work on bacteria, so they cannot help with a cold.',parent:'Your child may think antibiotics kill every kind of germ. Many adults think so too.',talk:'Ask: what causes a cold? What do antibiotics kill?'});
NEXT.misc({id:'drug-sharemedicine',c:'drug-medicine',kid:'Each medicine is chosen for one person. What helps your friend might harm you.',parent:'Your child may think it is kind to share medicine.',talk:'Ask: why does a medicine label have one person’s name on it?'});
NEXT.misc({id:'drug-sweets',c:'drug-medicine',kid:'Some tablets look just like sweets. If you find any, do not touch them, and tell a grown-up straight away.',parent:'Your child may not know that tablets can look like sweets.',talk:'Ask: what would you do if you found something like a sweet on the floor or on a table?'});
NEXT.misc({id:'drug-viruscell',c:'drug-antibiotic',kid:'It is easy to think a virus is a tiny kind of bacteria. Bacteria are living cells, but a virus is not a cell at all.',parent:'Your child may think viruses and bacteria are the same thing in two sizes.',talk:'Ask: which one is a whole living cell? Which one can antibiotics kill?'});
NEXT.misc({id:'drug-smokeharmless',c:'drug-medicine',kid:'Smoke spreads out, but plenty of it still gets into the lungs of people nearby. It does harm, indoors and outdoors.',parent:'Your child may think smoke just blows away and does no harm.',talk:'Ask: what did the smoke do to the Hawks, even out on the pitch?'});
NEXT.misc({id:'drug-morebetter',c:'drug-medicine',kid:'Twice as much is not twice as good. Too much of a medicine can make somebody very ill.',parent:'Your child may think more medicine works better or faster.',talk:'Ask: why does the label say how much to take, and how often?'});

NEXT.episode({
  id:'w3-choices',title:'Choices That Matter',world:'w3',room:'3.8',age:'10+',
  concepts:['drug-medicine','drug-antibiotic'],words:['drug','antibiotic','virus'],
  scene:'clinic',guest:'shabnam',
  hook:[
    {who:'narrator',say:'Friday morning. Match day! Dr Idris sits by the clinic window with a blanket, a large hanky and a cup of tea. For once, the tea is still warm.'},
    {who:'idris',face:'worry',say:'Atchoo! It is just a cold. Please stay over there, children. I do not want to give it to the goalkeeper.'},
    {who:'rafi',face:'worry',say:'But the match is at four, and we need our kit man! Nurse Shabnam, give him the strongest thing you have!'},
    {who:'shabnam',face:'smug',holds:{shabnam:'medicine-label'},say:'Slow down, Hawk. First, look at this big label. Who is it for? How much? How often? A grown-up reads that with you, every single time.'},
    {who:'inaya',face:'think',say:'This one says "antibiotic". That is the kind that kills germs, isn’t it?'},
    {who:'kachu',face:'happy',say:'Kachu... brought... a leaf. For nose.'},
    {who:'idris',face:'happy',say:'How kind, Kachu. It is a very soft leaf.'},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'So will an antibiotic fix a cold? And it is Friday again. I have drawn arrows for the wind, in case that smoke comes back.'}
  ],
  predict:{q:'Will an antibiotic get rid of Dr Idris’s cold?',c:'drug-antibiotic',truth:'no',opts:[
    {k:'no',label:'No: a cold is caused by a virus',icon:'<svg viewBox="0 0 100 100"><g stroke="#8a4a9a" stroke-width="5" stroke-linecap="round"><path d="M50 14 V26 M50 74 V86 M14 50 H26 M74 50 H86 M25 25 L33 33 M67 67 L75 75 M75 25 L67 33 M33 67 L25 75"/></g><circle cx="50" cy="50" r="24" fill="#c9a3d8" stroke="#8a4a9a" stroke-width="4"/><circle cx="42" cy="46" r="3.4" fill="#2b1d16"/><circle cx="58" cy="46" r="3.4" fill="#2b1d16"/><path d="M42 58 Q50 64 58 58" fill="none" stroke="#2b1d16" stroke-width="3" stroke-linecap="round"/></svg>'},
    {k:'yes',label:'Yes: it kills every kind of germ',icon:'<svg viewBox="0 0 100 100"><rect x="30" y="34" width="40" height="54" rx="8" fill="#e8f0f4" stroke="#6b8a9a" stroke-width="4"/><rect x="34" y="18" width="32" height="16" rx="4" fill="#6b8a9a"/><rect x="36" y="50" width="28" height="22" fill="#fff" stroke="#b9c9d2" stroke-width="2"/><path d="M50 54 V68 M43 61 H57" stroke="#3a9a5a" stroke-width="5" stroke-linecap="round"/></svg>',m:'drug-antibioticcold'}]},
  toyTip:'Tap an illness, then tap the kind of germ that causes it. A wrong box sends it back with a clue.',
  toy:{type:'sort',prompt:'Which kind of germ causes each illness?',
    bins:[{id:'bact',label:'Bacteria'},{id:'vir',label:'A virus'}],
    items:[
      {t:'Common cold',bin:'vir',hint:'Many different viruses can cause a cold.',m:'drug-antibioticcold'},
      {t:'Infected cut',bin:'bact',hint:'Bacteria got into the cut. An antibiotic can help.'},
      {t:'Measles',bin:'vir',hint:'It is caused by a virus. There is a vaccine for it.'},
      {t:'Cholera',bin:'bact',hint:'Cholera bacteria spread in dirty water.'},
      {t:'Flu',bin:'vir',hint:'It is caused by a virus, so antibiotics do not help.',m:'drug-antibioticcold'},
      {t:'Strep throat',bin:'bact',hint:'It is named after its bacteria: strep is short for Streptococcus.'},
      {t:'Mumps',bin:'vir',hint:'It is caused by a virus, and there is a vaccine for it.',m:'drug-viruscell'},
      {t:'TB in the lungs',bin:'bact',hint:'TB is short for tuberculosis. It is caused by bacteria. It is treated with special antibiotics.'}
    ]},
  reveal:[
    {who:'shabnam',face:'happy',scene:'clinic',say:function(E){return E.pred==='yes'?'You said yes, it kills every kind of germ. Lots of grown-ups think so too. But antibiotics work on bacteria, and a cold is caused by a virus.':'You said no, a cold is caused by a virus. Well spotted, Hawk! Antibiotics work on bacteria, not on viruses.';}},
    {who:'shabnam',face:'think',say:'A {{drug}} is anything taken into the body that changes how the body works. So a medicine is a kind of drug, and a helpful one when it is used the right way.'},
    {who:'shabnam',face:'happy',say:'An {{antibiotic}} is a medicine that kills bacteria. One of the first was penicillin. In 1928, Alexander Fleming noticed that a mould was making it.'},
    {who:'inaya',face:'smug',say:'A mould is a fungus, if you please.'},
    {who:'shabnam',face:'think',say:'A cold is caused by a {{virus}}. It is not a cell at all, so antibiotics cannot kill it. The body beats a cold by itself, with rest and plenty of drinks. That often takes a week or two.'},
    {who:'idris',face:'think',say:'And if people use antibiotics when they do not need them, more kinds of bacteria become resistant. That means the medicine no longer kills them.'},
    {who:'shabnam',face:'think',say:'Now the big rule. Medicine comes from a grown-up who looks after you, exactly as the doctor or the label says. Never somebody else’s. And never something you find that looks like a sweet.'},
    {who:'narrator',scene:'pitch',sky:'smoke',say:'At noon, Inaya and Rafi carry the bottles to the pitch, and the others follow. Inaya stops. By the fence, the old heap of leaves is burning. A long grey ribbon of smoke is drifting across.'},
    {who:'inaya',face:'wow',holds:{inaya:'sketchbook'},sky:'smoke',say:'My wind arrows! It goes straight in at the changing room window, and then over the pitch. Every Friday, on match day!'},
    {who:'shabnam',face:'worry',sky:'smoke',say:'Stand well back, Hawks! Any kind of smoke harms the lungs and the heart: from a bonfire, from rubbish or from a cigarette. Less oxygen gets into the blood. No wonder my Hawks could not keep running!'},
    {who:'idris',face:'worry',sky:'smoke',say:'Oh dear. That was me. Years ago, I asked for the leaves to be burned on Fridays at noon. Then I forgot all about it. I am so sorry, Hawks. And leaves.'},
    {who:'narrator',say:'He makes one quick phone call. A gardener puts out the fire with a hose. By four o’clock, the air is as clear as glass.'},
    {who:'narrator',say:'The second half begins, and the Hawks are still running. A hard shot flies at Rafi. This time, his hands are not late.'},
    {who:'rafi',face:'cheer',say:'SAVED IT! Eyes, brain, HANDS! And breakfast! And sleep!'},
    {who:'narrator',say:'In the very last minute, Inaya kicks the ball into the corner of the net. Hillside Hawks 2, Valley Kites 1. PEEEEEP!'},
    {who:'kachu',face:'wow',say:'Kachu... missed... it?'},
    {who:'shabnam',face:'cheer',say:'Line 8, the last one: "Keep smoke away from the pitch." The Healthy Team Charter is finished!'},
    {who:'shabnam',face:'smug',say:'Medicines help when a grown-up gives them the right way. Antibiotics do not work on colds, and smoke hurts our lungs.'}
  ],
  why:[
    {q:'But WHY do antibiotics not work on viruses?',a:'Antibiotics attack parts that bacteria have, such as their cell walls. A virus is not a cell, so it does not have those parts.'},
    {q:'But WHY can I not take somebody else’s medicine?',a:'A medicine is chosen for one person: for their illness, their size and their age. The wrong one, or too much, can do a lot of harm.'},
    {q:'Is there a drug in tea?',a:'Yes! Tea has caffeine in it, which can make people feel more awake. It changes how the body works, so scientists call it a drug. Dr Idris hardly gets any: his tea goes cold first.'}
  ],
  turn:[
    {type:'teach',c:'drug-antibiotic',q:'Kachu says: "A cold needs rest, drinks and time." Rafi says: "No, it needs an antibiotic!" Who is right?',opts:[{t:'Rafi: an antibiotic kills every kind of germ',m:'drug-antibioticcold'},'Kachu: antibiotics do not work on a virus',{t:'Rafi, if you take twice as much of it',m:'drug-morebetter'}],a:1,hint:'What kind of germ causes a cold?',why:'Kachu is right. A cold is caused by a virus, and antibiotics work on bacteria. The body beats a cold with rest, drinks and time.'},
    {type:'fill',c:'drug-antibiotic',q:'Antibiotics kill ___, but they do not work on viruses.',bank:['bacteria',{t:'all germs',m:'drug-antibioticcold'},'colds'],a:'bacteria',hint:'These germs are living cells.',why:'Antibiotics work on bacteria. Viruses are not cells, so antibiotics cannot kill them.',uses:['antibiotic']},
    {c:'drug-medicine',q:'Your friend had a cough just like yours. She offers you what is left of her medicine. What do you do?',opts:[{t:'Take a little, as it is the same cough',m:'drug-sharemedicine'},{t:'Take double, to get better by tomorrow',m:'drug-morebetter'},'Say no, and tell a grown-up at home'],a:2,hint:'Whose name is on the label?',why:'Her medicine was chosen for her. A grown-up can find out what is right for you.'},
    {c:'drug-medicine',q:'Is a cough medicine a drug?',opts:['Yes: it changes how the body works',{t:'No: a drug is always a harmful thing',m:'drug-medicinenot'},'No: it is a sort of sweet syrup'],a:0,hint:'What does the word drug mean in science?',why:'A drug is anything taken in that changes how the body works. So medicines are drugs, and they help when they are used the right way.'},
    {c:'drug-medicine',q:'Rubbish is burning next to a playground. What does the smoke do to the children there?',opts:[{t:'Nothing, as it blows away in the open air',m:'drug-smokeharmless'},'It harms their lungs, so less oxygen gets in',{t:'Nothing, as it is not from a cigarette',m:'drug-smokeharmless'}],a:1,hint:'What happened to the Hawks on Fridays?',why:'Smoke of any kind harms the lungs, outdoors as well. Less oxygen gets into the blood, and people cough and tire.'},
    {hard:true,c:'drug-antibiotic',q:'Scientists sort living things into kingdoms. Why is a virus in none of them?',opts:[{t:'It is a kind of bacteria, so it is there already',m:'drug-viruscell'},'It lives in the sea, where nobody has found it','It is not a cell, so it does not fit any kingdom'],a:2,hint:'What are all the living things in the kingdoms built from?',why:'Every living thing in the kingdoms is built from cells. A virus is not a cell, so it is left out.'},
    {transfer:true,c:'drug-medicine',q:'At a wedding, you see some shiny round tablets on a table. They look like sweets. What do you do?',opts:['Leave them there and tell a grown-up',{t:'Try one, to find out if it is sweet',m:'drug-sweets'},{t:'Share them out with all of your cousins',m:'drug-sharemedicine'}],a:0,hint:'How could you tell a tablet from a sweet? Could you be sure?',why:'Some medicines look just like sweets, and they can make a child very ill. Do not touch them, and tell a grown-up straight away.'}
  ],
  more:[
    {c:'drug-medicine',q:'A label says "one spoon, twice a day". Somebody wants to get better sooner. What is right?',opts:[{t:'Four spoons at once, to get it over with',m:'drug-morebetter'},'A grown-up gives one spoon, twice a day',{t:'One spoon each, for the whole family',m:'drug-sharemedicine'}],a:1,why:'The label tells the grown-up how much and how often. More than that can do harm, and it is meant for one person.'},
    {c:'drug-medicine',q:'A family wants to have a picnic near a big bonfire. Where should they sit?',opts:['Far from the smoke, in clean air',{t:'Close by: smoke is safe outdoors',m:'drug-smokeharmless'},{t:'In the smoke: it keeps you warm',m:'drug-smokeharmless'}],a:0,why:'Smoke harms the lungs outdoors as well. Clean air is best, so sit where the wind does not bring the smoke.'},
    {c:'drug-antibiotic',q:'Which of these might a doctor treat with an antibiotic?',opts:[{t:'Flu, which is caused by a virus',m:'drug-antibioticcold'},{t:'A cold, with a runny, red nose',m:'drug-antibioticcold'},'A cut with bacteria growing in it'],a:2,why:'Antibiotics kill bacteria, so one can help with an infected cut. Colds and flu are caused by viruses.'},
    {type:'fill',c:'drug-antibiotic',q:'Chickenpox is caused by a ___, so an antibiotic does not cure it.',bank:[{t:'bacterium',m:'drug-viruscell'},'virus','chicken'],a:'virus',why:'Chickenpox is caused by a virus. Antibiotics work on bacteria.'}
  ],
  recall:[
    {c:'germ-defence',q:'A vaccine can have weakened or dead germs in it, or harmless bits of them. What does it do?',opts:['It teaches white blood cells about the germ',{t:'It gives people the illness, but a small one',m:'germ-vaccinesick'},'It washes germs off, a bit like a good soap'],a:0,hint:'Think of a practice match.',why:'White blood cells practise on the vaccine. Then they can fight the real germ quickly.'},
    {c:'germ-spread',q:'Two cousins share one spoon and one bowl of ice cream. One of them has a germ, but feels fine. What could happen?',opts:[{t:'Nothing, as he does not feel ill at all',m:'germ-sharebottle'},'The germ could get to his cousin on the spoon',{t:'They will see the germ and wipe it off',m:'germ-seeable'}],a:1,hint:'Can people pass on a germ before they feel ill?',why:'Germs can travel on shared things, even from a person who feels well. A spoon each is better.'},
    {c:'nerve-reflex',q:'Dust blows at your face, and your eyes shut by themselves. Why is that useful?',opts:[{t:'It gives the brain time to choose',m:'nerve-reflexthink'},'It lets the eyes have a very short nap','It is quick, so it keeps eyes safe'],a:2,hint:'What is left out of a reflex, to make it quick?',why:'Blinking is a reflex. It happens before you think, so it protects your eyes in time.'},
    {c:'digest-journey',q:'You have eaten a mango, and your stomach has churned it up. Which part of the food tunnel does it go to next?',opts:[{t:'The large intestine, short and wide',m:'digest-wrongorder'},{t:'The oesophagus, down from the mouth',m:'digest-wrongorder'},'The small intestine, long and thin'],a:2,hint:'Most of the tiny bits pass into the blood in this part.',why:'After the stomach comes the small intestine, where most of the food goes into the blood. The large intestine comes after that.'}
  ],
  gadget:{id:'medicine-label',name:'Medicine Label',line:'Who is it for? How much? How often? A grown-up reads it with you.'},
  next:{beats:[
    {who:'shabnam',face:'cheer',scene:'glasshouse',holds:{shabnam:'football'},say:'The charter is on the wall, all eight lines of it. Case closed, Hawks!'},
    {who:'rafi',face:'smug',say:'There is still room at the bottom for Rule 9.'},
    {who:'idris',face:'think',say:'No more bonfires. The leaves can go to the compost yard. I wonder... what happens to dead leaves when nobody burns them?'},
    {who:'inaya',face:'smug',say:'Riddle time! I hoot at night, but not tonight. My tree is bare. I am not there.'},
    {who:'rafi',face:'cheer',say:'An owl! ...Wait. Why is it not there?'}
  ],teaser:'The Case of the Missing Owls',to:'w4-chains'}
});
})();
