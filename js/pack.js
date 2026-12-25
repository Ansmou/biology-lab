/* Story Lab: the SUBJECT PACK (runtime part). Everything subject-dependent that the engine needs lives here.
   The engine files (core, brain, engine, art, sfx, simlib, toykit) must never name a subject, a cast member or a world.
   Full format: references/pack-format.md in the story-lab skill. Subject: Biology.
   Planning notes (outside git): biology-notes/PACK.md, PLAN.md and BRIEFING-WORLD1.md. */
window.PACK={
  /* ---- identity ---- */
  subject:'Biology',                                   /* shown on the grown-ups page */
  syllabus:'A first look, mapped to Cambridge IGCSE 0610 Core (foundation coverage only)',
  title:'Biology',                                     /* browser tab + og title (index.html <title> must match) */
  sign:['Dr Idris’s','Glasshouse'],                    /* the wooden sign on the home screen: small line, big line */
  keyPrefix:'bioLab_',                                 /* NEVER change after publishing */
  voiceLang:'en-GB',
  wordsLabel:'biology words',
  openWorlds:true,                                     /* every world's first chapter is open from the start */

  /* ---- the cast (the Glasshouse in Chinar Hill Garden, a made-up botanical garden on a hillside).
     nasreen, yusuf, shabnam and kamran are GUESTS: not on PACK.stage, they join chapters via episode.guest / beat who. ---- */
  cast:{
    idris:{name:'Dr Idris',art:'idris',color:'#b9dba0',voice:[140,.35],hold:'lens'},
    rafi:{name:'Rafi',art:'rafi',color:'#ffb59a',voice:[400,.45],hold:'net'},
    inaya:{name:'Inaya',art:'inaya',color:'#c9c2f4',voice:[320,.38],hold:'sketchbook'},
    kachu:{name:'Kachu',art:'kachu',color:'#d6c68a',voice:[210,.3],small:true,sfx:'thud'},   /* her call: a soft, low knock, like a shell on a flowerpot */
    nasreen:{name:'Nasreen Apa',art:'nasreen',color:'#a9d8a0',voice:[250,.38],hold:'trowel'},
    yusuf:{name:'Baba Yusuf',art:'yusuf',color:'#f3e6b0',voice:[120,.35],hold:'frame'},
    shabnam:{name:'Nurse Shabnam',art:'shabnam',color:'#a9d3ee',voice:[280,.4],hold:'stethoscope'},
    kamran:{name:'Ranger Kamran',art:'kamran',color:'#b7c98a',voice:[170,.4],hold:'binoculars'},
    narrator:{name:'The story',color:'#e8dcc8',voice:[230,.2]}
  },
  roles:{teacher:'idris',asker:'rafi',pupil:'kachu',riddler:'inaya'},
  avatars:['rafi','inaya','kachu'],                    /* buddies on the "Who is exploring?" screen */
  /* all inside x 226..574: that is all a tall phone shows. Kachu stands on the floor at the right.
     withGuest: where everyone stands when a guest (Nasreen Apa and the later guests) joins, so nobody is cut off on a phone. */
  stage:{people:{rafi:[280,.86],idris:[384,.98],inaya:[488,.86]},small:{kachu:[553,332,.45]},
    withGuest:{people:{rafi:[266,.64],idris:[340,.73],inaya:[414,.64]},small:{kachu:[556,332,.38]},guest:[492,.75]}},
  backLabel:'Glasshouse',                              /* not read by the shared engine yet (its back buttons say "Workshop"); kept for when it is */
  scene:'glasshouse',                                  /* the home scene; chapters and beats move elsewhere with scene:'meadow' etc. */

  /* ---- worlds: one crate each on the bench, in bench order ---- */
  worlds:[
    {id:'w1',name:'The Green Glasshouse',prop:'jasmine-pot',serial:'The Case of the Drooping Jasmine'},
    {id:'w2',name:'Wings and Seeds',prop:'apricot-branch',serial:'The Case of the Empty Branches'},
    {id:'w3',name:'The Amazing Body',prop:'football',serial:'The Case of the Puffed-Out Team'},
    {id:'w4',name:'The Web of Life',prop:'owl-feather',serial:'The Case of the Missing Owls'}
  ],

  /* ---- words the engine says (in the cast's voice) ---- */
  text:{
    greets:['Salaam, {name}! The Glasshouse is warm today.','{name}! Kachu has been waiting... slowly.','Welcome back, {name}. Let’s ask the leaves.'],
    soon:['This crate is still being packed. Come back soon!','Not ready yet. Kachu is asleep on the packing list.'],
    riddleCrate:'Inaya’s Riddles',
    riddleIntro:['Inaya taps her sketchbook. “Riddle time! Solve it to open the crate.”','Inaya holds the gate shut with one finger. “Riddle first. Then the story.”'],
    riddleOpen:'Inaya grins. Riddle time!',
    riddleDone:'Inaya draws a tiny tick in her sketchbook. “Solved! Kachu is very impressed.”',
    riddleStep:'Inaya steps aside. Click! The crate is open.',
    confHint:'How sure are you? Be honest: scientists are!',
    turnIntro:'Your turn, explorer!',
    gadgetTitle:'New gadget!',
    gadgetBtn:'Put it on the workbench ➤',
    askWho:'a grown-up'
  },

  /* ---- the home-language helper on word cards: OFF (owner's decision, 22 Dec 2026). Writers add no ur:'...' words.
        The ur words already in the World 1 chapter files stay there, unused. ---- */
  helper:null,

  /* ---- the grown-ups page ---- */
  grownups:{note:'A first look at biology from the basics, in short stories with toys. Foundation coverage only, mapped to Cambridge IGCSE Biology 0610 Core topics; it does not prepare for an exam. Human reproduction and puberty are not in the app: they are left for families. Evolution is told with plants and animals; human origins are left for families. Every “try it at home” idea is meant to be done with a grown-up. Some numbers in the toys are pretend, and the screen says so. The chapters about food, germs and medicines give general knowledge, not medical advice. Chinar Hill Garden and the Glasshouse are made up.',links:[]},

  /* ---- a button on the home bench that leaves for the family hub. The hub has no Biology page yet, so it goes to the hub's front page:
        change href to '/learnwithfamza/biology/' when that page exists ---- */
  homeLink:{text:'🦉 Back to Learn with Famza',href:'/learnwithfamza/biology/'},

  /* ---- toy types this subject uses (the checker fails an episode that uses another one) ---- */
  toyTypes:['canvas','sort']
};
