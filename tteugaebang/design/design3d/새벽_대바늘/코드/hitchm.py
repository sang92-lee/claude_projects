# 겉뜨기 그림의 코 잡기 고리를 잠기는 반매듭으로: 매듭 쪽 실이 겹친 곳 뒤 -> 오른 다리(앞) -> 바늘 위 -> 왼 다리(뒤) -> 겹친 곳 앞
# 쓰기: hitchm.py m 장면들 | hitchm.py m2nd.py 장면들 | wraph.py | row2.py B | m31.py tm4 | mw.py A   (T=1 임시 폴더)
import os,sys,runpy;H0=os.path.dirname(os.path.abspath(__file__));sys.dont_write_bytecode=True;D_=os.path.dirname(H0);K_=os.path.dirname(D_)+'/대바늘/코드';sys.path[:0]=[H0,K_]
OUT='/private/tmp/claude-501/-Users-sanghyeok-claude-projects/c740cc1e-67a9-4f7a-a107-567c74e3fa39/scratchpad/mid' if os.environ.get('T') else D_
KEEP=os.environ.get('T');os.environ.pop('T',None)
import dk;dk.OUT=OUT
import m as M;from m import A,r
def ring(x,xt=None,ny=M.NY,g=12,bR=23,bL=20,zn=0,yb=M.YB):
    t=x if xt is None else xt;q=M.Q_
    return [A([x+1,yb,-1.05*r]),A([x+bR,yb-32,.55*r]),A([t+g+(bR-g)*.35+(x-t)*.25,ny+26,zn+q*.85]),A([t+g,ny,zn+q]),A([t+.3*g,ny-q*.8,zn+.6*q]),A([t,ny-q,zn]),A([t-.3*g,ny-q*.8,zn-.6*q]),A([t-g,ny,zn-q]),A([t-g-(bL-g)*.35+(x-t)*.25,ny+26,zn-q*.85]),A([x-bL,yb-32,-.45*r]),A([x-2,yb+2,1.05*r])]
def dropped(x,yb=M.YB,h=70,b=33):
    return [A([x+1,yb,-1.05*r]),A([x+b-3,yb-20,.3*r]),A([x+b,yb-34,.7*r]),A([x+b-4,yb-50,-.1*r]),A([x+13,yb-h+4,-.9*r]),A([x,yb-h,-1.2*r]),A([x-13,yb-h+4,-.9*r]),A([x-b+4,yb-50,-.1*r]),A([x-b,yb-34,.6*r]),A([x-b+5,yb-18,.8*r]),A([x-2,yb+2,1.05*r])]
CS=int(os.environ.get('CS','7'));b0=M.bands
M.bands=lambda Q,i,c,**k:b0(Q,list(i[:-1])+[i[-1]+CS],c,**k)   # 겹친 곳까지는 헌 코 색
M.ring=ring;M.dropped=dropped
w,a=sys.argv[1],sys.argv[2:]
if w=='m':
    for n in a:M.m15() if n=='m15' else M.scene(n)
else:
    if KEEP:os.environ['T']=KEEP
    sys.argv=[w]+a;p=H0+'/'+w;runpy.run_path(p if os.path.exists(p) else K_+'/'+w,run_name='__main__')
