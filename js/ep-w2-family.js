/* Biology, World 2 "Wings and Seeds", chapter 5: Same Family, Not the Same (10+). Toy: sort. SOLVES "The Case of the Empty Branches": Row 1 is five
   grafts of an early-flowering tree, so it flowered in the cold week (8 to 14 March) when the bees stayed in. Row 2 flowered 22 to 28 March.
   Family standard: genes are "a recipe, passed down in a family". The app never says or hints how. */
(function(){
PL.word({id:'variation',w:'variation',say:'vair-ee-AY-shun',room:'2.5',mean:'The differences between living things of one kind, such as the coat colours of cats.',ex:'There is a lot of variation in the shapes of mango leaves on one farm.',root:'From a Latin word, variare, which means to change.',formal:'Variation is the differences between individuals of the same species.'});
PL.word({id:'inherited',w:'inherited',say:'in-HEH-rih-tid',room:'2.5',mean:'Passed down in a family through genes, like natural eye colour.',ex:'Flowering early is an inherited feature of the Old Wall Tree.',root:'From an old French word, enheriter. It goes back to a Latin word for making someone an heir: a person who is given what a family passes on.',formal:'An inherited feature is one that is passed from one generation to the next by genes.'});
PL.word({id:'gene',w:'gene',say:'JEEN',room:'2.5',mean:'One instruction in a living thing’s recipe. Genes are passed down in families.',ex:'A pea plant has a gene for the colour of its flowers.',root:'Made up in 1909 by Wilhelm Johannsen, a plant scientist from Denmark. It goes back to a Greek word, genos, which means a family or a kind.',formal:'A gene is a length of DNA that codes for a protein.'});

NEXT.concept({id:'gene-variation',name:'Same kind, not the same',world:'w2',room:'2.5',sum:'Living things of one kind are not all the same: that is variation. Some differences come from genes, some from life, and some from both, such as height.',dinner:'Think of a feature that comes from genes, one that comes from life, and one that comes from both.',home:'With a grown-up, take ten dry chickpeas from one packet. Each one is a seed, a living thing of its own. Line them up by size. Are any two quite the same?'});
NEXT.concept({id:'gene-recipe',name:'Genes: a recipe passed down',world:'w2',room:'2.5',sum:'Genes are instructions inside living cells, like a recipe. They are passed down in a family, and each young one gets its own mix. A graft is a copy, with the same genes as its tree.',dinner:'Why are kittens from one family a bit alike and a bit different? Why are five grafts of one tree the same?',home:'With a grown-up, look at a cat with her kittens, or at a herd of goats. Stay at a distance, or use a picture. Find one thing they share and one thing that is different.'});

NEXT.misc({id:'gene-copyparent',c:'gene-recipe',kid:'Think of four kittens from one family. Each is a little different, because each one has its own mix of genes.',parent:'Your child may think young animals are exact copies of a parent.',talk:'Ask: do all the kittens in one family look the same? What is alike, and what is not?'});
NEXT.misc({id:'gene-scarinherit',c:'gene-variation',kid:'A scar comes from a fall or a scratch. It is not in the genes, so it is not passed down.',parent:'Your child may think marks from an injury are passed down in a family.',talk:'Ask: if a cat has a torn ear from a fight, will its kittens have torn ears?'});
NEXT.misc({id:'gene-languagegene',c:'gene-variation',kid:'Children learn the language they hear around them. No language is written in the genes.',parent:'Your child may think a language runs in the family like eye colour.',talk:'Ask: if a baby from Lahore grew up in Japan, which language would she hear every day?'});
NEXT.misc({id:'gene-onlygenes',c:'gene-variation',kid:'Genes are only part of the story. Food, sleep, sun and water change how big a living thing grows.',parent:'Your child may think genes decide everything.',talk:'Ask: plant two seeds from one packet, one in sun and one in deep shade. Will they grow the same?'});
NEXT.misc({id:'gene-onlylife',c:'gene-variation',kid:'It is easy to think food and sun decide everything. Genes set part of the plan too.',parent:'Your child may think genes have no part in how a living thing turns out.',talk:'Ask: can lots of water and sun make a daisy as tall as a sunflower? Why not?'});
NEXT.misc({id:'gene-learned',c:'gene-recipe',kid:'Nobody learns an eye colour, and a tree does not learn when to flower. Features like these depend on genes.',parent:'Your child may think features such as coat colour are chosen, copied or learned.',talk:'Ask: could a kitten decide to be ginger? What decides its colour?'});
NEXT.misc({id:'gene-graftdiff',c:'gene-recipe',kid:'A graft is a piece of one tree, so it carries the same recipe as that tree.',parent:'Your child may think each graft has its own different genes.',talk:'Ask: if you cut five twigs from one tree, how many different recipes do you have?'});

NEXT.episode({
  id:'w2-family',title:'Same Family, Not the Same',world:'w2',room:'2.5',age:'10+',
  concepts:['gene-variation','gene-recipe'],words:['variation','inherited','gene'],
  scene:'orchard',guest:'yusuf',
  hook:[
    {who:'narrator',say:'In the orchard, a patched cat dozes in the sun. Four kittens climb all over her: one ginger, one black, one striped and one patched like her.'},
    {who:'yusuf',face:'happy',say:'Salaam. I am back, and I have brought my blossom notes. But first, meet my helpers. They help by sitting on my hat.'},
    {who:'rafi',face:'wow',say:'I caught something! In my net! For the first time ever! It is... purring. All right, kitten. Out you go.'},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'I am sketching them. One family, four different coats. But Row 1 is the other way round. Five trees, and all five do exactly the same thing.'},
    {who:'kachu',face:'worry',say:'Kachu’s cousins... are they... exactly Kachu?'},
    {who:'idris',face:'think',say:'Good question. Some features come from your genes: instructions inside you, passed down in your family. Others come from your life, from what happens to you.'},
    {who:'rafi',face:'smug',say:'Jeans? I have two pairs of those. One has a jam stain.'},
    {who:'inaya',face:'smug',say:'Genes, Rafi. With a G. So here is the real question: where does each of our features come from?'}
  ],
  predict:{q:'In the next village, another cat has four kittens too. How will they look next to each other?',c:'gene-recipe',truth:'mix',opts:[
    {k:'mix',label:'A bit alike, a bit different',icon:'<svg viewBox="0 0 100 100"><g stroke="#2b1d16" stroke-width="2"><path d="M12 34 L16 16 L26 27 H36 L46 16 L48 34 Q50 58 30 58 Q10 58 12 34Z" fill="#f0a04a"/><path d="M54 62 L58 44 L68 55 H78 L88 44 L90 62 Q92 86 72 86 Q52 86 54 62Z" fill="#4a4a52"/></g><g fill="#2b1d16"><circle cx="24" cy="39" r="2.6"/><circle cx="37" cy="39" r="2.6"/></g><g fill="#ffd166"><circle cx="66" cy="67" r="2.6"/><circle cx="79" cy="67" r="2.6"/></g></svg>'},
    {k:'same',label:'Exactly the same',icon:'<svg viewBox="0 0 100 100"><g stroke="#2b1d16" stroke-width="2" fill="#f0a04a"><path d="M12 34 L16 16 L26 27 H36 L46 16 L48 34 Q50 58 30 58 Q10 58 12 34Z"/><path d="M54 62 L58 44 L68 55 H78 L88 44 L90 62 Q92 86 72 86 Q52 86 54 62Z"/></g><g fill="#2b1d16"><circle cx="24" cy="39" r="2.6"/><circle cx="37" cy="39" r="2.6"/><circle cx="66" cy="67" r="2.6"/><circle cx="79" cy="67" r="2.6"/></g></svg>',m:'gene-copyparent'}]},
  toyTip:'Tap a feature, then tap where it comes from. A wrong box sends it back with a clue.',
  toy:{type:'sort',prompt:'Where does each feature come from?',
    bins:[{id:'genes',label:'From genes'},{id:'life',label:'From life'},{id:'both',label:'From both'}],
    items:[
      {t:'The language you speak',bin:'life',hint:'You learned it from the people around you.',m:'gene-languagegene'},
      {t:'Natural eye colour',bin:'genes',hint:'It is passed down in the family. Nobody learns it.',m:'gene-learned'},
      {t:'How tall you grow',bin:'both',hint:'Genes play a part, and so do food and sleep.',m:'gene-onlygenes'},
      {t:'A scar on a knee',bin:'life',hint:'It came from a fall, not from genes.',m:'gene-scarinherit'},
      {t:'Blood group',bin:'genes',hint:'A, B, AB or O. It is passed down, and it does not change as you grow.',m:'gene-onlylife'},
      {t:'How big a tree grows',bin:'both',hint:'Its genes matter. So do sun, soil and water.',m:'gene-onlylife'},
      {t:'A new haircut',bin:'life',hint:'Scissors did that!'},
      {t:'A pea plant’s flower colour',bin:'genes',hint:'Purple or white: it is in the plant’s recipe.',m:'gene-onlylife'}
    ]},
  reveal:[
    {who:'inaya',face:'happy',scene:'orchard',say:function(E){return E.pred==='same'?'You said exactly the same. But look at our four! One ginger, one black, one striped, one patched. Kittens of one family are alike in many ways, and different in others.':'You said a bit alike, a bit different. Yes! Look at our four. They have the same whiskers and the same wobble, but four different coats.';}},
    {who:'idris',face:'happy',say:'The differences between living things of one kind are called {{variation}}. Four kittens, one kind of animal, four coats.'},
    {who:'idris',face:'think',say:'A {{gene}} is one instruction in a living thing’s recipe. The recipe is stored in something called DNA. Most of it is in the nucleus, the control room of a {{cell}}.'},
    {who:'idris',face:'happy',say:'A feature passed down in a family through genes is {{inherited}}. Each kitten has its own mix of the family’s genes. A new mix, so a new coat.'},
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},say:'A scar, a haircut and a language are not in the genes. Those come from life.'},
    {who:'yusuf',face:'think',say:'And some features come from both. A tree may have genes for growing tall. In poor, dry soil it may still stay small.'},
    {who:'inaya',face:'think',say:'People can be any height, from short to tall. But there are just four main blood groups: A, B, AB and O.'},
    {who:'kachu',face:'worry',say:'So cousins... are not... Kachu?'},
    {who:'idris',face:'happy',say:'They are a little like you, Kachu, but not the same. There is only one Kachu.'},
    {who:'kachu',face:'smug',say:'Good. One... is... plenty.'},
    {who:'yusuf',face:'happy',say:'My family has used this for a long time. Year after year, they saved seeds from the best apricots, the big, sweet ones. So our apricots today are bigger and less sour than the wild ones.'},
    {who:'rafi',face:'cheer',say:'So your family chose the yummy genes! Thank you, Baba Yusuf’s family!'},
    {who:'inaya',face:'wow',holds:{inaya:'sketchbook'},say:'Wait. The grafts! Each tree in Row 1 grew from a twig of the Old Wall Tree, joined onto roots. So all their branches have the same genes. What do your blossom notes say?'},
    {who:'yusuf',face:'think',say:'"Row 1 flowered 8 to 14 March. Row 2 flowered 22 to 28 March."'},
    {who:'rafi',face:'wow',say:'8 to 14 March? That was the COLD WEEK! All the bees were at home!'},
    {who:'inaya',face:'cheer',say:'No bees, so no pollen. No pollen, so no fruit. Row 2 flowered two weeks later, when it was warm and the bees were busy.'},
    {who:'idris',face:'happy',say:'The Old Wall Tree is an early-flowering kind. That is in its genes, so all its grafts flower early too. In a warm March, that is no trouble. This year, it was.'},
    {who:'rafi',face:'worry',say:'So it was not the sparrows. Sparrows, I am sorry. You may have my samosa crumbs.'},
    {who:'narrator',say:'Dr Idris pats his pockets for his lens. The ginger kitten is asleep on it.'},
    {who:'yusuf',face:'smug',say:'So: genes are passed down in families. That is why family members often look a bit alike, but are not the same.'}
  ],
  why:[
    {q:'But WHY do all five trees in Row 1 flower together?',a:'They are grafts of one tree, so they share one recipe. With the same recipe and the same weather, they flower at about the same time.'},
    {q:'But WHY is a scar not passed down?',a:'A scar changes the skin, but it does not change the recipe in the genes. Only the recipe is passed down.'},
    {q:'Can riding a bike be passed down in a family?',a:'Not through genes. Riding a bike comes from practice. Genes help to build legs that can pedal, but each rider has to learn how.'}
  ],
  turn:[
    {c:'gene-recipe',q:'Why do the four kittens of one family have different coats?',opts:[{t:'Each one copies its mother’s coat exactly',m:'gene-copyparent'},'Each one has its own mix of family genes',{t:'Each one picked the colour it liked best',m:'gene-learned'}],a:1,hint:'One family, but does each kitten have the very same recipe?',why:'Genes are passed down in the family, and each kitten has its own mix. A different mix gives a different coat.'},
    {type:'fill',c:'gene-recipe',q:'A feature that is passed down in a family through genes is ___.',bank:[{t:'learned',m:'gene-learned'},{t:'copied exactly',m:'gene-copyparent'},'inherited'],a:'inherited',hint:'Natural eye colour is like this. The language you speak is not.',why:'Inherited means passed down through genes, like natural eye colour. Learned things come from life.',uses:['inherited']},
    {c:'gene-variation',q:'Baba Yusuf has a scar on his hand from an old fall. Can a scar be passed down in a family?',opts:['No: it came from a fall, not from genes',{t:'Yes: it is passed down like eye colour',m:'gene-scarinherit'},{t:'Only if it is a very big, deep scar',m:'gene-scarinherit'}],a:0,hint:'Did the fall change his genes, or only his skin?',why:'A scar comes from life. It is not part of the recipe, so it is not passed down.'},
    {c:'gene-recipe',q:'Why do all five trees in Row 1 flower in the same week?',opts:[{t:'They stand close, so they learn from each other',m:'gene-learned'},{t:'Each one has a different recipe: it is just luck',m:'gene-graftdiff'},'They are grafts of one tree, with the same genes'],a:2,hint:'What did the tags on the trees say?',why:'All five are grafts of the Old Wall Tree. Grafts are copies, so they share its genes, and its genes make it flower early.'},
    {type:'teach',c:'gene-variation',q:'Kachu says: "Genes, sun and water all matter for how tall a sunflower grows." Rafi says: "No, only its genes matter!" Who is right?',opts:['Kachu: a tall kind still needs sun and water',{t:'Rafi: a tall kind grows tall in any place',m:'gene-onlygenes'},{t:'Neither: just the sun and water matter',m:'gene-onlylife'}],a:0,hint:'What happens to a tall kind of plant in a dark, dry corner?',why:'Kachu is right. Genes set part of the plan, and sun and water decide how well the plant can follow it.'},
    {hard:true,c:'gene-recipe',q:'Rafi plants some seeds from the Old Wall Tree. When they have grown into trees, will every one flower early?',opts:[{t:'Yes: every seed is an exact copy of the tree',m:'gene-copyparent'},'Perhaps not: each seed has its own mix of genes',{t:'No: genes have nothing to do with flowering',m:'gene-onlylife'}],a:1,hint:'Is a seed a copy, like a graft, or a new mix?',why:'A graft is a copy, but a seed has its own mix of genes. Some of the new trees may flower early, and some may not.'},
    {transfer:true,c:'gene-variation',q:'A little girl moves to a new country with her family. Two years later, she speaks its language well. Why?',opts:[{t:'The language was in her genes, waiting to start',m:'gene-languagegene'},{t:'Her genes changed to match the new country',m:'gene-languagegene'},'She learned it from the people around her'],a:2,hint:'Is a language passed down in genes, or does it come from life?',why:'We learn a language from the people we hear every day. It comes from life, not from genes.'}
  ],
  more:[
    {c:'gene-variation',q:'Two pear trees grew from twigs of one tree, grafted (joined) onto the same kind of roots. One grows in sun, one in deep shade. After three years, one is much bigger. Why?',opts:[{t:'Their genes must be different after all',m:'gene-graftdiff'},'Their genes match, but not their light',{t:'Size comes from genes and nothing else',m:'gene-onlygenes'}],a:1,why:'Grafts of one tree have the same genes. The tree in the sun could make more food, so it grew bigger.'},
    {type:'fill',c:'gene-variation',q:'Goats in one herd have different colours, sizes and horns. These differences are called ___.',bank:['variation','germination','metamorphosis'],a:'variation',why:'Variation is the differences between living things of one kind. Germination is a seed starting to grow, and metamorphosis is a change of body shape.'},
    {c:'gene-recipe',q:'A farmer wants sweeter melons in the years to come. What should she do each year?',opts:[{t:'Water the melons with sugary water',m:'gene-onlylife'},'Save seeds from the very biggest melons','Save seeds from her sweetest melons'],a:2,why:'Sweetness is partly in the genes, and genes are passed down in seeds. By choosing the sweetest each year, she gets sweeter melons little by little.'},
    {c:'gene-recipe',q:'A girl, her uncle and her grandmother all have the same green eyes. What is the best reason?',opts:['Genes for eye colour are passed down in the family',{t:'They look at each other a lot, so they match now',m:'gene-learned'},{t:'They live in the same house and eat the same food',m:'gene-onlylife'}],a:0,why:'Natural eye colour is inherited. The same genes can turn up in different members of one family.'}
  ],
  recall:[
    {c:'pollen-fruit',q:'A bee brought pollen to an apple flower. What happens to the flower next?',opts:[{t:'Its petals join up and turn into an apple',m:'pollen-petalsfruit'},'Its petals drop and a small apple grows',{t:'The bee comes back to make the apple',m:'pollen-beesmake'}],a:1,hint:'What lies on the ground under a tree after blossom time?',why:'After pollen arrives, the petals drop. The fruit grows where the flower was, with seeds inside.'},
    {c:'sprout-needs',q:'Pea seeds lie on damp paper in a warm, dark cupboard. What will happen in a few days?',opts:['They will sprout, even in the dark',{t:'Nothing, as seeds need sunlight',m:'sprout-light'},{t:'Nothing, as seeds need some soil',m:'sprout-soil'}],a:0,hint:'Count what they have. Is anything they need missing?',why:'The seeds have water, air and warmth, which is all they need to start. Light matters later, when they have leaves.'},
    {c:'sprout-copy',q:'A piece of a money plant stands in water and grows roots. What will it grow into?',opts:[{t:'A new kind of plant with new leaves',m:'sprout-cuttingdiff'},{t:'A mix of two different money plants',m:'sprout-mixed'},'A copy of the plant it was cut from'],a:2,hint:'How many plants did the piece come from?',why:'The piece is a cutting. It comes from one plant, so it grows into a copy of that plant.'},
    {c:'cell-parts',q:'A cell has a thin skin, soft jelly and a control room that gives it its orders. What is the control room called?',opts:[{t:'The cell wall, which all cells have',m:'cell-animalwall'},'The nucleus, inside the soft jelly',{t:'The green part, found in every cell',m:'cell-allgreen'}],a:1,hint:'Which of these parts does an animal cell have too?',why:'The nucleus is the control room of a cell. It is inside the jelly, in plant cells and in animal cells.'}
  ],
  gadget:{id:'recipe-card',name:'Recipe Card',line:'Every living thing carries its own recipe, passed down in its family.'},
  next:{beats:[
    {who:'yusuf',face:'happy',scene:'orchard',say:'Next spring, Hive Three moves beside Row 1.'},
    {who:'inaya',face:'happy',holds:{inaya:'pollen-brush'},say:'And on cold days, we will come and help with the Pollen Brush.'},
    {who:'idris',face:'smug',say:'Case closed. The Old Wall Tree is not lazy. Flowering early is in its genes.'},
    {who:'rafi',face:'cheer',say:'Now can we eat apricots?'},
    {who:'yusuf',face:'smug',say:'In three weeks. From Row 2.'},
    {who:'kachu',face:'cheer',scene:'glasshouse',say:'Kachu... solved it. It was... the cold... the whole time.'},
    {who:'idris',face:'happy',say:'Next, football! Nurse Shabnam says the Hawks keep running out of puff...'}
  ],teaser:'What’s for Dinner?',to:'w3-dinner'}
});
})();
