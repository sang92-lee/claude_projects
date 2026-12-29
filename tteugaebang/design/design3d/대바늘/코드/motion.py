import shutil
from dk import *
S_={'k7':'k5 k6 k7 k7b k8a k8','l6':'l3 l4 l5 l6 l7 l8','m9':'m7 m7b m8 m8a m8b m9','m12':'m9 m10a m10 m11 m11b m12a m12','m14':'m12 m13a m13 m13b m14','n7':'n4 n5 n6a n6 n7a n7'}
for k,v in S_.items():
    for i,n in enumerate(v.split()):
        if os.path.exists('%s/%s_raw.png'%(OUT,n)):shutil.copy('%s/%s_raw.png'%(OUT,n),'%s/m_%s_%d_raw.png'%(OUT,k,i+1))
