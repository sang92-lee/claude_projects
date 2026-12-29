import sys,os,base64
from playwright.sync_api import sync_playwright
out=sys.argv[1];here=os.path.dirname(os.path.abspath(__file__))
T=[l.split('. ',1)[1] for l in open(here+'/texts.txt').read().strip().split('\n')]
b64=base64.b64encode(open('/Users/sanghyeok/claude-projects/tteugaebang/시안/디자인_짧은뜨기.png','rb').read()).decode()
css='''<style>body{margin:0;background:#FFF6E6;font-family:-apple-system,"Apple SD Gothic Neo",sans-serif;color:#5A3E1E}
#g{padding:28px;width:max-content;background:#FFF6E6}h1{font-size:26px;margin:0 0 4px}h2{font-size:17px;margin:22px 0 8px}p.s{margin:0 0 6px;font-size:14px;opacity:.75}
.blk{display:grid;grid-template-columns:repeat(4,330px);gap:8px 12px;margin-bottom:10px}
.n{font-weight:800;font-size:17px;text-align:center}.c{background:#FFFBF2;border:2px solid #D9A441;border-radius:14px;overflow:hidden}
.flt{display:block;width:100%}.t{font-size:12px;line-height:1.35;opacity:.85}</style>'''
h=css+'<div id=g><h1>짧은뜨기(사슬 위 첫 단) — 그림 다시 그리기 2</h1><p class=s>위: 앞서 만든 전/후 그림(참고) · 아래: 새로 그린 9칸. 바늘과 코 하나에 다가가 같은 각도·같은 크기로 그렸다</p>'
h+='<h2>전 (앞서 만든 그림)</h2><img src="data:image/png;base64,%s" style="width:1356px;border-radius:12px">'%b64
h+='<h2>후 (새 그림)</h2>'
for b in (0,4,8):
    h+='<div class=blk>'+''.join('<div class=n>%d</div>'%(i+1) for i in range(b,min(b+4,9)))+''.join('<div class=c>%s</div>'%open(here+'/sc%d.svg'%(i+1)).read() for i in range(b,min(b+4,9)))+''.join('<div class=t>%s</div>'%T[i] for i in range(b,min(b+4,9)))+'</div>'
h+='</div>'
open(here+'/_s.html','w').write(h)
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport={'width':1500,'height':1200},device_scale_factor=2);g.goto('file://'+here+'/_s.html');g.wait_for_timeout(900);g.locator('#g').screenshot(path=out);b.close()
