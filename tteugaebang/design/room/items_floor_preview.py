# 바닥 물건 40~81 확인판. python3 items_floor_preview.py [draft 시작 끝 저장경로 | all]
import sys,re
from playwright.sync_api import sync_playwright
CHECK="(x,y,w,h)=>{let d='';for(let j=0;j*9<h;j++)for(let i=0;i*9<w;i++)if((i+j)%2)d+=`M${x+i*9} ${y+j*9}h9v9h-9Z`;return `<path d=\"${d}\" fill=\"#FFF3E4\"/>`}"
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport=dict(width=1500,height=900),device_scale_factor=1);g.on('pageerror',lambda e:print('ERR',str(e)[:400]))
    for f in('room_b.js','items_floor.js'):g.add_script_tag(path=f)
    g.evaluate("""()=>{window.V=(i,w,p,pat)=>{const m=RMB.item.f[i],s=m.s(p,pat).replace(/fi(\\w+)(?=[")])/g,(a)=>a+'_'+(window._n=(window._n||0)+0)+w+(p?p.m.slice(1):''));return `<svg width="${w}" height="${Math.round(w*1.06)}" viewBox="-60 -114 120 127" style="background:#EBC8AE;border-radius:12px;display:block">${s}</svg>`}}""")
    ids=g.evaluate("()=>RMB.item.f.map((v,i)=>v&&i>=40&&i<82?i:0).filter(Boolean)")
    A=''.join(g.evaluate("([i,c])=>RMB.item.f[i].s(0,c?(x,y,w,h)=>'':0)",[i,c]) for i in ids for c in(0,1))
    print(len(ids),'개 | 금지 요소:',set(re.findall(r'<(\w+)',A))-{'g','path','circle','ellipse','clipPath'} or'없음','| 금지 속성:',set(re.findall(r' ([\w:-]+)=',A))-{'d','fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','opacity','transform','cx','cy','rx','ry','r','id','clip-path'} or'없음','| 0 없는 소수:',len(re.findall(r'(?<![0-9])\.[0-9]',A)),'NaN:',len(re.findall('NaN|undefined|Infinity',A)))
    m=g.evaluate("""()=>RMB.item.f.map((v,i)=>{if(!v||i<40)return 0;const e=document.createElementNS('http://www.w3.org/2000/svg','svg');e.innerHTML=v.s();document.body.append(e);let a=[1e9,1e9,-1e9,-1e9];const I=e.getCTM().inverse();for(const q of e.querySelectorAll('path,circle,ellipse')){if((q.getAttribute('opacity')||1)<0.3||q.closest('clipPath')||q.closest('[clip-path]'))continue;const b=q.getBBox(),c=I.multiply(q.getCTM()),k=(+q.getAttribute('stroke-width')||0)/2;for(const[X,Y]of[[b.x-k,b.y-k],[b.x+b.width+k,b.y-k],[b.x-k,b.y+b.height+k],[b.x+b.width+k,b.y+b.height+k]]){const u=c.a*X+c.c*Y+c.e,w=c.b*X+c.d*Y+c.f;a=[Math.min(a[0],u),Math.min(a[1],w),Math.max(a[2],u),Math.max(a[3],w)]}}e.remove();return i+v.n+' '+a.map(Math.round)+' (w'+v.w+' top'+v.top+') '+v.s().length}).filter(Boolean)""")
    print('\n'.join(m))
    H=lambda s:g.evaluate("h=>{document.body.innerHTML=h}",'<div id="Z" style="background:#FFF9F6;color:#4B2E42;font:600 14px -apple-system,sans-serif;padding:14px;display:grid;gap:12px;width:max-content;text-align:center;%s">'%s[0]+s[1]+'</div>')
    if sys.argv[1]=='draft':
        a,z,out=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        H(('grid-template-columns:repeat(5,auto)',''.join(g.evaluate("i=>`<div style='display:flex;align-items:end;gap:4px'>${V(i,215)}<div>${V(i,72)}${i}</div></div>`",i) for i in ids if a<=i<=z)));g.locator('#Z').screenshot(path=out)
    else:
        H(('grid-template-columns:repeat(9,auto)',''.join(g.evaluate("i=>`<div>${V(i,160)}${i} ${RMB.item.f[i].n}</div>`",i) for i in ids)));g.locator('#Z').screenshot(path='items_floor.png')
        H(('grid-template-columns:repeat(6,auto)',''.join(g.evaluate("([i,k])=>{const pat=RMB.item.f[i].pat?"+CHECK+":0;return `<div><div style='display:flex;gap:4px'>${['#C24D6B','#6E93C4','#7FA06A'].map(c=>V(i,112,RMB.tint(c),pat)).join('')}</div>${i} ${RMB.item.f[i].n}${pat?' (무늬)':''}</div>`}",[i,0]) for i in ids)));g.locator('#Z').screenshot(path='items_floor_col.png')
    b.close()
