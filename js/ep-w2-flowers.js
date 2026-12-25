/* Biology, World 2 "Wings and Seeds", chapter 3: Flowers at Work (8+). Toy: Spring Replay (canvas). Clue 3 of "The Case of the Empty Branches":
   no pollen, no fruit, so Row 1's blossom got no pollen.
   Family standard: flower parts named here are petals, nectar, pollen and "the middle of the flower", nothing else.
   Numbers the toy and the story share (pretend): 10 apricot flowers; warm day 10 apricots, 5 flowers bagged 5, cold day (6 or 10 °C) 0. */
(function(){
PL.word({id:'pollen',w:'pollen',say:'POL-un',room:'2.3',mean:'A fine dust made by flowers, often yellow. Insects or the wind carry it from flower to flower.',ex:'The bee came home with yellow pollen on her legs.',root:'From a Latin word, pollen, which means fine flour or dust.',formal:'Pollen is the fine powder made by flowers. It is carried from flower to flower in pollination.'});
PL.word({id:'pollination',w:'pollination',say:'pol-ih-NAY-shun',room:'2.3',mean:'Pollen being carried from flower to flower, by insects or by the wind.',ex:'After pollination, the petals drop and a small fruit begins to grow.',root:'From the word pollen.',formal:'Pollination is the transfer of pollen from flower to flower, for example by insects or by wind.'});
PL.word({id:'nectar',w:'nectar',say:'NEK-tar',room:'2.3',mean:'The sweet juice in a flower. Bees drink it and turn it into honey.',ex:'The bee pushed her head into the flower to drink the nectar.',root:'From a Greek word, nektar, the name of a wonderful drink in old stories.',formal:'Nectar is a sugary liquid made by flowers that attracts insects and other visitors.'});

NEXT.concept({id:'pollen-move',name:'Pollen on the move',world:'w2',room:'2.3',sum:'Pollination is pollen being carried from flower to flower. Bees and other insects carry it when they visit for nectar. The wind carries the pollen of plants such as grass.',dinner:'What does a bee get from a flower, and what does the flower get from the bee?',home:'With a grown-up, stand still near some flowers for five minutes on a warm day. Count the visitors. Look, do not touch.'});
NEXT.concept({id:'pollen-fruit',name:'From flower to fruit',world:'w2',room:'2.3',sum:'After pollen arrives, the petals drop and a fruit grows where the flower was, with a seed inside. Apricots, like most fruit, need pollen: no pollen, no fruit.',dinner:'An apricot tree is full of blossom but gets no pollen. What will you see on it in summer?',home:'Look at the end of an apple, a pear or a courgette, away from the stalk. With a grown-up, find the dry little bits where the flower used to be.'});

NEXT.misc({id:'pollen-beesmake',c:'pollen-fruit',kid:'A bee does not make the fruit. She carries the pollen, and the plant grows the fruit.',parent:'Your child may think the bee makes the fruit.',talk:'Ask: what does the bee bring to the flower? Who does the growing after that?'});
NEXT.misc({id:'pollen-pretty',c:'pollen-move',kid:'Look at who visits a bright flower: bees, butterflies and beetles. Bright petals and sweet nectar bring them in.',parent:'Your child may think petals are there just to look nice for people.',talk:'Ask: who else sees the bright petals? What do they come for, and what do they carry away?'});
NEXT.misc({id:'pollen-nopollen',c:'pollen-fruit',kid:'It is easy to think fruit grows whatever happens. An apricot flower that gets no pollen grows no apricot.',parent:'Your child may think every flower turns into a fruit.',talk:'Ask: in the toy, what was different about the five flowers in bags? What grew there?'});
NEXT.misc({id:'pollen-petalsfruit',c:'pollen-fruit',kid:'Petals drop to the ground. The fruit grows from the middle of the flower.',parent:'Your child may think the petals turn into the fruit.',talk:'Ask: what lies on the ground under a tree after the blossom? So can it be the fruit?'});
NEXT.misc({id:'pollen-onlybees',c:'pollen-move',kid:'Lots of people think of bees first. Butterflies, beetles, some birds and the wind carry pollen too.',parent:'Your child may think bees are the only carriers of pollen.',talk:'Ask: grass has no bright petals. What could carry its pollen on a breezy day?'});
NEXT.misc({id:'pollen-anyweather',c:'pollen-move',kid:'On a cold day most bees stay in the hive. Then hardly any pollen is carried.',parent:'Your child may think bees fly in any weather.',talk:'Ask: in the toy, what did the bee say at 6 °C? What happened to the flowers?'});

NEXT.episode({
  id:'w2-flowers',title:'Flowers at Work',world:'w2',room:'2.3',age:'8+',
  concepts:['pollen-move','pollen-fruit'],words:['pollen','pollination','nectar'],
  scene:'orchard',guest:'yusuf',
  hook:[
    {who:'narrator',say:'Under the apricot trees, the clover is humming with bees. The apricot blossom is long gone. Everyone has a veil on and sits as still as a stone.'},
    {who:'rafi',face:'wow',say:'Look at her legs! Big, dusty lumps! That bee is stealing something! Stop, thief!'},
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},say:'That is a honeybee, Rafi. Apis melli-flora.'},
    {who:'yusuf',face:'smug',say:'Nearly. She will not mind.'},
    {who:'inaya',face:'worry',say:'Oh. Apis mellifera. Please nobody look while I rub that out.'},
    {who:'kachu',face:'think',say:'Dusty... bee. Is it... dandelion?'},
    {who:'yusuf',face:'happy',say:'It is clover today, Kachu. But my bees love dandelions too. And no bee is a thief. She and the flower have a deal. Each one gets something.'},
    {who:'rafi',face:'think',say:'Wait, wait, wait. Row 1 has no apricots. So... did the apricot flowers need the bees?'}
  ],
  predict:{q:'In spring, no bee or other visitor comes to one of Baba Yusuf’s apricot flowers. What happens there?',c:'pollen-fruit',truth:'none',opts:[
    {k:'none',label:'No apricot grows',icon:'<svg viewBox="0 0 100 100"><path d="M6 40 Q50 24 94 36" fill="none" stroke="#6b4426" stroke-width="8" stroke-linecap="round"/><path d="M50 33 V52" stroke="#6b4426" stroke-width="4" stroke-linecap="round"/><ellipse cx="30" cy="46" rx="7" ry="13" fill="#64b058" transform="rotate(24 30 46)"/><ellipse cx="72" cy="44" rx="7" ry="13" fill="#4f9a47" transform="rotate(-20 72 44)"/></svg>'},
    {k:'grows',label:'An apricot grows anyway',icon:'<svg viewBox="0 0 100 100"><path d="M6 40 Q50 24 94 36" fill="none" stroke="#6b4426" stroke-width="8" stroke-linecap="round"/><path d="M50 33 V46" stroke="#6b4426" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="64" r="19" fill="#f5a13c" stroke="#c97a1c" stroke-width="3"/><path d="M50 46 Q42 64 50 82" fill="none" stroke="#c97a1c" stroke-width="2.5"/><ellipse cx="26" cy="46" rx="7" ry="13" fill="#64b058" transform="rotate(24 26 46)"/></svg>',m:'pollen-nopollen'}]},
  toyTip:'Press Fly the bee and wait for summer. Then change the weather, or bag 5 flowers, and fly her again. You can also tap one flower to send her there.',
  toy:function(api){
    var S=api.state,INK='#17395c',GREY='#46647f',PI=Math.PI;
    var TEMP=[6,10,14,18,22];
    /* ten flowers on one branch: x, y of the middle of each flower */
    var FL=[[62,176],[104,118],[148,170],[192,108],[236,164],[280,104],[324,158],[368,102],[412,152],[458,106]];
    S.ti=3;S.bag=false;S.show=false;S.t=0;S.phase='spring';S.pt=0;S.bee={x:474,y:262};S.dust=[];S.got=[];S.queue=[];S.go=false;S.fruit=0;S.note=0;
    function bagged(i){return S.bag&&i%2===1;}
    function spring(){var i;S.phase='spring';S.pt=0;S.go=false;S.queue=[];S.got=[];S.dust=[];S.bee.x=474;S.bee.y=262;S.note=0;for(i=0;i<10;i++)S.got.push(false);}
    spring();
    function cold(){return TEMP[S.ti]<12;}
    api.button('Fly the bee ▶',function(){
      var i;branch();if(S.phase==='summer')spring();
      S.go=true;S.queue=[];S.note=0;
      if(!cold())for(i=0;i<10;i++)if(!bagged(i)&&!S.got[i])S.queue.push(i);
    },'go big');
    api.stepper('Weather',1,5,4,function(v){S.ti=v-1;branch();spring();api.say(TEMP[S.ti]+' °C, pretend spring day.'+(cold()?' Brrr. Below about 12 °C, bees mostly stay in the hive.':' Warm enough for bees.'));});
    api.toggle('Bag 5 flowers',function(on){S.bag=on;branch();spring();api.say(on?'Five flowers are in fine net bags. No bee can get in.':'The bags are off again.');});
    var pics=api.toggle('Flower to fruit',function(on){S.show=on;});
    /* any other control goes back to the branch, so no press happens unseen behind the four pictures */
    function branch(){if(S.show&&pics&&pics.click)pics.click();S.show=false;}
    api.onPointer({down:function(x,y){
      if(S.show||S.go||S.phase!=='spring')return;
      var i,best=-1,bd=34;for(i=0;i<10;i++){var d=Math.hypot(x-FL[i][0],y-FL[i][1]);if(d<bd){bd=d;best=i;}}
      if(best<0)return;
      if(cold()){S.note=2.4;return;}
      if(bagged(best)){api.say('That flower is in a bag. The bee cannot reach it.');return;}
      if(S.queue.indexOf(best)<0&&!S.got[best])S.queue.push(best);
    }});
    api.onTick(function(dt){
      dt=clamp(dt,.001,.1);S.t+=dt;if(S.note>0)S.note-=dt;
      var i,f,d,sp=S.go?470:300;
      if(S.phase==='spring'){
        if(S.queue.length){
          f=FL[S.queue[0]];d=Math.hypot(f[0]-S.bee.x,f[1]-12-S.bee.y);
          if(d<8){i=S.queue.shift();S.got[i]=true;S.pt=0;}
          else{S.bee.x+=(f[0]-S.bee.x)/d*Math.min(d,sp*dt);S.bee.y+=(f[1]-12-S.bee.y)/d*Math.min(d,sp*dt);}
        }else if(S.go){
          S.pt+=dt;
          if(cold())S.note=1;else{S.bee.x+=(474-S.bee.x)*Math.min(1,dt*4);S.bee.y+=(262-S.bee.y)*Math.min(1,dt*4);}
          if(S.pt>(cold()?2:.9)){S.phase='summer';S.pt=0;S.go=false;S.note=0;S.fruit=0;for(i=0;i<10;i++)if(S.got[i])S.fruit++;}
        }
      }else{
        if(S.pt<1.6){S.pt+=dt;if(S.pt>=1.6){
          api.ran({temp:TEMP[S.ti],bagged:S.bag,fruit:S.fruit});
          api.say(S.fruit+' out of 10 flowers became apricots. '+(S.fruit===0?'No pollen was carried, so no fruit grew.':S.fruit===10?'Every flower got pollen.':'The flowers in bags got no pollen.'));
        }}
      }
    });
    function petals(x,y,s,col){var i,a;for(i=0;i<5;i++){a=-PI/2+i*PI*2/5;ctx.beginPath();ctx.ellipse(x+Math.cos(a)*10*s,y+Math.sin(a)*10*s,9*s,7.5*s,a,0,PI*2);ctx.fillStyle=col||'#fbd9e2';ctx.fill();ctx.strokeStyle='#e3a3b4';ctx.lineWidth=1.4;ctx.stroke();}circ(x,y,6*s,'#e8b04a');}
    function bee(x,y,s){
      ctx.save();ctx.translate(x,y);ctx.scale(-s,s);var fl=Math.sin(S.t*32)*.25;
      ctx.fillStyle='rgba(214,236,250,.95)';ctx.strokeStyle='#8fb8d0';ctx.lineWidth=1.5;
      ctx.beginPath();ctx.ellipse(-3,-13,7,12,-.5+fl,0,PI*2);ctx.fill();ctx.stroke();ctx.beginPath();ctx.ellipse(6,-13,7,12,.35-fl,0,PI*2);ctx.fill();ctx.stroke();
      ctx.beginPath();ctx.ellipse(0,0,17,10,0,0,PI*2);ctx.fillStyle='#f2b134';ctx.fill();ctx.strokeStyle='#6b4426';ctx.lineWidth=2;ctx.stroke();
      ctx.fillStyle='#4a2f1a';ctx.fillRect(-8,-9,5,18);ctx.fillRect(1,-9.5,5,19);circ(16,-1,7,'#6b4426');circ(18,-3,1.8,'#fff');
      circ(-4,12,4,'#ffd23a','#c9912f',1);circ(5,12,4,'#ffd23a','#c9912f',1);ctx.restore();
    }
    function apricot(x,y,r,col){circ(x,y,r,col||'#f5a13c','#c97a1c',2);ctx.beginPath();ctx.moveTo(x,y-r);ctx.quadraticCurveTo(x-r*.5,y,x,y+r);ctx.strokeStyle='rgba(160,90,20,.6)';ctx.lineWidth=2;ctx.stroke();}
    function leaf(x,y,a,s){ctx.beginPath();ctx.ellipse(x,y,14*s,6*s,a,0,PI*2);ctx.fillStyle='#5fa84f';ctx.fill();}
    function hive(){
      ctx.fillStyle='#6b4426';ctx.fillRect(444,304,7,18);ctx.fillRect(498,304,7,18);
      rr2(436,254,78,52,5);ctx.fillStyle='#fbfaf4';ctx.fill();ctx.strokeStyle='#b8b09a';ctx.lineWidth=3;ctx.stroke();
      ctx.fillStyle='#8e9aa6';ctx.beginPath();ctx.moveTo(428,256);ctx.lineTo(475,236);ctx.lineTo(522,256);ctx.closePath();ctx.fill();
      rr2(458,284,34,12,5);ctx.fillStyle='#3a2a1a';ctx.fill();
    }
    function fourSteps(){
      var i,x,ts=['1 flower open','2 pollen comes','3 petals drop','4 fruit grows'];
      ctx.fillStyle='#fffaf0';ctx.fillRect(0,0,520,340);
      txt('From flower to fruit',260,30,21,INK,'center');
      for(i=0;i<4;i++){
        x=8+i*127;panel(x,46,123,226,'#eaf5e0','#b9cfa6');
        ctx.strokeStyle='#6b4426';ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x+61,60);ctx.lineTo(x+61,112);ctx.stroke();
        txt(ts[i].slice(2),x+61,262,17,INK,'center');circ(x+18,64,13,'#ffd166','#c9912f',2);txt(ts[i][0],x+18,70,17,INK,'center');
      }
      petals(69,148,2);txt('petals',69,208,17,'#a2476a','center');txt('+ nectar',69,232,17,'#a2476a','center');
      petals(196,156,2);bee(210,126,1);for(i=0;i<6;i++)circ(188+i*3.4,156+((i*7)%9)-4,2.6,'#ffd23a','#c9912f',1);txt('pollen:',196,214,17,'#8a6a10','center');txt('a fine dust',196,236,17,'#8a6a10','center');
      circ(323,132,11,'#8fb85a','#5f8f3f',2);for(i=0;i<5;i++){var yy=160+((S.t*34+i*17)%72);ctx.beginPath();ctx.ellipse(286+i*18,yy,9,6,S.t+i,0,PI*2);ctx.fillStyle='#fbd9e2';ctx.fill();ctx.strokeStyle='#e3a3b4';ctx.lineWidth=1.4;ctx.stroke();}
      apricot(450,154,36,'#a9c95a');ctx.beginPath();ctx.ellipse(450,156,14,19,0,0,PI*2);ctx.fillStyle='#a8784a';ctx.fill();ctx.strokeStyle='#6b4426';ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.ellipse(450,157,6,10,0,0,PI*2);ctx.fillStyle='#f4e2c0';ctx.fill();
      txt('stone, with a',450,214,17,'#6b4426','center');txt('seed inside',450,236,17,'#6b4426','center');
      txt('Later the green fruit swells and turns orange.',260,304,18,GREY,'center');
    }
    api.onDraw(function(){
      var i,f,sum=S.phase==='summer',g=sum?clamp(S.pt/1.6,0,1):0,n=0;
      if(S.show){fourSteps();return;}
      ctx.fillStyle=sum?'#cfeaf7':cold()?'#c9d3db':'#d9eefa';ctx.fillRect(0,0,520,340);
      if(!cold()||sum)circ(478,34,22,'#ffd34d');else{cloud(410,38,1.4);cloud(286,30,1.1);}
      ctx.fillStyle=cold()&&!sum?'#9db88f':'#9acb6a';ctx.fillRect(0,300,520,40);
      /* the branch */
      ctx.strokeStyle='#6b4426';ctx.lineCap='round';ctx.lineWidth=13;ctx.beginPath();ctx.moveTo(-6,166);ctx.quadraticCurveTo(200,116,510,132);ctx.stroke();
      ctx.lineWidth=5;for(i=0;i<10;i++){f=FL[i];ctx.beginPath();ctx.moveTo(f[0]-6,i%2?134:142);ctx.lineTo(f[0],f[1]);ctx.stroke();}
      if(sum)for(i=0;i<9;i++)leaf(82+i*42,(i%2?118:158),i%2?-.6:.6,1.1*g);
      for(i=0;i<10;i++){
        f=FL[i];if(S.got[i])n++;
        if(!sum){petals(f[0],f[1],1.25);if(S.got[i]){circ(f[0],f[1],5,'#ffd23a');circ(f[0]-5,f[1]+3,2.6,'#ffd23a','#c9912f',1);circ(f[0]+5,f[1]-2,2.6,'#ffd23a','#c9912f',1);circ(f[0]+1,f[1]+6,2.6,'#ffd23a','#c9912f',1);}}
        else{
          if(g<.6){ctx.globalAlpha=1-g/.6;petals(f[0],f[1]+g*60,1.25);ctx.globalAlpha=1;}
          if(S.got[i])apricot(f[0],f[1]+8,4+13*g);
        }
        if(bagged(i)&&!sum){ctx.beginPath();ctx.moveTo(f[0]-9,f[1]+24);ctx.quadraticCurveTo(f[0]-30,f[1]-6,f[0],f[1]-28);ctx.quadraticCurveTo(f[0]+30,f[1]-6,f[0]+9,f[1]+24);ctx.closePath();ctx.fillStyle='rgba(255,255,255,.55)';ctx.fill();ctx.strokeStyle='#7f8f9c';ctx.lineWidth=2;ctx.stroke();line2(f[0]-10,f[1]+20,f[0]+10,f[1]+20,'#c0533a',4);}
      }
      hive();
      if(!sum&&!(cold()))bee(S.bee.x,S.bee.y+Math.sin(S.t*6)*2,1);
      if(!sum&&cold()){circ(475,290,6,'#6b4426');circ(473,288,1.7,'#fff');circ(478,288,1.7,'#fff');}
      if(!sum&&S.note>0){panel(208,232,214,36,'#fff','#8a6a3a');txt('Too cold! I stay home.',315,256,18,INK,'center');}
      txt(sum?'Summer':'Spring replay: '+TEMP[S.ti]+' °C',12,30,22,INK,'left');
      txt('pretend numbers',12,54,17,GREY,'left','700');
      panel(10,216,186,78,'rgba(255,253,246,.94)','#cdb98c');
      if(sum){txt(S.fruit+' out of 10',103,248,24,'#a2571f','center');txt('became apricots',103,276,18,INK,'center');}
      else{txt(n+' out of 10',103,248,24,'#8a6a10','center');txt('got pollen',103,276,18,INK,'center');}
    });
  },
  reveal:[
    {who:'yusuf',face:'happy',scene:'orchard',say:function(E){return E.pred==='grows'?'You said an apricot grows anyway. Many people think so. But look: where no pollen came, no apricot grew.':'You said no apricot grows there. That is right. My apricot flowers need a visitor.';}},
    {who:'idris',face:'happy',say:'That dust is {{pollen}}. Flowers make it. It is often yellow, but clover pollen is brownish. It sticks to the bee’s fuzzy body. She also packs some onto her back legs, to take home as food.'},
    {who:'yusuf',face:'happy',say:'And the flower gives her a sweet drink, {{nectar}}. My bees turn it into honey.'},
    {who:'rafi',face:'cheer',say:'So the flower pays her in juice! I would work for juice. I would work for half a juice.'},
    {who:'idris',face:'think',say:'Then she flies on. At the next flower, some pollen rubs off in the middle of it. Pollen being carried from flower to flower is called {{pollination}}.'},
    {who:'idris',face:'happy',say:'After the pollen arrives, the petals drop. A little fruit grows where the flower was, with a seed inside. On a real tree, some tiny fruits drop off early.'},
    {who:'kachu',face:'wow',say:'So bee... makes... apricot?'},
    {who:'yusuf',face:'smug',say:'No, Kachu. The bee brings the pollen. The tree makes the apricot. And I make the jam.'},
    {who:'inaya',face:'smug',holds:{inaya:'sketchbook'},say:'Bees are not the only carriers. Butterflies and beetles carry pollen too. And grass has tiny green flowers with no nectar. The wind carries its pollen.'},
    {who:'rafi',face:'cheer',say:'Row 2 has little green apricots! Shall I test one? For science?'},
    {who:'yusuf',face:'happy',say:'Not yet. They are as hard as stones, and very sour. Science can wait until they are soft and orange.'},
    {who:'inaya',face:'think',say:'What can a gardener do if the bees stay at home in blossom time?'},
    {who:'yusuf',face:'happy',say:'Take a soft brush, and carry the pollen from flower to flower. It is slow work. I like slow work.'},
    {who:'idris',face:'happy',say:'Time to go. Thank you, clover. Sorry about our feet.'},
    {who:'yusuf',face:'smug',say:'Remember this. Bees carry pollen from flower to flower. No pollen, no apricots.'}
  ],
  why:[
    {q:'But WHY are so many petals bright?',a:'Insects find bright, sweet-smelling flowers easily. They come to drink the nectar, and they leave with pollen on them.'},
    {q:'But WHY does grass have no bright petals?',a:'The wind carries its pollen, and the wind does not look for colours. Grass makes lots of light, dusty pollen that can blow a long way.'},
    {q:'Does the bee know she is helping the flower?',a:'Probably not. She is looking for food. Some pollen sticks to her fuzz, and she carries it to the next flower.'},
    {q:'Does every fruit need pollen?',a:'Most kinds do. Some apricot trees can use their own pollen, so a few fruits may grow with no visitor. A few fruits need no pollen at all, such as the bananas in shops. They have no hard seeds inside.'}
  ],
  turn:[
    {type:'num',c:'pollen-fruit',q:'In the toy, it is a warm day. 10 flowers are open, and 5 of them are in bags that keep bees out. How many become apricots?',a:5,unit:'apricots',min:0,max:12,step:1,wrong:{'10':'pollen-nopollen'},hint:'Which flowers can the bee reach?',why:'The bee reaches the 5 flowers with no bag. Those get pollen, so 5 become apricots. The other 5 get none.'},
    {c:'pollen-move',q:'What is pollination?',opts:[{t:'A bee building a fruit on a branch',m:'pollen-beesmake'},'A flower opening its petals in spring','Pollen being carried from flower to flower'],a:2,hint:'What rubs off in the middle of the next flower?',why:'Pollination is pollen travelling from flower to flower. Insects or the wind do the carrying.',uses:['pollination']},
    {type:'fill',c:'pollen-fruit',q:'Bees brought pollen to a pear flower, and its petals have dropped. Now a small ___ starts to grow there.',bank:['petal','fruit','root'],a:'fruit',hint:'What will you find on that twig later in the year?',why:'The petals fall, and a fruit grows from the middle of the flower, with seeds inside. This one will be a pear.'},
    {c:'pollen-move',q:'Many flowers have bright petals and sweet nectar. How does that help the plant?',opts:['Insects come to it and carry its pollen',{t:'People like to look at it and pick it',m:'pollen-pretty'},{t:'The petals turn into the fruit later',m:'pollen-petalsfruit'}],a:0,hint:'Who comes for the nectar, and what do they take away on their fuzz?',why:'Insects find bright, sweet flowers easily. When they come for nectar, pollen sticks to them and travels on.'},
    {type:'teach',c:'pollen-move',q:'Kachu cannot decide. An apricot flower opens in a cold week, at about 9 °C. Does the cold matter to it, or not? Help her.',opts:[{t:'It does not: bees go out whatever the weather is',m:'pollen-anyweather'},'It does: bees stay in, and little pollen comes',{t:'It does not: apricots grow without pollen',m:'pollen-nopollen'}],a:1,hint:'Take it in steps: first the cold, then the bees, then the pollen.',why:'At about 9 °C most bees stay in the hive. A flower with no visitor gets no pollen, and then no apricot grows.'},
    {hard:true,c:'pollen-fruit',q:'A fine net covers a whole cherry tree in blossom, so no insect can get in. What do you expect in summer?',opts:[{t:'Lots of cherries, as the net kept flowers safe',m:'pollen-nopollen'},{t:'The usual cherries, as petals still turn to fruit',m:'pollen-petalsfruit'},'Few cherries or none, as little pollen reached it'],a:2,hint:'What could not reach the flowers?',why:'The net keeps the insects out, so hardly any pollen is carried from flower to flower. Hardly any fruit can grow.'},
    {transfer:true,c:'pollen-move',q:'A field of long grass has tiny green flowers. They have no nectar and no bright petals. How does the pollen travel?',opts:['The wind blows it from plant to plant',{t:'Bees carry it, as nothing else can do it',m:'pollen-onlybees'},'Rain washes it down into the soil'],a:0,hint:'What moves through the grass when nobody is there?',why:'Grass flowers do not need insects. Their light, dusty pollen blows from plant to plant on the wind.'}
  ],
  more:[
    {c:'pollen-move',q:'A gardener dabs a soft brush in one pumpkin flower, then in the next one. What job is she doing?',opts:[{t:'Making the petals look clean and bright',m:'pollen-pretty'},'Carrying pollen, just as a bee would do','Painting the flowers a stronger colour'],a:1,why:'Pollen sticks to the brush and rubs off in the next flower. The brush does the bee’s job.'},
    {type:'fill',c:'pollen-move',q:'A butterfly visits a flower to drink its sweet ___, and pollen sticks to its body.',bank:['honey','nectar','dew'],a:'nectar',why:'Nectar is the sweet juice in a flower. Honey is what bees make from it, back in the hive.'},
    {c:'pollen-fruit',q:'A plum tree was full of flowers and busy bees. A week later, white petals lie on the ground. What does that tell you?',opts:[{t:'The petals will soon swell up into plums',m:'pollen-petalsfruit'},'The tree is ill, and it will lose its leaves too','Tiny plums may be starting where flowers were'],a:2,why:'After pollen arrives, the petals drop and a small fruit starts to grow where the flower was.'},
    {c:'pollen-fruit',q:'A ripe almond hangs on a tree in late summer. What did its flower need in spring, before that almond could grow?',opts:['Pollen, carried to it from another flower',{t:'A bee, to build the almond piece by piece',m:'pollen-beesmake'},{t:'Nothing at all: every flower turns to nuts',m:'pollen-nopollen'}],a:0,why:'Most almond flowers need pollen from another flower. A bee can bring the pollen, but the tree grows the almond.'}
  ],
  recall:[
    {c:'vert-arthropod',q:'A honeybee has a hard outer skin and legs that bend at joints. What sort of animal is it?',opts:[{t:'A bird: it has wings and flies',m:'vert-batbird'},'An arthropod, and an insect too',{t:'A worm: it was one when young',m:'cycle-caterpillarworm'}],a:1,hint:'Which word means jointed legs and a hard outer skin?',why:'Jointed legs and a hard outer skin make it an arthropod. With 6 legs, it is an insect.'},
    {c:'cycle-stages',q:'A silk moth’s caterpillar shut itself in a silk case a week ago. Now it lies very still. Which stage is it in?',opts:['The pupa, as its body is changing shape',{t:'The egg, as it has gone back to the start',m:'cycle-order'},{t:'No stage, as it has died inside the case',m:'cycle-pupadead'}],a:0,hint:'What comes after the larva and before the wings?',why:'Egg, larva, pupa, adult. Inside the still case, the pupa’s body is being rebuilt into a moth.'},
    {c:'photo-light',q:'Leaves need light to make food. A patch of clover lies under an upturned box for a week. What is true?',opts:[{t:'It feeds on the soil until the box is gone',m:'photo-soil'},{t:'It makes just as much food as before',m:'photo-dark'},'It can make no new food in the dark'],a:2,hint:'What do leaves need from the sky?',why:'With no light, leaves cannot make new food. The clover has to live on food it stored before.'}
  ],
  gadget:{id:'pollen-brush',name:'Pollen Brush',line:'A soft brush that carries pollen from flower to flower when bees stay home.'},
  next:{beats:[
    {who:'inaya',face:'think',scene:'orchard',holds:{inaya:'sketchbook'},say:'No pollen, no fruit. So Row 1’s blossom got no pollen. But Row 2 is right next door!'},
    {who:'idris',face:'think',say:'Two rows, different luck. Let us look at the trees, and at some seeds.'},
    {who:'rafi',face:'cheer',say:'Can I plant my apricot stone and grow my own tree?'},
    {who:'idris',face:'happy',say:'First, what does a seed need to wake up? Glasshouse, tomorrow.'}
  ],teaser:'Seeds, Sprouts and Cuttings'}
});
})();
