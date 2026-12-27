'use strict';
/* ---------- 지금 접속한 사람들: 몇 명인지 세고, 숲을 걷는 모습을 서로 본다 ---------- */
const LV={ws:null,n:0,m:new Map(),id:'',t:0,wait:0,px:null,sy:0};
const lvUrl=()=>location.origin.replace(/^http/,'ws')+API+'live';
function lvOpen(){if(LV.ws||document.hidden||!navigator.onLine||Date.now()<LV.t)return;let w;try{w=new WebSocket(lvUrl())}catch(e){return}LV.ws=w;LV.t=Date.now()+(LV.wait=Math.min(9e4,(LV.wait||3000)*2));
 w.onopen=()=>{LV.wait=0;LV.px=null;LV.sy=0;lvHi()};w.onmessage=e=>{if(LV.ws==w)lvGet(e.data)};w.onclose=w.onerror=()=>{if(LV.ws!=w)return;LV.ws=null;LV.n=0;LV.m.clear();lvShow()}}
const lvSend=o=>{if(LV.ws?.readyState==1)LV.ws.send(JSON.stringify(o))},lvHi=()=>{LV.hi=S.town?.id||'';LV.ok=0;lvSend({k:S.town&&S.fk?S.fk:''})};
function lvGet(s){let d;if(s=='pong')return;try{d=JSON.parse(s)}catch(e){return}if(d.me!=null){LV.ok=d.me==(S.town?.id||'');LV.px=null;LV.sy=0}if(d.n!=null){LV.n=d.n;lvShow()}if(d.l){const on=new Set(d.l.map(q=>q[0]));for(const i of LV.m.keys())if(!on.has(i))LV.m.delete(i);d.l.forEach(lvPut)}if(d.p)lvPut(d.p);if(d.b)LV.m.delete(d.b);if(d.u){const f=d.f,w=T.woods.get(f),o=LV.m.get(d.u);if(w)w.at=0;T.ask[f]=0;if(o)api('house?id='+d.u).then(h=>o.h=h,()=>{})}if(d.c&&tab=='town'){clearTimeout(LV.ct);LV.ct=setTimeout(()=>{T.campsT=0;campsGet();if(T.camp!=null)campPing()},250+Math.random()*500)}}
function lvPut([i,x,y]){if(i==S.town?.id)return;let o=LV.m.get(i);if(!o){o={i,x,y,h:null,at:Date.now()};LV.m.set(i,o);api('house?id='+i).then(h=>o.h=h,()=>{})}else if(Date.now()-o.at>60000){o.at=Date.now();api('house?id='+i).then(h=>o.h=h,()=>{})}o.tx=x;o.ty=y;const d=Math.hypot(x-o.x,y-o.y);if(d>420){o.x=x;o.y=y}o.sp=Math.max(120,d/.42)}
const lvSay=()=>LV.n?`<i></i>지금 ${LV.n}명`:'';
function lvShow(){for(const e of document.querySelectorAll('.lvn')){e.innerHTML=lvSay();e.hidden=!LV.n}}
// 걸으면 0.4초마다 내 자리를 알린다. 가만히 있으면 보내지 않는다
setInterval(()=>{if(document.hidden||typeof tab=='undefined')return;if(!LV.ws)return lvOpen();if(LV.ws.readyState!=1)return;if(LV.hi!=(S.town?.id||''))lvHi();const n=Date.now();if(n-(LV.pg||0)>45000){LV.pg=n;LV.ws.send('ping')}if(!LV.ok)return;
 const on=tab=='town'&&T.camp==null&&T.me&&S.town&&!S.opt.hid;if(!on){if(LV.px){LV.px=null;lvSend({p:0})}if(tab=='town'&&T.me&&n-LV.sy>9000){LV.sy=n;lvSend({s:[Math.round(T.me.x),Math.round(T.me.y)]})}return}
 const p=[Math.round(T.me.x),Math.round(T.me.y)],s=n-LV.sy>9000;if(LV.px&&!s&&Math.hypot(p[0]-LV.px[0],p[1]-LV.px[1])<5)return;LV.px=p;const o={p};if(s){LV.sy=n;o.s=p}lvSend(o)},400);
document.addEventListener('visibilitychange',()=>{if(document.hidden){const w=LV.ws;LV.ws=null;LV.m.clear();try{w?.close()}catch(e){}}else{LV.t=0;lvOpen()}});
// 숲 그림에 다른 사람들을 세운다
function lvDraw(x,I,lab,see,t,dt,now){for(const o of LV.m.values()){const dx=o.tx-o.x,dy=o.ty-o.y,d=Math.hypot(dx,dy),w=d>1.5;if(w){const q=Math.min(1,o.sp*dt/d);o.x+=dx*q;o.y+=dy*q;o.w=now}const h=o.h,wk=now-(o.w||-1e9)<140;if(!h||!see(o.x,o.y,60,110))continue;
 I.push([o.y,()=>{const a=art('me'+h.k+h.c+h.cl+h.ac,()=>folkS(h,false),BOX[2]*3*.5,BOX[3]*.5),j=wk&&t?Math.abs(Math.sin(now/95+1))*8:0;x.fillStyle='#4d3a4a44';x.beginPath();x.ellipse(o.x,o.y+1,24-j*.6,7,0,0,7);x.fill();if(!a)return;const b=a.width/3;x.save();x.translate(o.x,o.y-j);x.rotate(wk&&t?Math.sin(now/95+1)*.09:0);x.drawImage(a,((t+o.i.charCodeAt(0))*.31)%1<.05?b*2:0,0,b,a.height,BOX[0]*.5,BOX[1]*.5,BOX[2]*.5,BOX[3]*.5);x.restore()}]);lab.push([h.n,o.x,o.y+17,12.5,'#FFFAF5'])}}
WA.lvHid=()=>{S.opt.hid=S.opt.hid?0:1;save();document.querySelector('.lvh')?.setAttribute('aria-pressed',!S.opt.hid)};
