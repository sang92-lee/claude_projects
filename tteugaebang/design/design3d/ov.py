# 그림이 다 된 뒤 위에 얹는 것: 화살표(깊이로 가려짐), 번호, 꼬리표. scN.png = 글 없음, scNt.png = 글 있음
import sys,pickle,numpy as np
from scipy import ndimage as ndi
from PIL import Image,ImageDraw,ImageFont
import scene as SCN
from scene import *
import sc as SC
S=6;K=S//2          # 큰 그림(4200x3000) -> 내보내는 그림(1400x1000)
FB='/System/Library/Fonts/AppleSDGothicNeo.ttc'
def font(sz,bold=True):return ImageFont.truetype(FB,sz,index=6 if bold else 2)
RED=np.array([226,72,66.]);INK=(74,52,28)
def V(p):return view(np.array([p],float))[0]
def px(p):q=V(p);return (q[0]*2,q[1]*2)
def arrow(img,Z,pts3,lift,wd=11,head=30):
    """pts3: 실제 자리(3D) 점들. lift 만큼 보는 사람 쪽으로 띄운다. wd, head: 내보내는 그림의 화소"""
    P=view(np.array(pts3,float));P[:,2]+=lift*ZM;P=P*S
    d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P[:,:2],axis=0),axis=1))];t=np.arange(0,d[-1],2.0);Q=np.c_[[np.interp(t,d,P[:,k]) for k in range(3)]].T
    h,w=Z.shape;M=np.zeros((h,w),bool);ZA=np.full((h,w),-1e9,np.float32);R=wd*K/2;hl=head*K
    cut=d[-1]-hl*.8
    for (x,y,z),tt in zip(Q,t):
        if tt>cut:break
        x0,x1,y0,y1=int(x-R-1),int(x+R+2),int(y-R-1),int(y+R+2)
        if x0<0 or y0<0 or x1>w or y1>h:continue
        yy,xx=np.mgrid[y0:y1,x0:x1];m=(xx-x)**2+(yy-y)**2<=R*R;M[y0:y1,x0:x1]|=m;ZA[y0:y1,x0:x1][m]=np.maximum(ZA[y0:y1,x0:x1][m],z)
    # 화살촉
    e=Q[-1];b=Q[np.searchsorted(t,cut)-1];u=(e[:2]-b[:2]);u/=np.linalg.norm(u)+1e-9;n=np.array([-u[1],u[0]])
    tri=[tuple(e[:2]),tuple(b[:2]+n*hl*.55),tuple(b[:2]-n*hl*.55)];pm=Image.new('1',(w,h),0);ImageDraw.Draw(pm).polygon(tri,fill=1);pm=np.array(pm,bool)
    yy,xx=np.nonzero(pm);tp=np.clip(((xx-b[0])*u[0]+(yy-b[1])*u[1])/(np.linalg.norm(e[:2]-b[:2])+1e-9),0,1)   # 화살촉도 축을 따라 깊이가 변한다
    M|=pm;ZA[yy,xx]=np.maximum(ZA[yy,xx],b[2]+(e[2]-b[2])*tp+1.5*S)
    rim=ndi.binary_dilation(M,iterations=int(1.4*K)+1);ZR=ndi.maximum_filter(ZA,size=2*(int(1.4*K)+1)+1)
    vis_r=rim&(ZR>Z);vis=M&(ZA>Z)
    a=ndi.gaussian_filter(vis_r.astype(np.float32),K*.4)[...,None];img[:]=img*(1-a)+255*a
    a=ndi.gaussian_filter(vis.astype(np.float32),K*.4)[...,None];img[:]=img*(1-a)+RED*a
def badge(dr,xy,txt,fill='white',fg=INK,rad=34):
    x,y=xy;dr.ellipse((x-rad,y-rad,x+rad,y+rad),fill=fill,outline=INK,width=4);f=font(48);b=dr.textbbox((0,0),txt,font=f);dr.text((x-(b[0]+b[2])/2,y-(b[1]+b[3])/2),txt,font=f,fill=fg)
def label(dr,xy,txt,to=None,anchor='l',sz=46):
    f=font(sz);b=dr.textbbox((0,0),txt,font=f);tw,th=b[2]-b[0],b[3]-b[1];x,y=xy
    if anchor=='m':x-=tw/2
    if anchor=='r':x-=tw
    if to is not None:
        # 이끎줄: 글 가장자리에서 가리키는 곳까지
        cx=min(max(to[0],x),x+tw);cy=y+th+16 if to[1]>y+th/2 else y-8
        if anchor=='r2':cx,cy=x+tw+14,y+th/2+6
        if anchor=='l2':cx,cy=x-14,y+th/2+6
        dr.line((cx,cy,to[0],to[1]),fill='white',width=9);dr.line((cx,cy,to[0],to[1]),fill=INK,width=4);dr.ellipse((to[0]-7,to[1]-7,to[0]+7,to[1]+7),fill=INK)
    dr.text((x-b[0],y-b[1]),txt,font=f,fill=INK,stroke_width=6,stroke_fill='#FFF6E6')
def make(name):
    d=np.load('sc%s_buf.npz'%name);Z=d['Z'];img=d['img'].astype(np.float32);Q=d['Q'];I=pickle.load(open('sc%s_info.pkl'%name,'rb'));info=I['info'];hk=I['hook']
    Wh=(lambda u,y=0,z=0:hk['tip']+u*hk['ex']) if hk['tip'] is not None else None
    nums=[];labs=[]
    def under(i):
        # 사슬 i(그려진 실에서)의 화면 가운데 바로 밑
        nq=lambda p:int(np.argmin(((Q-np.array(p))**2).sum(1)));a_=nq((xs[i],yc-.34*w,-1.4*r));b_=nq((xs[i]+1.3*L,yc,-.1*r));Vq=view(Q[a_:b_+(b_-a_)])*2
        return (float((Vq[:,0].min()+Vq[:,0].max())/2),float(Vq[:,1].max()+62))
    D=SC.DD;PT=SC.PTH;brk=[]
    if name=='1':
        for k,i in enumerate([4,3,2,1]):nums.append((under(i),str(k+1),'#FFC98A' if k==1 else 'white'))
        b2=under(3);arrow(img,Z,[PT+t*D for t in np.arange(66,8,-4)],70,wd=9,head=26)
        labs+=[((30,560),'← 매듭 쪽',None,'l'),((b2[0],b2[1]+56),'2번 사슬에 넣어요',None,'m')]
    if name=='2':
        arrow(img,Z,[Wh(u) for u in np.arange(SC.TIPB+74,SC.TIPB+20,-4)],13+2.5,wd=9,head=26)
        j=int(np.argmin(((Q-(PT+np.array([-2,-21,6])))**2).sum(1)));labs+=[((130,470),'위쪽 가닥 밑으로',px(Q[j]+np.array([0,-3,8])),'r2')]
    if name=='3':
        arrow(img,Z,[Wh(u) for u in np.arange(60,SC.u2of()-24,4)],13+2.5)
        labs+=[((170,925),'실 걸기',(702,872),'r2'),((900,890),'사슬 밖으로 꺼내기',None,'l')]   # 걸린 실은 사슬 아래로 보이는 노란 가닥
    if name=='4':
        for k,x in enumerate([x4+.7*L,x6+10]):labs.append(((px((x,286-13-8-30,4))[0]+(-20 if k==0 else 30),px((x,286-13-8-30,4))[1]-60),'고리 %d'%(k+1),None,'m'))
    if name=='5':
        arrow(img,Z,[Wh(u) for u in np.arange(64,x6+10-214+50,4)],13+2.5)
        iy=info['iy'][0];t=px(Q[iy]+np.array([4,12,8]));print('sc5 실 걸기 끝점',t);labs+=[((t[0]-330,t[1]+110),'실 걸기',t,'r2'),((560,230),'고리 2개 속으로 한 번에',None,'l')]
    if name=='6':
        SCN.sceneB();itop=info['itop'];ex_=np.array(SCN.BM['exit']);j=int(np.argmin(((Q-ex_)**2).sum(1)));Vq=view(Q[info['i2']:j])*2;rr=r*ZM*2
        x1=float(Vq[:,0].max()+rr+26);ju=int(np.argmin(((Q-np.array(SCN.BM['up']))**2).sum(1)));y0=float(view(Q[ju:ju+1])[0,1]*2-rr*1.6);y1=float(Vq[:,1].max()+rr-10);brk.append((x1,y0,y1))
        labs+=[((x1+30,(y0+y1)/2-28),'방금 뜬 짧은뜨기',None,'l'),((560,150),'남은 고리 1개',px(Q[itop]+np.array([0,-4,0])),'l')]
    im=Image.fromarray(np.clip(img,0,255).astype(np.uint8)).resize((1400,1000),Image.LANCZOS);dr=ImageDraw.Draw(im)
    for xy,t,fl in nums:badge(dr,xy,t,fill=fl)
    im.save('sc%s.png'%name)
    for x1,y0,y1 in brk:   # 덩어리 전체를 묶는 괄호
        for wd,col in ((10,'#FFF6E6'),(4,INK)):dr.line([(x1-16,y0),(x1,y0),(x1,y1),(x1-16,y1)],fill=col,width=wd,joint='curve')
    for xy,t,to,an in labs:label(dr,xy,t,to,an)
    im.save('sc%st.png'%name)
if __name__=='__main__':
    names=sys.argv[1:] or list('123456')
    for n in names:make(n)
    for suf in ['','t']:
        c=Image.new('RGB',(1400*3+40,1000*2+20),'white')
        for i in range(6):c.paste(Image.open('sc%d%s.png'%(i+1,suf)),((i%3)*1420,(i//3)*1020))
        c.save('sc_all%s.png'%suf)
