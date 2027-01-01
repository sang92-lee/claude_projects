# 시안 찍기(작업용). 다른 시험이 브라우저를 쓰는 동안에는 기다린다.
# 쓰는 법: python3 shoot.py <html> <out.png> [폭=1500] [clip 들: 이름=x,y,w,h ...]
import subprocess, sys, time, pathlib
PAT = "runp.py|reg.sh|pub237"
def busy():
    r = subprocess.run(["pgrep", "-fl", PAT], capture_output=True, text=True)
    return r.stdout.strip()
t0 = time.time()
while True:
    b = busy()
    if not b: break
    if time.time() - t0 > 8 * 60:
        print("BUSY_TIMEOUT", b.replace("\n", " | ")); sys.exit(3)
    print("busy ->", b.replace("\n", " | "), "… 30초 쉼", flush=True); time.sleep(30)
html, out = sys.argv[1], sys.argv[2]
width = int(sys.argv[3]) if len(sys.argv) > 3 else 1500
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    br = p.chromium.launch(headless=True, args=["--mute-audio"])
    try:
        pg = br.new_page(viewport={"width": width, "height": 900}, device_scale_factor=2)
        pg.goto(pathlib.Path(html).resolve().as_uri())
        pg.wait_for_timeout(250)
        pg.screenshot(path=out, full_page=True)
        rep = pg.evaluate("window.REPORT ? JSON.stringify(window.REPORT) : ''")
        if rep: print("REPORT", rep)
        size = pg.evaluate("[document.documentElement.scrollWidth, document.documentElement.scrollHeight]")
        print("page", size, "fonts:", pg.evaluate("(()=>{const c=document.createElement('canvas').getContext('2d');const f=n=>{c.font='20px '+n+', monospace';const a=c.measureText('가Ag014').width;c.font='20px monospace';return a!==c.measureText('가Ag014').width};return ['Roboto','Noto Sans KR','-apple-system','Apple SD Gothic Neo'].map(n=>n+':'+f(n)).join(' ')})()"))
    finally:
        br.close()
print("ok", out)
