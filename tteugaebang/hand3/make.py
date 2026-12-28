# 손 그림을 뽑아 webp로 저장하고, 이름표 자리와 숨은 실 점선을 h3/ov.json에 적는다
import json,base64,io,sys;sys.path.insert(0,'h3')
from r import ghost
from PIL import Image
from playwright.sync_api import sync_playwright
D=sys.argv[1];N=sys.argv[2].split(',') if len(sys.argv)>2 else 'a1 a2 a8 a3 a9 a4 a5 a6 a7 c1 c2 c3 c4 c6 c7 c8 c9 c13 c10 c11 c12 k2 k3 k4 k5 k6 k7 k8 k9 k10 k11 k12 k13'.split();T=0;OV={}
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',args=['--use-angle=metal','--enable-gpu']);g=b.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:500]));g.goto('about:blank');g.add_script_tag(path='h3/hand3.js');g.add_script_tag(path='h3/sc.js');g.add_script_tag(path='h3/kn.js')
    for n in N:
        im=ghost(g.evaluate,n,1768,1508,4)
        im=im.resize((1020,870),Image.LANCZOS);q=io.BytesIO();im.resize((884,754),Image.LANCZOS).save(q,'WEBP',quality=76,alpha_quality=90,method=6);open(f'{D}/h-{n}.webp','wb').write(q.getvalue());T+=len(q.getvalue())
        l=g.evaluate(f"LAB['{n}']||null");gh=None;o={}
        if l:o['l']=l
        if gh:
            S=[];cur=[]
            for x,y in gh:
                r,gg,bb,a=im.getpixel((min(1019,int(x*3)),min(869,int(y*3))))
                if a>200 and bb>125:cur.append((x,y))
                else:
                    if len(cur)>1:S.append(cur)
                    cur=[]
            if len(cur)>1:S.append(cur)
            o['g']=''.join('M'+'L'.join(f'{x:.0f} {y:.0f}' for x,y in c) for c in S)
        if o:OV[n]=o
    b.close()
json.dump(OV,open('h3/ov_%s.json'%N[0],'w'));print(T//1024,'KB',json.dumps(OV))
