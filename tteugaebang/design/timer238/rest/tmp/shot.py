# 시안 파일을 찍는다. 브라우저는 한 번만 띄우고, 띄우기 직전에 다른 시험이 없는지 본다
#   python3 shot.py 일감.json      일감: [[주소, 폭, 높이, 저장할 곳, 전체쪽(0/1), 기다림ms], ...]
import sys,os,json
D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D);import guard
from playwright.sync_api import sync_playwright
def run(jobs,dsf=2):
    if not guard.wait_free():sys.exit(3)
    with sync_playwright() as p:
        b=p.chromium.launch(channel='chrome',args=['--mute-audio'])
        try:
            c=b.new_context(viewport={'width':360,'height':740},device_scale_factor=dsf,service_workers='block')
            g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]))
            for url,w,h,out,full,wait in jobs:
                g.set_viewport_size({'width':w,'height':h});g.goto(url);g.wait_for_timeout(wait)
                try:g.evaluate("document.fonts.ready.then(()=>1)")
                except Exception as e:print('글꼴',e)
                if full==2:  # 틀(iframe)이 많은 쪽: 화면을 쪽 높이만큼 키워 모든 틀이 그려지게 한 뒤 찍는다
                    H=g.evaluate("document.documentElement.scrollHeight");g.set_viewport_size({'width':w,'height':H});g.wait_for_timeout(wait)
                    print('틀',g.evaluate("[...document.querySelectorAll('iframe')].map(f=>{try{return f.contentDocument.querySelector('.rs')?1:0}catch(e){return 'x'}}).join('')"))
                g.wait_for_timeout(250);g.screenshot(path=out,full_page=bool(full));print('찍음',out,flush=True)
            if er:print('오류',er[:3])
        finally:b.close()
if __name__=='__main__':
    run(json.load(open(sys.argv[1])),float(sys.argv[2]) if len(sys.argv)>2 else 2)
