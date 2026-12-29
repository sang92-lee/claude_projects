# 긴뜨기 줄(짧은뜨기 2줄 위) 끝에서 뒤집기 전까지: 1 끝 2 걸기1 3 빼기1 4 사슬1 5 걸기2 6 빼기2 7 사슬2 / f1 뒤집기(크게)
import os,sys,pickle
import ts
from ts import *
B=pickle.load(open('../hdc.pkl','rb'))
ts.R2=B['P'];ts.N0=B['n0'];ts.Y22=B['y2'];ts.ZL2=B['ZL2'];ts.xl=B['xl'];ts.TR=np.array([0,B['y2']-Y2,B['ZL2']-ZL])
pd0=ts.pull_dn;ts.pull_dn=lambda x,y,*a:pd0(x,y,*(a or (B['H'],B['V'])))
NM={1:'끝',2:'걸기1',3:'빼기1',4:'사슬1',5:'걸기2',6:'빼기2',7:'사슬2'}
if __name__=='__main__':
    ref=ts.ref2();C0=(ts.xl,ts.Y22,ts.ZL2)
    for a in sys.argv[1:]:
        k=7 if a=='f1' else int(a);c,h,m=ts.scene_(k);nm='th_'+('뒤집기' if a=='f1' else NM[k]);Q,i=ts.solve2(c,h,m,ref)
        if a=='f1':camto(1.55,C0,(545,500));ghost(Q,h,col(i,'f1'),nm,i,m)
        else:camto(.85,C0,(385,470));ghost(Q,h,col(i,'w'),nm,i,m)
