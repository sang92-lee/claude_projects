import sys,re
from playwright.sync_api import sync_playwright
out,f=sys.argv[1],sys.argv[2];x,y,w,h=map(float,sys.argv[3:7]);sc=float(sys.argv[7]) if len(sys.argv)>7 else 4
s=open(f).read()
s=re.sub(r'viewBox="[^"]+"','viewBox="%g %g %g %g"'%(x,y,w,h),s,1)
s=s.replace('<svg ','<svg style="display:block;width:100%" ',1)
css='body{margin:0;background:#FFF6E6}.flx{font:700 14px "Pretendard Variable",Pretendard,-apple-system,"Apple SD Gothic Neo",sans-serif;fill:#5A3E1E;stroke:#FFF6EA;stroke-width:5px;paint-order:stroke}'
html='<base href="http://localhost:8864/"><style>'+css+'</style><div id="w" style="width:%dpx">'%int(w*sc)+s+'</div>'
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport={'width':1600,'height':1200});g.set_content(html);g.wait_for_timeout(400);g.locator('#w').screenshot(path=out);b.close()
