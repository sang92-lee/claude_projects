import sys;sys.path.insert(0,'t93')
from tw import INIT
from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');c=b.new_context(viewport={'width':1500,'height':1000},device_scale_factor=1,service_workers='block');c.add_init_script(INIT);g=c.new_page();g.goto('http://localhost:8864/');g.wait_for_timeout(2300)
    o=g.evaluate("""(()=>{let o=[flX('d2','a'),flX('e4','b')];for(const[k,f]of[[3,1],[3,2],[2,3]])o.push(crSteps(k,f)[0][1]);
      // computed style for .flx
      const d=document.createElement('div');d.innerHTML=o[0];document.body.appendChild(d);
      const t=d.querySelector('.flx');let cs=null;if(t){const s=getComputedStyle(t);cs={ff:s.fontFamily,fs:s.fontSize,fw:s.fontWeight,fill:s.fill,stroke:s.stroke,sw:s.strokeWidth,po:s.paintOrder,ta:s.textAnchor}}
      const classes=new Set();d.querySelectorAll('[class]').forEach(e=>e.classList.forEach(c=>classes.add(c)));
      return {o,cs,classes:[...classes]}})()""")
    for n,s in zip(['d2','e4','in1','in2','in3'],o['o']):
        open(f'design/orig_{n}.svg','w').write(s);print(n,len(s))
    print(o['cs'],o['classes'])
    b.close()
