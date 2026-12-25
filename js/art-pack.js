/* Story Lab: subject art for Biology (cast, scenes and props). Loaded after art.js.
   Cast: Dr Idris, Rafi, Inaya, Kachu the tortoise, and the guests Nasreen Apa, Baba Yusuf, Nurse Shabnam and Ranger Kamran.
   Scenes: glasshouse (home; the salt-water mangrove bed shows in World 1 only), meadow, potting, orchard, stream, kitchen (dressed for baking in World 4),
   clinic, pitch, forest, compost. Every scene ends with o.inner.
   Props: 4 world crates, 7 things the cast hold, and one gadget picture per chapter (kebab-case of the gadget name).
   Outfits per world (ART.ctx.world): W1 garden aprons, W2 sun hats (with bee veils in the orchard), W3 Hillside Hawks kit, W4 autumn jackets. */
(function(){
'use strict';

/* ---------- tiny drawing helpers ---------- */
function r(x,y,w,h,f,rx,o){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"'+(rx?' rx="'+rx+'"':'')+' fill="'+f+'"'+(o?' opacity="'+o+'"':'')+'/>';}
function c(x,y,rad,f,o){return '<circle cx="'+x+'" cy="'+y+'" r="'+rad+'" fill="'+f+'"'+(o?' opacity="'+o+'"':'')+'/>';}
function e(x,y,rx,ry,f,o,t){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"'+(o?' opacity="'+o+'"':'')+(t?' transform="'+t+'"':'')+'/>';}
function p(d,f,st,sw,o){return '<path d="'+d+'" fill="'+(f||'none')+'"'+(st?' stroke="'+st+'" stroke-width="'+(sw||2)+'" stroke-linecap="round" stroke-linejoin="round"':'')+(o?' opacity="'+o+'"':'')+'/>';}
function lin(id,a,b,x2,y2){return '<linearGradient id="'+id+'" x1="0" y1="0" x2="'+(x2||0)+'" y2="'+(y2===undefined?1:y2)+'"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';}
var G1='#3f7d3a',G2='#4f9a47',G3='#64b058',G4='#8fcf7a',BR='#6b4426',BR2='#8a5a34',INKC='#2b1d16';

/* ---------- the people ---------- */
var neckScarf=function(col){return p('M34 98 Q60 112 88 96 L94 108 Q62 126 30 112Z',col)+p('M30 112 Q36 130 32 150 L42 148 Q42 128 40 112Z',col);};
var plait=function(col){return p('M86 56 Q100 76 94 98 Q92 112 90 124','none',col,9)+p('M92 76 l-6 3 M95 88 l-6 3 M94 100 l-6 3 M91 112 l-6 3','none','#3a2c24',2.2)+c(90,127,4.4,'#d9533c');};
var cardigan=function(dark){return p('M60 100 V156','none',dark,2.4)+c(60,116,2.4,'#d8c99a')+c(60,132,2.4,'#d8c99a')+c(60,148,2.4,'#d8c99a')+'<path d="M34 100 Q60 90 86 100 L88 110 Q60 100 32 110Z" fill="none"/>';};
var idCord=p('M46 100 Q60 134 74 100','none','#5a3a22',2.2)+c(60,127,6.5,'#dff1f8')+'<circle cx="60" cy="127" r="6.5" fill="none" stroke="#a8783a" stroke-width="2.4"/>';
var sunhat=function(band){return e(60,24,47,9,'#f0d9a2')+'<ellipse cx="60" cy="24" rx="47" ry="9" fill="none" stroke="#c9a14f" stroke-width="2.4"/><path d="M36 24 Q38 2 60 2 Q82 2 84 24Z" fill="#f6e3ae" stroke="#c9a14f" stroke-width="2.4"/><path d="M36 20 Q60 28 84 20" fill="none" stroke="'+band+'" stroke-width="4.5"/>';};
var apron=function(col,pocket){return '<path d="M38 102 L82 102 L90 158 L30 158Z" fill="'+col+'"/><path d="M40 104 L52 96 M80 104 L68 96" stroke="'+pocket+'" stroke-width="3" stroke-linecap="round" fill="none"/><rect x="46" y="130" width="28" height="18" rx="3" fill="'+pocket+'"/><path d="M46 138 H74" stroke="'+col+'" stroke-width="1.6"/>';};
var puffy=function(fill,edge){return '<path d="M24 108 Q60 94 96 108 L100 148 Q60 158 20 148Z" fill="'+fill+'" stroke="'+edge+'" stroke-width="1.6"/><path d="M30 120 Q60 126 90 120 M28 132 Q60 138 92 132 M27 144 Q60 150 93 144" fill="none" stroke="'+edge+'" stroke-width="2.2" stroke-linecap="round"/>';};
var beanie=function(crown,band,pom){return '<path d="M35 32 Q35 8 60 8 Q85 8 85 32Z" fill="'+crown+'"/><rect x="32" y="24" width="56" height="10" rx="5" fill="'+band+'"/>'+(pom?c(60,7,6,pom):'');};
var kit=function(num){return '<path d="M34 100 Q60 90 86 100 L88 112 Q60 102 32 112Z" fill="#f4f1e8"/><path d="M30 126 H90 M29 140 H91" stroke="#f4f1e8" stroke-width="5"/><text x="60" y="152" font-size="22" font-weight="700" text-anchor="middle" fill="#f4f1e8" font-family="Quicksand,Segoe UI,sans-serif">'+num+'</text>'
  +'<rect x="38" y="156" width="19" height="16" rx="3" fill="#f4f1e8"/><rect x="63" y="156" width="19" height="16" rx="3" fill="#f4f1e8"/><rect x="40" y="172" width="15" height="14" fill="#2f8f4a"/><rect x="65" y="172" width="15" height="14" fill="#2f8f4a"/><path d="M40 176 H55 M65 176 H80" stroke="#f4f1e8" stroke-width="2.4"/>';};
var byWorld=function(list){return {fn:function(f,h){var w=ART.ctx&&ART.ctx.world,i={w1:1,w2:2,w3:3,w4:4}[w]||0;return (i===2&&list[5]&&veiled()?list[5]:list[i])(f,h);}};};
/* the bee veil: a thin see-through net from the hat brim to the shoulders. Worn by everyone who stands in the orchard, where the hives are */
function veiled(){return !!(ART.ctx&&ART.ctx.scene==='orchard');}
function veil(top){return '<path d="M18 '+top+' Q12 70 22 104 Q60 118 98 104 Q108 70 102 '+top+'" fill="#ffffff" fill-opacity=".09" stroke="#b9b29c" stroke-opacity=".9" stroke-width="2"/><path d="M31 '+(top+4)+' Q27 70 34 107 M46 '+(top+6)+' V110 M74 '+(top+6)+' V110 M89 '+(top+4)+' Q93 70 86 107 M16 48 Q60 58 104 48 M15 88 Q60 98 105 88" fill="none" stroke="#b9b29c" stroke-opacity=".35" stroke-width="1"/>';}

/* Dr Idris: white hair and short white beard, glasses, green cardigan, hand lens on a cord */
var ID={skin:'#a0663e',hair:'short',hairCol:'#e6e2da',beard:true,glasses:true,top:'#6a8f4e',topDark:'#4f6d39',bottom:'#7a6a58',shoes:'#4a3424'};
var IDX=cardigan('#4f6d39')+idCord;
ART.cast.idris=byWorld([
  ART.person(Object.assign({},ID,{extra:IDX})),
  ART.person(Object.assign({},ID,{shoes:'#3f8f5a',extra:apron('#c9a46a','#a8844a')+idCord})),
  ART.person(Object.assign({},ID,{extra:IDX+sunhat('#6a8f4e')})),
  ART.person(Object.assign({},ID,{extra:IDX+p('M34 98 Q60 112 88 96 L94 108 Q62 126 30 112Z','#2f8f4a')+p('M30 112 Q36 130 32 150 L42 148 Q42 128 40 112Z','#2f8f4a')+p('M33 114 L42 118 M32 126 L41 130 M32 138 L41 142','none','#f4f1e8',2.6)})),
  ART.person(Object.assign({},ID,{shoes:'#5a3b22',extra:puffy('#b5562f','#8e3f1f')+p('M34 98 Q60 112 88 96 L94 108 Q62 126 30 112Z','#c9a02a')+p('M30 112 Q36 130 32 150 L42 148 Q42 128 40 112Z','#c9a02a')+idCord})),
  ART.person(Object.assign({},ID,{extra:IDX+veil(26)+sunhat('#6a8f4e')}))
]);

/* Rafi: curly black hair, orange T-shirt, navy trousers, green trainers, bug net */
var RF={skin:'#c68a5a',hair:'curly',hairCol:'#1d1a18',top:'#e76f51',topDark:'#c4553a',bottom:'#2b3a67',shoes:'#2a9d8f'};
ART.cast.rafi=byWorld([
  ART.person(RF),
  ART.person(Object.assign({},RF,{shoes:'#3f8f5a',extra:apron('#4a8fa8','#37748a')})),
  ART.person(Object.assign({},RF,{extra:sunhat('#e76f51')})),
  ART.person(Object.assign({},RF,{top:'#2f8f4a',topDark:'#f4f1e8',bottom:skinOf(RF),shoes:'#f2f2f2',extra:kit(7)})),
  ART.person(Object.assign({},RF,{shoes:'#5a3b22',extra:puffy('#d9a02f','#b07e1c')+'<path d="M48 99 Q60 114 72 99 L73 105 Q60 118 47 105Z" fill="#e76f51"/>'+beanie('#2a9d8f','#f4efe6',null)+c(44,10,6.5,'#2a9d8f')+c(76,10,6.5,'#2a9d8f')+c(44,10,3,'#f4b6a0')+c(76,10,3,'#f4b6a0')})),
  ART.person(Object.assign({},RF,{extra:veil(26)+sunhat('#e76f51')}))
]);
function skinOf(o){return o.skin;}

/* Inaya: long plait, purple kurta, yellow scarf round the neck, cream trousers, sketchbook */
var IN={skin:'#b97a4f',hair:'short',hairCol:'#221a16',top:'#5e60ce',topDark:'#4547a9',bottom:'#f1ede4',shoes:'#5a3b2a'};
var INX=neckScarf('#f2b134')+plait('#221a16');
ART.cast.inaya=byWorld([
  ART.person(Object.assign({},IN,{extra:INX})),
  ART.person(Object.assign({},IN,{shoes:'#3f8f5a',extra:apron('#e08a6a','#c06c4c')+p('M31 36 Q60 24 89 36 L89 44 Q60 32 31 44Z','#f2b134')+plait('#221a16')})),
  ART.person(Object.assign({},IN,{extra:INX+sunhat('#5e60ce')})),
  ART.person(Object.assign({},IN,{top:'#2f8f4a',topDark:'#f4f1e8',bottom:skinOf(IN),shoes:'#f2f2f2',extra:kit(10)+plait('#221a16')})),
  ART.person(Object.assign({},IN,{shoes:'#5a3b22',extra:puffy('#8a3a5c','#6a2744')+neckScarf('#f2b134')+plait('#221a16')+beanie('#f1ede4','#d8cfb8','#f1ede4')})),
  ART.person(Object.assign({},IN,{extra:INX+veil(26)+sunhat('#5e60ce')}))
]);

/* Guests */
ART.cast.nasreen={fn:ART.person({skin:'#9c6a45',hair:'hijab',scarf:'#3a7d44',top:'#d9a441',topDark:'#6b4f2a',bottom:'#4a4a3a',shoes:'#2f2f2f',
  extra:'<path d="M38 102 L82 102 L90 158 L30 158Z" fill="#7a5a30"/><path d="M40 104 L52 96 M80 104 L68 96" stroke="#5a4020" stroke-width="3" stroke-linecap="round" fill="none"/><rect x="46" y="130" width="28" height="18" rx="3" fill="#5a4020"/>'
  +c(26,147,8,'#7fae5a')+c(94,147,8,'#7fae5a')+'<path d="M20 140 H32 M88 140 H100" stroke="#5f8f3f" stroke-width="3" stroke-linecap="round"/>'})};
var YU={skin:'#b07a52',hair:'cap',capCol:'#e9e2d0',hairCol:'#c8c8c4',beard:true,top:'#f4f1e8',topDark:'#c9c2b0',bottom:'#6b5a3e',shoes:'#3a2a1a',
  extra:'<path d="M60 100 V156" stroke="#c9c2b0" stroke-width="2.6"/><rect x="38" y="126" width="18" height="16" rx="3" fill="none" stroke="#c9c2b0" stroke-width="2"/><rect x="64" y="126" width="18" height="16" rx="3" fill="none" stroke="#c9c2b0" stroke-width="2"/><path d="M34 98 Q60 112 86 98" fill="none" stroke="#c9c2b0" stroke-width="3"/>'};
var yusufPlain=ART.person(YU),yusufVeil=ART.person(Object.assign({},YU,{extra:YU.extra+veil(26)+sunhat('#c9a050')}));
ART.cast.yusuf={fn:function(f,h){return (veiled()?yusufVeil:yusufPlain)(f,h);}};
ART.cast.shabnam={fn:ART.person({skin:'#b8825a',hair:'bun',hairCol:'#2a1a12',top:'#3c8dbc',topDark:'#2b6a8f',bottom:'#1f2a44',shoes:'#f2f2f2',
  extra:'<path d="M60 100 V156" stroke="#2b6a8f" stroke-width="2.4"/><path d="M34 98 Q60 112 86 98 L90 106 Q60 122 30 106Z" fill="#ffffff"/>'
  +'<path d="M46 102 Q60 136 74 102" fill="none" stroke="#e6e6e6" stroke-width="2"/><rect x="56" y="128" width="9" height="12" rx="3" fill="#f2b134"/><rect x="52" y="124" width="17" height="6" rx="2" fill="#f7cd62"/>'})};
ART.cast.kamran={fn:ART.person({skin:'#c99a73',hair:'cap',capCol:'#4a5d23',hairCol:'#1d1a18',beard:true,top:'#5b6b2e',topDark:'#3d4a1f',bottom:'#6b5a3e',shoes:'#4a3424',
  extra:'<path d="M60 100 V156" stroke="#3d4a1f" stroke-width="2.4"/><rect x="38" y="122" width="18" height="16" rx="3" fill="#4d5c26" stroke="#3d4a1f" stroke-width="1.8"/><rect x="64" y="122" width="18" height="16" rx="3" fill="#4d5c26" stroke="#3d4a1f" stroke-width="1.8"/>'
  +'<path d="M68 106 L74 106 L72 114 L70 114Z" fill="#f2c94c"/><path d="M34 98 Q60 112 86 98" fill="none" stroke="#3d4a1f" stroke-width="3"/>'})};

/* ---------- Kachu the tortoise (100 x 100, small): faces happy cheer wow think smug worry ---------- */
function kachu(f){
  f=f||'happy';
  var SH='#8a6a3a',SHD='#6e5228',PL='#c9a86a',SK='#9aa35a',SKD='#808a44',K='#2b1d16';
  var hx=84,hy=62,leg=f==='cheer'?-8:0,ex='',mouth='',eye='',brow='';
  if(f==='wow'){hy=54;} if(f==='worry'){hx=80;hy=66;} if(f==='think'){hy=60;}
  /* back legs, tail */
  var b=p('M12 84 Q4 84 6 90','none',SK,5)+r(14,80,16,12,SK,5)
    +r(56,80,16,14,SK,5)+'<ellipse cx="20" cy="93" rx="10" ry="4.5" fill="'+SKD+'"/><ellipse cx="62" cy="93" rx="10" ry="4.5" fill="'+SKD+'"/>';
  /* shell: dome, paler plates, rim */
  var shell='<path d="M8 82 Q6 26 44 24 Q82 26 80 82Z" fill="'+SH+'"/><path d="M8 82 Q6 26 44 24 Q82 26 80 82" fill="none" stroke="'+SHD+'" stroke-width="2.6"/>'
    +'<path d="M30 40 L58 40 L66 58 L58 76 L30 76 L22 58Z" fill="'+PL+'" stroke="'+SHD+'" stroke-width="2"/><path d="M30 40 L24 30 M58 40 L64 30 M66 58 L78 58 M58 76 L66 82 M30 76 L22 82 M22 58 L10 58" stroke="'+SHD+'" stroke-width="2" fill="none"/>'
    +'<path d="M36 46 Q44 42 52 46" fill="none" stroke="#e6cf9a" stroke-width="3" stroke-linecap="round"/>'
    +'<rect x="6" y="78" width="76" height="9" rx="4.5" fill="#d9c488" stroke="'+SHD+'" stroke-width="2"/>';
  /* front leg (raised when cheering) */
  var fl=f==='cheer'?p('M66 80 Q76 68 82 72','none',SK,9)+c(82,72,5,SK):r(60,80,16,14,SK,5)+'<ellipse cx="68" cy="93" rx="10" ry="4.5" fill="'+SKD+'"/>';
  /* head and neck */
  var neck=p('M70 76 Q'+(hx-6)+' '+(hy+14)+' '+(hx-4)+' '+hy,'none',SK,15);
  var head='<ellipse cx="'+hx+'" cy="'+hy+'" rx="12" ry="11" fill="'+SK+'"/><ellipse cx="'+(hx+6)+'" cy="'+(hy+4)+'" rx="7" ry="5.5" fill="#b7bf74"/>'
    +'<ellipse cx="'+(hx+9)+'" cy="'+(hy+1)+'" rx="1.1" ry="1.5" fill="'+SKD+'"/>';
  var ex0=hx+2,ey0=hy-3;
  if(f==='cheer'){eye='<path d="M'+(ex0-4)+' '+(ey0+1)+' Q'+ex0+' '+(ey0-5)+' '+(ex0+4)+' '+(ey0+1)+'" fill="none" stroke="'+K+'" stroke-width="2.4" stroke-linecap="round"/>';
    mouth='<path d="M'+(hx+4)+' '+(hy+6)+' Q'+(hx+10)+' '+(hy+14)+' '+(hx+15)+' '+(hy+6)+'Z" fill="#8a2f2f"/>';
    ex='<path d="M92 26 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2z M14 20 l2 4 l4 2 l-4 2 l-2 4 l-2 -4 l-4 -2 l4 -2z" fill="#ffd166"/>';}
  else if(f==='wow'){eye='<circle cx="'+ex0+'" cy="'+ey0+'" r="5.2" fill="#fff"/><circle cx="'+(ex0+.8)+'" cy="'+(ey0+.6)+'" r="2.8" fill="'+K+'"/><circle cx="'+(ex0+1.8)+'" cy="'+(ey0-.6)+'" r="1" fill="#fff"/>';
    mouth='<ellipse cx="'+(hx+10)+'" cy="'+(hy+7)+'" rx="2.6" ry="3.4" fill="#8a2f2f"/>';brow='<path d="M'+(ex0-4)+' '+(ey0-8)+' Q'+ex0+' '+(ey0-12)+' '+(ex0+5)+' '+(ey0-8)+'" fill="none" stroke="'+K+'" stroke-width="2" stroke-linecap="round"/>';
    ex='<path d="M88 22 v8 M96 28 l-6 5 M80 24 l3 7" stroke="#ffd166" stroke-width="2.6" stroke-linecap="round"/>';}
  else if(f==='think'){eye='<circle cx="'+ex0+'" cy="'+ey0+'" r="4" fill="#fff"/><circle cx="'+(ex0+1.6)+'" cy="'+(ey0-1.6)+'" r="2.3" fill="'+K+'"/>';
    mouth='<path d="M'+(hx+5)+' '+(hy+8)+' Q'+(hx+9)+' '+(hy+5)+' '+(hx+14)+' '+(hy+8)+'" fill="none" stroke="'+K+'" stroke-width="1.8" stroke-linecap="round"/>';
    brow='<path d="M'+(ex0-4)+' '+(ey0-6)+' L'+(ex0+4)+' '+(ey0-8)+'" stroke="'+K+'" stroke-width="2" stroke-linecap="round"/>';
    ex=c(88,32,2.2,'#fff')+c(93,24,3.2,'#fff')+e(86,10,10,6,'#fff')+'<text x="86" y="14" font-size="9" font-weight="700" text-anchor="middle" fill="#8a6a3a" font-family="Quicksand,sans-serif">...</text>';}
  else if(f==='smug'){eye='<circle cx="'+ex0+'" cy="'+ey0+'" r="4" fill="#fff"/><circle cx="'+(ex0+1)+'" cy="'+(ey0+.8)+'" r="2.3" fill="'+K+'"/><path d="M'+(ex0-5)+' '+(ey0-.5)+' Q'+ex0+' '+(ey0-6)+' '+(ex0+5)+' '+(ey0-.5)+'Z" fill="'+SK+'" stroke="'+SKD+'" stroke-width="1"/>';
    mouth='<path d="M'+(hx+3)+' '+(hy+9)+' Q'+(hx+10)+' '+(hy+12)+' '+(hx+15)+' '+(hy+4)+'" fill="none" stroke="'+K+'" stroke-width="2" stroke-linecap="round"/>';}
  else if(f==='worry'){eye='<circle cx="'+ex0+'" cy="'+ey0+'" r="4.4" fill="#fff"/><circle cx="'+(ex0+.6)+'" cy="'+(ey0+1)+'" r="2.5" fill="'+K+'"/>';
    mouth='<path d="M'+(hx+5)+' '+(hy+10)+' Q'+(hx+9)+' '+(hy+6)+' '+(hx+14)+' '+(hy+10)+'" fill="none" stroke="'+K+'" stroke-width="1.9" stroke-linecap="round"/>';
    brow='<path d="M'+(ex0-4)+' '+(ey0-6)+' L'+(ex0+4)+' '+(ey0-9)+'" stroke="'+K+'" stroke-width="2" stroke-linecap="round"/>';
    ex='<path d="M96 40 q2 4 0 6 q-2 -2 0 -6z" fill="#8fd0f5"/>';}
  else{eye='<circle cx="'+ex0+'" cy="'+ey0+'" r="4.2" fill="#fff"/><circle cx="'+(ex0+.8)+'" cy="'+(ey0+.6)+'" r="2.5" fill="'+K+'"/><circle cx="'+(ex0+1.8)+'" cy="'+(ey0-.6)+'" r="1" fill="#fff"/>';
    mouth='<path d="M'+(hx+3)+' '+(hy+6)+' Q'+(hx+9)+' '+(hy+12)+' '+(hx+15)+' '+(hy+5)+'" fill="none" stroke="'+K+'" stroke-width="2" stroke-linecap="round"/>';}
  var blush=e(hx+3,hy+5,3.4,2.2,'#e8806a',.4);
  return '<g class="ch kachu"><ellipse cx="46" cy="95" rx="42" ry="4.5" fill="rgba(60,40,20,.2)"/>'+b+neck+head+blush+'<g class="eye" style="transform-box:fill-box;transform-origin:center">'+eye+'</g>'+brow+mouth+shell+fl+ex+'</g>';
}
ART.cast.kachu={fn:kachu,small:true};

/* ---------- things the cast hold (100 x 100 boxes, the grip is at the bottom middle) ---------- */
ART.props.lens='<path d="M50 54 L46 94" stroke="#6b4a2a" stroke-width="10" stroke-linecap="round"/><circle cx="52" cy="32" r="25" fill="#dff1f8" opacity=".85" stroke="#a8783a" stroke-width="7"/><path d="M36 26 Q40 14 54 12" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="56" cy="36" r="6" fill="#6a8f4e" opacity=".55"/>';
ART.props.net='<path d="M50 48 L46 96" stroke="#8a5a34" stroke-width="6" stroke-linecap="round"/><circle cx="52" cy="26" r="24" fill="#e2f4d8" opacity=".75" stroke="#4f8f45" stroke-width="5"/><g stroke="#7fb870" stroke-width="1.6" opacity=".9"><path d="M34 14 L70 40 M30 26 L74 26 M34 38 L70 12 M44 6 L44 46 M60 6 L60 46"/></g>';
ART.props.sketchbook='<g transform="rotate(-6 50 60)"><rect x="18" y="26" width="64" height="66" rx="5" fill="#c9703f" stroke="#8a4a24" stroke-width="3"/><rect x="26" y="32" width="50" height="54" rx="2" fill="#fff6dc"/><g fill="#8a6a3a"><circle cx="22" cy="40" r="2.6"/><circle cx="22" cy="52" r="2.6"/><circle cx="22" cy="64" r="2.6"/><circle cx="22" cy="76" r="2.6"/></g><path d="M50 78 V56 M50 64 Q40 62 38 52 Q48 52 50 62 M50 60 Q60 58 62 48 Q52 48 50 58" fill="#7fc46a" stroke="#3f7d3a" stroke-width="2"/><path d="M58 70 H70 M58 76 H66" stroke="#8a6a3a" stroke-width="2"/></g>';
ART.props.trowel='<path d="M50 6 Q70 24 62 52 L38 52 Q30 24 50 6Z" fill="#b4bec8" stroke="#6b7480" stroke-width="3.5" stroke-linejoin="round"/><path d="M50 14 V48" stroke="#e6ecf0" stroke-width="3" stroke-linecap="round"/><path d="M50 52 V68" stroke="#6b7480" stroke-width="5"/><rect x="43" y="64" width="14" height="32" rx="6" fill="#c2793a" stroke="#8a4a1a" stroke-width="3"/>';
ART.props.frame='<rect x="6" y="22" width="88" height="10" rx="3" fill="#c9a050" stroke="#8a6a24" stroke-width="2.6"/><rect x="14" y="30" width="72" height="62" rx="3" fill="#c9a050" stroke="#8a6a24" stroke-width="3"/><rect x="20" y="36" width="60" height="50" fill="#f2b134"/><g fill="none" stroke="#c98a1a" stroke-width="2"><path d="M30 36 L36 46 L30 56 L36 66 L30 76 L36 86 M44 36 L50 46 L44 56 L50 66 L44 76 L50 86 M58 36 L64 46 L58 56 L64 66 L58 76 L64 86 M72 36 L78 46 L72 56 L78 66 L72 76 L78 86"/></g><circle cx="44" cy="52" r="5.5" fill="#d9921a"/><circle cx="62" cy="72" r="5.5" fill="#d9921a"/><ellipse cx="68" cy="46" rx="5" ry="3" fill="#2b1d16" opacity=".85"/><ellipse cx="68" cy="46" rx="4" ry="5" fill="#f6dc7a" opacity=".6"/>';
ART.props.stethoscope='<path d="M30 8 Q22 44 50 54 Q78 44 70 8" fill="none" stroke="#2b3a4a" stroke-width="5" stroke-linecap="round"/><path d="M50 54 V74" stroke="#2b3a4a" stroke-width="5" stroke-linecap="round"/><circle cx="30" cy="8" r="5" fill="#b4bec8"/><circle cx="70" cy="8" r="5" fill="#b4bec8"/><circle cx="50" cy="84" r="13" fill="#b4bec8" stroke="#6b7480" stroke-width="3.5"/><circle cx="50" cy="84" r="7" fill="#e6ecf0"/>';
ART.props.binoculars='<path d="M22 44 Q50 -2 78 44" fill="none" stroke="#6b4a2a" stroke-width="3.5"/><rect x="42" y="50" width="16" height="10" rx="3" fill="#2b3a4a"/><circle cx="31" cy="64" r="19" fill="#3a4a5a" stroke="#2b3a4a" stroke-width="3"/><circle cx="69" cy="64" r="19" fill="#3a4a5a" stroke="#2b3a4a" stroke-width="3"/><circle cx="31" cy="64" r="12" fill="#7fb8d8"/><circle cx="69" cy="64" r="12" fill="#7fb8d8"/><path d="M25 58 Q28 52 36 52 M63 58 Q66 52 74 52" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>';

/* ---------- scene helpers ---------- */
function tint(o){return o.sky==='dusk'?r(0,0,800,340,'#4a2a5a',0,.22):(o.sky==='night'?r(0,0,800,340,'#0b1030',0,.5):'');}
function arch(cx,base,w,h){var l=cx-w/2,rr=cx+w/2,t=base-h;return 'M'+l+' '+base+' V'+(t+w/2)+' A'+(w/2)+' '+(w/2)+' 0 0 1 '+rr+' '+(t+w/2)+' V'+base+'Z';}
/* a fan of leaves growing from (x,y): n leaves, length len, spread in degrees, colours cycle */
function lv(x,y,n,len,cols,spread){var s='',i,a;for(i=0;i<n;i++){a=n>1?-spread/2+spread*i/(n-1):0;
  s+='<g transform="rotate('+a+' '+x+' '+y+')"><ellipse cx="'+x+'" cy="'+(y-len/2)+'" rx="'+(len*.2)+'" ry="'+(len/2)+'" fill="'+cols[i%cols.length]+'"/><path d="M'+x+' '+y+' V'+(y-len*.9)+'" stroke="#2f6a35" stroke-width="1.4" opacity=".5"/></g>';}return s;}
function pot(x,y,w,h,col){return '<path d="M'+(x-w/2)+' '+(y-h)+' H'+(x+w/2)+' L'+(x+w/2-w*.15)+' '+y+' H'+(x-w/2+w*.15)+'Z" fill="'+(col||'#c4693f')+'"/>'+r(x-w/2-2,y-h-4,w+4,6,'#d98a5a',2);}
function pplant(x,y,w,h,cols,col){return lv(x,y-h-2,5,h*1.6,cols||[G2,G3,G1],110)+pot(x,y,w,h,col);}
function tree(x,base,s,c1,c2){c1=c1||G2;c2=c2||G3;return r(x-4*s,base-46*s,8*s,46*s,BR)+c(x,base-62*s,26*s,c1)+c(x-18*s,base-48*s,19*s,c2)+c(x+19*s,base-50*s,19*s,c1);}
function pine(x,base,h,w,c1,c2){c1=c1||'#2f6a3e';c2=c2||'#3d8450';var s=r(x-3,base-10,6,12,'#5a3a22'),i,t;
  for(i=0;i<4;i++){t=base-10-h*i*.24;s+='<path d="M'+x+' '+(t-h*.38)+' L'+(x+w*(1-i*.17))+' '+t+' L'+(x-w*(1-i*.17))+' '+t+'Z" fill="'+(i%2?c2:c1)+'"/>';}return s;}
function flwr(x,y,rad,col,mid){return c(x-rad,y,rad*.8,col)+c(x+rad,y,rad*.8,col)+c(x,y-rad,rad*.8,col)+c(x,y+rad,rad*.8,col)+c(x,y,rad*.7,mid||'#ffd166');}
function dandelion(x,y,clock){return p('M'+x+' '+y+' V'+(y-22),'none','#5fa84f',2)+(clock?c(x,y-26,6,'#fff',.9)+c(x,y-26,2,'#d8d8d8'):c(x,y-25,5.5,'#ffd23a')+c(x,y-25,3,'#f2b134'))+p('M'+x+' '+(y-8)+' q-8 -2 -10 4','none','#5fa84f',2);}
function clouds(a){return '<g fill="#fff" opacity="'+(a||.85)+'"><ellipse cx="130" cy="58" rx="46" ry="13"/><ellipse cx="165" cy="48" rx="28" ry="12"/><ellipse cx="470" cy="36" rx="40" ry="11"/><ellipse cx="500" cy="28" rx="24" ry="10"/><ellipse cx="730" cy="92" rx="34" ry="10"/></g>';}

/* ---------- the Glasshouse (home): glass roof, iron arches, staging, workbench, Kachu's warm corner ---------- */
ART.scenes.glasshouse=function(o){
  var w1=o.world==='w1',h='<defs>'+lin('bgGhS','#d2efe0','#f7f9e6')+lin('bgGhF','#d8c8a4','#c4af86')+lin('bgGhW','#cfe9f6','#d8f0d0')+'</defs>',i,x;
  h+=r(0,0,800,266,'url(#bgGhS)');
  /* roof panes and ribs */
  h+=r(0,0,800,48,'#bfe6da',0,.8)+'<g stroke="#2f5240" stroke-width="3" opacity=".85"><path d="M0 24 H800"/>';
  for(i=0;i<=8;i++)h+='<path d="M'+(i*100)+' 0 V48"/>';
  h+='</g><path d="M0 48 H800" stroke="#2f5240" stroke-width="6"/>';
  /* arched windows with iron frames */
  [110,290,510,690].forEach(function(cx){
    h+='<path d="'+arch(cx,252,118,196)+'" fill="url(#bgGhW)"/>'
      +e(cx-20,230,30,16,'#8fcf7a',.7)+e(cx+22,236,34,18,'#6fb86a',.7)
      +'<path d="'+arch(cx,252,118,196)+'" fill="none" stroke="#2f5240" stroke-width="5"/>'
      +'<path d="M'+cx+' 62 V252 M'+(cx-59)+' 130 H'+(cx+59)+' M'+(cx-59)+' 190 H'+(cx+59)+'" stroke="#2f5240" stroke-width="3" opacity=".85"/>';});
  h+=r(0,248,800,20,'#9a6a4a')+'<path d="M0 258 H800" stroke="#7a4a2e" stroke-width="2"/>';
  /* sun stripes through the glass */
  h+='<g fill="#fff8c8" opacity=".22"><path d="M120 0 L200 0 L360 340 L270 340Z"/><path d="M330 0 L390 0 L520 340 L450 340Z"/><path d="M560 0 L640 0 L790 340 L700 340Z"/></g>';
  /* chalkboard with a leaf (above the heads) */
  h+=r(338,58,124,76,'#8a5a2a',5)+r(345,65,110,62,'#2f5d4a',3)+p('M400 118 V84 M400 100 Q384 98 380 86 Q394 86 400 98 M400 94 Q416 92 420 80 Q406 80 400 92','none','#e8f4e8',2.4)+r(358,134,30,5,'#e8e0c8',2)
    +p('M360 78 h22 M420 112 h24','none','#bfe0cf',2);
  /* floor */
  h+=r(0,266,800,74,'url(#bgGhF)')+'<g stroke="#b79d70" stroke-width="2" opacity=".7"><path d="M0 292 H800 M0 318 H800"/><path d="M80 266 v26 M240 266 v26 M400 266 v26 M560 266 v26 M720 266 v26 M160 292 v26 M320 292 v26 M480 292 v26 M640 292 v26 M60 318 v22 M220 318 v22 M380 318 v22 M540 318 v22 M700 318 v22"/></g>';
  /* banana plant (left) */
  h+=r(62,150,16,116,'#9ac07a')+lv(70,150,7,120,[G2,G3,'#5aa04a'],160)+lv(70,160,3,80,[G1,G2],100);
  /* staging with pots (left of centre) and a workbench with an old microscope */
  h+=r(120,226,150,8,'#a8683a')+r(128,234,8,32,BR)+r(254,234,8,32,BR)
    +pplant(150,226,22,18,[G2,G3,G4],'#c4693f')+pplant(188,226,20,14,['#6fb86a','#8fcf7a'],'#3f87c9')+pplant(228,226,24,20,[G1,G2,G3],'#d98a5a');
  h+=r(560,226,150,8,'#a8683a')+r(568,234,8,32,BR)+r(694,234,8,32,BR)
    +pplant(590,226,22,18,['#8fcf7a',G2],'#c4693f')+pplant(662,226,22,16,[G2,G3,'#6fb86a'],'#d98a5a')
    +'<path d="M614 226 L616 206 H640 L644 226Z" fill="#4a8fc4"/><path d="M640 212 H654 L662 200" fill="none" stroke="#4a8fc4" stroke-width="5" stroke-linecap="round"/><rect x="612" y="202" width="34" height="5" rx="2" fill="#6aa8d8"/>';
  /* workbench in the middle with microscope */
  h+=r(300,236,200,12,'#9a6a3c')+r(310,248,10,20,BR)+r(480,248,10,20,BR)
    +r(350,222,30,14,'#4a5a66',3)+p('M360 222 V198 Q372 196 372 210','none','#4a5a66',7)+'<rect x="366" y="170" width="11" height="34" rx="3" fill="#6b7a86" transform="rotate(16 372 190)"/><circle cx="364" cy="222" r="0" fill="none"/>'
    +r(344,232,46,5,'#2f3a44',2);
  /* seed drawers (far right) and jasmine on its frame */
  h+=r(722,106,56,140,'#a8683a',4)+'<g fill="#c98a52" stroke="#6b4426" stroke-width="1.6"><rect x="728" y="114" width="20" height="16"/><rect x="752" y="114" width="20" height="16"/><rect x="728" y="136" width="20" height="16"/><rect x="752" y="136" width="20" height="16"/><rect x="728" y="158" width="20" height="16"/><rect x="752" y="158" width="20" height="16"/><rect x="728" y="180" width="20" height="16"/><rect x="752" y="180" width="20" height="16"/></g>'
    +'<g fill="#fff6dc"><rect x="733" y="119" width="10" height="5"/><rect x="757" y="141" width="10" height="5"/><rect x="733" y="163" width="10" height="5"/><rect x="757" y="185" width="10" height="5"/></g>';
  h+='<g><path d="M770 266 V98 M742 266 V98 M714 266 V98" stroke="none"/></g>';
  h+='<g stroke="#8a5a34" stroke-width="3"><path d="M520 250 V90 M580 250 V90 M520 120 H580 M520 160 H580 M520 200 H580"/></g>'
    +p('M550 250 Q530 200 560 170 Q530 140 556 100 Q540 80 560 70','none','#3f7d3a',3)
    +'<g fill="#3f9a48"><ellipse cx="538" cy="190" rx="9" ry="5"/><ellipse cx="566" cy="158" rx="9" ry="5"/><ellipse cx="540" cy="128" rx="9" ry="5"/><ellipse cx="562" cy="100" rx="9" ry="5"/><ellipse cx="552" cy="226" rx="9" ry="5"/></g>'
    +'<g>'+[[534,176],[566,200],[548,142],[568,120],[540,108],[556,84],[530,222]].map(function(a){return flwr(a[0],a[1],3.4,'#fff','#ffe27a');}).join('')+'</g>'
    +pot(550,262,40,26,'#3f87c4')+r(528,232,44,5,'#6aa8d8',2);
  /* Kachu's warm corner: a patch of sun, a straw bed, dandelions */
  h+=e(676,320,110,16,'#fff3b0',.35)+e(672,324,50,12,'#e0c27a')+e(672,320,40,8,'#f0d896')
    +dandelion(622,320)+dandelion(634,326,1)+dandelion(726,322)+dandelion(738,328,1)+dandelion(712,316);
  /* W1 only: the low salt-water bed of mangrove seedlings with its own blue hose */
  if(w1){
    h+=r(24,292,180,44,'#8a5a34',5)+r(24,292,180,8,'#a8683a',4)+e(114,298,84,9,'#7ec8d8')
      +'<g stroke="#e8f4f4" stroke-width="2" opacity=".7" stroke-linecap="round"><path d="M44 300 h12 M150 302 h14 M96 296 h10"/></g>';
    [50,84,118,152,184].forEach(function(x,i){h+=p('M'+x+' 298 V'+(278-i%2*6),'none','#6b4a2a',3)+p('M'+x+' 292 L'+(x-8)+' 300 M'+x+' 292 L'+(x+8)+' 300','none','#8a6a3a',2)+lv(x,280-i%2*6,3,18,['#4fae5a','#6fc66a'],80);});
    h+=r(196,322,16,10,'#2f7fd0',3)+p('M210 327 Q250 340 300 330 T380 332','none','#2f7fd0',5)+p('M210 327 Q250 340 300 330 T380 332','none','#7fb8f0',1.5);
  }
  return h+tint(o)+(o.inner||'');
};

/* ---------- the meadow below the Glasshouse ---------- */
ART.scenes.meadow=function(o){
  var h='<defs>'+lin('bgMeS','#8fd0f5','#e9f6e4')+'</defs>',i;
  h+=r(0,0,800,200,'url(#bgMeS)')+c(700,62,26,'#fff3b0')+c(700,62,44,'#fff3b0',.3)+clouds(.9);
  h+=p('M0 170 Q120 112 260 158 T520 146 T800 132 V230 H0Z','#a9d9a0')+p('M0 190 Q160 150 330 184 T800 170 V240 H0Z','#8cc87e');
  /* far Glasshouse on the hill */
  h+=r(612,112,118,38,'#dff3ee')+'<path d="M612 112 Q671 64 730 112Z" fill="#e8f7f2" stroke="#5a8a7a" stroke-width="2.4"/><path d="M612 112 H730 M636 112 V150 M671 70 V150 M706 112 V150 M630 98 Q671 78 712 98" stroke="#5a8a7a" stroke-width="1.8" fill="none"/>'+r(612,150,118,5,'#7a6a58');
  h+=r(0,188,800,152,'#79c266')+'<g fill="#8cd27a" opacity=".7"><ellipse cx="200" cy="232" rx="180" ry="16"/><ellipse cx="620" cy="268" rx="200" ry="18"/></g>';
  h+=tree(74,236,1.1,'#e0a23a','#efbf5a')+tree(752,226,.8,G2,G3);
  /* stone path */
  h+=p('M350 340 Q392 300 402 250 Q408 214 414 190 L436 190 Q436 222 452 262 Q480 304 540 340Z','#dcd2ba')+'<g fill="none" stroke="#bfb396" stroke-width="2"><path d="M380 318 H468 M396 286 H452 M404 258 H440 M410 232 H436"/></g>';
  /* wildflowers */
  var cols=['#f2c94c','#e9a8b8','#fff','#c9a8f0','#ff9a7a'];
  for(i=0;i<56;i++){var x=(i*137+40)%800,y=204+((i*53)%126);if(x>340&&x<540&&y<330&&y>200&&Math.abs(x-440)<60)continue;h+=c(x,y,3.4,cols[i%5])+c(x,y,1.3,'#f6a33a');}
  /* a log, a bird table with a robin, butterflies */
  h+=r(84,282,120,28,'#7a5230',13)+e(204,296,10,14,'#c9a46a')+e(204,296,5,8,'#a8844a')+'<path d="M96 292 H190 M92 302 H184" stroke="#5a3a22" stroke-width="2" opacity=".6"/>';
  h+=r(688,226,6,84,BR)+r(664,224,54,6,'#a8683a',2)+'<path d="M662 222 L691 200 L720 222Z" fill="#b4623c"/>'+e(678,218,7,6,'#8a5a34')+c(684,212,4.5,'#8a5a34')+e(679,220,3.5,3,'#e2574c')+p('M688 212 l5 2 l-5 1','#f2b134');
  h+='<g class="wing"><path d="M300 172 q-8 -10 -14 -2 q4 10 14 2 M300 172 q8 -10 14 -2 q-4 10 -14 2" fill="#f29a4a"/></g><g><path d="M560 196 q-7 -9 -12 -2 q3 9 12 2 M560 196 q7 -9 12 -2 q-3 9 -12 2" fill="#c9a8f0"/></g>';
  return h+tint(o)+(o.inner||'');
};

/* ---------- the potting shed ---------- */
ART.scenes.potting=function(o){
  var h=r(0,0,800,266,'#b98a5c'),i;
  for(i=0;i<20;i++)h+=r(i*40,0,2,266,'#a47546',0,.8);
  /* window with the celery jar on the sill */
  h+=r(322,28,156,108,'#f2ebdc',4)+r(332,38,136,88,'#bfe6f5')+e(400,118,60,14,'#8fcf7a',.8)+'<path d="M400 38 V126 M332 82 H468" stroke="#f2ebdc" stroke-width="5"/><path d="M344 48 Q356 44 366 52" stroke="#fff" stroke-width="3" fill="none" opacity=".8" stroke-linecap="round"/>'
    +r(314,134,172,9,'#d8c9a6',3)
    +'<path d="M388 98 h24 v32 q0 6 -6 6 h-12 q-6 0 -6 -6z" fill="#dff1f8" opacity=".9" stroke="#8fb8d0" stroke-width="2"/><path d="M390 112 h20 v18 q0 4 -4 4 h-12 q-4 0 -4 -4z" fill="#8fcff0" opacity=".8"/><path d="M396 124 V80 M404 124 V74 M400 124 V84" stroke="#9ac07a" stroke-width="4" stroke-linecap="round"/>'+lv(400,82,5,24,['#5fa84f','#8fcf7a'],110);
  /* shelves with pots (left) and seed packets (right) */
  h+=r(14,118,210,7,'#8a5a34')+pot(50,118,26,22)+pot(50,98,22,18,'#b85a34')+pot(88,118,28,26,'#d98a5a')+pot(128,118,24,18)+pot(128,100,20,16,'#b85a34')+pot(170,118,30,28)+pot(204,118,18,14,'#d98a5a');
  h+=r(590,118,196,7,'#8a5a34');['#e2574c','#f2c94c','#5fa84f','#4a8fc4','#e9a8b8','#f29a4a'].forEach(function(cl,i){h+=r(600+i*18,92,14,26,'#fff6dc',2)+r(602+i*18,96,10,10,cl,2);});
  h+='<path d="M750 118 L752 104 H772 L776 118Z" fill="#4a8fc4"/><path d="M772 108 H782 L788 98" stroke="#4a8fc4" stroke-width="4" fill="none" stroke-linecap="round"/>';
  /* hose reels */
  h+=c(262,70,28,'#3f8f5a')+c(262,70,18,'#2f7a4a')+c(262,70,8,'#b98a5c')+c(262,70,22,'none')+p('M262 98 Q280 130 300 120','none','#3f8f5a',5)+'<circle cx="262" cy="70" r="26" fill="none" stroke="#6bbf86" stroke-width="2" stroke-dasharray="6 5"/>';
  /* floor */
  h+=r(0,266,800,74,'#b9b3a6')+'<g stroke="#a39d90" stroke-width="2"><path d="M0 296 H800 M0 322 H800 M120 266 v30 M300 296 v26 M520 266 v30 M700 296 v26"/></g>';
  /* compost sacks (left) */
  h+='<path d="M22 300 Q18 236 50 232 Q82 236 78 300Z" fill="#cdb98c" stroke="#a8946a" stroke-width="2.4"/><rect x="34" y="256" width="32" height="20" rx="3" fill="#fff6dc"/><path d="M40 262 h20 M40 268 h14" stroke="#7a6a3a" stroke-width="2.4"/><path d="M82 306 Q80 252 110 250 Q140 252 138 306Z" fill="#b9a574" stroke="#a8946a" stroke-width="2.4"/><rect x="94" y="268" width="32" height="18" rx="3" fill="#fff6dc"/><path d="M100 274 h20 M100 280 h12" stroke="#7a6a3a" stroke-width="2.4"/>';
  /* sink and tap (right) */
  h+=r(604,178,140,52,'#e8f0ee',4)+'<g stroke="#cfdad6" stroke-width="2"><path d="M604 196 H744 M604 214 H744 M640 178 V230 M674 178 V230 M708 178 V230"/></g>'
    +'<path d="M672 178 V160 Q672 150 684 150 H696" fill="none" stroke="#8e9aa6" stroke-width="7" stroke-linecap="round"/><rect x="690" y="150" width="10" height="8" rx="2" fill="#aab4bd"/>'
    +'<path d="M620 230 H728 L724 258 Q724 266 716 266 H632 Q624 266 624 258Z" fill="#f4f8f6" stroke="#cfdad6" stroke-width="3"/><rect x="636" y="266" width="8" height="0" fill="none"/>';
  return h+tint(o)+(o.inner||'');
};

/* ---------- the apricot orchard on terraces ---------- */
ART.scenes.orchard=function(o){
  var h='<defs>'+lin('bgOrS','#9fd6ee','#f6efd8')+'</defs>',i;
  h+=r(0,0,800,190,'url(#bgOrS)')+clouds(.8)+p('M0 150 L90 96 L150 128 L240 70 L330 130 L420 100 L520 138 L640 88 L800 140 V190 H0Z','#cfdde6')+p('M240 70 L262 92 L246 88 L236 98 L226 90Z M640 88 L662 108 L646 104 L636 114 L626 106Z','#fff');
  h+=r(0,150,800,70,'#9acb6a')+r(0,214,800,48,'#86bf5a');
  /* back row with fruit, front row without */
  [60,170,280,390,500,610,720].forEach(function(x,i){h+=tree(x,210,.62,'#4f9a47','#64b058')+c(x-10,152,2.6,'#f29a3c')+c(x+8,156,2.6,'#f29a3c')+c(x-2,146,2.6,'#f29a3c')+c(x+14,148,2.6,'#f29a3c');});
  h+=r(0,208,800,10,'#b8b0a0')+'<g stroke="#9a9282" stroke-width="1.6"><path d="M0 213 H800"/></g>';
  [110,300,500,690].forEach(function(x){h+=tree(x,262,.95,'#3f8f3f','#55a24c');});
  /* stone wall and grass */
  h+=r(0,258,800,26,'#b8b0a0')+'<g stroke="#9a9282" stroke-width="2"><path d="M0 271 H800"/><path d="M40 258 v13 M120 258 v13 M200 258 v13 M280 258 v13 M360 258 v13 M440 258 v13 M520 258 v13 M600 258 v13 M680 258 v13 M760 258 v13 M80 271 v13 M160 271 v13 M240 271 v13 M320 271 v13 M400 271 v13 M480 271 v13 M560 271 v13 M640 271 v13 M720 271 v13"/></g>'
    +r(0,284,800,56,'#6fb36a');
  for(i=0;i<22;i++)h+=c((i*89+20)%800,292+((i*37)%40),2.8,['#fff','#f2c94c','#e9a8b8'][i%3]);
  /* three white beehives on stands: the first one stands where a phone still shows it, behind Kachu */
  [[549,-26],[640,0],[712,0]].forEach(function(a){var x=a[0];h+='<g transform="translate(0 '+a[1]+')">'+r(x-16,300,5,14,BR)+r(x+11,300,5,14,BR)+r(x-18,274,38,28,'#f6f4ec',2)+r(x-18,254,38,20,'#fbfaf4',2)+'<path d="M'+(x-18)+' 274 H'+(x+20)+'" stroke="#d8d4c4" stroke-width="2"/>'+r(x-10,296,22,4,'#3a2a1a',2)+'<path d="M'+(x-24)+' 254 L'+x+' 240 L'+(x+26)+' 254Z" fill="#b4bec8"/>'+c(x-22,290,1.6,'#f2b134')+c(x+26,284,1.6,'#f2b134')+'</g>';});
  return h+tint(o)+(o.inner||'');
};

/* ---------- the stream with a footbridge ---------- */
ART.scenes.stream=function(o){
  var h='<defs>'+lin('bgStS','#9fd6ee','#eaf5e0')+'</defs>',i;
  h+=r(0,0,800,190,'url(#bgStS)')+clouds(.85)+p('M0 160 Q160 110 320 150 T640 140 T800 130 V210 H0Z','#a9d9a0')+tree(60,214,.9,G2,G3)+tree(740,210,1,'#3f8f3f',G2)+tree(180,206,.6,G3,G4);
  h+=r(0,190,800,100,'#8cc87e');
  /* water, ripples, stones */
  h+=p('M0 214 Q200 202 400 216 T800 208 V290 Q600 298 400 286 T0 294Z','#6bb7e0')+p('M0 222 Q200 212 400 224 T800 218 V240 Q600 250 400 240 T0 244Z','#8fcdf0',null,0,.55);
  h+='<g fill="none" stroke="#e8f6ff" stroke-width="2.4" stroke-linecap="round" opacity=".8"><path d="M60 250 q10 -5 20 0 M200 268 q10 -5 20 0 M330 240 q10 -5 20 0 M470 270 q10 -5 20 0 M600 248 q10 -5 20 0 M730 266 q10 -5 20 0"/></g>';
  h+=e(140,272,22,9,'#9aa3aa')+e(268,252,16,7,'#aeb6bc')+e(520,282,24,9,'#9aa3aa')+e(660,260,18,7,'#b4bcc2')+e(400,246,13,5,'#a4adb3');
  /* footbridge */
  h+='<path d="M300 220 Q410 160 520 220" fill="none" stroke="#7a4a28" stroke-width="12" stroke-linecap="round"/><path d="M300 212 Q410 152 520 212" fill="none" stroke="#a8683a" stroke-width="8" stroke-linecap="round"/><g stroke="#6b4426" stroke-width="2.4"><path d="M330 186 V214 M370 170 V200 M410 164 V196 M450 170 V200 M490 186 V214"/></g><path d="M308 190 Q410 128 512 190" fill="none" stroke="#a8683a" stroke-width="4" stroke-linecap="round"/>';
  /* reeds, frogspawn, dragonflies */
  [[40,296],[62,300],[740,296],[762,300],[22,304]].forEach(function(a,i){var x=a[0],y=a[1];h+=p('M'+x+' '+y+' V'+(y-60-i%2*14)+' M'+(x+8)+' '+y+' V'+(y-48)+' M'+(x-8)+' '+y+' V'+(y-40),'none','#4f8f45',3)+r(x-3,y-70-i%2*14,6,16,'#7a4a28',3);});
  h+='<g fill="#d9f0e0" opacity=".85" stroke="#8fb8a0" stroke-width="1"><circle cx="100" cy="288" r="5"/><circle cx="110" cy="292" r="5"/><circle cx="92" cy="294" r="5"/><circle cx="104" cy="298" r="5"/><circle cx="116" cy="300" r="5"/><circle cx="96" cy="304" r="5"/></g><g fill="#2b1d16"><circle cx="100" cy="288" r="1.6"/><circle cx="110" cy="292" r="1.6"/><circle cx="92" cy="294" r="1.6"/><circle cx="104" cy="298" r="1.6"/><circle cx="116" cy="300" r="1.6"/><circle cx="96" cy="304" r="1.6"/></g>';
  h+='<g><path d="M570 160 H594" stroke="#2a8fbf" stroke-width="3" stroke-linecap="round"/><ellipse cx="578" cy="154" rx="9" ry="3.4" fill="#cfe9f6" opacity=".8" transform="rotate(-14 578 154)"/><ellipse cx="586" cy="166" rx="9" ry="3.4" fill="#cfe9f6" opacity=".8" transform="rotate(14 586 166)"/></g><g><path d="M236 188 H258" stroke="#3a9a6a" stroke-width="3" stroke-linecap="round"/><ellipse cx="244" cy="182" rx="8" ry="3" fill="#cfe9f6" opacity=".8" transform="rotate(-14 244 182)"/><ellipse cx="252" cy="194" rx="8" ry="3" fill="#cfe9f6" opacity=".8" transform="rotate(14 252 194)"/></g>';
  h+=r(0,290,800,50,'#6fb36a');
  for(i=0;i<20;i++)h+=c((i*97+30)%800,298+((i*31)%36),2.8,['#fff','#f2c94c','#c9a8f0'][i%3]);
  return h+tint(o)+(o.inner||'');
};

/* ---------- the garden café kitchen (dressed for baking in World 4) ---------- */
ART.scenes.kitchen=function(o){
  var w4=o.world==='w4',h=r(0,0,800,266,'#f4ead4'),i;
  h+=r(0,150,800,116,'#e3efe9')+'<g stroke="#fff" stroke-width="2"><path d="M0 178 H800 M0 206 H800 M0 234 H800"/>';
  for(i=0;i<=20;i++)h+='<path d="M'+(i*40)+' 150 V266"/>';
  h+='</g>'+r(0,146,800,6,'#7fb8aa');
  /* big clock, window, shelf with lunchboxes */
  h+=c(400,70,36,'#fff6dc')+'<circle cx="400" cy="70" r="36" fill="none" stroke="#6b4a2a" stroke-width="6"/><g stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"><path d="M400 40 v6 M400 94 v6 M370 70 h6 M424 70 h6"/></g><path d="M400 70 V48 M400 70 L414 78" stroke="#2b1d16" stroke-width="4" stroke-linecap="round"/>'+c(400,70,3.4,'#e2574c');
  h+=r(600,34,126,98,'#8a5a34',4)+r(608,42,110,82,'#bfe6f5')+'<path d="M663 42 V124 M608 83 H718" stroke="#8a5a34" stroke-width="4"/>'+p('M608 42 Q624 78 618 124 H608Z M718 42 Q702 78 708 124 H718Z','#e2574c');
  h+=r(24,96,214,7,'#8a5a34')+r(36,66,40,30,'#e2574c',5)+r(44,60,24,8,'#b8372e',3)+r(86,70,40,26,'#3f87c9',5)+r(94,64,24,8,'#2e6ea8',3)+r(136,74,36,22,'#f2b134',5)+r(182,72,38,24,'#5fa84f',5);
  /* the counter with stove, tawa and roti, or the baking dress */
  h+=r(0,224,800,18,'#a8683a')+r(0,242,800,26,'#8a5530')+'<g stroke="#6b4426" stroke-width="2"><path d="M120 242 V268 M280 242 V268 M440 242 V268 M600 242 V268 M760 242 V268"/></g>';
  if(!w4){
    h+=r(100,204,100,22,'#3a3a40',4)+e(150,204,38,8,'#24242c')+e(150,200,34,6,'#3a3a40')+p('M118 214 h64','none','#6b6b72',2)
      +e(262,216,22,6,'#f1d9a0')+e(262,211,22,6,'#f6e4b6')+e(262,206,22,6,'#f1d9a0')
      +'<path d="M216 192 q-6 -10 0 -18 M230 190 q-6 -10 0 -18" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>'
      +'<path d="M545 224 Q550 252 600 252 Q650 252 655 224Z" fill="#f6efe0" stroke="#d6ccb8" stroke-width="2"/>'+c(572,214,11,'#e2574c')+c(598,210,11,'#f29a4a')+c(624,214,11,'#e2574c')+c(586,222,9,'#f2b134')+c(612,222,10,'#5fa84f');
    h+=r(40,150,70,74,'#c98a52',3)+r(46,156,58,62,'#e0b074')+'<rect x="52" y="166" width="46" height="30" rx="4" fill="#e2574c"/><rect x="60" y="160" width="30" height="8" rx="3" fill="#b8372e"/><path d="M56 182 h38" stroke="#fff" stroke-width="3"/>';
  }else{
    h+='<path d="M20 266 V170 Q20 126 78 126 Q136 126 136 170 V266Z" fill="#b9603f" stroke="#8f4a30" stroke-width="3"/><g stroke="#8f4a30" stroke-width="2" opacity=".7"><path d="M20 190 H136 M20 220 H136 M20 246 H136 M50 150 V266 M104 150 V266"/></g><path d="M44 266 V214 Q44 186 78 186 Q112 186 112 214 V266Z" fill="#2a1a14"/><path d="M52 266 V218 Q52 196 78 196 Q104 196 104 218 V266Z" fill="#f2a03a"/><path d="M62 266 V232 Q62 212 78 212 Q94 212 94 232 V266Z" fill="#ffd166"/>';
    h+=r(168,200,60,26,'#f8f4ea',4)+r(168,206,60,6,'#4a8fc4')+r(176,196,44,6,'#e8e0c8',3);
    h+=r(300,196,84,30,'#d8b878',6)+p('M300 208 H384','none','#b8985a',2)+'<text x="342" y="222" font-size="12" font-weight="700" text-anchor="middle" fill="#6b4a2a" font-family="Quicksand,sans-serif">BREAD</text>'
      +e(470,214,34,12,'#d9983a')+e(470,208,30,10,'#e8ae52')+p('M448 208 l8 -6 M466 204 l8 -6 M484 208 l8 -6','none','#b8782a',2)+e(560,216,26,10,'#d9983a')+e(560,211,22,8,'#e8ae52');
    h+='<g>'+[[160,16,'#e08a3a'],[200,22,'#c9422a'],[246,14,'#e8b83a'],[286,20,'#b85a2a'],[330,14,'#e08a3a'],[512,18,'#c9422a'],[560,12,'#e8b83a'],[740,20,'#b85a2a']].map(function(a){return p('M'+a[0]+' '+a[1]+' q10 -6 16 4 q-8 12 -16 -4z',a[2]);}).join('')+'</g>'+p('M150 14 Q300 34 450 14 T760 16','none','#6b4a2a',2);
  }
  h+=r(0,268,800,72,'#d9cdb0')+'<g fill="#c9b994">';
  for(i=0;i<20;i++){h+=r(i*40,268,20,26)+r(i*40+20,294,20,26)+r(i*40,320,20,20);}
  h+='</g>';
  return h+tint(o)+(o.inner||'');
};

/* ---------- the nurse's room by the garden gate ---------- */
ART.scenes.clinic=function(o){
  var h=r(0,0,800,266,'#dcf0f0')+r(0,176,800,90,'#8cc8c4')+r(0,172,800,6,'#fff',0,.8),i;
  /* see-through body poster over clothes (a simple outline only) */
  h+=r(36,40,112,170,'#fff',5)+'<rect x="36" y="40" width="112" height="170" rx="5" fill="none" stroke="#6aa8a4" stroke-width="3"/>'
    +c(92,76,14,'#f1d2b0')+'<path d="M92 92 L62 100 L56 150 L72 152 L74 122 L74 188 L110 188 L110 122 L112 152 L128 150 L122 100Z" fill="#7fb8e0"/>'
    +'<path d="M92 92 L62 100 L56 150 L72 152 L74 188 L110 188 L112 152 L128 150 L122 100Z" fill="none" stroke="#4a8fc4" stroke-width="2.4" stroke-dasharray="5 4"/>'
    +p('M84 108 Q76 108 76 122 Q78 140 88 144 Z M100 108 Q108 108 108 122 Q106 140 96 144Z','#f7c6d2',null,0,.8)+p('M92 120 q-6 -8 -10 0 q0 8 10 14 q10 -6 10 -14 q-4 -8 -10 0z','#e2574c')+r(48,196,88,5,'#6aa8a4',2)+r(60,48,64,5,'#6aa8a4',2);
  /* height chart (a strip with marks, no scales) */
  h+=r(172,40,26,216,'#fff6dc',3)+'<g stroke="#8a6a4a" stroke-width="2.4" stroke-linecap="round">';
  for(i=0;i<14;i++)h+='<path d="M172 '+(52+i*15)+' h'+(i%2?10:16)+'"/>';
  h+='</g><circle cx="185" cy="46" r="0" fill="none"/>'+c(190,100,5,'#e2574c')+p('M190 100 H236','none','#e2574c',2);
  /* window and first-aid box */
  h+=r(300,40,120,86,'#f2ebdc',4)+r(308,48,104,70,'#bfe6f5')+'<path d="M360 48 V118 M308 83 H412" stroke="#f2ebdc" stroke-width="4"/>'+p('M316 112 Q340 90 372 108 Q392 96 408 112 V118 H316Z','#8fcf7a');
  h+=r(466,48,56,44,'#f8f8f4',6)+'<rect x="466" y="48" width="56" height="44" rx="6" fill="none" stroke="#cfd6d6" stroke-width="2.4"/><path d="M494 56 V84 M480 70 H508" stroke="#3a9a5a" stroke-width="9" stroke-linecap="round"/>'+r(488,40,12,8,'#cfd6d6',3);
  /* sink with soap, mirror, towel */
  h+=r(588,40,92,74,'#e8f6f8',6)+'<rect x="588" y="40" width="92" height="74" rx="6" fill="none" stroke="#a8c8cc" stroke-width="4"/><path d="M600 52 Q610 48 622 50" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/>'
    +r(600,168,100,14,'#f4f8f6',5)+'<path d="M606 180 H694 L688 210 H612Z" fill="#fff" stroke="#cfdad6" stroke-width="2.4"/>'
    +p('M650 168 V148 Q650 138 662 138 H672','none','#8e9aa6',6)+r(668,138,8,8,'#aab4bd',2)
    +r(700,128,16,34,'#3c8dbc',5)+r(704,120,8,10,'#1f6a98',2)+c(724,176,8,'#e8f6ff',.8)+c(736,168,5,'#e8f6ff',.8)+c(716,186,5,'#e8f6ff',.7)
    +r(728,104,42,60,'#fff6dc',3)+'<path d="M728 116 H770 M728 128 H770" stroke="#e2574c" stroke-width="3"/>';
  h+=r(0,266,800,74,'#e8e4d8')+'<g stroke="#d3cdbc" stroke-width="2"><path d="M0 296 H800 M0 322 H800 M100 266 v30 M300 266 v30 M500 266 v30 M700 266 v30 M200 296 v26 M400 296 v26 M600 296 v26 M60 322 v18 M300 322 v18 M540 322 v18"/></g>';
  h+=r(236,238,46,26,'#a8683a',4)+r(244,264,6,12,BR)+r(268,264,6,12,BR);
  return h+tint(o)+(o.inner||'');
};

/* ---------- the football pitch below the garden (floodlit evenings; a bonfire heap by the fence) ---------- */
ART.scenes.pitch=function(o){
  var h='<defs>'+lin('bgPiS','#8fd0f5','#f4efd6')+'</defs>',i;
  h+=r(0,0,800,200,'url(#bgPiS)')+clouds(.8)+p('M0 150 Q160 100 320 140 T640 130 T800 120 V210 H0Z','#a9d9a0');
  [30,120,330,480,570,770].forEach(function(x,i){h+=pine(x,178,66+i%3*10,22);});
  /* fence with a heap of leaves behind it (unlit; it stands where a phone still shows its edge). A beat with sky:'smoke' lights it: the case is solved */
  h+='<g transform="translate(-72 0)">'+r(600,150,150,50,'#7a5230',6)+'<g stroke="#5a3a22" stroke-width="5" stroke-linecap="round"><path d="M610 196 L700 160 M700 196 L620 158 M640 198 L740 170 M730 198 L650 176 M660 156 L720 196"/></g><g fill="#a8683a"><rect x="612" y="180" width="130" height="12" rx="6"/><rect x="626" y="166" width="100" height="12" rx="6"/></g></g>';
  if(o.sky==='smoke')h+='<path d="M552 158 q-10 -20 6 -34 q0 12 10 16 q2 -12 10 -18 q10 18 2 36z" fill="#f2a03a"/><path d="M560 158 q-4 -12 4 -20 q8 8 6 20z" fill="#ffd34d"/>'
    +'<g fill="none" stroke-linecap="round"><path d="M566 118 Q540 88 500 96 T410 84 T300 98 T150 86" stroke="#8a8f94" stroke-width="34" opacity=".5"/><path d="M566 124 Q530 104 480 112 T370 104 T220 116 T90 108" stroke="#a9aeb2" stroke-width="24" opacity=".55"/><path d="M566 112 Q560 84 520 70 T400 58 T260 70" stroke="#c3c7ca" stroke-width="20" opacity=".5"/></g>';
  h+=r(0,190,800,8,'#8a5a34')+'<g fill="#a8683a">';
  for(i=0;i<14;i++)h+=r(i*60+10,176,7,34);
  h+='</g><path d="M0 188 H800 M0 200 H800" stroke="#8a5a34" stroke-width="4"/>';
  /* floodlight pylons */
  [[64,0],[742,0]].forEach(function(a){var x=a[0];h+=r(x-3,30,6,170,'#8e9aa6')+r(x-22,16,44,22,'#6b7480',3)+'<g fill="#fff6c0"><circle cx="'+(x-14)+'" cy="27" r="4"/><circle cx="'+x+'" cy="27" r="4"/><circle cx="'+(x+14)+'" cy="27" r="4"/></g>';});
  /* the pitch: mown stripes and white lines */
  var cl=['#5fb05a','#6bbd63'];
  for(i=0;i<6;i++)h+=r(0,212+i*22,800,22,cl[i%2]);
  h+='<g fill="none" stroke="#fff" stroke-width="3" opacity=".9"><path d="M0 222 H800"/><path d="M400 222 V340"/><ellipse cx="400" cy="318" rx="70" ry="26"/></g>';
  /* goal (left) and bench with bottles (right) */
  h+='<g fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M30 262 V190 H150 V262"/></g><path d="M30 190 L8 204 V262 M150 190 L172 204 V262" fill="none" stroke="#e8e8e8" stroke-width="3"/><g stroke="#fff" stroke-width="1.4" opacity=".55"><path d="M40 196 L22 208 M70 192 V260 M100 192 V260 M130 196 V260 M30 220 H150 M30 240 H150"/></g>';
  h+=r(652,262,120,8,'#3f8f5a',2)+r(660,270,8,22,'#2f6a42')+r(756,270,8,22,'#2f6a42')+r(652,244,120,6,'#3f8f5a',2)
    +r(668,226,12,22,'#8fd0f5',4)+r(666,222,16,6,'#fff',2)+r(690,226,12,22,'#f4f1e8',4)+r(688,222,16,6,'#2f8f4a',2)+r(714,226,12,22,'#8fd0f5',4)+r(712,222,16,6,'#fff',2);
  h+=c(170,322,12,'#fff')+'<circle cx="170" cy="322" r="12" fill="none" stroke="#6b7480" stroke-width="1.6"/><path d="M170 314 L176 319 L174 326 L166 326 L164 319Z" fill="#2f8f4a"/>';
  return h+tint(o)+(o.inner||'');
};

/* ---------- the deodar and pine forest above the garden ----------
   sky: none = a clear autumn afternoon going gold; 'dusk'; 'moths' = night, one dark trunk lit by a torch, pale and dark moths on it;
   'boxes' = dusk with two owl boxes up; 'owl' = the same with a barn owl on one box (the case is solved) */
function mothShape(x,y,s,a,pale){var w=pale?'#efe9da':'#4a3d38',e=pale?'#b9ae98':'#6b5a52',d=pale?'#6f675a':'#2a211e';
  return '<g transform="translate('+x+' '+y+') rotate('+a+') scale('+s+')"><path d="M0 -9 Q12 -9 23 9 Q12 14 0 8 Q-12 14 -23 9 Q-12 -9 0 -9Z" fill="'+w+'" stroke="'+e+'" stroke-width="1.5"/><path d="M0 -10 V9" stroke="'+d+'" stroke-width="4" stroke-linecap="round"/><path d="M8 0 l3 2 M13 6 l3 1 M-8 0 l-3 2 M-13 6 l-3 1 M7 7 l3 2 M-7 7 l-3 2" stroke="'+d+'" stroke-width="1.8" stroke-linecap="round" opacity=".75"/><path d="M-1 -11 q-3 -5 -7 -6 M1 -11 q3 -5 7 -6" fill="none" stroke="'+d+'" stroke-width="1.4" stroke-linecap="round"/></g>';}
function owlBox(x,y){return r(x-27,y,54,50,'#c98a52',4)+'<path d="M'+(x-27)+' '+(y+17)+' H'+(x+27)+' M'+(x-27)+' '+(y+34)+' H'+(x+27)+'" stroke="#a8683a" stroke-width="1.6"/><path d="M'+(x-35)+' '+(y+3)+' L'+x+' '+(y-17)+' L'+(x+35)+' '+(y+3)+'Z" fill="#7a4a28" stroke="#5a3418" stroke-width="2.4" stroke-linejoin="round"/><circle cx="'+x+'" cy="'+(y+21)+'" r="11.5" fill="#2a1a14"/>'+r(x-15,y+37,30,5,'#8a5a34',2);}
function barnOwl(x,y,s){return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-15 -4 Q-19 22 -5 40 L0 46 L5 40 Q19 22 15 -4Z" fill="#f7f0e2" stroke="#b98a4a" stroke-width="2"/><path d="M-15 -4 Q-21 20 -7 38 Q-9 16 -8 -2Z M15 -4 Q21 20 7 38 Q9 16 8 -2Z" fill="#d9a45a"/><path d="M0 -6 Q-10 -28 -19 -15 Q-21 1 0 9 Q21 1 19 -15 Q10 -28 0 -6Z" fill="#fffaf0" stroke="#c98f4a" stroke-width="2.4" stroke-linejoin="round"/>'+c(-8,-9,3.4,'#2b1d16')+c(8,-9,3.4,'#2b1d16')+'<path d="M0 -6 l-2.4 6 l2.4 4 l2.4 -4z" fill="#e0b088"/><path d="M-4 41 v5 M4 41 v5" stroke="#8a6a3c" stroke-width="2.6" stroke-linecap="round"/><g fill="#a8783a"><circle cx="-3" cy="18" r="1.3"/><circle cx="4" cy="24" r="1.3"/><circle cx="-2" cy="30" r="1.3"/></g></g>';}
ART.scenes.forest=function(o){
  var sky=o.sky,moths=sky==='moths',boxes=sky==='boxes'||sky==='owl',late=moths||boxes||sky==='dusk',h='<defs>'+(moths?lin('bgFoN','#1b2144','#3a3a66'):late?lin('bgFoS','#4a4a8a','#f0a878'):lin('bgFoD','#a9d3ea','#fbe7bd'))+'</defs>',i;
  h+=r(0,0,800,260,moths?'url(#bgFoN)':late?'url(#bgFoS)':'url(#bgFoD)');
  if(late)h+=(moths?'':c(640,170,60,'#ffd7a0',.25))+'<g fill="#fff8d6" opacity=".85"><circle cx="60" cy="30" r="1.8"/><circle cx="180" cy="52" r="1.4"/><circle cx="300" cy="22" r="1.8"/><circle cx="420" cy="44" r="1.4"/><circle cx="520" cy="18" r="1.8"/><circle cx="680" cy="40" r="1.4"/><circle cx="760" cy="76" r="1.8"/></g>';
  else h+=clouds(.7);
  for(i=0;i<9;i++)h+=late?pine(i*100+20,200,100,30,'#2a4a5a','#33596a'):pine(i*100+20,200,100,30,'#5f9a80','#6fae90');
  for(i=0;i<9;i++)h+=late?pine(i*100+70,228,120,38,'#24503a','#2f6a48'):pine(i*100+70,228,120,38,'#2f6a3e','#3d8450');
  h+=r(0,226,800,114,late?'#3d5a35':'#6a9450')+'<g fill="#c9822a" opacity=".85">';
  for(i=0;i<34;i++)h+='<ellipse cx="'+((i*127+30)%800)+'" cy="'+(246+((i*43)%90))+'" rx="5" ry="2.6" transform="rotate('+(i*37%90)+' '+((i*127+30)%800)+' '+(246+((i*43)%90))+')"/>';
  h+='</g>'+(late?r(0,226,800,114,'#2a2450',0,.12):'');
  /* big trunks left and right */
  h+=r(10,0,38,340,'#5a4030')+r(752,0,38,340,'#5a4030')+'<g stroke="#3e2a1c" stroke-width="2.6" opacity=".7"><path d="M24 20 V330 M38 0 V340 M766 20 V330 M780 0 V340"/></g>'
    +r(20,0,6,340,'#7a5a42',0,.5)+p('M48 40 Q100 60 130 30 M48 90 Q90 100 120 80','none','#24503a',16)+p('M752 50 Q700 70 670 40 M752 100 Q710 112 680 92','none','#24503a',16);
  if(boxes){
    /* two owl boxes, each high on its own trunk, where a phone shows them */
    [[300,'#5a4030'],[508,'#523a2c']].forEach(function(a){h+=r(a[0]-15,0,30,262,a[1])+'<path d="M'+(a[0]-5)+' 0 V256 M'+(a[0]+7)+' 0 V250" stroke="#3e2a1c" stroke-width="2.2" opacity=".6"/>';});
    h+=owlBox(300,76)+owlBox(508,84);
    if(sky==='owl')h+=barnOwl(508,36,.86);
  }
  /* ferns */
  [[290,330],[560,328],[340,334]].forEach(function(a){h+=lv(a[0],a[1],7,36,['#4f9a47','#3f7d3a'],140);});
  if(moths){
    /* the night, then the lit trunk on top: a pool of torchlight on dark bark */
    h+=r(0,0,800,340,'#0b1030',0,.42);
    h+='<defs><radialGradient id="bgFoT" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9ae" stop-opacity=".62"/><stop offset=".7" stop-color="#ffdf94" stop-opacity=".25"/><stop offset="1" stop-color="#ffdf94" stop-opacity="0"/></radialGradient></defs>'
      +'<path d="M318 0 Q326 130 304 262 H496 Q474 130 482 0Z" fill="#4f4038"/><g fill="none" stroke="#33281f" stroke-width="3.4" stroke-linecap="round" opacity=".8"><path d="M344 0 Q350 60 340 120 T338 240 M378 10 Q370 70 380 130 T374 250 M414 0 Q422 60 412 120 T418 240 M450 6 Q444 70 454 130 T460 246"/></g>'
      +'<ellipse cx="400" cy="78" rx="150" ry="98" fill="url(#bgFoT)"/>'
      +mothShape(350,44,.95,-14,true)+mothShape(392,24,.85,10,false)+mothShape(436,48,1,16,true)+mothShape(374,82,.95,6,false)+mothShape(420,98,.9,-12,true)+mothShape(340,112,.85,12,false)+mothShape(456,88,.85,-6,false);
  }
  return h+(sky==='night'||late&&!moths?r(0,0,800,340,'#4a2a5a',0,.14):'')+(o.inner||'');
};

/* ---------- the compost yard: three bays, a log pile, leaf heaps, a wormery ---------- */
ART.scenes.compost=function(o){
  var h='<defs>'+lin('bgCoS','#cfe3ee','#f6e8c8')+'</defs>',i;
  h+=r(0,0,800,150,'url(#bgCoS)')+tree(120,170,1.2,'#e0a23a','#efbf5a')+tree(400,160,1.3,'#d9772a','#e8a23a')+tree(700,170,1.15,'#c9422a','#e08a3a')+clouds(.6);
  h+=r(0,120,800,146,'#b8904c');
  for(i=0;i<40;i++)h+=r(i*20,120,2,146,'#8a6a30',0,.6);
  h+=r(0,116,800,8,'#8a6a30');
  /* three bays: fresh, half-rotted, finished compost */
  [[170,'#8aa04a','#6f8a3a','1'],[335,'#7a5a3a','#5f4428','2'],[500,'#3a2a1e','#2a1e16','3']].forEach(function(a,i){var x=a[0];
    h+=r(x-6,136,138,132,'#6b4426',2)+r(x,142,126,126,'#4a3220')+'<path d="M'+(x+6)+' 268 Q'+(x+20)+' 196 '+(x+63)+' 188 Q'+(x+106)+' 196 '+(x+120)+' 268Z" fill="'+a[1]+'"/><path d="M'+(x+26)+' 268 Q'+(x+40)+' 214 '+(x+63)+' 208 Q'+(x+86)+' 214 '+(x+100)+' 268Z" fill="'+a[2]+'"/>'
      +r(x-6,262,138,8,'#8a5a34',2)+r(x-6,198,8,70,'#8a5a34')+r(x+124,198,8,70,'#8a5a34')+r(x+44,96,40,28,'#fff6dc',4)+'<text x="'+(x+64)+'" y="117" font-size="20" font-weight="700" text-anchor="middle" fill="#6b4a2a" font-family="Quicksand,sans-serif">'+a[3]+'</text>'+r(x+62,122,4,18,BR);
    if(i===1)h+='<path d="M'+(x+14)+' 190 q-6 -9 0 -18 M'+(x+26)+' 186 q-6 -9 0 -18" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".6"/>';
    if(i===0)h+=c(x+40,214,5,'#e2574c')+c(x+86,224,4,'#f2b134')+p('M'+(x+60)+' 200 q8 -6 14 2','none','#5fa84f',3);});
  h+=r(0,266,800,74,'#8a6a48')+'<g fill="#7a5a3a"><ellipse cx="150" cy="300" rx="60" ry="6"/><ellipse cx="520" cy="322" rx="90" ry="7"/></g>';
  /* log pile (left) */
  [[36,246],[70,246],[104,246],[52,224],[88,224],[70,202]].forEach(function(a){h+=c(a[0],a[1],17,'#8a5a34')+c(a[0],a[1],12,'#d8b97c')+c(a[0],a[1],6,'#c9a46a');});
  /* leaf heaps (right) and a wormery */
  h+='<path d="M640 268 Q660 214 710 220 Q760 216 780 268Z" fill="#d9772a"/><path d="M660 268 Q680 236 716 240 Q750 238 764 268Z" fill="#e8a23a"/><path d="M600 272 Q610 246 640 250 Q666 250 676 272Z" fill="#c9422a"/>'
    +r(706,196,60,26,'#2a2a30',4)+r(702,186,68,12,'#3a3a42',3)+r(706,222,60,26,'#2a2a30',4)+r(702,248,68,8,'#3a3a42',3);
  /* rake leaning on the fence */
  h+=p('M148 120 L124 280','none','#8a5a34',5)+'<path d="M108 280 H140" stroke="#6b7480" stroke-width="4" stroke-linecap="round"/><path d="M110 280 v10 M118 280 v10 M126 280 v10 M134 280 v10" stroke="#6b7480" stroke-width="3" stroke-linecap="round"/>';
  /* the owls' old tree: a wide stump between the bays, and one thick hollow log on its side */
  h+='<ellipse cx="262" cy="292" rx="62" ry="8" fill="#6b4a30"/>'+r(214,258,96,34,'#7a5230',6)+e(262,259,48,12,'#c9a46a')+e(262,259,35,8.4,'#d8b97c')+e(262,259,21,5,'#c9a46a')+'<path d="M226 272 V290 M250 274 V292 M278 274 V292 M300 272 V290" stroke="#5a3a22" stroke-width="2.4"/>'
    +'<g transform="translate(428 184)">'+r(0,0,96,58,'#7a5230',10)+'<path d="M22 14 H88 M26 30 H92 M22 46 H86" stroke="#5a3a22" stroke-width="2.6" stroke-linecap="round"/>'+e(6,29,20,31,'#c9a46a')+e(6,29,14,23,'#2a1a14')+c(58,6,5,'#f0d9b0')+c(68,3,6,'#e8c890')+c(79,7,4.5,'#f0d9b0')+'</g>';
  return h+tint(o)+(o.inner||'');
};

/* ---------- the four world crates (100 x 100) ---------- */
ART.props['jasmine-pot']='<path d="M26 58 H74 L68 94 H32Z" fill="#4a8fc4" stroke="#2e6ea8" stroke-width="3" stroke-linejoin="round"/><rect x="22" y="52" width="56" height="10" rx="4" fill="#6aa8d8" stroke="#2e6ea8" stroke-width="3"/><path d="M50 52 Q46 30 58 18 Q72 8 82 22" fill="none" stroke="#3f7d3a" stroke-width="4" stroke-linecap="round"/><path d="M48 50 Q34 36 24 44 Q18 54 20 66" fill="none" stroke="#3f7d3a" stroke-width="4" stroke-linecap="round"/><g fill="#4fae5a"><ellipse cx="60" cy="20" rx="8" ry="4" transform="rotate(-20 60 20)"/><ellipse cx="74" cy="12" rx="8" ry="4" transform="rotate(-50 74 12)"/><ellipse cx="38" cy="38" rx="8" ry="4" transform="rotate(30 38 38)"/><ellipse cx="24" cy="54" rx="8" ry="4" transform="rotate(80 24 54)"/></g><g fill="#fff" stroke="#e0d8b8" stroke-width="1"><circle cx="82" cy="26" r="5"/><circle cx="52" cy="26" r="4.6"/><circle cx="20" cy="46" r="5"/><circle cx="30" cy="66" r="4.4"/></g><g fill="#ffd166"><circle cx="82" cy="26" r="1.8"/><circle cx="52" cy="26" r="1.6"/><circle cx="20" cy="46" r="1.8"/><circle cx="30" cy="66" r="1.6"/></g>';
ART.props['apricot-branch']='<path d="M6 80 Q40 66 94 24" fill="none" stroke="#6b4426" stroke-width="7" stroke-linecap="round"/><path d="M40 70 Q48 52 40 38" fill="none" stroke="#6b4426" stroke-width="4" stroke-linecap="round"/><g fill="#4fae5a"><ellipse cx="22" cy="62" rx="12" ry="6" transform="rotate(-30 22 62)"/><ellipse cx="58" cy="52" rx="12" ry="6" transform="rotate(-40 58 52)"/><ellipse cx="76" cy="36" rx="11" ry="5.5" transform="rotate(-50 76 36)"/><ellipse cx="38" cy="34" rx="11" ry="5.5" transform="rotate(-70 38 34)"/><ellipse cx="84" cy="52" rx="11" ry="5.5" transform="rotate(20 84 52)"/></g><circle cx="46" cy="76" r="12" fill="#f29a3c"/><circle cx="68" cy="68" r="11" fill="#f5a94e"/><circle cx="30" cy="80" r="9" fill="#e8892a"/><path d="M40 70 Q46 66 52 72 M62 62 Q68 58 74 64" stroke="#d9772a" stroke-width="2" fill="none"/><path d="M42 68 Q40 66 42 62" stroke="#c9722a" stroke-width="1.6" fill="none"/><ellipse cx="42" cy="72" rx="3.2" ry="5" fill="#fff" opacity=".35"/><g fill="#f6dce2"><circle cx="92" cy="40" r="3"/><circle cx="14" cy="54" r="3"/></g>';
ART.props.football='<circle cx="50" cy="52" r="40" fill="#fff" stroke="#2b1d16" stroke-width="3.5"/><path d="M50 30 L68 43 L61 64 H39 L32 43Z" fill="#2f8f4a" stroke="#2b1d16" stroke-width="2.4" stroke-linejoin="round"/><g fill="#2f8f4a" stroke="#2b1d16" stroke-width="2.4" stroke-linejoin="round"><path d="M50 30 V14 M68 43 L84 38 M61 64 L72 78 M39 64 L28 78 M32 43 L16 38" fill="none"/><path d="M42 12 L58 12 L54 20 L46 20Z M80 34 L88 46 L80 50 L76 42Z M18 34 L12 46 L20 50 L24 42Z M66 80 L76 76 L74 86 L66 88Z M34 80 L24 76 L26 86 L34 88Z"/></g><path d="M26 28 Q34 16 48 13" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>';
ART.props['owl-feather']='<path d="M82 8 Q40 14 22 54 Q16 72 20 88 Q40 74 62 56 Q84 36 82 8Z" fill="#c9a46a" stroke="#8a6a3c" stroke-width="3" stroke-linejoin="round"/><path d="M82 8 Q50 44 20 90" fill="none" stroke="#8a6a3c" stroke-width="3.4" stroke-linecap="round"/><g stroke="#8a6a3c" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M70 22 L56 24 M62 32 L46 36 M54 42 L38 50 M46 54 L30 64 M38 64 L26 76 M64 38 L72 44 M54 50 L62 56 M44 62 L50 70"/></g><g fill="#8a6a3c" opacity=".75"><circle cx="58" cy="30" r="2.4"/><circle cx="46" cy="46" r="2.4"/><circle cx="36" cy="60" r="2.4"/><circle cx="66" cy="44" r="2.4"/></g><path d="M20 90 L14 98" stroke="#8a6a3c" stroke-width="3.4" stroke-linecap="round"/>';

/* ---------- gadgets: World 1 ---------- */
ART.props['life-checklist']='<rect x="22" y="10" width="56" height="82" rx="7" fill="#fff6dc" stroke="#8a6a4a" stroke-width="3.5"/><rect x="38" y="5" width="24" height="12" rx="4" fill="#8e9aa6" stroke="#6b7480" stroke-width="2.5"/><g fill="none" stroke="#5fa84f" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M30 30 l4 4 l7 -8"/><path d="M30 46 l4 4 l7 -8"/><path d="M30 62 l4 4 l7 -8"/></g><g stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"><path d="M48 30 h22 M48 46 h22 M48 62 h22 M30 80 h40"/></g><path d="M80 78 Q96 66 94 50 Q78 54 80 78Z" fill="#4fae5a"/><path d="M80 78 Q86 66 92 54" stroke="#2f7a3a" stroke-width="2" fill="none"/>';
ART.props['branching-key']='<g fill="none" stroke="#8a6a4a" stroke-width="3.5" stroke-linecap="round"><path d="M50 22 V32 M50 32 H26 V46 M50 32 H74 V46 M26 62 V66 M26 66 H14 V78 M26 66 H38 V78 M74 62 V66 M74 66 H62 V78 M74 66 H86 V78"/></g><circle cx="50" cy="14" r="9" fill="#ffd166" stroke="#c98a22" stroke-width="2.5"/><rect x="14" y="46" width="24" height="16" rx="5" fill="#8fd0f5" stroke="#4a8fc4" stroke-width="2.5"/><rect x="62" y="46" width="24" height="16" rx="5" fill="#f6c0a0" stroke="#d9772a" stroke-width="2.5"/><circle cx="14" cy="86" r="8" fill="#4fae5a"/><circle cx="38" cy="86" r="8" fill="#e2574c"/><circle cx="62" cy="86" r="8" fill="#9b7ed8"/><circle cx="86" cy="86" r="8" fill="#f29a4a"/>';
ART.props['microscope-slide']='<rect x="6" y="30" width="88" height="40" rx="4" fill="#e4f3fb" stroke="#8fb8d0" stroke-width="3" opacity=".95"/><rect x="26" y="36" width="48" height="28" fill="#f2faf0" stroke="#bcd8e8" stroke-width="2"/><g fill="#8fd18a" stroke="#4f9a47" stroke-width="1.6"><rect x="30" y="40" width="12" height="9" rx="2"/><rect x="44" y="40" width="12" height="9" rx="2"/><rect x="58" y="40" width="12" height="9" rx="2"/><rect x="30" y="51" width="12" height="9" rx="2"/><rect x="44" y="51" width="12" height="9" rx="2"/><rect x="58" y="51" width="12" height="9" rx="2"/></g><g fill="#2f7a3a"><circle cx="36" cy="44" r="2"/><circle cx="50" cy="44" r="2"/><circle cx="64" cy="44" r="2"/><circle cx="36" cy="55" r="2"/><circle cx="50" cy="55" r="2"/><circle cx="64" cy="55" r="2"/></g><rect x="9" y="38" width="12" height="24" rx="2" fill="#fff6dc"/><path d="M12 46 h6 M12 52 h6" stroke="#8a6a4a" stroke-width="2"/>';
ART.props['starch-dropper']='<path d="M34 50 H66 V84 Q66 92 58 92 H42 Q34 92 34 84Z" fill="#8a5a2a" stroke="#5a3a1a" stroke-width="3"/><rect x="40" y="62" width="20" height="16" rx="2" fill="#fff6dc"/><path d="M44 70 h12" stroke="#8a5a2a" stroke-width="2.4"/><rect x="42" y="42" width="16" height="10" rx="2" fill="#2b2b30"/><path d="M50 42 V22" stroke="#2b2b30" stroke-width="9" stroke-linecap="round"/><ellipse cx="50" cy="14" rx="9" ry="10" fill="#4a4a52"/><path d="M50 22 V30" stroke="#d9772a" stroke-width="3"/><path d="M50 98 q-4 -6 0 -10 q4 4 0 10z" fill="#c9822a"/>';
ART.props['dye-jar']='<rect x="26" y="14" width="48" height="10" rx="3" fill="#aab4bd" stroke="#6b7480" stroke-width="2.5"/><path d="M29 24 Q24 34 25 46 L25 80 Q25 92 36 92 L64 92 Q75 92 75 80 L75 46 Q76 34 71 24Z" fill="#cfe9f6" stroke="#8fb8d0" stroke-width="3"/><path d="M26 50 L74 50 L74 80 Q74 90 64 90 L36 90 Q26 90 26 80Z" fill="#3f87c9" opacity=".7"/><path d="M46 88 V28 M54 88 V22" stroke="#9ac07a" stroke-width="6" stroke-linecap="round"/><path d="M46 60 V28 M54 60 V22" stroke="#4a6fc4" stroke-width="2.4" stroke-linecap="round" opacity=".8"/><g fill="#6fc66a"><ellipse cx="42" cy="20" rx="8" ry="4" transform="rotate(-40 42 20)"/><ellipse cx="60" cy="14" rx="8" ry="4" transform="rotate(40 60 14)"/></g><path d="M32 34 Q31 52 33 68" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>';
ART.props['raisin-jar']='<rect x="26" y="14" width="48" height="10" rx="3" fill="#aab4bd" stroke="#6b7480" stroke-width="2.5"/><path d="M29 24 Q24 34 25 46 L25 80 Q25 92 36 92 L64 92 Q75 92 75 80 L75 46 Q76 34 71 24Z" fill="#e4f3fb" stroke="#8fb8d0" stroke-width="3"/><path d="M26 44 L74 44 L74 80 Q74 90 64 90 L36 90 Q26 90 26 80Z" fill="#8fd0f5" opacity=".6"/><ellipse cx="40" cy="80" rx="6" ry="5" fill="#6b2f4a"/><ellipse cx="58" cy="84" rx="6" ry="5" fill="#6b2f4a"/><ellipse cx="48" cy="62" rx="9" ry="8" fill="#7a3a5a"/><ellipse cx="62" cy="68" rx="8.5" ry="7.5" fill="#7a3a5a"/><ellipse cx="38" cy="68" rx="8.5" ry="7.5" fill="#7a3a5a"/><path d="M42 58 Q46 54 52 56" stroke="#a8668a" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M32 34 Q31 50 33 62" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>';

/* ---------- gadgets: World 2 ---------- */
ART.props['backbone-badge']='<circle cx="50" cy="52" r="40" fill="#4fae5a" stroke="#2f7a3a" stroke-width="4"/><circle cx="50" cy="52" r="32" fill="#fff6dc"/><g fill="#e8d9b0" stroke="#8a6a3c" stroke-width="2"><ellipse cx="50" cy="28" rx="7" ry="5"/><ellipse cx="50" cy="38" rx="9" ry="5"/><ellipse cx="50" cy="49" rx="10" ry="5"/><ellipse cx="50" cy="60" rx="10" ry="5"/><ellipse cx="50" cy="71" rx="8" ry="5"/></g><path d="M50 76 Q56 82 62 78" fill="none" stroke="#8a6a3c" stroke-width="3" stroke-linecap="round"/><rect x="42" y="4" width="16" height="12" rx="4" fill="#8e9aa6" stroke="#6b7480" stroke-width="2.4"/>';
ART.props['lifecycle-wheel']='<circle cx="50" cy="50" r="30" fill="none" stroke="#c9b98a" stroke-width="5" stroke-dasharray="14 6"/><path d="M50 14 l8 6 l-9 4z M86 50 l-6 8 l-4 -9z M50 86 l-8 -6 l9 -4z M14 50 l6 -8 l4 9z" fill="#8a6a4a"/><circle cx="50" cy="16" r="13" fill="#fff6dc" stroke="#c9b98a" stroke-width="2.5"/><ellipse cx="50" cy="16" rx="5" ry="6.5" fill="#f4eee0" stroke="#b8a878" stroke-width="2"/><circle cx="84" cy="50" r="13" fill="#e4f6d8" stroke="#8fcf7a" stroke-width="2.5"/><g fill="#6fc66a" stroke="#3f9a47" stroke-width="1.4"><circle cx="77" cy="50" r="4"/><circle cx="84" cy="50" r="4"/><circle cx="91" cy="50" r="4"/></g><circle cx="50" cy="84" r="13" fill="#f2e8d0" stroke="#c9b98a" stroke-width="2.5"/><ellipse cx="50" cy="84" rx="5.5" ry="8" fill="#8a6a3a"/><circle cx="16" cy="50" r="13" fill="#e4f1fb" stroke="#8fb8d0" stroke-width="2.5"/><path d="M16 50 Q8 40 6 46 Q8 54 16 50 Q24 40 26 46 Q24 54 16 50Z" fill="#f29a4a" stroke="#d9772a" stroke-width="1.4"/>';
ART.props['pollen-brush']='<g transform="rotate(35 50 52)"><rect x="44" y="30" width="12" height="62" rx="6" fill="#a8683a" stroke="#6b4426" stroke-width="2.4"/><rect x="42" y="26" width="16" height="12" rx="3" fill="#aab4bd" stroke="#6b7480" stroke-width="2"/><path d="M42 26 Q40 8 50 4 Q60 8 58 26Z" fill="#ffd23a" stroke="#d9a21a" stroke-width="2"/></g><g fill="#ffd23a"><circle cx="18" cy="24" r="3"/><circle cx="28" cy="14" r="2.4"/><circle cx="14" cy="38" r="2.4"/></g><g><circle cx="22" cy="80" r="5" fill="#f6a0c0"/><circle cx="32" cy="76" r="5" fill="#f6a0c0"/><circle cx="28" cy="86" r="5" fill="#f6a0c0"/><circle cx="16" cy="74" r="5" fill="#f6a0c0"/><circle cx="18" cy="88" r="5" fill="#f6a0c0"/><circle cx="25" cy="80" r="4" fill="#ffd23a"/></g>';
ART.props['sprout-jar']='<rect x="26" y="14" width="48" height="10" rx="3" fill="#aab4bd" stroke="#6b7480" stroke-width="2.5"/><path d="M29 24 Q24 34 25 46 L25 80 Q25 92 36 92 L64 92 Q75 92 75 80 L75 46 Q76 34 71 24Z" fill="#e4f3fb" stroke="#8fb8d0" stroke-width="3"/><path d="M26 56 L74 56 L74 80 Q74 90 64 90 L36 90 Q26 90 26 80Z" fill="#d8c8a0" opacity=".85"/><ellipse cx="50" cy="70" rx="9" ry="6" fill="#c9a46a" stroke="#8a6a3c" stroke-width="1.6"/><path d="M50 64 Q50 48 54 38 M50 64 Q56 40 44 30" fill="none" stroke="#6fc66a" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="44" cy="30" rx="6" ry="4" fill="#4fae5a" transform="rotate(-30 44 30)"/><ellipse cx="56" cy="36" rx="6" ry="4" fill="#4fae5a" transform="rotate(30 56 36)"/><path d="M48 76 Q44 84 38 86 M52 76 Q54 84 60 86" fill="none" stroke="#f2e8d0" stroke-width="2.4" stroke-linecap="round"/>';
ART.props['recipe-card']='<g transform="rotate(-6 50 52)"><rect x="12" y="18" width="76" height="62" rx="5" fill="#fff6dc" stroke="#c9b98a" stroke-width="3"/><rect x="12" y="18" width="76" height="14" rx="5" fill="#e2574c"/><g stroke="#c9b98a" stroke-width="2.4" stroke-linecap="round"><path d="M20 44 h36 M20 54 h30 M20 64 h34"/></g><circle cx="70" cy="48" r="6" fill="#f2b134"/><circle cx="70" cy="64" r="6" fill="#4fae5a"/><circle cx="82" cy="56" r="0" fill="none"/></g><path d="M80 12 Q92 10 92 22 Q84 24 80 12Z" fill="#4fae5a"/>';

/* ---------- gadgets: World 3 ---------- */
ART.props.lunchbox='<path d="M34 28 Q34 14 50 14 Q66 14 66 28" fill="none" stroke="#6b7480" stroke-width="5" stroke-linecap="round"/><rect x="12" y="28" width="76" height="56" rx="9" fill="#e2574c" stroke="#b8372e" stroke-width="3.5"/><rect x="12" y="28" width="76" height="16" rx="8" fill="#ee7a6e"/><rect x="42" y="38" width="16" height="10" rx="3" fill="#c9c3c7" stroke="#8e9aa6" stroke-width="2"/><circle cx="42" cy="68" r="11" fill="#e2574c" stroke="#fff" stroke-width="3"/><path d="M42 58 q2 -6 8 -6" fill="none" stroke="#5fa84f" stroke-width="3" stroke-linecap="round"/><ellipse cx="64" cy="66" rx="9" ry="7" fill="#f2b134" stroke="#fff" stroke-width="2"/>';
ART.props['enzyme-scissors']='<g fill="#e2574c" stroke="#b8372e" stroke-width="1.4"><circle cx="10" cy="30" r="6"/><circle cx="22" cy="30" r="6"/><circle cx="34" cy="30" r="6"/><circle cx="46" cy="30" r="6"/></g><path d="M4 30 H52" stroke="#8a6a4a" stroke-width="2" opacity=".6"/><path d="M50 22 L96 50 M50 38 L96 58" stroke="#6b7480" stroke-width="5" stroke-linecap="round"/><g transform="rotate(8 70 70)"><path d="M32 94 L66 66" stroke="#aab4bd" stroke-width="6" stroke-linecap="round"/><path d="M32 66 L66 94" stroke="#c9d2da" stroke-width="6" stroke-linecap="round"/><circle cx="66" cy="80" r="3.5" fill="#6b7480"/><circle cx="26" cy="64" r="8" fill="none" stroke="#3f87c9" stroke-width="5"/><circle cx="26" cy="96" r="8" fill="none" stroke="#3f87c9" stroke-width="5"/></g><g fill="#e2574c"><circle cx="78" cy="22" r="5"/><circle cx="90" cy="30" r="5"/></g>';
ART.props['pulse-timer']='<rect x="44" y="4" width="12" height="9" rx="3" fill="#8e9aa6" stroke="#6b7480" stroke-width="2"/><circle cx="50" cy="56" r="36" fill="#fff6dc" stroke="#6b7480" stroke-width="5"/><g stroke="#8a6a4a" stroke-width="2.5" stroke-linecap="round"><path d="M50 24 v5 M50 83 v5 M18 56 h5 M77 56 h5"/></g><path d="M50 70 Q32 58 36 48 Q40 40 50 48 Q60 40 64 48 Q68 58 50 70Z" fill="#e2574c"/><path d="M50 56 L62 40" stroke="#2b1d16" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="56" r="3" fill="#2b1d16"/>';
ART.props['balloon-lungs']='<path d="M50 8 V44" stroke="#aab4bd" stroke-width="7" stroke-linecap="round"/><path d="M50 44 Q34 44 30 54 M50 44 Q66 44 70 54" fill="none" stroke="#aab4bd" stroke-width="6" stroke-linecap="round"/><path d="M30 52 Q10 54 12 76 Q14 94 30 92 Q44 88 42 68 Q42 56 30 52Z" fill="#8fd0f5" stroke="#4a8fc4" stroke-width="3"/><path d="M70 52 Q90 54 88 76 Q86 94 70 92 Q56 88 58 68 Q58 56 70 52Z" fill="#8fd0f5" stroke="#4a8fc4" stroke-width="3"/><path d="M20 62 Q22 72 22 80 M80 62 Q78 72 78 80" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".75"/><rect x="42" y="4" width="16" height="8" rx="3" fill="#e2574c"/>';
ART.props['jog-counter']='<rect x="12" y="32" width="56" height="52" rx="10" fill="#8e9aa6" stroke="#6b7480" stroke-width="3.5"/><rect x="20" y="40" width="40" height="20" rx="4" fill="#2b3a4a"/><text x="40" y="56" font-size="16" font-weight="700" text-anchor="middle" fill="#9aff8a" font-family="Quicksand,Segoe UI,sans-serif">40</text><circle cx="40" cy="72" r="7" fill="#e2574c" stroke="#b8372e" stroke-width="2"/><path d="M64 70 Q70 66 78 70 L92 70 Q96 72 94 78 L66 82Z" fill="#3f87c9" stroke="#2e6ea8" stroke-width="2.4" stroke-linejoin="round"/><path d="M66 82 H94" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M74 70 V76 M80 70 V76" stroke="#fff" stroke-width="2"/><path d="M72 22 q8 -10 18 -4 M80 34 q10 -4 14 -12" fill="none" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>';
ART.props['reaction-ruler']='<rect x="34" y="4" width="32" height="92" rx="4" fill="#f2d27a" stroke="#b78a1a" stroke-width="3"/><g stroke="#6b4a2a" stroke-width="2.4" stroke-linecap="round"><path d="M34 16 h10 M34 28 h14 M34 40 h10 M34 52 h14 M34 64 h10 M34 76 h14 M34 88 h10"/></g><text x="56" y="30" font-size="9" font-weight="700" fill="#6b4a2a" font-family="Quicksand,sans-serif">10</text><text x="56" y="54" font-size="9" font-weight="700" fill="#6b4a2a" font-family="Quicksand,sans-serif">20</text><text x="56" y="78" font-size="9" font-weight="700" fill="#6b4a2a" font-family="Quicksand,sans-serif">30</text><path d="M4 74 Q12 66 28 68 L36 72 L34 78 L12 84Z" fill="#e8b48a" stroke="#c98a5a" stroke-width="2"/><path d="M96 74 Q88 66 72 68 L64 72 L66 78 L88 84Z" fill="#e8b48a" stroke="#c98a5a" stroke-width="2"/><path d="M50 4 V-2" stroke="#6b4a2a"/>';
ART.props['soap-bar']='<rect x="14" y="46" width="62" height="36" rx="12" fill="#8fd0f5" stroke="#4a8fc4" stroke-width="3.5"/><path d="M24 56 Q34 50 48 52" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/><g fill="#e8f6ff" stroke="#8fb8d0" stroke-width="2"><circle cx="70" cy="30" r="13"/><circle cx="48" cy="22" r="9"/><circle cx="86" cy="52" r="8"/><circle cx="28" cy="32" r="6"/></g><path d="M64 24 q4 -4 8 -2" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M80 12 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2z" fill="#ffd166"/>';
ART.props['medicine-label']='<rect x="32" y="6" width="36" height="14" rx="4" fill="#fff" stroke="#c9c3c7" stroke-width="2.5"/><path d="M36 20 H64 V28 Q74 30 74 40 V86 Q74 94 66 94 H34 Q26 94 26 86 V40 Q26 30 36 28Z" fill="#a8683a" stroke="#6b4426" stroke-width="3"/><rect x="30" y="42" width="40" height="38" rx="3" fill="#fff6dc"/><path d="M50 48 V66 M41 57 H59" stroke="#3a9a5a" stroke-width="6" stroke-linecap="round"/><path d="M36 74 h28" stroke="#8a6a4a" stroke-width="2.4"/><circle cx="84" cy="22" r="9" fill="#fff" stroke="#6b7480" stroke-width="2.4"/><path d="M84 22 V16 M84 22 L88 25" stroke="#2b1d16" stroke-width="2.2" stroke-linecap="round"/>';

/* ---------- gadgets: World 4 ---------- */
ART.props['arrow-cards']='<rect x="3" y="32" width="26" height="40" rx="5" fill="#fff6dc" stroke="#c9b98a" stroke-width="2.4"/><circle cx="16" cy="52" r="8" fill="#ffd166" stroke="#e0a82a" stroke-width="2"/><path d="M16 38 v-3 M16 66 v3 M4 52 h-0 M28 52" stroke="#ffb02e" stroke-width="2"/><path d="M30 52 H38 M35 47 L40 52 L35 57" fill="none" stroke="#8a6a4a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="37" y="32" width="26" height="40" rx="5" fill="#fff6dc" stroke="#c9b98a" stroke-width="2.4"/><path d="M50 66 V44 M50 58 Q42 56 42 48 M50 54 Q58 52 58 44" fill="none" stroke="#4fae5a" stroke-width="3.4" stroke-linecap="round"/><path d="M64 52 H72 M69 47 L74 52 L69 57" fill="none" stroke="#8a6a4a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="71" y="32" width="26" height="40" rx="5" fill="#fff6dc" stroke="#c9b98a" stroke-width="2.4"/><ellipse cx="84" cy="56" rx="8" ry="7" fill="#b88a5a"/><circle cx="80" cy="50" r="3" fill="#b88a5a"/><circle cx="88" cy="50" r="3" fill="#b88a5a"/><circle cx="82" cy="55" r="1.2" fill="#2b1d16"/><circle cx="86" cy="55" r="1.2" fill="#2b1d16"/>';
ART.props['habitat-map']='<path d="M8 22 L36 14 L64 24 L92 14 V80 L64 90 L36 80 L8 88Z" fill="#efe3c8" stroke="#c9b98a" stroke-width="2.8" stroke-linejoin="round"/><path d="M10 44 Q26 40 36 48 Q44 60 36 80 L10 88Z" fill="#8fcf7a" opacity=".85"/><path d="M52 82 Q50 58 60 50 Q76 46 90 54 V80 L64 90Z" fill="#8fcff0" opacity=".85"/><path d="M42 24 L64 24 L64 40 L48 44Z" fill="#c9a46a" opacity=".7"/><path d="M36 14 V80 M64 24 V90" stroke="#c9b98a" stroke-width="2" stroke-dasharray="4 3"/><path d="M26 44 q10 -18 20 -4 q-4 12 -10 14z" fill="#e2574c"/><circle cx="36" cy="38" r="4" fill="#fff"/>';
ART.props['moth-cards']='<g transform="rotate(-9 32 54)"><rect x="8" y="22" width="44" height="60" rx="6" fill="#e2dac8" stroke="#b9ae98" stroke-width="3"/><path d="M18 30 V74 M42 28 V72" stroke="#cbc0a8" stroke-width="2.4" stroke-linecap="round"/><path d="M30 42 Q38 42 47 58 Q38 63 30 58 Q22 63 13 58 Q22 42 30 42Z" fill="#4a3d38" stroke="#2a211e" stroke-width="1.6"/><path d="M30 40 V60" stroke="#2a211e" stroke-width="4" stroke-linecap="round"/><path d="M29 39 q-3 -5 -7 -5 M31 39 q3 -5 7 -5" fill="none" stroke="#2a211e" stroke-width="1.6" stroke-linecap="round"/></g><g transform="rotate(9 68 52)"><rect x="46" y="20" width="44" height="60" rx="6" fill="#54443b" stroke="#33281f" stroke-width="3"/><path d="M56 28 V72 M80 26 V70" stroke="#3e3029" stroke-width="2.4" stroke-linecap="round"/><path d="M68 40 Q76 40 85 56 Q76 61 68 56 Q60 61 51 56 Q60 40 68 40Z" fill="#efe9da" stroke="#b9ae98" stroke-width="1.6"/><path d="M68 38 V58" stroke="#6f675a" stroke-width="4" stroke-linecap="round"/><path d="M76 48 l3 2 M60 48 l-3 2 M75 54 l3 1 M61 54 l-3 1" stroke="#6f675a" stroke-width="2" stroke-linecap="round"/><path d="M67 37 q-3 -5 -7 -5 M69 37 q3 -5 7 -5" fill="none" stroke="#6f675a" stroke-width="1.6" stroke-linecap="round"/></g>';
ART.props['carbon-token']='<circle cx="50" cy="50" r="40" fill="#2b3a4a" stroke="#6b7480" stroke-width="5"/><circle cx="50" cy="50" r="31" fill="#3a4a5a" stroke="#8fb8d0" stroke-width="2"/><text x="50" y="64" font-size="40" font-weight="700" text-anchor="middle" fill="#ffd166" font-family="Quicksand,Segoe UI,sans-serif">C</text><path d="M18 30 Q30 8 56 10" fill="none" stroke="#5fc46a" stroke-width="4" stroke-linecap="round"/><path d="M54 4 L62 10 L52 16" fill="none" stroke="#5fc46a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M82 70 Q70 92 44 90" fill="none" stroke="#5fc46a" stroke-width="4" stroke-linecap="round"/><path d="M46 96 L38 90 L48 84" fill="none" stroke="#5fc46a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
ART.props['yeast-balloon']='<path d="M40 34 H60 V44 Q76 54 76 70 V86 Q76 94 68 94 H32 Q24 94 24 86 V70 Q24 54 40 44Z" fill="#e4f3fb" stroke="#8fb8d0" stroke-width="3.5"/><path d="M25 66 H75 V86 Q75 92 68 92 H32 Q25 92 25 86Z" fill="#f2c25a" opacity=".85"/><g fill="#fff" opacity=".9" stroke="#e8c27a" stroke-width="1"><circle cx="38" cy="76" r="3.4"/><circle cx="52" cy="82" r="4"/><circle cx="62" cy="72" r="3"/><circle cx="46" cy="68" r="2.6"/></g><rect x="38" y="30" width="24" height="8" rx="3" fill="#f6efe0" stroke="#c9b98a" stroke-width="2"/><path d="M50 30 Q22 28 24 14 Q26 4 50 4 Q74 4 76 14 Q78 28 50 30Z" fill="#e2574c"/><path d="M34 14 Q38 8 46 8" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".7"/>';
ART.props['nest-box']='<rect x="46" y="62" width="8" height="34" fill="#8a5a34"/><rect x="22" y="24" width="56" height="50" rx="4" fill="#c98a52" stroke="#8a5a34" stroke-width="3.5"/><g stroke="#a8683a" stroke-width="2"><path d="M22 38 H78 M22 52 H78 M22 66 H78"/></g><path d="M14 28 L50 6 L86 28Z" fill="#7a4a28" stroke="#5a3418" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="46" r="10" fill="#2a1a14"/><circle cx="50" cy="46" r="10" fill="none" stroke="#8a5a34" stroke-width="3"/><path d="M36 96 H64" stroke="#5a3418" stroke-width="5" stroke-linecap="round"/><path d="M80 40 Q94 38 92 52 Q80 54 80 40Z" fill="#4fae5a"/>';


})();
