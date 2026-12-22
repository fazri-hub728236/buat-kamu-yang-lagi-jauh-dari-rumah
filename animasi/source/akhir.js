// captions + watermark (style of the reference final.js)
// node akhir.js chunk in.mkv f0 out.mkv | node akhir.js still in.mkv idx t out.png
const {createCanvas,GlobalFonts,ImageData}=require('@napi-rs/canvas'),fs=require('fs'),{spawn}=require('child_process');
const W=1080,H=1920,FPS=30,SIZE=78,MAXW=940,PINK='#FF9DBB';
GlobalFonts.registerFromPath('C:/Windows/Fonts/Quicksand-Bold.ttf','Cap');GlobalFonts.registerFromPath('C:/Windows/Fonts/Quicksand-Medium.ttf','Mark');
const UP=fs.existsSync('caption_naik.json')?JSON.parse(fs.readFileSync('caption_naik.json','utf8')):{},TERANG=fs.existsSync('caption_terang.json')?JSON.parse(fs.readFileSync('caption_terang.json','utf8')):{};
// hand-picked line breaks (number of words on line 1) so phrases stay together
const POTONG={2:3,8:3,18:4,27:2,28:2,39:2,40:1};
const mc=createCanvas(10,10).getContext('2d');
const CAPS=JSON.parse(fs.readFileSync('caption.json','utf8')).map(c=>{let plain='',hl=[];let on=false;for(const ch of c.text){if(ch==='['){on=true}else if(ch===']'){on=false}else{plain+=ch;hl.push(on)}}
  c.size=(c.besar?92:SIZE)+1;let best=null;const w=[...plain.matchAll(/\S+/g)].map(m=>({s:m.index,t:m[0]})),wd=a=>mc.measureText(a.map(x=>x.t).join(' ')).width;
  while(!best){c.size--;mc.font=`${c.size}px Cap`;if(POTONG[c.n]){const L=[w.slice(0,POTONG[c.n]),w.slice(POTONG[c.n])];if(Math.max(...L.map(wd))<=MAXW)best=L;continue}if(wd(w)<=MAXW)best=[w];else for(let i=1;i<w.length;i++){const L=[w.slice(0,i),w.slice(i)],m=Math.max(...L.map(wd));if(m<=MAXW&&(!best||m<best.m)){best=L;best.m=m}}}
  c.lines=best.map(L=>{const t=L.map(x=>x.t).join(' '),s0=L[0].s,runs=[];for(let i=0;i<t.length;i++){const p=hl[s0+i];if(runs.length&&runs.at(-1).p===p)runs.at(-1).t+=t[i];else runs.push({p,t:t[i]})}return {t,runs,w:mc.measureText(t).width}});c.up=UP[c.n]||0;c.k=TERANG[c.n]??.3;return c});
const PH=700,pic=c=>{if(c.pic)return c.pic;const P=createCanvas(W,PH),g=P.getContext('2d'),LH=c.size*1.2,n=c.lines.length,bw=Math.max(...c.lines.map(l=>l.w)),hh=n*LH/2;
  {const B=createCanvas(W,PH),b=B.getContext('2d');b.filter='blur(52px)';b.fillStyle=`rgba(${c.k>.5?'44,12,44':'6,9,34'},${.45+.3*c.k})`;b.beginPath();b.roundRect(540-bw/2-50,PH/2-hh-24,bw+100,2*hh+48,80);b.fill();g.globalAlpha=.65+.35*c.k;g.drawImage(B,0,0);g.globalAlpha=1}
  g.font=`${c.size}px Cap`;g.textBaseline='alphabetic';c.lines.forEach((l,i)=>{const y=PH/2-hh+LH*(i+.5)+c.size*.335,x0=540-l.w/2;for(const pass of[0,1,2]){let done='';for(const r of l.runs){const x=x0+g.measureText(done).width;g.save();if(pass<2){g.shadowColor='rgba(12,6,34,.85)';g.shadowBlur=pass?8:26;g.shadowOffsetY=2;g.fillStyle='rgb(12,6,34)'}else g.fillStyle=r.p?PINK:'#ffffff';g.fillText(r.t,x,y);g.restore();done+=r.t}}});return c.pic=P};
const WM=(()=>{const P=createCanvas(W,80),g=P.getContext('2d');g.font='34px Mark';g.letterSpacing='1px';const tw=g.measureText('@pelukpelan').width,hw=30,x=540-(hw+12+tw)/2;g.shadowColor='rgba(5,8,32,.55)';g.shadowBlur=6;g.save();g.fillStyle='#ff8fb1';g.translate(x+hw/2,40.5);const s=17.5;g.beginPath();g.moveTo(0,.9*s);g.bezierCurveTo(-1.4*s,-.07*s,-.9*s,-1.1*s,-.1*s,-.57*s);g.quadraticCurveTo(0,-.47*s,.1*s,-.57*s);g.bezierCurveTo(.9*s,-1.1*s,1.4*s,-.07*s,0,.9*s);g.fill();g.restore();g.fillStyle='#ffffff';g.fillText('@pelukpelan',x+hw+12,51);return P})();
const eo=u=>1-(1-u)**3,cl=x=>Math.max(0,Math.min(1,x));
function overlay(g,t){for(const c of CAPS){if(t<c.a-1e-6||t>=c.b-1e-6)continue;const i=eo(cl((t-c.a+1/60)/.2)),u=cl((c.b-t)/.15);g.save();g.globalAlpha=Math.min(i,u);g.drawImage(pic(c),0,470-c.up-PH/2+12*(1-i));g.restore();break}const w=.45*cl((146.2-t)/.5);if(w>0){g.save();g.globalAlpha=w;g.drawImage(WM,0,1520);g.restore()}}
const C=createCanvas(W,H),g=C.getContext('2d'),SZ=W*H*4,[,,m,inp,a,b,d]=process.argv;
const dec=ss=>spawn('ffmpeg',['-v','error',...(ss?['-ss',String(ss)]:[]),'-i',inp,...(m==='still'?['-frames:v','1']:[]),'-pix_fmt','rgba','-f','rawvideo','-'],{stdio:['ignore','pipe','inherit']});
(async()=>{if(m==='daftar'){for(const c of CAPS)console.log(c.n,c.size,c.lines.map(l=>l.t).join(' / '));return}
  const p=dec(m==='still'?Math.max(0,(+a-.4)/FPS):0);let buf=Buffer.allocUnsafe(SZ),n=0,f=0,enc;if(m==='chunk')enc=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1080x1920','-r','30','-i','-','-c:v','libx264','-qp','0','-preset','ultrafast',b],{stdio:['pipe','inherit','inherit']});
  for await(const ch of p.stdout){let q=0;while(q<ch.length){const k=Math.min(SZ-n,ch.length-q);ch.copy(buf,n,q,q+k);n+=k;q+=k;if(n===SZ){n=0;g.putImageData(new ImageData(new Uint8ClampedArray(buf),W,H),0,0);if(m==='still'){overlay(g,+b);const S=createCanvas(432,768);S.getContext('2d').drawImage(C,0,0,432,768);fs.writeFileSync(d,S.toBuffer('image/png'));return}
    overlay(g,(+a+f)/FPS);f++;const o=g.getImageData(0,0,W,H).data;if(!enc.stdin.write(Buffer.from(o.buffer,o.byteOffset,o.byteLength)))await new Promise(r=>enc.stdin.once('drain',r))}}}
  if(enc){enc.stdin.end();await new Promise((r,j)=>enc.on('close',c=>c?j(Error('ffmpeg '+c)):r()))}})();
