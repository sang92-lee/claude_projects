import sys
from yarn import *
def f8(k,P,hv=(199,138)):
    c=lambda x,y:'%s %s'%(f(P[0]+k*(x-P[0])),f(P[1]+k*(y-P[1])))
    return ('M40 270C90 236 '+c(236,180)+' '+c(238,122)+'C'+c(240,60)+' '+c(120,50)+' '+c(112,118)+'C'+c(108,160)+' '+c(150,206)+' '+c(196,226)
      +'C'+c(246,244)+' '+c(262,196)+' '+c(226,168)+'C'+c(212,157)+' '+c(hv[0]-3,hv[1]+10)+' '+c(*hv)+'C'+c(hv[0]+3,hv[1]-12)+' 228 128 252 120'
      +'C276 112 290 98 280 86C272 76 252 82 232 88C200 98 '+c(166,112)+' '+c(138,84)+'C'+c(116,60)+' 104 46 60 46L40 46')
if __name__=='__main__':
    k=float(sys.argv[1]);P=(float(sys.argv[2]),float(sys.argv[3]))
    s=Strand(f8(k,P));lg=[]
    cs=crossings(s);print(len(cs),touch(s))
    w=weave(s,[(c[2],c[3],t) for c,t in zip(cs,['hi','lo','hi','hi','lo'])],lg);print(*lg,sep='\n')
    open('t8.svg','w').write(svg(s.draw()+w,'t'))
