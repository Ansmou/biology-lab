/* Biology, World 1 chapter 3 of 6, "Little Rooms" (cells, tissues, organs; total zoom = eyepiece x objective).
   Serial: "The Case of the Drooping Jasmine", clue 3: the jasmine peel looks shrunken under the microscope. Room 1.3. */
(function(){
/* ---------- the words this chapter introduces ---------- */
PL.word({id:'cell',w:'cell',say:'SEL',room:'1.3',mean:'A tiny room that every living thing is built from. Most cells are far too small to see without a microscope.',ex:'The thin skin of an onion is made of lots of cells side by side, like bricks in a wall.',root:'From the Latin "cella", a small room. A scientist called Robert Hooke used the word in 1665 when he saw the little boxes in a slice of cork.',ur:'خلیہ',formal:'The basic unit of all living things. Plant and animal cells both have a cell membrane, cytoplasm and a nucleus. Plant cells also have a cell wall, a large vacuole and, in the green parts, chloroplasts.'});
PL.word({id:'tissue',w:'tissue',say:'TISH-oo',room:'1.3',mean:'A group of the same kind of cell, joined together to do one job. The skin of a leaf is a tissue.',ex:'The thin skin of a leaf is a tissue: lots of cells of the same kind, side by side.',root:'From an old French word for "woven cloth". The cells of a tissue sit close together, like the threads in a cloth.',ur:'نسیج',formal:'A group of similar cells that work together to do one job, such as the epidermis of a leaf or muscle in an animal.'});
PL.word({id:'organ',w:'organ',say:'OR-gun',room:'1.3',mean:'A part of a living thing made of several tissues that work as a team. A leaf is an organ, and so is your heart.',ex:'The leaf is an organ: its skin, its veins and its green middle are different tissues working together.',root:'From the Greek "organon", which means a tool. An organ is a tool the living thing uses for one big job.',ur:'عضو',formal:'A structure made of several different tissues that work together to do a particular job, such as a leaf, a root, the stomach or the heart.'});

/* ---------- the ideas ---------- */
NEXT.concept({id:'cell-parts',name:'Cells: what living things are built from',world:'w1',room:'1.3',
  sum:'All living things, plants included, are built from tiny cells. Nearly all cells are too small to see without a microscope. Plant and animal cells have a thin skin, jelly and a nucleus (the control room). Plant cells also have a wall, a big sap bag and, in green parts, tiny green parts. Animal cells have no wall. The total zoom of a microscope is the eyepiece times the objective: 10 x 40 = 400.',
  dinner:'Onion skin cells have a wall but no green parts. Why no green parts? (Hardly any light gets inside an onion, so there is none for them to catch.) Why does a microscope say x400 when its lenses say x10 and x40? (The two zooms multiply.)',
  home:'Ask a grown-up to peel the thin skin from inside an onion layer. Hold it up to the window: it looks like a clear sheet. Can you see any cells? Then look together at a microscope picture of onion skin in a book or online, and spot the walls.'});
NEXT.concept({id:'cell-levels',name:'Cells, tissues, organs, the whole living thing',world:'w1',room:'1.3',
  sum:'Cells of one kind join into a tissue. Several tissues working together make an organ, such as a leaf. Several organs make the whole living thing. Each step is bigger than the last: cell, tissue, organ, whole plant.',
  dinner:'A leaf is an organ. Name one tissue inside it. (Its skin, or its green middle, or its veins.) Is your heart an organ too?',
  home:'Pick a flower or a leaf and name its levels out loud: one cell is smallest, then a tissue (the skin), then the organ (the leaf or the petal), then the whole plant. Draw the four steps as a staircase.'});

/* ---------- very common wrong ideas ---------- */
NEXT.misc({id:'cell-animalwall',c:'cell-parts',kid:'Animal cells have just a thin, soft skin round them. The stiff wall belongs to plant cells.',parent:'Your child may think animal cells have a cell wall. Only plant cells do (and fungi and bacteria, later).',talk:'Ask: "Which has a stiff box round each cell, a tomato or a tortoise? What does the box do for the plant?"'});
NEXT.misc({id:'cell-allgreen',c:'cell-parts',kid:'It is easy to think every plant cell is green inside. The tiny green parts sit in green places such as leaves, not in onion skin or roots.',parent:'Your child may think all plant cells contain chloroplasts. Root and onion skin cells do not.',talk:'Ask: "A carrot grows in the dark soil. Would its cells need tiny green parts that catch light?"'});
NEXT.misc({id:'cell-addzoom',c:'cell-parts',kid:'Picture something made 10 times bigger, then 10 times bigger again. That is 100, not 20, because the two zooms multiply.',parent:'Your child may have added the eyepiece and objective zoom instead of multiplying them.',talk:'Ask: "If the eyepiece makes things 10 times bigger and the objective 10 times bigger again, how many times bigger is that?"'});
NEXT.misc({id:'cell-eye',c:'cell-parts',kid:'Nearly all cells are far too small for eyes alone. That is why a microscope has lenses.',parent:'Your child may think cells can be seen without a microscope.',talk:'Ask: "Most cells are smaller than the dot at the end of this sentence. What would help you see them?"'});
NEXT.misc({id:'cell-plantsnone',c:'cell-parts',kid:'Look at the jasmine peel under the lens: little boxes with walls. Plants are made of cells too.',parent:'Your child may think only animals are made of cells.',talk:'Ask: "We peeled a leaf and saw little boxes. What were they?"'});
NEXT.misc({id:'cell-orderflip',c:'cell-levels',kid:'At first it can seem that an organ is smaller than a tissue. Cells make a tissue, and tissues make an organ.',parent:'Your child may mix up the order of tissue and organ.',talk:'Ask: "Which is made of which? Is a leaf made of tissues, or are tissues made of leaves?"'});
NEXT.misc({id:'cell-battery',c:'cell-parts',kid:'Many people first picture a battery or a prison room. In biology, a cell is the tiny room that living things are built from.',parent:'Your child may confuse a biology cell with a phone battery cell.',talk:'Ask: "Which cells are alive, the ones in a phone or the ones in a leaf?"'});

/* ---------- numbers the toy and the story share ----------
   Eyepiece x10 is fixed. Objective x4, x10 or x40. Total = 10 x objective = 40, 100 or 400.
   At total 40 the cells are tiny dots, at 100 the shapes show, at 400 the parts show.
   Four slides: onion skin (walls, nucleus, no green), pondweed leaf (plump, tiny green parts), animal cells (picture card, no wall),
   jasmine leaf (insides shrunken, pulled in from the wall). "Zoom out" strip: cell, tissue, organ (leaf), whole plant. */

function ico(inner){return '<svg viewBox="0 0 100 100" aria-hidden="true">'+inner+'</svg>';}
var ICO_YES=ico('<rect x="14" y="14" width="72" height="72" rx="8" fill="#e6f3cf" stroke="#4f8f3a" stroke-width="4"/><path d="M14 50 H86 M50 14 V86 M32 14 V86 M68 14 V86 M14 32 H86 M14 68 H86" stroke="#4f8f3a" stroke-width="2.5"/><circle cx="41" cy="41" r="4" fill="#2f9a3a"/><circle cx="59" cy="59" r="4" fill="#2f9a3a"/>');
var ICO_SOLID=ico('<rect x="14" y="14" width="72" height="72" rx="8" fill="#5fae4a" stroke="#3f7d3a" stroke-width="4"/>');
var ICO_ANI=ico('<circle cx="34" cy="40" r="17" fill="#f9d6d0" stroke="#d98c86" stroke-width="3"/><circle cx="64" cy="58" r="19" fill="#f9d6d0" stroke="#d98c86" stroke-width="3"/><circle cx="34" cy="40" r="5" fill="#9c5a8a"/><circle cx="64" cy="58" r="5" fill="#9c5a8a"/>');

NEXT.episode({
  id:'w1-cells',title:'Little Rooms',world:'w1',room:'1.3',age:'10+',scene:'glasshouse',
  concepts:['cell-parts','cell-levels'],
  words:['cell','tissue','organ'],

  hook:[
    {who:'narrator',say:'On the workbench stands the old brass microscope. Dr Idris peels a strip from a jasmine leaf, thinner than paper. It is leaf skin with a little of the green layer under it. He lays it on a glass slide.'},
    {who:'rafi',face:'wow',say:'A microscope! Are we going to look at prison cells? Or phone battery cells? Or, wait, bee cells in a honeycomb?'},
    {who:'idris',face:'smug',holds:{idris:'lens'},say:'Ha! Those are all cells, Rafi, but not the kind we want. The word "cell" comes from an old word for a small room. Today we hunt for tiny living rooms.'},
    {who:'inaya',face:'think',holds:{inaya:'sketchbook'},say:'Rule one: never point the mirror at the Sun. Bright sunlight through a lens can hurt eyes. We use soft light from the sky.'},
    {who:'rafi',face:'worry',say:'Wait, wait, wait! I looked at my hand all morning and I saw no rooms. Not one. Are they hiding?'},
    {who:'idris',face:'think',say:'They are far too small for eyes alone. The jasmine leaf looks smooth and green. So what is a leaf made of, inside?'}
  ],

  predict:{
    q:'Dr Idris puts the jasmine peel under the lens. Is the leaf made of anything smaller?',
    c:'cell-parts',truth:'yes',
    opts:[
      {k:'yes',label:'Yes: tiny rooms, called cells',icon:ICO_YES},
      {k:'solid',label:'No: it is solid green all through',icon:ICO_SOLID,m:'cell-plantsnone'},
      {k:'animals',label:'Only animals have cells',icon:ICO_ANI,m:'cell-plantsnone'}
    ]
  },
  toyTip:'Pick a slide and turn the lens up. Try two or more slides, then "Label the parts" and "Zoom out".',

  toy:function(api){
    var S=api.state,PI=Math.PI;
    var INK='#17395c',GREY='#46647f';
    var VX=160,VY=186,VR=128;                 /* the round view through the eyepiece */
    var CW=[11,30,80],CH=[8,21,56];          /* cell width and height at total x40 / x100 / x400 */
    var OBJ=[4,10,40];
    var NAMES=['onion skin','pondweed leaf','animal cells','jasmine leaf'];
    var NOTES=['Onion skin: cells in neat rows, like bricks.','Pondweed: plump cells with tiny green parts.','A picture card: soft, round cells with no wall.','Jasmine: the insides are shrunken and pulled in from the wall.'];
    S.obj=1;S.slide=0;S.lab=false;S.zo=false;S.zt=0;S.clock=0;S.seen={0:1};S.nseen=1;

    function total(){return 10*OBJ[S.obj];}
    function hash(i,j){var v=Math.sin(i*12.9898+j*78.233)*43758.5453;return v-Math.floor(v);}
    function legendItems(){
      var s=S.slide;
      if(s===0)return [['wall','#9a7648'],['jelly','#fbf3dd'],['sap bag','#e9f1dc'],['nucleus','#c9788a']];
      if(s===1)return [['wall','#4f8f3a'],['jelly','#e9f6d4'],['nucleus','#8a7aa8'],['green parts','#2f9a3a']];
      if(s===2)return [['jelly','#f9d6d0'],['nucleus','#9c5a8a'],['no wall!','#ffffff']];
      return [['wall','#4f8f3a'],['shrunken','#cfe8b0'],['gap','#f4f7ea'],['nucleus','#8a7aa8']];
    }

    function seeSlide(i){
      S.slide=i;
      if(!S.seen[i]){S.seen[i]=1;S.nseen++;}
      api.say(NOTES[i]+(S.obj<2?' Turn the lens up to see more.':''));
      if(S.nseen>=2)api.ran({slides:S.nseen,total:total(),slide:i});
    }
    api.stepper('Lens x4 · x10 · x40',1,3,2,function(v){
      S.obj=v-1;
      var z=S.obj;
      api.say('Total zoom: 10 x '+OBJ[z]+' = '+total()+'. '+(z===0?'The cells are tiny dots.':(z===1?'Now the cell shapes show.':'Now the parts show inside.')));
    });
    api.button('Onion skin',function(){seeSlide(0);});
    api.button('Pondweed leaf',function(){seeSlide(1);});
    api.button('Animal cells',function(){seeSlide(2);});
    api.button('Jasmine leaf',function(){seeSlide(3);});
    api.toggle('Label the parts',function(on){S.lab=on;});
    api.toggle('Zoom out',function(on){S.zo=on;S.zt=0;if(on)api.say('Watch: one cell, then a tissue, an organ, the whole plant.');});
    api.cleanup=function(){S.zo=false;};

    api.onTick(function(dt){
      dt=clamp(dt,.001,.05);S.clock+=dt;
      if(S.zo)S.zt+=dt;
    });

    /* ---- one cell, drawn at (cx,cy) with box w x h ---- */
    function cellAt(kind,cx,cy,w,h,z,i,j){
      var x0=cx-w/2,y0=cy-h/2,g,k,a;
      if(kind===2){                       /* animal: soft blob, no wall */
        var rx=w*(.42+.08*hash(i,j)),ry=h*(.42+.08*hash(j,i));
        ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,PI*2);ctx.fillStyle='#f9d6d0';ctx.fill();
        ctx.strokeStyle='#d98c86';ctx.lineWidth=z===2?3:1.5;ctx.stroke();
        if(z>=1)circ(cx+(hash(i,j)-.5)*rx*.5,cy+(hash(j,i)-.5)*ry*.5,z===2?10:3.5,'#9c5a8a');
        return;
      }
      /* plant cells have a wall (a rectangle) */
      rr2(x0,y0,w,h,z===2?6:2);
      ctx.fillStyle=kind===0?'#f6ead2':(kind===1?'#dff0c8':'#f4f7ea');ctx.fill();
      ctx.strokeStyle=kind===0?'#9a7648':'#4f8f3a';ctx.lineWidth=z===2?5:(z===1?2:1);ctx.stroke();
      if(z===0){
        if(kind===3){rr2(x0+2,y0+2,w-4,h-4,1);ctx.fillStyle='#cfe8b0';ctx.fill();}
        return;
      }
      if(kind===0){                       /* onion: jelly, big sap bag, nucleus, no green */
        if(z===1){circ(cx+w*.22,cy-h*.05,3,'#c9788a');return;}
        rr2(x0+6,y0+6,w-12,h-12,8);ctx.fillStyle='#fbf3dd';ctx.fill();
        rr2(x0+11,y0+11,w-36,h-22,8);ctx.fillStyle='#e9f1dc';ctx.fill();
        circ(cx+w/2-16,cy,8,'#c9788a');
      }else if(kind===1){                 /* pondweed: plump, jelly, tiny green parts */
        if(z===1){circ(x0+8,y0+7,3,'#2f9a3a');circ(x0+21,y0+8,3,'#2f9a3a');circ(x0+9,y0+15,3,'#2f9a3a');circ(x0+22,y0+15,3,'#2f9a3a');return;}
        rr2(x0+5,y0+5,w-10,h-10,8);ctx.fillStyle='#e9f6d4';ctx.fill();
        circ(cx,cy,9,'#8a7aa8');
        for(k=0;k<8;k++){a=k/8*PI*2+hash(i,j);ctx.beginPath();ctx.ellipse(cx+Math.cos(a)*(w*.3),cy+Math.sin(a)*(h*.3),7,4.5,a,0,PI*2);ctx.fillStyle='#2f9a3a';ctx.fill();}
      }else{                              /* jasmine: the insides shrunk away from the wall */
        g=z===2?14:6;
        if(z===1){rr2(x0+g,y0+g-1,w-2*g,h-2*g+2,5);ctx.fillStyle='#cfe8b0';ctx.fill();circ(cx,cy,2.5,'#8a7aa8');return;}
        rr2(x0+g,y0+g,w-2*g,h-2*g,16);ctx.fillStyle='#cfe8b0';ctx.fill();
        ctx.strokeStyle='#7fb070';ctx.lineWidth=2;ctx.stroke();
        circ(cx,cy,8,'#8a7aa8');
        for(k=0;k<5;k++){a=k/5*PI*2+hash(i,j);ctx.beginPath();ctx.ellipse(cx+Math.cos(a)*(w*.17),cy+Math.sin(a)*(h*.2),5,3.4,a,0,PI*2);ctx.fillStyle='#2f9a3a';ctx.fill();}
      }
    }

    /* ---- the round view with a field of cells ---- */
    function drawField(){
      var z=S.obj,w=CW[z],h=CH[z],R=Math.ceil(VR/h)+1,C=Math.ceil(VR/w)+1,r,c,off,hero;
      ctx.save();ctx.beginPath();ctx.arc(VX,VY,VR,0,PI*2);ctx.clip();
      ctx.fillStyle='#fffaf0';ctx.fillRect(VX-VR,VY-VR,2*VR,2*VR);
      for(r=-R;r<=R;r++){
        off=(S.slide===2)?0:((r&1)?w/2:0);
        for(c=-C;c<=C;c++)cellAt(S.slide,VX+c*w+off,VY+r*h,w,h,z,r,c);
      }
      if(S.lab&&z===2){
        ctx.setLineDash([6,5]);ctx.strokeStyle='#e2574c';ctx.lineWidth=3;
        rr2(VX-w/2-3,VY-h/2-3,w+6,h+6,8);ctx.stroke();ctx.setLineDash([]);
      }
      ctx.restore();
      ctx.strokeStyle='#3a2a1a';ctx.lineWidth=10;ctx.beginPath();ctx.arc(VX,VY,VR+5,0,PI*2);ctx.stroke();
      ctx.strokeStyle='#b9893f';ctx.lineWidth=3;ctx.beginPath();ctx.arc(VX,VY,VR+9,0,PI*2);ctx.stroke();
      if(S.slide===2){rr2(VX-60,VY+VR-34,120,28,8);ctx.fillStyle='rgba(255,253,246,.95)';ctx.fill();txt('picture card',VX,VY+VR-14,17,INK,'center');}
    }
    function para(s,x,y,w,size,col){ctx.font='700 '+size+'px Quicksand, sans-serif';ctx.fillStyle=col;ctx.textAlign='left';wrap(s,x,y,w,size+5);}
    function drawPanel(){
      var PX=312,PW=204,z=S.obj,L,i,y;
      panel(PX,8,PW,324,'rgba(255,253,246,.96)','#cfae86');
      txt(NAMES[S.slide],PX+PW/2,32,19,'#7a4a12','center');
      txt('eyepiece x10',PX+12,60,17,GREY,'left');
      txt('objective x'+OBJ[z],PX+12,84,17,GREY,'left');
      txt('10 x '+OBJ[z]+' = '+total(),PX+PW/2,118,24,INK,'center');
      txt('total x'+total(),PX+PW/2,142,17,'#2f6fb8','center');
      if(S.lab){
        if(z<2){para('Turn the lens up to x40 to see the parts.',PX+12,176,PW-24,17,GREY);return;}
        L=legendItems();
        for(i=0;i<L.length;i++){
          y=176+i*30;circ(PX+22,y-6,9,L[i][1],'#6b5a45',2);
          txt(L[i][0],PX+40,y,17,INK,'left');
        }
        if(S.slide===0)para('No green parts here.',PX+12,176+L.length*30+4,PW-24,17,GREY);
        else if(S.slide===3)para('Plump cells fill their walls. These do not.',PX+12,176+L.length*30+4,PW-24,17,GREY);
      }else{
        para(NOTES[S.slide],PX+12,176,PW-24,17,GREY);
        para(z===0?'At x'+total()+' cells are tiny dots.':(z===1?'Shapes show. Try x400!':'Try "Label the parts".'),PX+12,260,PW-24,17,'#2f6fb8');
      }
    }

    /* ---- the zoom-out strip: cell, tissue, organ, whole plant ---- */
    function drawZoomOut(){
      var st=Math.min(3,Math.floor(S.zt/.9)),xs=[8,138,268,398],pw=112,py=44,ph=150,i,x,r,c,a;
      var names=['cell','tissue','organ','whole plant'],caps=['(one room)','(a team)','(a leaf)','(all organs)'];
      var msg=['One cell: a tiny room, with a wall, jelly and a nucleus.','Cells of one kind joined together make a tissue.','Several tissues working together make an organ: the leaf.','Several organs together make the whole plant.'];
      for(i=0;i<=st;i++){
        x=xs[i];panel(x,py,pw,ph,'rgba(255,253,246,.96)','#cfae86');
        if(i===0){cellAt(0,x+pw/2,py+ph/2,84,60,2,0,0);}
        else if(i===1){
          for(r=0;r<5;r++)for(c=0;c<4;c++)cellAt(0,x+18+c*22+((r&1)?11:0),py+22+r*24,22,24,1,r,c);   /* 22 wide: every cell stays inside its card */
        }else if(i===2){
          ctx.beginPath();ctx.moveTo(x+14,py+ph/2+10);ctx.quadraticCurveTo(x+pw/2,py-10,x+pw-14,py+ph/2-30);ctx.quadraticCurveTo(x+pw/2+10,py+ph+6,x+14,py+ph/2+10);
          ctx.fillStyle='#64b058';ctx.fill();ctx.strokeStyle='#3f7d3a';ctx.lineWidth=3;ctx.stroke();
          line2(x+14,py+ph/2+10,x+pw-18,py+ph/2-28,'#3f7d3a',3);
          for(a=0;a<3;a++){line2(x+34+a*20,py+ph/2-2-a*7,x+44+a*20,py+ph/2-32-a*5,'#8fcf7a',2);line2(x+34+a*20,py+ph/2-2-a*7,x+46+a*20,py+ph/2+26-a*7,'#8fcf7a',2);}
        }else{
          ctx.fillStyle='#c4764a';ctx.beginPath();ctx.moveTo(x+36,py+ph-40);ctx.lineTo(x+76,py+ph-40);ctx.lineTo(x+70,py+ph-8);ctx.lineTo(x+42,py+ph-8);ctx.closePath();ctx.fill();
          line2(x+56,py+ph-40,x+56,py+36,'#3f7d3a',4);
          ctx.fillStyle='#64b058';
          ctx.beginPath();ctx.ellipse(x+36,py+58,20,10,-.5,0,PI*2);ctx.fill();
          ctx.beginPath();ctx.ellipse(x+78,py+74,20,10,.5,0,PI*2);ctx.fill();
          ctx.beginPath();ctx.ellipse(x+56,py+34,10,16,0,0,PI*2);ctx.fill();
          circ(x+56,py+28,6,'#fff6dc','#e8dcc8',2);
        }
        txt(names[i],x+pw/2,py+ph+24,19,INK,'center');
        txt(caps[i],x+pw/2,py+ph+46,17,GREY,'center');
        if(i>0)arrow(x-14,py+ph/2,x-2,py+ph/2,'#e2574c',3);
      }
      panel(8,py+ph+58,504,58,'rgba(255,253,246,.96)','#cfae86');
      para(msg[st],18,py+ph+82,484,17,INK);
    }

    api.onDraw(function(){
      ctx.fillStyle='#efe6d2';ctx.fillRect(0,0,520,340);
      ctx.fillStyle='#d9c7a2';ctx.fillRect(0,320,520,20);
      if(S.zo){drawZoomOut();txt('Zoom out',8,30,20,'#7a4a12','left');return;}
      drawField();drawPanel();
      txt('Microscope',8,26,19,'#7a4a12','left');
    });
  },

  reveal:[
    {who:'idris',face:'happy',say:function(E){return E.pred==='yes'?'You said tiny rooms. Yes! Look at the jasmine peel: it is made of them, packed side by side.':'The peel is not solid, and plants are not left out: look at the slide. It is packed with tiny rooms.';}},
    {who:'idris',face:'smug',holds:{idris:'lens'},say:'Each tiny room is a {{cell}}. Every {{living-thing|living thing}} is built from cells: plants, animals, you, even Rafi. Nearly all cells are too small for eyes alone, so we need the lenses.'},
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},say:'The onion skin is lovely. Onion, Allium sativum. Cells like bricks in a wall.'},
    {who:'idris',face:'smug',say:'That is garlic, Inaya. Onion is Allium cepa.'},
    {who:'rafi',face:'cheer',say:'Garlic! Garlic bread! Is it lunch yet?'},
    {who:'idris',face:'happy',say:'Look inside one onion cell. A stiff wall round the outside, soft jelly inside, and a nucleus: the control room that gives the cell its orders.'},
    {who:'idris',face:'think',say:'A thin skin round the jelly is the cell membrane. We meet it properly later. Plant cells also have a big sap bag, full of watery juice, that fills much of the cell.'},
    {who:'inaya',face:'think',say:'Pondweed has tiny green parts too, and the onion skin has none. Hardly any light gets inside an onion, so there is none for green parts to catch.'},
    {who:'idris',face:'happy',say:'Animal cells, on the picture card, have no wall, just the thin skin. That is true for the whole animal {{kingdom}}: for you, Rafi, and for Kachu.'},
    {who:'kachu',face:'wow',say:'Kachu... is made of cells? Even... shell?'},
    {who:'idris',face:'cheer',say:'Even your shell, Kachu. Living cells built it, and living cells keep it growing. Now, the lens: total zoom = eyepiece times objective. Eyepiece x10 and objective x40 make 10 x 40 = 400.'},
    {who:'inaya',face:'think',say:'At the smallest lens the cells were only tiny dots. At x400 the parts showed. Watch "Zoom out": cells of one kind join into a {{tissue}}. Tissues make an {{organ}}, like the leaf.'},
    {who:'rafi',face:'smug',say:'So my tummy is an organ? Cool. It is an empty organ.'},
    {who:'idris',face:'worry',say:'It is an organ, and it may stay empty a little longer. And my tea is cold. Again. Now look at the jasmine slide.'},
    {who:'inaya',face:'worry',say:'The plump pondweed cells fill their walls. The jasmine cells look shrunken, with their insides pulled away from the wall. Nobody knows why yet.'}
  ],

  why:[
    {q:'But WHY can I not see cells with my eyes?',a:'Most cells are smaller than the dot at the end of this sentence. A lens bends light to make a small thing look bigger. Two lenses together make it look much bigger still.'},
    {q:'But WHY do plant cells have a wall?',a:'The wall is a stiff box round each plant cell. Plants have no bones, so the walls help to hold up the stem and the leaf, like the frame of a tent.'},
    {q:'But WHY are green parts only in some cells?',a:'The tiny green parts catch light, so they are found in green places, like the leaves. Cells deep in the roots or inside an onion get hardly any light, and they have none. We will see what they do next.'}
  ],

  turn:[
    {type:'teach',c:'cell-parts',q:'Kachu asks: "What are living things built from, and how can we see them?" What do you tell her?',
      opts:[{t:'Tiny cells, big enough to see with your eyes alone',m:'cell-eye'},'Tiny cells, and nearly all need a microscope to be seen',{t:'Cells in animals only, as plants are not made of any',m:'cell-plantsnone'}],a:1,
      hint:'Think of the jasmine peel. Could Rafi see the rooms in his hand?',
      why:'Living things are built from cells, plants too. Nearly all cells are so small that you need the lenses of a microscope to see them.'},
    {type:'num',c:'cell-parts',q:'The eyepiece is x10 and the objective lens is x10. What is the total zoom?',a:100,unit:'times bigger',min:0,max:150,step:5,wrong:{'20':'cell-addzoom'},
      hint:'The two zooms are multiplied, not added. Check the sum line on the toy.',
      why:'Total zoom = eyepiece x objective = 10 x 10 = 100. Adding them (20) is a mix-up.'},
    {c:'cell-parts',q:'Rafi asks: "Do my cells have walls, like the onion cells?" What do you say?',
      opts:['No: animal cells have no wall at all',{t:'Yes: all cells have walls, yours too',m:'cell-animalwall'},{t:'No, and onion cells have no wall either'}],a:0,
      hint:'Look at the picture card. Was there a stiff box round each animal cell?',
      why:'Animal cells have a thin, soft skin but no wall. Plant cells, like onion cells, have a stiff wall as well.'},
    {c:'cell-parts',q:'A cell from a carrot root, deep in dark soil, is put under the lens. Does it have tiny green parts?',
      opts:[{t:'Yes: every plant cell is green inside',m:'cell-allgreen'},{t:'Yes: they help it grow in the dark'},'No: only green parts have them'],a:2,
      hint:'Remember the onion skin. Did it have any green parts?',
      why:'The tiny green parts catch light, so they sit in green parts such as leaves. A root in the dark has none, like the onion skin.'},
    {c:'cell-levels',q:'Which of these is the biggest?',
      opts:[{t:'A tissue of the leaf, such as its skin',m:'cell-orderflip'},'The leaf, which is a whole organ','One cell of the leaf'],a:1,
      hint:'Cells make a tissue. Tissues make an organ. Which step comes last?',
      why:'Cells make tissues, and tissues make an organ. So the leaf is bigger than any tissue inside it.'},
    {type:'num',hard:true,c:'cell-parts',q:'Inaya used the x400 total. She switches to the x4 objective lens, with the same eyepiece. What is the total now?',
      a:40,unit:'times bigger',min:0,max:60,step:2,wrong:{'14':'cell-addzoom'},
      hint:'The eyepiece stays x10. Multiply it by the new objective.',
      why:'Total zoom = eyepiece x objective = 10 x 4 = 40. Adding gives 14, which is wrong.'},
    {c:'cell-parts',transfer:true,q:'A phone advert says "New cell inside!" Which one is a cell in the biology sense?',
      opts:[{t:'The battery that powers the phone',m:'cell-battery'},'The small room where a prisoner is locked up','The tiny building block of a living leaf'],a:2,
      hint:'Which of these is part of a living thing?',
      why:'In biology a cell is the tiny room that living things are built from. A battery cell and a prison cell are different things.'}
  ],

  more:[
    {c:'cell-parts',q:'A slide shows cells with a stiff wall round each one. What could they have come from?',
      opts:[{t:'A kitten, as animal cells have walls',m:'cell-animalwall'},'A cabbage, as plant cells have walls',{t:'A snail, as plants are not made of cells',m:'cell-plantsnone'}],a:1,
      why:'Plant cells, such as cabbage cells, have a stiff wall. Animal cells, such as those of a kitten or a snail, have no wall.'},
    {type:'num',c:'cell-parts',q:'A school microscope has an eyepiece of x5 and an objective lens of x10. What is the total zoom?',a:50,unit:'times bigger',min:0,max:100,step:1,wrong:{'15':'cell-addzoom'},
      why:'Total zoom = eyepiece x objective = 5 x 10 = 50. The two zooms multiply.'},
    {c:'cell-levels',q:'Many skin cells of one kind join together to do one job. What do they make?',
      opts:[{t:'An organ, made before a tissue',m:'cell-orderflip'},'One much larger single cell','A tissue, a team of one kind of cell'],a:2,
      why:'Cells of one kind joined together make a tissue. Several tissues then work together as an organ.'},
    {c:'cell-levels',q:'Your stomach is an organ. What is it made of?',
      opts:['Several tissues working as a team',{t:'One tissue that is bigger than it is',m:'cell-orderflip'},'One giant cell doing every job'],a:0,
      why:'An organ is made of several tissues working together, and each tissue is made of many cells.'}
  ],

  recall:[
    {c:'alive-signs',q:'A hedgehog sleeps for most of the winter and hardly moves. It still does "respiration", one of the seven signs of life. What is respiration?',
      opts:[{t:'Just breathing air in and out',m:'alive-breathing'},'Getting energy out of food','Getting rid of waste'],a:1,
      hint:'Even a sleeping body needs something to keep it going. Where does that come from?',
      why:'Respiration means getting energy out of food. Living things, even sleeping ones, do it all the time. Breathing helps, but it is not the whole job.'},
    {c:'key-groups',q:'A garden spider has 8 legs and 2 body parts. Is it an insect?',
      opts:[{t:'Yes: small things with legs are insects',m:'key-spiderinsect'},'Yes: it spins webs, as some insects do','No: insects have 6 legs and 3 body parts'],a:2,
      hint:'Count the legs. How many does an insect have?',
      why:'Insects have 6 legs and 3 body parts. A spider has 8 legs and 2 body parts, so it is not an insect.'},
    {type:'num',c:'key-names',q:'A key has to name 5 creatures, using yes-or-no questions. How many questions must the key have?',a:4,unit:'questions',min:1,max:8,step:1,wrong:{'5':'key-oneeach'},
      hint:'Six things needed five questions. How many does one fewer thing need?',
      why:'A key for 5 creatures needs 4 questions, one fewer than the number of creatures. Not one question for each creature.'}
  ],

  gadget:{id:'microscope-slide',name:'Microscope Slide',line:'A thin peel, a drop of water, and a whole city of little rooms.'},

  next:{
    beats:[
      {who:'inaya',face:'worry',say:'The jasmine cells look squashed, pulled in from their walls. Is the poor plant starving?'},
      {who:'rafi',face:'wow',say:'Starving! I know that feeling. What does a plant even eat? Soil?'},
      {who:'idris',face:'smug',say:'Tomorrow we find out. Bring a jar, some pondweed and the brightest lamp we have.'}
    ],
    teaser:'Is the jasmine hungry?'
  }
});
})();
