# Builds pustaka.js: the drawing helpers reused from "Cuma Kamu yang Membaca Semuanya".
import re,sys
src=open('../../referensi/animasi/source/scene10.js',encoding='utf8').read().split('\n')
new=re.compile(r'^(function|async|const|let|for|//|[A-Za-z_])'); blocks=[];cur=None
for l in src:
    if new.match(l):
        if cur: blocks.append(cur)
        cur=[l]
    elif cur is not None: cur.append(l)
blocks.append(cur)
want='''createCanvas W seed rr cl ease mixc ROSE cam pr poly wall floor glow SHOPZ far lamps cars city car lamp HK charBox boxes makePerson people person crowd
pages PH pagePos page rain drops mk clear blurTo crowdBlur ripples T0 zone fin HEART at st rrct disc lids floorY curtain sR vig capDark F1 flip mkc hex NIGHT FR fig lp mixP flick me6 STAND at6 tear FK F_ half shiftP walkP gl crane8'''.split()
out=[];got=set()
def names(l):
    m=re.match(r'^function (\w+)',l)
    if m: return [m[1]]
    m=re.match(r'^(?:const|let) (.*)',l)
    if not m: return []
    s=m[1]
    if s.startswith('{'): return re.findall(r'\w+',s.split('}')[0])
    return [re.match(r'\w+',s)[0]] if re.match(r'\w+',s) else []
for i,b in enumerate(blocks):
    n=names(b[0])
    hit=[x for x in n if x in want and x not in got]
    loop=b[0].startswith('for(') and re.search(r'blds\.push|cars\.push',' '.join(b))
    if hit or loop: out.append('\n'.join(b)); got.update(hit)
print('missing',[w for w in want if w not in got])
open('pustaka_mentah.js','w',encoding='utf8').write('\n'.join(out)+'\n')
# ---- changes for this video: blinking hero, hijab / peci family members ----
s=open('pustaka_mentah.js',encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)>=1,a; s=s.replace(a,b,1)
rep("g.arc(e+k*23*u,ey,12.5*u,Math.PI*.15,Math.PI*.85)","g.ellipse(e+k*23*u,ey+.012*(o.blink||0),12.5*u,12.5*u*(1-.8*(o.blink||0)),0,Math.PI*.15,Math.PI*.85)")
i=s.index("function fig("); head,fg_=s[:i],s[i:]
s=fg_
rep("g.fillStyle=hr;if(f.st==='cap')","""if(f.st==='hijab'){g.fillStyle=hr;g.beginPath();g.moveTo(-.17,-.02);g.bezierCurveTo(-.19,-.25,.19,-.25,.17,-.02);g.bezierCurveTo(.18,.14,.26,.2,.24,.34);g.quadraticCurveTo(0,.46,-.24,.34);g.bezierCurveTo(-.26,.2,-.18,.14,-.17,-.02);g.fill();st(g,.012,tc('#ffffff',0).replace(',1)',',.22)'),[[-.14,.17],[.04,.26],[.17,.2]]);disc(g,sk,d*.025,.012,.122,.132)}
  else if(f.st==='peci'){g.fillStyle=hr;g.beginPath();g.arc(0,-.01,.158,Math.PI*.93,TAU*1.035);g.lineTo(.12,-.07);g.lineTo(-.12,-.07);g.fill();g.fillStyle=tc('#3a2c4a');g.beginPath();g.moveTo(-.15,-.07);g.lineTo(-.125,-.2);g.quadraticCurveTo(0,-.235,.125,-.2);g.lineTo(.15,-.07);g.quadraticCurveTo(0,-.035,-.15,-.07);g.fill();st(g,.03,hr,[[ex-.055,.062],[ex,.05],[ex+.055,.062]])}
  else{g.fillStyle=hr;if(f.st==='cap')""")
rep("  const ink=tc('#5a2f45',.5)","  }const ink=tc('#5a2f45',.5)")
rep(";if(f.st==='glasses'){g.strokeStyle=ink",";if(f.st==='glasses'||f.gl){g.strokeStyle=ink")
# seated / crying family members, moustache, custom legs
rep("const leg=(q,s)=>{","const leg=(q,s)=>{if(o.sit){const c=s<0?tc(mixc(hex(o.bot||f.bot),[24,16,48],.25)):bot,K=o.sit===1?[[s*.13,hy+.06],[s*.13,hy+.5]]:[[o.sit*.4+s*.02,hy-.3+s*.03],[o.sit*(.55+s*.05),hy+.06]];st(g,.1,c,[[s*.06,hy],...K]);st(g,.085,tc('#2c2148'),[K[1],[K[1][0]+(o.sit===1?s*.03:o.sit*.08),K[1][1]]]);return}")
rep("return}const a=wk?Math.cos(ph+q)*.3*(d||1):0,l=","return}if(o.ft){const F=o.ft[s<0?0:1],y=-F[1];st(g,.1,s<0?tc(mixc(hex(o.bot||f.bot),[24,16,48],.25)):bot,[[s*.05,hy],[(s*.05+F[0])/2+.045,(hy+y)/2+.02],[F[0],y-.04]]);st(g,.085,tc('#2c2148'),[[F[0],y-.035],[F[0]+.07,y-.035]]);return}const a=wk?Math.cos(ph+q)*.3*(d||1):0,l=")
rep("leg(Math.PI,-1);leg(0,1);","leg(Math.PI,-1);leg(0,1);if(o.bend){g.translate(0,hy);g.rotate(o.bend);g.translate(0,-hy)}")
rep("if(o.plain){","if(o.fr){g.arc(ex,.112,.032,Math.PI*1.15,Math.PI*1.85)}else if(o.plain){")
rep("g.restore();if(o.frontArms)","if(f.ms)st(g,.026,hr,[[ex-.05,.06],[ex,.048],[ex+.05,.06]]);if(o.tr)for(const k of[-.052,.052]){st(g,.014,`rgba(150,200,255,${.75*o.tr})`,[[ex+k,.055],[ex+k*1.1,.13]]);const q=(t*.7+(k>0?.4:0))%1;disc(g,`rgba(215,235,255,${o.tr*(1-q*.4)})`,ex+k*1.08,.055+.08*q,.012,.017)}g.restore();if(o.frontArms)")
s=head+s
# hero seen from behind
i_=s.index("function me6(");h2,s=s[:i_],s[i_:]
rep("g.stroke();g.restore();\n  const dm=","g.stroke();if(o.back){g.fillStyle=F;g.beginPath();g.arc(0,0,62*u,0,TAU);g.fill()}g.restore();\n  const dm=")
s=h2+s
# "if" chain inside the else keeps its own braces; the closing brace sits before `const ink`
names_=set()
for l in s.split('\n'):
    m=re.match(r'^function (\w+)',l)
    if m: names_.add(m[1])
extra=open('tambahan.js',encoding='utf8').read()
for l in extra.split('\n'):
    m=re.match(r'^(?:async )?function (\w+)',l) or re.match(r'^const (\w+)=',l)
    if m: names_.add(m[1])
names_|=set('createCanvas W H FPS TAU rr pick cl lerp ease sine mixc rgb ROSE ICE CREAM wall floor SHOPZ blds far lamps cars HK people pages rain mk A B S O a b sg o hg clear sm fin HEART at st rrct disc lids floorY sR vig capDark F1 fg mkc hex tc FR lp mixP STAND at6 tear FK F_ half shiftP walkP gl R zone'.split())
names_-={'cam','makePerson'}
s='// GENERATED by ambil_pustaka.py: helpers from "Cuma Kamu yang Membaca Semuanya" + tambahan.js\n'+s+extra+'\nmodule.exports={'+','.join(sorted(names_))+',setNight:v=>{NIGHT=v}};\n'
open('pustaka.js','w',encoding='utf8').write(s)
import os; os.remove('pustaka_mentah.js')
