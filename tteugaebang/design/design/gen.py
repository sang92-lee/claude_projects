import re,sys
from lib import *
O=lambda n:open('orig_%s.svg'%n).read()
out={}
def strip_lp(s):
    for _ in range(3): s=cut_el(s,'<clipPath id="lp','</clipPath>')
    for _ in range(2): s=cut_el(s,'<linearGradient','</linearGradient>')
    a,b=cut_g(s,'<g clip-path="url(#lp');return a+b
def ch10(pull=False):
    s=inner(O('chstep6'));LP='M270 190C271 171.8 273 158.8 276 138C280 120 282 84 262 84C242 84 244 120 248 138C251 158.8 253 171.8 254 190'
    s=rm_paths(s,[LP,'M262 190C202 202 90 168 -10 68'])
    a,b=cut_g(s,'<g transform="translate(194 112)');s=strip_lp(a+b)
    HEART='M262 230C234 218 236 192 254 190M262 230C290 218 288 192 270 190'
    i=s.index('<path d="%s"'%HEART);j=i
    for _ in range(4): j=s.index('/>',j)+2
    if not pull:
        h=Hook(194,130)
        d,hole=loop(h,50,86,(251,190),(273,190))
        d='M102 -12C106 40 112 110 128 142C150 186 200 216 234 213C246 212 251 204 251 190'+d[d.index('C'):]+'L273 186'
        ring=Y('M262 233C226 221 229 187 262 187C295 187 298 221 262 233',11)
        s=s[:i]+h.svg()+over(Y(d),hole)+ring+s[j:]
        s=s.replace('translate(52 62)','translate(68 60)').replace('translate(196 228)','translate(186 238)')
        return SVG('0 0 340 290',s,'사슬뜨기')
    # 5번: 바늘을 오른쪽으로 당겨 걸린 실이 원래 고리를 빠져나온 순간. 원래 고리는 바늘에서 벗겨져 새 고리 밑동에 걸려 있다
    h=Hook(240,122)
    d,hole=loop(h,34,70,(253,176),(273,178))
    d='M102 -12C106 40 112 110 128 142C150 186 196 210 230 205C246 203 253 192 253 176'+d[d.index('C'):]+'L272 172'
    yarn=''
    ring=Y('M262 231C222 221 226 174 262 174C298 174 302 221 262 231',13)
    s=s[:i]+yarn+h.svg()+over(Y(d),hole)+ring+s[j:]
    s=s.replace('translate(52 62)','translate(68 60)').replace('>새 코<','>원래 고리<').replace('translate(196 228)','translate(184 240)')
    s+=T(300,82,'새 고리')+ARROW('M196 44H296')
    return SVG('0 0 340 290',s,'당겨서 빼기')
out['ch10']=ch10
out['ch5']=lambda:ch10(True)
def chcount():
    s=inner(O('chstep7'));LP='M278 194C280.92 170.9 292.2 154.4 300 128C304 110 306 74 286 74C266 74 268 110 272 128C270.2 154.4 262.92 170.9 262 194'
    s=rm_paths(s,[LP,'M286 74C270 44 120 44-10 44'])
    a,b=cut_g(s,'<g transform="translate(218 102)');s=strip_lp(a+'@@H@@'+b)
    h=Hook(206,140)
    d,poly=loop(h,55,89,(277,195))
    s=s.replace('@@H@@',Y('M268 198C262 160 246 100 226 10')+h.svg()+over(Y(d),poly))+T(284,40,'검지 쪽')
    s=s.replace('translate(228 78)','translate(196 112)')
    return SVG('0 20 340 270',s,'사슬 세기')
out['chcount']=chcount


def side(name,hook,lf,lb,stitch,cap,B,B2):
    s=inner(O(name))
    ys=re.findall(r'<path d="([^"]+)" stroke="#8A5A1E" stroke-width="18"/>',s)
    s=rm_paths(s,list(set(ys)))
    s=s.replace('<g stroke-linecap="butt"></g>','')
    m=re.search(r'<g transform="translate\([\d.]+ [\d.]+\) rotate\(-[\d.]+\)"><g><path d="M210-13',s)
    a,b=cut_g(s,m.group());s=a+'@@H@@'+b
    s=re.sub(r'<path d="M\d+ \d+L\d+ \d+" stroke="#fff" stroke-width="15"/><path d="M\d+ \d+L\d+ \d+" stroke="#E4572E"[^>]*/>','',s)
    d,hole=loop(hook,lf,lb,B,B2)
    return s,hook.svg(),over(Y(stitch+[d],plain=[cap]),hole)
def par(h,x0,x1,off):
    a,b=h.g(x0,off),h.g(x1,off);return 'M%.0f %.0fL%.0f %.0f'%(a+b)
FY=Y('M262 192C260 150 268 70 258 -12')   # 검지로 가는 실: 코 꼭대기에서 바늘 뒤로 올라간다
FL=T(222,22,'검지 쪽')
def in1():
    h=hook_fit((172,230),(262,188),(45,46))
    s,grp,hk=side('in1',h,34,68,['M255 196L255 201','M269 196L269 201'],'M250 190H274',(248,189),(276,189))
    top='<path d="M227 218Q262 185 297 218"';i=s.index(top);j=s.index(top,i+10);k=j
    for _ in range(4): k=s.index('/>',k)+2
    s=s[:j]+s[k:]
    s=s[:i]+Y('M288 200C288 150 280 70 262 -12')+grp+hk+s[i:]
    s=s.replace('@@H@@','').replace('translate(106 258)','translate(190 280)')
    return SVG('0 0 340 290',s+ARROW(par(h,150,60,-60))+FL,'실은 뒤에 두고, 다음 코를 찾아요')
out['in1']=in1
def in2():
    h=hook_fit((196,240),(262,188),(30,42))
    s,grp,hk=side('in2',h,38,72,['M275 210Q310 243 345 210','M275 210Q310 177 345 210'],'M262 196C266 200 270 204 275 210',(254,192),(268,198))
    s=s.replace('@@H@@',Y('M300 196C300 150 288 70 262 -12')+grp+hk).replace('translate(144 250)','translate(216 272)')
    return SVG('0 0 340 290',s+ARROW(par(h,150,60,-60))+FL,'실은 뒤에 두고, 다음 코를 찾아요')
out['in2']=in2
def in3():
    h=hook_fit((222,241),(262,165),(30,42))
    lB=h.l(268,170)[0]
    s,grp,hk=side('in3',h,lB-17,lB+17,[],'M268 170L270 171',(268,170),None)
    arm='<g transform="translate(233.66845886746285 213.35948018265506) rotate(-170) scale(.72 1.18)">'+Y('M0 20C28 8 26-18 8-20',11,'#EBDCBC','#A98F63')+'</g>'
    s=s.replace('@@H@@',Y('M270 172C262 140 290 60 316 -12')+grp+hk+arm).replace('translate(158 247)','translate(172 218)')
    return SVG('0 0 340 290',s+ARROW(par(h,150,60,-42))+T(288,22,'검지 쪽'),'실은 뒤에 두고, 다음 코를 찾아요')
out['in3']=in3
def top(name,hook,lf,lb,B,vb,labels,under_both,arrow):
    st=lambda d:Y(d,20,'#EBDCBC','#A98F63')
    v=lambda x:st(f'M{x-44} 226L{x} 296L{x+44} 226')
    L='M-20 150C20 104 60 110 74 150M-20 150C20 206 60 196 74 150';Rr='M266 150C286 104 330 100 370 150M266 150C286 200 330 206 370 150'
    lo='M66 150C110 206 230 206 274 150';up='M66 150C110 92 230 92 274 150'
    W=17
    d,poly=loop(hook,lf,lb,B,side=-1,hw=(W+5)/2)
    bg=f'<g opacity=".6">{(v(-10)+v(350)+v(170)) if under_both else ""}{st(L)}{st(Rr)}</g>'
    body=bg+('' if under_both else st(lo))+hook.svg()+(st(lo) if under_both else '')+st(up)+over(Y(d,W),poly)+''.join(T(*l) for l in labels)+ARROW(arrow)
    return SVG(vb,body,name)
out['d2']=lambda:top('d2',Hook(203,72,70),152,184,(300,200),'0 20 340 270',[(76,92,'위쪽 가닥'),(150,224,'고리는 그대로')],0,'M276 112L258 62')
out['e4']=lambda:top('e4',Hook(196,56,70),158,190,(298,197),'0 6 340 284',[(66,96,'두 가닥'),(150,250,'고리는 그대로')],1,'M284 118L262 56')

import base64

def yo(h,start,end,c1,c2,p2=(-12,-74)):
    """실이 바늘코에 걸린 모양. start: 검지 쪽 끝(화면 좌표), end: 매듭 쪽 끝. c1,c2: 양 끝의 조절점(화면 좌표)"""
    d='M%s %s'%start+'C%s %s '%c1+P(h,[p2,(-2,-34)])
    d+='C'+P(h,[(4,-12),(1,10),(9,16)])+'C'+P(h,[(15,20),(22,14),(28,2)])
    d+='C'+P(h,[(34,-12),(42,-30),(54,-30)])+'C'+P(h,[(66,-30),(68,-6),(72,24)])
    d+='C'+P(h,[(76,54)])+' %s %s %s %s'%(c2+end)
    return d,P(h,[(17,-48),(95,-48),(95,-15.5),(53,-15.5),(53,48),(17,48)])
def hand(variant):
    """g4(검지 올림) 원본에서 손·실뭉치·매듭은 그대로 두고 실과 바늘·고리만 다시 그린다. variant: 'back' 실이 바늘 뒤, 'front' 실이 바늘 앞, 'yo' 실이 걸림"""
    s=inner(O('g3' if variant=='g3' else 'g4'))
    for f in ['h-f3.webp','h-f3t.webp']:
        b='data:image/webp;base64,'+base64.b64encode(open('../dev114/'+f,'rb').read()).decode()
        s=s.replace(f+'?v=114',b)
    W=10
    y=lambda d,**k:Y(d,W,**k)
    # 걷어낼 것
    R1='M229.0 235.0C245.5 241.0 254.5 217.0 235.0 209.5C223.0 205.0 217.8 211.0 217.8 202.0C222 178 231 113 213 113'
    L1='M186 214C188 216 194.5 220.0 198.3 205.0C190 178 197 164 197 144S201 113 213 113'
    S1='M121 85C132 95 146 94 154 106C166 128 170 190 190 216';S0='M60 40C86 42 104 70 124 87'
    s=rm_paths(s,[L1,S1,S0]).replace('<g stroke-linecap="butt"></g>','')
    a,b=cut_g(s,'<g transform="translate(112 136)');s=a+'@@H@@'+b
    i=s.index('<path d="%s"'%R1);k=i
    for _ in range(3): k=s.index('/>',k)+2
    s=s[:i]+'@@L@@'+s[k:]
    s=re.sub(r'<path d="M286 76V34"[^>]*/>','',s)
    HY=144
    hx=122 if variant=='s1' else 170
    h=Hook(hx,HY,0,.75,'<path d="M128 0H182" stroke="#8D7CC4" stroke-width="13"/><path d="M128 0H182" stroke="#E9E3FB" stroke-width="8"/>')
    lf,lb=(194-hx)/.75,(224-hx)/.75
    d,hole=loop(h,lf,lb,(198.3,205),(217.8,202),hw=10)
    d='M186 214C188 216 194.5 220.0 198.3 205.0'+d[d.index('C'):]+'C217.8 211.0 223.0 205.0 235.0 209.5C254.5 217.0 245.5 241.0 229.0 235.0'
    s=s.replace('@@L@@',y(d))
    fr=front(y(d),'%s'%P(h,[(lf-16,-16),(lf+18,-16),(lf+18,16),(lf-16,16)]))
    ballp='M60 40C86 42 104 70 122 86'
    if variant=='g3':
        s=s.replace('@@H@@',h.svg()+fr);return SVG('0 0 340 290',s,variant)
    if variant=='s0':
        st=ballp+'C127 98 126 124 127 146C130 178 164 198 190 216'
        s=s.replace('@@H@@',h.svg()+fr)
        arrow=ARROW('M150 84V42')
        s=s.replace('translate(178 70)','translate(196 62)')
    else:
        # 실이 걸림: 검지 -> 바늘 목 뒤로 내려옴 -> 목 밑을 돌아 앞으로 -> 바늘대 앞을 비스듬히 올라 -> 위를 넘어 -> 바늘대 뒤로 내려와 매듭으로
        st,fp=yo(h,(122,86),(190,216),(127,92),(184,206),(-2,-58))
        st=ballp+st[st.index('C'):]
        s=s.replace('@@H@@',h.svg()+fr+front(y(st),fp))
        arrow=ARROW('M%d %dH%d'%(hx-44,HY+2,hx-76))
    img='<g transform="translate(196 214) scale(-1 1) rotate(24)"><image href="data:image/webp;base64,'
    i=s.index(img);e=s.index('</g>',i)+4
    s=s[:e]+y(st)+s[e:]
    return SVG('0 0 340 290',s+arrow,variant)
out['hold3']=lambda:hand('g3')
out['ch3']=lambda:hand('s0')
out['ch4']=lambda:hand('s1')
def zoomch(kind):
    """사슬 수업의 크게 본 칸. kind: 's0' 걸기 전, 's1' 실이 걸림"""
    s=inner(O('chstep2'));LP='M270 190C271 171.8 273 158.8 276 138C280 120 282 84 262 84C242 84 244 120 248 138C251 158.8 253 171.8 254 190'
    RP='M284.4 232.8C302.0 239.2 311.6 213.6 290.8 205.6C278.0 200.8 272.4 207.2 272.4 197.6'
    s=rm_paths(s,[LP,'M262 190C202 202 90 168 -10 68'])
    a,b=cut_g(s,'<g transform="translate(194 112)');s=strip_lp(a+b)
    i=s.index('<path d="%s"'%RP);k=i
    for _ in range(4): k=s.index('/>',k)+2
    HY=130;hx=186 if kind=='s0' else 136
    h=Hook(hx,HY)
    lf,lb=245-hx,279-hx
    d,hole=loop(h,lf,lb,(252,194),(272.4,197.6))
    d='M258 219C254 210 252 202 252 194'+d[d.index('C'):]+'C272.4 207.2 278.0 200.8 290.8 205.6C311.6 213.6 302.0 239.2 284.4 232.8'
    if kind=='s0':
        st='M250 204C210 208 150 196 122 140C106 106 100 40 96 -12';fr=''
        lab=T(70,60,'검지 쪽')
    else:
        st,fp=yo(h,(96,-12),(250,204),(104,40),(226,198))
        fr=front(Y(st),fp)
        lab=T(60,56,'검지 쪽')
    s=s[:i]+Y(st)+h.svg()+fr+over(Y(d),hole)+s[k:]
    s=re.sub(r'<text transform="translate\(52 62\)"[^>]*>검지 쪽</text>','',s)+lab
    return SVG('0 0 340 290',s,kind)
out['ch2z']=lambda:zoomch('s0')
out['ch4z']=lambda:zoomch('s1')
if __name__=='__main__':
    for k in (sys.argv[1:] or out):
        open(k+'.svg','w').write(out[k]())
