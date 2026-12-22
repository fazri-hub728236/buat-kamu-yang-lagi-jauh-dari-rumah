// node render.js sheet <out.png> <cols> <w> t1 t2 ... | range <f0> <f1> (raw rgba to stdout)
const fs=require('fs'),{createCanvas}=require('@napi-rs/canvas');const {W,H,O,o,clear}=require('./pustaka.js');
const SC=[[1,10.6],[2,22.3],[3,36],[4,46],[5,63.2],[6,70.6],[7,80.7],[8,84.6],[9,100.2],[10,108.2],[11,121.6],[12,133.6],[13,141],[14,999]],M={};
const adegan=k=>M[k]||(M[k]=require(`./adegan${k}.js`)['frame'+k]);
function frame(n){const t=(n+.0001)/30;clear(o);o.fillStyle='#070a22';o.fillRect(0,0,W,H);adegan(SC.find(s=>n<Math.round(s[1]*30))[0])(t,o);o.setTransform(1,0,0,1,0,0);o.globalAlpha=1;o.globalCompositeOperation='source-over'}
const [,,m,...a]=process.argv;
if(m==='sheet'){const [out,c,w,...T]=a,cw=+w,ch=Math.round(cw*16/9),C=createCanvas(cw*+c,ch*Math.ceil(T.length/+c)),g=C.getContext('2d');const t0=Date.now();T.forEach((t,i)=>{frame(Math.round(t*30));g.drawImage(O,(i%c)*cw,Math.floor(i/c)*ch,cw,ch)});fs.writeFileSync(out,C.toBuffer('image/png'));console.log('ms/frame',Math.round((Date.now()-t0)/T.length))}
else if(m==='range')for(let i=+a[0];i<+a[1];i++){frame(i);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}
