import sys,os
from playwright.sync_api import sync_playwright
out=sys.argv[1];os.makedirs(out,exist_ok=True);here=os.path.dirname(os.path.abspath(__file__))
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome')
    for dpr,suf in ((2,''),(1,'_s')):
        c=b.new_context(viewport={'width':360,'height':330},device_scale_factor=dpr);g=c.new_page()
        for n in range(1,10):
            s=open(os.path.join(here,'sc%d.svg'%n)).read()
            open(os.path.join(here,'_s.html'),'w').write('<body style="margin:0;background:#FFF6E6"><div id=g style="width:360px">%s</div>'%s)
            g.goto('file://'+here+'/_s.html');g.wait_for_timeout(200);g.locator('#g').screenshot(path=os.path.join(out,'%d%s.png'%(n,suf)))
    b.close()
