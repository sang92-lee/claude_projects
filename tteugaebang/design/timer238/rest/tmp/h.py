# 시험 공통: 가짜 서버와 가짜 웹소켓을 넣고 SP/audit 화면을 연다
import sys,re,os,json,contextlib,time;sys.tracebacklimit=2
SP='/private/tmp/claude-501/-Users-sanghyeok-claude-projects/c740cc1e-67a9-4f7a-a107-567c74e3fa39/scratchpad'
sys.path.insert(0,SP+'/t93')
import srv;srv.src=open(SP+'/dev234_forest.js').read()
import tw
INIT=tw.INIT.replace(tw.src.replace('export ',''),srv.src.replace('export ',''))
WS=re.search(r'WS=r"""(.*?)"""',open(SP+'/lv.py').read(),re.S)[1]
EXTRA=r"""
Object.defineProperty(document,'hidden',{get:()=>!!window.hid__,configurable:true});
Object.defineProperty(document,'visibilityState',{get:()=>window.hid__?'hidden':'visible',configurable:true});
window.HIDE=v=>{window.hid__=v;document.dispatchEvent(new Event('visibilitychange'))};
window.TOASTS=[];addEventListener('DOMContentLoaded',()=>{const t=document.querySelector('#toast');if(t)new MutationObserver(()=>{const s=t.textContent;if(s)TOASTS.push(s)}).observe(t,{childList:true,characterData:true,subtree:true})});
window.K=i=>i.toString(16).padStart(48,'0');
window.AS=async(i,p,b)=>{const o=IP_;IP='i'+i;const r=await fetch('/api/forest/'+p,b===undefined?{headers:{'x-yarn':K(i)}}:{method:'POST',headers:{'x-yarn':K(i)},body:b instanceof Blob?b:JSON.stringify(b)});IP=o;return r.json().catch(()=>({status:r.status}))};var IP_='me';
window.IDOF=async i=>(await AS(i,'me')).id;
window.zz=ms=>new Promise(r=>setTimeout(r,ms));
window.DELAY={};window.FAIL={};{const f0=window.fetch;window.fetch=async(u,o)=>{const p=String(u);for(const k in DELAY)if(p.includes(k))await zz(DELAY[k]);for(const k in FAIL)if(p.includes(k)&&FAIL[k])throw TypeError("off");return f0(u,o)}}
window.ERRS=[];addEventListener('error',e=>ERRS.push(e.message));addEventListener('unhandledrejection',e=>ERRS.push('rej '+(e.reason&&e.reason.message||e.reason)));
"""
QUIET=r"""(()=>{try{HTMLMediaElement.prototype.play=async function(){}}catch(e){}
for(const C of[window.AudioContext,window.webkitAudioContext]){if(!C)continue;const m=new WeakMap();try{Object.defineProperty(C.prototype,'destination',{configurable:true,get(){let g=m.get(this);if(!g){g=this.createGain();m.set(this,g)}return g}})}catch(e){}}
try{const s=window.speechSynthesis;if(s){Object.getPrototypeOf(s).speak=()=>{};s.speak=()=>{}}}catch(e){}})()"""
from playwright.sync_api import sync_playwright
@contextlib.contextmanager
def page(eng='ch',lang='ko',home=True,n=8,pre='',vp=(390,780),route=None,hash='',onb=False):
    with sync_playwright() as p:
        if eng=='wk':
            d=dict(p.devices['iPhone 14']);d.pop('default_browser_type',None)
            if os.environ.get('PC'):
                import tempfile;b=c=p.webkit.launch_persistent_context(tempfile.mkdtemp(),**d,service_workers='block')
            else:b=p.webkit.launch();c=b.new_context(**d,service_workers='block')
        else:
            b=p.chromium.launch(channel='chrome',args=['--mute-audio']);c=b.new_context(viewport={'width':vp[0],'height':vp[1]},device_scale_factor=2,service_workers='block',has_touch=True)
        try:
            c.add_init_script(QUIET);c.add_init_script("localStorage.setItem('tteu-lang','%s')"%lang);c.add_init_script(INIT);c.add_init_script(WS);c.add_init_script(EXTRA)
            if pre:c.add_init_script(pre)
            g=c.new_page();g.set_default_timeout(6000);g.er=[];g.on('pageerror',lambda e:g.er.append(str(e)[:300]))
            if route:route(g)
            g.goto('http://localhost:'+os.environ.get('PORT','8935')+'/'+hash);g.wait_for_timeout(2500)
            if home:
                g.evaluate("(async()=>{napMin=()=>760;await FILL(%d);S.opt.tw=1;S.opt.coHi=1;await moveIn('미나얼',ROOF[1]);S.projects=[{id:'b111',name:'모자',kind:'hat',color:'#E8758F',rows:30,goal:0,sec:0,status:'ing',marks:[],photos:[],pages:[]},{id:'b112',name:'목도리',kind:'scarf',color:'#7FB3D9',rows:60,goal:80,sec:0,status:'ing',marks:[],photos:[],pages:[]}];S.cur='b111';save();await zz(700);sent='';await twSync(1);close();A.tab('town');LV.t=0;lvOpen()})()"%n);g.wait_for_timeout(1800)
            yield g
        finally:b.close()

def patch(d):
    """원본은 그대로 두고, 브라우저가 받는 글만 바꿔서 고침이 통하는지 본다"""
    if os.environ.get('NP'):return None
    def r(g):
        for f,ch in d.items():
            s=open(SP+'/audit/'+f,encoding='utf8').read()
            for a,b in ch:
                assert s.count(a)==1,(f,s.count(a),a[:80]);s=s.replace(a,b)
            g.route(re.compile(r'.*/'+re.escape(f)+r'(\?.*)?$'),lambda ro,rq,s=s:ro.fulfill(status=200,content_type='text/javascript; charset=utf-8',body=s))
    return r
