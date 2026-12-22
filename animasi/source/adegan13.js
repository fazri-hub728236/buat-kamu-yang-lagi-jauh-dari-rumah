// Scenes 13 (133.6-141.0) and 14 (141.0-151.0): the little room becomes a home; a slow hug; end card.
const L=require('./pustaka.js'),K=require('./kamar.js'),D=require('./dunia.js');
const {W,H,TAU,cl,lerp,ease,sine,sm,mixc,rgb,ROSE,pr,poly,wall,floor,glow,at,st,rrct,disc,HEART,sR,win,blinkK,hh,mkc,clear,blurTo,bloom,hero3,kucing,debu,vig,lp,STAND,lay}=L;
const {cp,LG,mh,FOTO,kertas,awan,bukit,rumput,langit,burung,hangat}=D;
const {tanaman}=require('./cahaya.js'),{lampuMeja}=require('./adegan11.js'),{pagi}=require('./adegan12.js');
const [XC,xg]=lay(W,H),[YC,yg]=lay(W,H),[FT,fg_]=lay(W,H),[AK,ag]=lay(W,H);let adaFoto=0;
const TALI=138.3,HX=-.08,HZ=.1,DET=[143.2,144.4,145.6];
const FX=.24,FY=1.5,FW=.33,FH=FW*16/9; // framed picture on the back wall
// one camera for both scenes, so the character never jumps
function kam(t){const a=ease((t-133.62)/1.15),b=sine((t-134.6)/6),c=ease((t-140.3)/1.7),d=ease((t-145.4)/2.2);let x=lerp(lerp(.2,-.12,b),HX,c),y=1.35,z=lerp(lerp(-3.0,-2.55,b),-1.85,c),hy=985;z=lerp(z,-4.0,d);hy=lerp(hy,1330,d);if(a<1){const D0=1500*FW/W,D1=1.58-z,Dn=Math.exp(lerp(Math.log(D0),Math.log(D1),a)),q=(Dn-D0)/(D1-D0);z=1.58-Dn;x=lerp(FX,x,q);y=lerp(FY,y,q);hy=lerp(960,hy,q)}return hh(mkc(x,y,z,hy,1500),t,.7*a)}
// lamps: x,y,z,time,size
const LP=[[.28,2.28,.35,TALI,.8]];for(let i=0;i<15;i++){const u=i/14;LP.push([lerp(-1.8,1.8,u),2.42-.22*Math.abs(Math.sin(u*Math.PI*3)),.75,TALI+.35+.1*i,.5])}LP.push([-.92,1.06,.28,139.0,.8],[.88,1.02,.36,139.35,.8],[-.56,.14,.36,139.7,.6],[.46,.14,.34,139.95,.6]);
const nyala=(l,t)=>{const k=cl((t-l[3])/.16);return k<=0?0:k<1?k*(.6+.4*Math.sin(k*20)):1+.35*Math.exp(-(t-l[3])*6)};
const rumahku=t=>LP.reduce((a,l)=>a+Math.min(1,nyala(l,t))*l[4],0)/LP.reduce((a,l)=>a+l[4],0);
function kamarKu(g,t,C){const w=sm(rumahku(t)*1.1);K.kamar(g,C,t,{warm:.15+.85*w,wx:.2,wy:1.9,wz:.3,noLaundry:1});
  g.save();g.globalCompositeOperation='soft-light';g.fillStyle=`rgba(255,150,86,${.25+.6*w})`;g.fillRect(0,0,W,H);g.globalCompositeOperation='lighter';g.fillStyle=`rgba(120,54,40,${.12*w})`;g.fillRect(0,0,W,H);g.restore();
  const c=(a,b)=>rgb(mh(a,b,.25+.75*w));
  // rug, bed cover, cushions
  floor(g,C,-1.1,.95,-.75,.45,c('#4a3a78','#c4626c'));floor(g,C,-1.0,.85,-.65,.35,c('#5a4a88','#e08a74'));floor(g,C,-.88,.73,-.53,.23,c('#4a3a78','#d0707a'));
  if(C.z<.3){poly(g,C,[[-1.0,.475,.5],[.38,.475,.5],[.38,.475,1.5],[-1.0,.475,1.5]],c('#6a4a80','#f0a07c'));wall(g,C,-1.0,.38,.22,.475,.5,c('#5a3f74','#d8806c'));for(let i=0;i<6;i++)wall(g,C,-.95+i*.23,-.86+i*.23,.24,.45,.495,c('#7a5a90','#ffc99a'));at(g,C,-.62,.47,.95,g=>kucing(g,t,w>.5?'#e0a87e':'#9a8ab0',w>.5?'#b0706a':'#6a5a90'));at(g,C,-1.32,.48,.8,g=>{rrct(g,c('#7a5a90','#ff9a8a'),-.2,-.3,.4,.3,.09);g.save();g.translate(0,-.14);g.fillStyle=c('#a08ab8','#fff0d8');HEART(g,.055);g.restore()})}
  // framed picture: the homecoming
  const p=pr(C,FX-FW/2,FY+FH/2,1.57),q=pr(C,FX+FW/2,FY-FH/2,1.57),b=.025*p.s;rrct(g,'rgba(20,8,40,.4)',p.x-b+.02*p.s,p.y-b+.03*p.s,q.x-p.x+2*b,q.y-p.y+2*b,b*.4);rrct(g,c('#8a6a78','#e8b07a'),p.x-b,p.y-b,q.x-p.x+2*b,q.y-p.y+2*b,b*.4);if(!adaFoto){pagi(fg_,133.6,{});clear(ag);ag.drawImage(FT,0,0);bloom(ag,.22);adaFoto=1}g.drawImage(FT,p.x,p.y,q.x-p.x,q.y-p.y);g.fillStyle=`rgba(30,20,70,${.28*(1-w)*sm((t-134)/.8)})`;g.fillRect(p.x,p.y,q.x-p.x,q.y-p.y);{const v=((t-134)*.35)%1.6;g.save();g.beginPath();g.rect(p.x,p.y,q.x-p.x,q.y-p.y);g.clip();const x=lerp(p.x-200,q.x+200,v);g.fillStyle='rgba(255,255,255,.13)';g.beginPath();g.moveTo(x,p.y);g.lineTo(x+60,p.y);g.lineTo(x-40,q.y);g.lineTo(x-100,q.y);g.fill();g.restore()}
  glow(g,(p.x+q.x)/2,(p.y+q.y)/2,(q.x-p.x)*1.6,[255,190,130],.2+.15*w);
  if(C.z<-.2){// photos on a string, bunting
  for(let i=0;i<7;i++){const u=(i+.5)/7,X=lerp(-1.75,.62,u),Y=2.42-.1*Math.sin(Math.PI*u),r=pr(C,X,Y-.13,1.3);kertas(g,r.x,r.y,r.s*.2,.07*Math.sin(t*1.2+i),1,i,1,.08);const s=pr(C,X,Y,1.3);disc(g,'#ffd08a',s.x,s.y,s.s*.014)}
  at(g,C,-.96,0,.3,g=>{rrct(g,c('#5a3f64','#b06a5e'),-.24,-.66,.46,.66,.03);rrct(g,c('#6a4f78','#d08a70'),-.27,-.7,.52,.06,.02);for(const y of[-.54,-.28])rrct(g,c('#4a3358','#935054'),-.2,y,.38,.2,.02)});at(g,C,-.92,.7,.28,g=>lampuMeja(g,t,Math.min(1,nyala(LP[16],t))));
  at(g,C,.88,0,.36,g=>{rrct(g,c('#5a3f64','#b06a5e'),-.2,-.66,.42,.66,.03);for(const y of[-.58,-.29]){rrct(g,c('#3a2a50','#7a4450'),-.17,y,.36,.24,.01);for(let i=0;i<4;i++)rrct(g,['#e0788a','#ffc080','#7aa090','#c08ac0','#ffe0b0'][(i+Math.round(y*7)+9)%5],-.15+i*.08,y+.05,.06,.19,.005)}});at(g,C,.88,.66,.36,g=>lampuMeja(g,t,Math.min(1,nyala(LP[17],t))));
  at(g,C,-1.0,0,-.12,g=>tanaman(g,t,1.05,'#d88a74'));at(g,C,1.04,0,-.05,g=>tanaman(g,t+2,.85,'#8a9ac0'));at(g,C,1.75,1.02,.55,g=>tanaman(g,t+1,.45));at(g,C,-1.78,1.62,.9,g=>{tanaman(g,t+3,.5);});
  // floor lanterns, candle, tea
  for(const[i,x,z]of[[18,-.56,.36],[19,.46,.34]])at(g,C,x,0,z,g=>{const k=Math.min(1,nyala(LP[i],t));rrct(g,'#6a3f50',-.1,-.3,.2,.3,.03);rrct(g,rgb(mh('#4a3a60','#ffdf9a',k)),-.075,-.26,.15,.2,.02);disc(g,rgb(mh('#5a4a70','#fff8dc',k)),0,-.13,.03,.05+.008*Math.sin(t*13+i))});
  }
  // string lights and pull cord
  g.strokeStyle=c('#5a4a80','#a8685e');g.lineWidth=4;g.beginPath();for(let i=0;i<=60;i++){const u=i/60,r=pr(C,lerp(-1.8,1.8,u),2.45-.22*Math.abs(Math.sin(u*Math.PI*3)),.75);if(r.D>.3)g.lineTo(r.x,r.y)}g.stroke();
  LP.forEach((l,i)=>{const r=pr(C,l[0],l[1]+(i>15&&i<18?.02:0),l[2]);if(r.D<.4)return;const k=nyala(l,t),m=Math.min(1,k);if(i<16)disc(g,rgb(mh('#4a4070','#fff2c4',m)),r.x,r.y,r.s*(i?.026:.055),r.s*(i?.034:.065));if(k>0){const f=.93+.07*Math.sin(t*5+i*2);glow(g,r.x,r.y,r.s*1.15*l[4]*f,[255,176,100],.24*k);glow(g,r.x,r.y,r.s*.3*l[4],[255,236,190],.4*k)}});
  {const r=pr(C,LP[0][0],2.75,.35),s=pr(C,LP[0][0],2.33,.35);if(r.D>.4)st(g,5,c('#5a4a80','#a8685e'),[[r.x,r.y],[s.x,s.y]])}return w}
const tarik=t=>win(t,137.95,138.45,.35);
function tokoh(g,t,C,w,lepas){const P=cp(STAND),br=.009*Math.sin(t*1.7),lk=win(t,134.6,136.6,.5),hd=win(t,136.5,137.9,.4),pl=tarik(t),yank=win(t,138.2,138.34,.09),won=win(t,138.7,141.1,.6),pk=ease((t-141.55)/.95);let be=0;for(const d of DET){const v=t-d;if(v>0)be+=Math.exp(-v*4)*Math.sin(Math.min(1,v/.12)*Math.PI/2)}
  P.neck[1]-=br+.012*sm((t-141.0)/.6)*(1-pk);P.head[1]-=br*1.35;P.ht=-.1*lk+.06*Math.sin(t*1.2)*won-.07*pl+(.13+.035*Math.sin(t*1.3))*pk;P.ex=.06*lk+.05*Math.sin(t*1.5)*won*(1-pk)+.03*pl+.012*pk;P.head[0]+=.02*pk;P.head[1]+=.035*pk;
  P.ra=lp(P.ra,[[.28,-1.28],[.32,-1.52]],lk*.0);P.la=lp(P.la,[[-.25,-1.13],[-.02,-1.2]],Math.max(hd,lk*.9));P.ra=lp(P.ra,[[.3,-1.42],[.35,-1.78+.09*yank]],pl);P.ra=lp(P.ra,[[.27,-1.16],[.1,-1.05]],won*(1-pk)*.0);P.lf=1;
  // arms fold slowly around itself: hands land on the opposite shoulders
  const sq=.012*Math.sin(t*1.7)+.02*be;P.ra=lp(P.ra,[[.265,-1.1-sq*.4],[-.175+sq,-1.21]],pk);P.la=lp(P.la,[[-.265,-1.07-sq*.4],[.175-sq,-1.17]],pk);
  const r=pr(C,HX,0,HZ);disc(g,`rgba(40,14,50,${.4})`,r.x,r.y,r.s*.33,r.s*.05);
  if(pl>0){const a=pr(C,LP[0][0],2.28,.3),b=pr(C,HX+P.ra[1][0],-P.ra[1][1],HZ);st(g,4,'#ffd9a8',[[a.x,a.y],[b.x,b.y]])}
  hero3(g,C,HX,0,HZ,P,t,{mouth:lerp(.35,1,sm((t-138.5)/.9))-.25*pk,blink:pk>.3?.35+.65*blinkK(t):blinkK(t),dim:lerp(.25,0,w),hs:1+.28*be,aura:.16+.2*be+.1*pk,rims:[[.5,-1.9,[255,206,140],.45*w,.75],[-.7,-1.4,[255,176,130],.3*w,.8]],shade:[mixc([110,100,200],[255,160,120],w),.06]});if(pk>.45){const q=sm((pk-.45)/.5);at(g,C,HX,0,HZ,g=>{g.lineJoin='round';for(const A of[P.la,P.ra]){g.globalAlpha=.5*q;st(g,.054,'#c79ac4',[[A[0][0],A[0][1]+.008],[A[1][0],A[1][1]+.008]]);g.globalAlpha=q;st(g,.037,'#fffafd',A);disc(g,`rgba(199,154,196,.6)`,A[1][0],A[1][1]+.004,.038);disc(g,'#ffffff',...A[1],.031)}})}return {be,pk,r}}
// ---------- 14: dawn, petals, end card ----------
function subuh(g,t,C){const hz=C.hy+40,k=sm((t-141)/5);langit(g,hz,[mh('#6a3f7e','#7a5a9c',k),mh('#c4668a','#e88a98',k),mh('#ff9f84','#ffb894',k),mh('#ffd79c','#ffeab8',k)]);const sy=hz-lerp(20,170,k);glow(g,540,sy,1150,[255,200,130],.4,800);disc(g,'#fff3cc',540,sy,lerp(120,150,k));g.save();g.globalCompositeOperation='lighter';g.translate(540,sy);for(let i=0;i<16;i++){const a=i*TAU/16+t*.05,q=g.createRadialGradient(0,0,110,0,0,1500);q.addColorStop(0,'rgba(255,230,170,.12)');q.addColorStop(1,'rgba(255,210,150,0)');g.fillStyle=q;g.beginPath();g.moveTo(0,0);g.lineTo(1500*Math.cos(a),1500*Math.sin(a));g.lineTo(1500*Math.cos(a+.18),1500*Math.sin(a+.18));g.fill()}g.restore();
  awan(g,t*1.4,hz,[255,222,204],.42,14,9,860,12);bukit(g,hz+4,t*7,'#d98a8c',210,2,.8);bukit(g,hz+8,t*12,'#c07484',130,5,1.4);
  // the little house, lit, on the hill
  const q=pr(C,1.9,0,9);g.save();g.translate(q.x-170,hz-40);g.scale(1.1,1.1);g.fillStyle='#a85a6a';g.fillRect(-52,-54,104,60);g.fillStyle='#8a4460';g.beginPath();g.moveTo(-70,-50);g.lineTo(0,-104);g.lineTo(70,-50);g.fill();for(const x of[-34,14])rrct(g,'#ffeaa8',x,-36,20,20,2);g.restore();glow(g,q.x-170,hz-60,130,[255,226,150],.5+.1*Math.sin(t*3));for(let i=0;i<4;i++){const v=(t*.22+i/4)%1;disc(g,`rgba(255,240,230,${.35*(1-v)})`,q.x-140+30*Math.sin(v*4),hz-150-120*v,10+26*v)}
  g.fillStyle=LG(g,0,hz,0,H,[[0,'#e8a07e'],[.4,'#b8687a'],[1,'#6e3c68']]);g.fillRect(0,hz,W,H);rumput(g,C,t,3.4,'#c08070',46,.3,2);rumput(g,C,t,1.4,'#a86a70',46,.3,4);for(let i=0;i<34;i++){const X=-3+6*sR(i,1),Z=.6+3.4*sR(i,2);at(g,C,X,0,Z,g=>{const h=.16+.16*sR(i,3),b=.03*Math.sin(t*1.6+X*2);st(g,.012,'#8a7a5c',[[0,0],[b,-h]]);for(let q=0;q<5;q++){const a=q*TAU/5;disc(g,['#ffd0dc','#fff2e0','#ffb0c0'][i%3],b+.03*Math.cos(a),-h+.03*Math.sin(a),.024)}disc(g,'#ffd06a',b,-h,.018)})}
  for(let i=0;i<8;i++){const x=((sR(i,11)*1500+t*70)%1500)-200,y=300+380*sR(i,12)+36*Math.sin(t*1.2+i);burung(g,x,y,22+16*sR(i,13),t*.9+i,'#a05a74')}}
function kelopak(g,t,a,near){for(let i=0;i<(near?12:44);i++){const s=near?34+34*sR(i,21):11+13*sR(i,22),up=(near?170:95)*(1+sR(i,23)),y=((sR(i,24)*2200-t*up)%2200+2200)%2200-140,an=t*.5+i*1.7,x=sR(i,25)*W+(near?130:80)*Math.sin(an);if(near&&Math.abs(x-540)<270&&y>560&&y<1500)continue;g.save();g.globalAlpha=a*(near?.8:.95);g.translate(x,y);g.rotate(an*1.4);g.scale(1,.35+.65*Math.abs(Math.sin(t*1.5+i)));disc(g,['#ffc4d4','#ffe4e8','#ff9fba','#ffd9b0'][i%4],0,0,s,s*.56);g.restore()}}
function kartu(g,t){const T='Peluk Pelan';g.save();g.textBaseline='alphabetic';g.font='138px QB';const w=g.measureText(T).width;let x=540-w/2;const br=1+.012*Math.sin(t*1.7);g.translate(540,760);g.scale(br,br);g.translate(-540,-760);const hk=ease((t-146.6)/.7);if(hk>0){g.save();g.globalAlpha=hk;g.translate(540,560-30*(1-hk));glow(g,0,0,190,[255,130,160],.6);const s=1+.08*Math.max(0,Math.sin(t*5.2))**4;g.scale(s,s);g.fillStyle=LG(g,0,-60,0,60,[[0,'#ff9cc2'],[1,'#f4639b']]);HEART(g,58);disc(g,'rgba(255,240,246,.7)',-22,-20,10,7,-.6);g.restore()}
  g.textAlign='left';[...T].forEach((c,i)=>{const k=ease((t-146.75-.055*i)/.7),cw=g.measureText(c).width;if(k>0){g.save();g.globalAlpha=k;g.shadowColor='rgba(150,50,90,.55)';g.shadowBlur=30;g.shadowOffsetY=6;g.fillStyle='#fffaf2';g.fillText(c,x,790+46*(1-k)+3*Math.sin(t*1.8+i*.5));g.restore()}x+=cw});
  const k=ease((t-147.7)/.7);if(k>0){g.globalAlpha=k;g.textAlign='center';g.font='58px QB';g.shadowColor='rgba(150,50,90,.6)';g.shadowBlur=22;g.fillStyle='#fff1dc';g.fillText('@pelukpelan',540,886+24*(1-k))}g.restore()}
function frame13(t,o){const C=kam(t),d=sm((t-140.55)/1.2);let w=1;
  if(d<1){w=kamarKu(o,t,C);if(d>0){clear(xg);xg.drawImage(o.canvas,0,0);clear(o);blurTo(o,XC,30*d)}}
  if(d>0){clear(yg);subuh(yg,t,C);o.save();o.globalAlpha=d;o.drawImage(YC,0,0);o.restore();
    // the lamps turn into floating discs of light
    const fl=1-sm((t-149)/2);o.save();o.globalCompositeOperation='lighter';LP.forEach((l,i)=>{const e=t-140.55,p=pr(C,l[0],l[1],l[2]),x=p.x+60*Math.sin(t*.4+i)*d,y=((p.y+1300*(sR(i,34)-.25)*d-e*16*(1+sR(i,31)))%2100+2100)%2100-100,r=lerp(12,44+62*sR(i,32),d),a=.13*d*fl*cl((2000-y)/200);o.fillStyle=`rgba(255,${200+30*sR(i,33)|0},150,${a})`;o.beginPath();o.arc(x,y,r,0,TAU);o.fill();o.strokeStyle=`rgba(255,240,200,${a*1.2})`;o.lineWidth=3;o.stroke()});o.restore()}
  if(t>134.0){const vis=1;if(d>0)kelopak(o,t,sm((t-142)/1.6),0);
    const q=C.z<-.9?tokoh(o,t,C,w,0):null;
    if(q&&q.pk>0){const hx=q.r.x,hy=q.r.y-1.27*q.r.s;for(const b of DET){const v=(t-b)/1.5;if(v>0&&v<1)for(const[dr,lw,a]of[[0,24,.26],[0,6,.8],[-70,4,.4]]){const r=1300*(1-(1-v)**2)+dr;if(r<4)continue;o.strokeStyle=`rgba(255,236,214,${a*(1-v)})`;o.lineWidth=lw;o.save();o.translate(hx,hy);o.beginPath();o.arc(0,0,r,0,TAU);o.stroke();o.restore()}}
      for(let i=0;i<34;i++){const v=((t-142.2)*.3+sR(i,41))%1;if(t<142.3+2*sR(i,41))continue;const a=sR(i,42)*TAU+v*2,r=70+420*v;const x=hx+Math.cos(a)*r,y=hy+Math.sin(a)*r*.6-520*v;if(i%4)glow(o,x,y,14+10*sR(i,43),[255,232,176],.85*Math.sin(Math.PI*v));else{o.save();o.globalAlpha=.9*Math.sin(Math.PI*v);o.translate(x,y);o.fillStyle='#ff9ab8';HEART(o,15+9*sR(i,44));o.restore()}}}
    if(d>0){kelopak(o,t,sm((t-142.4)/1.6),1);for(let i=0;i<13;i++){const v=(t-146.3-.12*i)/2.2;if(v>0&&v<1)kertas(o,(i*197)%W+90*Math.sin(v*4+i),lerp(H+120,-160,v),62+40*sR(i,51),v*4+i,Math.cos(v*6+i),i%3?i%8:-1,.9,.25)}}}
  if(C.z<-.9&&d<1){// foreground: leaves and hanging lamp edge
    o.save();o.globalAlpha=1-d;o.filter='blur(6px)';at(o,C,-1.05,-.35,-1.35,g=>tanaman(g,t+4,1.0,'#5a3458'));o.restore()}
  debu(o,t,30,[255,226,160],.4+.35*w,0,26);hangat(o,lerp(.34,.16,Math.max(d,0)),mixc([18,14,50],[110,44,70],w));vig(o,lerp(.55,.32,d));
  if(t>146.2){const e=.5*sm((t-146.2)/1);const G=o.createLinearGradient(0,380,0,1060);G.addColorStop(0,'rgba(104,34,88,0)');G.addColorStop(.35,`rgba(104,34,88,${e})`);G.addColorStop(.72,`rgba(120,40,88,${e})`);G.addColorStop(1,'rgba(120,40,88,0)');o.fillStyle=G;o.fillRect(0,380,W,680)}
  if(t>146.5)kartu(o,t);bloom(o,.24);if(t<134.15){const p=pr(C,FX-FW/2,FY+FH/2,1.57),q=pr(C,FX+FW/2,FY-FH/2,1.57);o.save();o.globalAlpha=1-sm((t-133.62)/.5);o.drawImage(AK,p.x,p.y,q.x-p.x,q.y-p.y);o.restore()}const f=sm((t-149.7)/1.15);if(f>0){o.fillStyle=`rgba(24,10,32,${f})`;o.fillRect(0,0,W,H)}}
module.exports={frame13,frame14:frame13};
