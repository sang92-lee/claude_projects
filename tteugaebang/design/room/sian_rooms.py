# 방 시안 그림 뽑기: 345px을 3배(1035)로, 그리고 셋 나란히
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport=dict(width=1115,height=520),device_scale_factor=3);g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
    for f in('room_art.js','sian_rooms.js'):g.add_script_tag(path=f)
    put=lambda h:g.evaluate('h=>{document.body.outerHTML=h}','<body style="margin:0;background:#FCEBE7">'+h+'</body>')
    S={k:g.evaluate('k=>RS.svg(k)',k) for k in'ABC'}
    for k in S:put(f'<div id="z" style="width:345px;line-height:0">{S[k]}</div>');g.locator('#z').screenshot(path=f'sian_{k}.png')
    put('<div id="z" style="display:flex;gap:20px;padding:16px 20px 20px;width:1075px;background:#FFF9F6;align-items:flex-start">'+''.join(f'<div style="width:345px"><b style="font:700 20px -apple-system,sans-serif;color:#4B2E42;display:block;margin:0 0 8px 4px">{k}</b><div style="line-height:0;border-radius:18px;overflow:hidden">{S[k]}</div></div>' for k in S)+'</div>')
    g.locator('#z').screenshot(path='sian_all.png');b.close()
