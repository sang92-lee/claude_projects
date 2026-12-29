import numpy as np,l2,l2ch,os
from l2ch import *
import c as CC
l2ch.LEGPIN=True
if os.path.exists(l2ch.KNF):os.remove(l2ch.KNF)
W=l2.W;base_f=[W((640,520),-34),W((520,380),-42),W((380,230),-48),W((240,90),-50),W((110,-40),-50),W((-20,-170),-50)]
Q,h,info=l2ch.solve(0,base_f,off=-3000,big=40.);P=info['P'];iA=idx(P,KMA);iB=idx(P,KMB);ib=idx(P,info['P'][info['ib']])
np.savez(l2ch.KNF,A=Q[:iA+1],B=Q[iB:info['ib']+1]);print('saved',iA,iB,info['ib'])
CC.hand();SCN.ZM=2.42;SCN.OX=20.9;SCN.OY=299.8
draw(Q,h,lambda s:np.tile(YEL,(len(s),1)),'zk',S=int(os.environ.get('S','3')))
