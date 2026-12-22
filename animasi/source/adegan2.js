// Scene 2 (10.6-22.3): the family inside the phone, water for dinner, the blanket.
const L=require('./pustaka.js'),K=require('./kamar.js');
const {W,H,TAU,cl,lerp,ease,sine,sm,mixc,rgb,ROSE,pr,poly,wall,floorY,glow,at,st,rrct,disc,HEART,sR,gl,win,blinkK,hh,mkc,clear,blurTo,bloom,hero3,bubble,ponsel,kucing,debu,drops,tear,vig,capGelap,lp,mixP,STAND,me6,teko,sosokKaca,lay}=L;
const {meja}=require('./meja.js'),{riak,tirai}=require('./adegan1.js');
const [MC,mg]=lay(W,H),[BG,bgx]=lay(W,H),[RC,rg]=lay(W,H);
const PW=930,PR=1.86; // phone when it fills the frame
const TX=-.52,TZ=-.05; // where the phone lands on the table
// ---------- standing at the table ----------
function camB(t){const u=sine((t-15.2)/2.4),z=ease((t-17.75)/.95),b=ease((t-19.1)/.45);const k=z*(1-b);
  return hh(mkc(lerp(lerp(.14,-.04,u),.1,k),lerp(1.36,1.13,k),lerp(lerp(-2.2,-2.02,u),-1.72,k)+.12*b,lerp(lerp(930,905,u),1120,k),1500),t)}
const GX=.07,GH=.35,GW=.2;
function poseB(t){const P=JSON.parse(JSON.stringify(STAND)),br=.007*Math.sin(t*1.7),p=win(t,18.12,19.02,.28),up=sm((t-17.35)/.5),dr=win(t,19.28,20.6,.3),lo=.05*(1-dr);
  P.neck=[0,-1.45-br+.02];P.head=[.012+.02*p,-1.675-br+lo+.01*Math.sin(t*1.1)];P.ht=.12*(1-dr)+.03*Math.sin(t*.9)-.12*dr;P.ex=.035*p-.012*(1-p);
  let r=[[.19,-1.12],[.2,-.84]];r=lp(r,[[.33,-1.2],[.36,-1.12+.01*Math.sin(t*5)]],up*(1-sm((t-19.0)/.25)));P.ra=r;
  let l=[[-.19,-1.12],[-.2,-.84]];l=lp(l,[[-.22,-1.08],[-.05,-.9]],win(t,17.6,19.12,.3));l=lp(l,[[-.27,-1.2],[-.055,-1.45]],dr);P.la=l;P.lf=true;return {P,p,up,dr}}
function mejaDepan(g,C,t,pose){const y=.8,z0=-.32,z1=.12;floorY(g,C,-1.5,1.5,y,z0,z1,'#5a62b2');wall(g,C,-1.5,1.5,y-.07,y,z0,'#444c98');wall(g,C,-1.42,-1.34,0,y-.07,z0,'#333a80');wall(g,C,1.34,1.42,0,y-.07,z0,'#333a80');wall(g,C,-1.34,1.34,.0,y-.07,z0+.3,'rgba(12,16,50,.82)');
  floorY(g,C,-1.5,1.5,y+.001,z0,z0+.03,'rgba(190,205,255,.4)');
  // empty plate, spoon, closed cup noodles, note
  at(g,C,-.17,y,-.13,g=>{disc(g,'rgba(12,16,54,.4)',.01,.01,.2,.062);disc(g,'#dfe5ff',0,-.01,.185,.058);disc(g,'#b7c1ee',0,-.014,.135,.04);disc(g,'#cfd7fa',0,-.01,.125,.035);st(g,.014,'#eef1ff',[[.22,.02],[.29,-.03]]);disc(g,'#eef1ff',.215,.02,.024,.013)});
  at(g,C,.62,y,-.08,g=>{g.fillStyle='#c56a86';g.beginPath();g.moveTo(-.1,-.25);g.lineTo(.1,-.25);g.lineTo(.075,0);g.lineTo(-.075,0);g.fill();rrct(g,'#f2d9e2',-.108,-.275,.216,.035,.012);rrct(g,'#f5e6ee',-.08,-.17,.16,.07,.01);g.fillStyle='#ef6f86';g.translate(0,-.137);HEART(g,.025)})}
function adeganMeja(g,t){const C=camB(t),{P,p,up,dr}=poseB(t);clear(bgx);K.kamar(bgx,C,t,{});at(bgx,C,.05,.46,1.0,g=>kucing(g,t));clear(g);blurTo(g,BG,2.2);
  hero3(g,C,0,0,.32,P,t,{mouth:-.55,sad:1,blink:blinkK(t,1),tears:.35*(1-sm((t-18)/.6)),dim:.55-.2*p,rims:[[-.6,-1.5,[130,150,255],.2,.6],[.1,-.95,[150,200,255],.3*p,.5]],shade:[[96,112,220],.08]});
  mejaDepan(g,C,t);const y=.8,z=-.13,q=pr(C,GX,y,z),h=pr(C,0,0,.32),lv=.86*sm((t-18.3)/.82)*(1-.45*sm((t-19.5)/.4)),mem=win(t,18.42,19.02,.24);
  // jug, water stream
  const jx=h.x+P.ra[1][0]*h.s,jy=h.y+P.ra[1][1]*h.s,rot=lerp(0,-1.05,p),spx=q.x+q.s*.0,spy=q.y-GH*q.s*1.36;
  const J=[lerp(q.x+.36*q.s,q.x+.2*q.s,up),lerp(q.y-.18*q.s,q.y-GH*q.s*1.33,sm((t-17.75)/.4)*(1-sm((t-19.05)/.3)))];
  if(p>.55){const a=sm((p-.55)/.3),y1=q.y-GH*q.s*(.06+.78*lv);g.strokeStyle=`rgba(178,212,255,${.9*a})`;g.lineCap='round';g.lineWidth=q.s*.02;g.beginPath();g.moveTo(J[0]-.19*q.s,J[1]+.03*q.s);g.quadraticCurveTo(spx+3,J[1]+.03*q.s,spx+2*Math.sin(t*30),y1);g.stroke();g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=q.s*.006;g.stroke();glow(g,spx,y1,q.s*.16,[190,220,255],.6*a)}
  if(up>.02||t<19.5){teko(g,J[0],J[1],rot,q.s*.92);const hx=J[0]+.13*q.s*Math.cos(rot),hy=J[1]+.17*q.s*Math.sin(rot);if(up>.6){g.strokeStyle='#eef1ff';g.lineWidth=14*L.HK*h.s;g.lineCap='round';g.beginPath();g.moveTo(h.x+P.ra[0][0]*h.s,h.y+P.ra[0][1]*h.s);g.lineTo(hx,hy);g.stroke();disc(g,'#fbfbff',hx,hy,11*L.HK*h.s*1.15)}}
  const gx=lerp(q.x,h.x-.0*h.s,dr),gy=lerp(q.y,h.y+(P.head[1]+.3)*h.s,dr),gs=lerp(q.s,h.s*.98,dr);
  if(mem>0){glow(g,q.x,q.y-GH*q.s*.4,q.s*.62,[255,170,100],.6*mem);glow(g,q.x,q.y,q.s*.8,[255,180,110],.35*mem,q.s*.2)}else glow(g,q.x,q.y-GH*q.s*.4,q.s*.4,[130,170,255],.24*p);
  g.save();g.translate(gx,gy);g.rotate(-.12*dr);sosokKaca(g,0,0,GW*gs,GH*gs,lv,t,mem);g.restore();if(dr>.4){const c=P.la[1];disc(g,'#fff',gx-GW*.42*gs,gy-GH*.4*gs,11*L.HK*h.s*1.1)}
  return C}
// ---------- the phone falls away ----------
function layarHP(t,on){return (g,w,h)=>{const k=PW*(1-.07),kh=PW*PR-PW*.07;g.drawImage(MC,(W-k)/2,Math.max(0,960-kh/2),k,Math.min(H,kh),0,0,w,h)}}
function frame2(t,o){
  if(t<16.45){ // family inside the phone
    clear(mg);meja(mg,t);const e=ease((t-15.12)/1.0),C=camB(Math.max(t,15.0));
    clear(rg);if(t>14.9)adeganMeja(rg,t);else{K.kamar(bgx,hh(mkc(.1,1.36,-2.2,930,1500),t),t,{});rg.drawImage(BG,0,0)}
    blurTo(o,RC,10*(1-e));o.fillStyle=`rgba(8,10,40,${.35*(1-e)})`;o.fillRect(0,0,W,H);
    const q=pr(C,TX,.83,-.1),in_=sine((t-10.6)/4.4),rot=lerp(.012*Math.sin(t*1.2),-.5,e)-.35*Math.sin(Math.PI*e),x=lerp(540+6*Math.sin(t*.9),q.x,e),y=lerp(958+6*Math.sin(t*1.1),q.y-.0*q.s,e)-190*Math.sin(Math.PI*e),w=lerp(PW*lerp(.94,1.03,in_),.2*q.s,e),on=1-.0*e-sm((t-15.75)/.35);
    glow(o,x,y,w*1.15,[255,160,100],.5*Math.max(0,on));o.save();o.translate(x,y);const sq=lerp(1,.42,sm((e-.55)/.45));o.scale(1,sq);ponsel(o,0,0,w,rot,Math.max(0,on),(g,sw,sh)=>layarHP(t)(g,sw,sh),{r:PR});o.restore();
    if(e<.02){ // things that leave the screen: bubble, steam, picture-in-picture
      const a1=sm((t-12.05)/.3)*(1-sm((t-13.7)/.3)),u=sine((t-12)/1.8);bubble(o,lerp(740,700,u),lerp(700,655,u),lerp(.9,1.22,u),a1,'bowl',t);
      const pk=sm((t-11.2)/.4);const px=752,py=1290;o.save();o.translate(px,py+(1-pk)*80);o.globalAlpha=pk;o.fillStyle='rgba(30,10,40,.4)';o.beginPath();o.roundRect(-122,-158,252,336,40);o.fill();o.fillStyle='#fff';o.beginPath();o.roundRect(-126,-168,252,336,40);o.fill();o.beginPath();o.roundRect(-118,-160,236,320,34);o.clip();const k=o.createLinearGradient(0,-160,0,160);k.addColorStop(0,'#2a2f7c');k.addColorStop(1,'#4a3f92');o.fillStyle=k;o.fillRect(-120,-162,240,324);for(let i=0;i<8;i++){const Y=((sR(i,5)*380+t*90*(1+sR(i,6)))%380)-190;st(o,3,'rgba(190,210,255,.35)',[[-105+i*30,Y],[-107+i*30,Y+30]])}
      const nod=win(t,13.75,14.95,.2)*Math.sin((t-13.75)*11),P=JSON.parse(JSON.stringify(STAND));P.head=[.01*Math.sin(t),-1.665+.03*nod];P.ht=.05*Math.sin(t*1.2);P.ra=[[.25,-1.2],[.2,-1.36+.03*Math.sin(t*7)]];P.ra=lp(STAND.ra,P.ra,win(t,13.7,15,.25));o.translate(0,640+8);o.scale(385,385);glow(o,0,-1.5,.8,[200,200,255],.5);me6(o,P,t,{dim:.12,mouth:1,blink:blinkK(t)});o.restore();
      bubble(o,590,1130,.72,sm((t-14.12)/.25)*(1-sm((t-15.0)/.2)),'check',t);
      // steam crossing the bezel, sparks of home leaking into the dark room
      for(let i=0;i<22;i++){const v=(t*.22+sR(i,51))%1,s=i%2?1:-1;glow(o,540+s*(PW*.45+v*120)+20*Math.sin(t+i),lerp(1500,500,sR(i,52))-160*v,8+10*sR(i,53),[255,196,130],.6*Math.sin(Math.PI*v))}
      // thumbs holding the phone, close to the lens
      for(const s of[-1,1]){const X=540+s*(w*.5+14),Y=1500+10*Math.sin(t*1.1+s);const q_=o.createLinearGradient(X+s*60,0,X-s*110,0);q_.addColorStop(0,'#aab4ee');q_.addColorStop(1,'#ffeede');o.strokeStyle=q_;o.lineWidth=84;o.lineCap='round';o.beginPath();o.moveTo(X+s*150,Y+150);o.quadraticCurveTo(X+s*60,Y+30,X-s*22,Y+4*Math.sin(t*2.3));o.stroke()}
      const r0=t-10.62;riak(o,540,940,.18+r0,460);if(r0<.45)glow(o,540,940,1500,[255,196,140],.85*(1-r0/.45))}
    debu(o,t,16,[255,206,150],.5*(1-e));drops(o,t,1,.28);capGelap(o,[14,9,34],.36*(1-e)+.42*e);vig(o,.55);bloom(o,.42);return}
  if(t<20.45){adeganMeja(rg,t);o.drawImage(RC,0,0);const q=pr(camB(t),TX,.83,-.1);if(1){o.save();o.translate(q.x,q.y);o.scale(1,.42);ponsel(o,0,0,.2*q.s,-.5,0,()=>{},{r:PR});o.restore()}
    tirai(o,t,.9*(1-sm((t-19.6)/.3)));
    debu(o,t,22,[170,190,255],.36);drops(o,t,1,.22);capGelap(o,[8,11,38],.46);vig(o,.6);bloom(o,.5)}
  const wv=sm((t-19.72)/.62);if(wv>0){clear(rg);kasur(rg,t);const y0=lerp(H+60,-120,wv);o.save();if(wv<1){o.beginPath();o.moveTo(0,H+10);for(let i=0;i<=30;i++)o.lineTo(i*36,y0+26*Math.sin(i*.42+t*9)+12*Math.sin(i*.9-t*13));o.lineTo(W,H+10);o.clip()}
    o.drawImage(RC,0,0);const a=1-sm((t-20.25)/.45);if(a>0){o.fillStyle=`rgba(84,136,236,${.5*a})`;o.fillRect(0,0,W,H);for(let i=0;i<34;i++){const u=(t*1.3+sR(i,61))%1,x=sR(i,62)*W+14*Math.sin(t*5+i),y=lerp(H,-60,u),r=8+24*sR(i,63);o.strokeStyle=`rgba(230,242,255,${.75*a})`;o.lineWidth=3;o.beginPath();o.arc(x,y,r,0,TAU);o.stroke();disc(o,`rgba(255,255,255,${.7*a})`,x-r*.35,y-r*.35,r*.18)}}o.restore();
    if(wv<1){o.strokeStyle='rgba(232,244,255,.9)';o.lineWidth=9;o.beginPath();for(let i=0;i<=30;i++)o.lineTo(i*36,y0+26*Math.sin(i*.42+t*9)+12*Math.sin(i*.9-t*13));o.stroke()}}
  const s=ease((t-21.72)/.6);if(s>0)selimutLayar(o,t,s)}
// ---------- in bed ----------
const REBAH={hip:[-.3,-.62],neck:[-.95,-.68],head:[-1.2,-.76],ht:-1.05,ex:.0,ll:[[.05,-.7],[.45,-.6]],rl:[[.1,-.72],[.5,-.62]],la:[[-.8,-.55],[-.62,-.6]],ra:[[-.82,-.84],[-.6,-.8]]};
function kasur(g,t){const u=sine((t-19.7)/2.9),C=hh(mkc(lerp(-.78,-.9,u),lerp(1.32,1.22,u),lerp(-1.62,-1.36,u),lerp(850,880,u),1500),t),X=.02,Z=.78,Y=-.12,k=ease((t-20.62)/.62),sv=(.004*Math.sin(t*33)+.003*Math.sin(t*21))*sm((t-20.4)/.3);
  K.kamar(g,C,t,{});at(g,C,.2,.46,.95,g=>kucing(g,t));
  // rain shadows slide over wall and bed
  g.save();g.globalCompositeOperation='multiply';for(let i=0;i<16;i++){const x=sR(i,41)*W,y=((sR(i,42)*2200+t*70*(1+sR(i,43)))%2200)-150,l=150+190*sR(i,44);g.fillStyle='rgba(120,128,210,.3)';g.beginPath();g.ellipse(x,y,7+6*sR(i,45),l*.5,.05,0,TAU);g.fill()}g.restore();
  const P=JSON.parse(JSON.stringify(REBAH)),br=.008*Math.sin(t*1.8);P.neck[1]-=br;P.neck[0]+=sv;P.head[0]+=sv;P.head[1]-=br;
  const top=lerp(-.28,-.86,k);P.ra=[[lerp(-.72,-.98,k),-.9],[top-.02,-.86-.06*Math.sin(Math.PI*k)]];P.la=[[-.8,-.6],[top-.02,-.72]];P.nf=1;
  hero3(g,C,X,Y,Z,P,t,{mouth:-.8,sad:1,blink:blinkK(t,2),tears:.9,dim:.6,aura:.24,rims:[[-.7,-1.4,[140,160,255],.25,.7]],shade:[[96,112,220],.06]});
  at(g,C,X,Y,Z-.02,g=>{ // blanket
    const E=.95,w=(x,s)=>.012*Math.sin(x*9+t*1.7+s);g.fillStyle='rgba(10,14,50,.35)';g.fillRect(top+.02,-.6,E-top,.05);const q=g.createLinearGradient(0,-1,0,-.2);q.addColorStop(0,'#8f86d8');q.addColorStop(.5,'#6a66bc');q.addColorStop(1,'#464494');g.fillStyle=q;const pth=()=>{g.beginPath();g.moveTo(top,-.9-br);g.bezierCurveTo(top+.18,-.99-br*2,top+.5,-.93-br,-.05,-.86);g.bezierCurveTo(.2,-.98,.4,-.9,.62,-.82);g.quadraticCurveTo(.85,-.76,E,-.6);for(let i=0;i<=10;i++){const x=lerp(E,top-.03,i/10);g.lineTo(x,-.2+w(x,1)+.03*(i%2))}g.quadraticCurveTo(top-.05+w(0,2),-.5,top,-.9-br);g.closePath()};pth();g.fill();
    g.save();pth();g.clip();for(let i=0;i<13;i++)for(let j=0;j<5;j++){const x=top+.06+i*.145,y=-.95+j*.15+.03*Math.sin(x*5);rrct(g,(i+j)%3?'rgba(40,40,110,.42)':'rgba(255,190,200,.2)',x,y,.085,.09,.012)}g.restore();
    g.strokeStyle='rgba(38,36,96,.5)';g.lineWidth=.014;for(let i=0;i<5;i++){const x=top+.12+i*.25;g.beginPath();g.moveTo(x,-.88);g.quadraticCurveTo(x+.09,-.62,x-.02,-.3);g.stroke()}
    rrct(g,'#a59ce8',top-.03,-.92-br,.07,.5,.035);for(const y of[-.86,-.72])disc(g,'#fbfbff',top+.01,y-.02,11*L.HK,11*L.HK)});
  if(1){const p=pr(C,X-1.1,Y+.66,Z-.05);for(let i=0;i<2;i++){const v=((t-20.4)*.55+i*.5)%1;if(t>20.4){g.save();g.translate(p.x-.02*p.s,p.y-.02*p.s);g.scale(p.s,p.s);tear(g,-.02+.03*i,lerp(-.02,.12,v*v),.8*(1-v),.6);g.restore()}}}
  debu(g,t,20,[170,190,255],.4);drops(g,t,2,.12);capGelap(g,[8,11,38],.44);vig(g,.62);bloom(g,.5)}
// quilt sweeps over the lens; its squares are the windows of the next scene
function kotakSelimut(g,x0,y0,lit,t,dy=0){const px=135,py=160;for(let j=-1;j<14;j++)for(let i=0;i<8;i++){const x=i*px+27,y=j*py+30+dy;if(y>H||y<y0-60)continue;const k=cl(lit*2.2-sR(i,j+90)*1.2),on=sR(i+3,j+70)<.52,c=[[255,200,140],[255,160,160],[170,196,255]][Math.floor(sR(i,j+60)*3)];g.fillStyle=(i+j)%3?'rgba(30,30,92,.62)':rgb([120,86,160],.5);g.beginPath();g.roundRect(x,y,81,100,lerp(14,3,lit));g.fill();if(on&&k>0){g.fillStyle=rgb(c,.9*k);g.fill();glow(g,x+40,y+50,120,c,.24*k)}}}
function selimutLayar(g,t,s){const y0=lerp(H+140,-190,s),q=g.createLinearGradient(0,y0,0,y0+1500);q.addColorStop(0,'#5a56ac');q.addColorStop(.25,'#3a3a88');q.addColorStop(1,'#262a6a');g.save();g.beginPath();g.moveTo(0,H+5);for(let i=0;i<=24;i++)g.lineTo(i*45,y0+34*Math.sin(i*.5+t*5)*(1-s*.7)+90*Math.sin(Math.PI*i/24)*(1-s));g.lineTo(W,H+5);g.closePath();g.shadowColor='rgba(4,6,26,.8)';g.shadowBlur=60;g.fillStyle=q;g.fill();g.shadowBlur=0;g.clip();const w=1-s;for(let i=0;i<6;i++){g.strokeStyle=`rgba(18,18,70,${.45*w})`;g.lineWidth=26;g.beginPath();g.moveTo(90+i*190,y0);g.quadraticCurveTo(150+i*190+40*Math.sin(t*4+i),y0+500,70+i*190,H);g.stroke()}kotakSelimut(g,0,y0,0,t,lerp(300,0,s));g.restore();if(s<1){g.strokeStyle='rgba(200,196,255,.75)';g.lineWidth=16;g.beginPath();for(let i=0;i<=24;i++)g.lineTo(i*45,y0+34*Math.sin(i*.5+t*5)*(1-s*.7)+90*Math.sin(Math.PI*i/24)*(1-s));g.stroke()}}
module.exports={frame2,kotakSelimut};
