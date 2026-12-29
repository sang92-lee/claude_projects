# 휜 화살표: 실 뒤로 지나는 구간은 실에 가려지게(실 화소가 있는 곳은 화살표를 지운다). 투명 PNG와, 첫 장에 얹은 그림을 만든다
import sys,numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as ndi
def bez(pts,n=80):
    P=[np.array(p,float)[None,:] for p in pts];t=np.linspace(0,1,n)[:,None]
    while len(P)>1:P=[(1-t)*P[i]+t*P[i+1] for i in range(len(P)-1)]
    return P[0]
def arrow(name,pts,out,W=15,col=(228,87,46),behind=None):
    c=bez(pts);SS=3;lay=Image.new('RGBA',(1400*SS,1000*SS),(0,0,0,0));d=ImageDraw.Draw(lay)
    def stroke(w,color):
        q=[tuple(p*SS) for p in c[:-6]];d.line(q,fill=color,width=int(w*SS),joint='curve')
        r0=w*SS/2;x,y=q[0];d.ellipse([x-r0,y-r0,x+r0,y+r0],fill=color)
        e=c[-1];v=c[-1]-c[-8];v=v/np.linalg.norm(v);n=np.array([-v[1],v[0]]);hw=w*1.45;hl=w*2.3;b=e-v*hl
        d.polygon([tuple(e*SS),tuple((b+n*hw)*SS),tuple((b-n*hw)*SS)],fill=color)
    stroke(W+7,(255,255,255,255));stroke(W,col+(255,))
    lay=lay.resize((1400,1000),Image.LANCZOS);A=np.array(lay).astype(np.float32)
    b=np.load(name+'_buf.npz');yarn=(b['ID']>=10)
    ym=np.array(Image.fromarray((yarn*255).astype(np.uint8)).resize((1400,1000),Image.LANCZOS)).astype(np.float32)/255
    ym=np.clip(ndi.grey_dilation(ym,size=3),0,1)
    if behind is not None:
        yy,xx=np.mgrid[0:1000,0:1400];ym=ym*(((xx-behind[0])**2+(yy-behind[1])**2)<behind[2]**2)
    A[...,3]*=(1-ym);lay=Image.fromarray(A.astype(np.uint8),'RGBA');lay.save(out+'_arrow.png')
    base=Image.open(name+'_raw.png').convert('RGBA');base.alpha_composite(lay);base.convert('RGB').save(out+'_0_raw.png')
if __name__=='__main__':
    arrow('m_a3_1',[(440,350),(500,470),(630,470),(640,300)],'m_a3')
    arrow('m_a4_1',[(722,505),(660,560),(590,540),(570,440)],'m_a4')
    c=Image.new('RGB',(1400,740),'white')
    for i,p in enumerate(('m_a3','m_a4')):c.paste(Image.open(p+'_0_raw.png').crop((300,50,1000,790)),(i*700,0))
    c.save('zm_a.png')
