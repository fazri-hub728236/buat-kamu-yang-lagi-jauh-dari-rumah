# teks.py: chunks of Naskah.txt + word times from Transkrip.json -> caption.json + "Teks Naskah.srt"
import json,re,difflib
R='../../'
C='''Pernah nggak… kamu bilang
"aku [baik-baik aja] di sini,"
lalu [menangis] setelah teleponnya ditutup?
Orang rumah tanya, "[Sudah makan]?"
Kamu jawab, "[sudah]."
Padahal malam itu,
kamu cuma minum [air putih],
lalu [memaksa diri] untuk tidur.
Di kota ini, nggak ada yang [mengetuk pintu]
waktu kamu [sakit].
Nggak ada [suara dari dapur]
waktu kamu bangun.
Cuma ada [kamar kecil],
dan kamu… yang belajar kuat [sendirian].
Dulu, kamu ingin cepat-cepat
[pergi] dari [rumah].
Sekarang, kamu rela [menukar apa saja],
demi [satu sore biasa] di sana.
Dan yang paling menakutkan
[bukan rindunya].
Tapi setiap kali kamu [pulang],
selalu ada yang [berubah].
Rambut yang [makin putih].
Langkah yang [makin pelan].
Atau [satu kursi]…
yang sekarang [kosong].
Kamu sedang [mengejar masa depan]…
sementara waktu, diam-diam
mengambil [rumah] yang kamu kenal.
Kamu tahu?
Waktu kamu bilang "aku [baik-baik aja],"
mereka menjawab, "[kami juga]."
[Mereka juga bohong].
Kalian saling menyembunyikan [air mata],
karena [saling sayang].
Dan kalau orang yang paling kamu [rindukan]
sudah nggak bisa kamu [telepon lagi]…
rindumu nggak [sia-sia].
Caramu [bertahan] hari ini,
adalah [bagian dari mereka]
yang [masih hidup] di dalam kamu.
Dengar, ya.
Kamu [nggak lemah] karena rindu.
[Rindu] itu tanda,
kamu pernah punya tempat yang [hangat].
Jadi [bertahanlah] sedikit lagi.
[Makan] yang benar.
[Istirahat] yang cukup.
Dan kalau masih ada yang bisa kamu [hubungi]
malam ini, bilang aja,
"[aku kangen]."
Kamu pergi sejauh ini,
bukan untuk [melupakan rumah].
Kamu pergi, supaya suatu hari…
kamu bisa [pulang] dengan bangga.
Dan sampai hari itu datang,
jadilah [rumah] untuk dirimu sendiri.
[Peluk dirimu] pelan-pelan, ya.'''.split('\n')
plain=[re.sub(r'[\[\]]','',c) for c in C]
nas=' '.join(open(R+'Naskah.txt',encoding='utf-8-sig').read().split('\n',1)[1].split())
assert ' '.join(plain)==nas,[ (a,b) for a,b in zip(' '.join(plain).split(),nas.split()) if a!=b][:5]
W=json.load(open(R+'Transkrip.json',encoding='utf-8-sig'))
L=[];T=[]
for w in W:
    q=re.sub(r'[^a-z]','',w['kata'].lower())
    for i,ch in enumerate(q): L.append(ch);T.append((w['mulai']+(w['selesai']-w['mulai'])*i/len(q),w['mulai']+(w['selesai']-w['mulai'])*(i+1)/len(q)))
N=[];own=[]
for i,p in enumerate(plain):
    for ch in re.sub(r'[^a-z]','',p.lower()): N.append(ch);own.append(i)
M={}
for a,b,n in difflib.SequenceMatcher(None,N,L,autojunk=False).get_matching_blocks():
    for k in range(n): M[a+k]=b+k
print('letters matched',len(M),'of',len(N))
out=[]
for i,p in enumerate(plain):
    ix=[k for k in range(len(N)) if own[k]==i];got=[k for k in ix if k in M];f,l=got[0],got[-1]
    out.append(dict(n=i+1,s=T[M[f]][0],e=T[M[l]][1],text=C[i],miss=(f-ix[0],ix[-1]-l)))
for i,c in enumerate(out):
    nx=out[i+1]['s'] if i+1<len(out) else 146
    c['a']=round(max(0,c['s']-.06),3);c['b']=round(min(nx-.06,max(c['e']+.45,c['a']+1.0)),3)
    if 'juga bohong' in c['text']: c['b']=80.6;c['besar']=1
for i,c in enumerate(out[:-1]): c['b']=min(c['b'],out[i+1]['a'])
for c,p in zip(out,plain): print(c['n'],f"{c['a']:.2f}-{c['b']:.2f} ({c['b']-c['a']:.2f}s)",p,len(p),c['miss'] if any(c['miss']) else '')
json.dump(out,open('caption.json','w',encoding='utf8'),ensure_ascii=False,indent=0)
f=lambda t:'%02d:%02d:%02d,%03d'%(t//3600,t%3600//60,t%60,round(t%1*1000)%1000)
open(R+'Teks Naskah.srt','w',encoding='utf8').write('\n'.join(f"{c['n']}\n{f(c['a'])} --> {f(c['b'])}\n{p}\n" for c,p in zip(out,plain)))
