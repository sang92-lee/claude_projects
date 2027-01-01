# 홈 화면의 실제 자리·색·글꼴을 잰다(타이머 끔/켬, 세 가지 폰 크기). 브라우저는 한 번만 띄운다
import sys,os,json
D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D);import h,guard
OUT=D+'/'
SETUP="S.opt.t1={home:1,work:1,town:1,yarn:1,cal:1};S.opt.qt=1;S.opt.co=false;ttlTm=1;for(const k in TTL)ttlS().got[k]=1;save();document.querySelector('#splash')?.remove();0"
M=r"""(()=>{const q=s=>document.querySelector(s),r=e=>{if(!e)return null;const b=e.getBoundingClientRect();return[b.left,b.top,b.width,b.height].map(v=>Math.round(v*10)/10)},
cs=(e,ps)=>{if(!e)return null;const s=getComputedStyle(e);return Object.fromEntries(ps.map(p=>[p,s.getPropertyValue(p)]))},
T=['font-family','font-size','font-weight','line-height','color','background-color','padding','border-radius','box-shadow','margin','gap','letter-spacing'];
const A=[...document.querySelectorAll('.acts>button')];
return{vw:innerWidth,vh:innerHeight,sy:scrollY,docH:document.documentElement.scrollHeight,G:{k:G.k,E:G.E,H:G.H,T:G.T},solo:solo(),timer:!!S.timer,night:isNight(),
 room:r(q('.room')),cv:r(q('.room canvas')),now:r(q('.now')),card:r(q('.card.hm')),pcv:r(q('.pcv')),acts:r(q('.acts')),tabs:r(q('#tabs')),talk:r(q('.talk')),gear:r(q('.gear')),dpl:r(q('.dpl')),
 btn:A.map(b=>({a:b.dataset.a,r:r(b),i:r(b.querySelector(':scope>i')),span:r(b.querySelector(':scope>span')),ball:r(b.querySelector(':scope>svg,:scope>canvas')),txt:b.innerText.replace(/\n/g,' | ')})),
 st:{acts:cs(q('.acts'),['grid-template-columns','margin','align-items','justify-items']),
  b:cs(A[2],['margin','gap','font','color','display','justify-items','min-width']),
  i:cs(A[2]?.querySelector('i'),['width','height','background-color','box-shadow','border-radius']),
  isvg:cs(A[2]?.querySelector('i svg'),['width','height','stroke','stroke-width']),
  span:cs(A[2]?.querySelector(':scope>span'),T),
  tm:cs(q('.acts .tm'),T),
  yspan:cs(q('.yb>span'),T),ybsvg:cs(q('.yb>svg,.yb>canvas'),['width','height','box-shadow','background-color','border-radius']),yb:cs(q('.yb'),['gap','margin','display']),
  pcv:cs(q('.pcv'),T.concat(['height'])),pcem:cs(q('.pcv em'),T),pcn:cs(q('.pcn'),T),
  card:cs(q('.card.hm'),['background-color','border-radius','height','box-shadow','padding']),num:cs(q('.hm .num'),T),numb:cs(q('.hm .num b'),T),nm:cs(q('.hm .nm'),T),mark:cs(q('.hm .mark'),T),
  hdb:cs(q('.hm .hd button'),T),home:cs(q('.home'),['background-color']),body:cs(document.body,['background-color','font-family']),tabs:cs(q('#tabs'),['background-color','height','border-top']),talk:cs(q('.talk'),T),talki:cs(q('.talk i'),['background-color','width']),
  root:cs(document.documentElement,['--hc','--hi','--hs','--hn','--hh','--hb','--sd','--soft','--sub','--ink','--card','--line','--berry','--main','--green','--f','--j','--st','--sb','--grp','--dbg'])}}})()"""
def go(g,name,res):
    ev=g.evaluate
    res[name]=ev(M)
if not guard.wait_free():sys.exit(3)
with h.page('ch',lang='ko',vp=(360,740),n=8) as g:
    ev=g.evaluate;res={}
    ev(SETUP);ev("A.tab('home');0");g.wait_for_timeout(1500)
    print('상태',ev("[S.projects.length,!!cur(),cur()?.rows,solo(),tab,dpr(),document.fonts.status,[...document.fonts].filter(f=>f.status=='loaded').map(f=>f.family+' '+f.weight).slice(0,12)]"))
    # 글자 폭: 시간 글꼴 후보
    print('글자폭',json.dumps(ev(r"""(()=>{const c=document.createElement('canvas').getContext('2d'),o={};
     for(const[n,f]of[['P800','800 100px "Pretendard Variable",Pretendard'],['P700','700 100px "Pretendard Variable",Pretendard'],['Jua','400 100px Jua']]){c.font=f;o[n]={};for(const ch of['0','1','2','3','4','5','6','7','8','9',':','단','0:42:10','12:05:33','1:11:11','8:88:88'])o[n][ch]=Math.round(c.measureText(ch).width*10)/10}
     return o})()"""),ensure_ascii=False))
    print('tnum',json.dumps(ev(r"""(()=>{const o={};for(const[n,f,w]of[['P800','"Pretendard Variable",Pretendard',800],['Jua','Jua',400]]){const s=document.createElement('span');s.style.cssText=`position:absolute;left:-999px;top:0;font:${w} 100px ${f};font-variant-numeric:tabular-nums;white-space:nowrap`;document.body.append(s);o[n]={};for(const t of['0:42:10','12:05:33','1:11:11','8:88:88','0','1','8',':']){s.textContent=t;o[n][t]=Math.round(s.getBoundingClientRect().width*10)/10}s.remove()}return o})()"""),ensure_ascii=False))
    for(w,hh)in[(360,740),(320,568),(412,915)]:
        g.set_viewport_size({'width':w,'height':hh});g.wait_for_timeout(700);ev("fit();room&&0;render();0");g.wait_for_timeout(900)
        t='%dx%d'%(w,hh)
        ev("if(S.timer){commit();save();render()}0");g.wait_for_timeout(500);go(g,t+'_off',res);g.screenshot(path=OUT+'now_%s_off.png'%t)
        ev("start(cur());render();0");g.wait_for_timeout(1200);go(g,t+'_on',res);g.screenshot(path=OUT+'now_%s_on.png'%t)
        ev("commit();save();render();0");g.wait_for_timeout(400)
    # 밤 모드(360)
    g.set_viewport_size({'width':360,'height':740});g.wait_for_timeout(600)
    ev("localStorage.setItem('tteu-fd','1');probe=async()=>{};setNight();render();0");g.wait_for_timeout(700)
    print('밤',ev("isNight()"))
    go(g,'night_off',res);g.screenshot(path=OUT+'now_night_off.png')
    ev("start(cur());render();0");g.wait_for_timeout(1200);go(g,'night_on',res);g.screenshot(path=OUT+'now_night_on.png')
    ev("commit();save();render();0");g.wait_for_timeout(300)
    ev("localStorage.setItem('tteu-fd','0');setNight();render();0");g.wait_for_timeout(500)
    # 같이 있기(여럿) 모드
    ev("S.opt.solo=false;save();render();0");g.wait_for_timeout(1500)
    print('여럿',ev("[solo(),typeof folk!='undefined'&&folk.length,guests().length]"))
    go(g,'group_off',res);g.screenshot(path=OUT+'now_group_off.png')
    ev("start(cur());render();0");g.wait_for_timeout(1200);go(g,'group_on',res);g.screenshot(path=OUT+'now_group_on.png')
    ev("commit();S.opt.solo=true;save();render();0");g.wait_for_timeout(300)
    # 목표·표시·마감이 있는 작품(목도리)
    ev("S.cur='b112';const p=cur();p.marks=[{row:70,text:'2코 줄이기'}];p.due=dk(Date.now()+3*864e5);save();render();0");g.wait_for_timeout(900)
    go(g,'scarf_off',res);g.screenshot(path=OUT+'now_scarf_off.png')
    ev("start(cur());render();0");g.wait_for_timeout(1200);go(g,'scarf_on',res);g.screenshot(path=OUT+'now_scarf_on.png')
    ev("commit();save();render();0")
    json.dump(res,open(OUT+'measure.json','w'),ensure_ascii=False,indent=1)
    print('오류',g.er[:3])
print('끝')
