// Scene 5 (46.0-63.2): coming home year after year; white hair, slow steps, one empty chair.
const L=require('./pustaka.js'),D=require('./dunia.js');
const {W,H,TAU,cl,lerp,ease,sine,sm,mixc,rgb,ROSE,pr,poly,wall,floor,floorY,glow,at,st,rrct,disc,HEART,sR,win,blinkK,hh,mkc,clear,bloom,hero3,debu,vig,lp,STAND,walkP,fig,lay,flip,drops,hex}=L;
const {cp,LG,mh,kel,koper,FOTO,kertas,arus,kelapa,burung,ayam,rumput,pagar,PAL,HARI,mixHari,rumah,halaman,ruang,mejaMakan,kursi,hangat}=D;
const {celah,DUDUKK}=require('./adegan4.js');
const [XC,xg]=lay(W,H);
const HX=7.6,HZ=4.6;
function pohon(g,C,x,z,h,t,c){at(g,C,x,0,z,g=>{const s=.04*Math.sin(t*1.1+x);st(g,.22,'#5a3a48',[[0,0],[s*.5,-h*.5]]);st(g,.1,'#5a3a48',[[0,-h*.4],[.5+s,-h*.62]]);st(g,.1,'#5a3a48',[[0,-h*.4],[-.5+s,-h*.66]]);for(let i=0;i<9;i++){const a=i*2.4,r=.75*Math.sqrt(i/9);disc(g,rgb(mixc(c,i%3?[70,30,70]:[255,240,220],i%3?.12:.16)),r*Math.cos(a)*1.25+s*1.6,-h*.78+r*Math.sin(a)*.8,.62)}})}
const musim=t=>[sm((t-47.45)/.5),sm((t-49.05)/.5)];
const HUJAN=mixHari(HARI.malam,HARI.senja,.3);
// ---------- 46.0-51.2 the walk home while the seasons change ----------
function kamPulang(t){const x=-.2+1.62*(t-46),k=ease((t-49.75)/1.25);return {hx:lerp(x,HX-.45,k),hz:lerp(1,2.75,k),k,C:hh(mkc(lerp(x+.25,HX,k),lerp(1.32,1.28,k),lerp(-2.35,.55,k),lerp(985,905,k),1500),t,1.2)}}
function pulang(g,t){const [r,f]=musim(t),{hx,hz,k,C}=kamPulang(t),h=mixHari(mixHari(HARI.senja,HUJAN,r),HARI.fajar,f),lc=mixc(mixc([222,120,70],[70,96,120],r),[255,170,190],f);
  halaman(g,C,t,h,{sx:760-C.x*12,sy:lerp(250,330,f),rays:r*(1-f)>.7?0:1,sr:74*(1-r*(1-f)*.8)});
  for(const[x,z]of[[-4,13],[-1,16],[2.4,12.5],[5,17],[11.4,13],[14,16]])pohon(g,C,x,z,4.6,t,lc);
  floor(g,C,-30,40,-3,2.3,rgb(mixc(mixc([190,120,86],[62,60,120],r),[222,160,126],f)));floor(g,C,-30,40,.1,1.9,rgb(mixc(mixc([224,164,116],[84,82,150],r),[245,200,160],f)));
  if(r*(1-f)>.1)for(let i=0;i<6;i++){const p=pr(C,i*1.7-.5,0,.9+.6*sR(i,3));if(p.D>.5){disc(g,`rgba(170,180,255,${.28*r*(1-f)})`,p.x,p.y,p.s*.55,p.s*.07);const u=(t*1.6+sR(i,4))%1;g.strokeStyle=`rgba(210,220,255,${.6*(1-u)*r*(1-f)})`;g.lineWidth=2.5;g.beginPath();g.ellipse(p.x+30*Math.sin(i),p.y,p.s*.3*u,p.s*.04*u,0,0,TAU);g.stroke()}}
  rumah(g,C,HX,HZ,t,{pal:PAL.senja,lit:lerp(.55,1,r*(1-f)),door:bukaPintu(t),isi:g=>dalam(g,C,t)});
  pagar(g,C,-12,5.2,4.2,'#d9a48c',.75);pagar(g,C,10.6,20,4.2,'#d9a48c',.75);rumput(g,C,t,3.6,rgb(mixc(mixc([168,120,70],[60,90,110],r),[150,170,110],f)),46,.26,3);at(g,C,5.0,0,2.9,g=>ayam(g,t));
  // walking hero with suitcase; turns to the door at the end
  const back=k>.42,ph=t*6.2,P=walkP(ph,1-.6*k);P.lf=!back;const tn=sm((k-.2)/.22);P.ex=lerp(.05,back?0:.13,tn);const sad=.0;P.la=[[-.19,-1.12],[-.24,-.86]];if(k>.9){Object.assign(P,cp(STAND));P.la=[[-.19,-1.12],[-.24,-.86]];P.ra=lp(P.ra,[[.26,-1.2],[.2,-1.42]],win(t,50.75,51.2,.15))}
  at(g,C,hx,0,hz,g=>{disc(g,'rgba(60,20,50,.35)',0,0,.34,.05);koper(g,-.25,-.85,1,.06*Math.sin(ph))});
  hero3(g,C,hx,0,hz,P,t,{mouth:.6,back,noheart:back,blink:blinkK(t),dim:.1,aura:.18+.1*r,rims:[[.7,-1.6,mixc([255,196,130],[150,170,255],r*(1-f)),.4,.9]],shade:[mixc([255,150,110],[90,100,210],r*(1-f)),.07]});
  if(!back&&r*(1-f)>.05)at(g,C,hx,0,hz-.01,g=>{const a=sm((r*(1-f)-.05)/.4);g.save();g.translate(.16,-1.2);g.scale(1,a);st(g,.025,'#5a2c50',[[0,.1],[0,-.95]]);g.fillStyle='#e0607e';g.beginPath();g.moveTo(-.72*a,-.6);g.bezierCurveTo(-.6*a,-1.15,.6*a,-1.15,.72*a,-.6);for(let i=0;i<4;i++)g.quadraticCurveTo((.54-i*.36)*a,-.7,(.36-i*.36)*a,-.6);g.fill();st(g,.012,'rgba(255,220,230,.5)',[[0,-1.0],[-.36*a,-.62]]);st(g,.012,'rgba(255,220,230,.5)',[[0,-1.0],[.36*a,-.62]]);g.restore()});
  // leaves -> rain -> blossoms
  const d1=1-r,d3=f;for(let i=0;i<46;i++){const a=i<24?d1:d3;if(a<.02)continue;const x=((sR(i,81)*1500-t*(160+160*sR(i,82)))%1500+1500)%1500-200,y=(sR(i,83)*2100+t*(150+150*sR(i,84)))%2100-90,s=(i%7===0?34:15)+10*sR(i,85);g.save();g.globalAlpha=a*.95;g.translate(x+40*Math.sin(t*1.6+i),y);g.rotate(t*(1+sR(i,86))+i);g.scale(1,.35+.65*Math.abs(Math.sin(t*2+i)));disc(g,i<24?['#e08a4a','#d0603e','#f0b05a'][i%3]:['#ffc0d0','#ffe0e6','#ff9ab8'][i%3],0,0,s,s*.55);g.restore()}
  const w=r*(1-f);if(w>.02){drops(g,t,0,w);drops(g,t,1,w);drops(g,t,2,w*.9)}
  {const X=((3.2-C.x)*1700)+540;for(const x0 of[2.6,7.6-9.4]){const x=(x0-C.x)*2200+540;if(x>-400&&x<W+400){g.save();g.filter='blur(7px)';g.fillStyle='rgba(58,28,56,.95)';g.fillRect(x-70,0,140,H);g.restore()}}}
  debu(g,t,18,[255,220,170],.45*(1-w));hangat(g,lerp(.24,.4,w),w>.5?[14,14,50]:[40,14,40]);vig(g,.5)}
// door opens at 51.1, closes, opens again another year (52.6)
const bukaPintu=t=>ease((t-51.02)/.34)*(1-ease((t-52.12)/.24))+ease((t-52.5)/.32);
const tahun=t=>t<52.4?.12:t<53.6?.42:lerp(.42,1,sm((t-53.75)/1.5));
function dalam(g,C,t){const c={...C,x:C.x-HX,z:C.z-HZ-1.5};ruang(g,c,t,{lx:0});const {B,I,A}=kel(tahun(t)),k=t<52.4?0:1,wv=.06*Math.sin(t*10);
  at(g,c,-.36,0,.6,g=>fig(g,B,{d:.3,R:[.3,-1.5+wv],L:[-.18,-.9],laugh:!k},t));at(g,c,.4,0,.7,g=>fig(g,I,{h:.96,d:-.3,L:[-.24,-1.18],R:[.24,-1.18],laugh:0},t));at(g,c,.05,0,1.1,g=>fig(g,A,{h:lerp(.74,.9,k),laugh:1,R:[.3,-1.62-wv]},t))}
function kalender(o,t,t0,n,sd){for(let i=0;i<n;i++){const v=(t-t0-.022*i)/1.15;if(v<=0||v>=1)continue;const x=lerp(W+240,-300,v)+180*Math.sin(i),y=lerp(1500-900*sR(i,sd),300+900*sR(i,sd+1),v)-260*Math.sin(Math.PI*v),w=170+190*sR(i,sd+2),r=v*4*(sR(i,sd+3)-.5),c=Math.cos(v*8+i);o.save();o.globalAlpha=cl((1-v)/.15);o.translate(x,y);o.rotate(r);o.transform(Math.sign(c||1)*Math.max(.15,Math.abs(c)),0,0,1,0,0);rrct(o,'rgba(60,20,50,.25)',-w/2+8,-w*.6+12,w,w*1.2,8);rrct(o,'#fff7ee',-w/2,-w*.6,w,w*1.2,8);rrct(o,i%2?'#e0607e':'#f0905a',-w/2,-w*.6,w,w*.26,8);for(let q=0;q<20;q++)rrct(o,(q*7+i)%11===0?'#ff8fa8':'rgba(140,110,160,.45)',-w*.4+(q%5)*w*.17,-w*.24+Math.floor(q/5)*w*.19,w*.1,w*.1,3);o.restore()}}
// ---------- 53.0-56.0 years rush past the table ----------
function meja(g,t){const u=ease((t-52.75)/.75),v=sine((t-53.7)/2),C=hh(mkc(lerp(0,-.06,v),lerp(1.28,1.42,v),lerp(-3.1,lerp(-1.8,-1.5,v),u),lerp(905,lerp(930,985,v),u),1500),t),w=tahun(t),{B,I,A}=kel(w),cy=(t-53)*5.2,day=.5+.5*Math.sin(cy);
  ruang(g,C,t,{clk:(t-53)*9,lx:0,sky:[mh('#1a1f5c','#7fa8d8',day),mh('#5a3a84','#ffd0a0',day)]});
  const p=pr(C,-1.2,1.7,2.3);g.save();g.globalCompositeOperation='lighter';g.fillStyle=LG(g,p.x,0,p.x+900,0,[[0,`rgba(255,220,160,${.2*day})`],[1,'rgba(255,220,160,0)']]);g.beginPath();const a=.35+.3*Math.sin(cy*.5);g.moveTo(p.x,p.y-90);g.lineTo(p.x+1400,p.y+1400*a);g.lineTo(p.x+1100,p.y+1400*a+500);g.lineTo(p.x,p.y+110);g.fill();g.restore();
  const gr=sm((t-53.6)/1.6);at(g,C,.42,0,1.95,g=>fig(g,A,{h:lerp(.84,1.05,gr),d:-.2,laugh:gr<.4,L:[-.2,-.9],R:[.2,-.9]},t));
  const slow=lerp(1,.35,gr);kursi(g,C,-.78,1.5);kursi(g,C,.88,1.5);kursi(g,C,0,1.5);
  at(g,C,-.68,-.1-.05*gr,1.3,g=>fig(g,B,{d:.25,tilt:.05*Math.sin(t*1.8*slow)+.05*gr,L:[-.22,-.86],R:[.2,-.88]},t));at(g,C,.74,-.12-.05*gr,1.3,g=>fig(g,I,{h:.98,d:-.25,tilt:-.05*Math.sin(t*1.6*slow)-.05*gr,L:[-.2,-.88],R:[.22,-.86]},t));
  const P=cp(STAND),br=.006*Math.sin(t*2);P.neck[1]=-1.36-br;P.head[1]=-1.585-br;P.hip=[0,-.72];P.la=[[-.22,-1.02],[-.1,-.86]];P.ra=[[.22,-1.02],[.1,-.86]];P.ex=lerp(-.04,.045,sm((t-54.6)/.5));P.ht=lerp(-.05,.06,sm((t-54.6)/.5));
  hero3(g,C,.04,0,1.28,P,t,{mouth:lerp(.6,-.45,sm((t-54.1)/.7)),sad:t>54.45,blink:blinkK(t),dim:.3*gr,aura:.12,rims:[[-.8,-1.6,[255,200,130],.35*day,.9]],shade:[[255,150,110],.05]});
  mejaMakan(g,C,t,{x0:-1.4,x1:1.4,z0:.2,z1:1.0,f:[[-.8,.6,['#e07a4a','#86b06a','#c4553e'][Math.floor(cy/3)%3],.17],[-.25,.7,'#f6e3b4',.2],[.32,.62,['#c4553e','#e8d070','#e07a4a'][Math.floor(cy/3+.5)%3],.18],[.86,.6,'#86b06a',.16],[-.5,.36,'#fff2dc',.13],[.55,.36,'#fff2dc',.13]]});
  // silver strands of light leave the hair
  for(const[X,Y]of[[-.68,1.62],[.74,1.5]])for(let i=0;i<18;i++){const v=((t-53.8)*.6+sR(i,91))%1;if(t<53.8||t>55.9)continue;const q=pr(C,X+(sR(i,92)-.5)*.34,Y+.1-.5*v*sR(i,93)+.25*v,1.28);glow(g,q.x+30*Math.sin(v*6+i),q.y-90*v,9+7*sR(i,94),[240,240,255],.8*Math.sin(Math.PI*v))}
  // the years themselves: streaks of light around the still character
  g.save();g.globalCompositeOperation='lighter';for(let i=0;i<16;i++){const X=((sR(i,95)*1700+t*(700+900*sR(i,96)))%1700)-300,Y=700+900*sR(i,97);g.fillStyle=LG(g,X-260,0,X,0,[[0,'rgba(255,200,140,0)'],[1,'rgba(255,220,170,.17)']]);g.fillRect(X-260,Y,260,5+8*sR(i,98))}g.restore();
  for(let i=0;i<7;i++){const x=W+260-((t*760*(1+.4*sR(i,99))+i*300)%1700);kertas(g,x,(i%3?1270:330)+(i%3?420:150)*sR(i,100)+60*Math.sin(t*2+i),130+110*sR(i,101),.5*Math.sin(t+i),Math.cos(t*3.2+i),i%8,.92,.15)}
  debu(g,t,20,[255,214,150],.5);hangat(g,.36);vig(g,.55)}
// ---------- 55.9-58.4 slower steps ----------
// Every foot is planted in world space. Synced to the audio: cane touches at TK, the foot lands 0.2 s later, then a pause.
const DL=.058,TK=[56.0,56.9,57.8];
function kaki(t,dl=0,d=DL){let L_=[0,0],R_=[-d,0],x=-d/2,cn=0,cl_=0;TK.forEach((T,k)=>{const q=cl((t-T-dl)/.2),e=ease(q),c=cl((t-T+.3)/.3),F=k%2?L_:R_;F[0]+=2*d*e;if(q>0&&q<1)F[1]=.01*Math.sin(Math.PI*q);x+=d*ease((t-T-dl)/.5);cn+=d*ease(c);if(c>0&&c<1)cl_=.04*Math.sin(Math.PI*c)});return {x,L:L_,R:R_,cn,cl:cl_}}
function langkah(g,t){const u=t-55.72,ts=55.72+.2*u+.8*.45*(1-Math.exp(-u/.45)),bp=kaki(t),ib=kaki(t,.05),hr=kaki(t,.1),ad=kaki(t,.18),X0=-.25,X=X0+bp.x,C=hh(mkc(X*.8+.13,1.08,-1.95+.12*bp.x,1035,1500),ts,.35),h=HARI.senja;
  halaman(g,C,ts,h,{sx:830-C.x*20,sy:120,sr:96});for(const[x,z]of[[-6,14],[-2.5,18],[3.2,15],[7,19]])pohon(g,C,x,z,4.6,ts,[206,110,76]);
  floor(g,C,-20,20,-3,3,'#c08064');floor(g,C,-20,20,.1,2.0,'#e0a27c');for(let i=0;i<26;i++){const x=-4+sR(i,51)*8,z=.25+1.6*sR(i,52);floor(g,C,x,x+.1+.12*sR(i,53),z,z+.025,'rgba(160,92,74,.45)')}rumah(g,C,-5.4,6.5,ts,{pal:PAL.senja,lit:.8});pagar(g,C,-12,14,3.5,'#cf9480',.7);rumput(g,C,ts,2.8,'#a07a50',40,.24,5);
  const {B,I,A}=kel(1),sh=(x,z,w,l)=>poly(g,C,[[x-w,.004,z],[x+w,.004,z],[x+w-l,.004,z-1.9],[x-w*1.6-l,.004,z-1.9]],'rgba(96,38,66,.42)'),lok=(k,s)=>[[(k.L[0]-k.x)/s,k.L[1]/s],[(k.R[0]-k.x)/s,k.R[1]/s]];
  const Xi=X0+ib.x+.66,Xh=X0+hr.x-.5;sh(X,1.1,.15,1.5);sh(Xi,1.05,.13,1.5);sh(Xh,1.2,.1,1.5);
  at(g,C,X0+ad.x-1.12,0,2.2,g=>fig(g,A,{h:1.02,d:1,ft:lok(ad,1.02),tilt:.06,L:[-.12,-.88],R:[.12,-.88]},t));
  at(g,C,Xi,0,1.15,g=>fig(g,I,{h:.9,d:-.35,ft:lok(ib,.9),bend:.1,tilt:-.12,hy:.03,L:[-.27,-.98],R:[.16,-.86]},t));
  // Bapak: bent back, trembling hand; the cane lands before the foot moves
  const s=.93,bd=.2+.025*Math.sin(u*1.9)+.05*win(t,TK[0]-.05,TK[0]+.35,.2)+.05*win(t,TK[1]-.05,TK[1]+.35,.2),tr=.008*Math.sin(t*41)+.004*Math.sin(t*67),hw=[.37+.25*(bp.cn-bp.x-DL/2)+tr*.6,-.8+tr],inv=([x,y])=>{x/=s;y=y/s+.8;return [x*Math.cos(bd)+y*Math.sin(bd),-x*Math.sin(bd)+y*Math.cos(bd)-.8]};
  at(g,C,X,0,1.05,g=>{const tip=[.43+(bp.cn-bp.x)-DL/2,-.005-bp.cl];st(g,.035,'#6a3440',[hw,tip]);g.strokeStyle='#6a3440';g.lineWidth=.035;g.beginPath();g.arc(hw[0]-.045,hw[1]-.01,.045,Math.PI,TAU);g.stroke();fig(g,B,{h:s,d:.8,ft:lok(bp,s),bend:bd,tilt:.1+.03*Math.sin(u*1.7),hx:-.02,hy:.03,R:inv(hw),L:inv([-.13,-.98])},t);for(const T of TK){const v=(t-T)/.6;if(v>0&&v<1)for(let i=0;i<5;i++)disc(g,`rgba(255,226,184,${.4*(1-v)})`,tip[0]+(i-2)*.035*(1+2*v),-.01-.05*v*Math.sin(i+1),.016+.02*v)}});
  // the traveller holds the arm, waits, and keeps looking down at him
  const P=cp(STAND),br=.008*Math.sin(t*1.5),wt=win(t,56.4,56.9,.25)+win(t,57.3,57.8,.25);P.hip=[0,-.79];P.neck=[.02,-1.43-br];P.head=[.055+.012*wt,-1.645-br*1.2+.012*wt];P.ht=.17+.04*wt;P.ex=.075;for(const[n,k,q]of[['ll',hr.L,-1],['rl',hr.R,1]]){const fx=k[0]-hr.x;P[n]=[[fx*.5+.03,-.41-k[1]],[fx,-.02-k[1]]]}P.la=[[-.13,-1.08],[-.1,-.82]];P.ra=[[.17,-1.1],[X-Xh-.17,-1.03]];P.lf=0;
  hero3(g,C,Xh,0,1.0,P,t,{mouth:-.45,sad:1,blink:blinkK(t*.7),dim:.35,aura:.14,rims:[[.9,-1.5,[255,196,120],.5,.9]],shade:[[255,140,110],.07]});
  g.save();g.filter='blur(5px)';rumput(g,C,ts,-.95,'#5a2c44',24,.34,8);g.restore();
  for(let i=0;i<20;i++){const x=((sR(i,111)*1400-ts*90)%1400+1400)%1400-150,y=(sR(i,112)*2000+ts*110)%2000-60;g.save();g.translate(x+30*Math.sin(ts+i),y);g.rotate(ts+i);disc(g,['#e08a4a','#d0603e'][i%2],0,0,i%6?13:30,i%6?7:16);g.restore()}
  debu(g,ts,24,[255,216,150],.6,0,10);hangat(g,.32);vig(g,.55)}
// ---------- 58.2-63.2 one chair ----------
function kursiKosong(g,t){const u=sine((t-58.2)/5),C=hh(mkc(lerp(-.2,.14,u),lerp(1.32,1.16,u),lerp(-2.75,-2.05,u),lerp(930,955,u),1500),t,.55),bm=sm((t-59.5)/.9),suck=ease((t-62.75)/.45);
  ruang(g,C,t*.4,{dark:.62,cold:.75,sky:['#2a2f6c','#6a6aae'],clk:9.4,lx:.55});
  const {A}=kel(1);kursi(g,C,-.72,1.55,'#33264e','#46366a');
  const P=cp(STAND),br=.008*Math.sin(t*1.5),sb=.0035*Math.sin(t*27)*sm((t-61)/.6);P.hip=[0,-.72];P.neck=[.01+sb,-1.35-br];P.head=[.045+sb*1.4,-1.565-br+.02*sm((t-60.4)/1)];P.ex=.055;P.ht=.1+.05*sm((t-60.4)/1);P.la=[[-.22,-1.02],[-.1,-.86]];P.ra=[[.22,-1.02],[.12,-.87]];
  hero3(g,C,-.7,0,1.3,P,t,{mouth:-.7,sad:1,blink:blinkK(t*.8),tears:sm((t-61.0)/.9),dim:.5,aura:.2,rims:[[1.2,-1.3,[255,206,150],.45*bm,1.1]],shade:[[96,104,210],.08]});
  mejaMakan(g,C,t,{x0:-1.35,x1:1.35,z0:.45,z1:1.1,c:'#5a4478',c2:'#43325f',c3:'#7a5f94',dingin:1,f:[[-.7,.75,'#c9a27a',.17],[.5,.7,null,.18]]});
  // the chair in the light, plate untouched, dust hanging
  const X=.42,Z=-.12,b=pr(C,X,0,Z),tp=pr(C,X-.5,2.85,Z+.4);g.save();g.globalCompositeOperation='lighter';const q=LG(g,0,0,0,b.y,[[0,`rgba(255,220,160,${.5*bm})`],[1,`rgba(255,196,130,${.16*bm})`]]);g.fillStyle=q;g.filter='blur(16px)';const wd=b.s*.52;g.beginPath();g.moveTo(tp.x-b.s*.12,-10);g.lineTo(tp.x+b.s*.16,-10);g.lineTo(b.x+wd,b.y);g.ellipse(b.x,b.y,wd,wd*.2,0,0,Math.PI);g.fill();g.restore();glow(g,b.x,b.y,wd*1.5,[255,200,130],.5*bm,wd*.36);
  at(g,C,X,0,Z,g=>disc(g,'rgba(10,6,34,.6)',.06,.0,.36,.07));kursi(g,C,X,Z,rgb(mh('#3a2a56','#8a4a4c',bm)),rgb(mh('#4a3a70','#d08a64',bm)));at(g,C,X,0,Z-.01,g=>{const e=`rgba(255,226,170,${.75*bm})`;st(g,.014,e,[[-.26,-1.035],[.26,-1.035]]);st(g,.012,e,[[-.26,-.515],[.26,-.515]]);
    rrct(g,rgb(mh('#4a3f7a','#c4607a',bm)),-.24,-.98,.17,.34,.03);for(let i=0;i<4;i++)st(g,.012,`rgba(255,220,190,${.4*bm})`,[[-.23,-.93+i*.075],[-.08,-.93+i*.075]])});
  for(let i=0;i<60;i++){const v=(sR(i,121)+t*.02*(1+sR(i,122)))%1,w=(sR(i,123)-.5)*1.7;let x=lerp(tp.x,b.x,1-v)+w*wd*(.25+.75*(1-v))+14*Math.sin(t*.5+i),y=lerp(b.y,200,v)+10*Math.sin(t*.7+i);if(suck>0){const a=suck*suck;x=lerp(x,540+(x-540)*3.4,a);y=lerp(y,900+(y-900)*3.4,a)}glow(g,x,y,5+8*sR(i,124),[255,226,170],bm*(.35+.5*Math.sin(t*.8+i*2)**2));if(suck>0){const s=suck*220;g.strokeStyle=`rgba(255,230,180,${.6*suck})`;g.lineWidth=3;const an=Math.atan2(y-900,x-540);g.beginPath();g.moveTo(x,y);g.lineTo(x+s*Math.cos(an),y+s*Math.sin(an));g.stroke()}}
  // foreground door post, leaves outside the light
  const fx=lerp(-30,-170,u);g.fillStyle=LG(g,fx,0,fx+230,0,[[0,'#0c0a28'],[.75,'#1e1a4a'],[1,'#3a3270']]);g.fillRect(fx-200,0,400,H);
  debu(g,t*.5,12,[170,180,255],.25);hangat(g,.42,[12,10,38]);vig(g,.66);if(suck>0)glow(g,540,900,1500*suck,[255,236,190],.75*suck)}
function frame5(t,o){
  if(t<52.95)pulang(o,t);
  if(t>=52.7&&t<56.05){const k=ease((t-52.72)/.24);o.save();o.globalAlpha=k;if(k<1){clear(xg);meja(xg,t);o.drawImage(XC,0,0)}else meja(o,t);o.restore()}
  if(t>=55.72&&t<58.75){const p=(t-55.72)/.45;if(p<1){clear(L.fg);L.fg.drawImage(o.canvas,0,0);clear(o);langkah(o,t);flip(o,L.F1,p)}else langkah(o,t)}
  if(t>=58.05){const p=(t-58.05)/.8;if(p<1){clear(L.fg);L.fg.drawImage(o.canvas,0,0);clear(o);kursiKosong(o,t);flip(o,L.F1,p)}else kursiKosong(o,t)}
  kalender(o,t,51.12,9,131);kalender(o,t,52.5,13,141);
  if(t<46.75)celah(o,1-ease((t-46)/.72));
  bloom(o,t>58.4?.34:.2);if(t>62.9){o.fillStyle=`rgba(255,240,206,${ease((t-62.92)/.25)})`;o.fillRect(0,0,W,H)}}
module.exports={frame5,pohon};
