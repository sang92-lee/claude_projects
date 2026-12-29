import sys,re,json
from playwright.sync_api import sync_playwright
# strip.py out.png W cols  file|caption ...
out=sys.argv[1];W=int(sys.argv[2]);cols=int(sys.argv[3]);items=[a.split('|',1) for a in sys.argv[4:]]
CSS='.flt{width:100%;display:block}.flx{font:700 14px "Pretendard Variable",Pretendard,-apple-system,"Apple SD Gothic Neo",sans-serif;fill:#5A3E1E;stroke:#FFF6EA;stroke-width:5px;paint-order:stroke;stroke-linejoin:round}'
h='<base href="http://localhost:8864/"><style>body{margin:0}'+CSS+'</style><div id="w" style="display:grid;grid-template-columns:repeat(%d,%dpx);gap:10px;background:#FFF6E6;padding:10px;width:max-content;font:13px -apple-system,sans-serif;color:#5A3E1E">'%(cols,W)
for n,(f,c) in enumerate(items):
    s=open(f).read();k='x%d'%n
    s=re.sub(r'id="(\w+)"',lambda m:'id="%s%s"'%(m.group(1),k),s);s=re.sub(r'url\(#(\w+)\)',lambda m:'url(#%s%s)'%(m.group(1),k),s)
    h+='<div><div style="background:#fff;border-radius:10px;overflow:hidden">'+s+'</div><div style="padding:6px 2px">'+c+'</div></div>'
h+='</div>'
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport={'width':2400,'height':1600});g.set_content(h);g.wait_for_timeout(1000);g.locator('#w').screenshot(path=out);b.close()
