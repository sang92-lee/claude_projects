import sys,numpy as np,b as B
from b import *
for i,(R,bw) in enumerate([(40,52),(46,54)]):
    cam(1.1,-180,89.5);ctrl=B.flat(st=3,t=(700+4.9*72-700)/R,C=(700,420),R=R,tail=(210,860),bw=bw);P,pin=resample(ctrl,r/3);Q=relax(P,pin,r,None,it=420,smooth=.18);draw(Q,B.FAR(),B.YELf,'zb8_%d'%i,S=3)
