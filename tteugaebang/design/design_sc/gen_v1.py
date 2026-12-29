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
def chain(lift=None):
    """사슬 줄: 눈 모양 코. A(212)=방금 뜬 사슬, B(150)=다음 코. lift면 B의 윗가닥은 바늘 위로 올라가 있다"""
    lo=[];hi=[]
    for x in (274,212,150,88,26,336):
        dim=x not in (212,150)
        top=Strand(f'M{x-31} 256C{x-14} 226 {x+14} 226 {x+31} 256');bot=Strand(f'M{x-31} 256C{x-14} 286 {x+14} 286 {x+31} 256')
        g=lambda t:t.replace('#A98F63','#D3C3A2').replace('#EBDCBC','#F5ECD8').replace('#dccba6','#eee2c8') if dim else t
        lo.append((0.5,g(cream(bot.draw()))))
        if not(lift and x==150):hi.append((9,g(cream(top.draw()))))
    return lo+hi
def loop(xb,xf,z0=2,z1=7,y0=238,y1=238,pk=96):
    m=(xb+xf)/2
    return [(xb+4,y0,z0),(xb+1,205,z0),(xb,150,z0),(xb,131,z0),(xb-3,107,z0),(m,pk,z1),(xf+3,107,z1),(xf,131,z1),(xf,150,z1),(xf-1,205,z1),(xf-4,y1,z1)]
def yo(hx,z=7):
    # 목 뒤로 올라가 → 바늘 위를 넘어 → 앞으로 내려와 바늘코 홈에 걸리고 → 머리 뒤로
    return [(hx+21,150,2),(hx+21,131,2),(hx+18,107,2),(hx+12,97,z),(hx+5,106,z),(hx+1,121,z),(hx-12,124,2)]
def compose(parts,hx,labels='',arrows=(),say=''):
    L=[]
    for p in parts:L+= p if isinstance(p,list) else p.layers()
    L.append((5,hook(hx,HY)));L.append((8,f'<g transform="translate({hx} {HY})"><g clip-path="url(#fc)">{FHK}</g></g>'))
    L.sort(key=lambda e:e[0])
    return svg(''.join(t for _,t in L)+labels,say,arrows)
FIN=[(118,238,1),(98,224,1),(66,186,1),(36,118,1),(26,60,1),(22,8,1)]   # 검지로 가는 실(바늘 머리 왼쪽 뒤로)
L0=loop(229,200)
fing=lambda:label(64,22,'검지 쪽')
T=['실은 뒤에 두고, 다음 코를 찾아요','사슬 한 가닥이 바늘 위에 걸쳐졌어요','뒤로 나온 바늘 끝에 실을 걸어요','걸린 실만 당겨서 코 밖으로 꺼내요','이제 바늘에 고리가 2개예요','바늘 끝에 실을 걸어요','고리 2개를 한 번에 빠져나와요','짧은뜨기 하나 완성']
def arch(hx):
    # 다음 코의 윗가닥이 바늘 위에 걸쳐진 모습(크림)
    a,b=144,172
    return Y([(119,238,7),(124,214,7),(a-2,150,7),(a,131,7),(a+3,107,7),((a+b)/2,96,2),(b-3,107,2),(b,131,2),(b+2,150,2),(176,214,2),(181,238,2)],cm=1)
def s1():
    hx=160
    y=Y(L0+[(170,236,1),(140,226,1)]+FIN[1:])
    lb=fing()+label(150,216,'다음 코')+f'<ellipse cx="150" cy="256" rx="38" ry="24" stroke="#E4572E" stroke-width="3" stroke-dasharray="6 6"/>'
    return compose([chain(),y],hx,lb,['M100 132L116 176'],T[0])
def s2():
    hx=100
    y=Y(L0+[(170,236,1),(140,226,1)]+FIN[1:])
    return compose([chain(1),arch(hx),y],hx,fing()+label(150,58,'사슬 한 가닥')+label(244,58,'원래 고리'),[],T[1])
def s3():
    hx=100
    y=Y(L0+[(176,232,1),(150,200,1)]+yo(hx)+[(86,98,2),(62,50,1),(40,-6,1)])
    return compose([chain(1),arch(hx),y],hx,fing()+label(150,52,'걸린 실'),['M124 22C108 12 88 20 86 48'],T[2])
def s4():
    hx=152
    y=Y(L0+[(181,240,1),(172,238,2),(173,205,2)]+yo(hx)+[(hx-18,134,2),(hx-16,160,2),(138,205,2),(137,238,2)]+FIN)
    return compose([chain(),y],hx,fing()+label(290,190,'코 밖으로'),['M176 48H232'],T[3])
def s5():
    hx=100
    y=Y(L0+[(181,240,1)]+loop(172,144,y0=238,y1=238)[1:]+FIN)
    return compose([chain(),y],hx,fing()+label(158,58,'1')+label(215,58,'2'),[],T[4])
def s6():
    hx=100
    y=Y(L0+[(181,240,1)]+loop(172,144)[1:]+[(124,236,1),(126,205,1)]+yo(hx)+[(86,98,2),(62,50,1),(40,-6,1)])
    return compose([chain(),y],hx,fing()+label(158,58,'1')+label(215,58,'2'),['M124 22C108 12 88 20 86 48'],T[5])
def st(hx,thr):
    # 완성된 코: 눈 모양(벗겨진 원래 고리) + 다리 두 개(벗겨진 새 고리) + 바늘에 남은 고리
    P=[(236,256,1.5),(235,232,1.5),(229,202,1.5),(214,176,1.5),(192,159,1.5),(168,154,1.5),(144,157,1.5),(129,168,8),(144,180,8),(168,184,8),(190,183,8),(204,196,8),(206,230,8),(200,256,8),
       (181,258,1),(172,256,4),(171,232,4),(166,208,4),(159,188,4),(151,208,4),(142,232,4),(134,256,4),
       (134,256,1),(142,232,1),(151,208,1),(159,188,1),(166,183,2)]
    if thr:P+=[(hx+20,136,2),(hx+21,HY+13,2),(hx+18,HY-11,2),(hx+12,HY-21,7),(hx+5,HY-12,7),(hx+1,HY+3,7),(hx-12,HY+10,2),(hx-14,HY+32,2),(152,168,2),(150,182,2)]
    else:P+=[(170,136,2),(172,117,2),(169,93,2),(158,82,7),(147,93,7),(144,117,7),(146,136,7),(149,166,7),(150,182,7)]
    P+=[(136,176,1),(116,166,1),(88,156,1),(56,130,1),(36,92,1),(26,40,1),(22,-6,1)]
    return Y(P,raw=1)
def s7():
    hx=166
    return compose([chain(),st(hx,1)],hx,fing()+label(270,150,'빠져나온 고리 2개'),['M196 48H252'],T[6])
def s8():
    hx=100
    return compose([chain(),st(hx,0)],hx,fing()+label(158,58,'남은 고리')+label(248,160,'눈 모양')+label(96,236,'다리 2개'),[],T[7])
if __name__=='__main__':
    import yarn
    for n in range(1,9):
        yarn.PFX[0]='s%d'%n
        open('sc%d.svg'%n,'w').write(globals()['s%d'%n]())
