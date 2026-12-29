import sys;sys.path.insert(0,'t93')
from tw import INIT
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');c=b.new_context(viewport={'width':1500,'height':1000},device_scale_factor=1,service_workers='block');c.add_init_script(INIT);g=c.new_page();g.goto('http://localhost:8864/');g.wait_for_timeout(2300)
    r=g.evaluate("""(()=>['g2','g3','g4','g5'].map(q=>flG(q,'a')))()""")
    for n,v in zip(['g2','g3','g4','g5'],r):
        open(f'design/orig_{n}.svg','w').write(v);print(n,len(v))
    b.close()
