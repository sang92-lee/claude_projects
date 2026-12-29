# 코 잡기(겹침 순서 고침) 이름표
import json,shutil,os;from ov import *
B=json.load(open(os.path.dirname(D)+'/대바늘/l_ov.json'));OV4={'t'+k:v for k,v in B.items() if k not in('l1',)}
OV4['tl2']['arrows']=['M96 74C112 90 104 116 71 138','M51 152L28 166']
OV4['tl3']['labels'][1][2]='실뭉치 쪽이 밑';OV4['tl3']['lead']='M78 186 L48 157'
T='/private/tmp/claude-501/-Users-sanghyeok-claude-projects/c740cc1e-67a9-4f7a-a107-567c74e3fa39/scratchpad/mid/ov4';os.makedirs(T,exist_ok=True)
for k in OV4:shutil.copy((os.path.dirname(D)+'/대바늘/l2_raw.png') if k=='tl2' else D+'/%s_raw.png'%k,T+'/%s_raw.png'%k)
json.dump(OV4,open(D+'/새벽_대바늘_ov4.json','w'),ensure_ascii=False,indent=1);dk.OUT=T
dk.sheet(list(OV4),D+'/확인/확인4_2배.png',3,620,ov=OV4)
dk.sheet(['tl2','tl3'],'/private/tmp/claude-501/-Users-sanghyeok-claude-projects/c740cc1e-67a9-4f7a-a107-567c74e3fa39/scratchpad/mid/s.png',2,900,ov=OV4)
