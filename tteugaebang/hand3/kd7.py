# 수업 1에는 아직 뜬 것이 없다: 6번은 실만 집고, 9번은 고리와 실 끝만
s=open('h3/sc.js').read();L=s.split('\n')
i=next(i for i,l in enumerate(L) if l.startswith('a4:'))
a="V.a(T,[.1,.5,0]),T]),...chain(V.a(T,[.25,-.55,.05]),V.n([.12,-1,0]),V.n([1,.1,.1]),4)]}},";assert L[i].endswith(a)
L[i]=L[i][:-len(a)]+"V.a(T,[.1,.5,0]),T,V.a(T,[.05,-.7,.25]),V.a(T,[.2,-2.2,.6]),V.a(T,[.55,-4,.7]),V.a(T,[.7,-6,.6])])]}},"
j=next(i for i,l in enumerate(L) if l.startswith('a7:'));k=next(i for i,l in enumerate(L) if l.startswith('a10:'))
L[j+3]=L[k+3].replace('coll(T[0]+.05,T[1]+1.35,T[2]+.1)','{...coll(T[0]+.05,T[1]+1.35,T[2]+.1),m:101}').replace('],105)]}},','])]}},');assert '105' not in L[j+3]
open('h3/sc.js','w').write('\n'.join(L))
