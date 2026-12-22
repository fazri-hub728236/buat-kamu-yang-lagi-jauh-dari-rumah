// The small rented room, its front window (street side, z=ZF) and the giant night city around it.
const L=require('./pustaka.js');
const {W,H,TAU,cl,lerp,ease,sine,sm,mixc,rgb,ROSE,ICE,pr,poly,wall,floor,floorY,glow,at,st,rrct,disc,lids,HEART,curtain,sR,gl,win,kucing,jemuran,fig,BAPAK,IBU,ADIK}=L;
const ZB=1.6,HW=1.95,ZF=-3.1,CEIL=2.75;
const glass=Array.from({length:60},(_,i)=>({x:sR(i,5),y:sR(i,6),v:.1+.42*sR(i,7),l:.05+.15*sR(i,8)}));
const neon=t=>{const k=Math.sin(t*2.3)*Math.sin(t*5.1+1);return .8+.2*Math.sin(t*3)-(k>.72?.55:0)};
function kotaJauh(g,C,t,fl){const y0=pr(C,0,-3,40).y,q=g.createLinearGradient(0,y0-1100,0,y0);q.addColorStop(0,rgb(mixc([10,16,48],[120,130,215],fl)));q.addColorStop(1,rgb(mixc([44,42,112],[150,150,225],fl)));g.fillStyle=q;g.fillRect(0,0,W,H);
  for(const[z,col,n,w]of[[46,'#232a70',18,3.2],[32,'#1a2260',15,2.7],[20,'#121a4a',11,2.4]])for(let i=0;i<n;i++){const x=-z*.52+i*w,h=-1.5+sR(i,z)*z*.13+(z===20?0:1.4);wall(g,C,x,x+w*.94,-14,h,z,col);for(let k=0;k<7;k++){if(sR(i*9+k,z)<.4)continue;const X=x+.25+sR(i+k,z+2)*(w-.9),Y=h-.7-sR(i,k+z)*4;wall(g,C,X,X+.36,Y,Y+.46,z-.01,sR(k,i)<.25?'rgba(255,170,150,.42)':'rgba(170,196,255,.34)')}}
  const p=pr(C,-3.6,.6,18);glow(g,p.x,p.y,p.s*3.2,[255,90,170],.4*neon(t));wall(g,C,-4.3,-3.0,.2,1.0,18,rgb([255,130,190],.75*neon(t)));wall(g,C,-4.15,-3.15,.35,.85,17.99,'#2a1f5a');
  for(let i=0;i<5;i++){const X=((i*7-t*2.2)%30+30)%30-15,r=pr(C,X,-2.6,17);glow(g,r.x,r.y,r.s*.5,i%2?[255,210,160]:[255,110,130],.5)}}
function kaca(g,q,t,a=1,n=60){const w=q[1].x-q[0].x,h=q[0].y-q[3].y;g.save();g.lineCap='round';for(let i=0;i<n;i++){const d=glass[i],y=((d.y+d.v*t*(i%3?.6:1))%1.2)-.1,x=d.x+.012*Math.sin(y*22+d.x*40),X=q[3].x+x*w,Y=q[3].y+y*h,s=cl(w/420,.6,2.4);g.strokeStyle=`rgba(190,212,255,${.26*a})`;g.lineWidth=2.4*s;g.beginPath();g.moveTo(X,Y-d.l*h);g.quadraticCurveTo(X+3*s,Y-d.l*h*.5,X,Y);g.stroke();disc(g,`rgba(218,230,255,${.6*a})`,X,Y,3.2*s,4.6*s);disc(g,`rgba(255,255,255,${.8*a})`,X-1*s,Y-1.4*s,1.1*s)}g.restore()}
// o: warm 0..1 (phone light) with o.wx,o.wy,o.wz ; fl lightning ; fan, noLaundry
function kamar(g,C,t,o={}){const fl=o.fl||0,wm=o.warm||0,mc=(a,k=1)=>rgb(mixc(mixc(a,[150,165,240],fl*.5),[120,66,92],wm*.34*k));
  g.fillStyle='#0a0f2c';g.fillRect(0,0,W,H);const ty=pr(C,0,CEIL,ZB).y,by=pr(C,0,0,ZB).y,G=g.createLinearGradient(0,ty,0,by);G.addColorStop(0,mc([14,18,54]));G.addColorStop(.5,mc([28,34,88]));G.addColorStop(1,mc([38,44,104]));
  wall(g,C,-HW,HW,0,CEIL,ZB,G);for(const s of[-1,1])poly(g,C,[[s*HW,0,ZF],[s*HW,0,ZB],[s*HW,CEIL,ZB],[s*HW,CEIL,ZF]],mc(s<0?[20,26,70]:[24,28,76]));floorY(g,C,-HW,HW,CEIL,ZF,ZB,mc([10,14,42]));
  floor(g,C,-HW,HW,ZF,ZB,mc([24,30,78]));for(let x=-1.9;x<1.9;x+=.32)floor(g,C,x,x+.014,ZF,ZB,'rgba(110,125,200,.2)');wall(g,C,-HW,HW,0,.09,ZB-.01,mc([46,56,122]));
  // water stains, crack
  at(g,C,.35,2.35,ZB-.01,g=>{g.fillStyle='rgba(8,12,40,.28)';g.beginPath();g.ellipse(0,0,.42,.16,.2,0,TAU);g.fill();st(g,.01,'rgba(8,12,40,.45)',[[-.1,.1],[-.02,.3],[-.1,.42],[0,.6]])});
  // back window, rainy city
  const wx0=-1.42,wx1=-.22,wy0=1.0,wy1=2.25,q=[[wx0,wy0],[wx1,wy0],[wx1,wy1],[wx0,wy1]].map(([x,y])=>pr(C,x,y,ZB));g.save();g.beginPath();q.forEach((a,i)=>g[i?'lineTo':'moveTo'](a.x,a.y));g.closePath();g.clip();kotaJauh(g,C,t,fl);kaca(g,q,t);g.restore();
  const F=mc([62,74,146]),wm_=(wx0+wx1)/2;wall(g,C,wx0-.06,wx0,wy0-.05,wy1+.06,ZB-.02,F);wall(g,C,wx1,wx1+.06,wy0-.05,wy1+.06,ZB-.02,F);wall(g,C,wx0-.06,wx1+.06,wy1,wy1+.06,ZB-.02,F);wall(g,C,wm_-.02,wm_+.02,wy0,wy1,ZB-.02,F);wall(g,C,wx0-.13,wx1+.13,wy0-.09,wy0,ZB-.1,mc([82,96,172]));
  curtain(g,C,wx0-.24,wx0+.16,wy0-.3,wy1+.14,ZB-.12,t*.8,mixc([86,74,150],[150,80,110],wm*.4),.05);curtain(g,C,wx1+.24,wx1-.12,wy0-.3,wy1+.14,ZB-.12,t*.8+1,mixc([86,74,150],[150,80,110],wm*.4),.05);
  {const p=pr(C,wm_,1.6,ZB);glow(g,p.x,p.y,p.s*1.5,[120,140,255],.2+.5*fl);glow(g,p.x-p.s*.3,p.y+p.s*.1,p.s*1.0,[255,90,170],.14*neon(t))}
  // light shaft with rain shadows on floor
  poly(g,C,[[wx0,wy0,ZB-.1],[wx1,wy0,ZB-.1],[wx1+.9,0,-1],[wx0+.6,0,-1]],`rgba(130,150,255,${.07+.2*fl})`);
  // door with corridor light, jacket on a hook
  wall(g,C,.72,1.62,0,2.1,ZB-.02,mc([58,56,118]));wall(g,C,.78,1.56,0,2.04,ZB-.03,mc([44,42,100]));for(const y of[.22,1.15])wall(g,C,.9,1.44,y,y+.72,ZB-.035,mc([52,50,112]));wall(g,C,.78,1.56,0,.025,ZB-.04,'rgba(255,214,150,.75)');{const p=pr(C,1.17,0,ZB-.1);glow(g,p.x,p.y,p.s*.6,[255,190,120],.28,p.s*.16)}
  at(g,C,.88,1.0,ZB-.05,g=>disc(g,'#c9a06a',0,0,.026));at(g,C,1.17,1.78,ZB-.06,g=>{g.fillStyle='#7a5590';g.beginPath();g.moveTo(-.05,0);g.lineTo(-.17,.12);g.lineTo(-.2+.008*Math.sin(t),.62);g.lineTo(.2+.008*Math.sin(t),.62);g.lineTo(.17,.12);g.lineTo(.05,0);g.fill();st(g,.012,'#5b4078',[[0,.03],[0,.6]])});
  // clock, calendar, family photo
  at(g,C,.24,2.02,ZB-.02,g=>{disc(g,'#5f70c2',0,0,.17);disc(g,'#1c2560',0,0,.145);for(let i=0;i<12;i++)disc(g,'#a9b8f0',.12*Math.sin(i*TAU/12),.12*Math.cos(i*TAU/12),.008);const s=Math.floor(t)+sm((t%1)*7);st(g,.02,'#eef1ff',[[0,0],[-.05,-.055]]);st(g,.013,'#eef1ff',[[0,0],[.03,-.105]]);st(g,.007,'#ff8fb1',[[0,0],[.11*Math.sin(s*TAU/60),-.11*Math.cos(s*TAU/60)]])});
  at(g,C,.24,1.42,ZB-.02,g=>{g.rotate(-.04);rrct(g,'#c98a8c',-.2,-.15,.4,.3,.015);const k=g.createLinearGradient(0,-.13,0,.13);k.addColorStop(0,'#f0b07c');k.addColorStop(1,'#c4687a');g.fillStyle=k;g.fillRect(-.175,-.125,.35,.25);g.save();g.beginPath();g.rect(-.175,-.125,.35,.25);g.clip();g.scale(.15,.15);[[BAPAK,-.55,1],[ADIK,0,.76],[IBU,.55,.95]].forEach(([f,X,h])=>{g.save();g.translate(X,1.0);fig(g,f,{h},0);g.restore()});g.restore()});{const p=pr(C,.24,1.42,ZB);glow(g,p.x,p.y,p.s*.42,[255,170,120],.26)}
  for(const[x,y,a,c]of[[.5,1.72,.08,'#4a5cae'],[.52,1.28,-.07,'#7a5590']])at(g,C,x,y,ZB-.02,g=>{g.rotate(a+.02*Math.sin(t*1.3+x*9));rrct(g,c,-.07,-.09,.14,.18,.01);for(let i=0;i<3;i++)st(g,.007,'rgba(210,220,255,.4)',[[-.045,-.04+i*.04],[.04,-.04+i*.04]])});
  // laundry line
  if(!o.noLaundry)jemuran(g,C,-1.9,1.9,2.52,.95,t);
  // bed
  at(g,C,-1.72,0,1.1,g=>rrct(g,'#3a4590',-.08,-1.0,.14,1.0,.04));poly(g,C,[[-1.72,.46,.52],[.38,.46,.52],[.38,.46,1.5],[-1.72,.46,1.5]],mc([104,116,196]));wall(g,C,-1.72,.38,.26,.46,.52,mc([84,96,176]));wall(g,C,-1.72,.38,.1,.27,.51,mc([48,56,122]));for(const x of[-1.68,.3])wall(g,C,x,x+.05,0,.12,.52,mc([48,56,122]));for(let i=0;i<9;i++)wall(g,C,-1.6+i*.22,-1.585+i*.22,.28,.45,.515,'rgba(40,48,120,.35)');
  at(g,C,-1.3,.46,1.05,g=>{rrct(g,'#c4ccf4',-.34,-.2,.66,.23,.11);rrct(g,'rgba(90,100,180,.35)',-.3,-.03,.58,.06,.03)});
  // shelf by the door: rice cooker, cup noodles, plant
  at(g,C,1.75,0,.9,g=>{rrct(g,'#333c84',-.28,-.86,.5,.86,.02);for(const y of[-.6,-.3])rrct(g,'#232a64',-.24,y,.42,.24,.01);for(let i=0;i<5;i++)rrct(g,['#7a5590','#5a70b8','#a05a8c','#4d5da8','#8d9be0'][i],-.22+i*.075,-.58,.06,.2,.005);rrct(g,'#b9c2f2',-.2,-1.08,.32,.22,.07);rrct(g,'#8d9be0',-.2,-1.11,.32,.06,.03);disc(g,'#ff8fb1',-.04,-.95,.016)});
  // light falling from the phone
  if(wm>0){const p=pr(C,o.wx??0,o.wy??1,o.wz??.3);glow(g,p.x,p.y,p.s*2.1,[255,150,96],.4*wm);glow(g,p.x,p.y,p.s*1.0,[255,178,120],.26*wm)}
  if(fl>0){g.save();g.globalCompositeOperation='lighter';g.fillStyle=`rgba(120,135,230,${.16*fl})`;g.fillRect(0,0,W,H);g.restore()}}
function kipas(g,C,x,z,t){at(g,C,x,0,z,g=>{disc(g,'rgba(5,8,28,.45)',0,0,.24,.05);rrct(g,'#4a57a6',-.17,-.05,.34,.06,.03);st(g,.035,'#6c7ac8',[[0,-.04],[0,-.72]]);const a=.35*Math.sin(t*.7);g.translate(0,-.9);g.scale(1-.16*Math.abs(a),1);disc(g,'rgba(120,140,220,.22)',0,0,.25);for(let i=0;i<4;i++){g.save();g.rotate(t*15+i*TAU/4);disc(g,'rgba(160,176,244,.42)',.11,0,.12,.055,.4);g.restore()}g.strokeStyle='#7f8edb';g.lineWidth=.016;g.beginPath();g.arc(0,0,.26,0,TAU);g.stroke();g.lineWidth=.006;for(let i=0;i<12;i++){g.beginPath();g.moveTo(0,0);g.lineTo(.26*Math.cos(i*TAU/12),.26*Math.sin(i*TAU/12));g.stroke()}disc(g,'#c5cdf6',0,0,.05)})}

// ---------- outside ----------
const PX_=2.9,PY_=3.05,GY=-27.4; // window pitch, street level
const WCOL=[[255,196,130],[255,160,150],[170,196,255],[150,160,245],[255,214,160],[196,160,255]];
function jendelaGrid(g,C,b,t,dimAll){const q0=pr(C,b.x0,0,b.z);if(q0.D<1.2)return;const s=q0.s,far_=cl((q0.D-60)/260),gy=b.py,gx=b.px;if(s*gx<2.6)return;const P=[[],[],[],[],[],[],[]];
  const nx=Math.floor((b.x1-b.x0-.6)/gx),ox=(b.x1-b.x0-nx*gx)/2;const yt=Math.min(b.y1-1,C.y+(q0.D*1.5)),ybot=Math.max(b.y0+1.2,C.y-(q0.D*1.5));const j0=Math.max(0,Math.floor((ybot-b.y0-1.2)/gy)),j1=Math.floor((yt-b.y0-1.2)/gy);
  for(let j=j0;j<j1;j++)for(let i=0;i<nx;i++){const X=b.x0+ox+i*gx+gx*.2,Y=b.y0+1.2+j*gy;if(b.own&&X<1.4&&X+gx*.6>-1.4&&Y<2.7&&Y+gy*.6>-.35)continue;const p=pr(C,X,Y+gy*.55,b.z),q=pr(C,X+gx*.6,Y,b.z);if(q.x<0||p.x>W||q.y<0||p.y>H)continue;
    const r=sR(i*7.3+b.id,j*3.1+b.id),flk=sR(i+b.id*3,j)>.985&&Math.sin(t*9+i)>.2,k=r<b.lit&&!flk?Math.floor(sR(i+j*5,b.id)*6):6;P[k].push([p.x,p.y,q.x-p.x,q.y-p.y])}
  P.forEach((L_,k)=>{if(!L_.length)return;g.fillStyle=k===6?'rgba(9,13,42,.5)':rgb(mixc(WCOL[k],[60,70,150],.18+far_*.3),(.82-.25*far_)*(1-.6*(dimAll||0)));g.beginPath();for(const r of L_)g.rect(...r);g.fill();if(k<6&&s*gx>40){g.fillStyle='rgba(20,22,62,.6)';for(const r of L_)g.fillRect(r[0]+r[2]*.48,r[1],r[2]*.05,r[3])}})}
let id=1;const G_=[];const add=(x0,x1,z,y1,lit=.42,px=2.4,py=2.7,o={})=>G_.push({x0,x1,z,y0:GY,y1,lit,px,py,id:id++*1.37,d:14,col:mixc([24,30,82],[44,42,104],sR(id,31)),...o});
// skyline behind, neighbours beside, towers in front that the camera flies past
for(let k=0;k<4;k++)for(let i=0;i<16;i++){const z=[26,60,110,190][k],w=[11,16,24,34][k],x=(i-8)*w*1.02+sR(i,k+40)*4;if(k===0&&Math.abs(x+w/2)<17)continue;add(x,x+w*.94,z,GY+[52,82,112,150][k]*(.55+.65*sR(i,k+50)),.36,2.8+k*1.1,3.1+k*1.1)}
add(-28.5,-14.6,-3.6,20,.4,2.4,2.8);add(14.7,29,-2.2,28,.4,2.6,2.9);add(-47,-29.5,-9,34,.36);add(30.2,49,-11,12,.4);add(-68,-49,-14,18,.4);add(51,72,-16,42,.36);
add(-54,-31,-46,-2,.42,2.2,2.5);add(33,58,-50,5,.42,2.2,2.5);add(-62,-39,-84,8,.4,2,2.3);add(44,70,-90,-4,.4,2,2.3);
for(let k=0;k<5;k++)for(let i=0;i<11;i++){const w=15+k*.6,x=(i-5.5)*w*1.08+(sR(i,k+61)-.5)*4;add(x,x+w*.82,-44-k*23+3*sR(i,k+63),GY+4+(9-k*.9)*sR(i,k+62),.5,1.9,2.2,{d:9})}
const OWN={x0:-14,x1:14,z:ZF,y0:GY,y1:42,lit:.34,px:PX_,py:PY_,id:9.1,own:1,d:16,col:[34,36,94]};G_.push(OWN);G_.sort((a,b)=>b.z-a.z);
function gedung(g,C,b,t,dim){const D=b.z-C.z;if(D<.6)return;const p=pr(C,b.x0,b.y1,b.z),q=pr(C,b.x1,b.y1,b.z);
  const near=b.z<-20?cl((D-9)/16):1;if(near<=0)return;g.save();g.globalAlpha*=near;
  const fog=cl((D-40)/330)*.72,c=mixc(b.col,[58,52,128],fog),side=mixc(c,[8,12,40],.42);
  if(C.x<b.x0)poly(g,C,[[b.x0,b.y0,b.z],[b.x0,b.y0,b.z+b.d],[b.x0,b.y1,b.z+b.d],[b.x0,b.y1,b.z]],rgb(side));if(C.x>b.x1)poly(g,C,[[b.x1,b.y0,b.z],[b.x1,b.y0,b.z+b.d],[b.x1,b.y1,b.z+b.d],[b.x1,b.y1,b.z]],rgb(side));
  if(b.own){const o=[-1.05,1.05,-.02,2.35],c1=rgb(c);wall(g,C,b.x0,o[0],b.y0,b.y1,b.z,c1);wall(g,C,o[1],b.x1,b.y0,b.y1,b.z,c1);wall(g,C,o[0]-.004,o[1]+.004,b.y0,o[2],b.z,c1);wall(g,C,o[0]-.004,o[1]+.004,o[3],b.y1,b.z,c1)}
  else wall(g,C,b.x0,b.x1,b.y0,b.y1,b.z,rgb(c));
  wall(g,C,b.x0-.2,b.x1+.2,b.y1,b.y1+.7,b.z-.1,rgb(mixc(c,[150,160,240],.22)));
  if(!b.own&&sR(b.id,3)>.45){const X=lerp(b.x0,b.x1,.3+.4*sR(b.id,4)),r=pr(C,X,b.y1+6,b.z);wall(g,C,X-.1,X+.1,b.y1,b.y1+6,b.z,rgb(c));glow(g,r.x,r.y,Math.max(9,r.s*1.6),[255,80,110],.8*(.5+.5*Math.sin(t*3+b.id)))}
  jendelaGrid(g,C,b,t,dim);g.restore()}
function detailFasad(g,C,t){ // close details around our window
  const D=ZF-C.z;if(D<.3||D>40)return;const a=cl((40-D)/20);g.save();g.globalAlpha*=a;
  for(let y=-12;y<=15;y+=PY_)wall(g,C,-14,14,y-.42,y-.3,ZF-.05,'rgba(120,130,210,.22)');
  // window frame, sill, awning
  const f='#6674c8';for(const r of[[-1.13,-1.05,-.05,2.43],[1.05,1.13,-.05,2.43],[-1.13,1.13,2.35,2.43],[.5,.55,0,2.35]])wall(g,C,...r,ZF-.02,f);floorY(g,C,-1.75,1.75,-.05,ZF-.75,ZF,'#4a56a8');wall(g,C,-1.75,1.75,-.3,-.05,ZF-.75,'#5b68bd');
  for(let i=0;i<9;i++)poly(g,C,[[-1.3+i*.29,2.78,ZF],[-1.3+(i+1)*.29,2.78,ZF],[-1.3+(i+1)*.29,2.5,ZF-.55],[-1.3+i*.29,2.5,ZF-.55]],i%2?'#8a5a90':'#525fb4');
  for(const[x,c]of[[-.92,'#5f9a9a'],[-.68,'#78a88e'],[.82,'#6f8fc0'],[1.35,'#78a88e']])at(g,C,x,-.05,ZF-.45,g=>{rrct(g,'#a05a7c',-.09,-.15,.18,.15,.03);for(let i=0;i<5;i++){const q=-Math.PI/2+(i-2)*.42+.07*Math.sin(t*1.7+i+x);st(g,.022,c,[[0,-.14],[.13*Math.cos(q),-.14+.17*Math.sin(q)]])}});
  // AC unit with a turning fan, pipe, neighbours' laundry, neon sign
  at(g,C,1.95,.3,ZF-.2,g=>{rrct(g,'#8290d6',-.45,-.62,.9,.62,.05);disc(g,'#38428e',-.1,-.31,.24);for(let i=0;i<3;i++){g.save();g.translate(-.1,-.31);g.rotate(t*11+i*2.1);disc(g,'#6a78c4',.1,0,.11,.05);g.restore()}for(let i=0;i<4;i++)st(g,.02,'#5a68b4',[[.22,-.5+i*.12],[.38,-.5+i*.12]])});
  wall(g,C,-1.72,-1.6,GY,42,ZF-.1,'#5a66b4');
  {const k=neon(t),p=pr(C,-1.42,1.6,ZF-.8);if(p.D>.3)glow(g,p.x,p.y,p.s*1.9,[255,80,165],.42*k);wall(g,C,-1.62,-1.2,.72,2.36,ZF-.8,'#2b2358');wall(g,C,-1.59,-1.23,.75,2.33,ZF-.81,rgb([90,34,96],.9));at(g,C,-1.41,2.07,ZF-.82,g=>{g.fillStyle=rgb([255,150,200],k);g.scale(.66,.66);HEART(g,.17);for(let i=0;i<3;i++){g.strokeStyle=rgb([255,190,220],k);g.lineWidth=.045;g.beginPath();g.roundRect(-.14,.42+i*.46,.28,.3,.06);g.stroke()}})}
  for(let i=0;i<=12;i++)wall(g,C,-1.72+i*.286,-1.695+i*.286,-.05,.62,ZF-.72,'#7583d4');wall(g,C,-1.76,1.76,.6,.66,ZF-.73,'#8f9ce6');
  for(let i=0;i<9;i++){const u=i/8,p=pr(C,lerp(-1.7,1.7,u),2.42-.5*u*(1-u)+.012*Math.sin(t*1.6+i),ZF-.7),k=.65+.35*Math.sin(t*2+i*1.9);if(p.D<.3)continue;const c=[[255,200,130],[255,140,180],[170,190,255]][i%3];glow(g,p.x,p.y,p.s*.26,c,.6*k);disc(g,rgb(mixc(c,[255,255,255],.5)),p.x,p.y,p.s*.028)}
  g.restore()}
function tanah(g,C){ // wet street far below, drawn before the buildings
  floorY(g,C,-400,400,GY,-160,260,'#141a4c');floorY(g,C,-400,400,GY+.02,-30,-8,'#1d2460');for(let i=0;i<40;i++){const x=(sR(i,81)-.5)*150,z=-34-90*sR(i,82),p=pr(C,x,GY,z);if(p.D>4&&p.s*5<900)glow(g,p.x,p.y,p.s*4.5,[[255,150,120],[150,170,255],[255,110,170]][i%3],.22,p.s*4.5*Math.max(.2,Math.abs(C.s)))}}
function jalan(g,C,t){ // cars and a train on a viaduct
  for(let l=0;l<4;l++)for(let i=0;i<26;i++){const d=l%2?1:-1,x=(((i*9.3+d*t*(9+l)+l*3)%240)+240)%240-120,z=[-11,-15,-23,-27][l],p=pr(C,x,GY+.5,z);if(p.D<2||p.x<-60||p.x>W+60||p.y>H+80)continue;const c=l%2?[255,226,190]:[255,96,120],r=Math.max(5,p.s*2.1);glow(g,p.x,p.y,r,c,.7);glow(g,p.x,p.y+r*.7,r*.7,c,.3,r*1.8)}
  const y=GY+8,z=-33,x0=((t*17)%150)-60;wall(g,C,-200,200,y-1.2,y,z,'#39418e');for(let x=-120;x<120;x+=14)wall(g,C,x,x+1.4,GY,y-1,z,'#2b3278');
  for(let i=0;i<7;i++){const X=x0-i*11.4;wall(g,C,X,X+11,y+.3,y+4,z-.2,'#7d86d6');for(let k=0;k<5;k++)wall(g,C,X+.7+k*2.05,X+2.2+k*2.05,y+1.5,y+3.2,z-.25,'rgba(255,226,170,.95)');const p=pr(C,X+5.5,y+2.2,z);if(p.D>2)glow(g,p.x,p.y,p.s*8,[255,196,130],.2,p.s*3.4)}
  {const p=pr(C,x0+11.5,y+1.6,z);if(p.D>2)glow(g,p.x,p.y,p.s*6,[255,240,210],.7)}}
function langit(g,C,t,fl){const hz=pr(C,0,0,900).y,q=g.createLinearGradient(0,hz-1500,0,hz+60);q.addColorStop(0,rgb(mixc([6,9,32],[96,104,190],fl*.7)));q.addColorStop(.6,rgb(mixc([24,26,80],[140,146,226],fl*.8)));q.addColorStop(1,rgb(mixc([88,62,138],[176,170,240],fl*.7)));g.fillStyle=q;g.fillRect(0,0,W,H);
  for(let i=0;i<14;i++){const x=((sR(i,71)*1700+t*(6+5*sR(i,72)))%1700)-300,y=hz-950+760*sR(i,73),r=170+190*sR(i,74);g.fillStyle=rgb(mixc([40,40,104],[206,210,255],fl*.75),.24);for(let k=0;k<4;k++){g.beginPath();g.ellipse(x+(k-1.5)*r*.55,y+10*Math.sin(k*2+i),r*.55,r*.17*(1+.4*(k%2)),0,0,TAU);g.fill()}}}
function kotaBesar(g,C,t,o={}){langit(g,C,t,o.fl||0);tanah(g,C);let jl=false;for(const b of G_){if(!jl&&b.z<=-9){jalan(g,C,t);jl=true}if(b.own&&o.isi){if(o.isi)o.isi()}gedung(g,C,b,t,o.dim);if(b.own){if(C.z<ZF-.3)detailFasad(g,C,t)}}}
module.exports={ZB,HW,ZF,neon,kaca,kamar,kipas,kotaBesar,kotaJauh,langit};
