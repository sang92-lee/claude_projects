// 그림은 전부 코드로 그린다 (남의 그림 없음)
const mix=(a,b,t)=>{
 const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
 const x=h(a),y=h(b);
 return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')
};
const rnd=s=>()=>((s=Math.imul(s^s>>>15,2246822507)+0x6D2B79F5|0)>>>0)/4294967296;
// 털 느낌 나는 동그라미
function fuzz(cx,cy,rx,ry,n=26,amp=3,seed=7){
 const r=rnd(seed);
 let d='';
 for(let i=0;i<=n;i++){
  const a=i/n*Math.PI*2,x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry;
  if(!i){d=`M${x.toFixed(1)} ${y.toFixed(1)}`;continue}
  const m=(i-.45)/n*Math.PI*2,k=amp*(1.2+r());
  d+=`Q${(cx+Math.cos(m)*(rx+k)).toFixed(1)} ${(cy+Math.sin(m)*(ry+k)).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`
 }
 return d+'Z'
}
const KINDS={
 hamster:'Hamster',
 cat:'Cat',
 rabbit:'Rabbit',
 bear:'Bear',
 dog:'Puppy',
 giraffe:'Giraffe',
 fox:'Fox',
 panda:'Panda',
 chick:'Chick',
 sheep:'Sheep',
 penguin:'Penguin',
 pig:'Pig',
 frog:'Frog',
 koala:'Koala',
 hog:'Hedgehog'
};
const FURS=['#E8B25C','#8E93A3','#A9683C','#5A4A48','#F6E3C5','#E5813A'],
CLOTHS=['#8FAFC9','#D98891','#93B08C','#E8B968','#B79CCB','#F3E3C8'];
// 아이마다 제일 귀여운 비율 (큰 얼굴, 큰 눈, 통통한 볼, 작은 손)
const CUTE={
 hamster:{head:108,ear:88,eye:126,cheek:135,paw:84,body:104},
 cat:{head:107,ear:92,eye:124,cheek:112,paw:86,body:94},
 rabbit:{head:106,ear:98,eye:122,cheek:128,paw:84,body:92},
 bear:{head:108,ear:84,eye:116,cheek:130,paw:92,body:102},
 dog:{head:106,ear:112,eye:124,cheek:118,paw:90,body:94},
 giraffe:{head:104,ear:96,eye:124,cheek:124,paw:84,body:90},
 fox:{head:107,ear:114,eye:120,cheek:112,paw:84,body:92},
 panda:{head:109,ear:92,eye:116,cheek:126,paw:90,body:104},
 chick:{head:109,ear:100,eye:122,cheek:140,paw:82,body:104},
 sheep:{head:106,ear:96,eye:120,cheek:130,paw:84,body:104},
 penguin:{head:108,ear:100,eye:122,cheek:132,paw:86,body:102},
 pig:{head:108,ear:90,eye:118,cheek:134,paw:86,body:106},
 frog:{head:108,ear:100,eye:112,cheek:138,paw:84,body:98},
 koala:{head:107,ear:116,eye:118,cheek:124,paw:86,body:96},
 hog:{head:107,ear:92,eye:124,cheek:130,paw:82,body:100}
};
const CUTS=[{eye:1.08,cheek:1.12},{ear:1.22,eye:.98},{ear:.78,cheek:1.22,body:1.08},{head:.97,eye:1.12,paw:.9,body:.93},{paw:1.28,cheek:.9},{eye:.86,cheek:1.28,body:1.1}];
let EZ=1;
function ears(k,c,i){
 const d=mix(c,'#5b3a2a',.18);
 const two=q=>{
  const s=EZ==1?q:`<g transform="translate(-25 -90) scale(${EZ}) translate(25 90)">${q}</g>`;
  return`<g>${s}</g><g transform="scale(-1 1)">${s}</g>`
 };
 if(k=='cat')return two(`<path d="M-33-84Q-37-117-29-119Q-14-112-9-101Z" fill="${c}"/><path d="M-28-93Q-30-109-27-110Q-19-106-16-100Z" fill="${i}"/>`);
 if(k=='rabbit')return two(`<path d="M-24-92C-36-130-30-154-20-153C-9-152-6-122-8-98Z" fill="${c}"/><path d="M-21-100C-27-126-24-143-19-143C-14-142-12-120-13-102Z" fill="${i}"/>`);
 if(k=='dog'||k=='chick'||k=='penguin')return '';
 if(k=='sheep')return two(`<path d="M-30-88Q-52-94-52-84Q-48-73-31-77Z" fill="#E9BFA0"/>`);
 if(k=='pig')return two(`<path d="M-32-90Q-38-114-29-113Q-16-110-11-101Z" fill="${mix(c,'#c04a5a',.18)}"/>`);
 if(k=='frog')return two(`<circle cx="-18" cy="-101" r="12.5" fill="${c}"/>`);
 if(k=='koala')return two(`<path d="${fuzz(-34,-90,15,15,14,3,5)}" fill="${c}"/><circle cx="-34" cy="-89" r="8.5" fill="#F3C6C4"/>`);
 if(k=='hog')return `<path d="${fuzz(0,-79,42,33,17,13,3)}" fill="#7A5540"/>`+two('<circle cx="-27" cy="-96" r="7" fill="#C08B66"/>');
 if(k=='panda')return two('<circle cx="-27" cy="-99" r="12.5" fill="#4B4547"/>');
 if(k=='fox')return two(`<path d="M-34-84Q-41-119-32-121Q-15-114-8-101Z" fill="${c}"/><path d="M-36-104Q-38-119-32-121Q-25-118-20-113Z" fill="#5A3A30"/><path d="M-28-92Q-31-106-28-108Q-20-104-16-99Z" fill="${i}"/>`);
 if(k=='giraffe')return two(`<path d="M-12-100V-120" stroke="${d}" stroke-width="5" stroke-linecap="round"/><circle cx="-12" cy="-122" r="5.5" fill="#7A4B32"/><path d="M-28-92Q-50-108-52-96Q-50-84-31-84Z" fill="${c}"/><path d="M-32-91Q-45-100-46-95Q-44-88-33-87Z" fill="${i}"/>`);
 const R=k=='bear'?13:11;
 return two(`<circle cx="-26" cy="-100" r="${R}" fill="${k=='bear'?c:d}"/><circle cx="-26" cy="-99" r="${R*.58}" fill="${i}"/>`)
}
function piece(col,len,w=36){
 const h=Math.max(5,len),dk=mix(col,'#2b1a20',.24);
 let v='';
 for(let y=3;y<h-1;y+=5)for(let x=-w/2+3;x<w/2-2;x+=6)v+=`M${x} ${y}l2.6 3l2.6-3`;
 return`<path d="M${-w/2} 0H${w/2}V${h}Q${w/4} ${h+2.5} 0 ${h}T${-w/2} ${h}Z" fill="${col}"/><path d="${v}" fill="none" stroke="${dk}" stroke-width="1.1" stroke-linecap="round" opacity=".62"/>`
}
const ACCS={'':'None',hat:'Pom-pom hat',ribbon:'Bow',flower:'Flower',glass:'Glasses',beret:'Beret',muff:'Scarf'};
function ACC(k,y){
 const d=mix(y,'#2a1a20',.25),l=mix(y,'#ffffff',.35);
 if(k=='hat')return`<path d="M-28-95Q-27-126 0-126T28-95Z" fill="${y}" stroke="${d}" stroke-width="1.3"/><path d="M-16-100v-15M-5-101v-20M6-101v-20M17-100v-14" stroke="${d}" stroke-width="1.6" opacity=".6"/><rect x="-32" y="-102" width="64" height="11" rx="5.5" fill="${l}" stroke="${d}" stroke-width="1.3"/><path d="${fuzz(0,-129,8,8,12,2,4)}" fill="${l}" stroke="${d}" stroke-width="1"/>`;
 if(k=='ribbon')return`<g transform="translate(21 -101) rotate(18)"><path d="M0 0L-14-9Q-17 0-14 9ZM0 0L14-9Q17 0 14 9Z" fill="#E4566F" stroke="#A93650" stroke-width="1.3" stroke-linejoin="round"/><circle r="4.2" fill="#F48CA0"/></g>`;
 if(k=='flower')return`<g transform="translate(-20 -102)">${[0,72,144,216,288].map(r=>`<ellipse cy="-6.5" rx="5" ry="6.5" fill="#FFF6EE" stroke="#E3A7A0" stroke-width="1" transform="rotate(${r})"/>`).join('')}<circle r="4.2" fill="#F1B63C"/></g>`;
 if(k=='glass')return'<g fill="#ffffff" fill-opacity=".18" stroke="#6B4430" stroke-width="2.2"><circle cx="-14" cy="-74" r="10"/><circle cx="14" cy="-74" r="10"/><path d="M-4.5-75Q0-78 4.5-75"/></g>';
 if(k=='beret')return`<g transform="rotate(-9 -4 -106)"><path d="M-31-101Q-34-121-2-121T27-101Q-2-95-31-101Z" fill="${y}" stroke="${d}" stroke-width="1.3"/><path d="M-2-121q0-6 4-8" stroke="${d}" stroke-width="3" stroke-linecap="round" fill="none"/></g>`;
 if(k=='muff')return`<path d="M-28-55Q0-45 28-55L29-45Q0-34-29-45Z" fill="${y}" stroke="${d}" stroke-width="1.3"/>`;
 return''
}
const furOf=(k,c)=>{
 if(k=='panda')c='#FBF5EB';
 if(k=='sheep')c=mix(c,'#FFF6E6',.72);
 if(k=='penguin')c=mix(c,'#4A5A78',.8);
 if(k=='frog')c=mix(c,'#93BF66',.8);
 if(k=='pig')c=mix(c,'#F6B3B0',.82);
 if(k=='koala')c=mix(c,'#A3A8B8',.8);
 if(k=='hog')c='#8A6248';
 return c
};
// 작은 그림의 코바늘: 오른손이 바늘을 넣었다 뺐다 한다
const hookS=(pose,y,ln='#5B7F9C')=>`<g transform="translate(${pose=='R'?6:pose=='L'?-5:0} ${pose=='R'?-3:0})"><path d="M31-25L-5-38M-5-38q-6-3-5 3" fill="none" stroke="${ln}" stroke-width="4.6" stroke-linecap="round"/><path d="M31-25L-5-38" fill="none" stroke="#C6DCEA" stroke-width="2" stroke-linecap="round"/><path d="M33-24L21-29" fill="none" stroke="#E58A9A" stroke-width="6" stroke-linecap="round"/><ellipse cx="4" cy="-35" rx="3" ry="5.500" fill="none" stroke="${mix(y,'#3a1a28',.2)}" stroke-width="2.4"/></g><path d="M-21-35Q-14-46 ${pose=='R'?0:-9}-39" fill="none" stroke="${y}" stroke-width="2.200" stroke-linecap="round"/>`;
// 예전 동물 친구들은 모두 꼬물이로 바꿔 보여준다
// 처음 여섯에게만 이어 준다. 뒤에 온 아이(느린이)가 생겨도 예전 동물이 누구로 보이는지는 그대로다
const kk=k=>isD(k)?k:DOOS[(Object.keys(KINDS).indexOf(k)+6)%6][0];
function critter(k,c,{yarn='#AE3A5B',cloth='#4F86A6',acc='',len=12,knit=true,seed=3,pose='',focus=false,paws=true,sz={},hook=false,home=false}={}){
 k=kk(k);
 if(isD(k))return doodle(k,{yarn,len,knit,pose,paws,hook,home});
 const zz=n=>(sz?.[n]||CUTE[k]?.[n]||100)/100,be0=zz('body');
 EZ=zz('ear');
 c=furOf(k,c);
 const lum=parseInt(c.slice(1,3),16),
 dark=lum<110,
 be=mix(c,'#FFF8EA',dark?.5:.6),
 inn='#EE9C92',
 ln=mix(c,'#4a2416',.38),
 cd=mix(cloth,'#1d1a2b',.24),
 cl=mix(cloth,'#ffffff',.3),
 eye='#2A211F';
 const dx=k=='frog'?18:k=='rabbit'?13:14.5,ey=k=='frog'?-101:-74;
 const face={
  fox:`<path d="${fuzz(-21,-64,14,11,13,1.5,seed)}${fuzz(21,-64,14,11,13,1.5,seed+1)}" fill="#FFF5E6"/><ellipse cx="0" cy="-62" rx="12" ry="8" fill="#FFF5E6"/>`,
  panda:`<ellipse cx="-15" cy="-77" rx="9.5" ry="11" fill="#4B4547" transform="rotate(24 -15 -77)"/><ellipse cx="15" cy="-77" rx="9.5" ry="11" fill="#4B4547" transform="rotate(-24 15 -77)"/><ellipse cx="0" cy="-63" rx="13" ry="9" fill="#fff"/>`,
  chick:'',
  sheep:`<ellipse cx="0" cy="-70" rx="25" ry="20" fill="#F6D9BC"/>`,
  penguin:`<path d="M0-88C-10-102-33-92-29-70C-27-54-12-50 0-52C12-50 27-54 29-70C33-92 10-102 0-88Z" fill="#FFF9EF"/>`,
  pig:'',
  frog:`<ellipse cx="0" cy="-60" rx="22" ry="9" fill="${be}"/>`,
  koala:`<ellipse cx="0" cy="-58" rx="14" ry="7" fill="${be}"/>`,
  hog:`<path d="${fuzz(0,-70,27,21,20,1.6,seed)}" fill="#F6DDB9"/>`,
  hamster:`<path d="${fuzz(-20,-62,15,12,14,1.6,seed)}${fuzz(20,-62,15,12,14,1.6,seed+1)}" fill="${be}"/><path d="${fuzz(0,-64,14,11,12,1,seed)}" fill="${be}"/>`,
  cat:`<path d="M-7-103q1 9 2 11M0-105v13M7-103q-1 9-2 11" stroke="${mix(c,'#3b2a20',.4)}" stroke-width="3" stroke-linecap="round"/><ellipse cx="0" cy="-63" rx="15" ry="10" fill="${be}"/>`,
  rabbit:`<ellipse cx="0" cy="-62" rx="14" ry="10" fill="${be}"/>`,
  bear:`<ellipse cx="0" cy="-63" rx="16" ry="12" fill="${be}"/>`,
  giraffe:`<g fill="${mix(c,'#7A4B32',.55)}"><ellipse cx="-25" cy="-90" rx="5" ry="4"/><ellipse cx="24" cy="-92" rx="6" ry="4"/><ellipse cx="2" cy="-97" rx="5" ry="3.5"/></g><ellipse cx="0" cy="-63" rx="19" ry="12" fill="${be}"/>`,
  dog:`<path d="${fuzz(0,-65,17,15,14,1.4,seed)}" fill="${be}"/>`
 }[k];
 const wh=/bear|dog|giraffe|panda|chick|sheep|penguin|pig|frog|koala/.test(k)?'':`<path d="M-22-65l-17-3M-22-61l-16 3M22-65l17-3M22-61l16 3" stroke="${mix(c,'#3b2a20',.45)}" stroke-width="1" stroke-linecap="round" opacity=".7"/>`;
 const tuft=k=='hamster'||k=='dog'||k=='chick'?`<path d="M-9-100Q-12-112-6-116Q-4-109-2-108Q-1-117 5-119Q4-110 6-108Q9-112 13-111Q11-104 10-100Z" fill="${c}"/>`:'';
 const dz=(x,q)=>`<g transform="translate(${x} -92) scale(${EZ}) translate(${-x} 92)">${q}</g>`,
 de=k=='dog'?dz(-27,`<path d="M-26-97C-45-96-46-66-38-58C-30-55-27-72-25-82Z" fill="${mix(c,'#4a2c1c',.35)}"/>`)+dz(27,`<path d="M26-97C45-96 46-66 38-58C30-55 27-72 25-82Z" fill="${mix(c,'#4a2c1c',.35)}"/>`):'';
 const eyeZ=(x,q)=>zz('eye')==1?q:`<g transform="translate(${x} ${ey}) scale(${zz('eye')}) translate(${-x} ${-ey})">${q}</g>`;
 const out=`<g class="breathe">
 <ellipse cx="0" cy="8" rx="46" ry="7" fill="#2b2018" opacity=".18"/>
 <g transform="scale(${be0} 1)"><path d="M-39-14C-42-44-26-56 0-56S42-44 39-14Q38 5 0 6T-39-14Z" fill="${cloth}" stroke="${cd}" stroke-width="1.5"/>
 <path d="${[-34,-26,-18,-10,-2,6,14,22,30].map(x=>`M${x} -6l3 4l3-4M${x} -14l3 4l3-4`).join('')}" fill="none" stroke="${cl}" stroke-width="1.6" stroke-linecap="round" opacity=".75"/>
 <ellipse cx="-21" cy="4" rx="13" ry="7.5" fill="${mix(c,inn,.25)}"/><ellipse cx="21" cy="4" rx="13" ry="7.5" fill="${mix(c,inn,.25)}"/></g>
 <g transform="translate(0 -50) scale(${1.15*zz('head')}) translate(0 50)"><g stroke="${ln}" stroke-width="1.1" stroke-linejoin="round">${ears(k,c,inn)}</g>
 <path d="${k=='sheep'?fuzz(0,-78,37,29,13,9,seed):fuzz(0,-76,37,29,30,2.6,seed+4)}" fill="${c}" stroke="${ln}" stroke-width="1.3"/>${tuft}${de}${face}
 ${dark&&k!='penguin'?`<circle cx="${-dx}" cy="${ey}" r="8" fill="${be}"/><circle cx="${dx}" cy="${ey}" r="8" fill="${be}"/>`:''}
 ${focus&&pose!='b'?[-dx,dx].map(x=>eyeZ(x,`<ellipse cx="${x}" cy="${ey+1.5}" rx="4.8" ry="5.2" fill="${eye}"/><circle cx="${x*.93}" cy="${ey+3.6}" r="1.6" fill="#fff"/>`)).join('')+`<path d="M${-dx-4} ${ey-9.5}q4-1 7 1M${dx+4} ${ey-9.5}q-4-1 -7 1M-2.6 ${ey-9.5}l.8 5M2.8 ${ey-9}v4" stroke="${k=='panda'?'#fff':dark?be:'#4d3731'}" stroke-width="2" stroke-linecap="round" fill="none"/>`:pose=='b'?`<path d="M${-dx-5} ${ey+1}q5-6 10 0M${dx-5} ${ey+1}q5-6 10 0" fill="none" stroke="${k=='panda'?'#fff':eye}" stroke-width="2.6" stroke-linecap="round"/>`:[-dx,dx].map(x=>eyeZ(x,`<ellipse cx="${x}" cy="${ey}" rx="5.2" ry="6.2" fill="${eye}"/><circle cx="${x+1.8}" cy="${ey-2.4}" r="2" fill="#fff"/><circle cx="${x-1.6}" cy="${ey+2.6}" r="1" fill="#fff" opacity=".8"/>`)).join('')}
 <ellipse cx="-25" cy="-64" rx="${6.6*zz('cheek')}" ry="${4.2*zz('cheek')}" fill="#F5817F" opacity=".55"/><ellipse cx="25" cy="-64" rx="${6.6*zz('cheek')}" ry="${4.2*zz('cheek')}" fill="#F5817F" opacity=".55"/>
 ${k=='frog'?'<path d="M-10-66Q0-57 10-66" fill="none" stroke="#4d5a31" stroke-width="2" stroke-linecap="round"/>':k=='pig'?'<ellipse cx="0" cy="-65" rx="10" ry="7" fill="#EE8E94" stroke="#C9666F" stroke-width="1.2"/><ellipse cx="-3.4" cy="-65" rx="1.6" ry="2.4" fill="#A94A55"/><ellipse cx="3.4" cy="-65" rx="1.6" ry="2.4" fill="#A94A55"/>':k=='koala'?'<ellipse cx="0" cy="-68" rx="6.5" ry="9" fill="#4B4650"/><ellipse cx="-2" cy="-72" rx="1.6" ry="2.4" fill="#8a8490"/><path d="M-4-56Q0-53 4-56" fill="none" stroke="#4d3731" stroke-width="1.5" stroke-linecap="round"/>':k=='chick'||k=='penguin'?'<path d="M-8-69Q0-76 8-69Q4-61 0-61T-8-69Z" fill="#EE8A2E"/><path d="M-8-69Q0-66 8-69" fill="none" stroke="#B85F17" stroke-width="1.3"/>':`<path d="M-4-70Q0-73 4-70Q3-66 0-66Q-3-66-4-70Z" fill="${/hamster|rabbit|cat|sheep/.test(k)?'#D77C7C':'#3b2b28'}"/><path d="M0-66v3M-5.5-62Q-2.5-59 0-63Q2.5-59 5.5-62" fill="none" stroke="#4d3731" stroke-width="1.5" stroke-linecap="round"/>`}${wh}
 ${ACC(acc,acc=='hat'||acc=='beret'||acc=='muff'?mix(cloth,'#ffffff',.12):yarn)}</g>
 ${knit?`<g transform="translate(0 -31)">${piece(yarn,len)}</g>
 ${hook?hookS(pose,yarn):`<path d="M-27-24L15-42M27-24L-15-42" stroke="#E9C98E" stroke-width="3.2" stroke-linecap="round"/><circle cx="-27" cy="-24" r="3" fill="#B7793C"/><circle cx="27" cy="-24" r="3" fill="#B7793C"/>`}`:''}
 <g transform="translate(${-(be0-1)*30} ${pose=="L"?-4:0}) rotate(${pose=="L"?3:0})"><path d="M-33-46Q-45-34 -33-23Q-26-20 -21-25L-25-38Z" fill="${cloth}" stroke="${cd}" stroke-width="1.5" stroke-linejoin="round"/>${paws?`<path d="${fuzz(-21,-31,9*zz('paw'),8*zz('paw'),12,1.2,seed+6)}" fill="${c}" stroke="${ln}" stroke-width="1.2"/>`:''}</g><g transform="translate(${(be0-1)*30} ${pose=="R"?-4:0}) rotate(${pose=="R"?-3:0})"><path d="M33-46Q45-34 33-23Q26-20 21-25L25-38Z" fill="${cloth}" stroke="${cd}" stroke-width="1.5" stroke-linejoin="round"/>${paws?`<path d="${fuzz(21,-31,9*zz('paw'),8*zz('paw'),12,1.2,seed+7)}" fill="${c}" stroke="${ln}" stroke-width="1.2"/>`:''}</g></g>`;
 EZ=1;
 return out
}
/* ---------- 크레용 실뭉치 ----------
   앱의 실뭉치는 전부 여기서 나온다: 떨리는 먹선, 납작한 칠, 옅은 빗금, 감긴 줄. 광택·그라데이션 없음.
   반지름 20 짜리를 색마다 한 번 만들어 두고(난수는 색에서만 나온다) 크기만 바꿔 쓴다.
   한 켜 = [길, 색, 선 굵기(0이면 칠)]. path 뿐이라 bake() 도 캔버스도 그대로 그린다 */
const ybM=new Map,
ybLum=c=>(parseInt(c.slice(1,3),16)*3+parseInt(c.slice(3,5),16)*6+parseInt(c.slice(5,7),16))/2550,
ybQ=(a,c,b,n=7)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return[u*u*a[0]+2*u*t*c[0]+t*t*b[0],u*u*a[1]+2*u*t*c[1]+t*t*b[1]]});
// c 실 색, m 섞인 색들, fz 털실, o.s 작게 나오는 자리(빗금과 잔줄을 뺀다), o.w 먹선 굵기, o.i 먹선 색, o.d 감긴 줄 색, o.face 얼굴 자리를 비운다
function yarnL(c,m=[],fz=0,o={}){
 const K=[c,m,fz,o.s,o.w,o.d,o.face,o.i].join();
 let L=ybM.get(K);
 if(L)return L;
 let h=fz?977:31;for(const q of c+m)h=Math.imul(h^q.charCodeAt(0),16777619);
 const r=rnd(h),lum=ybLum(c),w=o.w||(o.s?2.8:2),
 dk=o.d||(lum<.3?mix(c,'#ffffff',.3):mix(c,'#22161a',.28)),lt=lum>.9?mix(c,'#C9A58A',.3):mix(c,'#ffffff',lum<.3?.2:.42),
 // 둘레: 완전한 동그라미가 아니라 조금 찌그러진 손그림. 털실은 올록볼록
 C=fz?Array.from({length:26},(_,i)=>{const t=i/26*6.2832,q=20.1+(i%2?1.05:-.85)*(.5+r()*.9);return[Math.cos(t)*q,Math.sin(t)*q]}):Array.from({length:16},(_,i)=>{const t=i/16*6.2832+.2,q=20*(1+(r()-.5)*.05);return[Math.cos(t)*q,Math.sin(t)*q*.985]}),
 A=crA(C,r,.12,3),F=crA(C,r,.3,2.4).map(([x,y])=>[x+1,y+.7]),
 // 감긴 줄: 끝이 둘레 먹선 밑으로 들어가서 떠 보이지 않는다
 rim=(x,y,k=m.length?o.s?.9:.93:.955)=>{const l=Math.hypot(x,y);return[x/l*20*k,y/l*20*k]},
 S3=o.face?[[rim(-.8,-.52),[-2,-21.5],rim(.66,-.7)],[rim(-.97,-.2),[0,-14.5],rim(.94,-.36)],[rim(-.62,.78),[-.5,11.5],rim(.66,.75)]]:[[rim(-.85,-.2),[-2,-18],rim(.7,-.55)],[rim(-.92,.15),[0,-11],rim(.92,-.1)],[rim(-.75,.5),[2,-2],rim(.9,.3)]],
 Q=S3.map(q=>ybQ(...q)),
 // 반대로 감긴 잔줄 둘: 아래 둘레에서 올라와 위 줄 밑으로 들어간다
 B=o.s?[]:o.face?[ybQ(rim(-.2,.98),[-3,17],Q[2][3],4),ybQ(rim(.3,.95),[5.5,17.5],Q[2][5],4)]:[ybQ(rim(-.3,.95),[-6,3],Q[1][4]),ybQ(rim(.16,.98),[3.5,9],Q[2][5])],
 mw=o.s?4.2:3.4,sw=o.s?2.9:2.1;
 L=[[crD(A,1),mix(c,'#FFFAF0',lum>.9?.3:.55),0],[crD(F,1),c,0]];
 if(!o.s){const H=crHatD(F,r,.8,9);L.push([H[0],lt,.5],[H[1],lt,.8])}
 if(fz&&!o.s){
  // 털: 안쪽에 짧은 선을 흩고, 둘레 밖으로도 몇 가닥 삐져나온다
  let d='',e='',f='';
  for(let i=0;i<34;i++){const t=r()*6.2832,q=Math.sqrt(r())*16.5,a=t+(r()-.5)*2,l=2.2+r()*2.4,v=`M${cr1(Math.cos(t)*q)} ${cr1(Math.sin(t)*q)}l${cr1(Math.cos(a)*l)} ${cr1(Math.sin(a)*l)}`;i%3?d+=v:e+=v}
  for(let i=0;i<11;i++){const t=(i+r()*.7)/11*6.2832,a=t+(r()-.5)*1.2,l=1.2+r()*1.1;f+=`M${cr1(Math.cos(t)*20.3)} ${cr1(Math.sin(t)*20.3)}l${cr1(Math.cos(a)*l)} ${cr1(Math.sin(a)*l)}`}
  L.push([d,lt,1.1],[e,dk,1],[f,mix(c,o.i||CRI,.5),1])
 }
 const ink=(p,z,g,k,a)=>{const[d,e]=crInkD(p,z,g,r,a,z?1.8:2.3);L.push([d,k,g*.8],[e,k,0])};
 B.forEach((p,i)=>ink(p,false,sw,m.length?m[(i+1)%m.length]:lt,.18));
 Q.forEach((p,i)=>ink(p,false,m.length?mw:sw,m.length?m[i%m.length]:dk,.22));
 ink(C,true,w,o.i||CRI,fz?.25:.35);
 ybM.set(K,L);
 if(ybM.size>160)ybM.delete(ybM.keys().next().value);
 return L
}
const yarnSvg=L=>L.map(([d,c,w])=>d&&(w?`<path d="${d}" fill="none" stroke="${c}" stroke-width="${f1(w)}"/>`:`<path d="${d}" fill="${c}" stroke="none"/>`)).join(''),
// 캔버스에: (x,y) 가운데, 반지름 R
ybP=new WeakMap,
yarnCv=(x,L,X,Y,R)=>{let P=ybP.get(L);if(!P)ybP.set(L,P=L.map(([d,c,w])=>[new Path2D(d),c,w]));x.save();x.translate(X,Y);x.scale(R/20,R/20);crPut(x,P);x.restore()};
function ball(c,r=14,m=[],o){
 return`<g data-cr="1" transform="scale(${(r/20).toFixed(3)})" fill="none" stroke-linecap="round" stroke-linejoin="round">${yarnSvg(yarnL(c,m,0,o))}</g>`
}
const WALLS={'살구':'#F3D3B8','크림':'#F3E6CB','세이지':'#C3D2B8','저녁 파랑':'#A9BACB'};
function sky(h,w){
 const n=h<6||h>=20,dusk=h>=17&&h<20,dawn=h>=6&&h<8;
 let a=n?'#1F2B45':dusk?'#E08F6B':dawn?'#F0C9A8':'#A9D2E0',b=n?'#3B4A69':dusk?'#F3CC95':dawn?'#C6DEE3':'#DDF0EC';
 if(w!='clear'&&w!='few'&&!n){a='#8FA3AC';b='#C2CDCE'}
 let s=`<linearGradient id="sk" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`,x='';
 if(w=='clear')x=n?`<circle cx="99" cy="70" r="11" fill="#F7EBC4"/><circle cx="104" cy="67" r="10" fill="${a}"/>${[[45,66],[62,84],[80,60],[52,102],[112,96]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="1.3" fill="#fff"/>`).join('')}`:`<circle cx="98" cy="${dusk?112:72}" r="11" fill="#FFE9A8"/><path d="M44 84q4-9 12-6q6-8 13 0q9-1 9 6Z" fill="#fff" opacity=".85"/>`;
 let f='';
 const r=rnd(5);
 if(w=='rain'){
  for(let i=0;i<34;i++){const x=34+r()*100,y=24+r()*130;f+=`M${x} ${y}l-2 8`}
  x=`<g class="rain"><path d="${f}" stroke="#E6F1F4" stroke-width="1.3" opacity=".75"/></g>`
 }
 if(w=='snow'){for(let i=0;i<30;i++)f+=`<circle cx="${34+r()*95}" cy="${10+r()*140}" r="${1+r()*1.4}"/>`;x=`<g class="snow" fill="#fff">${f}</g>`}
 return{s,x,n}
}
// 같이 있기: 나는 가운데 앞, 친구는 여섯까지. 0·1 양옆 앞, 2·3 그 뒤, 4·5 내 머리 위 뒤쪽(여섯 자리일 때는 둘로 나뉜다). y는 담요 끝선(E)에서 잰 거리
// 단추 아래(G.T)부터 담요까지 남은 높이에 맞춰 크기가 정해진다. 아주 낮은 화면은 한 줄로 앉고 뒤쪽 자리는 없다
const tgV=()=>G.E-G.T,tgLow=()=>tgV()<135,tgF=()=>Math.max(.6,Math.min(1.34,tgV()/176));
function tgAt(i){
 const g=i%2?1:-1;
 if(tgLow()){
  const m=tgMe().z,z=Math.min(.62,(tgV()-2)/126),a=66*m+56*z,b=188-62*z;
  return{x:196+g*(i<2?b:Math.min(a,b-92*z)),y:i<2?-1:-5,z,r:0}
 }
 const f=tgF();
 return i>3?{x:196+(tgN()>5?(i-4.5)*76*f:0),y:-107*f-4,z:(tgN()>5?.46:.5)*f,r:0}:i<2?{x:196+g*(192-61*Math.min(.8,.7*f)),y:-1,z:Math.min(.8,.7*f),r:g*-1.5}:{x:196+g*(56+27*f),y:-75*f,z:.54*f,r:0}
}
// 내 키(그림 속 높이)가 작은 아이일수록 조금 크게 앉는다
const tgH=()=>{const P=dPic(S.me.kind);return P?{deol:128,doto:163,somae:112,namu:163,dochi:152,jatu:118,neurin:133}[P.f.slice(2)]:150},
tgMe=()=>({x:196,y:-6,z:tgLow()?Math.max(.42,Math.min(.62,(tgV()-4)/tgH())):Math.min(.78,94/tgH())*tgF(),r:0});
function nest({room,hour,stash,frames,E,h,sy=E-268,gy=0}){
 const k=sky(hour,room.sky),nt=k.n,eve=hour>=17&&!nt,base=WALLS[room.wall]||WALLS['살구'];
 const top=nt?'#332D57':eve?'#D98E86':mix(base,'#FFFFFF',.25),
 bot=nt?'#8A5C78':eve?'#F6C79C':base,
 wn=nt?'#7A5C86':eve?'#F9DDC4':'#FFF8EC',
 W=nt?'#6B4660':'#B98258',
 r=rnd(9),
 t=E-352;
 const wt=room.sky,dry=wt=='clear'||wt=='few';
 let fall='';
 if(calm.matches&&/rain|snow|storm/.test(wt))for(let i=0;i<34;i++){
  const x=(122+r()*146).toFixed(0),y=(t+24+r()*130).toFixed(0);
  fall+=room.sky=='snow'?`<circle cx="${x}" cy="${y}" r="${(1+r()*1.8).toFixed(1)}" fill="#fff"/>`:`<path d="M${x} ${y}l-2 9" stroke="#fff" stroke-width="1.4" opacity=".7"/>`
 }
 let bulbs='',pts=Array.from({length:14},(_,i)=>[6+i*29.2,64+Math.sin(i/13*Math.PI*2+.4)*9+Math.sin(i/13*Math.PI)*16]);
 if(room.garland)bulbs=`<path d="M-10 58Q100 104 200 84T400 60" stroke="${nt?'#C9A6B8':'#B07A62'}" stroke-width="1.5" fill="none"/>`+Array.from({length:14},(_,i)=>{
  const u=i/13,x=-10+410*u,y=u<.51?58+(1-(1-u/.512)**2)*28-(u/.512)**2*2:84-((u-.512)/.488)*24+Math.sin((u-.512)/.488*Math.PI)*-4;
  return`${nt||eve?`<circle cx="${x.toFixed(0)}" cy="${(y+6).toFixed(0)}" r="19" fill="url(#gl)"/>`:''}<circle cx="${x.toFixed(0)}" cy="${(y+6).toFixed(0)}" r="5" fill="${['#FFE39A','#F9BFA8','#FFF4CC','#F5B5BE'][i%4]}"/>`
 }).join('');
 const sh=stash.length?stash:['#E59AA0','#F0C878','#A9C09A'];
 return`<svg viewBox="0 0 390 ${h}"><defs>${k.s}<linearGradient id="wl" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient><radialGradient id="gl"><stop stop-color="#FFDF9C" stop-opacity=".8"/><stop offset="1" stop-color="#FFDF9C" stop-opacity="0"/></radialGradient></defs><rect width="390" height="${h}" fill="url(#wl)"/>
 ${nt?'':`<path d="${Array.from({length:14},(_,i)=>`M${14+i*28} 0V${E+20}`).join('')}" stroke="${mix(bot,'#8a4a3a',.14)}" stroke-width="1.4" opacity=".35"/>`}
 <path d="M105 ${t+158}V${t+80}Q105 ${t} 195 ${t}T285 ${t+80}V${t+158}Z" fill="${wn}"/><path data-bb="115 ${t+10} 160 148" d="M115 ${t+158}V${t+82}Q115 ${t+10} 195 ${t+10}T275 ${t+82}V${t+158}Z" fill="url(#sk)"/>
 ${!dry?'':nt?`<circle cx="228" cy="${t+54}" r="15" fill="#FFF0C2"/>${[[140,60],[158,92],[180,48],[206,104],[248,96],[134,112]].map(q=>`<circle cx="${q[0]}" cy="${t+q[1]}" r="1.5" fill="#FFF4D0"/>`).join('')}`:`<circle cx="230" cy="${t+(eve?96:52)}" r="15" fill="#FFF0B8"/><path d="M132 ${t+82}q5-11 15-7q8-10 17 0q11-1 11 7Z" fill="#fff" opacity=".9"/>`}${dry&&wt!='few'?'':(wt=='few'?[[206,74,1.2],[150,60,1.1]]:[[140,62,1.4],[190,46,1.7],[232,74,1.4],[168,86,1.5],[136,94,1.25]]).map(([x,y,z],i)=>`<path transform="translate(${x} ${t+y}) scale(${z})" d="M-14 8q4-11 13-7q8-10 17 0q11-1 11 7Z" fill="${nt?['#5E6B8C','#6C7A9C'][i%2]:wt=='few'?'#fff':['#D9E1E3','#EDF1F1'][i%2]}" opacity=".95"/>`).join('')}<path d="M115 ${t+158}V${t+136}Q150 ${t+112} 195 ${t+132}T275 ${t+126}V${t+158}Z" fill="${nt?'#3A4668':eve?'#B98A76':'#A9C28E'}"/>${wt=='snow'?`<path d="M115 ${t+158}V${t+140}Q150 ${t+116} 195 ${t+136}T275 ${t+130}V${t+158}Z" fill="${nt?'#C9D2EA':'#fff'}"/>`:''}${[[146,136,.3,'#F09A9F'],[244,138,.24,'#8FBAD6']].map(([x,y,z,c])=>`<g transform="translate(${x} ${t+y}) scale(${z})">${hutS(c,nt||eve).replace(/<\/?svg[^>]*>/g,'')}</g>`).join('')/*hutIn*/}${wt=='fog'?`<path d="M115 ${t+158}V${t+60}H275V${t+158}Z" fill="${nt?'#8C97B5':'#fff'}" opacity=".55"/>`:''}${fall}
 <path d="M195 ${t+8}V${t+158}M112 ${t+88}H278" stroke="${wn}" stroke-width="6"/><rect x="92" y="${t+154}" width="206" height="12" rx="6" fill="${nt?'#9A7AA0':'#FFF8EC'}"/>
 <rect x="10" y="${sy}" width="78" height="6" rx="3" fill="${W}"/>${sh.slice(0,8).map((c,i)=>`<g transform="translate(${i<5?18+i*15.5:26+(i-5)*15.5} ${i<5?sy-8:sy-20})">${ball(c,8,[],{s:1})}</g>`).join('')}
 <g transform="translate(0 ${gy})">${bulbs}</g><circle cx="195" cy="${E-60}" r="230" fill="url(#gl)" opacity="${nt?.38:.35}"/></svg>`
}
const pawOf=(k,c,s)=>{
 if(isD(k)){const m=picM(k);return`<svg viewBox="-15 -13 30 26"><g transform="${m?`scale(${m[2]}) `:''}translate(-21 31)">${dHand(1,m?m[1]:dFill(k))}</g></svg>`}
 const f=furOf(k,c);
 return`<svg viewBox="-15 -13 30 26"><path d="${fuzz(0,0,11.5,9.5,12,1.6,s)}" fill="${f}" stroke="${mix(f,'#4a2416',.4)}" stroke-width="1.3"/></svg>`
};
// 한 마리를 세 자세(왼손, 오른손, 웃는 눈)로 나란히
const BOX=[-66,-168,132,194];
const sheet6=(k,c,o)=>`<svg viewBox="0 0 ${BOX[2]*6} ${BOX[3]}">${['L','R','b','U','TL','TR'].map((q,i)=>`<svg x="${BOX[2]*i}" width="${BOX[2]}" height="${BOX[3]}" viewBox="${BOX.join(' ')}">${critter(k,c,{...o,pose:q})}</svg>`).join('')}</svg>`;
const sheetOf=(k,c,o)=>`<svg viewBox="0 0 ${BOX[2]*3} ${BOX[3]}">${['L','R','b'].map((q,i)=>`<svg x="${BOX[2]*i}" width="${BOX[2]}" height="${BOX[3]}" viewBox="${BOX.join(' ')}">${critter(k,c,{...o,pose:q})}</svg>`).join('')}</svg>`;
