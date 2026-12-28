# 실이 검지 뒤로 돌아 엄지 쪽에서 앞으로 나오게(a2,a8,a3) / x6 고리 건 바늘을 내려놓은 모습 / y5 실 걸기
import re
s=open('h3/sc.js').read();L=s.split('\n')
for i,l in enumerate(L):
    if l.startswith(('a2:','a8:','a3:')) and 'BKI' not in l:
        z={'a2':'.72','a8':'.72','a3':'.9'}[l[:2]]
        a=l.index("on(H,0,0,%s,[.8,0,.5],.05)]"%z);b=l.index("on(H,0,0,",l.index('...g,'));c=l.index("H.T([-4",b)
        l=l[:b]+f"/*BKI*/on(H,0,0,{z},[-.8,0,-.5],.08),on(H,0,0,{z},[-.95,0,.25],.12),"+l[c:]
        l=l[:a]+f"on(H,0,0,{z},[.8,0,-.6],.05),on(H,0,0,{z},ZM)]"+l[a+len("on(H,0,0,%s,[.8,0,.5],.05)]"%z):]
        L[i]=l
L=[l for l in L if not l.startswith(('x6:','y5:'))]
y=next(l for l in L if l.startswith('y4:'))
x=next(i for i,l in enumerate(L) if l.startswith('x1:'));b='\n'.join(L[x:x+4]).replace('x1:','x6:',1).replace('hands:[hand(q2)]','hands:[]').replace('B=[-9.4,-6.4,-.6]','B=[8.4,-7.6,-1]')
b=b.replace('V.a(B,[.6,1.6,0]),V.a(B,[2.2,3.6,.4]),V.a(K,[-2.4,-.9,0]),V.a(K,[-.7,.1,.1]),K','V.a(B,[-.6,1.6,0]),V.a(B,[-2.4,3,.2]),V.a(K,[4.4,-3.6,.2]),V.a(K,[1.4,-1.6,.2]),V.a(K,[.7,-.2,.1]),K')
a="V.a(L,[.35,1.3,-.2]),V.a(L,[.35,.62,-.1])])";assert a in y
y5=y.replace('y4:','y5:',1).replace("p=V.a(T,[-.5,1.75,1.3])","p=V.a(T,[-1.5,1.6,1.5])").replace("L=hk(2.6)","L=hk(3.4),q=hk(.95)")
y5=y5.replace(a,"V.a(V.mix(q,e,.55),[-.2,.3,.9]),V.a(q,[-.15,.7,.75]),V.a(q,[-.1,0,.55]),V.a(q,[.1,-.5,.1]),V.a(q,[.3,-.1,-.5]),V.a(q,[.5,.1,-.7]),V.a(T,[.5,1.2,-.1])])")
L[x:x]=b.split('\n')+[y5];open('h3/sc.js','w').write('\n'.join(L))
