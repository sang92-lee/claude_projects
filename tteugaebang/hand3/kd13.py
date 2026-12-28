# z1 매듭 집기(실은 손 뒤로) z2 검지로 실 들기 z3 바늘에 실 걸기. 새끼손가락 감기 없음, 실뭉치는 왼쪽 위
s=open('h3/sc.js').read();L=[l for l in s.split('\n') if not l.startswith(('z1:','z2:','z3:'))]
y4=next(l for l in L if l.startswith('y4:'));y5=next(l for l in L if l.startswith('y5:'))
a='Yn([V.a(B,[0,1.6,0]),V.a(B,[-.8,3.4,-.3]),on(H,3,0,.4,[.6,-.6,-.6],.2),on(H,3,0,.45,[-.3,-.3,-1]),on(H,3,0,.52,[-.7,.7,0]),on(H,3,0,.58,Zp),on(H,3,0,.64,[.7,-.7,0]),on(H,3,0,.7,ZM),...g,'
n='Yn([V.a(B,[1.2,.4,.3]),V.a(B,[3,.5,0]),H.T([-.4,11.6,-1.5]),...ovr(H),'
def m(l,k,n):
    assert a in l;l=l.replace(a,n);i=l.index('B=[6.19');j=l.index(']',i)+1;return k+l[2:i]+'B=[-9.4,5.6,-3]'+l[j:]
z1=m(y4,'z1',n.replace('...ovr(H),','V.a(T,[-1.6,2.2,-2.6]),')).replace('V.a(L,[.35,1.3,-.2]),','V.a(T,[-.5,1.2,-1.2]),V.a(T,[.1,.95,-.1])])/*').replace('/*V.a(L,[.35,.62,-.1])])','')
E1='V.a(L,[.35,1.3,-.2]),V.a(L,[.35,.62,-.1])])';z2=m(y4,'z2',n);assert E1 in z2;z2=z2.replace(E1,'V.a(T,[1.1,3.2,-.1]),V.a(T,[.55,1.9,-.3]),V.a(T,[.1,.95,0])])')
L[L.index(y4):L.index(y4)]=[z1,z2,m(y5,'z3',n)]
open('h3/sc.js','w').write('\n'.join(L))
