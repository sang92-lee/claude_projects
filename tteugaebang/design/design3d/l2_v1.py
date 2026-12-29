# 수업 '두 손으로 잡기' 4칸: 3D 실·바늘 + 앱의 입체 손 그림
import sys,pickle,numpy as np
from PIL import Image
from scipy import ndimage as ndi
from l2ch import *
import hands as H
cam(1.1,-180,89.5)
KN=V2((X1,yc,0));print('매듭 화소',KN)
K3=1.724;F3=dict(k=K3,mir=1,ang=-24,ax=float(KN[0])-6,ay=float(KN[1])+4)      # 집는 손(f3): 앱과 같은 배율·각도, 집는 점을 매듭에
f3=H.T(**F3);TIP=np.array(f3(292,24));BASE=np.array(f3(500,190));d=(TIP-BASE)/np.linalg.norm(TIP-BASE);nv=np.array([d[1],-d[0]]);nv=nv if nv[0]<0 else -nv
C=TIP-d*150;print('검지 끝',TIP,'실이 넘는 자리',C)
W=lambda p,z,pin=0:unview(p[0],p[1],z)+(z,)+((1,) if pin else ())
def finger_over():
    # 매듭 쪽 -> 검지 앞을 넘어 -> 검지 왼쪽 위 가장자리(S)에서 뒤로 -> 실뭉치(왼쪽 위)
    S=C+nv*50
    return [W(C-nv*62+d*(-14),14),W(C-nv*30+d*(-4),30,1),W(C,34,1),W(C+nv*30+d*2,26,1),W(S+d*2,2,1),W(S+nv*40+d*4,-30),W((300,170),-45),W((170,60),-50),W((40,-50),-50),W((-90,-160),-50)],S
def comp(name,under=(),over=(),split=None,out_name=None):
    b=np.load(name+'_buf.npz');img=b['img'].astype(np.float32);ID=b['ID'];SSb=b['SS'];fg=ID>0
    def down(a):return np.array(Image.fromarray((a*255).astype(np.uint8)).resize((1400,1000),Image.LANCZOS)).astype(np.float32)/255
    rgb=np.array(Image.fromarray(img.astype(np.uint8)).resize((1400,1000),Image.LANCZOS)).astype(np.float32)
    fgd=ndi.binary_dilation(fg,iterations=2);out=np.zeros((1000,1400,3),np.float32);out[:]=hexc('#FFF6E6')
    def put(mask):
        a=down(mask.astype(np.float32))[...,None];out[:]=out*(1-a)+rgb*a
    def hand(lay):
        h=np.array(lay).astype(np.float32);a=h[...,3:]/255;out[:]=out*(1-a)+h[...,:3]*a
    A=np.zeros_like(fg)
    if split is not None:A=fgd&(ndi.grey_dilation(np.where(ID>=10,SSb,0),size=5)>split)&(ndi.maximum_filter(ID,size=5)>=10)&~(ID==1);put(A)
    for l in under:hand(l)
    put(fgd&~A)
    for l in over:hand(l)
    Image.fromarray(np.clip(out,0,255).astype(np.uint8)).save((out_name or name)+'_raw.png')
YELf=lambda s:np.tile(YEL,(len(s),1))
def run(k):
    name='a_%d'%k;h3=[H.layer('f3',**F3)];t3=[H.layer('f3t',**F3)];sp=None;info={}
    base_f=[W((640,520),-34),W((520,380),-42),W((380,230),-48),W((240,90),-50),W((110,-40),-50),W((-20,-170),-50)]
    if k in(1,2):Q,h,info=solve(0,base_f)
    if k==3:
        fo,S=finger_over();fing=[W((690,570),-30),W((640,470),-26)]+fo;Q,h,info=solve(0,fing,fp=fo[1])
    if k==4:
        fo,S=finger_over();Q,h,info=solve(0,fo,over=True,fp=fo[1],pre=[W((700,600),-34)])
    draw(Q,h,YELf,name);dQ=info['dQ']
    if k in(3,4):
        j=int(np.argmin(((Q-np.array(fo[4][:3]))**2).sum(1)));sp=dQ[j]
    if k==2:sp=dQ[info['ib']]+40
    if k==1:
        # 바늘 쥔 손(f2): 손잡이 위에. 바늘이 화면에서 살짝 오른쪽 위로 올라가므로 그만큼 돌린다
        g=np.array(V2(h.W((300,0,0))));g2=np.array(V2(h.W((200,0,0))));ang=float(np.degrees(np.arctan2(g[1]-g2[1],g[0]-g2[0])));F2=dict(k=1.39,mir=0,ang=ang,ax=float(g[0]),ay=float(g[1]))
        comp(name,under=[H.layer('f2',**F2)],over=[H.layer('f2t',**F2)]);info['F2']=F2
    else:comp(name,under=h3,over=t3,split=sp)
    info.pop('P',None);pickle.dump(dict(info=info,Q=Q,tip=h.tip,F3=F3,finger=dict(TIP=TIP,C=C)),open(name+'_info.pkl','wb'))
if __name__=='__main__':
    for k in [int(a) for a in sys.argv[1:]] or [1,2,3,4]:run(k)
    c=Image.new('RGB',(2800,2000),'white')
    for i in range(4):
        try:c.paste(Image.open('a_%d_raw.png'%(i+1)),((i%2)*1400,(i//2)*1000))
        except Exception as e:print(e)
    c.resize((2100,1500),Image.LANCZOS).save('zl2.png')
