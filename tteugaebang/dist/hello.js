// 여는 화면도 캔버스에 그린다 (다크 모드 브라우저가 색을 어둡게 바꾸지 못하게)
// 배경 한 장(풍경만, 글자·아이 없음) + 아이 일곱(켤 때마다 한 명이 가운데 크게, 나머지 여섯은 길 따라 작게) + 글자 그림 두 장
// 글자 빛깔: 윗줄(모여봐요)은 숲빛으로 차분하게, 아랫줄 이름(뜨숲)만 다른 빛깔에 테두리를 둘러 이름으로 꽂히게 한다
// LOOK: 1 로즈 글자+크림 테두리, 2 거기에 도토리빛 그림자, 3 크림 글자+로즈 테두리, 0 한 빛깔(예전). [글자, 테두리, 그림자]
(function(){
 var again=0;
 try{again=sessionStorage.getItem('tteu-hi');sessionStorage.setItem('tteu-hi',1)}catch(e){}if(again&&!window.HELLO_DEMO){window.helloOff=1;document.getElementById('splash').remove();return}
 // G: 좌표는 전부 배경 그림(1080×2000) 기준.
 // kids: [가운데용 그림, 작은 자리용 그림(절반 크기), 발 기준점 x, y(가운데용 그림 px), 그 아이만의 배율]
 // hero: 가운데 발 자리와 배율.  spots: 작은 자리 [발 x, 발 y, 배율, 좌우 뒤집기] — 주인공 옆에서 길 따라 마을까지
 var G=window.HELLO_CFG||{img:'hello-bg.jpg',bg:'#C9DFA6',split:2000,ink:'#4A6B35',sub:[540,1632,720,84],ttl:[540,1800,820,236],
  kids:[['hello-h1.png','hello-k1.png',260,520,1],['hello-h2.png','hello-k2.png',260,520,1],['hello-h3.png','hello-k3.png',260,520,1],
        ['hello-h4.png','hello-k4.png',260,520,1],['hello-h5.png','hello-k5.png',260,520,1.08],['hello-h6.png','hello-k6.png',260,520,1],
        ['hello-h7.png','hello-k7.png',306,520,1]],
  hero:[520,1400,.78],
  spots:[[185,1400,.4,1],[812,1335,.355,0],[910,985,.31,0],[440,846,.265,1],[412,590,.22,1],[150,1110,.33,0]]},
 LOOK=window.HELLO_LOOK>=0?window.HELLO_LOOK:1,NAME=[[G.ink,0,0],['#C24D6B','#FFF6E8',0],['#C24D6B','#FFF6E8','#F6DE9E'],['#FFF6E8','#C24D6B',0]][LOOK]||[G.ink,0,0],
 c=document.querySelector('#splash canvas'),x=c.getContext('2d'),i=new Image(),W=innerWidth,H=innerHeight,d=Math.min(3,devicePixelRatio||1),
 T=[],K=G.kids||[],n=K.length,last=-1,pick=0,D=[];
 // 지난번과 다른 아이를 가운데로. 저장이 막혀 있어도(사생활 보호 모드 등) 그냥 아무나 고른다
 if(n){
  try{last=parseInt(localStorage.getItem('tteu-hero'),10)}catch(e){}
  if(!(last>=0&&last<n))last=-1;
  pick=last<0||n<2?Math.floor(Math.random()*n):(last+1+Math.floor(Math.random()*(n-1)))%n;
  // 느린이가 온 뒤 처음 켜는 날 한 번은 느린이가 가운데서 인사한다(전부터 쓰던 사람만. 처음 온 사람은 아무나)
  try{if(n>6&&!localStorage.getItem('tteu-n7')){localStorage.setItem('tteu-n7',1);if(last>=0)pick=6}}catch(e){}
  if(window.HELLO_HERO>=0)pick=window.HELLO_HERO%n;
  try{localStorage.setItem('tteu-hero',pick)}catch(e){}
  window.helloHero=pick;
  // 그릴 것: [그림, 발 x, 발 y, 배경 px 배율, 뒤집기, 그림 속 발 x, y]. 늦게 오거나 못 읽은 그림은 건너뛰고 나머지만 그린다
  var s=0;
  K.forEach(function(q,j){
   var m=new Image(),big=j==pick,p=big?G.hero:G.spots[s++];
   if(!p)return;
   m.src=q[big?0:1]+'?v=1';
   D.push([m,p[0],p[1],p[2]*q[4]*(big?1:2),big?0:p[3],q[2]/(big?1:2),q[3]/(big?1:2),p[2]*q[4]])
  });
  D.sort(function(a,b){return a[2]-b[2]})   // 먼 아이부터
 }
 c.width=W*d;
 c.height=H*d;
 x.fillStyle=G.bg;
 x.fillRect(0,0,c.width,c.height);
 // 글자: 흰 글자 그림에 색을 입혀 둔다
 [['s',G.sub],['t',G.ttl]].forEach(function(q){
  var m=new Image();
  m.onload=function(){
   var ink=function(col){
    var k=document.createElement('canvas'),g=k.getContext('2d');
    k.width=m.width;k.height=m.height;
    g.fillStyle=col;g.fillRect(0,0,k.width,k.height);
    g.globalCompositeOperation='destination-in';g.drawImage(m,0,0);
    return k
   },L=q[0]=='t'?NAME:[G.ink,0,0],k=ink(L[0]),P=0;
   if(L[1]){
    // 테두리: 같은 글자를 둘레로 조금씩 어긋나게 찍는다(손으로 두른 것처럼 굵기가 살짝 출렁인다). 굵기는 화면에 놓일 크기에 맞춘다
    var R=11/Math.min(q[1][2]/m.width,q[1][3]/m.height),rim=ink(L[1]),o=document.createElement('canvas'),g=o.getContext('2d'),a,u;
    P=Math.ceil(R*2.3);
    o.width=m.width+P*2;o.height=m.height+P*2;
    if(L[2]){var sh=ink(L[2]);for(a=0;a<28;a++){u=R*1.12;g.drawImage(sh,P+Math.cos(a*.2244)*u+R*.25,P+Math.sin(a*.2244)*u+R*.95)}}
    for(a=0;a<28;a++){u=R*(1+.13*Math.sin(a*1.9));g.drawImage(rim,P+Math.cos(a*.2244)*u,P+Math.sin(a*.2244)*u)}
    g.drawImage(rim,P,P);
    g.drawImage(k,P,P);
    k=o
   }
   T.push([k,q[1],P,m.width,m.height])
  };
  m.src='hello-'+q[0]+'.'+LANG+'.png?v=1'
 });
 i.onload=function f(){
  if(window.helloOff)return;
  window.helloAt=window.helloAt||performance.now();
  var w=Math.min(W,480,H*i.width/i.height)*d,
  k=w/i.width,
  X=(c.width-w)/2,
  Y=Math.round((c.height-i.height*k)/2);
  // 바탕: 그림의 모서리 색을 그대로 늘려 칠한다 (JPG 색과 어긋나지 않는다). split 아래는 땅 색
  x.drawImage(i,0,0,1,1,0,0,c.width,c.height);
  if(G.split<i.height)x.drawImage(i,0,i.height-1,1,1,0,Math.round(Y+G.split*k),c.width,c.height);
  x.drawImage(i,X,Y,w,i.height*k);
  // 아이들: 발 기준점으로 놓는다(그림마다 캔버스 크기가 달라도 된다). 가만히 있다 — 편물이 길과 이어져 있어서
  D.forEach(function(q){
   var m=q[0];
   if(!(m.complete&&m.naturalWidth))return;
   x.fillStyle='rgba(77,90,58,.2)';
   x.beginPath();x.ellipse(X+(q[1]+5*q[7])*k,Y+(q[2]+4*q[7])*k,190*q[7]*k,30*q[7]*k,0,0,7);x.fill();
   x.save();
   x.translate(X+q[1]*k,Y+q[2]*k);
   x.scale((q[4]?-1:1)*q[3]*k,q[3]*k);
   x.drawImage(m,-q[5],-q[6]);
   x.restore()
  });
  // 글자는 그림 위에 따로
  T.forEach(function(q){
   var m=q[0],r=q[1],s=Math.min(r[2]/q[3],r[3]/q[4])*k;
   x.drawImage(m,X+r[0]*k-m.width*s/2,Y+r[1]*k-m.height*s/2,m.width*s,m.height*s)
  });
  requestAnimationFrame(f)
 };
 i.src=G.img+'?v=1'
})();
