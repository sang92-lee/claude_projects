import json
from dk import *
O={
'n1':dict(labels=[[270,62,'1 먼저 뜬 코'],[201,62,'2'],[84,62,'남은 코']],arrows=[],lead=''),
'n2':dict(labels=[[245,62,'1'],[201,62,'2'],[110,42,'왼쪽 바늘 끝']],arrows=['M90 58 L132 61'],lead=''),
'n3':dict(labels=[[286,62,'1번 고리 속으로'],[201,62,'2']],arrows=['M286 119 L316 121'],lead=''),
'n4':dict(labels=[[246,62,'1'],[201,62,'2'],[304,136,'들어갔어요']],arrows=[],lead=''),
'n5':dict(labels=[[292,40,'1을 들어 올려요']],arrows=['M300 88 L300 58'],lead=''),
'n6a':dict(labels=[[256,28,'2 위로 넘겨요']],arrows=['M264 60 C254 48 242 43 226 43'],lead=''),
'n6':dict(labels=[[284,58,'바늘 끝까지 넘겨요']],arrows=['M222 58 C204 40 182 36 162 40'],lead=''),
'n7a':dict(labels=[[206,40,'왼쪽 바늘만 빼요']],arrows=['M168 58 L132 58'],lead=''),
'n7':dict(labels=[[202,64,'고리 1개만 남았어요'],[290,116,'넘어간 1']],arrows=[],lead=''),
'n8':dict(labels=[[202,64,'1'],[158,64,'2'],[104,46,'새로 뜬 코']],arrows=[],lead='M134 50 L148 58'),
'n8a':dict(labels=[[212,28,'이번에도 1을 2 위로']],arrows=['M220 60 C210 48 198 43 182 43'],lead=''),
'n8b':dict(labels=[[158,64,'또 1개만 남았어요']],arrows=[],lead=''),
'n9':dict(labels=[[128,62,'마지막 고리 1개'],[44,150,'실뭉치 쪽']],arrows=[],lead=''),
'n10':dict(labels=[[38,146,'한 뼘 남기고'],[128,62,'마지막 고리']],arrows=[],lead=''),
'n10b':dict(labels=[[38,146,'한 뼘 남기고'],[90,276,'싹둑']],arrows=[],lead=''),
'n11a':dict(labels=[[66,60,'고리를 크게']],arrows=['M160 92 L160 54'],lead=''),
'n11':dict(labels=[[240,52,'바늘을 빼요'],[72,72,'고리']],arrows=['M214 96 L252 96'],lead=''),
'n12a':dict(labels=[[66,42,'자른 실 끝']],arrows=['M60 58 L94 58'],lead=''),
'n12':dict(labels=[[222,66,'고리 속으로 쏙']],arrows=['M178 86 L212 86'],lead=''),
'n12b':dict(labels=[[240,44,'끝까지 빼요']],arrows=['M250 78 L284 68'],lead=''),
'n13':dict(labels=[[170,42,'쭉 당겨요']],arrows=['M186 66 L220 53'],lead=''),
'n14':dict(labels=[[72,86,'꽉 묶였어요']],arrows=['M184 62 L214 44'],lead=''),
'n15':dict(labels=[[172,70,'완성'],[74,62,'실 끝'],[262,212,'실 끝']],arrows=[],lead=''),
}
json.dump(O,open(OUT+'/n_ov.json','w'),ensure_ascii=False,indent=1)
if __name__=='__main__':
    n=list(O);sheet(n,OUT+'/확인_n.png',6,340,ov=O);sheet(n[:12],OUT+'/확인_n_2배_1.png',4,680,ov=O);sheet(n[12:],OUT+'/확인_n_2배_2.png',4,680,ov=O)
