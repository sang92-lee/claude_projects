# x4: 바늘이 큰 고리를 지나간 모습 (왼쪽 실은 바늘 앞, 오른쪽 실은 바늘 뒤)
s=open('h3/sc.js').read();L=[l for l in s.split('\n')]
if not any(l.startswith('x4:') for l in L):
    k=next(i for i,l in enumerate(L) if l.startswith('x2:'));b='\n'.join(L[k:k+4]).replace('x2:','x4:',1);assert 'p=V.a(T,[1.5,2.5,1.3])' in b
    b=b.replace('p=V.a(T,[1.5,2.5,1.3])','p=V.a(T,[-3.6,2.2,.1])')
    for a,c in(('[-.75,.9,.1]','[-.75,.9,.5]'),('[-1.15,2.2,.1]','[-1.15,2.2,1]'),('[-.75,3.3,.05]','[-.75,3.3,.6]'),('[1,3.2,-.05]','[1,3.2,-.7]'),('[1.25,2.1,-.1]','[1.25,2.1,-1]'),('[.75,.9,-.05]','[.75,.9,-.5]')):assert a in b,a;b=b.replace(a,c)
    L[k:k]=b.split('\n');open('h3/sc.js','w').write('\n'.join(L))
