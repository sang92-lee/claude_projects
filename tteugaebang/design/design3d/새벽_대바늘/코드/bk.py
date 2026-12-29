# 뒤집은 뒤 실을 바늘 밑으로 해서 뒤로 보내기 (tm17c d e x). 뜬 줄은 tm17 과 같은 실 모양을 크게 본 것
import os,sys;H0=os.path.dirname(os.path.abspath(__file__));sys.dont_write_bytecode=True;AR=sys.argv[1:];sys.argv=['x','m'];TT=os.environ.get('T')
os.environ['T']='1';sys.path[:0]=[H0]
import hitchm as H;import m as M,mw as MW;from dk import *;import dk;A=np.array
SP=H.OUT;F=SP+'/row1.npy'
if not os.path.exists(F):np.save(F,MW.row1()[0])
r=M.r;Rn=M.Rn;Q=MW.rot(np.load(F),180);xr=MW.rot(A([MW.XR-MW.WW*(MW.n-1),0,0]),180)[0]
Q=np.c_[(Q[:,:2]-[xr,MW.NYW])/MW.k+[M.X0,M.NY],Q[:,2]/MW.k]
TIP=M.X0+E if (E:=float(os.environ.get('TIPX','106'))) else 0
def tr(p):q=MW.rot(np.array(p,float)[None],180)[0];return np.r_[(q[:2]-[xr,MW.NYW])/MW.k+[M.X0,M.NY],q[2]/MW.k]
IB=near(Q,tr(MW.T([M.X0-2,M.YB+2,1.05*M.r])));KEEP=len(Q)-392
OFF=[A([760,372,-42])]
PATH={ # 첫 코 밑동(앞)에서 나온 실뭉치 실. 숫자 넷째가 1이면 그 자리를 붙잡는다
 'tm17c':[(449,246,36),(436,272,48),(398,306,54,1),(356,350,50),(330,420,46),(318,560,44)],
 'tm17d':[(455,250,32),(490,269,24),(530,279,16),(580,284,12),(640,292,6),(760,312,0)],
 'tm17e':[(452,245,32),(472,248,18),(483,262,-8,1),(466,278,-38,1),(456,306,-46),(478,334,-46),(560,352,-42)]+OFF,
 'tm17x':[(446,226,34),(456,205,33),(458,185,Rn+r+2,1),(455,163,18),(453,156,0,1),(456,165,-20),(462,190,-Rn-r-2),(468,235,-36),(478,285,-40),(510,322,-42),(575,344,-42)]+OFF}
ARW={ # 340x290 칸 자리, 뒤로 지나는 구간(경로 비율)
 'tm17c':('M184 214C214 238 262 234 277 202C290 178 274 162 248 163L221 163',(.82,1),.5),
 'tm17d':('M274 180C288 208 270 234 244 222C228 214 216 199 211 177',(.5,1),.5)}
HAND={'tm17d':((568,283),0)}   # 집는 점(700x500 단위), 기울기
def lift(q):
    """바늘 위로 넘긴 실에 첫 코가 딸려 올라간 모습"""
    s=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1));w=s((q[:,0]-376)/50)*s((q[:,1]-196)/26)*s((330-q[:,1])/80);o=q.copy();o[:,1]-=17*w;return o
def withhand(im,d,G,at,ang):
    """오른손 엄지와 검지로 실을 집는다: 집은 곳 너머 실 < 손가락 < 실과 바늘 < 엄지"""
    a0=sys.argv;sys.argv=['x'];import wraph as WH;sys.argv=a0;from scipy import ndimage as ndi
    i=near(G,(at[0],at[1],12),KEEP);cut=arclen(G)[i]+3;ID,SS=d['ID'],d['SS'];S=S0;fg=ndi.binary_dilation(ID>0,iterations=2)
    far=fg&(ndi.grey_dilation(np.where(ID>=10,SS,0),size=5)>cut)&(ndi.maximum_filter(ID,size=5)>=10)
    rgb=np.asarray(im).astype(np.float32);out=np.zeros((1000,1400,3),np.float32);out[:]=hexc(BG)
    def put(m):
        a=np.asarray(Image.fromarray((m*255).astype(np.uint8)).resize((1400,1000),Image.LANCZOS)).astype(np.float32)[...,None]/255;out[:]=out*(1-a)+rgb*a
    def lay(l):q=np.asarray(l).astype(np.float32);a=q[...,3:]/255;out[:]=out*(1-a)+q[...,:3]*a
    at=G[i,:2]
    put(far);lay(WH.hl('f2',tuple(at),ang,False));put(fg&~far);lay(WH.hl('f2t',tuple(at),ang,False));return Image.fromarray(np.clip(out,0,255).astype(np.uint8))
def make(n):
    B=Q[:KEEP].copy()
    if n=='tm17x':B=lift(B)
    c=[tuple(B[-1])]+PATH[n];T_,pin=resample(c,r/3)
    a=len(B);P=np.vstack([B[-a:],T_[1:]]);pn=np.r_[np.ones(a,bool),np.asarray(pin[1:],bool)];pn[a-10:a]=False;pn[-1]=True
    h=needle((TIP,M.NY,0),(-1,0,0),Rn);R=relax(P,pn,r,h,it=220,smooth=.2,log=False);G=np.vstack([B[:-a],R]);np.save(SP+'/'+n+'.npy',G)
    im,d=draw(n,[(G,r,bands(G,[IB],[CREAM,YEL],5))],[h],ghostN=[h],save=False)
    im=im.convert('RGB')
    if n in HAND:im=withhand(im,d,G,*HAND[n])
    os.makedirs(DST+'/글없이',exist_ok=True);im.save('%s/글없이/%s_글없이.png'%(DST,n))
    if n in ARW:
        p,bh,fd=ARW[n];cr=im.crop((114,0,1296,1000));o=cr.copy();overlay(o,dict(arrows=[p]),1182/340);m=np.zeros((1000,1182),np.float32)
        if bh:
            from scipy import ndimage as ndi
            V=pathpts(p)*[1182/340,1000/290];L=arclen(V);L/=L[-1];g=Image.new('L',(1182,1000));ImageDraw.Draw(g).line([tuple(v) for v,l in zip(V,L) if bh[0]<=l<=bh[1]],fill=255,width=84,joint='curve')
            f=np.asarray(Image.fromarray(((d['ID']>0)*255).astype(np.uint8)).resize((1400,1000),Image.LANCZOS).crop((114,0,1296,1000))).astype(np.float32)/255;m=f*(np.asarray(g)>0)*fd
        m=m[...,None];im.paste(Image.fromarray((np.asarray(o)*(1-m)+np.asarray(cr)*m).astype(np.uint8)),(114,0))
    im.save('%s/%s_raw.png'%(DST,n))
DST=SP if TT else os.path.dirname(H0)
if __name__=='__main__':
    for n in AR:make(n)
