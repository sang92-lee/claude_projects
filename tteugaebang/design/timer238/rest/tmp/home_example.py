# 뜨기 화면이 가만히 있을 때 하는 일: 한 장면에 칠하는 수, 걸리는 시간, 폰이 일한 비율(4배 느린 폰 흉내). 타이머 끔/켬
import sys,os,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+"/rm");import h
shot=len(sys.argv)>1
with h.page('ch',lang='ko',vp=(360,740),n=8) as g:
    ev=g.evaluate;cd=g.context.new_cdp_session(g);cd.send('Performance.enable')
    ev("S.opt.t1={home:1,work:1,town:1,yarn:1,cal:1};S.opt.qt=1;S.opt.co=false;ttlTm=1;for(const k in TTL)ttlS().got[k]=1;save();document.querySelector('#splash')?.remove();0")
    if not ev("!!cur()"):
        ev("S.projects.push({id:'p'+Date.now(),name:'목도리',rows:42,sec:5400,kind:'k',unit:'r'});S.cur=S.projects.at(-1).id;save();render();0")
    ev("A.tab('home');0");g.wait_for_timeout(1500)
    print('상태',ev("[S.projects.length,!!cur(),cur()?.rows,solo(),tab,!!document.querySelector('.room canvas'),document.querySelector('.room canvas')?.width,document.querySelector('.room canvas')?.height,dpr()]"))
    cd.send('Emulation.setCPUThrottlingRate',{'rate':4})
    ev("""(()=>{const P=CanvasRenderingContext2D.prototype,W=window;W.C={};W.cvh=document.querySelector('.room canvas');
    for(const k of['drawImage','fill','stroke','fillRect','fillText','strokeText','measureText','createLinearGradient','save','clip']){const f=P[k];P[k]=function(...a){if(this.canvas===cvh)C[k]=(C[k]||0)+1;return f.apply(this,a)}}
    W.HN=0;W.HS=0;W.HM=0;const d=draw;draw=function(){const a=performance.now();d();const e=performance.now()-a;HN++;HS+=e;HM=Math.max(HM,e)}})()""")
    def m():return {q['name']:q['value'] for q in cd.send('Performance.getMetrics')['metrics']}
    def one(nm):
        g.wait_for_timeout(1500);ev("C={};HN=0;HS=0;HM=0;0");a=m();g.wait_for_timeout(10000);z=m();n=ev("HN") or 1;c=ev("C")
        print(nm,json.dumps({'일%':round((z['TaskDuration']-a['TaskDuration'])*10,1),'스크립트%':round((z['ScriptDuration']-a['ScriptDuration'])*10,1),'장면/초':round(n/10,1),'장면 평균ms':round(ev("HS")/n,2),'가장 긴ms':round(ev("HM"),1)},ensure_ascii=False))
        print('   한 장면에',{k:round(v/n,1) for k,v in c.items()})
    one('타이머 끔')
    if shot:g.screenshot(path=h.SP+'/w236/home_off.png')
    ev("start(cur());render();0");one('타이머 켬')
    if shot:g.screenshot(path=h.SP+'/w236/home_on.png')
    ev("commit();save();render();0")
