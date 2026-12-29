# rend.py out.png width cols file1.svg file2.svg ...
import sys,os
from playwright.sync_api import sync_playwright
out,w,cols=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);fs=sys.argv[4:]
here=os.path.dirname(os.path.abspath(__file__))
h='<style>.flt{display:block;width:100%%}.flx{font:700 14px -apple-system,sans-serif;fill:#5A3E1E;stroke:#FFF6EA;stroke-width:5;paint-order:stroke}</style><body style="margin:0"><div id=g style="display:grid;grid-template-columns:repeat(%d,%dpx);gap:8px;background:#FFF6E6;padding:8px;width:max-content">'%(cols,w)
for f in fs:
    s=open(os.path.join(here,f)).read().replace('?v=114','')
    h+='<div style="font:14px sans-serif"><b>%s</b><div>%s</div></div>'%(f,s)
h+='</div>'
open(os.path.join(here,'_r.html'),'w').write(h)
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport={'width':1400,'height':900});g.goto('file://'+here+'/_r.html');g.wait_for_timeout(700);g.locator('#g').screenshot(path=out);b.close()
