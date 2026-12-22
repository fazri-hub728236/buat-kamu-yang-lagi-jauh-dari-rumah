// Scenes 7 (70.6-80.7) and 8 (80.7-84.6): two rooms, one call, one lie; then back to back against the same wall.
const L=require('./pustaka.js'),K=require('./kamar.js'),D=require('./dunia.js');
const {W,H,TAU,cl,lerp,ease,sine,sm,mixc,rgb,ROSE,pr,poly,wall,floor,glow,at,st,rrct,disc,HEART,curtain,sR,win,blinkK,hh,mkc,clear,blurTo,bloom,hero3,ponsel,kucing,debu,drops,tear,vig,lp,STAND,fig,lay,capGelap}=L;
const {cp,LG,mh,kel,FOTO,kertas,ruang,hangat}=D;const {DUDUKK}=require('./adegan4.js'),{lembarPenuh}=require('./adegan6.js');
const [XC,xg]=lay(W,H),[YC,yg]=lay(W,H),[PC,pg]=lay(W,H);
const F=kel(.85),BO=77.7,OFF=79.6;
const bohong=t=>sm((t-BO)/.13),mati=t=>sm((t-OFF)/.16);
const half=(g,s,fn)=>{g.save();g.beginPath();g.rect(s?540:0,0,540,H);g.clip();fn(g);g.restore()};
function kamera(t,s){const u=sine((t-70.6)/8);return hh(mkc(s?.0:-.42,1.24,lerp(-2.35,-1.95,u),lerp(985,1000,u),1500,s?795:285),t,lerp(1,.25,sm((t-BO)/1)))}
function layarKel(on){return (g,w,h)=>{g.fillStyle=LG(g,0,0,0,h,[[0,'#ffcf96'],[1,'#e07a68']]);g.fillRect(0,0,w,h);g.save();g.translate(w/2,h*.92);g.scale(w*.62,w*.62);[[F.B,-.4,.95],[L.ADIK,0,.86],[F.I,.4,.92]].forEach(([f,X,s])=>{g.save();g.translate(X,.35);fig(g,f,{h:s},0);g.restore()});g.restore()}}
const layarAku=(g,w,h)=>{g.fillStyle=LG(g,0,0,0,h,[[0,'#6a70d8'],[1,'#8a62b8']]);g.fillRect(0,0,w,h);disc(g,'#fff',w*.5,h*.46,w*.26);st(g,w*.12,'#fff',[[w*.5,h*.6],[w*.5,h]]);g.fillStyle='#f4639b';g.save();g.translate(w*.5,h*.82);HEART(g,w*.12);g.restore()};
function kiri(g,t){const C=kamera(t,0),b=bohong(t),m=mati(t),on=1-m,X=-.5,Z=.4;K.kamar(g,C,t,{warm:on*.8,wx:X+.36,wy:1.12,wz:.2});at(g,C,-.98,.46,.9,g=>kucing(g,t));
  const P=cp(DUDUKK),br=.008*Math.sin(t*1.8),sh=b*(.003*Math.sin(t*28)),nod=win(t,72.6,74.4,.2)*Math.sin(t*9)*.018;P.neck[1]-=br;P.head=[.02+sh,-1.345-br+nod+.05*b];P.ht=.05*(1-b)*Math.sin(t*1.3)+.13*b;P.ex=lerp(.04,.02,b);P.ra=[[.26,-.86],[.28,lerp(-1.02,-.82,sm((t-OFF-.1)/.6))]];P.la=lp([[-.24,-.84],[-.2,-.52]],[[-.32,-1.06],[-.34+.06*Math.sin(t*10),-1.36]],win(t,71.2,72.4,.3));
  hero3(g,C,X,0,Z,P,t,{mouth:lerp(1,-1,b),sad:b>.5,blink:blinkK(t),tears:.0+sm((t-79.85)/.6),dim:.6*b,aura:.26,rims:[[.4,-1.1,[255,180,120],.4*on,.8]],shade:[[96,112,220],.05+.05*b]});
  const p=pr(C,X+.29,-P.ra[1][1]+.09,Z-.14);if(on>0)glow(g,p.x,p.y,p.s*.5,[255,176,110],.5*on);ponsel(g,p.x,p.y,.2*p.s,.1,on,layarKel());disc(g,'#fff',p.x-.08*p.s,p.y+.1*p.s,.028*p.s,.021*p.s,.5);
  const x=((t*11)%60);drops(g,t,0,.35);glow(g,0,0,0,ROSE,0)}
function kanan(g,t){const C=kamera(t,1),b=bohong(t),m=mati(t),on=1-m,cd=sm((t-BO)/.8);ruang(g,C,t,{cold:.8*cd,dark:.18+.34*cd+.12*m,rain:1,sky:['#2a2a68','#7a5a94'],wx:-1.0,lx:.12,fotoz:[[.5,2.1,.36,0],[.52,1.66,.34,4]]});
  // sofa
  at(g,C,.02,0,.95,g=>{const c=rgb(mh('#a8505e','#4a3f7a',cd*.8)),c2=rgb(mh('#c4685e','#5a4a8a',cd*.8));rrct(g,c,-.92,-1.02,1.84,.8,.14);rrct(g,c2,-.86,-.54,1.72,.3,.08);for(const k of[-.92,.78])rrct(g,c2,k,-.72,.16,.62,.07)});
  const by=[.1,-.02,-.08],lg=1-b,e={fr:b>.5,tr:sm((t-79.9)/.6)};L.setNight(cd*.45);
  at(g,C,.33,-.14,.72,g=>fig(g,F.I,{h:.93,d:-.35,sit:1,tilt:-.07*lg*Math.sin(t*1.6)-.05,L:[-.2,-.92],R:[.2,-.82],...e},t));at(g,C,-.36,-.2,.72,g=>fig(g,L.ADIK,{h:.96,d:.25,sit:1,tilt:.07*lg*Math.sin(t*1.9),L:[-.2,-.84],R:[.24,-.9],...e,tr:0},t));
  at(g,C,.03,-.22,.5,g=>fig(g,F.B,{h:.96,d:-.25,sit:1,tilt:.05*lg*Math.sin(t*1.4)+.06*b,L:[-.25,lerp(-1.1,-.9,sm((t-OFF-.1)/.6))],R:[.2,-.8],...e},t));L.setNight(0);
  const y=lerp(1.12,.93,sm((t-OFF-.1)/.6))-.12,p=pr(C,-.24,y,.36);if(on>0)glow(g,p.x,p.y,p.s*.5,[150,170,255],.45*on);ponsel(g,p.x,p.y,.2*p.s,-.1,on,layarAku);disc(g,'#c98f6c',p.x+.08*p.s,p.y+.1*p.s,.026*p.s,.02*p.s,-.5);
  for(let i=0;i<7;i++){const v=(t*.18+i/7)%1,q=pr(C,-.8+1.6*sR(i,5),.4+1.7*v,.1);glow(g,q.x,q.y,9,[255,210,150],.5*(1-cd)*Math.sin(Math.PI*v))}}
function garisTengah(o,t,w){const b=bohong(t),m=mati(t),c=mixc([255,226,200],[150,160,240],b);glow(o,540,960,170,c,.55*(1-.7*m),1500);o.fillStyle=LG(o,540-w/2,0,540+w/2,0,[[0,rgb(mixc(c,[60,50,110],.6))],[.5,rgb(mixc(c,[255,255,255],.5*(1-m)))],[1,rgb(mixc(c,[60,50,110],.6))]]);o.fillRect(540-w/2,0,w,H)}
function dua(o,t){for(const s of[0,1]){clear(xg);(s?kanan:kiri)(xg,t);half(o,s,g=>g.drawImage(XC,0,0))}
  const b=bohong(t),m=mati(t),on=(1-m);
  // love travelling along the line while they still pretend
  for(let i=0;i<9;i++){const v=(t*.42+i/9)%1,d=i%2?1:-1,x=540+d*lerp(-90,90,v),y=1000+60*Math.sin(v*6+i)-150*Math.sin(Math.PI*v)+(i%3)*24;const a=Math.sin(Math.PI*v)*on*(1-b)*sm((t-71.2)/.5);if(a>.02){glow(o,x,y,60,[255,170,170],.5*a);o.save();o.globalAlpha=a;o.translate(x,y);o.fillStyle=i%2?'#ff9ab8':'#ffd08a';HEART(o,15+4*(i%3));o.restore()}}
  for(let k=0;k<3;k++){const v=(t*.8+k/3)%1;o.strokeStyle=`rgba(255,226,210,${.4*(1-v)*on*(1-.6*b)})`;o.lineWidth=4;for(const s of[-1,1]){o.beginPath();o.arc(540+s*95,1010,30+110*v,s>0?Math.PI*.8:-Math.PI*.2,s>0?Math.PI*1.2:Math.PI*.2);o.stroke()}}
  garisTengah(o,t,14);
  for(const s of[-1,1]){const x=s<0?0:W,w=(36+12*Math.sin(t*(b>.5?.35:.9)+s))*-s;o.fillStyle=LG(o,x,0,x+w*2,0,[[0,s<0?'rgba(36,32,92,.97)':rgb(mh('#8a4450','#2c2860',b),.97)],[.5,s<0?'rgba(48,44,116,.7)':rgb(mh('#a8585a','#383474',b),.7)],[1,'rgba(40,30,80,0)']]);o.beginPath();o.moveTo(x,0);for(let i=0;i<=16;i++)o.lineTo(x+w*2+9*Math.sin(t*(b>.5?.5:1.4)+i*.55),i*120);o.lineTo(x,H);o.fill()}
  drops(o,t,1,.42);drops(o,t,2,.35);debu(o,t,16,mixc([255,210,170],[160,176,255],b),.4);capGelap(o,[12,10,40],.38+.1*b);vig(o,.55+.1*m);if(m>0){o.fillStyle=`rgba(8,10,40,${.2*m})`;o.fillRect(0,0,W,H)}}
// ---------- 8: the wall ----------
const SANDAR={hip:[.02,-.12],neck:[.1,-.74],head:[.02,-.95],ht:-.24,ex:-.05,ll:[[-.36,-.56],[-.46,-.04]],rl:[[-.3,-.52],[-.38,-.02]],la:[[-.12,-.5],[-.33,-.52]],ra:[[-.05,-.44],[-.3,-.44]]};
const RET=Array.from({length:9},(_,i)=>{const P=[[0,1200+(sR(i,3)-.5)*160]];let a=i*TAU/9+.3,x=0,y=P[0][1];for(let k=0;k<9;k++){a+=(sR(i,k+10)-.5)*1.1;x+=Math.cos(a)*26;y+=Math.sin(a)*92;P.push([cl(x,-62,62),y])}return P});
function tembok(o,t,w){const x=540-w/2,g=o;g.fillStyle=LG(g,x,0,x+w,0,[[0,'#2a2660'],[.12,'#6a5f9a'],[.5,'#8a7a9c'],[.88,'#7a5f78'],[1,'#4a2c4c']]);g.fillRect(x,0,w,H);g.fillStyle='rgba(40,28,76,.35)';for(let j=0;j<26;j++){g.fillRect(x,j*76,w,4);for(let i=0;i<3;i++)g.fillRect(x+w*((i+.5*(j%2))/2.5),j*76,3,76)}
  const k=sm((t-81.5)/2.6),pu=.75+.25*Math.sin(t*5);if(k>0){g.save();g.globalCompositeOperation='lighter';g.lineCap='round';for(const P of RET){const n=Math.max(2,Math.ceil(P.length*k));for(const[lw,c]of[[22,`rgba(255,150,120,${.22*pu})`],[8,`rgba(255,206,150,${.6*pu})`],[3,'rgba(255,250,230,.95)']]){g.strokeStyle=c;g.lineWidth=lw*(.5+k*.6);g.beginPath();P.slice(0,n).forEach(([a,b],i)=>g[i?'lineTo':'moveTo'](540+a,b));g.stroke()}}g.restore();glow(g,540,1100,520*k,[255,170,130],.5*k*pu,900*k)}}
function punggung(o,t){const u=sine((t-80.6)/4),zm=lerp(-1.95,-1.72,u);
  for(const s of[0,1]){clear(xg);const C=hh(mkc(s?.0:-.1,.86,zm,1010,1500,s?830:250),t,.8);
    if(!s){K.kamar(xg,C,t,{noLaundry:1});clear(yg);yg.drawImage(XC,0,0);blurTo(xg,YC,2);const P=cp(SANDAR),br=.009*Math.sin(t*2.2),sb=.006*Math.sin(t*25)*(1+.6*Math.sin(t*3));P.neck[0]+=sb;P.neck[1]-=br;P.head[0]+=sb*1.5+.01;P.head[1]+=-br+.02*Math.sin(t*1.6);P.lf=0;
      hero3(xg,C,-.03,0,.35,P,t,{mouth:-1,sad:1,blink:blinkK(t),tears:1,dim:lerp(.25,0,u),aura:.3,rims:[[.5,-.7,[255,170,130],.55*sm((t-81.6)/1.5),.9]],shade:[[96,112,220],.06]});const q=pr(C,-.5,0,.25);ponsel(xg,q.x,q.y-14,.17*q.s,1.45,0,()=>{});
      for(let i=0;i<4;i++){const v=(t*.8+i/4)%1,p=pr(C,-.03,0,.34);xg.save();xg.translate(p.x,p.y);xg.scale(p.s,p.s);tear(xg,P.head[0]-.05+(i%2)*.1,lerp(P.head[1]+.14,-.08,v*v),1-v*.4,.7);xg.restore()}}
    else{const w=1;ruang(xg,C,t,{cold:.75,dark:.42,rain:1,sky:['#23265f','#6a5494'],wx:-.35,lx:.6,fotoz:[]});clear(yg);yg.drawImage(XC,0,0);blurTo(xg,YC,2);L.setNight(.3);const e={fr:1,tr:1},sb=k=>.006*Math.sin(t*24+k)*(1+.6*Math.sin(t*2.7+k));
      at(xg,C,.3,-.76,.62,g=>fig(g,F.I,{h:.95,d:-.5,sit:.75,tilt:-.24+.02*Math.sin(t*2),hx:-.04+sb(1),hy:.05,L:[-.1,-.95],R:[.24,-.96],...e},t));at(xg,C,.68,-.8,.5,g=>fig(g,L.ADIK,{h:.98,d:-.5,sit:.6,tilt:-.2,hx:-.03+sb(2),hy:.07,L:[.1,-.98],R:[.3,-1.0],...e},t));
      at(xg,C,-.13,-.78,.42,g=>fig(g,F.B,{h:1,d:.45,sit:.8,tilt:.2+.02*Math.sin(t*1.8),hx:.03+sb(0),hy:.05,L:[.16,-1.0],R:[.34,-1.02],...e},t));L.setNight(0);
      for(const[X,Y,k]of[[-.13,.36,1],[.3,.33,.8],[.68,.3,.75]]){const p=pr(C,X,Y,.36),z=1+.08*Math.sin(t*4+X*3);glow(xg,p.x,p.y,p.s*.4*k,ROSE,.6);xg.save();xg.globalAlpha=.9;xg.translate(p.x,p.y);xg.fillStyle='#ff8fb6';HEART(xg,p.s*.055*k*z);xg.restore()}}
    half(o,s,g=>g.drawImage(XC,0,0))}
  drops(o,t,1,.35);
  // one thread of light runs from heart to heart, through the wall
  const k=sm((t-81.2)/1.2);tembok(o,t,150);o.save();o.globalCompositeOperation='lighter';for(const[lw,a]of[[20,.16],[7,.45],[2.5,.95]]){o.strokeStyle=`rgba(255,190,190,${a*k})`;o.lineWidth=lw;o.beginPath();for(let i=0;i<=24;i++){const x=lerp(372,745,i/24);o.lineTo(x,lerp(1225,1345,i/24)+34*Math.sin(i*.55-t*6)*Math.sin(Math.PI*i/24))}o.stroke()}o.restore();for(let i=0;i<5;i++){const v=(t*.7+i/5)%1;glow(o,lerp(372,745,i%2?v:1-v),lerp(1225,1345,i%2?v:1-v),26,[255,220,210],.9*k*Math.sin(Math.PI*v))}
  debu(o,t,18,[190,180,255],.4);capGelap(o,[12,10,40],.42);vig(o,.6)}
function pecah(o,t){const v=cl((t-84.28)/.34);if(v<=0)return;clear(pg);pg.drawImage(o.canvas,0,0);const e=v*v;o.fillStyle='#fff0dc';o.save();glow(o,540,1000,1500*ease(v),[255,226,190],.95,1900*ease(v));for(let j=0;j<16;j++)for(let i=0;i<2;i++){const s=i?1:-1,x=540+s*38,y=j*124+60,dx=s*(180+900*sR(j,i+5))*e,dy=(y-1000)*.9*e-160*e,r=s*4*e*(sR(j,i+7)+.2),k=1+2.4*e*sR(j,i+9);o.save();o.translate(x+dx,y+dy);o.rotate(r);o.scale(k,k);o.beginPath();o.moveTo(-40,-60+14*sR(j,1));o.lineTo(34,-52);o.lineTo(42,46+20*sR(j,2));o.lineTo(-30,62);o.closePath();o.clip();o.drawImage(PC,-x,-y);o.strokeStyle='rgba(255,236,206,.9)';o.lineWidth=6;o.stroke();o.restore()}o.restore();
  kilatHangat(o,t);lembaran(o,t)}
// warm burst: full for three frames, then blue dies first, then green, so it fades like an ember and never turns grey
function kilatHangat(o,t){const a=t<84.5?sm((t-84.36)/.15):t<84.61?1:Math.max(0,1-(t-84.6)/.24)**1.5;if(a<=0)return;o.save();o.globalCompositeOperation='lighter';const c=(k,g_,b_)=>`rgb(${255*Math.min(1,a*k)|0},${g_*Math.min(1,a**1.7*k)|0},${b_*Math.min(1,a**3*k)|0})`,G=o.createRadialGradient(540,1000,0,540,1000,1250);G.addColorStop(0,c(1.15,244,196));G.addColorStop(.4,c(1,206,120));G.addColorStop(1,c(.92,132,62));o.fillStyle=G;o.fillRect(0,0,W,H);o.restore()}
function lembaran(o,t){const v=cl((t-84.28)/.34,0,2.2),e=v*v;if(v<=0||v>=2.2)return;for(let i=0;i<26;i++){const a=sR(i,31)*TAU,r=1200*e*(.3+sR(i,32));kertas(o,540+Math.cos(a)*r,1000+Math.sin(a)*r-200*e,90+160*sR(i,33)*Math.min(2.6,1+e),v*4+i,Math.cos(v*7+i),i%2?i%8:-1,cl(v*3)*cl((2.2-v)/.5),.12)}}
function frame7(t,o){const k=ease((t-80.42)/.5);
  if(k<1){o.save();o.translate(0,-H*k);dua(o,t);o.restore()}
  if(k>0){clear(L.b);punggung(L.b,t);o.drawImage(L.B,0,H*(1-k));if(k<1)tembok(o,t,lerp(14,150,k))}
  const p=ease((t-70.55)/.62);if(p<1){clear(pg);lembarPenuh(pg);const w=540*Math.cos(p*Math.PI/2);for(const s of[0,1]){o.save();const x=s?W-w:0;o.shadowColor='rgba(20,8,40,.7)';o.shadowBlur=50;o.drawImage(PC,s?540:0,0,540,H,x,0,w,H);o.shadowBlur=0;o.fillStyle=`rgba(60,24,80,${.55*p})`;o.fillRect(x,0,w,H);o.restore()}}
  bloom(o,.32);if(t>84.2)pecah(o,t)}
module.exports={kilatHangat,lembaran,frame7,frame8:frame7};
