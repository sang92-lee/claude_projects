# 고른 안(초록 동그라미 + 상태 딱지 + 큰 시간)을 실제 앱에 끼워 전후를 찍는다. 소스는 안 건드린다
import sys,os,json
D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D);import h,guard
S_=os.path.dirname(D)+'/shots/'
SETUP="S.opt.t1={home:1,work:1,town:1,yarn:1,cal:1};S.opt.qt=1;S.opt.co=false;ttlTm=1;for(const k in TTL)ttlS().got[k]=1;save();document.querySelector('#splash')?.remove();0"
CSS=open(D+'/home_css.css').read()
TB=r"""window.SG={p:'<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.6.5h2.5v9H1.6zM5.9.5h2.5v9H5.9z"/></svg>',d:'<svg viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="4.4"/></svg>'};
window.TB=(v,w)=>{const b=document.querySelector('.acts>button[data-a=timer]');if(!b)return 0;const run=!!S.timer,W=w||{on:'뜨는 중',off:'쉬는 중',go:'뜨기 시작',st:'쉬기'},
 ic=run?'<svg viewBox="0 0 24 24"><path d="M8.5 5v14M15.5 5v14"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>';
 if(!v){b.className='';b.innerHTML=`<i>${ic}</i><span>${run?`쉬기 <span class="tm">${clock(running())}</span>`:'뜨기 시작'}</span>`}
 else{b.className='tb'+(run?' on':'');const L=window.LST||0;b.innerHTML=run?`<i>${W.st}</i><span class="ts">${SG.d}${W.on}</span><b class="tm">${clock(running())}</b>`:`<i>${ic}</i><span class="ts">${SG.p}${W.off}</span>${L?`<b class="tm${L>=36000?' l':''}">${clock(L)}</b>`:`<span>${W.go}</span>`}`}
 if(typeof backs=='function')backs();return 1};
window.CSSV=c=>{let s=document.querySelector('#tbcss');if(!s){s=document.createElement('style');s.id='tbcss';document.head.append(s)}s.textContent=c};
window.SETT=s=>{if(!S.timer)return;S.timer.start=Date.now()-s*1000-150;for(const e of document.querySelectorAll('.tm')){e.textContent=clock(running());e.classList.toggle('l',s>=36000&&e.tagName=='B')}};
if(!window.L0_){window.L0_=label;label=function(x,k,s,n,t,me){if(me&&window.LBNEW&&S.timer&&solo()){const p=cur();t=p?hm((p.sec||0)+running()):t}return L0_(x,k,s,n,t,me)}}0"""
RECT=r"""(()=>{const r=e=>{if(!e)return null;const b=e.getBoundingClientRect();return[b.left,b.top,b.right,b.bottom].map(v=>Math.round(v*10)/10)},q=s=>document.querySelector(s),t=q('.acts>button[data-a=timer]');
return{vw:innerWidth,btn:r(t),i:r(t.querySelector('i')),ts:r(t.querySelector('.ts')),tm:r(t.querySelector('.tm')),lab:r(t.querySelector(':scope>span:not(.ts)')),yb:r(q('.yb>svg,.yb>canvas')),ybl:r(q('.yb>span')),card:r(q('.card.hm')),acts:r(q('.acts')),tabs:r(q('#tabs')),bk:[...t.querySelectorAll('.bk')].map(c=>c.parentNode.tagName+'.'+c.parentNode.className+':'+getComputedStyle(c).display)}})()"""
res={}
if not guard.wait_free():sys.exit(3)
with h.page('ch',lang='ko',vp=(360,740),n=8) as g:
    ev=g.evaluate
    ev(SETUP);ev("A.tab('home');0");g.wait_for_timeout(1500);ev(TB)
    def state(on):
        ev("if(S.timer){commit();save();render()}0");g.wait_for_timeout(250)
        ev("cur().sec=7800;window.LST=2530;document.querySelectorAll('.ttln').forEach(e=>e.remove());save();render();0")
        if on:ev("start(cur());S.timer.r0=cur().rows-9;S.timer.start=Date.now()-2530e3;render();0");g.wait_for_timeout(450)
    def shot(name,new,sec=2530,w=None,clip=None,lst=None):
        ev("window.LST=%d;document.head.insertAdjacentHTML('beforeend','<style>.ttln,#ttl,#toast{display:none!important}</style>');0"%(sec if lst is None else lst))
        ev("CSSV(%s);window.LBNEW=%d;TB(%s,%s)"%(json.dumps(CSS if new else ''),1 if new else 0,json.dumps('B' if new else ''),json.dumps(w) if w else 'null'))
        ev("document.documentElement.lang=%s;0"%json.dumps('ja' if w and w['st']=='休む' else 'en' if w else 'ko'))
        g.wait_for_timeout(300);ev("SETT(%d)"%sec);g.wait_for_timeout(120)
        g.screenshot(path=S_+name+'.png',**({'clip':clip} if clip else {}))
        if new:res[name]=ev(RECT)
        if w:ev("document.documentElement.lang='ko';0")
    for vw,vh in(eval(os.environ['VP']) if 'VP' in os.environ else [(360,740),(360,560),(320,568),(412,915)]):
        g.set_viewport_size({'width':vw,'height':vh});g.wait_for_timeout(600);ev("fit();render();0");g.wait_for_timeout(700)
        t='%dx%d'%(vw,vh)
        for night in((0,1) if vw==360 and vh==740 else (0,)):
            ev("localStorage.setItem('tteu-fd','%d');probe=async()=>{};setNight();render();0"%night);g.wait_for_timeout(500)
            m='n' if night else 'l'
            for on in(0,1):
                state(on);o='on' if on else 'off'
                shot('now_%s_%s_%s'%(t,m,o),0);shot('new_%s_%s_%s'%(t,m,o),1)
                if on and not night:(shot('new_%s_l_h10'%t,1,12*3600+5*60+33),shot('new_%s_l_h1'%t,1,4521))
                if not on and not night:shot('new_%s_l_h10off'%t,1,43533);shot('new_%s_l_first'%t,1,0,lst=0)
                if on and vw==320 and not night:
                    cy={'x':0,'y':380,'width':320,'height':188}
                    shot('new_320_en_on',1,2530,{'on':'Knitting','off':'On a break','go':'Start knitting','st':'Rest'},cy)
                    shot('new_320_ja_on',1,2530,{'on':'編んでいます','off':'お休み中','go':'はじめる','st':'休む'},cy)
                if not on and vw==320 and not night:
                    cy={'x':0,'y':380,'width':320,'height':188}
                    shot('new_320_en_off',1,2530,{'on':'Knitting','off':'On a break','go':'Start knitting','st':'Rest'},cy)
                    shot('new_320_ja_off',1,2530,{'on':'編んでいます','off':'お休み中','go':'はじめる','st':'休む'},cy)
            state(0)
        ev("localStorage.setItem('tteu-fd','0');setNight();render();0");g.wait_for_timeout(300)
        # cm 작품의 실뭉치 자리(쉬는 화면 시안용)
        ev("cur().unit='cm';save();render();0");g.wait_for_timeout(500);res['cm_'+t]=ev(RECT);ev("delete cur().unit;save();render();0");g.wait_for_timeout(300)
    # 같이 있기
    g.set_viewport_size({'width':360,'height':740});g.wait_for_timeout(600);ev("fit();S.opt.solo=false;save();render();0");g.wait_for_timeout(1500)
    state(1);shot('now_360x740_g_on',0);shot('new_360x740_g_on',1);state(0)
    ev("S.opt.solo=true;save();render();0")
    print('오류',g.er[:3],ev("ERRS.slice(0,3)"))
json.dump(res,open(D+'/proto3.json','w'),ensure_ascii=False,indent=0)
for k,v in res.items():print(k,json.dumps(v,ensure_ascii=False))
