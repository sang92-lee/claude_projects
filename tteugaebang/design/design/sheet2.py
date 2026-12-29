import sys,re
from playwright.sync_api import sync_playwright
# usage: sheet.py out.png W "before1,before2,.." "after1,after2,.."
out=sys.argv[1];W=int(sys.argv[2]);rows=[a.split(',') for a in sys.argv[3:5]]
CSS='.flt{width:100%;display:block}.flx{font:700 14px "Pretendard Variable",Pretendard,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;fill:#5A3E1E;stroke:#FFF6EA;stroke-width:5px;paint-order:stroke;stroke-linejoin:round}.t{font:700 22px -apple-system,"Apple SD Gothic Neo",sans-serif;color:#5A3E1E;display:flex;align-items:center;justify-content:center}'
n=len(rows[0]);k=0
h='<base href="http://localhost:8864/"><style>body{margin:0}'+CSS+'</style><div id="w" style="display:grid;grid-template-columns:50px repeat(%d,%dpx);gap:8px;background:#FFF6E6;padding:10px;width:max-content">'%(n,W)
for lab,fs in zip(['안 1: 실이 바늘 옆(겹치지 않음)','안 2: 실이 바늘 앞을 지남'],rows):
    h+='<div class="t">%s</div>'%lab
    for f in fs:
        k+=1;s=open(f+'.svg').read()
        s=re.sub(r'id="([^"]+)"',lambda m:'id="%s_%d"'%(m.group(1),k),s);s=re.sub(r'url\(#([^)]+)\)',lambda m:'url(#%s_%d)'%(m.group(1),k),s)
        h+='<div>'+s+'</div>'
h+='</div>'
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport={'width':2400,'height':1400});g.set_content(h);g.wait_for_timeout(1200);g.locator('#w').screenshot(path=out);b.close()
