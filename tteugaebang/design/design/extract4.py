import sys;sys.path.insert(0,'t93')
from tw import INIT
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');c=b.new_context(viewport={'width':1700,'height':1000},device_scale_factor=1,service_workers='block');c.add_init_script(INIT);g=c.new_page();g.goto('http://localhost:8864/');g.wait_for_timeout(2300)
    for k,f in [(2,0),(3,0),(3,1),(3,2),(4,0),(5,0)]:
        try:
            o=g.evaluate("([k,f])=>crSteps(k,f)",[k,f])
        except Exception as e:
            print(k,f,'ERR',str(e)[:100]);continue
        print('==',k,f,len(o))
        for i,(t,v) in enumerate(o):
            print(i+1,t[:70]);open(f'design/others/L{k}_{f}_{i+1}.svg','w').write(v)
        g.evaluate("""([k,f])=>{const o=crSteps(k,f);document.body.innerHTML='<div id=w style="display:grid;grid-template-columns:repeat(5,320px);gap:6px;background:#FFF6E6;padding:6px;width:max-content">'+o.map(([t,v],i)=>'<div style="font:11px sans-serif"><b>'+(i+1)+'</b> '+t.slice(0,70)+'<div>'+v+'</div></div>').join('')+'</div>';document.body.style.overflow='auto'}""",[k,f])
        g.wait_for_timeout(1200);g.locator('#w').screenshot(path=f'design/others/L{k}_{f}.png')
        g.goto('http://localhost:8864/');g.wait_for_timeout(1500)
    b.close()
