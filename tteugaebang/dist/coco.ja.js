/* ---------- 코코: 마을을 굴러다니는 안내 실뭉치 (사람 아님, 준비해 둔 답만 한다) ---------- */
// 폰마다 한 명씩 따로 나온다. 서버로 보내는 것은 없다
const CO={x:0,y:0,on:0,path:[],sp:80,next:0,dir:1,tr:[],say:'',st:0,q:[],gap:0,key:'',was:[],tour:null,log:[]};
/* 코코: 노란 실뭉치 몸, 머리 고리, 웃는 눈과 볼. z 는 눈 감은 얼굴 */
const coM=[];
function coS(z=0){
 return coM[z]||=(()=>{
  const r=rnd(220+z),Y='#F5CB6B',I=(p,w,c,a=.2)=>crInk(p,false,w,c,r,a,1.3),
  // 고리: 몸 안쪽에서 시작해서 한 바퀴 감기고 제 줄 위에서 끝난다
  lp=[[.5,-39],[-.5,-45],[-3,-50],[-3.6,-55],[0,-58.9],[5,-58.6],[7.7,-54.5],[5.6,-50],[1,-48.5],[-2.6,-50.6]],
  ck=u=>crInk([-3.6,-2.1,-.8,.6,1.8,3,3.9].map((v,i)=>[u*13.6+v,-15.2+(i%2?-1.8:1.6)+(r()-.5)*.6]).flatMap((v,i)=>i&&i<6?[v,v]:[v]),false,1.5,'#FF93A4',r,.1,1),
  eye=z?[-1,1].map(u=>I([[u*8-3.2,-19.8],[u*8,-17.6],[u*8+3.2,-19.8]],2,CRI,.1)).join(''):[-1,1].map(u=>`<path d="${crEl(u*8,-20,2.9,3.4,r)}" fill="${CRI}" stroke="none"/>`).join('');
  return`<svg viewBox="-32 -62 64 70"><g data-cr="1" fill="none" stroke-linecap="round" stroke-linejoin="round">${I(lp,4.3,CRI)}${I(lp,2.1,Y,.1)}<g transform="translate(0 -21) scale(1.1)">${yarnSvg(yarnL(Y,[],0,{d:'#D79A2E',face:1,w:1.75}))}</g>${ck(-1)}${ck(1)}${eye}${I([[-3,-16.4],[-1.2,-14.2],[1.2,-14.2],[3,-16.4]],1.8,CRI,.08)}</g></svg>`
 })()
}
const coOn=()=>S.opt.co!==false;
function coSay(...l){CO.q=l.filter(Boolean);CO.say=CO.q.shift()||'';CO.st=performance.now();CO.gap=CO.st}
const coLen=s=>2200+s.length*95;
// 다닐 수 있는 자리: 집과 물을 피하고, 모임터 한가운데로는 들어가지 않는다
function coFree(x,y){
 if(x<20||y<rowLo()*CH+40||x>COLS*CW-20||y>(rowHi()+1)*CH-20||blocked(x,y))return false;
 const f=cellAt(x,y),c=cell(f),w=T.woods.get(f);
 if(f<0)return Math.hypot((x-TX)/1.3,y-TY)>70&&!(Math.abs(x-TX)<170&&y<TY&&y>90)&&!PKB.some(b=>Math.abs(x-b.x)<100&&y>b.y-160&&y<b.y+34);
 if(lotsOf(f).some(([a,b],i)=>w?.m.has(i)&&Math.abs(x-c.x-a)<84&&y-c.y>b-150&&y-c.y<b+24||Math.abs(x-c.x-a)<72&&y-c.y>b-66&&y-c.y<b+58))return false;
 if(Math.abs(x-c.x-262)<80&&y-c.y>410&&y-c.y<540)return false;
 if(wbAt(f).some(b=>Math.abs(x-b.x)<62&&y>b.y-40&&y<b.y+34))return false;
 return Math.hypot((x-c.x-645)/1.65,y-c.y-395)>105
}
// 코코는 집주인 위에도 겹쳐 서지 않는다
const coFolk=(x,y)=>[...T.ap?.values()||[]].some(([X,Y,n])=>performance.now()-n<400&&Math.abs(X-x)<46&&Math.abs(Y-y)<44);
function coSpot(a,b){
 const m=T.me,
 hid=(x,y)=>cellAt(x,y)<0?PKD.some(([k,X,Y])=>k!='fl'&&Math.abs(X-x)<48&&y<Y+4&&y>Y-88):decoOf(cellAt(x,y)).some(d=>d.t=='tree'&&Math.abs(d.x-x)<44&&y<d.y+4&&y>d.y-84);/* 나무 뒤에 숨지 않게 */for(let i=0;i<24;i++){
  const q=Math.random()*6.283,r=a+Math.random()*(b-a),x=m.x+Math.cos(q)*r,y=m.y+Math.sin(q)*r*.8;
  if(coFree(x,y)&&(i>20||(Math.abs(x-m.x)>62||y<m.y-118)&&!hid(x,y)&&!coFolk(x,y)))return{x,y}
 }
 return null
}
function coTo(p,sp){if(!p)return;CO.path=route(CO,p);CO.sp=sp}
function coPut(){const p=coSpot(70,110)||{x:T.me.x+66,y:T.me.y+10};Object.assign(CO,p,{path:[],tr:[],on:1,next:performance.now()+2500})}
// 지금 서 있는 곳을 보고 할 말을 고른다. 같은 곳에서는 되풀이하지 않는다
function coTalk(){
 const m=T.me,f=cellAt(m.x,m.y),n=T.near2;
 if(f<0){if(CO.f==f)return null;CO.f=f;return['f'+f,'ここは 大きな木の公園！','みんなで服を着せる ココの木があります']}
 if(!isWood(f))return null;
 if(!S.opt.coHi){S.opt.coHi=1;save();return['hi','こんにちは、 ココです！','道を歩くと、ご近所の家とたき火の広場に着きます','習いたいときや気になるときは、私を押してね']}
 {const y=new Date();if(!y.getMonth()&&y.getDate()<4&&S.opt.ny!=y.getFullYear()){S.opt.ny=y.getFullYear();save();return['ny'+S.opt.ny,'あけましておめでとうございます！','今年も1段ずつ編みましょう']}}
 {const w=f==S.town?.f&&nbL().find(w=>!w.k);if(w){w.k=1;save();return['nb'+w.i,'新しいご近所さんが来ました！',`${w.n}さんです。わたしを押すと案内します`]}}
 if(n&&n[2]=='q'){if(CO.f=='q'+f)return null;CO.f='q'+f;return['q'+f,'クイズの看板です！','写真の目と段を数えて当てる遊びです']}
 if(n&&n[2]!='c'&&n[2]!='b'){
  const h=n[3];
  if(!h)return['lot'+f+n[2],'ここは空き地です',S.town?'気に入ったら 引っ越してこられます':'ここに わたしの家を 建てられます'];
  if(h.id==S.town?.id)return['me','わたしたちの家だ！','かざるのは 家の中でできます'];
  const w=h.nw||h.w?.length||0;
  const nz=h.on?'':napOf(n[2]*7+n[1]);
  return[
   'h'+h.id+nz,
   h.on?`${fkN(h)}の家は いま編んでいます`:nz=='zz'?`しーっ、 ${fkN(h)}の家のもぞっこは 寝ています`:nz=='sl'?`${fkN(h)}の家のもぞっこは ねむそうです`:nz=='up'?`${fkN(h)}の家のもぞっこは いま起きました`:`ここは ${fkN(h)}の家です`,
   w?`作品が${w}個 かざってあります。 見ていきませんか？`:'かざった作品は まだないそうです'
  ]
 }
 const l=landAt(f),i=thk(f);
 if(l&&Math.hypot((m.x-l.x)/1.65,m.y-l.y)<230){const c=(T.camps.l[i]||[]).length;return['c'+f,`ここは ${CAMPS[i].n}`,c?`いま${c}人が 座っています`:'近づくと 座って編めます']}
 if(f==(S.town?.f||1)&&uqL().length&&CO.uq!=uqL()[0]){CO.uq=uqL()[0];return['uq'+CO.uq,'どこかできらきら！','道ばたにめずらしい宝物があります']}
 if(CO.f!=f){CO.f=f;return['f'+f,`ここは ${woodN(f)}！`,'家が12軒まで 集まる森です']}
 return null
}
function coChat(){
 if(cellAt(T.me.x,T.me.y)<0){
  const v=TR.v,l=[['ココの木の服は みんなで着せます','段を数えると 毛糸のポンポンも その色で咲きます'],['枝にあるのは ぜんぶ 本当に編んだものです','ひとつずつ押して 見てみましょう'],['完成した作品があれば かけてみましょう']];
  if(v)l.push(v.d?['みんなで服を一着 編み終えました！']:[`いまは ${jo(trNm(v),'を','を')} 着ているところです`]);
  return coSay(...l[Math.random()*l.length|0])
 }
 const h=new Date().getHours(),s=dayN(dk()).sec,L=[],D={밤:['ほたるが出てきました','窓のあかりがきれい'],새벽:['霧のかかった 夜明けです','静かな夜明けが 好きです'],아침:['日ざしがあたたかい'],낮:['雲が流れていきます'],노을:['夕焼けを見て！'],땅거미:['ぽつぽつ あかりがつきます']}[dayTone().n];
 L.push(...D);
 if(S.timer)L.push('編んでいるんですね。 ゆっくりどうぞ','手首をくるっと 回しましょうか？');
 else L.push('今日は何を編みますか？','一段だけ 編んでいきませんか？');
 if(s>=600)L.push(`今日は${hm(s)} 編みましたね。 すてきです！`);
 if(h<5||h>22)L.push('もう夜ふけです。 目を休めましょう','みんな寝ていますね。 そーっと歩きましょう');
 if(h>5&&h<9)L.push('おはようございます！','ふわあ、 みんな起きてきました');
 if(LV.n>1)L.push(`いまあみもりに ${LV.n}人います`);
 if(T.rq>0)L.push('編みともの申請が 来ています！');
 if(T.gift>(S.town?.gs||0))L.push('家にプレゼントが 届いたみたい！');
 if(!S.town)L.push('空き地に家を 建ててみませんか？');
 L.push('目が落ちても大丈夫。 わたしに聞いてください','毛糸のラベルは 捨てずにとっておきましょう','2本の指で広げると 大きく見えます','道に迷ったら わたしをトンと押して','編みかけのものも かわいいですよ','10目ごとに印をつけると 数えやすいです','ゲージは必ず 編んでから始めましょう','ころころ、 おさんぽ日和ですね');
 const N=L.filter(q=>!CO.was.includes(q)),r=(N.length?N:L)[Math.random()*(N.length||L.length)|0];
 CO.was.push(r);
 if(CO.was.length>6)CO.was.shift();
 return r
}
/* 앞장서서 마을을 보여준다 */
function coTour(){
 close();
 if(T.camp!=null)campOut();
 if(!coOn()){S.opt.co=true;save()}const f=cellAt(T.me.x,T.me.y),c=cell(f),w=T.woods.get(f),A=[];
 if(f<0){if(!CO.on)coPut();return coSay('ここは 大きな木の公園です','あの木は わたしの名前がついた ココの木です')}
 if(!isWood(f))return;
 if(!CO.on)coPut();
 A.push([{x:c.x+vx(CH/2)+44,y:c.y+hy(CW/2)+22},'ここが 森のまんなかです','道をたどると となりの森へ続きます']);
 const i=thk(f);
 A.push([{x:c.x+585,y:c.y+546},`あそこが ${CAMPS[i].n}${(CAMPS[i].n.charCodeAt(CAMPS[i].n.length-1)-44032)%28?'です':'です'}`,'近づくと いっしょに座って編めます']);
 const at=s=>{const l=lot(f,s);return{x:l.x+34,y:Math.min(l.y+92,c.y+CH-24)}},
 H=w?[...w.m].filter(([,h])=>h.id!=S.town?.id&&!h.hid):[],
 near=(a,b)=>Math.hypot(lot(f,a).x-c.x-420,lot(f,a).y-c.y-560)-Math.hypot(lot(f,b).x-c.x-420,lot(f,b).y-c.y-560);
 if(H.length){const[s,h]=H.sort((a,b)=>near(a[0],b[0]))[0];A.push([at(s),`ここは ${fkN(h)}の家です`,'入ると作品を見たり プレゼントを置いたりできます'])}
 if(w){
  const e=[...Array(12).keys()].filter(s=>!w.m.has(s)&&!lotShut(f,w).has(s)).sort(near);
  if(S.town?.f==f)A.push([at(S.town.s),'ここがわたしたちの家！','作品をかざると 遊びに来た人が見られます']);
  else if(e.length)A.push([at(e[0]),'ここは空き地です','気に入ったら 家を建てられます'])
 }
 CO.tour={A,i:0,f,s:0,t:0};
 coSay('いいですよ、 ついてきてください！');
 coTo(A[0][0],165)
}
function coEnd(t){CO.tour=null;CO.next=performance.now()+9000;if(t)coSay(...t)}
function coStep(dt,now){
 const m=T.me;
 if(!CO.on)coPut();
 const nz=napOf(0),wz=CO.nz;
 CO.nz=nz=='zz'?!m.walk&&napIdle()>12000&&!CO.tour&&!CO.say&&!CO.path.length?'zz':'sl':nz;
 if(!CO.tour&&T.camp==null&&!CO.path.length&&!(now<CO.rt)&&!coFree(CO.x,CO.y)){CO.rt=now+900;coTo(coSpot(50,120),150);if(CO.path.length&&CO.nz=='zz')CO.nz='sl'}
 if(CO.nz=='zz'){CO.next=now+2000;CO.gap=now;return}
 if(wz=='zz'&&T.camp==null&&!CO.say)coSay(...(nz=='up'?['ふわあ、よく寝た！']:['むにゃ… うとうとしてました','どこに行きますか？']));
 const d=Math.hypot(m.x-CO.x,m.y-CO.y),R=CO.tour;
 if(CO.say&&now-CO.st>coLen(CO.say)){CO.say=CO.q.shift()||'';CO.st=now;CO.gap=now}
 if(R){
  // 알아서 따라가기: 코코와 멀어지면 내 아이가 코코 옆으로 걸어간다. 조이스틱을 잡고 있으면 맡긴다
  if(T.camp==null&&!T.joy&&d>96&&!(now<R.fw)&&typeof go=='function'){R.fw=now+650;const u=Math.atan2(m.y-CO.y,m.x-CO.x);go(CO.x+Math.cos(u)*58,CO.y+Math.sin(u)*40+8)}
  if(T.camp!=null||cellAt(m.x,m.y)!=R.f)coEnd(['案内の続きは また今度にしましょう']);
  else if(!CO.path.length){
   if(R.s==0&&d<125){const a=R.A[R.i];coSay(a[1],a[2]);R.s=1}else if(R.s==1&&!CO.say){R.i++;R.s=0;if(R.i>=R.A.length)coEnd(['案内はおしまい！ 好きに歩いてみてください','気になったら いつでもトンと押して']);else{coSay('次はこっちです！');coTo(R.A[R.i][0],165)}}else if(R.s==0&&!CO.say&&now-CO.gap>7000)coSay('ここにいますよ！')
  }
 }
 else if(T.camp==null){
  if(d>900)coPut();
  else if(d>240&&!(now<CO.rt)){CO.rt=now+900;coTo(coSpot(50,95),270)}else if(!CO.path.length&&now>CO.next){CO.next=now+3500+Math.random()*5500;if(!calm.matches&&!CO.say)coTo(coSpot(55,150),62)}
  // 말 걸기: 새로운 곳이면 금방, 아니면 한참 만에 한마디
  if(!CO.say&&d<190&&now-CO.gap>5000){const k=m.walk?null:coTalk();if(k&&k[0]!=CO.key){CO.key=k[0];coSay(...k.slice(1))}else if(now-CO.gap>32000)coSay(coChat())}
 }
 // 구경시켜 줄 때는 너무 앞서가지 않고 기다린다
 CO.w=0;
 if(CO.path.length&&!(R&&d>270)){
  let left=CO.sp*dt;
  if(calm.matches&&!R)left=1e9;
  while(left>0&&CO.path.length){
   const p=CO.path[0],q=Math.hypot(p.x-CO.x,p.y-CO.y);
   if(Math.abs(p.x-CO.x)>2)CO.dir=p.x<CO.x?-1:1;
   if(q<=left){CO.x=p.x;CO.y=p.y;left-=q;CO.path.shift()}else{CO.x+=(p.x-CO.x)/q*left;CO.y+=(p.y-CO.y)/q*left;left=0}
  }
  CO.w=1;
  const e=CO.tr.at(-1);
  if(!e||Math.hypot(e[0]-CO.x,e[1]-CO.y)>8){CO.tr.push([CO.x,CO.y]);if(CO.tr.length>13)CO.tr.shift()}
 }
}
function coDraw(x,I,lab,see,t,dt,now){
 if(!coOn()||!T.me)return;
 coStep(dt,now);
 if(!T.me.walk&&!CO.path.length&&!CO.tour&&now-(CO.sd||0)>900&&(Math.abs(CO.x-T.me.x)<52&&CO.y-T.me.y<44&&CO.y-T.me.y>-112||coFolk(CO.x,CO.y))){CO.sd=now;const p=coSpot(62,105);p&&coTo(p,90)}/* 겹쳐 서면 비켜 준다 */if(!see(CO.x,CO.y,60,80))return;
 const j=CO.w&&t?Math.abs(Math.sin(now/110))*7:t?Math.abs(Math.sin(t*1.7))*1.6:0;
 I.push([
  CO.y,
  ()=>{
   // 뒤로 풀리는 실 한 가닥
   const P=CO.tr;
   if(P.length>1){
    x.strokeStyle=CRI;
    x.lineWidth=5.2;
    for(let z=0;z<2;z++){
     x.beginPath();
     P.forEach(([a,b],i)=>{const o=Math.sin(i*1.3)*3.5;i?x.lineTo(a,b+o):x.moveTo(a,b+o)});
     x.lineTo(CO.x-CO.dir*8,CO.y-4-j);
     x.stroke();
     x.strokeStyle='#F5CB6B';
     x.lineWidth=2.6
    }
   }
   x.fillStyle='#4d3a4a44';
   x.beginPath();
   x.ellipse(CO.x,CO.y+1,19-j*.6,5.5,0,0,7);
   x.fill();
   const nz=CO.w||CO.say?'':CO.nz,z=napFr(nz,t,0,(t*.23)%1<.035?2:0)==2,a=art('co',()=>coS(),64,70),b=art('coz',()=>coS(1),64,70),c=z&&b||a;
   if(!c)return;
   x.save();
   x.translate(CO.x,CO.y-j);
   x.rotate(CO.w&&t?Math.sin(now/110)*.16:0);
   napPose(x,nz,t,0);
   x.drawImage(c,-32,-62,64,70);
   x.restore();
   napFx(x,nz,CO.x+10,CO.y-46,t,1)
  }
 ]);
 if(Math.abs(CO.x-T.me.x)>64||Math.abs(CO.y-T.me.y)>46)lab.push(['案内係のココ',CO.x,CO.y+15,11.5,'#F9DB92','#5A3650'])
}
// 말풍선은 확대해도 늘 읽기 좋은 크기로
function coBub(x){
 if(!coOn()||!CO.say||TK.b.size||T.camp!=null||$('#sheet').open)return;
 const d=T.d,W=T.vw*T.u,X=(CO.x-T.cx)*T.u,Y=(CO.y-66-T.cy)*T.u;
 if(X<-20||X>W+20||Y<70||Y>T.vh*T.u+40)return;
 x.setTransform(d,0,0,d,0,0);
 const f=Math.max(11,Math.min(14,12.47*T.u)),lh=f*1.38;
 x.font='700 '+f+'px "Pretendard Variable",Pretendard,"Apple SD Gothic Neo",sans-serif';
 const L=[];
 let s='';
 for(const w of CO.say.split(' ')){const q=s?s+' '+w:w;if(s&&x.measureText(q).width>f*12.8){L.push(s);s=w}else s=q}
 L.push(s);
 if(L.length==2){
  const A=CO.say.split(' '),z=q=>x.measureText(q).width;
  let b=1e9;
  for(let i=1;i<A.length;i++){const p=A.slice(0,i).join(' '),q=A.slice(i).join(' '),v=Math.max(z(p),z(q));if(v<b){b=v;L[0]=p;L[1]=q}}
 }
 const w=Math.max(...L.map(q=>x.measureText(q).width))+f*1.44,h=L.length*lh+f*.44,rr=Math.min(h/2,f*.93),u=Y-h-4,mX=(T.me.x-T.cx)*T.u,mY=(T.me.y-T.cy)*T.u,hit=u<mY+4&&u+h>mY-84*T.u,l=Math.max(8,Math.min(W-w-8,hit?X<mX?Math.min(X-w/2,mX-34*T.u-w):Math.max(X-w/2,mX+34*T.u):X-w/2)),tx=Math.max(l+18,Math.min(l+w-18,X));
 x.fillStyle='#3a203326';
 x.beginPath();
 x.roundRect(l,u+2,w,h,rr);
 x.fill();
 x.fillStyle='#FFFFFF';
 x.beginPath();
 x.roundRect(l,u,w,h,rr);
 x.fill();
 x.fillStyle='#4B2E42';
 x.textAlign='center';
 x.textBaseline='middle';
 L.forEach((q,i)=>x.fillText(q,l+w/2,u+h/2+(i-(L.length-1)/2)*lh))
}
const coHit=(X,Y)=>coOn()&&CO.on&&Math.abs(X-CO.x)<30&&Y<CO.y+20&&Y>CO.y-64;
/* ---------- 물어보기: 미리 써둔 답에서 찾는다 ---------- */
// [대표 질문, 알아듣는 말들, 답, 바로 가기]
const COQ=[
 [
  'めずらしい宝物って何ですか？',
  [/(?:드문|보물|유니크|희귀|네잎|별똥별|반짝)|めずらし|珍し|宝物|レア|四つ葉|流れ星|きらきら/i],
  'たくさん編んだり、よく遊びに来たりすると、道ばたにきらきら現れます。見えるのは自分だけで、拾うまで待っていてくれます。4つ集めると毛糸のお城を建てられます。',
  ['dxS','図鑑を見る']
 ],
 [
  '落ちているものは何ですか？',
  [/(?:줍|주워|주운|도감|떨어(진|져)|도토리|조개|모으|집.*바꾸|바뀌)|拾|ひろ|図鑑|落ちて|おちて|どんぐり|貝がら|貝殻|きのこ|集め|家の形|家を変/i],
  '近づくと自然に拾います。昼はどんぐり、海辺では貝がら、朝はきのこ、夜は星のかけらがあります。5種類を全部集めると、家の形を変えられます。',
  ['dxS','図鑑を見る']
 ],
 [
  'ココの木って何ですか？',
  [/(?:한올|큰나무|나무(에|는|가|옷|를|의)|옷입히|줄무늬)|ココの木|大きな木|大きい木|木の服|服を着せ|しましま|しま模様/i],
  '大きな木の公園にある、あみもりに1本だけの木です。段を数えると、自分の毛糸の色のしま模様が自動で服につきます。長さで数えるときは1cmを3段とします。完成した作品は枝にかけられます。',
  ['trGo','ココの木へ行く']
 ],
 ['村を案内して',[/(?:구경|투어|한바퀴|안내해|뭐가있|여기(는|가)?(어디|뭐)|마을(이|은)?뭐)|案内|見学|ツアー|ひとまわり|一周|何がある|なにがある|ここはどこ|ここは何|村って/i],'わたしが先に歩きます。自動でついてくるので、ながめるだけで大丈夫です。',['coTour','ついていく']],
 [
  'あみもりって何ですか？',
  [/(?:뜨숲(이|은)?(뭐|무)|뭐하는(곳|앱|데)|사용법|어떻게써|처음)|あみもり|トゥスプ|何のアプリ|なんのアプリ|使い方|つかいかた|どうやって使|はじめて|初めて/i],
  '編んだ分だけ段を記録して、それを村でいっしょに見るアプリです。「編む」タブで一段編むたびに、まんなかの毛糸玉を押すだけです。',
  ['coTab','「編む」へ行く','home']
 ],
 ['広場はどこですか？',[/(?:모임터|모닥불|같이앉|앉(는|을|고|아))|広場|たき火|焚き火|いっしょに座|一緒に座|座る|座り|すわ/i],'森ごとにひとつずつあります。近づくと席に座れて、自分を入れて7人までいっしょに編めます。',['coCamp','広場まで歩く']],
 ['いっしょ編みって何ですか？',[/(?:함께뜨|함뜨|같이뜨|친구랑)|いっしょ編|いっしょに編|一緒に編|一緒編|友だちと|友達と|ともだちと/i],'友だちと同じものをそれぞれの家で編みながら、どこまで編めたか見せ合う部屋です。「作品」タブの一番上にあります。',['hamS','いっしょ編みを開く']],
 ['家はどうやって建てますか？',[/(?:이사|빈터|집(을|은)?(어떻|짓|지|만|옮)|내집)|引っ越|ひっこし|空き地|家を建|家の建|家を作|家をつく|家がほし|わたしの家|私の家/i],'空き地の前に立つとボタンが出ます。名前と家の色を選べばできあがり。あとで別の場所に引っ越すこともできます。'],
 ['編みともになるには？',[/(?:뜨친|친구(추가|요청|맺|찾))|編みとも|あみとも|編みとも|友だち追加|友達追加|友だち申請|友達申請|フレンド/i],'下の「編みとも」ボタンから名前で探して、申請を送ります。相手が承認すると編みともになります。',['twPals','編みともを開く']],
 ['ほかの森にはどう行きますか？',[/(?:지도|다른숲|다른마을|멀리)|地図|マップ|ほかの森|他の森|別の森|ほかの村|他の村|遠く/i],'道に沿って歩いてもいいですし、地図で森を押すとすぐに行けます。',['twMap','地図を開く']],
 ['かぎ針はどうやって習いますか？',[/(?:코바늘|배우|교실|견습|초보|사슬|짧은뜨기)|かぎ針|習|ならい|教室|見習い|くさり編み|こま編み|細編み/i],'大きな木の公園の左にある「ココの教室」で、最初の輪からコースターまで順番に練習できます。',['edu','ココの教室をひらく']],
 ['編み物の情報はどこで話せますか？',[/(?:나눔터|정보원|정보|질문|물어|게시)|情報局|情報|質問|聞きたい|掲示板/i],'大きな木の公園の右にある「ココの情報局」で、聞いたり教えたりできます。',['bd','情報局をひらく']],
 ['今月のアイテムって何ですか？',[/(?:이달|달마다|매달|복주머니)|今月|毎月|月ごと/i],'その月に1段編むだけで、部屋に置けるものがひとつもらえます。月ごとに違うものが届きます。のがしても、来年の同じ月にまた来ます。こよみの月の名前の横の絵を押すと、12か月分が全部見られます。'],
 ['プレゼントって何ですか？',[/(?:선물|쿠키)|プレゼント|贈り物|おくりもの|クッキー|ギフト/i],'ほかの家に入ると、毛糸ひと玉やクッキーなどを置いてこられます。自分の家に届いたプレゼントは、家の中で見られます。'],
 ['歩いたり拡大したりするには？',[/(?:걷|움직|이동|확대|축소|조이스틱)|歩く|歩き|あるく|あるき|移動|動かし|拡大|縮小|ズーム|ジョイスティック/i],'画面を押したままなぞると、そちらへ歩きます。一度トンと押すとそこまで行き、2本の指で広げると大きくなります。'],
 ['もぞっこを変えたいです',[/(?:꼬물이|캐릭터|꾸미|그리(기|고|는))|もぞっこ|キャラ|かざる|かざり|飾り|描き|描く|描け|お絵かき/i],'「かざる」で新しく描いたり、色を変えたりできます。もう描いた子も、また直せます。',['deco','「かざる」を開く','me']],
 ['毛糸はどうやって入れますか？',[/(?:실(을|은|도)?(어떻게|사진|넣|등록|추가)|사진으로)|毛糸を入れ|毛糸の入れ|毛糸を登録|毛糸の登録|毛糸を追加|毛糸の写真|写真で|写真から/i],'「毛糸」タブで写真を撮ると、毛糸玉を見つけて入れます。うまく見つからないときは、毛糸のまわりを指で囲んでください。',['coTab','「毛糸」タブへ行く','yarn']],
 ['そでや前身ごろを別々に数えたいです',[/(?:부위|소매|앞판|뒤판|따로세)|パーツ|部分ごと|そで|袖|前身ごろ|後ろ身ごろ|身ごろ|身頃|別々に数|分けて数/i],'作品を開くとパーツに分けられます。パーツごとに段数を別々に数えます。',['coTab','作品へ行く','work']],
 ['消した作品は元に戻せますか？',[/(?:지운|삭제|되살|실수로|복구)|消した|消しちゃ|消えた|削除|元に戻|復元|復活|うっかり/i],'作品は消してから30日以内なら元に戻せます。「作品」タブの下の「消した作品」にあります。',['coTab','作品へ行く','work']],
 ['記録が消えないようにするには？',[/(?:계정|로그인|비밀번호|백업|날아|날라|기록.*(저장|지키)|폰.*바꾸)|アカウント|ログイン|パスワード|バックアップ|記録が消え|記録を守|記録を保存|機種変/i],'アカウントを作っておくと、スマホを変えても記録が戻ります。パスワードを忘れたときに使う復旧コードは、必ずメモしておいてください。',['set','アカウントと設定を開く']],
 ['ウィジェットはありますか？',[/(?:위젯|홈화면|아이폰|갤럭시|안드로이드|설치)|ウィジェット|ホーム画面|iphone|アイフォン|android|アンドロイド|インストール/i],'Androidは、テスト版アプリにウィジェットがあります。iPhoneはまだウィジェットがありませんが、ホーム画面に追加してアプリのように使えます。',['set','設定を開く']],
 ['音を変えたいです',[/(?:소리|음악|시끄|볼륨|조용)|音を|音が|音楽|うるさい|音量|ボリューム|静かに|bgm/i],'音楽、環境音、針の音を別々にオン・オフできます。',['snd','音の設定を開く']],
 ['編んでいて困りました',[/(?:막혔|막혀|막힌|안돼|안되|모르겠)|困っ|つまず|できない|わから|分から/i],'ココの教室には、レッスンごとに困ったときの答えがあります。先に編んだ人たちの方法も見られます。',['edu','ココの教室をひらく']],
 [
  '目が落ちました',
  [/(?:코(가|를)?.{0,3}(빠|떨어|놓쳤|놓친)|빠진코|빠뜨)|目が落|目を落|目がおち|目をおと|落とし目|落ちた目|目が外れ|目がはずれ/i],
  '引っぱらずに、まず落ちた目に安全ピンかマーカーをかけます。表側を見ながら、落ちた目にかぎ針を手前から向こうへ入れ、すぐ上の横糸をかけて引き出します。1段ずつ上がってきて、左の針にかければできあがりです。'
 ],
 [
  '目を減らす',
  [/(?:줄이|줄임|줄여|모아뜨|k2tog|ssk|코줄)|減らし目|へらし目|減らす|減らし|へらす|2目一度|二目一度|k2tog|ssk/i],
  '棒針は、2目に針をいっしょに入れて表編みを1回すると、1目減ります。右に傾きます。左に傾けたいときは、2目を表編みをするように1目ずつ移してから、裏側のループでいっしょに編みます。かぎ針は、2目から糸を引き出したあと、一度に引き抜きます。'
 ],
 [
  '目を増やす',
  [/(?:늘리(기|는|려)|늘림|코를늘|kfb|m1)|増やし目|ふやし目|増し目|増やす|増やし|ふやす|kfb|m1/i],
  '1目の手前側で1回編み、針からはずさずに向こう側のループでもう1回編むと、1目増えます。針に糸をかける方法もありますが、穴があくので模様によく使います。かぎ針は同じ目に2回編めば大丈夫です。'
 ],
 [
  '目が勝手に増えてしまいます',
  [/(?:코(가|수가)?.{0,4}(자꾸|왜|저절로).{0,4}늘|코수.{0,4}(안맞|달라|틀려)|코가많아)|勝手に増|かってに増|なぜか増|目が増え|目が多|目数が合わ|目数が違|目数がちが|目数がおかし/i],
  '糸が針の手前にあるまま表編みをすると、1目よけいにできます。段の最初の目で糸を上に回して引っぱっても、1目が2目のように見えます。段の終わりごとに目を数えると早く気づけます。'
 ],
 [
  '間違えました、どうほどきますか？',
  [/(?:풀(어|기|고|려)|푸르시오|잘못(떴|뜬)|틀렸|되돌)|ほどく|ほどき|ほどい|ほどけ|間違え|まちがえ|間違っ|まちがっ|編み直/i],
  '数目前なら、左の針を下の目に入れて、1目ずつ戻しながらほどきます。何段もあるときは、残したい段の目に細い針か糸を先に通してからほどくと安心です。ほどくのも編みもののうちです。'
 ],
 ['表編みと裏編み',[/(?:겉뜨기|안뜨기|겉면|안면|메리야스)|表編|裏編|おもてあみ|うらあみ|表側|裏側|メリヤス/i],'表編みは糸を向こう側に置き、針を目の手前から向こうへ入れます。裏編みは糸を手前に置き、針を向こうから手前へ入れます。このふたつは、同じ目の表と裏の姿です。'],
 [
  '針は何mmがいいですか？',
  [/(?:바늘.{0,8}(mm|미리|밀리|몇|굵기|호수|크기|추천)|몇(mm|미리|밀리|호))|何mm|何ミリ|何号|針の太さ|針の号数|針のサイズ|針の大きさ|針は何|針のおすすめ/i],
  '毛糸のラベルにある太さが一番正確です。ラベルがないときは、細い糸は2.5〜3.5mm、中くらいの糸は4〜5mm、太い糸は6〜8mmから試してみてください。かたければ太く、ゆるければ細く変えます。'
 ],
 [
  'ゲージはどうやって測りますか？',
  [/(?:게이지|10cm|스와치|시험뜨)|ゲージ|10cm|スワッチ|試し編/i],
  '作品と同じ針で15cm四方くらい編み、まんなかの10cmの中に何目何段あるか数えます。洗う服なら、一度洗って乾かしてから測ります。編み図より目が多ければ太い針に、少なければ細い針に変えます。'
 ],
 ['マフラーは何目から始めますか？',[/(?:몇코|코수|시작코|코잡기|코.{0,3}몇개)|何目|なん目|目数|作り目|つくり目/i],'ゲージに幅をかけます。10cmで20目、幅を20cmにしたいなら40目です。模様が何目かごとにくり返すときは、その数に合わせて少し足したり引いたりします。'],
 ['端が丸まります',[/(?:말려|말리(는|고)|돌돌|가장자리)|丸まる|丸まっ|まるまる|まるまっ|くるくる|端が|はじが/i],'表編みの面だけが見えるメリヤス編みは、もともと丸まります。端の数目をガーター編みやゴム編みにすると少しおさまります。編み終えてから濡らして広げて乾かすとよくなりますが、完全に平らにはなりません。'],
 ['伏せ止めがきつすぎます',[/(?:코막음|마무리(가|는|를)?|쪼여|덮어씌)|伏せ止め|ふせ止め|伏せ目|ふせ目|目を止め|きつい|きつく|きつすぎ|仕上げ/i],'1〜2号太い針で止めると、ずっとやわらかくなります。2目編んで、先に編んだ目をあとの目にかぶせる、をくり返します。最後は糸を切って、ループに通して引き抜きます。'],
 [
  '新しい糸はどうやってつなぎますか？',
  [/(?:실(을|이)?.{0,4}(잇|이어|끝났|모자라|바꾸|연결)|새실.*|새볼.*)|つなぎ|つなぐ|つなげ|糸がなくな|糸が足り|糸を替え|糸を変え|糸替え|新しい糸|新しい玉/i],
  'なるべく段の始まりで替えます。どちらの糸も10〜15cmくらい残して、新しい糸でそのまま編みはじめれば大丈夫です。残した糸端は、あとでとじ針で裏側に隠します。'
 ],
 ['糸端はどう始末しますか？',[/(?:실끝|꼬리|돗바늘|숨기|실정리)|糸端|糸始末|糸の始末|始末|とじ針|隠す|かくす/i],'とじ針に通して、裏側の目に沿って5cmくらいくぐらせ、向きを変えてもう一度くぐらせます。軽く伸ばしてみてから、ぎりぎりで切ります。'],
 [
  '毛糸はどのくらい必要ですか？',
  [/(?:(실|몇).{0,6}(얼마나|몇볼|몇뭉|필요)|몇볼|몇그램)|何玉|なん玉|何グラム|どのくらい必要|どれくらい必要|どのくらいいる|どれくらいいる|必要な毛糸|毛糸の量/i],
  '編み図にある長さ（m）に合わせるのが一番正確です。大人用のマフラーは、中くらいの太さで約150〜250gがよく使われます。同じLOT番号でひと玉多めに買っておくと安心です。'
 ],
 ['LOT番号って何ですか？',[/(?:lot|로트|번호가)|lot|ロット|番号が/i],'同じ釜で染めた毛糸につく番号です。番号がちがうと、同じ色名でも少しちがって見えることがあります。「毛糸を直す」に書いておけます。'],
 ['どうやって洗いますか？',[/(?:세탁|빨(아|래|면)|드라이|말릴)|洗濯|洗う|洗い|あらう|あらい|クリーニング|干す|干し|乾かす/i],'まずはラベルを見てください。ウールなら、冷たい水と中性洗剤でやさしく押し洗いし、ねじらずタオルで巻いて水気をとります。ハンガーにかけると伸びるので、平らに置いて乾かします。'],
 [
  '編み図の略語がむずかしいです',
  [/(?:도안|약자|기호|영문|서술)|編み図|あみず|略語|略号|記号|英文|パターン/i],
  '棒針は、Kが表編み、Pが裏編み、YOがかけ目、K2togが左上2目一度です。かぎ針のアメリカ式は、chがくさり編み、scが細編み、hdcが中長編み、dcが長編みです。イギリス式は同じ文字でも意味がちがうので、編み図のはじめのほうを先に見てください。'
 ],
 ['最初は何を編むといいですか？',[/(?:초보|입문|첫작품|뭐(를|뜰|뜨)|뭘뜨|추천)|初心者|初めての作品|はじめての作品|最初は|最初に|おすすめ|オススメ|何を編|なにを編|何編/i],'目を増やしたり減らしたりしないマフラーや、四角いコースターがおすすめです。明るい色の、なめらかな中くらいの太さの毛糸なら目が見やすいです。もこもこの毛糸はほどきにくいので、また今度に。'],
 ['棒針とかぎ針は何がちがいますか？',[/(?:대바늘|코바늘)|棒針|ぼうばり|かぎ針|かぎばり|カギ針/i],'棒針はたくさんの目をかけて編むので、薄くてよく伸びます。服によく使います。かぎ針は1目ずつ編むので厚みがあり、ほどけてもすぐに直せます。あみぐるみやバッグによく使います。'],
 ['手首が痛いです',[/(?:손목|아파|어깨|저려|통증)|手首|痛い|痛く|いたい|肩こり|肩が|しびれ|腱鞘炎/i],'今日はここまでにして休みましょう。30分ごとに手をほぐし、毛糸を強く握らないようにしてみてください。数日休んでも痛みやしびれがあるときは、病院で診てもらうのがいいと思います。',['set','お休みのお知らせをオンにする']],
 ['ココはだれですか？',[/(?:코코|너(는|가)?누구|누구(야|세요|예요)|ai|에이아이|사람이)|ココ|あなたはだれ|あなたは誰|だれです|誰です|きみはだれ|人間|人工知能/i],'あみもりをころころ転がる、案内役の毛糸玉です。人ではなく、前もって用意した答えの中だけで話します。ここに書いた言葉は、どこにも送りません。'],
 ['ありがとう',[/(?:고마|감사|땡큐|최고|귀여)|ありがと|感謝|サンキュー|最高|かわいい|可愛い/i],'えへへ、こちらこそありがとう。もう一段、編みに行きましょうか？'],
 ['名前はどうやって変えますか？',[/(?:이름|별명|닉네임)|名前|ニックネーム|呼び名/i],'設定のいちばん上で1回だけ変えられます。ほかの人が使っている名前は選べません。'],
 ['アラームはどうやってセットしますか？',[/(?:알람|시계|깨워|타이머)|アラーム|時計|起こして|タイマー/i],'「編む」画面の壁の時計を押してみてください。数分後や決めた時刻に鳴らします。',['alSheet','アラームをセット']],
 ['こんにちは！',[/(?:안녕|하이|hello|ㅎㅇ)|こんにち|こんばん|おはよ|はじめまして|やっほ|hello/i],'こんにちは！今日は何を編んでいますか？']
];
const COT=['村を案内して','かぎ針はどうやって習いますか？','編んでいて困りました','目が落ちました','針は何mmがいいですか？','目を減らす','広場はどこですか？','いっしょ編みって何ですか？'];
function coFind(s){
 const q=s.toLowerCase().replace(/[\s?!.,~]/g,''),e=COQ.find(e=>e[0].toLowerCase().replace(/[\s?!.,~]/g,'')==q);
 if(e)return e;
 let b=null,n=0;
 for(const e of COQ){let v=0;for(const r of e[1])for(const m of q.matchAll(new RegExp(r.source,'g')))v+=m[0].length;if(v>n){n=v;b=e}}
 return b
}
const coRow=o=>o.me?`<p class="coq">${esc(o.t)}</p>`:`<div class="coa"><p>${esc(o.t)}</p>${o.b?`<button class="btn" data-a="${o.b[0]}" ${o.b[2]?`data-id="${o.b[2]}"`:''}>${o.b[1]}</button>`:''}</div>`;
const coMore=()=>{
 const u=CO.log.filter(o=>o.me).map(o=>o.t),
 l=[...COT,...COQ.map(e=>e[0]).filter(t=>!COT.includes(t)&&!/^(고마|안녕|thank|hello|hi\b|ありがと|こんにち)/i.test(t))].filter(t=>!u.includes(t));
 return l.slice(0,6).map(t=>`<button type="button" data-a="coAsk" data-id="${esc(t)}">${t}</button>`).join('')
};
function coSheet(){
 CO.say='';
 CO.q=[];
 CO.gap=performance.now();
 sheet(`<div class="coh">${coS()}<span><h2>ココ</h2><small>あみもりの案内役の毛糸玉</small></span></div><div class="col" role="log" aria-live="polite">${nbL().map(w=>({t:`森に${w.n}さんが引っ越してきました。あいさつに行きますか？`,b:['nbGo',`${esc(w.n)}さんの家へ`,w.i]})).map(coRow).join('')}${(CO.log.length?CO.log:[{t:'何でも聞いてください。編みもののことも、あみもりの使い方も。'}]).map(coRow).join('')}</div><div class="pick cop">${coMore()}</div><form class="cf cof" data-co="1"><input name="q" maxlength="60" autocomplete="off" placeholder="ココに聞く" aria-label="ココに聞く"><button class="btn main">聞く</button></form><button type="button" class="lkp" data-a="coHide">${coOn()?'ココを休ませる':'ココをまた呼ぶ'}</button>`);
 if(CO.log.length)coEndS()
}
function coEndS(){const a=[...document.querySelectorAll('.col .coq')].at(-1);if(a)a.scrollIntoView({block:'start',behavior:calm.matches?'auto':'smooth'})}
function coAsk(s){
 s=s.trim();
 if(!s)return;
 const e=coFind(s);
 CO.log.push({me:1,t:s},e?{t:e[2],b:e[3]}:{t:'うーん、それはまだわかりません。短い言葉でもう一度聞くか、下から選んでください。'});
 while(CO.log.length>24)CO.log.shift();
 const l=$('.col');
 if(!l)return coSheet();
 l.innerHTML=CO.log.map(coRow).join('');
 $('.cop').innerHTML=coMore();
 backs();
 hap(6);
 coEndS()
}
document.addEventListener('submit',e=>{if(!e.target.dataset.co)return;e.preventDefault();const i=e.target.q;coAsk(i.value);i.value=''});
Object.assign(A,{
 coS:()=>coSheet(),
 coAsk:s=>coAsk(s),
 coTour:()=>coTour(),
 coTab(k){close();A.tab(k)},
 coCamp(){close();if(T.camp!=null)return;let f=cellAt(T.me.x,T.me.y);if(!isWood(f))f=T.me.y<CH/2?2:5;/* 공원에서는 가까운 위 숲이나 아래 숲으로 */const c=cell(f);walkTo(c.x+645,c.y+470,()=>enter(f,'c'))},
 coHide(){
  S.opt.co=!coOn();
  save();
  close();
  if(!coOn()){coEnd();CO.on=0;toast('ココは休みに行きました。右上のボタンでまた呼べます')}else{CO.on=0;coPut();coSay('ただいま！')}
 }
});
