/* Biology, World 2 "Wings and Seeds", chapter 1: Backbones and No Backbones (8+). Toy: sort. Opens "The Case of the Empty Branches"; clue 1: the
   blossom visitors were mostly honeybees. Five vertebrates (one from each group) and five invertebrates (four of them arthropods). */
(function(){
PL.word({id:'vertebrate',w:'vertebrate',say:'VER-tuh-brayt',room:'2.1',mean:'An animal with a backbone, such as a fish, a frog, a tortoise, a sparrow or a bat.',ex:'A sparrow is a vertebrate, even though it is tiny.',root:'From a Latin word, vertebra, which means a joint of the backbone.',formal:'A vertebrate is an animal with a backbone. The five main groups are mammals, birds, reptiles, amphibians and fish.'});
PL.word({id:'invertebrate',w:'invertebrate',say:'in-VER-tuh-brayt',room:'2.1',mean:'An animal with no backbone, such as a bee, a snail or an earthworm.',ex:'Most kinds of animal on Earth are invertebrates.',root:'"In-" at the front means "not". So it means not a vertebrate.',formal:'An invertebrate is an animal without a backbone.'});
PL.word({id:'arthropod',w:'arthropod',say:'AR-thruh-pod',room:'2.1',mean:'An invertebrate with jointed legs and a hard outer skin. Insects, spiders, crabs and millipedes are arthropods.',ex:'A crab is an arthropod: look at the joints in its legs.',root:'From two Greek words: arthron, a joint, and pous, a foot.',formal:'Arthropods have jointed legs and an exoskeleton. The main groups are insects, arachnids, crustaceans and myriapods.'});

NEXT.concept({id:'vert-groups',name:'Animals with a backbone',world:'w2',room:'2.1',sum:'Animals with a backbone are vertebrates. They come in five groups: mammals, birds, reptiles, amphibians and fish. Animals with no backbone are invertebrates.',dinner:'A bat flies like a bird. Why is it a mammal and not a bird?',home:'Feel down the middle of your back and find the bumps of your backbone. Then name one animal for each of the five groups.'});
NEXT.concept({id:'vert-arthropod',name:'Jointed legs, hard outer skin',world:'w2',room:'2.1',sum:'Arthropods are invertebrates with jointed legs and a hard outer skin. Insects have 6 legs and 3 body parts; spiders have 8 legs and 2. Earthworms have soft skin and no legs, so they are not arthropods.',dinner:'What is the difference between a spider and an insect? Count the legs and the body parts.',home:'With a grown-up, look for small creatures by a wall or a plant pot. Count the legs, do not touch, and draw one with all its parts.'});

NEXT.misc({id:'vert-shell',c:'vert-groups',kid:'It is easy to think a shell does the job of a backbone. Kachu has both, and they are joined together.',parent:'Your child may think an animal with a shell has no backbone.',talk:'Ask: a snail is soft all through. Is a tortoise? What is inside her shell?'});
NEXT.misc({id:'vert-shelloff',c:'vert-groups',kid:'A tortoise can never climb out. Her shell is part of her skeleton, joined to her ribs and her backbone.',parent:'Children often think a tortoise can leave its shell, as cartoons show.',talk:'Ask: could you take off your ribs? Then could a tortoise take off her shell?'});
NEXT.misc({id:'vert-spiderinsect',c:'vert-arthropod',kid:'Count the legs. A spider has 8 legs and 2 body parts. An insect has 6 legs and 3.',parent:'Children often call every small creature with legs an insect.',talk:'Ask: how many legs has an ant? How many has a spider? Can they be in the same group?'});
NEXT.misc({id:'vert-batbird',c:'vert-groups',kid:'Look closely at a bat: it has fur, not feathers. It is a mammal that can fly.',parent:'Your child may put every animal that flies with the birds.',talk:'Ask: does a bat have feathers? What covers its body?'});
NEXT.misc({id:'vert-wormarthropod',c:'vert-arthropod',kid:'An earthworm has no legs at all. Arthropods have jointed legs and a hard outer skin.',parent:'Your child may group earthworms with insects and other arthropods.',talk:'Ask: does an earthworm have legs? Is its skin hard like a beetle’s, or soft?'});
NEXT.misc({id:'vert-frogreptile',c:'vert-groups',kid:'At first it can seem that frogs belong with lizards. A frog has damp skin and starts life in water, so it is an amphibian.',parent:'Children often mix up amphibians and reptiles.',talk:'Ask: where does a tadpole live? Is a frog’s skin damp or dry? And a lizard’s?'});
NEXT.misc({id:'vert-waterfish',c:'vert-groups',kid:'Many animals live in water without being fish. Crabs, whales and tadpoles are three of them.',parent:'Your child may think every animal in water is a fish.',talk:'Ask: does a crab have fins? How does a whale breathe?'});
NEXT.misc({id:'vert-small',c:'vert-groups',kid:'Size tells you nothing about bones. A tiny sparrow has a backbone, and a big crab has none.',parent:'Your child may think small animals have no backbone.',talk:'Ask: which is bigger, a sparrow or a crab? Which one has a backbone?'});

NEXT.episode({
  id:'w2-backbone',title:'Backbones and No Backbones',world:'w2',room:'2.1',age:'8+',
  serial:'The Case of the Empty Branches',opener:'One row of apricot trees has no fruit at all! Five clues in the orchard. Can you find out why?',
  concepts:['vert-groups','vert-arthropod'],words:['vertebrate','invertebrate','arthropod'],
  scene:'glasshouse',guest:'yusuf',
  hook:[
    {who:'narrator',say:'Early summer at the Glasshouse. A beekeeper in a white jacket walks up the path, very slowly. He is holding a leafy branch.'},
    {who:'yusuf',face:'worry',holds:{yusuf:'apricot-branch'},say:'Salaam. This is from Row 1 of my orchard. Leaves, yes. Apricots, none. Five trees, and not one apricot. Row 2 is full of them.'},
    {who:'rafi',face:'worry',say:'No apricots?! This is an emergency! And I know who did it. The sparrows ate the flowers!'},
    {who:'idris',face:'think',say:'Perhaps. Perhaps not. What do you notice about this branch? I would look closely myself, but my lens has run away again.'},
    {who:'inaya',face:'smug',say:'It is on the cord round your neck, Dr Idris.'},
    {who:'yusuf',face:'happy',scene:'orchard',say:'Come and see. Veils on, please, because of my hives. In this diary I write down every creature I meet, up here and down at the stream. Bees do not hurry. Neither do I.'},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'Then let us sort your list. Once we know who is who, we can ask who came to the flowers.'},
    {who:'kachu',face:'smug',say:'Kachu... came by wheelbarrow. Kachu... has a shell. So Kachu... has no backbone.'},
    {who:'inaya',face:'think',say:'Is that right? I am not sure. Which orchard animals have a backbone?'}
  ],
  predict:{q:'Kachu the tortoise has a hard shell. Does she have a backbone too?',c:'vert-groups',truth:'yes',opts:[
    {k:'yes',label:'Yes, joined to her shell',icon:'<svg viewBox="0 0 100 100"><path d="M14 72 Q14 26 50 26 Q86 26 86 72Z" fill="#c9a86a" stroke="#6e5228" stroke-width="4"/><g fill="#fff" stroke="#6e5228" stroke-width="2"><rect x="22" y="44" width="10" height="9" rx="3"/><rect x="34" y="36" width="10" height="9" rx="3"/><rect x="46" y="33" width="10" height="9" rx="3"/><rect x="58" y="36" width="10" height="9" rx="3"/><rect x="69" y="44" width="10" height="9" rx="3"/></g></svg>'},
    {k:'no',label:'No, her shell holds her up',icon:'<svg viewBox="0 0 100 100"><path d="M14 72 Q14 26 50 26 Q86 26 86 72Z" fill="#8a6a3a" stroke="#6e5228" stroke-width="4"/><path d="M36 42 H64 L70 58 L62 70 H38 L30 58Z" fill="#c9a86a" stroke="#6e5228" stroke-width="3"/></svg>',m:'vert-shell'}]},
  toyTip:'Tap an animal, then tap the box it belongs in. A wrong box sends it back with a clue.',
  toy:{type:'sort',prompt:'Backbone or no backbone?',
    bins:[{id:'back',label:'Backbone'},{id:'none',label:'No backbone'}],
    items:[
      {t:'Bee',bin:'none',hint:'An insect: 6 legs, 3 body parts and a hard outer skin. No bones inside.'},
      {t:'Kachu the tortoise',bin:'back',hint:'A reptile. Her shell is joined to her backbone.',m:'vert-shell'},
      {t:'Sparrow',bin:'back',hint:'A bird. It is small, but it has feathers and a backbone.',m:'vert-small'},
      {t:'Spider',bin:'none',hint:'8 legs and 2 body parts. Its hard skin is on the outside, with no bones inside.',m:'vert-spiderinsect'},
      {t:'Frog',bin:'back',hint:'An amphibian: young in water, adult on land too. It has a backbone.',m:'vert-frogreptile'},
      {t:'Worm in the soil',bin:'none',hint:'Soft all through: no legs and no bones.',m:'vert-wormarthropod'},
      {t:'Mahseer fish',bin:'back',hint:'A fish: fins, gills and a backbone.'},
      {t:'Crab from the stream',bin:'none',hint:'Jointed legs and a hard outer skin, but no bones inside.',m:'vert-waterfish'},
      {t:'Bat',bin:'back',hint:'A mammal: it has fur, not feathers. It has a backbone.',m:'vert-batbird'},
      {t:'Millipede',bin:'none',hint:'Lots of jointed legs, but no backbone.'}
    ]},
  reveal:[
    {who:'inaya',face:'happy',scene:'orchard',say:function(E){return E.pred==='yes'?'You said Kachu has a backbone, joined to her shell. Exactly right! Now feel down the middle of your own back.':'You said her shell holds her up. Good thinking, but there is a backbone inside, joined to that shell. Now feel down the middle of your own back.';}},
    {who:'rafi',face:'wow',say:'Bumps! I have bumps! A whole row of them, like beads on a string!'},
    {who:'idris',face:'happy',say:'Each bump is one small bone of your backbone. An animal with a backbone is called a {{vertebrate}}. An animal with none is an {{invertebrate}}.'},
    {who:'idris',face:'think',say:'Vertebrates come in five groups: mammals, birds, reptiles, amphibians and fish. Baba Yusuf’s list has one of each.'},
    {who:'rafi',face:'wow',say:'Wait, wait, wait! The bat is the mammal? But it flies!'},
    {who:'idris',face:'happy',say:'Look at its coat. It has fur, not feathers. Mammals have fur or hair, and they breathe with lungs.'},
    {who:'inaya',face:'happy',scene:'stream',holds:{inaya:'sketchbook'},say:'The frog starts life in water, with gills like a fish. Later it lives on land too. That makes it an amphibian. Its skin is damp, not dry and scaly like a reptile’s.'},
    {who:'yusuf',face:'happy',scene:'orchard',say:'Now my small friends: bee, spider, crab, millipede. They have no bones. They have a hard outer skin, and legs that bend at joints.'},
    {who:'idris',face:'think',say:'Animals built like that are called {{arthropod|arthropods}}. Insects have 6 legs. Spiders have 8. Crabs and their cousins are a third group. Millipedes and centipedes, with many legs, are the fourth.'},
    {who:'rafi',face:'think',say:'And the earthworm? No legs. No hard skin. It is a shoelace with ideas.'},
    {who:'inaya',face:'smug',say:'It is an invertebrate, but it is not an arthropod.'},
    {who:'kachu',face:'worry',say:'So Kachu... is not... a big snail?'},
    {who:'idris',face:'happy',say:'No, Kachu. A snail is soft, with no bones at all. Your shell is made of bone, joined to your ribs and your backbone. You can never leave it, and it can never leave you.'},
    {who:'inaya',face:'smug',say:'She is a reptile. Testudo horsfieldii, if you please.'},
    {who:'kachu',face:'cheer',say:'Kachu... has... a fancy name! Is it... dandelion?'},
    {who:'narrator',say:'Rafi swings his net at a butterfly, very gently. He catches his own sun hat. The butterfly lands on it to have a look.'},
    {who:'idris',face:'smug',say:'So: animals with a backbone are mammals, birds, reptiles, amphibians or fish. Insects and spiders have no backbone.'}
  ],
  why:[
    {q:'But WHY is a bat not a bird? It has wings!',a:'Wings alone do not make a bird. Bees have wings too! Every bird has feathers. A bat has fur, so it is a mammal.'},
    {q:'But WHY is a spider not an insect?',a:'Count its parts. An insect has 6 legs and 3 body parts. A spider has 8 legs and 2 body parts. Both are arthropods, but in different groups.'},
    {q:'How does a bee stand up with no bones?',a:'Its hard outer skin holds it up from the outside, like a suit of armour. Your bones hold you up from the inside.'}
  ],
  turn:[
    {c:'vert-groups',q:'A frog starts life in water. Later it hops about on land, and its skin stays damp. Which group is it in?',opts:[{t:'Reptiles',m:'vert-frogreptile'},'Amphibians',{t:'Fish',m:'vert-waterfish'}],a:1,hint:'Which group lives a life in two parts, first in water and then on land too?',why:'A frog is young in water and lives on land too when it is grown, and its skin is damp. That makes it an amphibian.'},
    {type:'num',c:'vert-arthropod',q:'The "No backbone" box holds a honeybee, a spider, an earthworm, a crab and a millipede. How many of them are arthropods?',a:4,unit:'animals',min:0,max:8,step:1,wrong:{'5':'vert-wormarthropod'},hint:'Arthropods have jointed legs. Does each one in the box have legs?',why:'The honeybee, spider, crab and millipede have jointed legs and a hard outer skin. The earthworm has neither, so 4 are arthropods.'},
    {c:'vert-groups',q:'A bat flies out at dusk. Which group does it belong to?',opts:[{t:'Birds: it has wings to fly with',m:'vert-batbird'},{t:'Invertebrates: it is tiny',m:'vert-small'},'Mammals: its body is covered in fur'],a:2,hint:'Do not look at the wings. Look at what covers its body.',why:'A bat has fur, lungs and a backbone. It is a mammal that flies.'},
    {type:'fill',c:'vert-groups',q:'A fish, a frog and a sparrow all have a backbone, so each one is a ___.',bank:[{t:'reptile',m:'vert-frogreptile'},'vertebrate','mammal'],a:'vertebrate',hint:'Which word fits all three animals, not just one group?',why:'A vertebrate is any animal with a backbone. Fish, amphibians and birds are three of the five vertebrate groups.',uses:['vertebrate']},
    {type:'teach',c:'vert-groups',q:'Kachu asks: "I have a shell. Do I have a backbone too?" What do you tell her?',opts:['Yes: it is inside you, joined to your shell',{t:'No: a shell does the job of a backbone',m:'vert-shell'},{t:'Yes: take off your shell and you will see it',m:'vert-shelloff'}],a:0,hint:'Is her shell a separate thing, or is it part of her skeleton?',why:'A tortoise’s shell is part of her skeleton. It is joined to her ribs and her backbone, so she is a vertebrate and can never leave it.'},
    {hard:true,c:'vert-groups',q:'A humpback whale lives in the sea. It breathes air with lungs, and it has a few thin hairs on its head. Which group is it in?',opts:[{t:'Fish: it has fins and lives in water',m:'vert-waterfish'},'Mammals: it has lungs and some hairs','Amphibians: it swims and breathes air'],a:1,hint:'Which group has fur or hair, and lungs?',why:'Living in water does not make an animal a fish. A humpback whale has lungs and a few hairs, so it is a mammal.'},
    {transfer:true,c:'vert-groups',q:'You peep into a rock pool by the sea. A crab, a snail and a small fish are in it. Which one has a backbone?',opts:[{t:'The crab, as it lives in water',m:'vert-waterfish'},{t:'The snail, inside its shell',m:'vert-shell'},'The fish, all along its back'],a:2,hint:'One of these three belongs to one of the five backbone groups.',why:'Fish are vertebrates. The crab has a hard outer skin and the snail is soft under its shell, and neither has any bones.'}
  ],
  more:[
    {c:'vert-groups',q:'A penguin swims in the sea and cannot fly. Its body is covered in feathers. Which group is it in?',opts:['Birds: they are the group with feathers',{t:'Fish: it swims well and lives by the sea',m:'vert-waterfish'},'Mammals: it cannot fly, so it is no bird'],a:0,why:'Feathers are the clue. Every bird has feathers, even the birds that swim and cannot fly.'},
    {c:'vert-groups',q:'A small lizard suns itself on a wall. It has dry, scaly skin and a backbone. Which group is it in?',opts:[{t:'Amphibians, with the frogs and toads',m:'vert-frogreptile'},{t:'Invertebrates, as it is so little',m:'vert-small'},'Reptiles, with snakes and tortoises'],a:2,why:'Dry, scaly skin and a backbone: a lizard is a reptile, like a snake or a tortoise. Amphibians have damp skin.'},
    {type:'num',c:'vert-arthropod',q:'One ant and one spider sit on a leaf. How many legs are on the leaf altogether?',a:14,unit:'legs',min:0,max:24,step:1,wrong:{'12':'vert-spiderinsect'},why:'An ant is an insect with 6 legs. A spider has 8 legs. 6 + 8 = 14.'},
    {c:'vert-arthropod',q:'An arthropod has jointed legs and a hard outer skin. Which of these is one?',opts:[{t:'An earthworm in the soil',m:'vert-wormarthropod'},'A beetle on a rose leaf','A mouse in the long grass'],a:1,why:'A beetle is an insect, so it is an arthropod. An earthworm has no legs, and a mouse has its bones on the inside.'}
  ],
  recall:[
    {c:'alive-sorting',q:'Living things can rest for a long time. A dry chickpea has sat in a jar for months. Is it alive?',opts:[{t:'No, it is dead, as it is dry and hard',m:'alive-seeddead'},{t:'No, as living things have to move about',m:'alive-moves'},'Yes, it is resting until it gets water'],a:2,hint:'What could happen if you gave the chickpea water and warmth?',why:'A dry seed is alive and resting. Water and warmth can wake it up.'},
    {c:'key-names',q:'Scientists use a key to find the name of a living thing. How does a key work?',opts:['It asks yes-or-no questions, one by one',{t:'It opens the locked box with the name',m:'key-doorkey'},{t:'It has one new question for each animal',m:'key-oneeach'}],a:0,hint:'Think of a guessing game where the answer is yes or no.',why:'A key asks yes-or-no questions. Each answer splits the group, until one name is left.'},
    {c:'photo-food',q:'Green leaves catch light. What does a mango tree do with that light?',opts:[{t:'It eats the light itself as food',m:'photo-sunfood'},'It uses it to make its own food',{t:'It warms roots that eat the soil',m:'photo-soil'}],a:1,hint:'Light is energy, not food. What can leaves make with it?',why:'Leaves use light to turn carbon dioxide and water into sugar. That sugar is the tree’s food.'}
  ],
  gadget:{id:'backbone-badge',name:'Backbone Badge',line:'Feel down your back: bumps! You have a backbone, just like Kachu.'},
  next:{beats:[
    {who:'yusuf',face:'think',scene:'orchard',say:'My diary says the blossom had many visitors. Mostly... my honeybees.'},
    {who:'rafi',face:'wow',say:'Then the bees did it! Or the sparrows! Or the bees AND the sparrows!'},
    {who:'yusuf',face:'happy',say:'Come to the hives tomorrow. A bee starts life as an egg, smaller than a grain of rice.'},
    {who:'kachu',face:'happy',say:'Kachu... was an egg too.'}
  ],teaser:'Egg to Wings'}
});
})();
