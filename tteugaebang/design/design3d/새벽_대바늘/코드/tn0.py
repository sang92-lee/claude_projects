# 코막음 앞 장면: tn0a(실이 앞에 있음), tn0b(실을 오른쪽 가장자리로 돌려 뒤로 보냄). 판은 n1 과 같고 아직 한 코도 뜨지 않음
import os,sys;H0=os.path.dirname(os.path.abspath(__file__));sys.dont_write_bytecode=True;D_=os.path.dirname(H0);sys.path[:0]=[os.path.dirname(D_)+'/대바늘/코드'];T=os.environ.pop('T',None);AR=sys.argv[1:]
import dk;dk.OUT='/private/tmp/claude-501/-Users-sanghyeok-claude-projects/c740cc1e-67a9-4f7a-a107-567c74e3fa39/scratchpad/mid' if T else D_
import n as N;from n import *
PATH={ # 넷째 값 1 = 그 자리를 붙잡음
 'tn0a':[(514,264,22),(525,282,38),(516,314,46),(502,344,47,1),(512,376,47,1),(552,410,45),(612,442,42),(780,520,40)],
 'tn0b':[(514,262,22),(532,264,14),(543,282,-8,1),(524,304,-40,1),(511,315,-50),(532,318,-48),(590,309,-43),(780,324,-39)]}
for nm in AR:
    ls,l=line((60,NY,0),(557,NY,0));l=needle((557,NY,0),(-1,0,0),Rn);B=base(XS,(),lambda x:(NY,0));finish(nm,B,[[A(p,float) for p in PATH[nm]]],[l],[YEL])
