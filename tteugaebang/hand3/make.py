# 손 그림을 뽑아 webp로 저장하고, 이름표 자리와 숨은 실 점선을 h3/ov.json에 적는다
import json,base64,io,sys;sys.path.insert(0,'h3')
from r import ghost
from PIL import Image
from playwright.sync_api import sync_playwright
from PIL import ImageDraw
# 돋보기: 왼쪽 위 빈자리에 실이 겹친 곳을 크게. (가운데 x, y, 반지름) 340칸 기준
ZM_={'c7':(176,190,33),'c8':(172,136,33),'c15':(172,176,33),'c9':(205,217,33)}
def zoom(im,big,x,y,r,cx=59,cy=61,R=55):
    q=big.width/340;S=im.width/340;d=int(2*R*S);c=big.crop((int((x-r)*q),int((y-r)*q),int((x+r)*q),int((y+r)*q))).resize((d,d),Image.LANCZOS)
    b=Image.new('RGBA',(d,d),(255,246,234,255));b.alpha_composite(c);k=Image.new('L',(d*2,d*2),0);ImageDraw.Draw(k).ellipse((4,4,d*2-4,d*2-4),fill=255);k=k.resize((d,d),Image.LANCZOS)
    o=Image.new('RGBA',(im.width*2,im.height*2),(0,0,0,0));D=ImageDraw.Draw(o);z=2*S;ang=__import__('math').atan2(y-cy,x-cx);C=__import__('math')
    def ell(X,Y,rr,w,col):D.ellipse(((X-rr)*z,(Y-rr)*z,(X+rr)*z,(Y+rr)*z),outline=col,width=int(w*z))
    p=(cx+C.cos(ang)*R,cy+C.sin(ang)*R,x+C.cos(ang+3.14159)*r,y+C.sin(ang+3.14159)*r)
    for w,col,e in((4.6,(255,253,248,255),1.1),(2.2,(90,54,80,255),0)):
        D.line([v*z for v in p],fill=col,width=int(w*z));ell(x,y,r+e,w,col);ell(cx,cy,R+e,w,col)
    o=o.resize(im.size,Image.LANCZOS);im.paste(b,(int((cx-R)*S),int((cy-R)*S)),k);im.alpha_composite(o);return im
D=sys.argv[1];N=sys.argv[2].split(',') if len(sys.argv)>2 else 'a1 a2 a8 a3 a9 a4 a5 a6 a7 c1 c2 c3 c4 c6 c7 c8 c9 c13 c10 c11 c12 k2 k3 k4 k5 k6 k7 k8 k9 k10 k11 k12 k13'.split();T=0;OV={}
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',args=['--use-angle=metal','--enable-gpu']);g=b.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:500]));g.goto('about:blank');g.add_script_tag(path='h3/hand3.js');g.add_script_tag(path='h3/sc.js');g.add_script_tag(path='h3/kn.js')
    for n in N:
        im=ghost(g.evaluate,n,1768,1508,4)
        if n in ZM_:im=zoom(im,ghost(g.evaluate,n,2720,2320,6.2),*ZM_[n])
        im=im.resize((1020,870),Image.LANCZOS);q=io.BytesIO();im.resize((884,754),Image.LANCZOS).save(q,'WEBP',quality=76,alpha_quality=90,method=6);open(f'{D}/h-{n}.webp','wb').write(q.getvalue());T+=len(q.getvalue())
        l=g.evaluate(f"LAB['{n}']||null");gh=None;o={}
        if l:o['l']=l
        if gh:
            S=[];cur=[]
            for x,y in gh:
                r,gg,bb,a=im.getpixel((min(1019,int(x*3)),min(869,int(y*3))))
                if a>200 and bb>125:cur.append((x,y))
                else:
                    if len(cur)>1:S.append(cur)
                    cur=[]
            if len(cur)>1:S.append(cur)
            o['g']=''.join('M'+'L'.join(f'{x:.0f} {y:.0f}' for x,y in c) for c in S)
        if o:OV[n]=o
    b.close()
json.dump(OV,open('h3/ov_%s.json'%N[0],'w'));print(T//1024,'KB',json.dumps(OV))
