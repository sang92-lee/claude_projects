# 대바늘 수업 공통 도구: 화면 단위 700x500 (x 오른쪽, y 아래, z 보는 쪽). 1단위 = 그림 2화소
import os,sys,numpy as np
from PIL import Image,ImageDraw,ImageFont
from r3d import relax,render,resample,Hook,hexc
HERE=os.path.dirname(os.path.abspath(__file__));OUT=os.path.dirname(HERE)
if os.environ.get('T'):OUT='/private/tmp/claude-501/-Users-sanghyeok-claude-projects/c740cc1e-67a9-4f7a-a107-567c74e3fa39/scratchpad/dk'   # 시험용
CREAM=hexc('#EBDCBC');YEL=hexc('#F2B84B');ORG=hexc('#D4792A');BG='#FFF6E6'
S0=int(os.environ.get('S','5'))
def needle(tip,d,R,L=1200,taper=5.2,cap=False):
    """tip: 끝점, d: 끝에서 손잡이 쪽 방향"""
    tip=np.array(tip,float);d=np.array(d,float);d/=np.linalg.norm(d);n=Hook([])
    prof=[(0,1.5),(.35*R,.24*R),(taper*.55*R,.68*R),(taper*R,.97*R),(taper*1.25*R,R),(L,R)]
    n.segs=[np.array([np.r_[tip+d*a,ra],np.r_[tip+d*b,rb]]) for (a,ra),(b,rb) in zip(prof[:-1],prof[1:])]
    if cap:n.segs.append(np.array([np.r_[tip+d*L,R*1.9],np.r_[tip+d*(L+R*.6),R*1.9]]))
    n.handle=1e9;n.tip=tip;n.d=d;n.R=R;return n
def join(*ns):
    h=Hook([]);h.segs=[s for n in ns if n is not None for s in n.segs];h.handle=1e9;return h if h.segs else None
def const(c):return lambda s:np.tile(c,(len(s),1))
def arclen(Q):return np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]
def near(P,p,a=0,b=None):b=b or len(P);return a+int(np.argmin(((P[a:b]-np.array(p[:3],float))**2).sum(1)))
def bands(Q,cuts,cols,soft=5):
    """실을 따라 cuts(점 번호)에서 색이 바뀐다"""
    d=arclen(Q);cs=[d[c] for c in cuts]
    def f(s):
        c=np.tile(cols[0],(len(s),1)).astype(float)
        for k,x in enumerate(cs):
            t=np.clip((s-x)/soft+.5,0,1)[:,None];c=c*(1-t)+cols[k+1]*t
        return c
    return f
def draw(name,strands,needles=(),ghostN=(),ghostY=(),S=None,op=.20,opY=.34,lens=None,save=True):
    """strands:[(Q,r,colf)]. ghostN: 가려진 곳에 흐리게 비칠 바늘, ghostY:[(Q,r,colf)] 가려진 곳에 비칠 실"""
    S=S or S0;h=join(*needles);im,d=render(700,500,S,strands,h,bg=BG);img=d['img'].astype(np.float32)
    def blend(g,o,cond):
        a=np.where(cond,o,0.)
        from scipy import ndimage as ndi
        E=g['E']&cond;a=np.where(E,min(1,o*1.5),a);a=ndi.gaussian_filter(a.astype(np.float32),S*.25)[...,None];img[:]=img*(1-a)+g['img']*a
    for q in ghostY:
        _,g=render(700,500,S,[q],None,bg=BG);blend(g,opY,(g['ID']>0)&(d['Z']>g['Z']+2*S))
    for n in ghostN:
        _,g=render(700,500,S,[],join(n),bg=BG);blend(g,op,(g['ID']>0)&(d['ID']>0)&(d['Z']>g['Z']+3*S))
    im=Image.fromarray(np.clip(img,0,255).astype(np.uint8)).resize((1400,1000),Image.LANCZOS)
    if save:im.save('%s/%s_raw.png'%(OUT,name))
    print(name,flush=True);return im,d
def lerp(a,b,t):return np.array(a,float)*(1-t)+np.array(b,float)*t
def ease(t):return t*t*(3-2*t)
F_='/System/Library/Fonts/AppleSDGothicNeo.ttc'
def sheet(names,out,cols=4,w=340,titles=True,ov=None):
    """확인용: 앱처럼 x 114~1296 만 잘라 폭 w 로 이어 붙인다"""
    h=int(w*290/340);rows=(len(names)+cols-1)//cols;im=Image.new('RGB',(cols*(w+8),rows*(h+8)),'#888');k=w/340
    for i,n in enumerate(names):
        p='%s/%s_raw.png'%(OUT,n)
        if not os.path.exists(p):continue
        a=Image.open(p).convert('RGB').crop((114,0,1296,1000)).resize((w,h),Image.LANCZOS)
        if ov and n in ov:overlay(a,ov[n],k)
        dr=ImageDraw.Draw(a)
        if titles:dr.text((5,3),n,font=ImageFont.truetype(F_,int(13*max(1,k*.8))),fill='#C2366B')
        im.paste(a,((i%cols)*(w+8),(i//cols)*(h+8)))
    im.save(out)
import re
def pathpts(d):
    t=re.findall(r'[MLCQ]|-?\d+\.?\d*',d);i=0;o=[];p=None;c=None
    def nx(n):
        nonlocal i;v=[float(q) for q in t[i:i+n]];i+=n;return v
    while i<len(t):
        if t[i] in 'MLCQ':c=t[i];i+=1
        if c=='M':p=np.array(nx(2));o.append(p);c='L'
        elif c=='L':p=np.array(nx(2));o.append(p)
        elif c=='Q':
            q=np.array(nx(4)).reshape(2,2);u=np.linspace(0,1,30)[1:,None];o+=list((1-u)**2*p+2*u*(1-u)*q[0]+u*u*q[1]);p=q[1]
        elif c=='C':
            q=np.array(nx(6)).reshape(3,2);u=np.linspace(0,1,40)[1:,None];o+=list((1-u)**3*p+3*u*(1-u)**2*q[0]+3*u*u*(1-u)*q[1]+u**3*q[2]);p=q[2]
    return np.array(o)
def overlay(a,o,k=1):
    K=3;b=a.resize((a.width*K,a.height*K),Image.LANCZOS);dr=ImageDraw.Draw(b);k=k*K;RED='#E4572E'
    for d in o.get('arrows',[]):
        P=pathpts(d)*k;L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];e=P[-1];b0=np.array([np.interp(L[-1]-11*k,L,P[:,j]) for j in(0,1)]);v=(e-b0)/np.linalg.norm(e-b0);n=np.array([-v[1],v[0]]);B=[tuple(p) for p,l in zip(P,L) if l<L[-1]-9*k]+[tuple(b0+v*2*k)]
        for wd,c,x in((8*k,'white',1.8*k),(5*k,RED,0)):
            dr.line(B,fill=c,width=int(wd),joint='curve');q=B[0];dr.ellipse([q[0]-wd/2,q[1]-wd/2,q[0]+wd/2,q[1]+wd/2],fill=c)
            dr.polygon([tuple(e+v*x*1.6),tuple(b0+n*(8*k+x)-v*x),tuple(b0-n*(8*k+x)-v*x)],fill=c)
    for d in ([o['lead']] if o.get('lead') else []):
        for sub in re.findall(r'M[^M]+',d):
            P=pathpts(sub)*k;dr.line([tuple(p) for p in P],fill='white',width=int(3.4*k));dr.line([tuple(p) for p in P],fill='#6B4A24',width=int(1.7*k))
    for x,y,t in o.get('labels',[]):
        f=ImageFont.truetype(F_,int(13*k),index=6);dr.text((x*k,y*k),t,font=f,fill='#4A341C',anchor='mm',stroke_width=int(2.2*k),stroke_fill=BG)
    a.paste(b.resize(a.size,Image.LANCZOS))
