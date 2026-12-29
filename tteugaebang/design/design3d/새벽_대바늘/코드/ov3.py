import json;from ov import *
b=json.load(open(os.path.dirname(D)+'/대바늘/m_ov.json'))
OV3={'tm4':o([(150,104,'첫 코'),(194,88,'빈 바늘'),(86,222,'짧은 실'),(212,262,'실뭉치')][:4],l='M192 98L186 142'),
'tm18':o([(36,127,'가로줄 5개'),(304,146,'실뭉치 쪽'),(120,236,'처음 실 끝')],l='M74 66L69 66L69 188L74 188')}
OV3['tm4']['labels'].pop(3)
for k in('m16','m17a','m17b','m17'):OV3['t'+k]=b.get(k) or o([])
OV3['tm17y']=OV['tm17n']
json.dump(OV3,open(D+'/새벽_대바늘_ov3.json','w'),ensure_ascii=False,indent=1);n=['tm4','tm16','tm17a','tm17b','tm17','tm17n','tm17y','tm18'];OV3['tm17n']=OV['tm17n']
dk.sheet(n,D+'/확인/확인3_340.png',4,340,ov=OV3);dk.sheet(['tm4','tm18','tm16','tm17'],D+'/확인/확인3_2배.png',2,800,ov=OV3)
