/* ---------- 꼬물이: 손으로 대충 그린 애들 ----------
   그림 하나를 글자 한 줄('d:...')로 담아서 털 종류(me.kind) 자리에 그대로 쓴다. 링크로도 보낸다 */
const isD=k=>typeof k=='string'&&k.startsWith('d:'),
DPAL=['#2B2226','#FFFFFF','#F7A6AE','#F2C25B','#A9CF8B','#9CC4E4','#C8A2DC','#E8694F','#A9744F','#FFF1CF'];
// 획: {t:b 몸 / p 선 / f 칠, c 색 번호, w 굵기 1~9, p [[x,y]...]}
const dEnc=S=>'d:'+S.map(s=>s.t+s.c+s.w+s.p.map(([x,y])=>[x*2+140,y*2+340].map(v=>Math.max(0,Math.min(1295,Math.round(v))).toString(36).padStart(2,'0')).join('')).join('')).join('.');
const dDec=k=>{
 if(!isD(k)||k.length>9000||!/^d:[0-9a-z.]+$/.test(k))return null;
 const o=[];
 for(const q of k.slice(2).split('.')){
  const m=/^([bpf])([0-9])([1-9])((?:[0-9a-z]{4})+)$/.exec(q);
  if(!m)return null;
  o.push({t:m[1],c:+m[2],w:+m[3],p:m[4].match(/.{4}/g).map(a=>[(parseInt(a.slice(0,2),36)-140)/2,(parseInt(a.slice(2),36)-340)/2])})
 }
 return o.length<=80&&o[0].t=='b'&&o[0].p.length>3?o:null
};
const f1=n=>n.toFixed(1);
// 점들을 부드럽게 잇기. 살짝 떨리게 해서 손그림처럼
function dPath(p,z,r,am){
 const q=p.map(([x,y])=>[x+(r()-.5)*am,y+(r()-.5)*am]),n=q.length,m=(a,b)=>`${f1((a[0]+b[0])/2)} ${f1((a[1]+b[1])/2)}`;
 if(n<3&&!z)return`M${f1(q[0][0])} ${f1(q[0][1])}L${f1(q[n-1][0])} ${f1(q[n-1][1])}`;
 if(z){let d='M'+m(q[n-1],q[0]);for(let i=0;i<n;i++)d+=`Q${f1(q[i][0])} ${f1(q[i][1])} ${m(q[i],q[(i+1)%n])}`;return d+'Z'}
 let d=`M${f1(q[0][0])} ${f1(q[0][1])}`;
 for(let i=1;i<n-1;i++)d+=`Q${f1(q[i][0])} ${f1(q[i][1])} ${i==n-2?f1(q[n-1][0])+' '+f1(q[n-1][1]):m(q[i],q[i+1])}`;
 return d
}
const dW=w=>1.1+w*.62+Math.max(0,w-5)**2*.5;  // 끝으로 갈수록 확 굵어진다
let shN=0;
// 몸 색칠: 같은 몸을 조금씩 옮겨 겹쳐서 부드러운 그늘을 만들고, 그늘에 색연필 결을 긋는다
function dPaint(d,s,S){
 const c=DPAL[s.c],
 id='sh'+(++shN),
 wh=/^#f[f-]/i.test(c)||c=='#ffffff',
 X=s.p.map(p=>p[0]),
 Y=s.p.map(p=>p[1]),
 x0=Math.min(...X),
 x1=Math.max(...X),
 y0=Math.min(...Y),
 y1=Math.max(...Y),
 w=x1-x0,
 h=y1-y0,
 base=wh?mix(c,'#FFF4E2',.5):mix(c,'#FFF1DC',.1),
 sh=wh?'#C9A9C4':mix(c,'#7A3A62',.5),
 u=Math.min(w,h)/80,
 lay=(q,a)=>`<path d="${d}" transform="translate(${f1(-q*u)} ${f1(-q*1.15*u)})" fill="${mix(base,sh,a)}" stroke="none"/>`,
 R=rnd(7);
 let hat='';
 for(let i=0;i<16;i++){
  const t=i/16,a=.05+t*1.35,X=(x0+x1)/2+Math.cos(a)*w*.42,Y=(y0+y1)/2+Math.sin(a)*h*.43,L=(5+R()*6)*u;
  hat+=`M${f1(X-L*.5)} ${f1(Y+L*.7)}L${f1(X+L*.5)} ${f1(Y-L*.7)}`
 }
 const eyes=S.filter(q=>q.t=='p'&&q.p.length==1&&q.p[0][1]<(y0+y1)/2+6),
 pink=S.some(q=>q.t!='b'&&(q.c==2)),
 mid=eyes.reduce((a,q)=>a+q.p[0][0],0)/(eyes.length||1),
 bl=!pink&&eyes.length==2&&s.c!=2&&s.c!=0?eyes.map(q=>{
  const[X,Y]=q.p[0],g=Math.sign(X-mid)||1;
  return`<ellipse cx="${f1(X+g*8*u)}" cy="${f1(Y+10*u)}" rx="${f1(7.500*u)}" ry="${f1(4.600*u)}" fill="#F58FA0" opacity=".28"/><ellipse cx="${f1(X+g*8*u)}" cy="${f1(Y+10*u)}" rx="${f1(5*u)}" ry="${f1(3*u)}" fill="#F27A90" opacity=".42"/>`
 }).join(''):'';
 return`<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${mix(base,sh,.62)}" stroke="none"/><g clip-path="url(#${id})">${lay(2.200,.42)}${lay(4.600,.24)}${lay(7.400,.1)}${lay(10.500,0)}<path d="${hat}" fill="none" stroke="${sh}" stroke-width="${f1(1.500*u)}" opacity=".32"/><ellipse cx="${f1(x0+w*.3)}" cy="${f1(y0+h*.2)}" rx="${f1(w*.15)}" ry="${f1(h*.09)}" fill="#ffffff" opacity="${wh?.55:.24}" transform="rotate(-28 ${f1(x0+w*.3)} ${f1(y0+h*.2)})"/>${bl}</g>`
}
function dStroke(s,r,am,blink,S){
 const c=DPAL[s.c],one=s.p.length==1;
 if(one){
  const[x,y]=s.p[0],q=dW(s.w)*.95;
  return blink&&s.c==0?`<path d="M${f1(x-q*1.5)} ${f1(y)}h${f1(q*3)}" stroke="${c}" stroke-width="${f1(q*.9)}"/>`:`<ellipse cx="${f1(x+(r()-.5)*am*.4)}" cy="${f1(y)}" rx="${f1(q)}" ry="${f1(q*1.12)}" fill="${c}" stroke="none"/>`
 }
 if(s.t=='f')return`<path d="${dPath(s.p,true,r,am)}" fill="${c}" stroke="none"/>`;
 const d=dPath(s.p,s.t=='b',r,am);
 // 두 번 겹쳐 그어 붓펜 같은 굵기 차이를 낸다
 return s.t=='b'?`${dPaint(d,s,S||[])}<path d="${d}" fill="none" stroke="${DPAL[0]}" stroke-width="${f1(dW(s.w))}"/><path d="${dPath(s.p,true,r,am*1.6)}" stroke="${DPAL[0]}" stroke-width="${f1(dW(s.w)*.55)}"/>`:`<path d="${d}" stroke="${c}" stroke-width="${f1(dW(s.w))}"/><path d="${dPath(s.p,false,r,am*1.5)}" stroke="${c}" stroke-width="${f1(dW(s.w)*.55)}"/>`
}
// 몸이 공중에 뜨거나 너무 작거나 옆으로 치우친 그림은 손이 놓일 자리에 맞춰 준다
function fitS(S){
 const p=S[0].p,
 X=p.map(q=>q[0]),
 Y=p.map(q=>q[1]),
 a=Math.min(...X),
 b=Math.max(...X),
 c=Math.min(...Y),
 d=Math.max(...Y),
 w=b-a||1,
 h=d-c||1,
 m=(a+b)/2;
 if(!(h>=74&&w>=50&&Math.abs(m)<7&&d>-5&&d<12)){
  const k=Math.min(Math.max(1,82/h,58/w),128/w,152/h),v=Math.min(152/h,Math.max(k,Math.min(k*1.45,82/h)));
  S=S.map(s=>({...s,p:s.p.map(([x,y])=>[(x-m)*k,(y-d)*v+2])}))
 }
 // 눈이나 입이 손에 가려지면 그 아래 배를 늘려 얼굴을 올린다
 const T=Math.min(...S[0].p.map(q=>q[1])),
 fs=S.slice(1).filter(s=>s.t=='p').map(s=>{
  const X=s.p.map(q=>q[0]),Y=s.p.map(q=>q[1]);
  return{x:(Math.min(...X)+Math.max(...X))/2,w:Math.max(...X)-Math.min(...X),y:Math.max(...Y),h:Math.max(...Y)-Math.min(...Y),o:s.p.length==1}
 }).filter(f=>Math.abs(f.x)<40&&f.w<46&&f.h<18&&f.y<T*.22&&f.y>T);
 if(!fs.length)return S;
 const fy=Math.max(...fs.map(f=>f.y)),to=Math.max(fy-T-152,fs.every(f=>f.o)?-60:-52),up=fy-to;
 if(up<9)return S;
 const g=(2-to)/(2-fy);
 return S.map(s=>({...s,p:s.p.map(([x,y])=>[x,y<=fy?y-up:2-(2-y)*g])}))
}
const dFill=k=>DPAL[dDec(k)?.[0].c??1];
function dHand(s,c,seed){
 if(c=='#ffffff'||/^#f[f-]/i.test(c))c=mix(c,'#FFF4E2',.5);
 const r=rnd(seed),p=[];
 for(let i=0;i<9;i++){const a=i/9*6.283;p.push([s*21+Math.cos(a)*8.2,-31+Math.sin(a)*7])}
 const d=dPath(p,true,r,1.4);
 return`<path d="${d}" fill="${c}" stroke="${DPAL[0]}" stroke-width="3"/>`
}
function doodle(k,{yarn='#AE3A5B',len=12,knit=true,pose='',paws=true,hook=false}={}){
 const S=fitS(dDec(k)||dDec(DOOS[0][0])),
 c=DPAL[S[0].c],
 j={L:2,R:5,b:8,U:8,TL:2,TR:5}[pose]||2,
 r=rnd(j*37+1),
 up=s=>pose=='U'?-8:pose==(s<0?'TL':'TR')?-7:pose==(s<0?'L':'R')?-4:0,
 ox=s=>pose==(s<0?'TL':'TR')?s*9:0,
 lf=pose=='U'?-8:0;
 const x0=Math.max(...S[0].p.map(p=>Math.abs(p[0]))),hw=s=>Math.max(0,...S[0].p.filter(p=>p[1]>-62&&p[1]<0).map(p=>p[0]*s));
 return`<g class="breathe"><ellipse cx="4" cy="6" rx="${f1(Math.min(58,x0*.95))}" ry="6" fill="#2b2018" opacity=".17"/><g fill="none" stroke-linecap="round" stroke-linejoin="round">${S.map((s,i)=>dStroke(s,r,1.1,pose=='b'||pose=='U',S)+(i&&i==dLastU(S)?dRim(S[0],r):'')).join('')}</g>
 ${knit?`<g transform="translate(0 ${lf})"><g transform="translate(0 -31)">${piece(yarn,len,32)}<path d="M-16 0V${Math.max(5,len)}M16 0V${Math.max(5,len)}M-16 ${Math.max(5,len)}H16" fill="none" stroke="${DPAL[0]}" stroke-width="2.6" stroke-linecap="round"/></g>${hook?hookS(pose,yarn,DPAL[0]):`<path d="M-27-22L14-43M27-22L-14-43" stroke="${DPAL[0]}" stroke-width="5.4" stroke-linecap="round"/><path d="M-27-22L14-43M27-22L-14-43" stroke="#E9C98E" stroke-width="2.4" stroke-linecap="round"/>`}</g>`:''}
 <g fill="none" stroke="${DPAL[0]}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${[-1,1].map(s=>`<g transform="translate(${ox(s)} ${up(s)})">${hw(s)<37?'':`<path d="M${s*33}-37Q${s*30}-39 ${s*26}-37M${s*34}-26Q${s*30}-24 ${s*26}-26"/>`}${paws?dHand(s,c,j+s+3):''}</g>`).join('')}</g></g>`
}
/* 처음부터 있는 애들 */
const DOOS=(()=>{
 const T=Math.PI*2,
 el=(cx,cy,rx,ry,g=()=>1,n=20,a0=0,a1=T)=>Array.from({length:n},(_,i)=>{const a=a0+(a1-a0)*i/(a1-a0==T?n:n-1),q=g(a);return[cx+Math.cos(a)*rx*q,cy+Math.sin(a)*ry*q]}),
 xy=t=>t.split(' ').map(q=>q.split(',').map(Number)),
 D=Math.PI/180;
 const b=(p,c=1,w=4)=>({t:'b',c,w,p}),
 l=(t,w=3,c=0)=>({t:'p',c,w,p:xy(t)}),
 f=(p,c)=>({t:'f',c,w:3,p:typeof p=='string'?xy(p):p}),
 e=(x1,y1,x2,y2,w=3)=>[l(`${x1},${y1}`,w),l(`${x2},${y2}`,w)],
 ck=(x,y,c=2,r=6)=>[f(el(-x,y,r,r*.6,undefined,8),c),f(el(x,y+1,r,r*.6,undefined,8),c)];
 return[
  [
   [
    b([...el(0,-33,39,38,undefined,18,-68*D,248*D),...el(0,-93,27,28,undefined,13,122*D,418*D)]),
    ...e(-10,-97,11,-94),
    l('-4,-84 0,-81 5,-85'),
    ...ck(18,-86)
   ],
   'Figure-8'
  ],
  [
   [
    b(el(-1,-50,42,54,a=>1+.06*Math.sin(2*a+1)+.045*Math.sin(3*a)),3),
    ...e(-15,-72,17,-76),
    l('-7,-60 -2,-63 4,-59 9,-62'),
    l('-22,-86',2,8),
    l('8,-92',2,8),
    l('32,-62',2,8)
   ],
   'Potato'
  ],
  [
   [b(el(0,-31,57,36,a=>1+.03*Math.cos(4*a)),1),...e(-22,-50,24,-50),l('-3,-44 4,-44'),l('-6,-66 -8,-76 -2,-72 0,-82 5,-72 10,-77 8,-66',2)],
   'Steamed bun'
  ],
  [
   [
    b(Array.from({length:22},(_,i)=>{const t=i/22*T;return[44*Math.sin(t)*Math.pow(Math.sin(t/2),1.15)+2*Math.cos(t),-61-61*Math.cos(t)]}),6),
    l('2,-120 0,-132 -8,-140',4,4),
    l('0,-130 10,-138',4,4),
    ...e(-13,-66,14,-66,4),
    l('-5,-54 0,-50 5,-54')
   ],
   'Onion'
  ],
  [
   [
    b(xy('0,-108 14,-100 32,-66 50,-24 48,-2 24,2 -24,2 -48,-2 -50,-24 -32,-66 -14,-100')),
    f('-18,2 -19,-30 -10,-34 12,-34 19,-30 18,2',0),
    ...e(-12,-68,13,-70),
    l('-4,-56 1,-60 5,-55'),
    ...ck(23,-58,7,4)
   ],
   'Rice ball'
  ],
  [
   [
    b(xy('-38,2 -39,-28 -40,-60 -54,-72 -52,-96 -34,-108 0,-106 34,-109 52,-96 54,-74 40,-60 39,-28 38,2 0,4'),9),
    l('-30,-66 -40,-78 -36,-94 0,-96 36,-95 41,-78 31,-66',2,8),
    ...e(-16,-74,15,-74,4),
    l('-8,-60 -2,-55 5,-56 9,-61')
   ],
   'Toast'
  ],
  [
   [
    b([...el(0,-24,28,27,undefined,8,0,Math.PI),[-28,-60],[-26,-100],...el(1,-122,26,26,undefined,8,Math.PI,T),[28,-100],[27,-60]],5),
    ...e(-9,-128,12,-125),
    l('-2,-114 4,-114 4,-109 -2,-109 -2,-114',2),
    l('-3,-147 -5,-156',2),
    l('3,-147 6,-155',2)
   ],
   'Longy'
  ],
  [
   [b(el(0,-48,40,52,a=>1+.16*Math.cos(2*a-1.4)),7),...e(-8,-76,15,-75),l('4,-64 10,-61 15,-65'),l('-13,-88 -3,-85',3),l('11,-84 19,-85',3)],
   'Sweet potato'
  ],
  [
   [
    b(xy('0,-122 8,-112 16,-84 48,-86 58,-78 30,-52 46,-12 38,2 0,-14 -36,4 -46,-6 -30,-50 -58,-76 -50,-86 -17,-83 -9,-112'),3),
    ...e(-10,-70,12,-68),
    l('-6,-56 0,-51 7,-57'),
    ...ck(22,-62,7,4.5)
   ],
   'Shooting star'
  ],
  [
   [
    b(el(0,-46,49,44,a=>1+.13*Math.abs(Math.sin(3.5*a+.4)),36),1),
    l('-22,-64 -12,-64'),
    l('11,-65 21,-65'),
    l('-3,-53 0,-50 4,-53'),
    l('-3,-53 -4,-47',2,5)
   ],
   'Cloudy'
  ],
  [
   [
    b(xy('-46,-4 -52,-34 -44,-68 -44,-104 -36,-106 -18,-86 18,-87 38,-110 45,-104 46,-66 53,-34 46,-3 0,5'),9),
    f('14,-86 38,-106 44,-102 45,-68 30,-60 14,-70',8),
    ...e(-18,-66,20,-66,4),
    l('-2,-58 3,-58',3,2),
    l('-8,-50 -4,-47 0,-52 5,-47 9,-51',2),
    l('-36,-58 -58,-62',2),
    l('-36,-53 -57,-51',2),
    l('36,-58 59,-63',2),
    l('36,-53 58,-52',2)
   ],
   'Kitty'
  ],
  [
   [
    b(xy('-40,-2 -46,-32 -34,-66 -26,-78 -36,-118 -34,-146 -22,-148 -12,-118 -8,-84 6,-84 14,-112 34,-130 52,-122 40,-106 24,-78 36,-62 46,-32 40,-2 0,5'),1),
    l('-25,-136 -20,-108',5,2),
    l('38,-121 26,-104',5,2),
    ...e(-14,-64,14,-62),
    l('-4,-54 0,-51 0,-56 0,-51 5,-54',2),
    ...ck(26,-54)
   ],
   'Bunny'
  ],
  [
   [
    b(xy('-40,2 -50,-22 -44,-46 -26,-56 -30,-84 -14,-106 10,-106 26,-90 26,-60 42,-48 58,-56 52,-24 40,2 0,6'),3),
    f('-12,-80 4,-84 18,-79 24,-73 4,-68 -16,-72',7),
    l('-16,-74 4,-76 24,-73',2),
    ...e(-12,-91,14,-92),
    l('-4,-106 -6,-116 0,-112 4,-119 5,-106',2)
   ],
   'Platyduck'
  ]
 ].map(([s,n])=>[dEnc(s),n])
})();

const dUnd=s=>s.t=='f'||s.t=='p'&&s.w==9&&s.p.length>1,
dLastU=S=>{let k=0;S.forEach((s,i)=>{if(i&&dUnd(s))k=i});return k},
dRim=(s,r)=>`<path d="${dPath(s.p,true,r,1.1)}" fill="none" stroke="${DPAL[0]}" stroke-width="${f1(dW(s.w))}"/>`;
