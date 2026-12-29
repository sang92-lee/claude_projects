# 밤 창문 확인판: 별밤 방에 낮 창문과 나란히, 금지 요소 검사
import re
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport=dict(width=1130,height=600));g.on('pageerror',lambda e:print('ERR',e))
    for f in('room_art.js','room_shell3.js','night_win.js'):g.add_script_tag(path=f)
    A=g.evaluate('RN.win')
    print('금지 요소:',set(re.findall(r'<(\w+)',A))-{'g','path','circle','ellipse'} or '없음','금지 속성:',set(re.findall(r' ([\w:-]+)=',A))-{'d','fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','opacity','transform','cx','cy','rx','ry','r'} or '없음','0 없는 소수:',len(re.findall(r'(?<![0-9])\.[0-9]',A)),'긴 소수:',len(re.findall(r'\.\d{4,}',A)),'NaN:',len(re.findall('NaN|undefined',A)),'글자',len(A))
    g.evaluate("""()=>{const w='#34335C',at=(x,s)=>`<g transform="translate(${x} 68) scale(1.31)">${s}</g>`,D=RA.SQW[1][1];
    const room=`<svg width="345" viewBox="0 0 320 412">${RB.sqShell(3,w,0,4)+RB.trim(3,1)+at(92,D)+at(228,RN.win)+RB.sqShellFront(w,4)}</svg>`,big=s=>`<svg width="345" height="345" viewBox="-42 -42 84 84" style="background:${w};border-radius:14px">${s}</svg>`;
    document.body.outerHTML=`<body style="margin:0;background:#FBF3EA;font:15px sans-serif;color:#5A3650"><div style="display:flex;gap:16px;padding:24px;align-items:flex-start"><div>${room}<p>별밤 방 345px (왼쪽 낮, 오른쪽 밤)</p></div><div>${big(D)}<p>지금 낮 창문</p></div><div>${big(RN.win)}<p>새 밤 창문</p></div></div>`}""")
    g.screenshot(path='night_win.png',full_page=True);b.close()
