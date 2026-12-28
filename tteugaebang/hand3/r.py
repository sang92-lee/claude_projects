import sys,base64,io,time
from PIL import Image
from playwright.sync_api import sync_playwright

def ghost(ev,n,W,H,ol):
    # 앞에서 안 보이는 실은 가운데 줄을 따라 점선으로 잇는다. 실 색만 바꿔 두 번 그려서, 색이 안 바뀐 자리를 가려진 곳으로 본다
    import base64,io,json
    from PIL import Image,ImageChops,ImageDraw
    f=lambda js:Image.open(io.BytesIO(base64.b64decode(ev(js).split(',')[1]))).convert('RGBA')
    ev(f"window.__s=SC['{n}']();1");a=f(f"(s=>render(s,{W},{H},s.vw||VW,{ol}))(__s)")
    b=f(f"(s=>render({{...s,tubes:s.tubes.map(t=>t.m==101||t.m==105?{{...t,m:104}}:t)}},{W},{H},s.vw||VW,{ol}))(__s)")
    vw,L=ev(f"(s=>[s.vw||VW,s.tubes.filter(t=>(t.m==101||t.m==105)&&!t.nd&&t.r==(t.r||0)&&t.pts.length>2&&t.pts.length!=21).map(t=>[t.m,t.pts.map(p=>[p[0],p[1]])])])(__s)")
    df=ImageChops.difference(a.convert('RGB'),b.convert('RGB')).convert('L').load();k=W/vw;D=ImageDraw.Draw(a);R=W/340*1.55*1.0;gap=W/340*6.4;out=[]
    for M,P in L:
        run=[];d=0;Q=[(W/2+x*k,H/2-y*k) for x,y in P];S=[]
        for (x0,y0),(x1,y1) in zip(Q,Q[1:]):
            m=max(1,int(((x1-x0)**2+(y1-y0)**2)**.5))
            S+=[(x0+(x1-x0)*i/m,y0+(y1-y0)*i/m) for i in range(m)]
        for x,y in S+[(-9,-9)]:
            i,j=int(x),int(y);hid=0<=i<W and 0<=j<H and df[i,j]<12 and a.getpixel((i,j))[3]>200
            if n in('a4','a7') and (y/W*340>(158 if n=='a4' else 999) or n=='a7' and x/W*340<112 and y/W*340>120):hid=False
            if n=='y4' and M==105:hid=False
            if hid:run.append((x,y));continue
            if len(run)>gap*1.2:
                c=int(len(run)//gap);o=(len(run)-(c-1)*gap)/2;out+=[(*run[min(len(run)-1,int(o+q*gap))],M) for q in range(c)]
            run=[]
    for r,c in ((R*1.75,(255,250,235,255)),(R,None)):
        for x,y,M in out:D.ellipse((x-r,y-r,x+r,y+r),fill=c or ((178,92,10,255)))
    return a
def run(names,out,cols=3,W=1020,H=870,th=480):
    t=time.time()
    with sync_playwright() as p:
        b=p.chromium.launch(channel='chrome',args=['--use-angle=metal','--enable-gpu']);g=b.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:900]));g.on('console',lambda m:print('>',m.text[:300]));g.goto('about:blank');g.add_script_tag(path='h3/hand3.js');g.add_script_tag(path='h3/sc.js');g.add_script_tag(path='h3/kn.js');I=[]
        for n in names:
            im=ghost(g.evaluate,n,W,H,2.6);im.save(f'h3/{n}.png');I.append(im)
        b.close()
    h=th*H//W;S=Image.new('RGB',(cols*th,-(-len(I)//cols)*h),'#FFF6EA')
    for i,im in enumerate(I):
        k=im.resize((th,h),Image.LANCZOS);S.paste(k,(i%cols*th,i//cols*h),k)
    S.save(out);print(len(I),'장',round(time.time()-t,1),'초')

if __name__=='__main__':run(sys.argv[2].split(','),sys.argv[1])
