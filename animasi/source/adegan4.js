// Scene 4 (36.0-46.0): running away from home, the train leaves, one ordinary golden afternoon.
const L=require('./pustaka.js'),D=require('./dunia.js');
const {W,H,TAU,cl,lerp,ease,sine,sm,mixc,rgb,ROSE,pr,poly,wall,floor,floorY,glow,at,st,rrct,disc,HEART,sR,gl,win,blinkK,hh,mkc,clear,blurTo,bloom,hero3,kucing,debu,vig,lp,mixP,STAND,fig,lay,flip,jemuran}=L;
const {cp,LG,mh,kel,lari,koper,FOTO,kertas,arus,awan,bukit,kelapa,burung,ayam,rumput,pagar,PAL,HARI,rumah,halaman,mejaMakan,kursi,gerbong,hangat}=D;
const [XC,xg]=lay(W,H),[YC,yg]=lay(W,H),[ZC,zg]=lay(W,H);
const MUDA=kel(.05);
// ---------- 36.0-38.7 running ----------
const hx=t=>-1.2+3.1*(t-36)-.5*sm((t-37.9)/.8);
function lariPergi(g,t){const X=hx(t),C=hh(mkc(X+lerp(-.35,.15,sm((t-36)/2)),1.35,lerp(-2.7,-2.3,sm((t-36)/2.2)),1010,1500),t,1.6),h=HARI.senja;
  halaman(g,C,t,h,{sx:760-C.x*8,sy:170});
  for(const[x,z,q]of[[-9,17,6],[-4.5,14,5],[5.4,15,6.4],[9.8,12,5.2],[14,16,6]])kelapa(g,C,x,z,q,t,'#5a3a50','#6a6a54');
  floor(g,C,-30,40,-3,2.6,'#b87858');floor(g,C,-30,40,.2,2.0,'#d9a074');for(let i=0;i<30;i++)floor(g,C,-12+i*1.1,-11.6+i*1.1,.6+sR(i,5),.66+sR(i,5),'rgba(120,60,60,.35)');
  rumah(g,C,-1.9,7.2,t,{pal:PAL.senja,lit:.85,door:1,isi:g=>{}});
  // family on the terrace, waving
  const {B,I,A}=MUDA;at(g,C,-2.9,.1,5.6,g=>fig(g,B,{R:[.3,-1.62+.05*Math.sin(t*8)],L:[-.2,-.9],d:.4},t));at(g,C,-1.9,.1,5.5,g=>fig(g,I,{h:.96,d:.4,R:[.12,-1.12],L:[-.12,-1.12]},t));at(g,C,-1.1,0,4.7,g=>fig(g,A,{h:.78,d:1,v:1.6,R:[.32,-1.55+.08*Math.sin(t*12)]},t));
  jemuran(g,C,3.2,8.4,2.3,6.5,t,2);pagar(g,C,-12,22,4.0,'#e8b08c',.8,[-2.9,-.6]);rumput(g,C,t,3.2,'#a88a54',46,.3,3);
  at(g,C,2.2,0,3.4,g=>ayam(g,t));at(g,C,3.0,0,3.0,g=>{g.scale(-1,1);ayam(g,t+1,'#d98a5a')});at(g,C,4.6,0,2.9,g=>{g.scale(-1,1);ayam(g,t+2)});
  arus(g,C,t,{n:16,sd:11,box:[C.x-4,C.x+5,.3,4,.6,5],v:[2.6,.25,0],w:.24,ph:.6});
  // the runner, scarf and suitcase
  const ph=t*9.4,P=lari(ph,1);P.lf=1;const sw=Math.sin(ph);P.la=[[-.16,-1.12],[-.3,-.86+.03*sw]];
  at(g,C,X,0,1.0,g=>{disc(g,'rgba(70,24,50,.35)',0,0,.4,.05);koper(g,-.31,-.84+.03*sw,1.05,.28+.12*sw)});
  hero3(g,C,X,0,1.0,P,t,{mouth:.8,blink:blinkK(t),dim:.05,aura:.3,rims:[[.9,-1.6,[255,196,130],.55,.9]],shade:[[255,150,120],.06]});
  at(g,C,X,0,.98,g=>{for(let i=0;i<7;i++){const v=((t*2.6+i/7)%1);disc(g,`rgba(255,214,170,${.35*(1-v)})`,-.2-v*.7,-.04-v*.16,.05+.1*v)}});
  // letters burst out of the suitcase at 36.6 and 37.4
  for(const[t0,n,sd]of[[36.6,13,0],[37.4,18,50]])for(let i=0;i<n;i++){const v=(t-t0-.02*i)/1.5;if(v<=0||v>=1)continue;const a=2.4+1.5*(sR(i,21+sd)-.5),q=pr(C,hx(t0)+.35*(t-t0)-.3+Math.cos(a)*2.6*v+1.6*v*v,.75+Math.sin(a)*2.0*v-.5*v*v+.3*Math.sin(v*7+i),1.0-2.2*v*sR(i,23+sd));if(q.D>.4)kertas(g,q.x,q.y,q.s*(.2+.1*sR(i,24)),v*5*(sR(i,25)-.5),Math.cos(v*9+i),i%3?i%8:-1,cl(v/.08)*cl((1-v)/.25),.25)}
  // grass, dandelion seeds and leaves close to the lens
  g.save();g.filter='blur(5px)';rumput(g,C,t,-1.35,'#4a2a48',26,.42,9);g.restore();for(let i=0;i<9;i++){const x=W+300-((t*1500*(1+.4*sR(i,31))+i*420)%2100),y=420+1300*sR(i,32);g.save();g.translate(x,y);g.rotate(t*4+i);disc(g,'rgba(214,110,70,.75)',0,0,34,13);g.restore()}
  debu(g,t,26,[255,214,150],.55,0,30);hangat(g,.3);vig(g,.5)}
// ---------- 38.2-40.6 inside the leaving train: the platform slides away ----------
function peron(g,t){const u=t-38.6,x=Math.max(0,u)**1.8*2.6,C=hh(mkc(x*.9,1.5,-2.6,1010,1500),t,1.4),h=HARI.senja;
  halaman(g,C,t,h,{sx:300,sy:210});for(const[X,z,q]of[[-6,20,6],[3,24,7],[9,18,6],[15,22,7]])kelapa(g,C,X,z,q,t,'#5a3a50','#6a6a54');
  wall(g,C,-9,60,0,.0,6,'#000');floorY(g,C,-14,60,.0,.6,6.2,'#a8685c');floorY(g,C,-14,60,.01,.6,1.0,'#ffd9a0');for(let i=0;i<30;i++)floorY(g,C,-14+i*2.2,-13.97+i*2.2,.012,1.0,6.2,'rgba(90,40,60,.3)');
  wall(g,C,-14,60,0,3.4,6.2,'#c47a66');wall(g,C,-14,60,2.9,3.4,6.15,'#8a4450');for(let i=0;i<10;i++){const X=-9+i*5;wall(g,C,X,X+2.2,1.0,2.3,6.1,'#8a4450');wall(g,C,X+.1,X+2.1,1.08,2.22,6.08,'#ffcf8a');at(g,C,X+3.4,2.3,6.05,g=>{disc(g,'#5a2c44',0,0,.36);disc(g,'#fff0d8',0,0,.3);st(g,.04,'#5a2c44',[[0,0],[.0,-.2]]);st(g,.04,'#5a2c44',[[0,0],[.16*Math.sin(t*.3),.12]])})}
  floorY(g,C,-14,60,3.5,1.2,6.2,'#6a3448');for(let i=0;i<14;i++)wall(g,C,-11+i*4.4,-10.8+i*4.4,0,3.5,1.7,'#7a3c4c');
  for(let i=0;i<10;i++){const s=L.FK[i%10];at(g,C,-7+i*2.7+(i%2?.35:-.3)*(t-38),0,4.4+.6*sR(i,3),g=>fig(g,s,{h:.94+.08*sR(i,4),d:i%2?1:-1,v:i%3?.7:0,ph:i,strap:i%2},t))}
  // the family runs a few steps along, waving
  const {B,I,A}=MUDA,rn=sm((t-38.8)/.4),dx=Math.min(1.6,x*.55),wv=k=>.06*Math.sin(t*9+k);
  at(g,C,.2+dx*.8,0,1.9,g=>fig(g,B,{d:.6,v:rn>.5?1.0:0,R:[.33,-1.66+wv(0)],L:[-.2,-.9]},t));at(g,C,.95+dx*.7,0,2.0,g=>fig(g,I,{h:.96,d:.6,R:[.3,-1.6+wv(1)],L:[-.05,-1.16]},t));at(g,C,.6+dx*1.35,0,1.45,g=>fig(g,A,{h:.78,d:1,v:rn>.5?2.2:0,R:[.33,-1.62+wv(2)],L:[-.28,-1.5+wv(3)],laugh:0},t));
  for(let i=0;i<16;i++){const v=(t*.5+i/16)%1;glow(g,((sR(i,61)*1500-t*(160+500*sm(u))*(1+sR(i,62)))%1500+1500)%1500-200,lerp(1500,900,v),130+190*v,[255,226,206],.26*Math.sin(Math.PI*v))}
  // window frame of the carriage
  const fr=k=>rgb(mh('#3a2348','#8a5468',k));g.fillStyle=fr(.1);g.fillRect(0,0,W,330);g.fillRect(0,1560,W,H);g.fillRect(0,0,56,H);g.fillRect(W-46,0,60,H);g.fillStyle=fr(.5);g.fillRect(56,322,W-102,12);g.fillStyle=fr(.9);g.fillRect(0,1556,W,26);g.fillStyle='rgba(255,214,170,.08)';for(let i=0;i<4;i++){const X=((i*420-t*260)%1700+1700)%1700-300;g.beginPath();g.moveTo(X,334);g.lineTo(X+170,334);g.lineTo(X-120,1556);g.lineTo(X-290,1556);g.fill()}
  for(let i=0;i<5;i++){const X=130+i*210,s=.09*Math.sin(t*4.4+i*.4);g.save();g.translate(X,180);g.rotate(s);st(g,16,'#8a5468',[[0,-190],[0,60]]);g.strokeStyle='#d9a07c';g.lineWidth=14;g.beginPath();g.arc(0,104,42,0,TAU);g.stroke();g.restore()}
  // our character at the glass, hand on the window
  const cam=hh(mkc(0,1.42,-2.05,960,1500),t,.5),P=cp(STAND),sh=.004*Math.sin(t*23);P.neck=[.01+sh,-1.45];P.head=[.05+sh,-1.665];P.ex=.05;P.ht=.05;P.la=[[-.22,-1.16],[-.1,-.98]];P.ra=[[.3,-1.2],[.36,-1.46+.015*Math.sin(t*8)]];
  hero3(g,cam,-.42,0,.05,P,t,{mouth:lerp(.8,-.25,sm((t-39)/.9)),sad:t>39.3,blink:blinkK(t,1),dim:.15,aura:.28,rims:[[.8,-1.6,[255,196,130],.6,.9]],shade:[[150,80,120],.1]});
  g.fillStyle=fr(.18);g.fillRect(0,1640,W,H);rrct(g,fr(.42),0,1610,W,44,8);g.save();g.translate(770,1610);koper(g,0,-206,520,0);g.restore();for(const X of[180,560,940]){rrct(g,fr(.32),X-170,1740,340,300,60);rrct(g,fr(.5),X-170,1740,340,40,20)};
  debu(g,t,20,[255,214,160],.5);hangat(g,.22);vig(g,.6)}
// ---------- 40.2-41.9 the train becomes a film strip of memories ----------
function rolFilm(g,t,sore){const T=t-40.15,z=ease((t-40.9)/.95),hz=1330;L.setNight(0);const C=mkc(T*5,2,-4,hz,1500);halaman(g,C,t,HARI.senja,{sx:760,sy:330});
  const h0=720,hh_=lerp(h0,3700,z),w=hh_*.94,slot=2,xT=lerp(1500-T*880,540-(hh_*.22+slot*w+w*.4),ease((t-40.45)/1.0)),y=lerp(640,960-hh_*.44,z);
  for(let i=0;i<8;i++){const X=((i*300-t*2600)%2400+2400)%2400-300;g.fillStyle='rgba(74,36,70,.8)';g.fillRect(X,560,16,900)}
  g.fillStyle='#4a2a48';g.fillRect(0,y+hh_*1.02,W,H);glow(g,540,y+hh_,900,[255,190,120],.3,120);
  gerbong(g,xT,y,hh_,6,t,(i,x,Y,ww,wh)=>{if(i===slot&&sore){const k=lerp(Math.max(ww/W,wh/H),1,z*z*z);g.drawImage(sore,x+ww/2-W*k/2,Y+wh/2-H*k*.5,W*k,H*k)}else{const k=Math.max(ww/264,wh/216);g.drawImage(FOTO[(i*3+1)%8],x+ww/2-132*k,Y+wh/2-108*k,264*k,216*k);g.fillStyle='rgba(255,190,120,.12)';g.fillRect(x,Y,ww,wh)}},['#9a5a72','#6a3a64','#ffd08a']);
  for(let i=0;i<8;i++){const X=xT+i*hh_*.8+hh_*.2;disc(g,'#2b1838',X,y+hh_*1.02,hh_*.09);disc(g,'#8a5468',X,y+hh_*1.02,hh_*.04);st(g,hh_*.014,'#c98a7c',[[X,y+hh_*1.02],[X+hh_*.06*Math.cos(t*14),y+hh_*1.02+hh_*.06*Math.sin(t*14)]])}
  // sprocket holes of the film run above and below
  g.save();g.globalAlpha=1-z;for(const Y of[y-64,y+hh_*1.18]){g.fillStyle='rgba(30,14,40,.92)';g.fillRect(0,Y-34,W,68);for(let i=0;i<14;i++){const X=((i*96-T*880)%1344+1344)%1344-120;rrct(g,'#ffd9a0',X,Y-19,52,38,8)}}g.restore();
  for(let i=0;i<10;i++){const X=W+200-((t*2300*(1+.3*sR(i,41))+i*330)%2400),Y=300+1300*sR(i,42);kertas(g,X,Y,110+90*sR(i,43),t*3+i,Math.cos(t*6+i),i%8,.95*(1-z),.2)}
  hangat(g,.25*(1-z));vig(g,.45*(1-z))}
// ---------- 41.3-46.0 the ordinary afternoon ----------
const DUDUKK={hip:[0,-.5],neck:[0,-1.12],head:[0,-1.345],ht:0,ex:0,rl:[[.15,-.47],[.14,-.02]],ll:[[-.15,-.47],[-.14,-.02]],la:[[-.24,-.86],[-.06,-.76]],ra:[[.24,-.86],[.06,-.76]],lf:1};
function sore(g,t){const u=sine((t-41.3)/4.9),C=hh(mkc(lerp(-.6,.16,u),lerp(1.45,1.22,u),lerp(-3.5,-2.6,u),lerp(985,960,u),1500),t),h=HARI.senja,lg=win(t,43.2,45.6,.5);
  halaman(g,C,t,h,{sx:850-C.x*20,sy:330,sr:82});for(const[x,z,q]of[[-7,18,6.5],[-3.4,21,6],[6.2,16,6.6],[10,20,6]])kelapa(g,C,x,z,q,t,'#5a3a50','#6a7a54');
  rumah(g,C,-.5,3.3,t,{pal:PAL.senja,lit:.6,door:.35});
  jemuran(g,C,2.4,5.4,2.25,2.6,t,1);pagar(g,C,3.1,9,3.4,'#e8b08c',.7);rumput(g,C,t,3.0,'#a88a54',30,.24,4);
  // mat, low table with tea and snacks
  floor(g,C,-1.9,1.7,.0,1.75,'#a8505e');for(let i=0;i<12;i++)floor(g,C,-1.9+i*.3,-1.75+i*.3,.0,1.75,'rgba(255,200,150,.16)');
  const {B,I,A}=MUDA,lb=lg>.4;
  kursi(g,C,-1.12,1.12,'#7a3f42','#a8584e',1);at(g,C,-1.12,-.3,.95,g=>fig(g,B,{h:1,d:.35,sit:1,laugh:lb,ph:1,R:[.24,lerp(-.95,-1.06,win(t,42.2,43.1))],L:[-.16,-.78],tilt:.05*Math.sin(t*1.5)},t));
  kursi(g,C,.98,1.16,'#7a3f42','#a8584e',1);at(g,C,.98,-.3,1.0,g=>fig(g,I,{h:.96,d:-.35,sit:1,laugh:lb,ph:2,L:[lerp(-.22,-.3,lg),-1.0],R:[.16,-.78],tilt:-.06*Math.sin(t*1.7)},t));kursi(g,C,-.1,1.05,'#7a3f42','#a8584e',1);
  const P=cp(DUDUKK),br=.008*Math.sin(t*2),lh=lg*.016*Math.abs(Math.sin(t*7));P.neck[1]-=br+lh;P.head[1]-=br*1.3+lh*1.4;P.ht=.06*Math.sin(t*1.4)-.09*lg*Math.sin(t*3.2);P.ex=.02*Math.sin(t*.9);P.ra=[[.25,-.9],[.1,-.92+.02*Math.sin(t*2)]];
  hero3(g,C,-.1,0,.95,P,t,{mouth:1,blink:Math.max(blinkK(t),0),dim:.05,aura:.08,rims:[[.8,-1.4,[255,206,140],.35,.9]],shade:[[255,170,130],.04]});
  at(g,C,-.1,0,.93,g=>{const c=[.1,-.92+.02*Math.sin(t*2)];rrct(g,'#fff4e6',c[0]-.05,c[1]-.09,.1,.1,.02);disc(g,'#d0763e',c[0],c[1]-.085,.044,.014)});
  // low table
  at(g,C,-.05,0,.35,g=>{for(const x of[-.5,.5])st(g,.05,'#7a3f42',[[x,-.3],[x,0]]);rrct(g,'#c4705e',-.62,-.36,1.24,.07,.02);disc(g,'#fff4e6',-.32,-.39,.15,.04);for(let i=0;i<5;i++)disc(g,'#d98a4a',-.4+i*.04,-.42-.02*(i%2),.04,.028);disc(g,'#fff4e6',.3,-.38,.17,.045);for(let i=0;i<4;i++)disc(g,['#f0c04e','#e8a040'][i%2],.22+i*.055,-.42,.05,.03);rrct(g,'#e8d4c4',-.06,-.62,.2,.25,.06);rrct(g,'#e8d4c4',.13,-.56,.07,.05,.02);disc(g,'#c98a7c',.04,-.63,.05,.02)});{const p=pr(C,0,.66,.35);for(let i=0;i<5;i++){const v=(t*.5+i/5)%1;glow(g,p.x+p.s*.08*Math.sin(v*6+i),p.y-p.s*.5*v,p.s*(.05+.09*v),[255,240,220],.34*Math.sin(Math.PI*v))}}
  at(g,C,1.35,0,.3,g=>kucing(g,t,'#f0b070','#c9784a'));
  // little sibling chases a chicken across the front
  const xa=lerp(2.9,-2.6,cl((t-42.0)/3.1));for(const[k,q]of[[-.75,'#fff0dc'],[-1.15,'#e09a6a']])at(g,C,xa+k,0,-.05,g=>{g.scale(-1.2,1.2);g.translate(0,-.06*Math.abs(Math.sin(t*16+k)));ayam(g,t,q)});at(g,C,xa,0,-.05,g=>fig(g,A,{h:.74,d:-1,v:2.4,laugh:1,L:[-.34,-1.18+.06*Math.sin(t*9)],R:[-.18,-1.28]},t));
  for(let i=0;i<6;i++){const v=((t-41)*.16+i*.17)%1;burung(g,lerp(-100,1200,v),lerp(420,250,v)+60*Math.sin(v*5+i*2)+i*30,26+6*(i%3),t+i,'#7a4460')}
  g.save();g.filter='blur(6px)';for(let i=0;i<5;i++)for(let k=0;k<5;k++){const a=.5+k*.24+.05*Math.sin(t*1.5+i),X=-60+i*24,Y=1980-i*20;g.fillStyle='#5a3048';g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+260*Math.cos(a),Y-340*Math.sin(a)-60,X+430*Math.cos(a),Y-420*Math.sin(a));g.quadraticCurveTo(X+220*Math.cos(a),Y-220*Math.sin(a),X+30,Y);g.fill()}g.restore();
  debu(g,t,40,[255,220,150],.7,0,20);const s=win(t,44.3,45.6,.5);glow(g,540,1000,1300,[255,170,100],.05+.09*s);
  if(s>0)for(let i=0;i<14;i++){const v=((t-44.35)*.55+i/14)%1;const p=pr(C,-.1+(sR(i,51)-.5)*2.6,1.3+1.1*v,.8);g.save();g.globalAlpha=s*Math.sin(Math.PI*v);g.translate(p.x,p.y);g.rotate(.3*Math.sin(t*3+i));g.fillStyle=i%2?'#ff9ab8':'#ffd08a';HEART(g,p.s*(.04+.03*sR(i,52)));g.restore()}
  hangat(g,.24);vig(g,.45)}
function frame4(t,o){
  if(t<38.75){lariPergi(o,t);if(t<36.62){clear(xg);require('./adegan3.js').frame3(Math.min(t,36.6),xg);const k=ease((t-36.0)/.55),r=1900*k,X=589,Y=1112;o.save();o.globalAlpha=1;clear(yg);yg.drawImage(XC,0,0);yg.globalCompositeOperation='destination-out';const q=yg.createRadialGradient(X,Y,r*.72,X,Y,r+1);q.addColorStop(0,'#000');q.addColorStop(1,'rgba(0,0,0,0)');yg.fillStyle=q;if(r>1){yg.beginPath();yg.arc(X,Y,r+1,0,TAU);yg.fill()}yg.globalCompositeOperation='source-over';o.drawImage(YC,0,0);o.restore();glow(o,X,Y,200+1500*k,[255,210,140],.5*(1-k));for(let i=0;i<26;i++){const a=i*TAU/26,v=k*(.8+.5*sR(i,71));glow(o,X+Math.cos(a)*r*v*.8,Y+Math.sin(a)*r*v*.8,26,[255,226,160],.8*(1-k))}}}
  if(t>=38.12&&t<40.95){const k=ease((t-38.12)/.8);if(k>=1)peron(o,t);else{clear(xg);peron(xg,t);const x=lerp(W+900,-1500,k);o.save();o.beginPath();o.rect(x+300,0,W*3,H);o.clip();o.drawImage(XC,0,0);o.restore(); // the train itself wipes the picture
      const h=1500;gerbong(o,x-560,200,h,1,t,(i,X,Y,w,H_)=>{o.fillStyle=LG(o,0,Y,0,Y+H_,[[0,'#ffe0a0'],[1,'#f0a070']]);o.fillRect(X,Y,w,H_);fig3(o,X+w/2,Y+H_*1.35,H_*.8,t)});o.fillStyle='#3a2348';o.fillRect(x-560,1650,1500,300);glow(o,x+500,900,700,[255,214,150],.5)}}
  if(t>=40.2&&t<41.95){let s=null;if(t>40.4){clear(zg);sore(zg,Math.max(t,41.0));s=ZC}const k=ease((t-40.2)/.45);if(k<1){clear(xg);rolFilm(xg,t,s);clear(L.fg);L.fg.drawImage(o.canvas,0,0);o.drawImage(XC,0,0);flip(o,L.F1,(t-40.2)/.72)}else rolFilm(o,t,s)}
  if(t>=41.95)sore(o,t);
  // the afternoon narrows into a door left ajar
  celah(o,ease((t-45.42)/.58));
  bloom(o,.2)}
function fig3(g,x,y,s,t){g.save();g.translate(x,y);g.scale(s/1.5,s/1.5);fig(g,L.FK[2],{d:-.3},t);g.restore()}
function celah(o,d){if(d>0){const w=lerp(W/2+10,7,d);for(const s of[-1,1]){const x=540+s*w,q=LG(o,x,0,x+s*420,0,[[0,'#8a4a50'],[.04,'#5a2c44'],[.3,'#2c1838'],[1,'#150c26']]);o.fillStyle=q;o.fillRect(s<0?0:x,0,s<0?x:W-x,H);for(const y of[260,1060]){o.strokeStyle='rgba(255,180,130,.1)';o.lineWidth=6;o.strokeRect(s<0?x-420:x+60,y,360,640)}}glow(o,540,960,120+500*(1-d),[255,206,130],.8*d,1500)}}
module.exports={celah,frame4,sore,DUDUKK};
