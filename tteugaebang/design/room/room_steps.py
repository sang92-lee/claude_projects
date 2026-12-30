# 방 넓히기 보상 그림 4장을 뽑는다: python3 room_steps.py <낼 폴더>  → step.js, step.png
import sys,re,json
from playwright.sync_api import sync_playwright
O=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport=dict(width=1000,height=600),device_scale_factor=2);g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
    g.add_script_tag(path='room_b.js');A=g.evaluate(open('room_steps.js').read())
    assert not any("'" in s or '\\' in s for s in A)
    open(O+'/step.js','w').write("const RMSTEP=["+','.join("'"+s+"'" for s in A)+"];\n")
    T=''.join(A);print('글자',[len(s) for s in A],'태그',set(re.findall(r'<(\w+)',T)),'나쁜 값',re.findall(r'NaN|undefined|Infinity|matrix',T),'.5꼴',len(re.findall(r'(?<![0-9])\.[0-9]',T)))
    row=lambda w,gap:'<div style="display:flex;gap:%dpx;padding:14px">'%gap+''.join(f'<svg width="{w}" height="{w*.75}" viewBox="0 0 120 90">{s}</svg>' for s in A)+'</div>'
    g.set_content('<body style="margin:0"><div id="Z" style="background:#FAF4F0;width:max-content">'+row(76,12)+row(228,12)+'</div>');g.locator('#Z').screenshot(path=O+'/step.png')
    b.close()
