# sheet.py out.png  : 전(위)/후(아래) 12칸
import sys,os,json
from playwright.sync_api import sync_playwright
out=sys.argv[1];here=os.path.dirname(os.path.abspath(__file__))
T=[t for t,_ in json.load(open(here+'/steps.json'))]
css='''<style>body{margin:0;background:#FFF6E6;font-family:-apple-system,"Apple SD Gothic Neo",sans-serif;color:#5A3E1E}
#g{padding:28px 28px 20px;width:max-content;background:#FFF6E6}h1{font-size:26px;margin:0 0 4px}p.s{margin:0 0 18px;font-size:14px;opacity:.75}
.blk{display:grid;grid-template-columns:54px repeat(6,300px);gap:10px 12px;margin-bottom:26px;align-items:center}
.n{font-weight:800;font-size:17px;text-align:center}.tag{font-weight:800;font-size:15px;writing-mode:vertical-rl;justify-self:center;letter-spacing:4px}
.c{background:#FFFBF2;border:2px solid #EAD9BC;border-radius:14px;overflow:hidden}.c.new{border-color:#D9A441}
.flt{display:block;width:100%}.flx{font:700 14px -apple-system,sans-serif;fill:#5A3E1E;stroke:#FFF6EA;stroke-width:5;paint-order:stroke}
.t{font-size:12px;line-height:1.35;align-self:start;opacity:.85}</style>'''
def rd(f):return open(os.path.join(here,f)).read().replace('?v=114','')
h=css+'<div id=g><h1>매듭 짓고 바늘에 걸기 — 그림 다시 그리기</h1><p class=s>위: 지금 앱에 있는 그림 · 아래: 새로 그린 그림</p>'
for b in (0,6):
    h+='<div class=blk><div></div>'+''.join('<div class=n>%d</div>'%(i+1) for i in range(b,b+6))
    h+='<div class=tag>전</div>'+''.join('<div class=c>%s</div>'%rd('orig%02d.svg'%(i+1)) for i in range(b,b+6))
    h+='<div class=tag>후</div>'+''.join('<div class="c new">%s</div>'%rd('kn%02d.svg'%(i+1)) for i in range(b,b+6))
    h+='<div></div>'+''.join('<div class=t>%s</div>'%T[i] for i in range(b,b+6))+'</div>'
h+='</div>'
open(here+'/_s.html','w').write(h)
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport={'width':2100,'height':1200},device_scale_factor=2);g.goto('file://'+here+'/_s.html');g.wait_for_timeout(900);g.locator('#g').screenshot(path=out);b.close()
