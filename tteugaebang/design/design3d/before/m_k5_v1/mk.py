# 움직임: 대바늘 겉뜨기 한 코. 기존 대바늘 수업 장면(h3/kn.js, 읽기만)을 같은 시점으로 차례로 뽑고, 사이 장면은 mk.js에서 만든다
import sys,os;sys.path.insert(0,'h3')
from r import ghost
from PIL import Image
from playwright.sync_api import sync_playwright
N=sys.argv[1].split(',');D='design3d'
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',args=['--use-angle=metal','--enable-gpu']);g=b.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:500]));g.goto('about:blank')
    for f in('h3/hand3.js','h3/sc.js','h3/kn.js','design3d/mk.js'):g.add_script_tag(path=f)
    for i,n in enumerate(N):
        im=ghost(g.evaluate,n,1768,1508,4).resize((1020,870),Image.LANCZOS);im.save('%s/%s.png'%(D,(sys.argv[2]+'_%d_raw'%(i+1)) if len(sys.argv)>2 else 'zk_'+n));print(n,'끝',flush=True)
    b.close()
