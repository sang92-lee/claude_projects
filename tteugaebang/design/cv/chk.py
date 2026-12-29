import re,json,base64,sys
from playwright.sync_api import sync_playwright
B={v:k for k,v in json.load(open('blob.json')).items()}
h=open(f'canvas/project/{sys.argv[1]}.dc.html').read()
h=re.sub(r'/_blob/(\w+)',lambda m:'data:image/webp;base64,'+base64.b64encode(open(f'../dev114/h-{B[m.group(1)]}.webp','rb').read()).decode(),h)
h=h.replace('<script src="./support.js"></script>','')
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport={'width':1520,'height':900});g.set_content(h);g.wait_for_timeout(1200);g.screenshot(path=f'{sys.argv[1]}_chk.png',full_page=True);b.close()
