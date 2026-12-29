# 사슬뜨기(c) 큰 그림 칸과, 수업 a의 5·6번(손 있는 칸)
import sys,pickle,json,shutil,numpy as np
from PIL import Image
import l2
from l2ch import *
YELf=lambda s:np.tile(YEL,(len(s),1))
def big():cam(1.55,-51,179)
def hand():cam(1.1,-180,89.5)
def fup(h,yh=286.):
    t=h.tip[0];return [(t-20,yh-90,-45),(t-70,yh-200,-50),(t-110,yh-320,-50),(t-140,yh-440,-50)]
def fplain():return [(X1-30,yc-70,-5*r),(X1-90,yc-170,-6*r),(X1-150,yc-300,-6*r),(X1-180,yc-420,-6*r)]
def tint(info,n):
    # 방금 뜬 사슬(첫 사슬)만 조금 진한 주황
    P=info['P0'];dQ=info['dQ'];a=dQ[idx(P,(X1+.16*L,yc-1.15*r,.6*r))];b=dQ[idx(P,(X1+L,yc-.34*w,-1.4*r))]
    def cf(s):
        k=(np.clip((s-a)/8+.5,0,1)*np.clip((b-s+SOFF)/8+.5,0,1))[:,None];return YEL*(1-k)+SC.ORG*k
    return cf
def tint5(info):
    # 빼는 칸: 원래 고리(곧 사슬이 될 고리)만 조금 진한 주황
    dQ=info['dQ'];a=dQ[info['i2']];b=dQ[info['ib']]
    def cf(s):
        k=(np.clip((s-a)/8+.5,0,1)*np.clip((b-s+SOFF)/8+.5,0,1))[:,None];return YEL*(1-k)+SC.ORG*k
    return cf
def save(name,Q,h,info,extra=None):
    info=dict(info);info.pop('P',None);info.pop('P0',None);pickle.dump(dict(info=info,Q=Q,tip=h.tip,extra=extra),open(name+'_info.pkl','wb'))
def run(name):
    if name=='c_2':
        big();Q,h,info=solve(0,fplain());draw(Q,h,YELf,name);shutil.copy(name+'_3d.png',name+'_raw.png')
    if name=='c_4':
        big();hh=ohook((X1+.5*L+13-OFF,286.,4.0),(1,0,0));Q,h,info=solve(0,fup(hh),over=True,new=True);draw(Q,h,YELf,name);shutil.copy(name+'_3d.png',name+'_raw.png')
    if name=='c_5':
        big();hh=ohook((X1+.5*L+13+16,286.,4.0),(1,0,0));Q,h,info=solve(0,fup(hh),over=True,pull=True,off=-60,new=True);draw(Q,h,tint5(info),name);shutil.copy(name+'_3d.png',name+'_raw.png')
    if name=='c_6':
        big();Q,h,info=solve(1,[(X1+L-30,yc-70,-5*r),(X1+L-90,yc-170,-6*r),(X1+L-150,yc-300,-6*r),(X1+L-180,yc-420,-6*r)]);info['P0']=info['P'];draw(Q,h,tint(info,1),name);shutil.copy(name+'_3d.png',name+'_raw.png')
    if name=='c_7':
        cam(1.0,34.6,71.0);n=10;xe=X1+L*n;Q,h,info=solve(n,[(xe-30,yc-70,-5*r),(xe-90,yc-170,-6*r),(xe-150,yc-300,-6*r),(xe-180,yc-420,-6*r)])
        dQ=info['dQ'];s0=dQ[info['i2']]
        cf=lambda s:(lambda t:CREAM*(1-t)+YEL*t)(np.clip((s-s0+SOFF)/6+.5,0,1)[:,None]);draw(Q,h,cf,name);shutil.copy(name+'_3d.png',name+'_raw.png')
    if name in('a_5','a_6'):
        hand();fo,S=l2.finger_over();h3=[l2.H.layer('f3',**l2.F3)];t3=[l2.H.layer('f3t',**l2.F3)]
        if name=='a_5':Q,h,info=solve(0,fo,over=True,fp=fo[1],pull=True,off=-60,new=True);cf=tint5(info)
        else:
            Q,h,info=solve(1,[l2.W((720,560),-30),l2.W((660,470),-26)]+fo,fp=fo[1]);info['P0']=info['P'];cf=tint(info,1)
        draw(Q,h,cf,name);j=int(np.argmin(((Q-np.array(fo[4][:3]))**2).sum(1)));l2.comp(name,under=h3,over=t3,split=info['dQ'][j])
    save(name,Q,h,info);print(name,'끝')
if __name__=='__main__':
    for nm in sys.argv[1:]:run(nm)
