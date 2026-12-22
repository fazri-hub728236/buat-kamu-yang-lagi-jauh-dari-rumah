// The family dinner table (seen inside the phone). One front chair stays empty.
const L=require('./pustaka.js');
const {W,H,TAU,cl,lerp,sm,sine,mixc,rgb,ROSE,pr,poly,wall,floorY,glow,at,st,rrct,disc,HEART,sR,gl,win,mkc,fin,curtain,fig,BAPAK,IBU,ADIK,kucing,setNight}=L;
function meja(g,t,o={}){const u=sine((t-10.4)/5.4),C=mkc(lerp(-.1,.12,u)+.012*Math.sin(t*1.1),1.42,lerp(-1.78,-1.42,u),lerp(735,760,u)+4*Math.sin(t*.8),1500);const zb=2.3,hw=1.75;setNight(0);
  g.fillStyle='#2b1530';g.fillRect(0,-400,W,H+800);const ty=pr(C,0,2.8,zb).y,by=pr(C,0,0,zb).y,G=g.createLinearGradient(0,ty,0,by);G.addColorStop(0,'#5a2c40');G.addColorStop(.45,'#a35a4c');G.addColorStop(1,'#c4785a');wall(g,C,-hw,hw,0,2.8,zb,G);
  for(const s of[-1,1])poly(g,C,[[s*hw,0,-2],[s*hw,0,zb],[s*hw,2.8,zb],[s*hw,2.8,-2]],'#7a3f42');floorY(g,C,-hw,hw,0,-2,zb,'#7f4440');for(let i=-8;i<=8;i++)wall(g,C,i*.21-.012,i*.21+.012,.1,1.2,zb-.01,'rgba(255,210,150,.12)');wall(g,C,-hw,hw,1.2,1.25,zb-.02,'#8a4a44');
  // window: dusk, palm, moving curtains
  wall(g,C,-1.5,-.62,1.38,2.3,zb-.01,'#6a3440');const q=g.createLinearGradient(0,pr(C,0,2.3,zb).y,0,pr(C,0,1.38,zb).y);q.addColorStop(0,'#53407f');q.addColorStop(1,'#f0946e');wall(g,C,-1.45,-.67,1.43,2.25,zb-.02,q);at(g,C,-1.0,1.43,zb-.03,g=>{st(g,.03,'#3f2a56',[[0,0],[.03,-.36]]);for(let i=0;i<6;i++){const a=-Math.PI*(.05+i*.18)+.06*Math.sin(t*1.5+i);st(g,.035,'#3f2a56',[[.03,-.36],[.03+.16*Math.cos(a),-.4+.12*Math.sin(a)],[.03+.27*Math.cos(a),-.33+.12*Math.sin(a)]])}});wall(g,C,-1.075,-1.045,1.43,2.25,zb-.04,'#6a3440');
  curtain(g,C,-1.62,-1.24,1.2,2.38,zb-.08,t,[232,128,110],.07);curtain(g,C,-.5,-.86,1.2,2.38,zb-.08,t+1,[232,128,110],.07);
  // photos, clock, shelf
  for(const[x,y,w,h,k]of[[.55,2.12,.3,.36,0],[.95,1.98,.26,.26,1],[.95,2.32,.24,.2,2]])at(g,C,x,y,zb-.02,g=>{rrct(g,'#f0bf84',-w/2-.025,-h/2-.025,w+.05,h+.05,.015);rrct(g,'#8a4a58',-w/2,-h/2,w,h,.01);if(k===1){g.fillStyle='#ff9bb0';HEART(g,.07)}else{g.save();g.beginPath();g.rect(-w/2,-h/2,w,h);g.clip();g.scale(.17,.17);if(k===0){disc(g,'#fff',0,-.1,.36);st(g,.2,'#fff',[[0,.2],[0,1.4]]);g.fillStyle='#f4639b';g.translate(0,.65);HEART(g,.22)}else{g.translate(-.4,1);fig(g,BAPAK,{},0);g.translate(.8,0);fig(g,IBU,{},0)}g.restore()}});
  at(g,C,1.36,2.1,zb-.02,g=>{disc(g,'#f0bf84',0,0,.17);disc(g,'#fff0d8',0,0,.14);st(g,.018,'#7a3f42',[[0,0],[.06,-.05]]);st(g,.012,'#7a3f42',[[0,0],[.0,-.11]]);const s=.1*Math.sin(t*3.6);st(g,.012,'#f0bf84',[[0,.16],[s,.4]]);disc(g,'#ffd58a',s,.42,.04)});
  // hanging lamp
  at(g,C,.0,2.9,1.2,g=>{g.rotate(.03*Math.sin(t*1.3));st(g,.018,'#4a2434',[[0,0],[0,.5]]);g.fillStyle='#ff9d6a';g.beginPath();g.moveTo(-.1,.48);g.lineTo(.1,.48);g.quadraticCurveTo(.32,.6,.36,.76);g.lineTo(-.36,.76);g.quadraticCurveTo(-.32,.6,-.1,.48);g.fill();disc(g,'#fff2c8',0,.77,.3,.05)});
  {const p=pr(C,0,2.1,1.2);glow(g,p.x,p.y,p.s*2.3,[255,190,110],.5);glow(g,p.x,p.y,p.s*.7,[255,236,180],.55);g.save();g.globalCompositeOperation='lighter';const c=g.createLinearGradient(0,p.y,0,p.y+p.s*1.6);c.addColorStop(0,'rgba(255,214,140,.26)');c.addColorStop(1,'rgba(255,214,140,0)');g.fillStyle=c;g.beginPath();g.moveTo(p.x-p.s*.3,p.y);g.lineTo(p.x+p.s*.3,p.y);g.lineTo(p.x+p.s*1.25,p.y+p.s*1.6);g.lineTo(p.x-p.s*1.25,p.y+p.s*1.6);g.fill();g.restore()}
  // family behind the table
  const wv=t<14.9?1:0,ask=win(t,11.7,13.4,.4),ans=win(t,14.2,15.2,.3),z=1.15,seat=(f,x,y,op)=>at(g,C,x,y,z,g=>fig(g,f,op,t));
  seat(BAPAK,-.64,-.16,{h:1.0,d:.25,tilt:.05*Math.sin(t*1.6),L:[-.24,-.78],R:[lerp(.2,.24,ask),lerp(-.86,-1.0,ask)+.02*Math.sin(t*3)],laugh:0});
  seat(IBU,.6,-.16,{h:.96,d:-.25,tilt:-.06*Math.sin(t*1.4+1)-.08*ask,R:[.22,-.82],L:[lerp(-.2,-.2,ask),lerp(-.84,-1.02,ask)],laugh:ans>.3});
  seat(ADIK,-.02,-.02+.045*Math.abs(Math.sin(t*4.6)),{h:.82,tilt:.12*Math.sin(t*2.7),laugh:1,L:[-.24,-.86],R:[.33+.07*Math.sin(t*11)*wv,-1.62]});
  // table with food
  const yT=.76;floorY(g,C,-1.35,1.35,yT,.25,1.0,'#b5605a');wall(g,C,-1.35,1.35,yT-.3,yT,.25,'#94474e');for(let i=0;i<14;i++){const x=-1.35+i*.2;poly(g,C,[[x,yT-.3,.245],[x+.1,yT-.38,.245],[x+.2,yT-.3,.245]],'#94474e');wall(g,C,x+.06,x+.14,yT-.14,yT-.06,.24,'#f0a07c')}
  const dish=(x,z,c,r,k)=>{at(g,C,x,yT,z,g=>{disc(g,'rgba(80,24,40,.35)',0,.005,r*1.15,r*.36);disc(g,'#fff4ea',0,-.015,r,r*.32);disc(g,'#f3d9ce',0,-.02,r*.8,r*.24);disc(g,c,0,-.05,r*.66,r*.34);if(k)for(let i=0;i<6;i++)disc(g,k,r*.5*Math.cos(i*2.4),-.06+r*.12*Math.sin(i*2.4),r*.12)});
    for(let i=0;i<4;i++){const v=(t*.42+i/4+x)%1,p=pr(C,x+.03*Math.sin(v*7+i),yT+.12+.62*v,z);glow(g,p.x,p.y,p.s*(.05+.11*v),[255,232,214],.34*Math.sin(Math.PI*v))}};
  dish(-.85,.75,'#e07a4a',.17,'#8fb86a');dish(-.3,.82,'#f6e3b4',.2,'#fff8e6');dish(.28,.78,'#c4553e',.18,'#f0c04e');dish(.85,.72,'#86b06a',.17,'#e8d070');dish(-.62,.45,'#fff2dc',.14);dish(.62,.45,'#fff2dc',.14);
  // the empty chair and the untouched plate at the front
  dish(-.05,.38,'rgba(0,0,0,0)',.17);at(g,C,-.05,0,-.12,g=>{const c='#5c2a3a';for(const x of[-.27,.27])st(g,.055,c,[[x,0],[x*1.02,-.9]]);rrct(g,'#77394a',-.32,-.96,.64,.13,.05);rrct(g,'#6a3142',-.29,-.75,.58,.07,.02);for(const x of[-.13,0,.13])st(g,.035,c,[[x,-.86],[x,-.5]]);rrct(g,'#8a4456',-.33,-.52,.66,.1,.03);st(g,.012,'rgba(255,200,140,.7)',[[-.28,-.955],[.28,-.955]])});
  for(let i=0;i<24;i++){const v=(sR(i,33)+t*.05*(1+sR(i,34)))%1;glow(g,sR(i,31)*W+18*Math.sin(t+i),lerp(1500,250,v),6+7*sR(i,32),[255,216,150],.55*Math.sin(Math.PI*v))}
  const p=pr(C,0,1.2,1);glow(g,p.x,p.y,p.s*1.6,[255,150,90],.16)}
module.exports={meja};
