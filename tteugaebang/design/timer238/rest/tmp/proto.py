# 홈 화면 고침 후보를 실제 앱에 끼워 본다(소스는 안 건드리고, 브라우저 안에서만 글·모양을 바꾼다)
import sys,os,json
D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D);import h,guard
from PIL import Image
SETUP="S.opt.t1={home:1,work:1,town:1,yarn:1,cal:1};S.opt.qt=1;S.opt.co=false;ttlTm=1;for(const k in TTL)ttlS().got[k]=1;save();document.querySelector('#splash')?.remove();0"
BASE=r"""
.acts>button.tb{position:relative}
.acts .ts{position:absolute;left:50%;top:-9px;transform:translateX(-50%);z-index:1;display:flex;align-items:center;gap:4px;height:20px;padding:0 8px 0 7px;border-radius:10px;background:var(--hc);box-shadow:var(--sd);font:700 11.5px/20px var(--f);font-style:normal;white-space:nowrap;color:#6B5661}
.acts .ts:before{content:"";flex:none;box-sizing:border-box;width:7px;height:9px;border:solid currentColor;border-width:0 2.5px}
.acts .tb.on .ts{color:#2F7D55}
.acts .tb.on .ts:before{width:8px;height:8px;border:0;border-radius:50%;background:currentColor}
:root.night .acts .ts{color:#D9C7D2}
:root.night .acts .tb.on .ts{color:#8FD6A8}
.acts>button.tb>.tm{background:none;padding:0;border-radius:0;font:800 clamp(23px,7.2vw,30px)/26px var(--f);letter-spacing:-.02em;font-variant-numeric:tabular-nums}
@media(max-height:700px){.acts .ts{top:-7px;height:18px;line-height:18px;font-size:11px}}
"""
VAR={'A':'',
'B':r""".acts .tb.on>i{background:#2F7D55}.acts .tb.on>i svg{stroke:#fff}:root.night .acts .tb.on>i{background:#8FD6A8}:root.night .acts .tb.on>i svg{stroke:#1F3A2B}""",
'C':r""".acts .tb.on>i{font:800 18px/1 var(--f);font-style:normal;color:var(--hn);letter-spacing:-.02em}""",
'D':r""".acts>button.tb.on{gap:2px;margin-top:8px}.acts .tb.on .ts{position:static;transform:none}.acts>button.tb.on>.tm{font-size:clamp(25px,8vw,32px);line-height:36px}
.acts>button.tb.on>.tp{height:32px;padding:0 16px;border-radius:16px;background:var(--hc);box-shadow:var(--sd);font:700 14px/32px var(--f);color:var(--hn)}
@media(max-height:700px){.acts>button.tb.on{margin-top:0;gap:1px}.acts>button.tb.on>.tm{line-height:30px}.acts>button.tb.on>.tp{height:28px;line-height:28px}}"""}
TB=r"""window.TB=v=>{const b=document.querySelector('.acts>button[data-a=timer]');if(!b)return 0;const run=!!S.timer,
 ic=run?'<svg viewBox="0 0 24 24"><path d="M8.5 5v14M15.5 5v14"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>',ts=`<b class="ts">${run?'뜨는 중':'쉬는 중'}</b>`,tm=`<span class="tm">${clock(running())}</span>`;
 if(!v){b.className='';b.innerHTML=`<i>${ic}</i><span>${run?`쉬기 ${tm}`:'뜨기 시작'}</span>`;return 1}
 b.className='tb'+(run?' on':'');
 b.innerHTML=!run?`<i>${ic}</i>${ts}<span>뜨기 시작</span>`:v=='C'?`<i>쉬기</i>${ts}${tm}`:v=='D'?`${ts}${tm}<span class="tp">쉬기</span>`:`<i>${ic}</i>${ts}${tm}`;return 1};
window.CSSV=c=>{let s=document.querySelector('#tbcss');if(!s){s=document.createElement('style');s.id='tbcss';document.head.append(s)}s.textContent=c};
if(!window.L0_){window.L0_=label;label=function(x,k,s,n,t,me){if(me&&window.LBNEW&&S.timer&&solo()){const p=cur();t=p?hm((p.sec||0)+running()):t}return L0_(x,k,s,n,t,me)}}0"""
def shots(g,tag,out,vw,vh,clipY):
    g.wait_for_timeout(350)
    f=D+'/p_%s.png'%tag;g.screenshot(path=f);im=Image.open(f).convert('RGB')
    out[tag]=im;im.crop((0,clipY[0]*2,vw*2,clipY[1]*2)).save(D+'/pc_%s.png'%tag)
if not guard.wait_free():sys.exit(3)
with h.page('ch',lang='ko',vp=(360,740),n=8) as g:
    ev=g.evaluate;out={}
    ev(SETUP);ev("A.tab('home');0");g.wait_for_timeout(1500);ev(TB)
    ev("cur().sec=7800;save();0")
    def state(on):
        ev("if(S.timer){commit();save();render()}0");g.wait_for_timeout(250)
        ev("cur().sec=7800;0")
        if on:ev("start(cur());S.timer.start=Date.now()-2529400;S.timer.r0=cur().rows-9;render();0");g.wait_for_timeout(500)
    sizes=[(360,740,(470,675))] if len(sys.argv)<2 else [(360,740,(470,675)),(320,568,(350,503)),(412,915,(645,850))]
    for vw,vh,cy in sizes:
        g.set_viewport_size({'width':vw,'height':vh});g.wait_for_timeout(600);ev("fit();render();0");g.wait_for_timeout(700)
        for night in(0,1):
            ev("localStorage.setItem('tteu-fd','%d');probe=async()=>{};setNight();render();0"%night);g.wait_for_timeout(500)
            for on in(0,1):
                state(on)
                for v in['','A','B','C','D']:
                    if not on and v in'BCD' and v:continue
                    ev("CSSV(%s);window.LBNEW=%d;TB(%s)"%(json.dumps(BASE+VAR[v] if v else ''),1 if v else 0,json.dumps(v)))
                    shots(g,'%d_%s_%s_%s'%(vw,'n' if night else 'l','on' if on else 'off',v or 'now'),out,vw,vh,cy)
            state(0)
        ev("localStorage.setItem('tteu-fd','0');setNight();render();0")
    print('오류',g.er[:3],ev("ERRS.slice(0,3)"))
print('끝',len(out))
