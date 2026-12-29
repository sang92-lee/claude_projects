from ti import *
h=ohook((xe-64,hy,Z4),(1,0,0),gl=420);fg=tailf(xe,y2A,Z4-11*r);c=F4+up_()+rgh(h,xe)+dn_()+fg
P,_=resample(c,r/3);iF=idx(P,fg[2]);iX=idx(P,BD[-1]);P,Q,dQ=solve_(c,h,it=int(os.environ.get('IT','700')),free=(iF-30,len(P)-1),sh=[(iX+4,iF-30,.5)],gap=iX+8);np.save('q_ref.npy',Q)
i0=idx(P,F4[-1])
def cf(s):
    c=np.tile(CREAM,(len(s),1));t=np.clip((s-dQ[i0])/6+.5,0,1)[:,None];return c*(1-t)+YEL*t
camto(.78,(xe,yV,Z4),(400,330));ghost(Q,h,cf,'far0',dict(in0=0),{})
camto(1.55,(xe,yV,Z4),(420,430));ghost(Q,h,cf,'near0',dict(in0=0),{})
camto(.36,(xe,yV,Z4),(420,200));ghost(Q,h,cf,'all0',dict(in0=0),{})
print(len(Q))
