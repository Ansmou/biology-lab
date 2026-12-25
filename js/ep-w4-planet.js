/* Biology, World 4 "The Web of Life", chapter 6: People and the Planet (8+). Toy: sort. THE LAST CHAPTER OF THE APP: it solves "The Case of the
   Missing Owls" and closes the whole story (four worlds, four cases). It must not promise another chapter or world.
   Tone: hopeful, no doom, no blame of any country or people. The greenhouse effect is natural and needed; extra carbon dioxide makes it stronger.
   The ozone hole is a different problem. The children stay on the path by the stream and at the foot of the ladder. */
(function(){
PL.word({id:'pollution',w:'pollution',say:'puh-LOO-shun',room:'4.6',mean:'Harmful things that people put into the air, the water or the land.',ex:'A plastic bag in a stream is pollution.',root:'From a Latin word, polluere, which means to make dirty.',formal:'Pollution is the release of harmful substances into the environment by human activity.'});
PL.word({id:'biodiversity',w:'biodiversity',say:'by-oh-dy-VUR-sih-tee',room:'4.6',mean:'How many different kinds of living things live in a place.',ex:'An old forest has high biodiversity. A car park has very little.',root:'From a Greek word, bios, life, and the word diversity, which means being different.',formal:'Biodiversity is the number of different species that live in an area.'});
PL.word({id:'conservation',w:'conservation',say:'kon-sur-VAY-shun',room:'4.6',mean:'Protecting living things and the places where they live.',ex:'Putting up an owl box is conservation.',root:'From a Latin word, conservare, which means to keep safe.',formal:'Conservation is the protection and management of species and their habitats.'});

NEXT.concept({id:'planet-harm',name:'How people can harm nature',world:'w4',room:'4.6',sum:'Cutting down forests takes away homes, so there are fewer kinds of living things. Plastic, sewage and too much fertiliser pollute water. Burning lots of fuel adds extra carbon dioxide, which makes the natural greenhouse effect stronger and warms the climate.',dinner:'What did we use today that was thrown away after one go? Could we use it again?',home:'With a grown-up, count the plastic things that go in the bin in one day. Pick one that you could do without next week.'});
NEXT.concept({id:'planet-protect',name:'How people can protect nature',world:'w4',room:'4.6',sum:'Conservation means protecting living things and their homes. Parks, seed banks, new trees, nest boxes and dead-wood piles all help, and so does counting animals. Small things add up when many people do them.',dinner:'What is one thing our family could do for the birds or the insects near our home?',home:'With a grown-up, put out a shallow dish of clean water for birds, with a stone in it to stand on. Change the water every day, and wash your hands with soap after.'});

NEXT.misc({id:'planet-move-easy',c:'planet-harm',kid:'The next forest has animals living in it already. There may be no food or home to spare.',parent:'Your child may think animals can simply move somewhere else.',talk:'Ask: if ten more families moved into our home tonight, where would they all sleep?'});
NEXT.misc({id:'planet-trees-only-shade',c:'planet-harm',kid:'Shade is just one thing trees give. They are homes and food, they take in carbon dioxide, and their roots hold the soil.',parent:'Your child may think trees are useful just for shade.',talk:'Ask: how many living things might use one old tree?'});
NEXT.misc({id:'planet-biodiversity-one',c:'planet-protect',kid:'A field of a million wheat plants has lots of living things, but mostly one kind. Biodiversity counts the kinds.',parent:'Your child may think biodiversity means a big number of one kind of living thing.',talk:'Ask: which has more kinds of living things, a wheat field or an old wood?'});
NEXT.misc({id:'planet-mixup',c:'planet-protect',kid:'Pollution harms living places. Conservation protects them.',parent:'Your child may mix up the words pollution and conservation.',talk:'Ask: is an owl box pollution or conservation? What about an oily puddle?'});
NEXT.misc({id:'planet-greenhouse-ozone',c:'planet-harm',kid:'These two get mixed up a lot. The hole in the ozone layer is a different problem, with a different cause.',parent:'Your child may mix up climate change and the ozone hole. Many adults do too.',talk:'Ask: which gas do we get from burning petrol? What does extra of that gas do?'});
NEXT.misc({id:'planet-greenhouse-bad',c:'planet-harm',kid:'We need the greenhouse effect. Without it, Earth would be freezing. The trouble comes when it gets too strong.',parent:'Your child may think the greenhouse effect is something bad that people started.',talk:'Ask: one blanket keeps you warm. What happens if you keep on adding more?'});
NEXT.misc({id:'planet-too-small',c:'planet-protect',kid:'One small thing looks like nothing. But when lots of people do it, the small things add up.',parent:'Your child may feel that one person cannot make a difference.',talk:'Ask: if every child in a town picked up one bit of litter, how much would that be?'});
NEXT.misc({id:'planet-tidy-best',c:'planet-protect',kid:'It looks untidy to us. To a beetle, a dead log is a house with the dinner already in it.',parent:'Your child may think a tidy place is the best place for wildlife.',talk:'Ask: what lives in a pile of old logs that could not live on a clean path?'});

var TR=function(x,y,s,c){return '<g transform="translate('+x+' '+y+') scale('+s+')"><rect x="-4" y="-14" width="8" height="16" fill="#6b4426"/><path d="M0 -62 L20 -32 H12 L26 -10 H-26 L-12 -32 H-20Z" fill="'+(c||'#4f9a47')+'"/></g>';};

NEXT.episode({
  id:'w4-planet',title:'People and the Planet',world:'w4',room:'4.6',age:'8+',
  concepts:['planet-harm','planet-protect'],words:['pollution','biodiversity','conservation'],
  scene:'forest',sky:'dusk',guest:'kamran',
  hook:[
    {who:'narrator',scene:'glasshouse',sky:'day',say:'Inaya pins four pages to the chalkboard. No owls, so more mice. Barn owls need a big hollow. The hollow chinar was cut down. The bread bin was open.'},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},sky:'day',say:'The bread bin is shut now. But the owls still have no home.'},
    {who:'kachu',face:'happy',sky:'day',say:'Kachu... yawns. Kachu... will sleep... all winter... soon. But first... owls.'},
    {who:'narrator',scene:'forest',say:'At dusk, they walk up to the forest edge. Something white is flapping in the stream. The children wait on the path while Kamran lifts it out with a long stick.'},
    {who:'rafi',face:'cheer',say:'Drop it in here! My net has caught something! At LAST! It is... oh. It is a plastic bag.'},
    {who:'kamran',face:'think',say:'Better in your net than in a fish. You know, one old tree went, and two owls lost their home. When a whole forest is cut down, a great many living things lose theirs.'},
    {who:'rafi',face:'worry',say:'So do people just spoil everything?'},
    {who:'kamran',face:'happy',say:'Not at all! People can harm nature, and people can help it. Let us find out which is which.'}
  ],
  predict:{q:'A whole forest is cut down. What happens to the animals that lived in it?',c:'planet-harm',truth:'lose',opts:[
    {k:'lose',label:'They lose their homes and food',icon:'<svg viewBox="0 0 100 100"><rect y="70" width="100" height="30" fill="#b99a62"/><g fill="#8a5a34"><rect x="12" y="58" width="18" height="16" rx="3"/><rect x="42" y="62" width="18" height="16" rx="3"/><rect x="72" y="58" width="18" height="16" rx="3"/></g><g fill="#d8b97c"><ellipse cx="21" cy="58" rx="9" ry="4"/><ellipse cx="51" cy="62" rx="9" ry="4"/><ellipse cx="81" cy="58" rx="9" ry="4"/></g><path d="M40 30 q8 -10 14 0 q8 -10 14 0" fill="none" stroke="#46647f" stroke-width="4" stroke-linecap="round"/><path d="M18 40 q6 -8 11 0 q6 -8 11 0" fill="none" stroke="#46647f" stroke-width="3.4" stroke-linecap="round"/></svg>'},
    {k:'move',label:'They all just move next door',icon:'<svg viewBox="0 0 100 100"><rect y="76" width="100" height="24" fill="#8fcf7a"/>'+TR(74,80,.95)+TR(92,82,.7,'#3f7d3a')+'<path d="M8 60 H42 M32 50 L44 60 L32 70" fill="none" stroke="#e2574c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>',m:'planet-move-easy'},
    {k:'shade',label:'Nothing, but there is less shade',icon:'<svg viewBox="0 0 100 100"><rect y="76" width="100" height="24" fill="#8fcf7a"/><circle cx="50" cy="38" r="17" fill="#ffd34d" stroke="#e0a82a" stroke-width="3"/><g stroke="#ffb02e" stroke-width="5" stroke-linecap="round"><path d="M50 8 V14 M50 62 V68 M20 38 H26 M74 38 H80 M29 17 L33 21 M67 55 L71 59 M71 17 L67 21 M33 55 L29 59"/></g></svg>',m:'planet-trees-only-shade'}]},
  toyTip:'Tap one thing that people do, then tap a box. Does it harm nature, or does it help? A wrong box sends it back with a clue.',
  toy:{type:'sort',prompt:'What people do: does it harm nature, or help it?',
    bins:[{id:'harm',label:'Harms nature'},{id:'help',label:'Helps nature'}],
    items:[
      {t:'Plastic bag in a river',bin:'harm',hint:'Plastic lasts for many years. Animals can get caught in it, or eat it.',m:'planet-too-small'},
      {t:'An owl nest box',bin:'help',hint:'It is a safe, dry hollow for a bird that has lost its tree.',m:'planet-move-easy'},
      {t:'Cutting down a forest',bin:'harm',hint:'Then there are fewer homes, and fewer kinds of living things.',m:'planet-trees-only-shade'},
      {t:'A seed bank',bin:'help',hint:'It keeps seeds safe and dry, so rare plants can be grown again.'},
      {t:'Sewage into a stream',bin:'harm',hint:'Sewage is the dirty water from drains and toilets. It harms fish and people.'},
      {t:'Walking or cycling',bin:'help',hint:'It uses no petrol, so less carbon dioxide goes into the air.',m:'planet-too-small'},
      {t:'Planting trees',bin:'help',hint:'Trees give homes and food. They take in carbon dioxide too.',m:'planet-trees-only-shade'},
      {t:'Burning lots of fuel',bin:'harm',hint:'It adds extra carbon dioxide to the air, and that warms the climate.',m:'planet-greenhouse-ozone'},
      {t:'A protected park',bin:'help',hint:'The trees are looked after there, and wild animals have a safer place.',m:'planet-move-easy'}
    ]},
  reveal:[
    {who:'kamran',face:'happy',scene:'forest',say:function(E){return E.pred==='move'?'You said they all just move next door. If only they could! The next forest is often full already. There may not be enough food and room for everybody.':E.pred==='shade'?'You said nothing, but there is less shade. Trees give much more than shade. They are food, homes and hiding places, all in one.':'You said they lose their homes and food. Yes. Some may find a new place, but the next forest is often full already.';}},
    {who:'idris',face:'think',say:'Harmful things that people put into the air, the water or the land are {{pollution}}. Plastic in a river. Dirty water from drains. Even too much fertiliser, the minerals that farmers give to plants.'},
    {who:'rafi',face:'think',say:'But fertiliser grows food! And I am in favour of food!'},
    {who:'idris',face:'happy',say:'So am I. Fertiliser and machines help to feed a lot of people. It is best to use just enough, so that less of it washes into the stream.'},
    {who:'idris',face:'think',say:'And there is the air. Some gases keep Earth warm, like a blanket. That is the greenhouse effect. It is natural, and we need it. But burning lots of fuel adds extra {{carbon-dioxide}}. The blanket gets thicker, and the climate gets warmer.'},
    {who:'kamran',face:'happy',say:'How many different kinds of living things live in a place is its {{biodiversity}}. This forest has pines, beetles, woodpeckers, ferns, fungi and more. When a forest is cut down, that number drops. And rain can wash the bare soil away.'},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'What about Panthera uncia, the snow leopard? Is anybody helping her?'},
    {who:'kamran',face:'happy',say:'Lots of people. Protecting living things and their homes is called {{conservation}}. Some parks protect snow leopards. And in some valleys of Pakistan, people look after the markhor, and now there are more of them than before.'},
    {who:'narrator',sky:'boxes',say:'Then up goes the ladder. Dr Idris and the children hold it steady at the bottom, and Kamran climbs. Tap, tap, tap. One owl box. Tap, tap, tap. Two.'},
    {who:'idris',face:'worry',sky:'boxes',say:'I am so sorry about the nails, trees. It is for a very good cause.'},
    {who:'inaya',face:'happy',holds:{inaya:'nest-box'},sky:'boxes',say:'And the logs of the old chinar are in a heap behind us. The beetles are moving in already.'},
    {who:'rafi',face:'smug',sky:'boxes',say:'Bread bin shut. Boxes up. Logs out. If the owls come back, our mice will not have the garden to themselves.'},
    {who:'kachu',face:'worry',sky:'boxes',say:'And now... owls?'},
    {who:'kamran',face:'smug',sky:'boxes',say:'Now we wait, Kachu. You are very good at that.'},
    {who:'rafi',face:'happy',sky:'boxes',say:'So: people can harm nature, but we can protect it too: plant trees, cut litter and give animals homes.'}
  ],
  why:[
    {q:'But WHY do people cut down forests at all?',a:'People need wood, and land for farms and houses. The trouble comes when too much is cut too fast. Planting new trees and leaving some forests alone both help.'},
    {q:'But WHY is a warmer climate a problem?',a:'Ice melts, the sea slowly rises, and some places get more floods or longer dry times. Living things that suit a cool place may lose their home. Using less fuel helps to slow it down.'},
    {q:'Does one owl box really help?',a:'It can help one pair of owls, and that is a lot, if you are an owl. A real box may stay empty for years before an owl finds it, so be patient. When many people each put up one box, a whole area can have owls again.'}
  ],
  turn:[
    {type:'teach',c:'planet-protect',q:'Kachu says: "People harm nature, and nobody can do anything about it." What do you tell her?',opts:['People can help too, with new trees and nest boxes',{t:'That is right: one person is much too small to help',m:'planet-too-small'},{t:'There is no problem: animals can just move away',m:'planet-move-easy'}],a:0,hint:'What did you see go up on the trees just now?',why:'People can protect nature too. Planting trees, cutting litter and putting up nest boxes all help, and small things add up.'},
    {type:'fill',c:'planet-protect',q:'People look after a mountain where snow leopards live, so that the leopards are safe. This work is called ___.',bank:[{t:'pollution',m:'planet-mixup'},'population','conservation'],a:'conservation',hint:'Does this work harm nature, or help it?',why:'Conservation protects nature. Pollution harms it. A population is all the living things of one kind in one place.',uses:['conservation']},
    {c:'planet-protect',q:'An old wood has high biodiversity. What does that mean?',opts:[{t:'It has a huge number of trees of one kind',m:'planet-biodiversity-one'},'It has many kinds of living things in it',{t:'It is very tidy, with no dead wood anywhere',m:'planet-tidy-best'}],a:1,hint:'Do you count the living things, or the kinds?',why:'Biodiversity is about how many different kinds there are. A field full of one plant has very low biodiversity.'},
    {c:'planet-harm',q:'Burning lots of coal, oil and gas adds extra carbon dioxide to the air. What does that do?',opts:[{t:'It makes the big hole in the ozone layer',m:'planet-greenhouse-ozone'},{t:'It starts a brand new greenhouse effect',m:'planet-greenhouse-bad'},'It makes the greenhouse effect stronger'],a:2,hint:'Earth had a warm blanket of gases long before there were cars.',why:'The greenhouse effect is natural. Extra carbon dioxide makes it stronger, so the climate gets warmer. The ozone hole is a different problem.'},
    {c:'planet-protect',q:'A park keeper wants more beetles and more birds in her park. What should she do with the fallen branches?',opts:['Leave some of them in a heap to rot',{t:'Clear all of them away to be neat',m:'planet-tidy-best'},{t:'Move the beetles to another park',m:'planet-move-easy'}],a:0,hint:'Who lived in the old chinar logs?',why:'Dead wood is food and shelter for beetles and fungi. Birds come to eat the beetles.'},
    {c:'planet-harm',q:'All the trees on a steep hill are cut down. Then it rains hard. What is most likely to happen?',opts:[{t:'Nothing much, as trees just give us shade',m:'planet-trees-only-shade'},'The rain may wash the soil down the hill','The bare soil will soak up all of the rain'],a:1,hint:'What do roots do under the ground?',why:'Roots hold the soil in place, and trees slow the rain down. Without them, soil can be washed away, and there can be floods.'},
    {transfer:true,c:'planet-protect',q:'A family has had a picnic on a beach. The bins there are full. What is the best thing to do with their rubbish?',opts:[{t:'Leave it: one small bag makes no difference',m:'planet-too-small'},{t:'Bury it neatly in the sand, out of sight',m:'planet-tidy-best'},'Take it home, and put it in a bin there'],a:2,hint:'Where will a plastic bag go when the wind blows or the sea comes in?',why:'Wind and waves carry litter into the sea, and plastic lasts for many years. Taking it home keeps the beach safe for everybody.'}
  ],
  more:[
    {type:'fill',c:'planet-harm',q:'Smoke, oil and litter can all harm living places. Harmful things like these are called ___.',bank:['pollution',{t:'conservation',m:'planet-mixup'},'biodiversity'],a:'pollution',why:'Pollution is harmful things that people put into the air, the water or the land.'},
    {c:'planet-harm',q:'A pond is filled in to make a car park. What happens to the frogs and dragonflies that lived there?',opts:[{t:'They are fine: they can share any other pond',m:'planet-move-easy'},'They lose the place where they feed and hide',{t:'They are glad: a car park is much tidier',m:'planet-tidy-best'}],a:1,why:'The pond was their habitat. Other ponds may be far away, or full already.'},
    {c:'planet-protect',q:'A girl walks to the shop, and does not ask for a lift in the car. How does that help nature?',opts:['A little less fuel is burned, and that adds up',{t:'It does not: one short trip is too small',m:'planet-too-small'},{t:'It mends the hole in the ozone layer a bit',m:'planet-greenhouse-ozone'}],a:0,why:'Burning less fuel puts less carbon dioxide into the air. One trip is small, but many trips by many people add up.'},
    {c:'planet-protect',q:'Some scientists keep the seeds of wild plants in a cold, dry store called a seed bank. Why?',opts:[{t:'So one kind of plant can cover all the land',m:'planet-biodiversity-one'},'So that wild birds have something to eat','So a rare plant can be grown again if it is lost'],a:2,why:'If a plant dies out in the wild, its seeds are still safe. Then it can be grown and planted again.'}
  ],
  recall:[
    {c:'habitat-features',q:'An adaptive feature helps a living thing to live in its home. Which animal would do best in a cold, fast river?',opts:[{t:'A goat, as it would soon grow a pair of fins',m:'habitat-grew-feature'},'A fish, as it already has fins and gills',{t:'Any animal, as one home is as good as another',m:'habitat-anywhere'}],a:1,hint:'Does needing a feature make it grow?',why:'Fins and gills are adaptive features, and a fish has them from the start. A goat would not grow fins, however long it stood in the river.'},
    {c:'carbon-cycle',q:'Coal is a fossil fuel, and it has a lot of carbon in it. When coal burns, where does most of the carbon go?',opts:['Into the air, as carbon dioxide','Into the ash that is left over',{t:'Into the fire, which soaks it up',m:'carbon-burning-takes-in'}],a:0,hint:'What comes out of a chimney?',why:'Burning puts carbon into the air as carbon dioxide. It had been stored under the ground for millions of years.'},
    {c:'microbe-yeast',q:'Dried yeast looks like brown dust. What happens when you give it warm water and sugar?',opts:[{t:'Nothing, as it has never been alive',m:'microbe-not-alive'},{t:'It grows roots and small green leaves',m:'microbe-yeast-plant'},'It wakes up, feeds and makes bubbles'],a:2,hint:'What does a dry seed do when it gets water?',why:'Yeast is a living fungus, and dried yeast is resting. With water, warmth and sugar it feeds, and lets out carbon dioxide.'}
  ],
  gadget:{id:'nest-box',name:'Nest Box',line:'Give a home, get a neighbour: an owl box brings the hunters back.'},
  next:{beats:[
    {who:'narrator',scene:'forest',sky:'boxes',say:'Nobody talks. Not even Rafi. One star comes out, and then another.'},
    {who:'kamran',face:'wow',sky:'owl',say:'There. On the second box. Do not move.'},
    {who:'narrator',sky:'owl',say:'A pale barn owl has landed, without a sound. It looks to the left. It looks to the right. It leans down, peeps into the hollow, and slips inside.'},
    {who:'rafi',face:'cheer',sky:'boxes',say:'I am cheering! I am cheering very, very quietly!'},
    {who:'kamran',face:'cheer',sky:'boxes',say:'Welcome home! SKREEEEE!'},
    {who:'idris',face:'happy',sky:'boxes',say:'Is that the kettle?'},
    {who:'narrator',scene:'glasshouse',sky:'day',say:'Back in the Glasshouse, Kachu’s winter box is ready, full of dry leaves. Somebody has put one dandelion on top.'},
    {who:'kachu',face:'happy',sky:'day',say:'Kachu... was... on time. Kachu... saw... the owl. Kachu... will dream... of owls.'},
    {who:'idris',face:'happy',sky:'day',say:'Sleep well, old friend. Four cases, and all four are solved. And we solved every one of them by noticing. So keep noticing, explorers.'}
  ],teaser:'...by you, outdoors! All four cases are solved, and this is the last chapter. Keep noticing.'}
});
})();
