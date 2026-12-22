// node render.js still <t> <out.png> [scale] | sheet <out.png> <cols> <w> t1 t2 ... | range <f0> <f1> (raw rgba to stdout)
const fs=require('fs'),{createCanvas}=require('@napi-rs/canvas');const {W,H,O,o,clear}=require('./pustaka.js');
const {frame1}=require('./adegan1.js');let S2,S3;try{S2=require('./adegan2.js')}catch(e){if(e.code!=='MODULE_NOT_FOUND')throw e}try{S3=require('./adegan3.js')}catch(e){if(e.code!=='MODULE_NOT_FOUND')throw e}
function frame(n){const t=(n+.0001)/30;clear(o);o.fillStyle='#070a22';o.fillRect(0,0,W,H);if(n<318)frame1(t,o);else if(n<669)S2.frame2(t,o);else S3.frame3(t,o);o.setTransform(1,0,0,1,0,0);o.globalAlpha=1;o.globalCompositeOperation='source-over'}
const [,,m,...a]=process.argv;
if(m==='sheet'){const [out,c,w,...T]=a,cw=+w,ch=Math.round(cw*16/9),C=createCanvas(cw*+c,ch*Math.ceil(T.length/+c)),g=C.getContext('2d');const t0=Date.now();T.forEach((t,i)=>{frame(Math.round(t*30));g.drawImage(O,(i%c)*cw,Math.floor(i/c)*ch,cw,ch)});fs.writeFileSync(out,C.toBuffer('image/png'));console.log('ms/frame',(Date.now()-t0)/T.length)}
else if(m==='range')for(let i=+a[0];i<+a[1];i++){frame(i);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}
