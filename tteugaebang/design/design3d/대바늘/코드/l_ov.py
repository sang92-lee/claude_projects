import json
from dk import *
O={
'l1':dict(labels=[[196,72,'첫 코'],[52,150,'실뭉치 쪽'],[204,258,'짧은 실']],arrows=[],lead=''),
'l2':dict(labels=[[128,40,'실뭉치 쪽'],[96,212,'동그랗게 돌려요']],arrows=['M96 74 C118 96 104 146 28 186'],lead=''),
'l3':dict(labels=[[62,50,'동그라미'],[92,196,'실뭉치 쪽이 위']],arrows=[],lead='M80 186 L64 152'),
'l4':dict(labels=[[84,50,'바늘 끝에 대요']],arrows=['M92 104 L112 104'],lead=''),
'l5':dict(labels=[[118,40,'동그라미 속으로']],arrows=['M30 58 L68 58'],lead=''),
'l6':dict(labels=[[152,62,'아직 커요'],[56,146,'실뭉치 쪽']],arrows=[],lead=''),
'l7':dict(labels=[[60,146,'살살 당겨요']],arrows=['M88 188 L40 200'],lead=''),
'l8':dict(labels=[[178,72,'2'],[198,72,'1'],[132,50,'새 코 완성']],arrows=[],lead='M160 58 L171 64'),
'l8b':dict(labels=[[62,50,'또 동그라미'],[178,72,'2'],[198,72,'1']],arrows=['M98 72 C108 66 116 72 122 90'],lead=''),
'l8c':dict(labels=[[62,146,'당겨요'],[179,72,'2'],[198,72,'1']],arrows=['M88 190 L40 200'],lead=''),
'l9':dict(labels=[[161,72,'3'],[179,72,'2'],[197,72,'1']],arrows=[],lead=''),
'l9b':dict(labels=[[145,72,'6'],[232,72,'1']],arrows=[],lead=''),
'l10':dict(labels=[[145,72,'10'],[302,72,'1'],[224,56,'코 10개']],arrows=[],lead=''),
}
json.dump(O,open(OUT+'/l_ov.json','w'),ensure_ascii=False,indent=1)
if __name__=='__main__':
    n=list(O);sheet(n,OUT+'/확인_l.png',5,340,ov=O);sheet(n,OUT+'/확인_l_2배.png',4,680,ov=O)
