// 여는 화면도 캔버스에 그린다 (다크 모드 브라우저가 색을 어둡게 바꾸지 못하게)
(function(){
 var again=0;
 try{again=sessionStorage.getItem('tteu-hi');sessionStorage.setItem('tteu-hi',1)}catch(e){}if(again){window.helloOff=1;document.getElementById('splash').remove();return}
 var c=document.querySelector('#splash canvas'),x=c.getContext('2d'),i=new Image(),W=innerWidth,H=innerHeight,d=Math.min(3,devicePixelRatio||1);
 c.width=W*d;
 c.height=H*d;
 x.fillStyle='#C9DFA6';
 x.fillRect(0,0,c.width,c.height);
 i.onload=function f(){
  if(window.helloOff)return;
  window.helloAt=window.helloAt||performance.now();
  var w=Math.min(W,460,H*.92*i.width/i.height)*d,
  k=w/i.width,
  X=(c.width-w)/2,
  Y=(c.height-i.height*k)/2-H*.02*d,
  b=matchMedia('(prefers-reduced-motion:reduce)').matches?0:Math.sin(performance.now()/260)*3*d;
  x.fillRect(0,0,c.width,c.height);
  x.drawImage(i,0,0,i.width,1100,X,Y+b,w,1100*k);
  x.drawImage(i,0,1104,i.width,i.height-1104,X,Y+1104*k,w,(i.height-1104)*k);
  requestAnimationFrame(f)
 };
 i.src=LANG=='ko'?'hello.jpg?v=66':'hello.'+LANG+'.jpg?v=67'
})();
