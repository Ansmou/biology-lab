/* Biology, World 4 "The Web of Life", chapter 2: Home Sweet Habitat (8+). Toy: sort. Clue 2 of "The Case of the Missing Owls": barn owls nest in a big
   hollow, in an old tree or a barn. Inaya's one wrong scientific name of this world is here (the camel).
   House rule: an adaptive feature is one a living thing is BORN WITH. Nobody "grows" or "gets" one because it is needed. */
(function(){
PL.word({id:'habitat',w:'habitat',say:'HAB-ih-tat',room:'4.2',mean:'The place where a living thing lives. It gives the food, water and shelter that the living thing needs.',ex:'A pond is the habitat of frogs and water lilies.',root:'From a Latin word, habitat, which means "it lives" or "it dwells".',formal:'A habitat is the place where an organism lives.'});
PL.word({id:'adaptive-feature',w:'adaptive feature',say:'uh-DAP-tiv FEE-chur',room:'4.2',mean:'A feature a living thing is born with, that helps it to live where it lives.',ex:'Wide feet are an adaptive feature of the camel.',root:'From a Latin word, aptus, which means fitted or suited.',formal:'An adaptive feature is an inherited feature that helps an organism to survive in its environment.'});
PL.word({id:'population',w:'population',say:'pop-yoo-LAY-shun',room:'4.2',mean:'All the living things of one kind that live in one place at the same time.',ex:'The goat population of this hill is 30.',root:'From a Latin word, populus, which means people. In biology it is used for any living thing.',formal:'A population is a group of organisms of one species, living in the same area, at the same time.'});

NEXT.concept({id:'habitat-home',name:'Habitats and populations',world:'w4',room:'4.2',sum:'A habitat is the place where a living thing lives. A population is all the living things of one kind in one place. A barn owl needs a place with a big hollow to nest in, such as an old tree or a barn.',dinner:'Which animals live near our home, and what does each one find there?',home:'With a grown-up, look at one small place for five minutes: a wall, a pot or a tree. Which living things have their home there?'});
NEXT.concept({id:'habitat-features',name:'Features that fit the home',world:'w4',room:'4.2',sum:'Living things have adaptive features: features they are born with that help them live where they live. An animal does not grow a new feature because it needs one. Plants have adaptive features too.',dinner:'Pick an animal. Which of its features help it in its own home? Would they help it in a desert, or in the sea?',home:'Invent an animal for a snowy mountain. Draw it, and label three features that would help it there.'});

NEXT.misc({id:'habitat-anywhere',c:'habitat-features',kid:'A camel’s feet suit sand, and a frog’s feet suit water. Swap their homes, and both would be in trouble.',parent:'Your child may think any animal could live in any place if it wanted to.',talk:'Ask: what would a fish find hard about living in a tree?'});
NEXT.misc({id:'habitat-grew-feature',c:'habitat-features',kid:'It sounds right that a cold animal would grow thick fur. But a snow leopard is born with it. Needing a feature does not make one grow.',parent:'Your child may think animals grow a feature because they need it. This is the most common mix-up in the topic.',talk:'Ask: if you swam every day for a year, would your feet become webbed?'});
NEXT.misc({id:'habitat-plants-none',c:'habitat-features',kid:'Look at a cactus: a fat stem full of water, and spines in place of leaves. Plants have special features too.',parent:'Your child may think only animals have features that suit their home.',talk:'Ask: why might it help a water lily to have leaves that float?'});
NEXT.misc({id:'habitat-population-place',c:'habitat-home',kid:'The place is the habitat. The population is the living things of one kind that live there.',parent:'Your child may mix up the words habitat and population.',talk:'Ask: our street is a place. Who is in its cat population?'});
NEXT.misc({id:'habitat-population-all-kinds',c:'habitat-home',kid:'A population is one kind only. Frogs and newts are two kinds, so they are two populations.',parent:'Your child may count every animal in a place as one population.',talk:'Ask: a yard has 5 hens and 2 goats. How big is the hen population?'});
NEXT.misc({id:'habitat-owl-any-tree',c:'habitat-home',kid:'Many birds do build on a branch. A barn owl does not: it needs a big hollow, in an old tree or a barn.',parent:'Your child may think any tree with branches will do for a barn owl.',talk:'Ask: why might a young tree with thin branches be no use to a barn owl?'});
NEXT.misc({id:'habitat-house-only',c:'habitat-home',kid:'Nobody has to build a habitat. A pond, a wood or a crack in a wall can be one.',parent:'Your child may think a habitat is a house that people make for an animal.',talk:'Ask: who built the sea? Is it a habitat?'});

NEXT.episode({
  id:'w4-habitat',title:'Home Sweet Habitat',world:'w4',room:'4.2',age:'8+',
  concepts:['habitat-home','habitat-features'],words:['habitat','adaptive-feature','population'],
  scene:'forest',guest:'kamran',
  hook:[
    {who:'narrator',scene:'glasshouse',say:'The next afternoon, a big map covers the workbench. It shows a desert, snowy mountains, a pond and the edge of a forest. Kamran holds it flat with Dr Idris’s cold tea.'},
    {who:'kamran',face:'happy',holds:{kamran:'habitat-map'},say:'Every living thing has a place that suits it. If we find out what suits barn owls, we may find out where ours went.'},
    {who:'rafi',face:'cheer',say:'Easy! The owls can live in HERE. It is warm, and it is full of mice!'},
    {who:'idris',face:'worry',say:'Owls, in among my seedlings? Do not listen, seedlings. It was just an idea.'},
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},say:'Each animal goes with its own place. This one goes in the desert. The one-humped camel: Camelus humpus!'},
    {who:'kamran',face:'smug',say:'Camelus dromedarius.'},
    {who:'inaya',face:'worry',say:'Oh. I was sure there was a hump in it.'},
    {who:'kachu',face:'happy',scene:'forest',say:'Kachu... wants... home in snow. Snow is... pretty.'},
    {who:'kamran',face:'think',say:'It is windy at the forest edge, and you are shivering already, Kachu. So who fits which place? And could any two of them swap?'}
  ],
  predict:{q:'Could a one-humped camel live happily in a pond, high up in the snowy mountains?',c:'habitat-features',truth:'no',opts:[
    {k:'no',label:'No: its body suits a desert',icon:'<svg viewBox="0 0 100 100"><rect y="66" width="100" height="34" fill="#f0cf8a"/><circle cx="82" cy="18" r="10" fill="#ffd34d"/><path d="M24 78 V52 Q26 42 36 42 Q46 22 56 42 Q66 42 68 50 L74 30 Q76 24 86 26 L88 32 L80 34 L76 56 Q74 62 66 62 V78" fill="#c9985a" stroke="#8a6a3c" stroke-width="3" stroke-linejoin="round"/></svg>'},
    {k:'yes',label:'Yes: animals can live anywhere',icon:'<svg viewBox="0 0 100 100"><path d="M0 58 L26 16 L46 46 L66 10 L100 58Z" fill="#b9cbe0"/><path d="M26 16 L36 32 L18 30Z M66 10 L78 28 L56 28Z" fill="#fff"/><ellipse cx="50" cy="78" rx="46" ry="18" fill="#6ab0e0"/><path d="M40 74 V60 Q42 54 48 54 Q53 42 58 54 L64 54 L68 42 L76 44 L70 60 V74" fill="#c9985a" stroke="#8a6a3c" stroke-width="2.6" stroke-linejoin="round"/></svg>',m:'habitat-anywhere'},
    {k:'fur',label:'Yes: it would grow thick fur',icon:'<svg viewBox="0 0 100 100"><rect y="72" width="100" height="28" fill="#eaf2fa"/><path d="M24 80 V52 Q26 42 36 42 Q46 22 56 42 Q66 42 68 50 L74 30 Q76 24 86 26 L88 32 L80 34 L76 56 Q74 62 66 62 V80" fill="#c9985a" stroke="#7a5228" stroke-width="9" stroke-linejoin="round" stroke-dasharray="3 5"/><g fill="#fff" stroke="#9fb8cf" stroke-width="1.5"><circle cx="16" cy="18" r="4"/><circle cx="48" cy="12" r="4"/><circle cx="64" cy="22" r="4"/><circle cx="92" cy="54" r="4"/></g></svg>',m:'habitat-grew-feature'}]},
  toyTip:'Tap a living thing, then tap the place that suits it. A wrong place sends it back with a clue about its features.',
  toy:{type:'sort',prompt:'Whose home is it? Match the features to the place.',
    bins:[{id:'desert',label:'Desert'},{id:'snow',label:'Snowy mountains'},{id:'pond',label:'Pond'},{id:'forest',label:'Forest edge'}],
    items:[
      {t:'Snow leopard',bin:'snow',hint:'It is born with thick fur. It can wrap its long tail round itself like a scarf.',m:'habitat-grew-feature'},
      {t:'Camel',bin:'desert',hint:'It is born with wide feet that do not sink into soft sand.',m:'habitat-anywhere'},
      {t:'Barn owl',bin:'forest',hint:'Its soft feathers make almost no noise. It hunts over long grass, close to old trees.',m:'habitat-owl-any-tree'},
      {t:'Water lily',bin:'pond',hint:'Its flat leaves float, so they stay up in the light.',m:'habitat-plants-none'},
      {t:'Markhor',bin:'snow',hint:'This wild goat lives high on steep rock. It is born with hooves that grip.'},
      {t:'Frog',bin:'pond',hint:'Its back feet are webbed, so it swims well.',m:'habitat-anywhere'},
      {t:'Spiny-tailed lizard',bin:'desert',hint:'Its dry, scaly skin helps to keep water in, in a place with little rain.'},
      {t:'Woodpecker',bin:'forest',hint:'Its strong beak drills into tree trunks.'}
    ]},
  reveal:[
    {who:'kamran',face:'happy',scene:'forest',say:function(E){return E.pred==='yes'?'You said yes, animals can live anywhere. Now you have seen the map filled in. A camel’s wide feet suit sand. In a freezing pond, they would not help it at all.':E.pred==='fur'?'You said yes, it would grow thick fur. Some camels do get a woolly coat each winter. But needing a new feature does not make it grow. The features of this camel suit a desert.':'You said no, its body suits a desert. Yes! Those wide feet are just right for sand, and no use at all in a freezing pond.';}},
    {who:'kamran',face:'happy',say:'The place where a living thing lives is its {{habitat}}. It finds its food, its water and its shelter there.'},
    {who:'idris',face:'happy',say:'And a feature it is born with, that helps it to live there, is an {{adaptive-feature}}. The camel has wide feet. The woodpecker has a strong beak.'},
    {who:'rafi',face:'think',say:'So the snow leopard felt cold, and THEN it grew thick fur?'},
    {who:'idris',face:'think',say:'Many people think so. But a baby snow leopard has thick fur from the start, as its whole family does. Needing a feature does not make one grow.'},
    {who:'rafi',face:'smug',say:'I was born hungry. It is MY adaptive feature. It helps me to live near a kitchen.'},
    {who:'inaya',face:'happy',holds:{inaya:'sketchbook'},say:'Plants have them too. The leaves of a water lily float, so they stay in the light. I have drawn arrows.'},
    {who:'kachu',face:'worry',say:'Brrr. Kachu... has no fur. Kachu... likes... warm corner.'},
    {who:'kamran',face:'happy',say:'Very sensible. Now, the barn owl! It is born with soft edges on its feathers, so it flies with almost no sound. And its ears are so sharp that it can hear a mouse move in the dark. SKREEEE!'},
    {who:'idris',face:'happy',say:'Oh, good. Tea.'},
    {who:'kamran',face:'think',say:'That was my owl call. Now, all the living things of one kind in one place are a {{population}}. Our barn owl population was 2. Today, it is 0.'},
    {who:'inaya',face:'think',say:'My riddle! A hole, not a nest of sticks! What sort of hole does a barn owl need?'},
    {who:'kamran',face:'happy',say:'That is Clue 2. Barn owls do not build with sticks. They mostly nest in a big, dark hollow: in a very old tree, or up in a barn.'},
    {who:'kamran',face:'worry',say:'And there is no hollow tree on my map now. There used to be one near here. An old chinar, by the path to the compost yard...'},
    {who:'inaya',face:'happy',say:'So we need a home that fits an owl. Animals and plants have features that help them live in their own home.'}
  ],
  why:[
    {q:'But WHY can a barn owl not just build a nest?',a:'Barn owls do not carry twigs and build, as crows do. They use a dry, dark hollow that is there already. So they need old trees or barns with a big hole.'},
    {q:'But WHY do a camel’s feet not sink in the sand?',a:'They are wide and soft, and they spread out. The camel’s weight is shared over a bigger patch of sand. Snowshoes, the wide frames people tie under their boots, work in the same way.'},
    {q:'Can the size of a population change?',a:'Yes. With lots of food and few hunters, it can go up. With no food or no homes, it goes down. That is how our mice went up when the owls went away.'}
  ],
  turn:[
    {type:'teach',c:'habitat-features',q:'Kachu asks: "Why can I not live in the snow, like the snow leopard?" What do you tell her?',opts:[{t:'You can: any animal can live in any place at all',m:'habitat-anywhere'},'You have no thick fur, so a warm place suits you',{t:'You can: thick fur will grow when you get cold',m:'habitat-grew-feature'}],a:1,hint:'What does the snow leopard have that a tortoise has not?',why:'A snow leopard is born with thick fur, and a tortoise is not. Each one’s features suit its own home.'},
    {type:'fill',c:'habitat-home',q:'All the barn owls that live in one wood are a ___.',bank:[{t:'habitat',m:'habitat-population-place'},'population','food chain'],a:'population',hint:'One of these words is a place. You want the word for the owls.',why:'A population is all the living things of one kind in one place. The wood is their habitat.',uses:['population']},
    {c:'habitat-features',q:'A young snow leopard lives in a warm zoo, a long way from any snow. What is its fur like?',opts:[{t:'Thin, as it does not need thick fur there',m:'habitat-grew-feature'},{t:'Thin, until the day it first sees snow',m:'habitat-grew-feature'},'Thick: every snow leopard is born with it'],a:2,hint:'Is it the snow that gives a snow leopard its fur?',why:'Thick fur is passed down in snow leopards. They have it from the start, in a warm place or a cold one.'},
    {c:'habitat-home',q:'A pond, a desert and a crack in a wall. Which of these can be a habitat?',opts:['All of them, if something lives there',{t:'None, as nobody built them as houses',m:'habitat-house-only'},{t:'Just the pond, as it is a population',m:'habitat-population-place'}],a:0,hint:'Which living things might you find in each one?',why:'A habitat is the place where a living thing lives. It can be as big as a desert, or as small as a crack in a wall.'},
    {c:'habitat-home',q:'Three trees stand beside a field. Which one would suit a pair of barn owls for a nest?',opts:[{t:'The young one, with strong, leafy branches',m:'habitat-owl-any-tree'},'The old one, with a big hole in its trunk',{t:'Any of the three: owls can live anywhere',m:'habitat-anywhere'}],a:1,hint:'Do barn owls build with sticks, as crows do?',why:'Barn owls use a big hollow, in an old tree or a barn. They do not build on a branch.'},
    {hard:true,type:'num',c:'habitat-home',q:'A pond has 6 frogs and 2 newts in it. How big is the frog population?',a:6,unit:'frogs',min:0,max:12,step:1,wrong:{8:'habitat-population-all-kinds'},hint:'How many kinds of animal count in one population?',why:'A population is one kind only. There are 6 frogs, so the frog population is 6. The newts are a different population.'},
    {transfer:true,c:'habitat-features',q:'A cactus stores water in its thick stem. In which place would this feature help it most?',opts:['In a desert, where it hardly ever rains','In a pond, with water on every side of it',{t:'In no place: plants have no such features',m:'habitat-plants-none'}],a:0,hint:'When is it useful to have a store of water?',why:'In a desert it may not rain for months. A stem full of water helps the cactus to live until the next rain.'}
  ],
  more:[
    {type:'fill',c:'habitat-home',q:'A beetle lives under the bark of a dead log. The log is the beetle’s ___.',bank:[{t:'population',m:'habitat-population-place'},'adaptive feature','habitat'],a:'habitat',why:'A habitat is the place where a living thing lives. A population is all the beetles of one kind living there.'},
    {c:'habitat-home',q:'A boy wants to keep a wild frog in a dry shoebox. Why is it a poor home for the frog?',opts:['A frog needs damp places and water nearby',{t:'It is a fine home: a frog can live anywhere',m:'habitat-anywhere'},{t:'It needs a door and a window to be a home',m:'habitat-house-only'}],a:0,why:'A frog has damp skin and webbed feet, and it needs water nearby. A dry box has nothing it needs, so leave it by its pond.'},
    {c:'habitat-features',q:'A duckling hatched this morning. It has not seen any water yet. What are its feet like?',opts:[{t:'They get webs after a week in the pond',m:'habitat-grew-feature'},'They are webbed already, as in all ducks',{t:'They have no webs until it needs to swim',m:'habitat-grew-feature'}],a:1,why:'Webbed feet are passed down in ducks, so a duckling has them when it hatches. Swimming does not make them grow.'},
    {c:'habitat-features',q:'Some desert plants have very long roots. How could this help them?',opts:[{t:'It could not: plants have no useful features',m:'habitat-plants-none'},{t:'They could walk away to a much wetter place',m:'habitat-anywhere'},'They could reach water far down in the ground'],a:2,why:'In a desert the top of the ground is dry. Long roots can reach water that is deeper down.'}
  ],
  recall:[
    {c:'chain-energy',q:'Arrows in a food chain show which way the energy goes. A frog eats a beetle. Which arrow is right?',opts:[{t:'frog → beetle',m:'chain-arrow-backwards'},'beetle → frog',{t:'beetle → Sun',m:'chain-sun-not-start'}],a:1,hint:'Which one is the eater?',why:'The energy goes from the beetle into the frog, so the arrow points to the frog.'},
    {c:'chain-energy',q:'A producer makes its own food. Look at this chain: leaf → snail → thrush (a bird). How many producers are in it?',opts:['One: the leaf makes its own food',{t:'Two: the snail makes a shell, too',m:'chain-consumer-makes-food'},{t:'Three: they all make their own food',m:'chain-consumer-makes-food'}],a:0,hint:'Which one does not have to eat?',why:'The leaf belongs to a plant, and plants make their own food with light. The snail and the thrush are consumers.'},
    {c:'vert-groups',q:'Animals with a backbone are called vertebrates. A markhor is a wild goat with hair and long horns. Is it a vertebrate?',opts:[{t:'No: its hard horns do the job of a backbone',m:'vert-shell'},{t:'Yes: any animal as big as that must be one',m:'vert-small'},'Yes: it is a mammal, so it has a backbone'],a:2,hint:'Which group of animals has hair?',why:'Hair tells you that it is a mammal. All mammals have a backbone, big ones and small ones.'}
  ],
  gadget:{id:'habitat-map',name:'Habitat Map',line:'Every creature fits its home: match the features to the place.'},
  next:{beats:[
    {who:'narrator',scene:'forest',sky:'dusk',say:'The sun goes down. They walk back along the forest path, with Kamran’s torch bobbing in front.'},
    {who:'narrator',sky:'moths',say:'Then the light falls on a dark tree trunk. It is covered in moths.'},
    {who:'rafi',face:'wow',sky:'moths',say:'Some are pale and some are dark. But WHY?'},
    {who:'kamran',face:'think',sky:'moths',say:'Stand still and look. A hungry bird would ask the same thing.'}
  ],teaser:'Why are the moths two colours?'}
});
})();
