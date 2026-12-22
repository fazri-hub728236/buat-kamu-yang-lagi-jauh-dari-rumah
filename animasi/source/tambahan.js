// ===================== new helpers for "Buat Kamu yang Lagi Jauh dari Rumah" =====================
const BAPAK={top:'#5f8f8a',bot:'#4a4058',hair:'#8d8391',skin:'#c98f6c',st:'peci',gl:1};
const IBU={top:'#8a64ac',bot:'#6d4a80',hair:'#c9486f',skin:'#f0b890',st:'hijab'};
const ADIK={top:'#f0b45e',bot:'#5a4a86',hair:'#4d3040',skin:'#e6ab84',st:'curly'};
const win=(t,a,b,f=.3)=>sm((t-a)/f)*(1-sm((t-b)/f));                    // 1 between a and b
const blinkK=(t,s=0)=>{const p=3.1,u=((t+s)%p)-1.2-.5*sR(Math.floor((t+s)/p),7);return u>0&&u<.2?Math.sin(Math.PI*u/.2):0};
const hh=(C,t,k=1)=>{const d={...C};d.x+=k*(.011*Math.sin(t*.83)+.006*Math.sin(t*2.1+1));d.y+=k*(.009*Math.sin(t*1.07+2)+.004*Math.sin(t*2.6));d.hy+=k*3*Math.sin(t*.9+1);return fin(d)}; // handheld drift
const kilat=t=>{const u=t-23.4;return u<0?0:Math.min(1,u/.07)*(.62*Math.exp(-u*3.4)+.38*Math.exp(-Math.pow((u-.34)/.13,2)))};
const lay=(w,h)=>{const c=createCanvas(w,h);return [c,c.getContext('2d')]};
const [LC,lg]=lay(W,H),[BC,bcg]=lay(270,480),[BD,bdg]=lay(270,480),[HC,hcg]=lay(W,H);
function bloom(g,k,r=7){ // soft bloom: squared brightness, blurred, added
  bcg.globalCompositeOperation='copy';bcg.drawImage(g.canvas,0,0,270,480);bcg.globalCompositeOperation='multiply';bcg.drawImage(BC,0,0);
  bdg.globalCompositeOperation='copy';bdg.filter=`blur(${r}px)`;bdg.drawImage(BC,0,0);bdg.filter='none';
  g.save();g.globalCompositeOperation='screen';g.globalAlpha=k;g.imageSmoothingQuality='high';g.drawImage(BD,0,0,W,H);g.restore()}
function hero3(g,C,X,Y,Z,P,t,o={}){ // posed character in 3D with light from one side; o.rim=[screen dx,dy(m), colour, amount]
  const p=pr(C,X,Y,Z);if(p.D<.4)return p;const h=hcg;clear(h);h.save();h.translate(p.x,p.y);h.scale(p.s*(o.sc||1),p.s*(o.sc||1));me6(h,P,t,{dim:0,...o});h.restore();
  h.save();h.globalCompositeOperation='source-atop';if(o.shade){h.fillStyle=rgb(o.shade[0],o.shade[1]);h.fillRect(0,0,W,H)}
  for(const r of o.rims||[]){const x=p.x+r[0]*p.s,y=p.y+r[1]*p.s,q=h.createRadialGradient(x,y,0,x,y,r[4]*p.s);q.addColorStop(0,rgb(r[2],r[3]));q.addColorStop(.45,rgb(r[2],r[3]*.45));q.addColorStop(1,rgb(r[2],0));h.fillStyle=q;h.fillRect(0,0,W,H)}h.restore();
  const hx=p.x+P.neck[0]*p.s,hy=p.y+(P.neck[1]+.15)*p.s;glow(g,hx,hy,p.s*1.05,[176,190,255],o.aura??.3);g.drawImage(HC,0,0);
  const d=o.dim??0;glow(g,hx,hy+.04*p.s,p.s*(.3+.05*Math.sin(t*2.4)),ROSE,.42*(1-d));return p}
function bubble(g,x,y,s,a,k,t){ // speech bubble with an icon: bowl, check
  if(a<=0)return;const q=a<1?a*(1+.5*Math.sin(Math.PI*a)):1;g.save();g.translate(x,y+5*Math.sin(t*2.2));g.scale(s*q,s*q);g.lineCap=g.lineJoin='round';
  g.fillStyle='rgba(60,20,50,.28)';g.beginPath();g.roundRect(-96,-70,200,150,54);g.fill();g.fillStyle='#fff6f0';g.beginPath();g.roundRect(-100,-78,200,150,54);g.fill();g.beginPath();g.moveTo(-30,60);g.quadraticCurveTo(-40,98,-72,108);g.quadraticCurveTo(-8,106,18,62);g.fill();
  if(k==='bowl'){g.fillStyle='#fff';for(const[i,j]of[[-22,-6],[0,-16],[22,-6]])disc(g,'#ffe9c4',i,j,24,20);g.fillStyle='#ef6f86';g.beginPath();g.moveTo(-56,2);g.lineTo(56,2);g.quadraticCurveTo(50,48,18,50);g.lineTo(-18,50);g.quadraticCurveTo(-50,48,-56,2);g.fill();for(const i of[-20,4,28]){g.strokeStyle='rgba(240,150,120,.8)';g.lineWidth=5;g.beginPath();for(let j=0;j<=8;j++)g.lineTo(i+5*Math.sin(j*.9-t*4+i),-32-j*3.4);g.stroke()}}
  else{g.strokeStyle='#ef6f86';g.lineWidth=17;g.beginPath();g.moveTo(-36,-2);g.lineTo(-8,24);g.lineTo(42,-34);g.stroke()}
  g.restore()}
function capGelap(g,c,k){const q=g.createLinearGradient(0,0,0,680);q.addColorStop(0,rgb(c,k*.6));q.addColorStop(.35,rgb(c,k));q.addColorStop(.78,rgb(c,k));q.addColorStop(1,rgb(c,0));g.fillStyle=q;g.fillRect(0,0,W,680)}
function debu(g,t,n,c,a,sd=0,up=14){for(let i=0;i<n;i++){const x=sR(i,801+sd)*W+26*Math.sin(t*.6+i),y=((sR(i,802+sd)*2000-t*up*(1+sR(i,804+sd)))%2000+2000)%2000-40;glow(g,x,y,5+9*sR(i,803+sd),c,a*(.45+.55*Math.sin(t*1.6+i*2.3)**2))}}
function teko(g,x,y,rot,s=1){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);const q=g.createLinearGradient(-.13,0,.13,0);q.addColorStop(0,'rgba(170,205,255,.85)');q.addColorStop(.5,'rgba(110,150,235,.72)');q.addColorStop(1,'rgba(200,222,255,.9)');g.fillStyle=q;g.beginPath();g.moveTo(-.17,-.19);g.lineTo(.1,-.19);g.lineTo(.12,.17);g.quadraticCurveTo(0,.21,-.12,.17);g.closePath();g.fill();rrct(g,'#dfe8ff',-.12,-.23,.23,.045,.02);g.strokeStyle='#cddaff';g.lineWidth=.03;g.beginPath();g.arc(.12,-.01,.1,-1.35,1.35);g.stroke();st(g,.014,'rgba(255,255,255,.7)',[[-.09,-.1],[-.075,.1]]);g.restore()}
function sosokKaca(g,x,y,w,h,lv,t,mem){ // glass of water; the family table shows inside the water (mem 0..1)
  g.save();g.translate(x,y);const path=()=>{g.beginPath();g.moveTo(-w/2,-h);g.lineTo(w/2,-h);g.lineTo(w*.4,-h*.03);g.quadraticCurveTo(0,h*.03,-w*.4,-h*.03);g.closePath()};
  path();g.fillStyle='rgba(150,185,255,.16)';g.fill();const wy=-h*.06-(h*.78)*lv,amp=h*.012*(1+3*win(t,18.45,19.1,.2));
  if(lv>0){g.save();path();g.clip();g.beginPath();g.moveTo(-w,0);for(let i=0;i<=14;i++)g.lineTo(-w/2+w*i/14,wy+amp*Math.sin(i*1.1+t*9));g.lineTo(w,h*.05);g.lineTo(-w,h*.05);g.clip();
    const q=g.createLinearGradient(0,wy,0,0);q.addColorStop(0,'#8fc0ff');q.addColorStop(1,'#3f6fd2');g.fillStyle=q;g.fillRect(-w,wy-20,2*w,h*1.2);
    if(mem>0){g.globalAlpha=mem;const m=g.createLinearGradient(0,wy,0,0);m.addColorStop(0,'#ffcf8a');m.addColorStop(.6,'#f08a6a');m.addColorStop(1,'#b04e66');g.fillStyle=m;g.fillRect(-w,wy-20,2*w,h*1.2);g.save();g.translate(w*.02*Math.sin(t*5),-h*.13);g.scale(h*.52,h*.52);g.transform(1,0,.05*Math.sin(t*6),1,0,0);[[BAPAK,-.36,.94],[ADIK,0,.74],[IBU,.36,.92]].forEach(([f,X,H_],i)=>{g.save();g.translate(X,.72);fig(g,f,{h:H_*.95,laugh:i===1,ph:i,R:[.2,-1.0],L:[-.2,-1.0]},t);g.restore()});rrct(g,'#a8505e',-.62,-.02,1.24,.3,.03);for(const X of[-.32,0,.32])disc(g,'#fff0e2',X,-.04,.1,.03);g.restore();g.globalAlpha=1}
    for(let i=0;i<12;i++){const u=(t*1.1+sR(i,811))%1;disc(g,'rgba(235,246,255,.75)',(sR(i,812)-.5)*w*.72,lerp(-h*.05,wy,u),2+3*sR(i,813))}g.restore();
    g.fillStyle='rgba(225,240,255,.8)';g.beginPath();g.ellipse(0,wy,w*.47,h*.025,0,0,TAU);g.fill()}
  g.strokeStyle='rgba(222,234,255,.85)';g.lineWidth=Math.max(2,w*.028);path();g.stroke();g.beginPath();g.ellipse(0,-h,w/2,h*.03,0,0,TAU);g.stroke();g.strokeStyle='rgba(255,255,255,.65)';g.lineWidth=w*.045;g.lineCap='round';g.beginPath();g.moveTo(-w*.34,-h*.86);g.lineTo(-w*.28,-h*.25);g.stroke();g.restore()}
function ponsel(g,x,y,w,rot,on,draw,o={}){ // phone, centre x,y; draw(g,sw,sh) paints the lit screen
  const h=w*(o.r||1.95),r=w*.12,m=w*.035;g.save();g.translate(x,y);g.rotate(rot);g.fillStyle='rgba(3,5,20,.45)';g.beginPath();g.roundRect(-w/2+w*.03,-h/2+w*.05,w,h,r);g.fill();
  const q=g.createLinearGradient(-w/2,0,w/2,0);q.addColorStop(0,'#8d9be0');q.addColorStop(.06,'#2a2f63');q.addColorStop(.94,'#23274f');q.addColorStop(1,'#7f8cd2');g.fillStyle=q;g.beginPath();g.roundRect(-w/2,-h/2,w,h,r);g.fill();
  g.beginPath();g.roundRect(-w/2+m,-h/2+m,w-2*m,h-2*m,r-m*.7);g.save();g.clip();const d=g.createLinearGradient(0,-h/2,0,h/2);d.addColorStop(0,'#111838');d.addColorStop(1,'#060a1e');g.fillStyle=d;g.fillRect(-w/2,-h/2,w,h);
  if(on>0){g.save();g.globalAlpha*=on;g.translate(-w/2+m,-h/2+m);draw(g,w-2*m,h-2*m);g.restore()}
  if(on<1){g.fillStyle=`rgba(170,190,255,${.09*(1-on)})`;g.beginPath();g.moveTo(-w*.1,-h/2);g.lineTo(w*.28,-h/2);g.lineTo(-w*.18,h/2);g.lineTo(-w*.5,h/2);g.fill()}g.restore();
  g.fillStyle='#0b0f2a';g.beginPath();g.roundRect(-w*.11,-h/2+m*1.9,w*.22,w*.05,w*.025);g.fill();g.restore()}
function kucing(g,t,c1='#8f93cf',c2='#6a6eb4'){const b_=1+.04*Math.sin(t*2.1);disc(g,'rgba(5,8,28,.35)',0,.01,.3,.04);disc(g,c1,.02,-.11,.25,.12*b_);for(const k of[-.02,.07,.15]){g.strokeStyle=c2;g.lineWidth=.022;g.beginPath();g.moveTo(k,-.11-.1*b_);g.quadraticCurveTo(k+.03,-.16,k+.02,-.11);g.stroke()}
  g.strokeStyle=c2;g.lineWidth=.05;g.beginPath();g.moveTo(.24,-.07);g.quadraticCurveTo(.4,-.02+.03*Math.sin(t*1.7),.46,-.13+.05*Math.sin(t*1.7));g.stroke();disc(g,c1,-.19,-.1,.1,.085);g.fillStyle=c1;const e=.015*Math.max(0,Math.sin(t*2.7))**8;for(const k of[-.25,-.14]){g.beginPath();g.moveTo(k-.04,-.15);g.lineTo(k+.005+e,-.24);g.lineTo(k+.045,-.15);g.fill()}lids(g,'#2c2f68',-.195,-.105,.036,.018,.01)}
function jemuran(g,C,x0,x1,y,z,t,sd=0){const N=6,sag=u=>y-.16*4*u*(1-u)*.5;for(let i=0;i<20;i++){const p=pr(C,lerp(x0,x1,i/20),sag(i/20),z),q=pr(C,lerp(x0,x1,(i+1)/20),sag((i+1)/20),z);st(g,Math.max(1.5,p.s*.008),'#5a68ae',[[p.x,p.y],[q.x,q.y]])}
  for(let i=0;i<N;i++){const u=(i+.6)/N,c=['#4d5da8','#7a5590','#3f6a9a','#8a5a80','#5a70b8','#5b4d96'][(i+sd)%6];at(g,C,lerp(x0,x1,u),sag(u),z,g=>{g.rotate(.05*Math.sin(t*1.3+i*1.7));g.fillStyle=c;const w=.15,h=.42;if(i%3===1){g.beginPath();g.moveTo(-.1,0);g.lineTo(.1,0);for(let k=0;k<=5;k++)g.lineTo(.1+.012*Math.sin(t*2+k+i),.1*k);g.lineTo(-.1,.5);g.fill()}else{g.beginPath();g.moveTo(-w*.5,0);g.lineTo(-w*1.35,.1);g.lineTo(-w*1.1,.2);g.lineTo(-w*.8,.15);g.lineTo(-w*.8+.02*Math.sin(t*2+i),h);g.lineTo(w*.8+.02*Math.sin(t*2+i),h);g.lineTo(w*.8,.15);g.lineTo(w*1.1,.2);g.lineTo(w*1.35,.1);g.lineTo(w*.5,0);g.quadraticCurveTo(0,.06,-w*.5,0);g.fill()}rrct(g,'#c5cdf6',-.07,-.02,.018,.05,.005);rrct(g,'#c5cdf6',.05,-.02,.018,.05,.005)})}}
