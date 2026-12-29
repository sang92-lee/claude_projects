# 움직임: 사슬뜨기 '실 걸고 당겨 빼기' 7장 (a_4 -> a_6). 같은 시점·손·매듭, 바늘과 관련된 실만 움직인다
import sys,os,math,pickle,numpy as np
from PIL import Image
import l2,l2ch;KNF=l2ch.KNF
from l2ch import *
import sc as _sc
import c as CC
S_=int(os.environ.get('S','6'));MODE=os.environ.get('MODE','a')      # a: 손 있는 a_4~a_6 / c: 손 없이 가까이 본 c_4~c_6
XR=X1+.5*L+13;CX=XR+4;YH=286.;VV=np.array([-.94,0,.34]);CY=YH+18
TIPS={2:CX-93,3:CX-22,4:CX+84,5:CX+35,6:CX-25,7:CX-72}
RING={2:(CX,CY,46.),3:(CX,CY,46.),4:(CX,CY,46.),5:(CX-3,YH+34,38.),6:(CX-9,YH+54,30.),7:(CX-11,YH+60,26.)}
def ringpts(k):
    cx,cy,RR=RING[k];C=np.array([cx,cy,4.0]);out=[]
    for t in [50,90,125,160,200,235,270,310]:
        sn=math.sin(math.radians(t));p=C+RR*(math.cos(math.radians(t))*np.array([0,1.,0])+sn*VV)+np.array([0,0,-5*max(0,-sn)])   # 오른쪽 테두리는 바늘대 뒤로 확실히
        if p[1]>l2ch.KMA[1]-(30 if k<5 else 8):continue      # 매듭에서 올라온 두 다리 끝보다 아래로는 내려가지 않는다
        out.append(tuple(p)+((1,) if t in(50,90,200,270,310) else ()))
    return out
def build(k,fo):
    x0=X1;h=ohook((TIPS[k],YH,4.0),(1,0,0),gl=318);W=lambda p:tuple(h.W(p));q=_sc.QT;P=l2ch.knotA();ex={}
    cx,cy,RR=RING[k];Cr=lambda p:(cx+p[0],cy+p[1],4.0+p[2])
    P+=ringpts(k)
    P+=l2ch.knotB()
    ex['i2p']=l2ch.KM2;ex['back']=P[-1]
    if k==2:
        from wr import yoN;Y=yoN(h);P+=[(h.tip[0]+58,YH+62,-4.4*r)]+Y+([(h.tip[0]+8,YH-30,-6*r),(h.tip[0]-6,YH-70,-6*r)] if MODE=="c" else [(h.tip[0]-14,YH+2,-5*r)])
    elif k==3:
        # 바늘코가 고리 구멍 속: 두 다리는 왼쪽 테두리 뒤로 들어와 턱에 걸려 있다
        P+=[W(p) for p in [(-16,84,-36),(-26,52,-30),(-18,32,-24),(-4,24,-22),(8,19,-18),(18,15,-q*.95),(29,9.5,-q*.55),(34,7,0),(29,9,q*.55),(16,7,q*1.1),(3,3,20),(-10,-2,14),(-24,-9,-8),(-44,-22,-24)]]
    elif k==4:
        Y=[W(p) for p in [(-55,17,4),(-25,18,-12),(0,17,-19),(18,15,-q*.95),(29,9.5,-q*.55),(34,7,0),(29,9,q*.55),(16,7,q*1.1),(3,2,21),(-16,-2,17),(-42,-5,10)]]
        P+=[W((-122,78,-36)),W((-132,44,-30)),W((-112,20,-15)),W((-84,16,0))]+Y+[W((-84,-4,0)),W((-112,-8,-15)),W((-132,-22,-28))]
    else:
        # 새 고리가 턱에서 바늘대로 올라앉고, 원래 고리는 두 다리를 감싼 채 오므라들며 내려간다
        u=95 if k==7 else 48;f=RR/38.;rg=_sc.ring(h,u,u-6,u+8,toward=Cr((0,0,0)),flip=True)
        P+=[Cr((-38*f,60*f+8,-36)),Cr((-44*f,34*f,-30)),Cr((-26*f,12,-15)),Cr((0,9,0))]+rg+[Cr((0,-9,0)),Cr((-26*f,-14,-15)),Cr((-46*f,-30*f,-28))]
        ex['rg']=(rg[0],rg[-1])
    P+=list(fo);ex['fp']=fo[1]
    return P,h,ex
def solve_m(k,fo,ref=None):
    ctrl,h,ex=build(k,fo);P,pin=resample(ctrl,r/3);N=len(P)
    i2=idx(P,ex['i2p']);iF=idx(P,ex['fp'][:3]);ib=idx(P,ex['back']);ik1=idx(P,l2ch.KM1)
    i2,i3,ib=l2ch.freeze(P,pin,ex['back'],soft=14)
    if ref is not None and k in(2,3,4):
        P[:ib-8]=ref[:ib-8];pin[:ib-8]=True      # 원래 고리는 2번 장에서 푼 모양 그대로
    sh=[(ib+12,iF-30,(.5 if k==2 else .92))]
    Q=relax(P,pin,r,h,it=520,smooth=.18,shrink=sh,free=(iF-30,N-1))
    return Q,h,dict(i2=i2,iF=iF,ib=ib,i3=i3)
def solve7(fo):
    n=1;xe=X1+L;xr=xe+10;h=ohook((xr-OFF,YH,4.0),(1,0,0),gl=318);fing=[l2.W((720,560),-30),l2.W((660,470),-26)]+fo
    if MODE=='c':fing=[(X1+L-30,yc-70,-5*r),(X1+L-90,yc-170,-6*r),(X1+L-150,yc-300,-6*r),(X1+L-180,yc-420,-6*r)]
    ctrl,ex=l2ch.work(n,h,YH,fing,fp=(fing[1] if MODE=='c' else fo[1]));P,pin=resample(ctrl,r/3);N=len(P)
    i2=idx(P,ex['i2p']);iF=idx(P,ex['fp'][:3]);ik1=idx(P,l2ch.KM1)
    K=np.load(KNF);J=min(len(K),ik1+1);P[:J]=K[:J];pin[:J]=True
    Q=relax(P,pin,r,h,it=520,smooth=.18,shrink=[(i2,iF-30,.5)],free=(iF-30,N-1))
    return Q,h,dict(i2=i2,iF=iF,P0=P)
NF=7
def run(ks):
    C=MODE=='c';pre='m_c4' if C else 'm_a5';rf='m_ref_c.npz' if C else 'm_ref.npz'
    if C:CC.big();fo=CC.fup(ohook((X1+.5*L+13-OFF,286.,4.0),(1,0,0)));js=1
    else:CC.hand();fo,S=l2.finger_over();h3=[l2.H.layer('f3',**l2.F3)];t3=[l2.H.layer('f3t',**l2.F3)];js=2
    if os.path.exists(rf):z=np.load(rf);ref=z['ref'];tail=z['tail']
    else:
        Q2,h,info=solve_m(2,fo);ref=Q2;j=idx(Q2,fo[js]);tail=Q2[j:];np.savez(rf,ref=ref,tail=tail)
    for k in ks:
        name='%s_%d'%(pre,k)
        if k==1:Q,h,info=l2ch.solve(0,fo,over=True,fp=fo[1],new=True)      # a_4(c_4) 카드와 같은 모양
        else:Q,h,info=solve_m(k,fo,ref)
        if True:j=idx(Q,fo[js]);Q=np.r_[Q[:j],tail]      # 실뭉치로 가는 실은 모든 장에서 같은 자리
        dQ=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];info['dQ']=dQ
        from r3d import hexc;LC=hexc('#D4792A') if C else _sc.ORG;P0=info.get('P',info.get('P0'))
        a=dQ[info['i2']];b=dQ[info['i3']] if 'i3' in info else dQ[idx(P0,l2ch.KM3)]
        cf=lambda s,a=a,b=b:(lambda t:YEL*(1-t)+LC*t)((np.clip((s-a)/8+.5,0,1)*np.clip((b-s)/8+.5,0,1))[:,None])
        draw(Q,h,cf,name,S=S_)
        if C:im=Image.open(name+'_3d.png');(im if im.size==(1400,1000) else im.resize((1400,1000),Image.LANCZOS)).save(name+'_raw.png')
        else:jj=idx(Q,fo[4]);l2.comp(name,under=h3,over=t3,split=dQ[jj])
        pickle.dump(dict(Q=Q,tip=h.tip,info={a:b for a,b in info.items() if a not in('P0','P')}),open(name+'_info.pkl','wb'));print(name,'끝',flush=True)
def sheet():
    c=Image.new('RGB',(600*NF,430*2),'white')
    for i in range(NF):
        im=Image.open(('m_c4' if MODE=='c' else 'm_a5')+'_%d_raw.png'%(i+1));c.paste(im.resize((600,430)),(i*600,0));c.paste(im.crop((500,180,1100,610)),(i*600,430))
    c.save('zm_all.png')
if __name__=='__main__':
    run([int(a) for a in sys.argv[1:]] or list(range(1,NF+1)));sheet()
