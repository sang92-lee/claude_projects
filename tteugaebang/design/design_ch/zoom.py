# zoom.py out.png file.svg [x y w h] [scale]  : viewBox 좌표 영역을 scale배로
import sys,os
from playwright.sync_api import sync_playwright
out,fn=sys.argv[1],sys.argv[2];a=[float(v) for v in sys.argv[3:]]
x,y,w,h=(a+[0,0,340,290])[:4] if len(a)>=4 else (0,0,340,290);sc=a[4] if len(a)>4 else 4
here=os.path.dirname(os.path.abspath(__file__))
s=open(os.path.join(here,fn)).read()
open(os.path.join(here,'_z.html'),'w').write('<body style="margin:0;background:#FFF6E6"><div style="width:%dpx">%s</div>'%(340*sc,s))
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport={'width':int(340*sc),'height':int(290*sc)});g.goto('file://'+here+'/_z.html');g.wait_for_timeout(500)
    g.screenshot(path=out,clip={'x':x*sc,'y':y*sc,'width':w*sc,'height':h*sc});b.close()
