import numpy as np,l2,l2ch,os
from l2ch import *
W=l2.W;base_f=[W((640,520),-34),W((520,380),-42),W((380,230),-48),W((240,90),-50),W((110,-40),-50),W((-20,-170),-50)]
Q,h,info=solve(0,base_f,off=-3000,big=40.);np.save('knot1.npy',Q[:info['ik1']+1]);print('saved',info['ik1'])
cam(2.6,-180,89.5) if False else None
draw(Q,h,lambda s:np.tile(YEL,(len(s),1)),'zk',S=int(os.environ.get('S','3')))
