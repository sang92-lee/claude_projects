# 짧은뜨기(사슬 위 첫 단) 8칸. 바늘과 코 하나에 다가간 같은 화면. 실 한 가닥 = 곡선 하나, 층(z)만 나눠 덧그린다.
import sys,math
from yarn import *
HY=104
def ym(y):return y-14 if y<=150 else y+18 if y>=205 else (y-150)*(223-136)/55+136
def cr(P):
    d='M%s %s'%(f3(P[0][0]),f3(P[0][1]))
    for i in range(len(P)-1):
        p0=P[max(i-1,0)];p1=P[i];p2=P[i+1];p3=P[min(i+2,len(P)-1)]
        c1=(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6);c2=(p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6)
        d+='C%s %s %s %s %s %s'%tuple(f3(v) for v in (*c1,*c2,*p2))
    return d
def cream(t):return t.replace(OUT,'#A98F63').replace(FILL,'#EBDCBC').replace(TICK,'#dccba6').replace(HI,'#f7efdc')
class Y:
    """P: [(x,y,z)] z = 이 점부터 다음 점까지의 층"""
    def __init__(s,P,cm=0,raw=0):
        if not raw:P=[(p[0],ym(p[1]),p[2]) for p in P]
        s.s=Strand(cr([(p[0],p[1]) for p in P]));s.P=P;s.cm=cm;L=[];lo=0
        for p in P:
            lo=s.s.near(p[0],p[1],lo=lo,hi=min(s.s.len,lo+140));L.append(lo)
        L[0]=0;L[-1]=s.s.len;s.L=L
    def layers(s):
        out=[];i=0;n=len(s.P)
        while i<n-1:
            j=i
            while j<n-1 and s.P[j][2]==s.P[i][2]:j+=1
            a,b=s.L[i],s.L[j]
            if i==0 and j==n-1:t=s.s.draw()
            else:t=s.s.draw(max(a-(0 if i==0 else 1),0),min(b+(0 if j==n-1 else 1),s.s.len),'butt')
            # 실 끝은 둥글게
            if i==0:t=s.s.draw(0,6)+t
            if j==n-1:t=s.s.draw(s.s.len-6,s.s.len)+t
            out.append((s.P[i][2],cream(t) if s.cm else t));i=j
        return out
def chain(lift=None,botB=0):
    """사슬 줄: 눈 모양 코. A(212)=방금 뜬 사슬, B(150)=다음 코. lift면 B의 윗가닥은 바늘 위로 올라가 있다"""
    lo=[];hi=[]
    for x in (274,212,150,88,26,336):
        dim=x not in (212,150)
        top=Strand(f'M{x-31} 256C{x-14} 226 {x+14} 226 {x+31} 256');bot=Strand(f'M{x-31} 256C{x-14} 286 {x+14} 286 {x+31} 256')
        g=lambda t:t.replace('#A98F63','#D3C3A2').replace('#EBDCBC','#F5ECD8').replace('#dccba6','#eee2c8') if dim else t
        lo.append((9 if botB and x==150 else 0.5,g(cream(bot.draw()))))
        if not(lift and x==150):hi.append((9,g(cream(top.draw()))))
    return lo+hi
def loop(xb,xf,z0=2,z1=7,y0=238,y1=238,pk=96):
    m=(xb+xf)/2
    return [(xb+4,y0,z0),(xb+1,205,z0),(xb,150,z0),(xb,131,z0),(xb-3,107,z0),(m,pk,z1),(xf+3,107,z1),(xf,131,z1),(xf,150,z1),(xf-1,205,z1),(xf-4,y1,z1)]
def yo(hx,z=7,up=1):
    # 바늘대 뒤로 올라가 → 바늘 위를 낮게 넘어 → 앞에서 비스듬히 내려와 바늘코 홈에 걸리고 → (up) 홈 안에서 돌아 머리 윗변 뒤로 곧장 올라가 검지 쪽으로
    P=[(hx+30,150,2),(hx+30,131,2),(hx+29,112,2),(hx+24,102,z),(hx+13,109,z)]
    return P+([(hx+5,119,z),(hx-2,126,2),(hx-8,118,2),(hx-11,104,2)] if up else [(hx+2,121,z),(hx-12,124,2)])
def lead(d):return f'<path d="{d}" stroke="#FFF6EA" stroke-width="5"/><path d="{d}" stroke="#5A3E1E" stroke-width="1.6"/>'
def compose(parts,hx,labels='',arrows=(),say=''):
    L=[]
    for p in parts:L+= p if isinstance(p,list) else p.layers()
    L.append((5,hook(hx,HY)));L.append((8,f'<g transform="translate({hx} {HY})"><g clip-path="url(#fc)">{FHK}</g></g>'))
    L.sort(key=lambda e:e[0])
    return svg(''.join(t for _,t in L)+labels,say,arrows)
FIN=[(118,238,1),(96,224,1),(60,186,1),(28,118,1),(20,60,1),(18,8,1)]   # 검지로 가는 실(바늘 머리 왼쪽 뒤로)
L0=[(243,240,2),(238,228,2)]+loop(229,200)[1:]
fing=lambda:label(60,22,'검지 쪽')
T=['실은 뒤에 두고, 다음 코를 찾아요','사슬 한 가닥이 바늘 위에 걸쳐졌어요','뒤로 나온 바늘 끝에 실을 걸어요','걸린 실만 당겨서 코 밖으로 꺼내요','이제 바늘에 고리가 2개예요','바늘 끝에 실을 걸어요','고리 2개를 한 번에 빠져나와요','짧은뜨기 하나 완성']
def arch(hx):
    # 다음 코의 윗가닥이 바늘 위에 걸쳐진 모습(크림)
    a,b=148,176
    return Y([(119,238,7),(124,214,7),(a-2,150,7),(a,131,7),(a+3,107,7),((a+b)/2,96,2),(b-3,107,2),(b,131,2),(b+2,150,2),(176,214,2),(181,238,2)],cm=1)
def s1():
    hx=160
    y=Y(L0+[(170,236,1),(140,226,1)]+FIN[1:])
    lb=fing()+label(150,214,'다음 코')+f'<ellipse cx="150" cy="256" rx="21" ry="11" stroke="#E4572E" stroke-width="3" stroke-dasharray="6 6"/>'
    return compose([chain(),y],hx,lb,['M100 132L116 176'],T[0])
def s2():
    hx=94
    y=Y(L0+[(170,236,1),(140,226,1)]+FIN[1:])
    return compose([chain(1),arch(hx),y],hx,fing()+label(152,58,'사슬 한 가닥')+label(244,58,'원래 고리'),[],T[1])
def s3():
    hx=94
    y=Y(L0+[(176,232,1),(150,200,1)]+yo(hx)+[(76,82,1),(58,44,1),(40,-6,1)])
    return compose([chain(1),arch(hx),y],hx,label(26,66,'검지 쪽')+lead('M88 140L98 114')+label(84,156,'걸린 실'),['M150 50C140 28 108 26 98 56'],T[2])
def s4():
    hx=146
    y=Y(L0+[(181,240,1),(174,238,2),(180,205,2)]+yo(hx,up=0)+[(hx-18,134,2),(hx-16,160,2),(138,205,2),(137,238,2)]+FIN)
    return compose([chain(),y],hx,fing()+label(292,52,'코 밖으로'),['M196 48H246'],T[3])
def s5():
    hx=94
    y=Y(L0+[(181,240,1)]+loop(176,148,y0=238,y1=238)[1:]+FIN)
    return compose([chain(),y],hx,fing()+label(162,58,'1')+label(215,58,'2'),[],T[4])
def s6():
    hx=94
    y=Y(L0+[(181,240,1)]+loop(176,148)[1:]+[(134,236,1),(131,205,1)]+yo(hx)+[(76,82,1),(58,44,1),(40,-6,1)])
    return compose([chain(),y],hx,label(26,66,'검지 쪽')+lead('M88 140L98 114')+label(84,156,'걸린 실')+label(162,58,'1')+label(215,58,'2'),['M138 50C128 28 100 26 92 54'],T[5])
def st(hx,thr):
    # 완성된 코: 눈 모양(벗겨진 원래 고리 2) + 다리 두 개(벗겨진 고리 1) + 다리 뒤로 올라온 실이 바늘에 남은 고리가 되고 검지로
    P=[(243,258,1.5),(239,244,1.5),(235,225,1.5),(226,196,1.5),(210,172,1.5),(190,157,1.5),(160,152,1.5),(134,156,1.5),(118,170,1.5),(134,184,8),(160,189,8),(186,187,8),(201,196,8),(207,218,8),(204,240,8),(200,256,8),
       (181,258,1),(178,256,4),(177,232,4),(172,210,4),(160,194,4),(148,210,4),(142,232,4),(140,256,4),(140,275,4),
       (140,275,1),(140,256,1),(142,232,1),(148,210,1),(160,194,1),(168,188,2)]
    if thr:P+=[(hx+28,136,2),(hx+30,HY+13,2),(hx+29,HY-6,2),(hx+24,HY-16,7),(hx+13,HY-9,7),(hx+2,HY+3,7),(hx-12,HY+10,2),(hx-14,HY+32,2),(152,166,2),(152,188,2)]
    else:P+=[(170,136,2),(172,117,2),(169,93,2),(158,82,7),(147,93,7),(144,117,7),(146,136,7),(151,168,7),(152,188,7)]
    P+=[(138,196,1),(114,196,1),(84,182,1),(54,146,1),(32,96,1),(22,40,1),(18,-6,1)]
    return Y(P,raw=1)
rawp=lambda P:[(x,ym(y),z) for x,y,z in P]
def s7():
    # 고리 1·2는 6번 자리에 선 채, 바늘만 오른쪽으로 물러났다. 걸린 실(두 줄)이 고리 1·2 속을 지나 막 빠져나온 순간
    hx=296
    P=rawp(L0+[(181,240,1)]+loop(176,148)[1:]+[(118,236,1),(120,205,1)])
    P+=[(121,165,4),(126,138,4),(142,125,4),(190,124,4),(236,124,4),(262,122,2),(hx+30,117,2),(hx+29,98,2),(hx+24,88,7),(hx+13,95,7),(hx+2,107,7),(hx-12,108,2),(hx-30,101,2),
        (236,100,4),(190,100,4),(142,100,4),(112,96,4),(84,80,4),(52,44,4),(30,10,1),(22,-6,1)]
    lb=label(88,22,'검지 쪽')+label(162,58,'1')+label(215,58,'2')+lead('M92 150L122 138')+label(62,160,'지나온 실')
    return compose([chain(),Y(P,raw=1)],hx,lb,['M256 50H310'],T[6])
def _st(up=0):
    e=lambda y:y-up if y<200 else y
    return [(243,258,1.5),(236,240,1.5),(231,222,1.5),(224,e(198),1.5),(206,e(174),1.5),(178,e(162),8),(160,e(166),8),(150,e(176),8),(162,e(188),8),(184,e(192),8),(206,e(192),8),(222,204,8),(231,222,8),(236,240,8),(226,258,1),(200,260,1),
       (181,258,1),(178,256,4),(180,232,4),(182,210,4),(178,196,4),(166,196,4),(156,210,4),(148,232,4),(144,256,4),(144,275,4),
       (144,275,1),(144,256,1),(148,232,1),(156,210,1),(164,192,1),(164,180,2),
       (170,140,2),(172,117,2),(169,93,2),(158,82,7),(147,93,7),(144,117,7),(145,140,7),(150,164-up,7),(156,178-up,7),
       (140,186-up,1),(114,184-up,1),(84,168-up,1),(54,136,1),(32,92,1),(22,40,1),(18,-6,1)]
def s8():
    # 7과 완성 사이: 고리 1·2가 바늘에서 벗겨져 남은 고리 밑동을 감싸며 눕는 중(아직 덜 조여짐)
    hx=110
    lb=fing()+label(158,58,'남은 고리')+lead('M248 172L216 166')+label(288,164,'벗겨진 고리가')+label(288,182,'조여져요')
    return compose([chain(botB=1),Y(_st(16),raw=1)],hx,lb,[],'벗겨진 고리가 남은 고리 밑에서 조여져요')
def s9():
    # 완성된 코를 크게(1.3배)
    hx=110
    L=[]
    for p in [chain(botB=1),Y(_st(),raw=1)]:L+= p if isinstance(p,list) else p.layers()
    L.append((5,hook(hx,HY)));L.append((8,f'<g transform="translate({hx} {HY})"><g clip-path="url(#fc)">{FHK}</g></g>'))
    L.sort(key=lambda e:e[0])
    g='<g transform="translate(190 290) scale(1.3) translate(-190 -290)">'+''.join(t for _,t in L)+'</g>'
    lb=label(98,118,'검지 쪽')+label(254,22,'남은 고리')+lead('M262 116L226 138')+label(282,100,'눈 모양')+label(282,118,'(고리 2)')+lead('M84 216L132 216')+label(46,206,'다리 2개')+label(46,224,'(고리 1)')
    return svg(g+lb,T[7],[])
if __name__=='__main__':
    import yarn
    for n in range(1,10):
        yarn.PFX[0]='s%d'%n
        open('sc%d.svg'%n,'w').write(globals()['s%d'%n]())
