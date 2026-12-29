# python3 shot_ui.py <폭> <언어> <밤 0/1> <저장 이름> [ask|on]
import sys,io,os
from playwright.sync_api import sync_playwright
from PIL import Image
SP='/private/tmp/claude-501/-Users-sanghyeok-claude-projects/c740cc1e-67a9-4f7a-a107-567c74e3fa39/scratchpad';D=SP+'/fvdev'
W=int(sys.argv[1]);L=sys.argv[2];N=sys.argv[3]=='1';OUT=sys.argv[4]
SEED=open(SP+'/fv178.py').read().split('SEED="""')[1].split('"""')[0]
SEED=SEED.replace("note:'하늘색 면사 3볼 사 둠'}","note:'하늘색 면사 3볼 사 둠. 봄 되기 전에 시작하기',links:[{u:'https://www.ravelry.com/patterns/x'}]}")
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',args=['--mute-audio']); c=b.new_context(viewport={'width':W,'height':844},device_scale_factor=2,service_workers='block',has_touch=True)
    c.add_init_script("try{localStorage.setItem('tteu-lang','%s')}catch(e){};window.__np='default';window.Notification=class{static get permission(){return __np}static async requestPermission(){return __np}}"%L)
    def rt(r):
        f=D+'/'+r.request.url.split('?')[0].split('/')[-1]
        r.fulfill(path=f) if os.path.isfile(f) else r.continue_()
    c.route('http://localhost:8929/**',rt)
    g=c.new_page(); g.on('pageerror',lambda e:print('ERR',e)); g.goto('http://localhost:8929/'); g.wait_for_timeout(2300); g.evaluate(SEED)
    if N: g.evaluate("document.documentElement.classList.add('night')")
    g.evaluate("S.town={...(S.town||{}),n:'메롱'};tab='home';render()"); g.wait_for_timeout(1200)
    im=[]
    def shot(n,w=700):
        g.wait_for_timeout(w)
        if N: g.evaluate("document.documentElement.classList.add('night')")
        im.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
        o=g.evaluate("""[...document.querySelectorAll('#sheet *,#v *,#view *')].filter(e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return r.width&&(e.scrollWidth>e.clientWidth+2&&s.overflowX=='visible'&&e.clientWidth>30||r.right>innerWidth+1&&r.top<844&&r.bottom>0)}).map(e=>e.tagName+'.'+e.className).slice(0,5)""")
        t=g.evaluate("""[...document.querySelectorAll('[class*=fv]')].filter(e=>e.matches('button')&&e.getBoundingClientRect().height&&e.getBoundingClientRect().height<44).map(e=>e.className+e.getBoundingClientRect().height)""")
        print(n,'넘침',o,'작은 단추',t)
    shot('home'); g.evaluate("A.ttS()"); shot('tt',3200); g.evaluate("A.ttSm()"); shot('ttsm')
    g.evaluate("close();tab='work';render();scrollTo(0,0)"); shot('work'); g.evaluate("scrollTo(0,430)"); shot('work2')
    g.evaluate("scrollTo(0,0)"); g.fill('[data-wq]','코끼리'); shot('none'); g.evaluate("wkQ='';S.projects=S.projects.filter(p=>p.status!='plan');render();scrollTo(0,330)"); shot('empty')
    g.evaluate("scrollTo(0,0);A.planS()"); g.fill('[name=name]','아기 양말'); shot('plan')
    g.evaluate("openP('a1')"); g.evaluate("$('#sheet').scrollTo(0,250)"); shot('due ask'); g.evaluate("__np='granted';openP('a1');$('#sheet').scrollTo(0,250)"); shot('due on')
    g.evaluate("__np='denied';openP('a2');$('#sheet').scrollTo(0,250)"); shot('due deny3'); 
    g.evaluate("A.fcS('a5')"); g.wait_for_timeout(1200); g.evaluate("$('#sheet').scrollTo(0,0)"); shot('card'); g.evaluate("$('#sheet').scrollTo(0,9999)"); shot('card2')
    b.close()
k=int(sys.argv[5]) if len(sys.argv)>5 else 5
n=len(im);R=(n+k-1)//k;X=Image.new('RGB',(k*(W+10),R*854),'#888')
for i,x in enumerate(im): X.paste(x.resize((W,844),Image.LANCZOS),((i%k)*(W+10),(i//k)*854))
X.save(OUT,quality=88)
for i in (0,1,3,8,9): im[i].save(SP+f'/fv_u{i}.png')
