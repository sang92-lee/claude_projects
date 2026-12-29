# 움직임: 대바늘 겉뜨기 한 코. 기존 대바늘 수업 장면(h3/kn.js, 읽기만)을 같은 시점으로 뽑는다. 사이 장면·실뭉치는 mk.js
# 실뭉치 실이 끝 코에서 나오는 곳은 크림 -> 노랑으로 짧게 넘어간다(같은 그림을 실 색만 바꿔 두 번 그려 실을 따라 섞음)
import sys,os,io,base64;sys.path.insert(0,'h3')
import numpy as np
from r import ghost
from PIL import Image
from playwright.sync_api import sync_playwright
N=sys.argv[1].split(',');D='design3d';W,H,OL=1768,1508,4
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',args=['--use-angle=metal','--enable-gpu']);g=b.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:500]));g.goto('about:blank')
    for f in('h3/hand3.js','h3/sc.js','h3/kn.js','design3d/mk.js'):g.add_script_tag(path=f)
    for i,n in enumerate(N):
        A=ghost(g.evaluate,n,W,H,OL)
        r=g.evaluate("(s=>{const t=s.tubes.find(t=>t.work);if(!t)return null;return [s.vw||VW,t.pts.map(p=>[p[0],p[1]]),render({...s,tubes:s.tubes.map(q=>q.work?{...q,m:102}:q)},%d,%d,s.vw||VW,%d)]})(__s)"%(W,H,OL))
        if r:
            vw,P,url=r;B=Image.open(io.BytesIO(base64.b64decode(url.split(',')[1]))).convert('RGBA');k=W/vw
            Q=np.array([(W/2+x*k,H/2-y*k) for x,y in P]);s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]/k
            a=np.asarray(A).astype(float);bb=np.asarray(B).astype(float);df=np.abs(a-bb).sum(2)>6;ys,xs=np.nonzero(df)
            from scipy.spatial import cKDTree
            _,j=cKDTree(Q).query(np.c_[xs,ys]);t=np.clip((s[j]-.25)/1.1,0,1);t=t*t*(3-2*t)
            a[ys,xs]=bb[ys,xs]*(1-t[:,None])+a[ys,xs]*t[:,None];A=Image.fromarray(a.round().astype(np.uint8),'RGBA')
        A=A.resize((1020,870),Image.LANCZOS);A.save('%s/%s.png'%(D,(sys.argv[2]+'_%d_raw'%(i+1)) if len(sys.argv)>2 else 'zk_'+n));print(n,'끝',flush=True)
    b.close()
