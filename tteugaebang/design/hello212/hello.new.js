// 여는 화면도 캔버스에 그린다 (다크 모드 브라우저가 색을 어둡게 바꾸지 못하게)
// 그림 한 장(글자 없음) + 글자 그림 두 장(윗줄, 이름: 흰색·투명)을 따로 얹는다
(function(){
 var again=0;
 try{again=sessionStorage.getItem('tteu-hi');sessionStorage.setItem('tteu-hi',1)}catch(e){}if(again&&!window.HELLO_DEMO){window.helloOff=1;document.getElementById('splash').remove();return}
 // G: 그림마다 다른 값. 좌표는 전부 그림(1080×2000) 기준
 var G=window.HELLO_CFG||{img:'hello2.jpg',bg:'#C9DFA6',split:2000,bob:[1120,1380],ink:'#4A6B35',sub:[540,1632,720,84],ttl:[540,1800,820,236]},
 c=document.querySelector('#splash canvas'),x=c.getContext('2d'),i=new Image(),W=innerWidth,H=innerHeight,d=Math.min(3,devicePixelRatio||1),
 calm=window.HELLO_STILL||matchMedia('(prefers-reduced-motion:reduce)').matches,T=[];
 c.width=W*d;
 c.height=H*d;
 x.fillStyle=G.bg;
 x.fillRect(0,0,c.width,c.height);
 // 글자: 흰 글자 그림에 색을 입혀 둔다
 [['s',G.sub],['t',G.ttl]].forEach(function(q){
  var m=new Image();
  m.onload=function(){
   var k=document.createElement('canvas'),g=k.getContext('2d');
   k.width=m.width;k.height=m.height;
   g.fillStyle=G.ink;g.fillRect(0,0,k.width,k.height);
   g.globalCompositeOperation='destination-in';g.drawImage(m,0,0);
   T.push([k,q[1]])
  };
  m.src='hello-'+q[0]+'.'+LANG+'.png?v=1'
 });
 i.onload=function f(){
  if(window.helloOff)return;
  window.helloAt=window.helloAt||performance.now();
  var w=Math.min(W,480,H*i.width/i.height)*d,
  k=w/i.width,
  X=(c.width-w)/2,
  Y=Math.round((c.height-i.height*k)/2),
  b=calm?0:Math.round(Math.sin(performance.now()/260)*3*d),
  a=Math.round(Y+G.bob[0]*k),e=Math.round(Y+G.bob[1]*k),z=Math.round(Y+i.height*k);
  // 바탕: 그림의 모서리 색을 그대로 늘려 칠한다 (JPG 색과 어긋나지 않는다). split 아래는 땅 색
  x.drawImage(i,0,0,1,1,0,0,c.width,c.height);
  if(G.split<i.height)x.drawImage(i,0,i.height-1,1,1,0,Math.round(Y+G.split*k),c.width,c.height);
  // 위는 둥실, 가운데(bob 구간)는 그만큼 늘었다 줄었다, 아래는 가만히 → 어디에도 이음매가 없다
  x.drawImage(i,0,G.bob[1],i.width,i.height-G.bob[1],X,e,w,z-e);
  x.drawImage(i,0,G.bob[0],i.width,G.bob[1]-G.bob[0],X,a+b,w,e-a-b);
  x.drawImage(i,0,0,i.width,G.bob[0],X,Y+b,w,a-Y);
  // 글자는 그림 위에 따로, 움직이지 않게
  T.forEach(function(q){
   var m=q[0],r=q[1],s=Math.min(r[2]/m.width,r[3]/m.height)*k;
   x.drawImage(m,X+r[0]*k-m.width*s/2,Y+r[1]*k-m.height*s/2,m.width*s,m.height*s)
  });
  requestAnimationFrame(f)
 };
 i.src=G.img+'?v=1'
})();
