import io,sys,base64;sys.path.insert(0,'h3')
from PIL import Image
from playwright.sync_api import sync_playwright
# fi: 엄지와 만나는 손가락(0 검지, 1 가운데). 맞닿는 방향은 그 손가락 끝 살이 보는 쪽
JS=r'''(q)=>{const P=W2(120,118,2),F=V.n(q.fr[0]),N=V.n(V.s(q.fr[1],V.m(F,V.d(q.fr[1],F)))),t=q.t*R3,c=V.a(V.m(N,Math.cos(t)),V.m(F,-Math.sin(t))),g=q.g||.12;let o={right:1,fr:[F,N],f:JSON.parse(JSON.stringify(q.f)),th:q.th.slice(),at:[0,0,0]};for(let i=0;i<3;i++){const B=hand(o),m=V.mix(pad(B,q.fi),pad(B,4),.5);o.at=V.a(o.at,V.s(P,m));o=solve(o,{[q.fi]:{p:V.a(P,V.m(c,-g)),n:c,w:3},4:{p:V.a(P,V.m(c,g)),n:V.m(c,-1),w:3}},{},7000)}window.PO=o;return[o.cost,c.map(v=>+v.toFixed(2)),o.f[q.fi].map(Math.round),o.th.map(Math.round),V.l(V.s(pad(hand(o),q.fi),pad(hand(o),4)))]}'''
A=[[-1,68,42,20],[1,72,55,28],[3,76,66,34],[5,78,72,38]]
def q(F,N,t=112,f=A,fi=0,th=(30,55,20,15,15)):return dict(fr=[F,N],t=t,f=f,fi=fi,th=list(th))
U=[[0,18,22,10],[0,66,45,22],[3,76,66,34],[5,80,72,38]]
Q=[q([-.6,.25,-.76],[-.76,0,.6]),q([-.75,.3,-.55],[-.55,-.1,.8]),q([-.45,.55,-.7],[-.8,-.1,.5]),
   q([-.6,.25,-.76],[-.76,0,.6],f=U,fi=1),q([-.75,.3,-.55],[-.55,-.1,.8],f=U,fi=1),q([-.55,.65,-.5],[-.7,-.1,.65],f=U,fi=1)]
def go(Q,cols=3,vw=25):
    with sync_playwright() as p:
        b=p.chromium.launch(channel='chrome',args=['--use-angle=metal','--enable-gpu']);g=b.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:300]));g.goto('about:blank')
        for f in('hand3','sc','kn'):g.add_script_tag(path=f'h3/{f}.js')
        o=Image.new('RGB',(500*cols,430*-(-len(Q)//cols)),'white')
        for i,x in enumerate(Q):
            print(i,g.evaluate(JS,x));m=Image.open(io.BytesIO(base64.b64decode(g.evaluate(f"render({{hands:[hand(PO)],tubes:[]}},680,580,{vw},1.6)").split(',')[1]))).convert('RGBA');m.thumbnail((500,430));o.paste(m,(500*(i%cols),430*(i//cols)),m)
        o.save('q4.png');b.close()
if __name__=='__main__':go(Q)
