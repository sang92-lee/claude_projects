# shots.py dir : 칸마다 폰 폭 그림(360 CSS px, 2배 선명도)과 360 실제 픽셀 그림
import sys,os,json
from playwright.sync_api import sync_playwright
out=sys.argv[1];os.makedirs(out,exist_ok=True)
here=os.path.dirname(os.path.abspath(__file__))
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome')
    for dpr,suf in ((2,''),(1,'_s')):
        c=b.new_context(viewport={'width':360,'height':330},device_scale_factor=dpr);g=c.new_page()
        for n in range(1,13):
            s=open(os.path.join(here,'kn%02d.svg'%n)).read()
            open(os.path.join(here,'_s.html'),'w').write('<body style="margin:0;background:#FFF6E6"><div id=g style="width:360px">%s</div>'%s)
            g.goto('file://'+here+'/_s.html');g.wait_for_timeout(250);g.locator('#g').screenshot(path=os.path.join(out,'%02d%s.png'%(n,suf)))
    b.close()
