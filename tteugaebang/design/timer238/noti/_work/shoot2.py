import pathlib,json
from playwright.sync_api import sync_playwright
d=pathlib.Path(__file__).resolve().parent.parent
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome",headless=True)
    try:
        g=b.new_page(viewport={"width":1524,"height":900},device_scale_factor=2)
        g.goto((d/"noti.html").as_uri());g.wait_for_timeout(200)
        g.screenshot(path=str(d/"확인.png"),full_page=True)
        for i,c in enumerate([(0,0,1524,760),(0,1500,1524,760)]): pass
        H=g.evaluate("document.documentElement.scrollHeight");print(H)
        h2=g.evaluate("[...document.querySelectorAll('h2')].map(e=>e.getBoundingClientRect().top)");print(h2)
        for n,a,z in [("a",0,2),("b",2,4),("c",4,6),("d",6,8)]:
            g.screenshot(path=str(d/f"_work/v_{n}.png"),full_page=True,clip=dict(x=0,y=h2[a],width=1524,height=h2[z]-h2[a]))
        for r in json.loads(g.evaluate("JSON.stringify(REPORT)")): print(r)
    finally: b.close()
