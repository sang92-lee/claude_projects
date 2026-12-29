import sys,re
from playwright.sync_api import sync_playwright
# usage: render.py out.png W file1.svg file2.svg ...
out=sys.argv[1];W=int(sys.argv[2]);files=sys.argv[3:]
CSS='.flt{width:100%;display:block}.flx{font:700 14px "Pretendard Variable",Pretendard,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;fill:#5A3E1E;stroke:#FFF6EA;stroke-width:5px;paint-order:stroke;stroke-linejoin:round}'
h='<base href="http://localhost:8864/"><style>body{margin:0}'+CSS+'</style><div id="w" style="display:grid;grid-template-columns:repeat(%d,%dpx);gap:6px;background:#FFF6E6;padding:6px;width:max-content">'%(min(len(files),3),W)
for f in files:
    s=open(f).read()
    k=re.sub(r'\W','',f)
    s=s.replace('id="fa"','id="fa%s"'%k).replace('url(#fa)','url(#fa%s)'%k).replace('id="fc"','id="fc%s"'%k).replace('url(#fc)','url(#fc%s)'%k)
    h+='<div>'+s+'</div>'
h+='</div>'
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport={'width':1600,'height':1200});g.set_content(h);g.wait_for_timeout(900);g.locator('#w').screenshot(path=out);b.close()
