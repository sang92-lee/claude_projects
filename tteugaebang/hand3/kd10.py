# f1: 바늘 없이 엄지와 검지로 집는 손. 집는 자리는 340칸 기준 (120,118)
s=open('h3/sc.js').read();L=[l for l in s.split('\n') if not l.startswith('f1:')]
k=next(i for i,l in enumerate(L) if l.startswith('x1:'))
o="f1:()=>{const d=V.n([1,.12,0]),p=[-11.72,1.03,3.9],hk=t=>V.a(p,V.m(d,t)),o2={right:1,fr:[[-.86,.30,.12],[-.22,-.75,.55]],f:[[-3,45,45,25],[0,55,55,28],[3,62,75,38],[6,66,80,40]],th:[45,45,30,15,15],at:[0,0,0]};{const B=hand(o2),m=V.mix(pad(B,0),pad(B,4),.5);o2.at=V.s(hk(8.1),m)}const c=hk(8.1),q=solve(o2,{0:{p:V.a(c,[-.05,.2,.1]),n:[.2,-1,-.1]},4:{p:V.a(c,[.05,-.2,.15]),n:[0,1,-.2]}});return{hands:[hand(q)],tubes:[]}},"
L[k:k]=[o];open('h3/sc.js','w').write('\n'.join(L))
