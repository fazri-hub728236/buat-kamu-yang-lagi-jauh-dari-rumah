// Scene 3 (22.3-36.0): the huge city, the door nobody knocks on, the ghost kitchen, the long flight back.
const L=require('./pustaka.js'),K=require('./kamar.js');
const {W,H,TAU,cl,lerp,ease,sine,sm,mixc,rgb,ROSE,ICE,pr,poly,wall,floor,floorY,glow,at,st,rrct,disc,lids,HEART,sR,gl,win,blinkK,hh,mkc,clear,blurTo,bloom,hero3,kucing,debu,drops,ripples,tear,vig,capGelap,lp,mixP,STAND,flip,fg,F1,lay,kilat,city,car,lamp,cars,lamps,people,person,crowd,crowdBlur,far,fig,BAPAK,IBU,ADIK,A,a,B,b,setNight}=L;
const {kotakSelimut}=require('./adegan2.js'),{tirai}=require('./adegan1.js');
const [R1,r1]=lay(W,H),[R2,r2]=lay(W,H),[GC,gg]=lay(W,H),[GM,gm]=lay(W,H);
const cp=P=>JSON.parse(JSON.stringify(P));
// ---------- 22.3-24.4 crowd street ----------
function jalanRaya(g,t){const u=ease((t-22.3)/2.3),fl=kilat(t),T=t-19.3,C=hh(mkc(lerp(-.7,.3,u),lerp(4.9,2.3,u),lerp(-10.8,-7.6,u),lerp(1010,920,u),1650),t);C.calm=0;
  clear(a);city(a,C,T);
  // sky with clouds lit from inside, distant bolt
  const hz=pr(C,0,9,44).y;if(fl>0){a.save();a.globalCompositeOperation='lighter';const q=a.createLinearGradient(0,0,0,hz+500);q.addColorStop(0,`rgba(140,150,255,${.62*fl})`);q.addColorStop(1,'rgba(140,150,255,0)');a.fillStyle=q;a.fillRect(0,0,W,hz+500);a.restore();glow(a,700,330,760,[190,196,255],.55*fl);
    const k=win(t,23.41,23.62,.05);if(k>0){let x=705,y=60;const P=[[x,y]];for(let i=0;i<9;i++){x+=(sR(i,15)-.46)*74;y+=52;P.push([x,y])}st(a,26,`rgba(170,180,255,${.25*k})`,P);st(a,6,`rgba(240,242,255,${.9*k})`,P);st(a,3,`rgba(240,242,255,${.7*k})`,[P[4],[P[4][0]-60,P[4][1]+70],[P[4][0]-74,P[4][1]+150]])}}
  // elevated train between the buildings
  const y=6.6,z=20;wall(a,C,-40,40,y-.5,y,z,'#33408c');for(let x=-36;x<36;x+=6)wall(a,C,x,x+.5,0,y-.4,z,'#26306f');for(let i=0;i<6;i++){const X=-34+(t-21.4)*17-i*7.2;wall(a,C,X,X+7,y+.1,y+2.3,z-.05,'#7583d6');for(let k=0;k<5;k++)wall(a,C,X+.4+k*1.32,X+1.4+k*1.32,y+.9,y+1.8,z-.08,'#ffe6b0');const p=pr(C,X+3.5,y+1.3,z);glow(a,p.x,p.y,p.s*4.6,[255,196,130],.3,p.s*1.7)}
  for(const c of cars)if(c.dir<0)car(a,C,c,T);for(const[x,z]of lamps)if(z>10)lamp(a,C,x,z);
  crowdBlur(C,T,z=>z>6.3,.6,2);a.drawImage(B,0,0);for(const c of cars)if(c.dir>0)car(a,C,c,T);for(const[x,z]of lamps)if(z>3&&z<10)lamp(a,C,x,z);
  ripples(a,C,T);drops(a,T,0,1);
  const base=pr(C,0,0,0);glow(a,base.x,base.y,base.s*2.4,[196,206,255],.4,base.s*.7);
  crowdBlur(C,T,z=>z>0&&z<=6.3,.7,3);a.drawImage(B,0,0);
  // wet mirror: the upper street flipped into the ground
  const gy=pr(C,0,0,6).y;a.save();a.globalAlpha=.2;a.globalCompositeOperation='lighter';a.beginPath();a.rect(0,gy,W,H-gy);a.clip();a.translate(0,2*gy);a.scale(1,-1);a.drawImage(A,0,0);a.restore();
  blurTo(g,A,1.1);
  // small, bright, alone in the crowd
  const P=cp(STAND),w=.012*Math.sin(t*1.9);P.head=[.02,-1.64+w];P.ht=.14;P.la=[[-.2,-1.13],[-.1,-.98]];P.ra=[[.2,-1.13],[.1,-.98]];hero3(g,C,0,0,0,P,t,{mouth:-.7,sad:1,dim:.35,blink:blinkK(t),aura:.4});
  drops(g,T,1,1);crowdBlur(C,T,z=>z<=0,.9,3);blurTo(g,B,3.5);for(const[x,z]of lamps)if(z<0&&pr(C,x,0,z).D>1.2)lamp(g,C,x,z);
  // an umbrella slides past the lens
  const ux=lerp(-520,1650,cl((t-22.7)/1.9)),uy=1850+16*Math.sin(t*8);g.save();g.filter='blur(7px)';g.fillStyle='rgba(76,52,120,.96)';g.beginPath();g.moveTo(ux-430,uy+60);g.bezierCurveTo(ux-360,uy-330,ux+360,uy-330,ux+430,uy+60);for(let i=0;i<4;i++)g.quadraticCurveTo(ux+430-(i+.5)*215,uy-20,ux+430-(i+1)*215,uy+60);g.fill();g.strokeStyle='rgba(180,150,230,.5)';g.lineWidth=6;for(const k of[-.5,0,.5]){g.beginPath();g.moveTo(ux,uy-230);g.quadraticCurveTo(ux+k*380,uy-190,ux+k*430,uy+40);g.stroke()}g.restore();
  drops(g,T,2,1.1);if(fl>0){g.fillStyle=`rgba(176,184,255,${.16*fl})`;g.fillRect(0,0,W,H)}capGelap(g,[8,11,38],.34);vig(g,.6)}
// ---------- 24.2-26.9 the door ----------
const FEET=[{t0:24.55,s:-1,stop:[25.25,25.95],w:1},{t0:26.0,s:1,stop:null,w:.85}];
const kakiX=(f,t)=>{let u=t-f.t0;if(f.stop){const[a_,b_]=f.stop,q=t<a_?u:t<b_?(a_-f.t0)+(t-a_)*.05:(a_-f.t0)+(b_-a_)*.05+(t-b_);u=q}return .28-f.s*1.12+f.s*u*(f.stop?1.6:2.3)};
function pintu(g,t){const u=sine((t-24.1)/2.9),C=hh(mkc(lerp(-.16,.1,u),lerp(1.12,1.0,u),lerp(-2.15,-1.72,u),lerp(840,880,u),1500),t),zb=1.6,dx0=-.17,dx1=.73,gap=.055;
  const near=Math.max(...FEET.map(f=>{const x=kakiX(f,t);return cl(1-Math.abs(x-.28)/.75)*(f.stop?1:.35)})),hope=win(t,24.7,26.25,.45)*near,lampu=.92+.08*Math.sin(t*13)*Math.sin(t*3.7);
  g.fillStyle='#0a0f2c';g.fillRect(0,0,W,H);const ty=pr(C,0,2.75,zb).y,by=pr(C,0,0,zb).y,G=g.createLinearGradient(0,ty,0,by);G.addColorStop(0,'#10153f');G.addColorStop(1,'#2c3278');wall(g,C,-1.9,1.9,0,2.75,zb,G);for(const s of[-1,1])poly(g,C,[[s*1.9,0,-3],[s*1.9,0,zb],[s*1.9,2.75,zb],[s*1.9,2.75,-3]],'#161c52');floorY(g,C,-1.9,1.9,2.75,-3,zb,'#0a0e2a');floor(g,C,-1.9,1.9,-3,zb,'#1b2260');for(let x=-1.9;x<1.9;x+=.32)floor(g,C,x,x+.012,-3,zb,'rgba(110,125,200,.2)');wall(g,C,-1.9,1.9,0,.09,zb-.01,'#3a4590');
  // light fan on the floor with long foot shadows
  const fan=(xa,xb,col,z1=-1.6)=>poly(g,C,[[xa,.004,zb],[xb,.004,zb],[.28+(xb-.28)*3.1,.004,z1],[.28+(xa-.28)*3.1,.004,z1]],col);
  g.save();g.globalCompositeOperation='lighter';const p0=pr(C,.28,0,zb),p1=pr(C,.28,0,-1.3),q=g.createLinearGradient(0,p0.y,0,p1.y);q.addColorStop(0,`rgba(255,196,120,${.62*lampu})`);q.addColorStop(.4,`rgba(255,160,110,${.26*lampu})`);q.addColorStop(1,'rgba(255,140,120,0)');fan(dx0,dx1,q);g.restore();
  // door, frame, things on the wall
  wall(g,C,dx0-.09,dx1+.09,0,2.13,zb-.02,'#4a4a9a');wall(g,C,dx0,dx1,gap,2.05,zb-.03,'#383a86');for(const y of[.25,1.15])wall(g,C,dx0+.13,dx1-.13,y,y+.72,zb-.035,'#454796');
  wall(g,C,dx0,dx1,0,gap,zb-.04,rgb([255,222,160],lampu));for(const x of[dx0,dx1-.008])wall(g,C,x,x+.008,gap,2.05,zb-.04,'rgba(255,206,140,.55)');wall(g,C,dx0,dx1,2.045,2.055,zb-.04,'rgba(255,206,140,.5)');
  at(g,C,dx1-.12,1.02,zb-.05,g=>{disc(g,'#c9a06a',0,0,.036);disc(g,'#ffe3b0',-.01,-.01,.012)});at(g,C,.28,1.84,zb-.05,g=>{disc(g,'#20245e',0,0,.022);disc(g,rgb([255,210,150],lampu),0,0,.011)});
  at(g,C,1.2,1.75,zb-.03,g=>{rrct(g,'#c5cdf6',-.17,-.22,.34,.46,.01);rrct(g,'#c86a88',-.17,-.22,.34,.1,.01);for(let i=0;i<20;i++)rrct(g,i<13?'#7f8bd0':'#a9b4ea',-.14+(i%5)*.06,-.08+(i/5|0)*.07,.036,.036,.006);g.save();g.translate(0,.0);g.restore()});
  at(g,C,-.72,1.62,zb-.03,g=>{g.rotate(.03);rrct(g,'#c98a8c',-.2,-.15,.4,.3,.015);const k=g.createLinearGradient(0,-.13,0,.13);k.addColorStop(0,'#f0b07c');k.addColorStop(1,'#c4687a');g.fillStyle=k;g.fillRect(-.175,-.125,.35,.25);g.save();g.beginPath();g.rect(-.175,-.125,.35,.25);g.clip();g.scale(.15,.15);[[BAPAK,-.55,1],[ADIK,0,.76],[IBU,.55,.95]].forEach(([f,X,h])=>{g.save();g.translate(X,1);fig(g,f,{h},0);g.restore()});g.restore()});
  // jacket and umbrella on hooks, slippers
  at(g,C,1.55,1.62,zb-.05,g=>{g.rotate(.03*Math.sin(t*1.2));st(g,.02,'#6a78c8',[[0,0],[0,.75]]);g.fillStyle='#7a5590';g.beginPath();g.moveTo(-.02,.05);g.lineTo(-.09,.6);g.lineTo(.09,.6);g.lineTo(.02,.05);g.fill()});for(const x of[.95,1.1])at(g,C,x,0,1.2,g=>disc(g,'#8a6ab4',0,-.02,.05,.025));
  // feet: dark gaps in the strip + shadows racing over the floor
  for(const f of FEET){const x=kakiX(f,t);if(x<-1.4||x>2)continue;const mv=f.stop&&t>f.stop[0]&&t<f.stop[1]?0:1;for(const k of[0,1]){const X=x+(k?.1:-.1)*f.w+.06*mv*Math.sin(t*10+k*Math.PI),a0=Math.max(dx0,X-.062*f.w),a1=Math.min(dx1,X+.062*f.w);if(a1<=a0)continue;wall(g,C,a0,a1,0,gap,zb-.045,'rgba(30,22,66,.96)');const q=g.createLinearGradient(0,p0.y,0,p1.y);q.addColorStop(0,'rgba(18,18,62,.92)');q.addColorStop(.6,'rgba(20,22,70,.5)');q.addColorStop(1,'rgba(20,22,70,0)');fan(a0,a1,q)}}
  {const p=pr(C,.28,.03,zb);glow(g,p.x,p.y,p.s*1.2,[255,190,120],.4*lampu,p.s*.28);g.save();g.globalCompositeOperation='lighter';const w_=g.createLinearGradient(0,p.y,0,p.y-p.s*1.1);w_.addColorStop(0,'rgba(255,196,140,.13)');w_.addColorStop(1,'rgba(255,196,140,0)');g.fillStyle=w_;g.beginPath();g.moveTo(p.x-p.s*.45,p.y);g.lineTo(p.x+p.s*.45,p.y);g.lineTo(p.x+p.s*1.5,p.y-p.s*2);g.lineTo(p.x-p.s*1.5,p.y-p.s*2);g.fill();g.restore()}
  // laundry shadow, bedside table with medicine
  at(g,C,.92,0,.1,g=>{disc(g,'rgba(8,10,40,.5)',0,0,.33,.06);rrct(g,'#4a55a4',-.28,-.62,.56,.05,.02);for(const x of[-.22,.2])st(g,.04,'#3a4590',[[x,-.58],[x,0]]);rrct(g,'#dfe6ff',-.2,-.8,.12,.18,.03);rrct(g,'#ef6f86',-.2,-.75,.12,.06,0);rrct(g,'rgba(170,205,255,.6)',.0,-.82,.11,.2,.02);rrct(g,'#f3e6ee',.13,-.67,.13,.05,.01);disc(g,'#fff',.06,-.635,.018,.01)});
  // sick in bed, watching the door
  const X=-.44,Z=.02,br=.012*Math.sin(t*2.6),sv=.0035*Math.sin(t*34);
  poly(g,C,[[-1.9,.5,-.5],[-.3,.5,-.5],[-.3,.5,.4],[-1.9,.5,.4]],'#6a76c0');at(g,C,-.62,.5,.4,g=>{rrct(g,'#c4ccf4',-.42,-.42,.62,.46,.14);rrct(g,'#a9b3ea',-.36,-.12,.5,.14,.07)});
  const P={hip:[-.12,-.5],neck:[-.02+sv,-.92-br],head:[.05+sv,-1.15-br+.015*hope],ht:.1-.16*hope,ex:.05,ll:[[.1,-.5],[.2,-.45]],rl:[[.1,-.5],[.2,-.45]],la:[[-.2,-.74],[-.02,-.66]],ra:[[.2,-.76],[.1,-.62]],nf:1};
  hero3(g,C,X,0,Z,P,t,{mouth:lerp(-.85,.15,hope),sad:1,blink:blinkK(t,.6),tears:.6*sm((t-26.1)/.4),dim:lerp(.68,.06,hope),aura:.26+.12*hope,rims:[[.55,-.6,[255,190,130],.4,.7]],shade:[[96,112,220],.06]});
  at(g,C,X,0,Z-.01,g=>{g.save();g.translate(P.head[0],P.head[1]);g.rotate(P.ht);rrct(g,'#8fd0f2',-.1,-.155,.23,.075,.03);rrct(g,'rgba(255,255,255,.55)',-.08,-.145,.19,.018,.009);for(const k of[-.115,.14])disc(g,'rgba(255,110,140,.42)',k+.02,.075,.034,.024);g.restore();st(g,.016,'#eef4ff',[[P.head[0]+.075,P.head[1]+.105],[P.head[0]+.19,P.head[1]+.14]]);disc(g,'#ff6f8e',P.head[0]+.195,P.head[1]+.142,.014)});
  at(g,C,X,0,Z-.03,g=>{const q=g.createLinearGradient(0,-.85,0,.3);q.addColorStop(0,'#8f86d8');q.addColorStop(1,'#3e3c8a');g.fillStyle=q;g.beginPath();g.moveTo(-1.5,-.62);g.quadraticCurveTo(-.7,-.68,-.3,-.73-br);g.quadraticCurveTo(-.02,-.8-br*1.5,.24,-.68-br);g.quadraticCurveTo(.42,-.55,.5,-.3);g.quadraticCurveTo(.58,0,.52,.5);g.lineTo(-1.5,.5);g.fill();g.save();g.clip();for(let i=0;i<14;i++)for(let j=0;j<9;j++)rrct(g,(i+j)%3?'rgba(36,36,104,.42)':'rgba(255,190,200,.18)',-1.42+i*.145,-.66+j*.15-.05*Math.sin(i*.8),.085,.09,.012);const k=g.createLinearGradient(.5,0,-.4,0);k.addColorStop(0,'rgba(255,180,120,.36)');k.addColorStop(1,'rgba(255,180,120,0)');g.fillStyle=k;g.fillRect(-1.5,-1,2.2,2);g.restore();st(g,.04,'#a59ce8',[[-.3,-.725-br],[-.02,-.775-br],[.23,-.675-br]]);for(const h of[P.la[1],P.ra[1]])disc(g,'#fbfbff',h[0],h[1]-.05,.036)});
  // dust in the door light, curtain edge near the lens
  for(let i=0;i<20;i++){const x=.28+(sR(i,21)-.5)*2.2,y=.1+1.5*((sR(i,22)+t*.035)%1),z=-.8+2.2*sR(i,23),p=pr(C,x,y,z);if(p.D>.5)glow(g,p.x,p.y,5+7*sR(i,24),[255,206,150],.45*(.5+.5*Math.sin(t*1.7+i)))}
  debu(g,t,14,[160,180,255],.3);drops(g,t,1,.14);capGelap(g,[8,11,38],.4);vig(g,.6)}
// ---------- 26.9-30.4 the ghost kitchen ----------
function dapurNyata(g,C,t){const zb=1.7;g.fillStyle='#0b1130';g.fillRect(0,0,W,H);const ty=pr(C,0,2.7,zb).y,by=pr(C,0,0,zb).y,G=g.createLinearGradient(0,ty,0,by);G.addColorStop(0,'#141a48');G.addColorStop(1,'#343c84');wall(g,C,-2.4,2.4,0,2.7,zb,G);floor(g,C,-2.4,2.4,-3,zb,'#1c2460');for(let x=-2.4;x<2.4;x+=.4)for(let z=-2.6;z<zb;z+=.4)if((Math.round(x/.4)+Math.round(z/.4))%2)floor(g,C,x,x+.4,z,z+.4,'rgba(120,136,216,.1)');floorY(g,C,-2.4,2.4,2.7,-3,zb,'#0b0f2c');
  for(let j=0;j<7;j++)for(let i=-10;i<10;i++)wall(g,C,i*.24+.01,i*.24+.225,.98+j*.12,1.085+j*.12,zb-.005,(i+j)%4?'rgba(130,146,226,.14)':'rgba(180,150,220,.2)');
  // pale morning window
  wall(g,C,.62,1.5,1.32,2.2,zb-.01,'#6674c8');const q=g.createLinearGradient(0,pr(C,0,2.2,zb).y,0,pr(C,0,1.3,zb).y);q.addColorStop(0,'#4a5cae');q.addColorStop(1,'#a9a4e4');wall(g,C,.67,1.45,1.37,2.15,zb-.02,q);for(let i=0;i<6;i++)wall(g,C,.68+i*.13,.79+i*.13,1.37,1.5+.4*sR(i,8),zb-.03,'#3d4a98');K.kaca(g,[[.67,1.37],[1.45,1.37],[1.45,2.15],[.67,2.15]].map(([x,y])=>pr(C,x,y,zb)),t,.9,22);wall(g,C,1.045,1.075,1.37,2.15,zb-.04,'#6674c8');{const p=pr(C,1.06,1.75,zb);glow(g,p.x,p.y,p.s*1.4,[160,170,255],.34)}
  poly(g,C,[[.67,1.37,zb-.1],[1.45,1.37,zb-.1],[1.0,0,-.8],[-.6,0,-.8]],'rgba(170,180,255,.09)');
  // shelf, cups, hanging pans (still)
  wall(g,C,-1.5,.2,1.98,2.03,zb-.15,'#5662b8');for(let i=0;i<7;i++)at(g,C,-1.38+i*.23,2.03,zb-.15,g=>{const c=['#7f8bd0','#a06a9a','#6a86c4'][i%3];rrct(g,c,-.055,-.13-(i%2)*.05,.11,.13+(i%2)*.05,.02)});for(let i=0;i<4;i++)at(g,C,-1.2+i*.34,1.95,zb-.12,g=>{g.rotate(.03*Math.sin(t*.9+i));st(g,.016,'#6a78c8',[[0,0],[0,.16]]);disc(g,'#4a57a6',0,.27,.1+.02*(i%2));disc(g,'#5a68ba',-.01,.26,.075+.02*(i%2))});
  // counter, stove, sink with a dripping tap, fridge
  wall(g,C,-1.9,1.5,0,.92,1.05,'#3c4796');for(let i=0;i<6;i++){wall(g,C,-1.84+i*.56,-1.34+i*.56,.1,.8,1.045,'#4855a8');at(g,C,-1.42+i*.56,.68,1.04,g=>st(g,.018,'#8f9ce6',[[0,0],[0,.1]]))}floorY(g,C,-1.95,1.55,.92,1.0,zb,'#7582d2');wall(g,C,-1.95,1.55,.88,.92,1.0,'#8b98e2');
  at(g,C,-.45,.92,1.25,g=>{rrct(g,'#2b3478',-.4,-.07,.8,.07,.02);for(const x of[-.2,.2]){st(g,.02,'#6674c8',[[x-.12,-.08],[x+.12,-.08]])}rrct(g,'#5a68ba',-.33,-.27,.27,.19,.03);rrct(g,'#7f8edb',-.35,-.29,.31,.035,.015)});
  at(g,C,.86,.92,1.25,g=>{rrct(g,'#a9b6f0',-.26,-.03,.52,.05,.02);g.strokeStyle='#c5cdf6';g.lineWidth=.035;g.beginPath();g.moveTo(.1,0);g.lineTo(.1,-.24);g.quadraticCurveTo(.08,-.34,-.04,-.3);g.lineTo(-.04,-.25);g.stroke();const v=(t*1.1)%1;disc(g,'#dfeaff',-.04,-.24+.22*v*v,.013,.018);if(v>.9)disc(g,'rgba(220,235,255,.6)',-.04,-.02,.07,.015)});
  at(g,C,1.82,0,1.2,g=>{rrct(g,'#5563b4',-.36,-1.75,.72,1.75,.05);st(g,.015,'#3c4796',[[-.36,-1.12],[.36,-1.12]]);st(g,.03,'#a9b6f0',[[-.27,-1.35],[-.27,-1.2]]);for(let i=0;i<3;i++)rrct(g,['#c86a88','#7fa0d8','#e0a878'][i],-.1+i*.13,-1.5+.05*i,.09,.1,.01)})}
function hantu(g,C,t){ // warm family cooking, drawn alone on its own layer
  const s=Math.sin(t*5.2);at(g,C,-1.02,.0,1.0,g=>fig(g,BAPAK,{h:1.02,d:.5,tilt:.05*Math.sin(t*2),R:[.33,-1.02+.03*s],L:[-.2,-.98]},t));at(g,C,-.52,0,.95,g=>fig(g,IBU,{h:.98,d:-.3,laugh:1,L:[-.3,-1.06+.04*Math.sin(t*6)],R:[.26,-1.02]},t));at(g,C,-.06,0,.9,g=>fig(g,ADIK,{h:.78,d:-.4,laugh:1,L:[-.3,-1.3+.12*Math.sin(t*7)],R:[.24,-.95]},t));
  at(g,C,-.76,.92,.85,g=>{g.save();g.translate(0,-.12);g.rotate(-.12+.1*s);rrct(g,'#6a3a4a',-.2,-.03,.4,.08,.04);st(g,.035,'#6a3a4a',[[.18,0],[.42,-.05]]);g.restore();for(let i=0;i<5;i++){const v=(t*1.3+i/5)%1;disc(g,['#ffd070','#ff8a5a','#9ad07a'][i%3],-.12+i*.06,-.2-.42*Math.sin(Math.PI*v),.032)}for(let i=0;i<5;i++){const v=(t*.6+i/5)%1;disc(g,`rgba(255,240,220,${.4*Math.sin(Math.PI*v)})`,-.1+.06*i+.05*Math.sin(v*7),-.3-.75*v,.06+.09*v)}g.fillStyle='#ffb050';for(let i=0;i<5;i++){const h=.06+.03*Math.sin(t*17+i*2);g.beginPath();g.moveTo(-.14+i*.07-.03,-.02);g.quadraticCurveTo(-.14+i*.07,-.02-h*1.7,-.14+i*.07+.03,-.02);g.fill()}});
  at(g,C,-.3,.92,.8,g=>{disc(g,'#fff2e2',0,-.02,.17,.05);disc(g,'#f0a050',0,-.05,.12,.05);disc(g,'#fff2e2',.36,-.02,.13,.04)})}
function dapur(g,t){const u=sine((t-26.8)/3.6),C=hh(mkc(lerp(-.5,-.3,u),1.34,lerp(-1.95,-1.66,u),lerp(905,925,u),1500),t),on=sm((t-27.35)/.55)*(1-sm((t-28.86)/.95)),dis=cl((t-28.72)/1.05);
  dapurNyata(g,C,t);
  if(on>0||dis<1&&t>27.3){clear(gg);hantu(gg,C,t);gg.globalCompositeOperation='source-atop';gg.fillStyle='rgba(255,176,110,.3)';gg.fillRect(0,0,W,H);
    if(dis>0){gg.globalCompositeOperation='destination-out';for(let i=0;i<360;i++){const x=sR(i,101)*W,y=560+sR(i,102)*1240,r=150*ease(dis*1.9-sR(i,103)*.9);if(r>2){gg.beginPath();gg.arc(x,y,r,0,TAU);gg.fill()}}}gg.globalCompositeOperation='source-over';
    const p=pr(C,-.55,1.2,1);glow(g,p.x,p.y,p.s*2.1,[255,170,96],.62*on);glow(g,p.x,p.y-p.s*.2,p.s*1.0,[255,214,150],.34*on);const f=pr(C,-.45,0,.3);glow(g,f.x,f.y,f.s*1.5,[255,160,100],.34*on,f.s*.4);
    gm.globalCompositeOperation='copy';gm.filter='blur(12px)';gm.drawImage(GC,0,0);gm.filter='none';g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.75*Math.min(1,on*1.4);g.drawImage(GM,0,0);g.restore();
    g.save();g.globalAlpha=Math.min(1,on*1.35)*(.86+.05*Math.sin(t*9));g.drawImage(GC,0,0);g.restore()}
  // figures break into golden dust that drifts to the character, then goes out
  if(t>28.66)for(let i=0;i<340;i++){const t0=28.68+.62*sR(i,111),v=(t-t0)/(1.0+.7*sR(i,112));if(v<=0||v>=1)continue;const grp=[[-1.02,1.2],[-.52,1.15],[-.06,.95]][i%3],p=pr(C,grp[0]+(sR(i,113)-.5)*.5,.55+sR(i,114)*grp[1]*.95,.95),e=v*v,x=p.x+(sR(i,115)-.62)*560*v+40*Math.sin(v*6+i),y=p.y-250*v*sR(i,116)-120*e+60*Math.sin(v*4+i);glow(g,x,y,(7+13*sR(i,117))*(1-.5*v),i%4?[255,196,120]:[255,150,170],Math.sin(Math.PI*Math.min(1,v+.15))*.95)}
  // character in the doorway, reaching out, then the arm sinks
  const re=win(t,27.75,29.25,.4),X=.05,Z=.25,P=cp(STAND),br=.008*Math.sin(t*1.9),sh=sm((t-29.0)/.5)*.004*Math.sin(t*30),hop=win(t,27.5,28.95,.35);P.neck=[-.02*re+sh,-1.45-br];P.head=[-.05-.03*re+sh*1.4,-1.675-br+.05*sm((t-28.95)/.5)];P.ht=-.08+.02*Math.sin(t)+.22*sm((t-28.95)/.6)*1;P.ex=-.06;P.la=lp([[-.18,-1.12],[-.17,-.84]],[[-.32,-1.2],[-.52,-1.14+.02*Math.sin(t*3)]],re);P.lf=true;
  hero3(g,C,X,0,Z,P,t,{mouth:lerp(-.75,.75,hop),sad:t>28.9?1:0,blink:blinkK(t,.3),tears:sm((t-29.0)/.4),dim:lerp(.6,.03,hop),aura:.28,rims:[[-.6,-1.4,[255,176,110],.5*on,.85],[.5,-1.4,[130,150,255],.2,.6]],shade:[[96,112,220],.05]});
  // blanket over the shoulders
  at(g,C,X,0,Z-.01,g=>{const q=g.createLinearGradient(0,-1.5,0,-.3);q.addColorStop(0,'#9a90e0');q.addColorStop(1,'#4e4a9c');g.fillStyle=q;for(const s of[-1,1]){g.beginPath();g.moveTo(s*.02+sh,-1.5-br);g.quadraticCurveTo(s*.2,-1.46,s*.235,-1.2);g.lineTo(s*(.27+.012*Math.sin(t*1.8)),-.42);g.lineTo(s*.12,-.38);g.quadraticCurveTo(s*.15,-1.1,s*.02+sh,-1.5-br);g.fill()}});
  // door frame passes close to the lens
  const dx=lerp(-190,-400,u);const q=g.createLinearGradient(dx,0,dx+210,0);q.addColorStop(0,'#0d1236');q.addColorStop(.8,'#262d6c');q.addColorStop(1,'#55629f');g.fillStyle=q;g.fillRect(dx-300,0,510,H);
  debu(g,t,16,[170,186,255],.36);capGelap(g,[8,11,38],.38);vig(g,.6)}
// ---------- 30.2-36.0 the flight back ----------
const PELUK={hip:[0,-.5],neck:[.02,-1.08],head:[.03,-1.26],ht:.14,ex:0,rl:[[.15,-.86],[.1,-.5]],ll:[[-.13,-.86],[-.08,-.5]],la:[[-.24,-.84],[.0,-.72]],ra:[[.26,-.84],[.03,-.7]]};
function terbang(t){const w=cl((t-31.0)/4.75),e=w<=0?0:lerp(w*w*(3-2*w),sine(w),.4);const D=Math.exp(lerp(Math.log(2.1),Math.log(178),e));const z=.42-D-.25*(1-sm((t-30.2)/1.4)),up=sm((D-6)/120);
  return hh(mkc(lerp(.02,-3.5,sm((D-8)/150))+.9*Math.sin(e*5)*sm((D-9)/40)*2.2,lerp(1.22,23,up),z,lerp(915,790,sm((D-3)/40))+lerp(0,130,up),1500),t,D<8?1:.3)}
function kamarAkhir(g,t){const C=terbang(t),out=C.z<K.ZF-.3,D=.42-C.z,inside=()=>{K.kamar(r1,C,t,{});at(r1,C,.24,.46,.95,g=>kucing(g,t));const P=cp(PELUK),br=.01*Math.sin(t*1.8),sh=.003*Math.sin(t*29)*win(t,30.4,32.2);P.neck[1]-=br;P.head[1]-=br;P.head[0]+=sh;P.lf=true;const str=sm((t-34.2)/.7);
    at(r1,C,-.12,.47,.42,g=>disc(g,'rgba(30,34,100,.4)',0,0,.36,.05));hero3(r1,C,-.12,0,.42,P,t,{mouth:-.5,sad:1,blink:blinkK(t),tears:.7*(1-sm((t-32)/1)),dim:lerp(.35,.0,sm((t-32.6)/1.2)),aura:lerp(.34,.6,sm((D-3)/8)),shade:[[96,112,220],.05]});
    if(!out||D<9){K.kipas(r1,C,.98,.0,t)}};
  clear(r1);if(D<60)inside();
  if(!out){g.drawImage(R1,0,0);tirai(g,t,1-sm((t-31.1)/.6));const k=sm((D-2.6)/.9);if(k>0){g.save();g.globalAlpha=k*.8;for(let i=0;i<34;i++){const x=sR(i,91)*W,y=((sR(i,92)*2100+t*200*(.4+sR(i,93)))%2100)-90,r=8+26*sR(i,94)**2;disc(g,'rgba(190,206,255,.3)',x,y,r*.86,r);disc(g,'rgba(250,252,255,.75)',x-r*.3,y-r*.36,r*.2)}g.restore()}}
  else{K.kotaBesar(g,C,t,{dim:.62*sm((t-34.9)/.8),isi:()=>{const q=[[-1.05,-.02],[1.05,-.02],[1.05,2.35],[-1.05,2.35]].map(([x,y])=>pr(C,x,y,K.ZF));if(D>=60){g.fillStyle='#d9c6ff';g.fillRect(q[3].x,q[3].y,q[1].x-q[0].x,q[0].y-q[3].y);return}g.save();g.beginPath();q.forEach((a_,i)=>g[i?'lineTo':'moveTo'](a_.x,a_.y));g.closePath();g.clip();g.drawImage(R1,0,0);const f=sm((D-14)/40);if(f>0){g.fillStyle=`rgba(217,198,255,${f})`;g.fillRect(q[3].x-2,q[3].y-2,W,H)}if(D<14)K.kaca(g,q,t,1-sm((D-9)/5),50);g.restore()}});
    // the one lit window
    const p=pr(C,0,1.2,K.ZF),k=sm((D-7)/25);const pul=1+.1*Math.sin(t*3.1);glow(g,p.x,p.y,Math.max(p.s*3.4,lerp(0,210,k))*pul,[255,150,190],.55*k);glow(g,p.x,p.y,Math.max(p.s*1.6,lerp(0,74,k))*pul,[255,232,240],.95*k);if(D>60){g.save();g.globalAlpha=sm((D-60)/60);st(g,2.5,'rgba(255,226,240,.55)',[[p.x-120*pul,p.y],[p.x+120*pul,p.y]]);st(g,2.5,'rgba(255,226,240,.55)',[[p.x,p.y-86*pul],[p.x,p.y+86*pul]]);g.restore()}
    // mist between the towers, clouds rushing past the lens
    for(let i=0;i<9;i++){const zc=-22-i*17,Dc=zc-C.z;if(Dc<1.5)continue;const s=1500/Dc,sd=i%2?1:-1,X=C.x+sd*(9+13*sR(i,121))+1.3*(t-33),p=pr(C,X,8+22*sR(i,122),zc),a_=.2*cl((Dc-1.5)/12)*cl((150-Dc)/60);for(let k=0;k<4;k++){g.save();g.translate(p.x+(k-1.5)*s*4.4,p.y+s*1.1*Math.sin(k*2+i));const r=Math.min(1500,s*6.4);const q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,`rgba(150,150,226,${a_})`);q.addColorStop(1,'rgba(150,150,226,0)');g.fillStyle=q;g.scale(1,.42);g.fillRect(-r,-r,2*r,2*r);g.restore()}}
    drops(g,t,0,1);drops(g,t,1,1);drops(g,t,2,.8*win(t,31.5,35.6,.8))}
  debu(g,t,18,[180,196,255],.36*(1-sm((D-5)/20)));
  capGelap(g,[8,11,38],.4);vig(g,.58)}
function frame3(t,o){
  if(t<24.5)jalanRaya(o,t);
  // the quilt drops away and becomes the night
  if(t<23.02){const e=ease((t-22.34)/.66),y0=lerp(-190,H+60,e);o.save();o.beginPath();o.rect(0,y0,W,H*2);o.clip();const q=o.createLinearGradient(0,y0,0,y0+1500);q.addColorStop(0,'#5a56ac');q.addColorStop(.25,'#3a3a88');q.addColorStop(1,'#262a6a');o.fillStyle=q;o.fillRect(0,y0,W,H+400);kotakSelimut(o,0,-190,sm((t-22.3)/.26),t,y0+190);o.restore();o.fillStyle='#8d8ad6';o.fillRect(0,y0-20,W,26);o.fillStyle='rgba(40,40,110,.8)';o.fillRect(0,y0+6,W,16)}
  // 24.15-24.5: the lens drops to a puddle, whose ripple opens the door shot
  if(t>=24.12&&t<27.1){const k=ease((t-24.12)/.42);if(k<1){pintu(r2,t);const r=1500*k;o.save();o.beginPath();for(let i=0;i<=80;i++){const an=i*TAU/80,rr_=r*(1+.03*Math.sin(an*9+t*20));o.lineTo(560+rr_*Math.cos(an),1290+rr_*Math.sin(an))}o.closePath();o.clip();o.drawImage(R2,0,0);o.restore();for(let i=0;i<3;i++){o.strokeStyle=`rgba(255,220,180,${(1-k)*(.9-.25*i)})`;o.lineWidth=16-4*i;o.beginPath();o.ellipse(560,1290,r+i*46,r+i*46,0,0,TAU);o.stroke()}}else pintu(o,t)}
  // 26.75-27.1: a dark door post sweeps past
  if(t>=26.72&&t<30.92){const w=ease((t-26.72)/.44);if(w<1){dapur(r2,t);const x=lerp(W+420,-420,w);o.save();o.beginPath();o.rect(x,0,W*2,H);o.clip();o.drawImage(R2,0,0);o.restore();const q=o.createLinearGradient(x-230,0,x+230,0);q.addColorStop(0,'rgba(8,11,38,0)');q.addColorStop(.18,'#0b1034');q.addColorStop(.5,'#2a3172');q.addColorStop(.82,'#0b1034');q.addColorStop(1,'rgba(8,11,38,0)');o.fillStyle=q;o.fillRect(x-230,0,460,H)}
    else if(t<30.14)dapur(o,t);else{clear(fg);dapur(fg,t);clear(o);kamarAkhir(o,t);flip(o,F1,(t-30.14)/.78)}}
  else if(t>=30.92)kamarAkhir(o,t);
  bloom(o,.48)}
module.exports={frame3};
