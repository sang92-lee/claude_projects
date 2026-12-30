# 지금 여는 화면 그림에서 글자만 떼어 투명 그림으로 만든다 (윗줄, 이름 따로)
from PIL import Image, ImageFilter, ImageChops
import numpy as np, sys
S='/Users/sanghyeok/claude-projects/tteugaebang/src/files/'
for lang,f in (('ko','hello.jpg'),('en','hello.en.jpg'),('ja','hello.ja.jpg')):
    im=Image.open(S+f).convert('RGB'); a=np.asarray(im).astype(float)[1104:]
    bg=a[:8].reshape(-1,3).mean(0); d=np.abs(a-bg).sum(2); tx=a[d>d.max()*.9].mean(0)
    m=np.clip(d/np.abs(tx-bg).sum(),0,1)
    rows=np.where(m.max(1)>.5)[0]
    # 줄 나누기
    best=(0,0);st=None
    for i in range(rows[0],rows[-1]+1):
        if m[i].max()<.3:
            st=i if st is None else st
            if i-st>best[0]:best=(i-st,(i+st)//2)
        else:st=None
    cut=best[1]
    print(lang,bg.round(),tx.round(),rows[0],rows[-1],cut)
    for nm,(r0,r1) in (('s',(rows[0],cut)),('t',(cut,rows[-1]+1))):
        p=np.pad(m[r0:r1],8); cols=np.where(p.max(0)>.3)[0]; rr=np.where(p.max(1)>.3)[0]
        p=p[rr[0]-6:rr[-1]+7,cols[0]-6:cols[-1]+7]
        g=Image.fromarray((p*255).astype('uint8'))
        g=g.resize((g.width*4,g.height*4),Image.BICUBIC).filter(ImageFilter.GaussianBlur(3))
        g=g.point(lambda v:max(0,min(255,(v-128)*3.2+128)))
        g=g.resize((g.width//2,g.height//2),Image.LANCZOS)   # 원본의 2배 크기 마스크
        g.save(f'txt-{nm}.{lang}.png'); print(' ',nm,g.size)
