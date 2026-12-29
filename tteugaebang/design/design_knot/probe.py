import sys,os
from playwright.sync_api import sync_playwright
fn,x,y=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]);sc=10
here=os.path.dirname(os.path.abspath(__file__))
open(here+'/_z.html','w').write('<body style="margin:0"><div style="width:%dpx">%s</div>'%(340*sc,open(here+'/'+fn).read()))
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport={'width':1200,'height':900});g.goto('file://'+here+'/_z.html')
    g.evaluate("window.scrollTo(%f,%f)"%(x*sc-400,y*sc-300))
    print(g.evaluate("""([x,y])=>document.elementsFromPoint(x,y).slice(0,6).map(e=>e.outerHTML.slice(0,230))""",[400,300]))
    b.close()
