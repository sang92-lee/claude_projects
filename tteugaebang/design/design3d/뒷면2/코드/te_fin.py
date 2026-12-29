# 정지 이름 복사 + te2a 화살표(보이는 곳 실선, 판 뒤는 점선) + 이어 보기 판. 뒷면2 폴더에서 실행: python3 ../te_fin.py e
import sys,os,shutil,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from PIL import Image,ImageDraw
from arrow import bez
K=sys.argv[1];pre='m_t'+K;RED=(228,87,46)
for a,b in (('2_1','2'),('2_7','2a'),('3_1','2b'),('3_8','3')):shutil.copy('%s%s_raw.png'%(pre,a),'t%s%s_raw.png'%(K,b))
def arr(front,back,out,W=13):
    SS=3;lay=Image.new('RGBA',(1400*SS,1000*SS),(0,0,0,0));d=ImageDraw.Draw(lay);F=bez(front);B=bez(back,300);L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(B,axis=0),axis=1))]
    e=B[-1];v=B[-1]-B[-30];v/=np.linalg.norm(v);n=np.array([-v[1],v[0]])
    for w,c in((W+8,(255,255,255,255)),(W,RED+(255,))):
        def ln(q):
            q=[tuple(p*SS) for p in q];d.line(q,fill=c,width=int(w*SS),joint='curve');R=w*SS/2
            for x,y in (q[0],q[-1]):d.ellipse([x-R,y-R,x+R,y+R],fill=c)
        ln(F);s=26
        while s<L[-1]-34:ln(B[(L>=s)&(L<=s+13)]);s+=34
        ex=(w-W)/2;hl=36+ex*1.6;hw=21+ex*1.5;b=e+v*ex-v*hl;d.polygon([tuple((e+v*ex*1.4)*SS),tuple((b+n*hw)*SS),tuple((b-n*hw)*SS)],fill=c)
    lay=lay.resize((1400,1000),Image.LANCZOS);lay.save(out+'_arrow.png');im=Image.open(out+'_raw.png').convert('RGBA');im.alpha_composite(lay);im.convert('RGB').save(out+'_with_arrow.png')
AR={'e':([(1120,820),(1050,740),(970,665),(872,600)],[(872,600),(720,510),(540,500),(512,330)]),
    'f':([(1120,870),(1050,790),(970,715),(872,650)],[(872,650),(720,560),(540,550),(512,380)])}
if K in AR:arr(*AR[K],'t%s2a'%K)
def strip(names,out,cols,w):
    h=round(w*580/680);c=Image.new('RGB',(cols*(w+6),-(-len(names)//cols)*(h+6)),'white')
    for i,n in enumerate(names):c.paste(Image.open(n+'.png').convert('RGB').crop((114,0,1296,1000)).resize((w,h),Image.LANCZOS),(i%cols*(w+6),i//cols*(h+6)))
    c.save(out)
strip(['t%s2_raw'%K,'t%s2a_with_arrow'%K if K in AR else 't%s2a_raw'%K,'t%s2b_raw'%K,'t%s3_raw'%K],'확인_t%s_폰350.png'%K,2,350)
strip([pre+'2_%d_raw'%i for i in range(1,8)]+[pre+'3_%dd_raw'%i for i in range(1,9)],'확인_t%s_이어보기.png'%K,5,390)
