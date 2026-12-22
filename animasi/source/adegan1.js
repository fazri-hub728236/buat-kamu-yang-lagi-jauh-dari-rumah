// Scene 1 (0.0-10.6): through the wet window, the smiling call, the dark screen, the tear.
const L=require('./pustaka.js'),K=require('./kamar.js');
const {W,H,TAU,cl,lerp,ease,sine,sm,mixc,rgb,ROSE,pr,wall,glow,at,st,rrct,disc,HEART,sR,gl,win,blinkK,hh,mkc,clear,blurTo,bloom,hero3,ponsel,kucing,debu,drops,tear,vig,capGelap,lp,mixP,page,pages,lay}=L;
const {meja}=require('./meja.js');
const [KC,kg]=lay(W,H),[MC,mg]=lay(270,526);
const OFF=9.62,PH={x:.36,y:1.13,z:.2,w:.27};           // moment the call ends; phone position
const DUDUK={hip:[0,-.5],neck:[0,-1.12],head:[0,-1.345],ht:0,ex:0,rl:[[.15,-.47],[.14,-.02]],ll:[[-.15,-.47],[-.14,-.02]],la:[[-.2,-.82],[-.24,-.5]],ra:[[.24,-.88],[.3,-1.03]]};
const HX=-.12,HZ=.42;
function cam1(t){const u=ease((t-.25)/2.75),v=sine((t-2.6)/6.8),w=ease((t-9.78)/.84);
  let c={x:lerp(-.35,lerp(.02,.1,v),u),y:lerp(1.35,lerp(1.24,1.2,v),u),z:lerp(-7.5,lerp(-1.75,-1.42,v),u),hy:lerp(905,lerp(870,895,v),u),f:1500};
  if(w>0){const f=fall(t);const D=lerp(f.z-c.z,.405,w);c={x:lerp(c.x,f.x,sm(w*1.5)),y:lerp(c.y,f.y,sm(w*1.4)),z:f.z-D,hy:lerp(c.hy,960,w),f:1500}}
  return hh(mkc(c.x,c.y,c.z,c.hy,c.f),t,1-w)}
const fall=t=>{const k=ease((t-9.72)/.42);return {x:lerp(PH.x,HX+.05,k),y:lerp(PH.y,.8,k),z:lerp(PH.z,.12,k),rot:lerp(.1,0,k)}}; // phone sinks to the lap
function pose1(t){const P=JSON.parse(JSON.stringify(DUDUK)),br=.008*Math.sin(t*1.9),off=sm((t-OFF)/.35),tr=sm((t-6.7)/1.2)*(1+.9*off),sh=tr*(.004*Math.sin(t*31)+.003*Math.sin(t*23+1));
  P.neck=[sh*.7,-1.12-br+.03*off];P.head=[.025+sh,-1.345-br*1.2+.035*sm((t-6.6)/1)+.05*off];P.ex=lerp(.05,.02,off)+.015*Math.sin(t*.9)*(1-off);P.ht=.05+.04*Math.sin(t*1.3)*(1-tr*.5)+.07*win(t,4.7,5.6,.25)*Math.sin(t*9)+.12*off;
  const wv=win(t,2.7,3.75,.3),ch=win(t,4.15,6.3,.35),gr=sm((t-6.5)/.5);let a=[[-.2,-.82],[-.24,-.5]];
  a=lp(a,[[-.32,-1.05],[-.36+.07*Math.sin(t*10),-1.4]],wv);a=lp(a,[[-.27,-.84],[-.05,-.93]],ch);a=lp(a,[[-.27,-.78],[-.34+sh*2,-.47]],gr*(1-ch));P.la=a;P.lf=true;
  const f=fall(t),q=ease((t-9.72)/.42);P.ra=[lp([.27,-.84+br],[.22,-.8],q),[f.x-HX+lerp(.02,.06,q)-.02,-(f.y-.09)+br*.5]];if(q>0)P.la=lp(P.la,[[-.24,-.8],[-.06,-.7]],q);return P}
function layar(t){return (g,w,h)=>{ // tiny live family on the phone
  mg.setTransform(1,0,0,1,0,0);mg.clearRect(0,0,270,526);mg.save();mg.scale(.25,.25);mg.translate(0,90);meja(mg,t+4,{mini:1});mg.restore();g.drawImage(MC,0,14,270,512,0,0,w,h);disc(g,'#ff6f8e',w*.5,h*.9,w*.09)}}
function frame1(t,o){const C=cam1(t),call=1-sm((t-OFF)/.22),P=pose1(t),dive=ease((t-9.78)/.84),f=fall(t),fl=0;
  clear(o);const inside=()=>{K.kamar(kg,C,t,{warm:call*(.9+.06*Math.sin(t*5)),wx:PH.x,wy:PH.y,wz:PH.z});
    at(kg,C,.12,.46,1.0,g=>kucing(g,t));
    const hp=pr(C,HX,.55,HZ);glow(kg,hp.x,hp.y,hp.s*.9,[150,166,245],.18);
    at(kg,C,HX,.47,HZ+.05,g=>disc(g,'rgba(30,34,100,.4)',0,0,.34,.05));at(kg,C,HX,0,HZ-.1,g=>disc(g,'rgba(4,6,24,.45)',0,0,.34,.06));
    const sad=t>OFF+.05,m=t<6.6?1+.12*Math.sin(t*2):t<OFF?lerp(1,.5,sm((t-6.7)/1.5))+.22*Math.sin(t*19)*sm((t-7)/1):lerp(.45,-1,sm((t-OFF-.04)/.28));
    hero3(kg,C,HX,0,HZ,P,t,{mouth:m,sad,blink:blinkK(t),tears:sm((t-7.6)/1.4)*.55+.45*sm((t-OFF)/.25),dim:lerp(.05,.72,1-call),aura:lerp(.2,.32,call),rims:[[PH.x-HX,-PH.y,[255,176,120],.36*call,.8],[-.5,-1.25,[130,150,255],.2,.55]],shade:[[96,112,220],.02+.12*(1-call)]});
    // tears roll off the chin after the call
    if(t>OFF)for(let i=0;i<5;i++){const u=(t-OFF-.12-i*.13)/.42;if(u>0&&u<1){const p=pr(C,HX,0,HZ);kg.save();kg.translate(p.x,p.y);kg.scale(p.s,p.s);tear(kg,P.head[0]+(i%2?.1:-.08),lerp(P.head[1]+.14,-.72,u*u),1-u*.3,.8);kg.restore()}}
    // phone
    if(dive<.02){const p=pr(C,f.x,f.y,f.z);if(call>0)glow(kg,p.x,p.y,p.s*.55,[255,176,110],.5*call);ponsel(kg,p.x,p.y,PH.w*p.s,f.rot+.02*Math.sin(t*1.4),call,layar(t));const q=pr(C,f.x-.105,f.y-.1,f.z);disc(kg,'#fff',q.x,q.y,.034*q.s,.026*q.s,.5)}
    // hearts float out of the call
    for(let i=0;i<7;i++){const t0=3.0+i*.62,u=(t-t0)/1.9;if(u<=0||u>=1||t>OFF)continue;const p=pr(C,PH.x-.05-.32*u*(1+.4*Math.sin(i)),PH.y+.2+.5*u,PH.z);kg.save();kg.globalAlpha=Math.sin(Math.PI*u)*call;glow(kg,p.x,p.y,p.s*.14,ROSE,.5);kg.fillStyle='#ff8fb6';kg.translate(p.x,p.y);kg.rotate(.3*Math.sin(t*3+i));HEART(kg,p.s*(.026+.012*(i%3)));kg.restore()}
    K.kipas(kg,C,.98,.0,t)};
  clear(kg);inside();
  if(C.z<K.ZF-.3){K.kotaBesar(o,C,t,{isi:()=>{const q=[[-1.05,-.02],[1.05,-.02],[1.05,2.35],[-1.05,2.35]].map(([x,y])=>pr(C,x,y,K.ZF));o.save();o.beginPath();q.forEach((a,i)=>o[i?'lineTo':'moveTo'](a.x,a.y));o.closePath();o.clip();o.drawImage(KC,0,0);o.fillStyle='rgba(90,110,220,.1)';o.fillRect(0,0,W,H);K.kaca(o,q,t,1,60);o.fillStyle='rgba(210,222,255,.08)';o.beginPath();o.moveTo(q[3].x+(q[2].x-q[3].x)*.1,q[3].y);o.lineTo(q[3].x+(q[2].x-q[3].x)*.34,q[3].y);o.lineTo(q[0].x+(q[1].x-q[0].x)*.12,q[0].y);o.lineTo(q[0].x-20,q[0].y);o.fill();o.restore()}});drops(o,t,1,1);drops(o,t,2,1.1)}
  else o.drawImage(KC,0,0);
  // the glass passes the lens: big sliding drops and a soft flash
  const gp=win(t,1.62,2.1,.38);if(gp>0){o.save();o.globalAlpha=gp;for(let i=0;i<46;i++){const x=sR(i,91)*W,y=((sR(i,92)*2100+t*260*(.4+sR(i,93)))%2100)-90,r=10+34*sR(i,94)**2;const q=o.createRadialGradient(x-r*.3,y-r*.4,1,x,y,r);q.addColorStop(0,'rgba(245,248,255,.75)');q.addColorStop(.35,'rgba(160,185,255,.22)');q.addColorStop(.85,'rgba(120,140,240,.12)');q.addColorStop(1,'rgba(220,230,255,.4)');o.fillStyle=q;o.beginPath();o.ellipse(x,y,r*.86,r,0,0,TAU);o.fill()}o.restore();glow(o,540,900,1300,[150,170,255],.2*gp)}
  // out-of-focus curtain edges close to the lens
  if(t>1.9)tirai(o,t,sm((t-1.9)/.5)*(1-dive));
  debu(o,t,26,mixc([170,190,255],[255,200,150],call),.4*sm((t-1.8)/.6)*(1-dive));
  // dive: dark screen fills the frame, the tear hits it
  if(dive>=.02){const p=pr(C,f.x,f.y,f.z);ponsel(o,p.x,p.y,PH.w*p.s,f.rot,0,()=>{});const s=p.s*.12,u=cl((t-9.95)/.5),tx=p.x-p.s*.07*(1-sm(u*1.3)),ty=lerp(p.y-p.s*.4,p.y-p.s*.02,u*u);if(u<1&&u>0){o.save();o.translate(tx,ty);const r=p.s*.022;o.scale(r*22,r*22);tear(o,0,0,1,1);o.restore()}
    riak(o,p.x,p.y-p.s*.02,t-10.45,p.s*.5);const w=sm((t-10.46)/.14);glow(o,p.x,p.y,300+1200*w,[255,190,130],.9*w)}
  capGelap(o,[8,11,38],.42*sm((t-1.6)/.8)*(1-dive));vig(o,.55);bloom(o,.5)}
function tirai(o,t,a){if(a<=0)return;o.save();o.globalAlpha=a;for(const s of[-1,1]){const x=s<0?0:W,w=(46+16*Math.sin(t*.9+s))*-s;const q=o.createLinearGradient(x,0,x+w*1.9,0);q.addColorStop(0,'rgba(44,36,96,.95)');q.addColorStop(.5,'rgba(52,44,112,.6)');q.addColorStop(1,'rgba(52,44,112,0)');o.fillStyle=q;o.beginPath();o.moveTo(x,0);for(let i=0;i<=16;i++)o.lineTo(x+w*1.9+10*Math.sin(t*1.4+i*.55),i*120);o.lineTo(x,H);o.fill()}o.restore()}
function riak(g,x,y,u,s){if(u<=0)return;for(let k=0;k<4;k++){const r=s*(u*2.4-k*.13);if(r<=0)continue;const a=cl(1-u*1.1)*(1-k*.2);g.strokeStyle=`rgba(255,206,160,${a})`;g.lineWidth=Math.max(2,s*.012);g.beginPath();g.ellipse(x,y,r,r*.92,0,0,TAU);g.stroke()}glow(g,x,y,s*(.3+2.6*u),[255,180,120],.8*cl(1-u*.8));for(let i=0;i<12;i++){const a=-Math.PI*(i+.5)/12,v=u*(1+1.6*sR(i,17));disc(g,`rgba(255,232,214,${cl(1-u*2)})`,x+Math.cos(a)*s*v,y+Math.sin(a)*s*v+s*v*v*1.1,s*.012)}}
module.exports={frame1,riak,tirai,DUDUK,PH};
