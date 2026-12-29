# 액자 확인판: 크게, 60px, 벽 3칸·5칸에 건 모습. 금지 요소 검사
import re
from playwright.sync_api import sync_playwright
HAT='<path d="M-44 30Q-48-34 0-40Q48-34 44 30Z" fill="#FFF3E0" stroke="#5A3650" stroke-width="4" stroke-linejoin="round"/><path d="M-46 22H46V44Q0 52-46 44Z" fill="#EE9AAB" stroke="#5A3650" stroke-width="4" stroke-linejoin="round"/><circle cx="0" cy="-44" r="12" fill="#FFFDF8" stroke="#5A3650" stroke-width="4"/>'
SCARF='<path d="M-40-44H40" fill="none" stroke="#B7793C" stroke-width="7" stroke-linecap="round"/><path d="M-18-44H18V34H-18Z" fill="#8FBAD6" stroke="#5A3650" stroke-width="4" stroke-linejoin="round"/><path d="M-18-20H18M-18 4H18" fill="none" stroke="#6A97B8" stroke-width="3"/><path d="M-14 34V48M-5 34V48M5 34V48M14 34V48" fill="none" stroke="#6A97B8" stroke-width="4" stroke-linecap="round"/>'
JS="""(a)=>{const [n,wall,items,yy]=a;const c=320/n,k=Math.min(c,112)/80,kw=Math.min(k,1.05),cl=(x,q)=>Math.max(14+q,Math.min(306-q,x));let b=RA.sqShell(n,wall,0);
items.forEach((v,i)=>{b+=`<g transform="translate(${cl((i+.5)*c,32*kw)} ${yy}) scale(${.43*kw})">${FA.frameArt(v[0],v[1])}</g>`});return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 130">${b}</svg>`}"""
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport=dict(width=1500,height=1300),device_scale_factor=2);g.on('pageerror',lambda e:print('ERR',str(e)[:400]));g.goto('about:blank');g.add_script_tag(path='room_art.js');g.add_script_tag(path='frame_art.js')
    kinds=['wip','done','lace','empty'];big=[g.evaluate("(a)=>FA.frameArt(a[0],a[1])",[k,(HAT if i%2==0 else SCARF) if k!='empty' else '']) for i,k in enumerate(kinds)]
    allsvg=''.join(g.evaluate("(k)=>FA.frameArt(k,'')",k) for k in kinds);bad=set(re.findall(r'<(\w+)',allsvg))-{'g','path','circle','ellipse'};print('금지 요소:',bad or '없음')
    attrs=set(re.findall(r' ([\w:-]+)=',allsvg))-{'d','fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','opacity','transform','cx','cy','rx','ry','r'};print('금지 속성:',attrs or '없음')
    print('0 없는 소수:',len(re.findall(r'(?<![0-9])\.[0-9]',allsvg)),'NaN:',allsvg.count('NaN'),'undefined:',allsvg.count('undefined'),'글자 수:',[len(s) for s in big])
    w3=g.evaluate(JS,[3,'#F6D9D4',[['wip',HAT],['done',SCARF],['lace',HAT]],49]);w3b=g.evaluate(JS,[3,'#D5E3EE',[['done',HAT],['empty',''],['wip',SCARF]],49])
    w5=g.evaluate(JS,[5,'#F7E6C8',[['wip',HAT],['done',SCARF],['lace',HAT],['empty',''],['done',HAT]],47]);w5b=g.evaluate(JS,[5,'#3A3560',[['lace',SCARF],['wip',HAT],['done',SCARF],['wip',SCARF],['empty','']],47])
    lab=['뜨는 중 · 나무','완성 · 금빛','레이스 테두리','빈 자리'];WALLS=['#F6D9D4','#F7E6C8','#D5E3EE','#3A3560']
    h='<body style="margin:0;background:#FBF3EA;font:15px -apple-system,sans-serif;color:#5A3650"><div style="padding:16px"><b>크게 (300px)</b><div style="display:flex;gap:14px;margin:8px 0 18px">'+''.join(f'<div style="text-align:center"><svg width="300" height="330" viewBox="-90 -100 180 198" style="background:{WALLS[i]};border-radius:14px">{s}</svg><br>{lab[i]}</div>' for i,s in enumerate(big))+'</div>'
    h+='<b>앱에서 보이는 크기 (틀 한 개 약 60px) · 벽지 네 가지</b><div style="display:flex;gap:10px;margin:8px 0 18px;flex-wrap:wrap">'+''.join(f'<div style="display:flex;gap:6px;padding:8px;background:{wc};border-radius:10px">'+''.join(f'<svg width="68" height="75" viewBox="-90 -100 180 198">{s}</svg>' for s in big)+'</div>' for wc in WALLS)+'</div>'
    h+='<b>벽 3칸에 건 모습 (방 폭 345px, 앱과 같은 크기)</b><div style="display:flex;gap:16px;margin:8px 0 18px">'+''.join(f'<div style="width:345px;border-radius:14px;overflow:hidden">{s}</div>' for s in (w3,w3b))+'</div>'
    h+='<b>벽 5칸에 건 모습</b><div style="display:flex;gap:16px;margin:8px 0 18px">'+''.join(f'<div style="width:345px;border-radius:14px;overflow:hidden">{s}</div>' for s in (w5,w5b))+'</div>'
    h+='<b>벽 3칸 · 2배 확대</b><div style="width:690px;border-radius:14px;overflow:hidden;margin-top:8px">'+w3+'</div></div>'
    g.set_content(h);g.screenshot(path='frame_preview.png',full_page=True);b.close()
