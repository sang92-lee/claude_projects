/* ---------- 코코 주민 쪽지: 봇 주민이 우편함에 넣고 가는 짧은 쪽지 ----------
   오랜만에 오면 반기고, 하루에 한 번 몇 단만 같이 뜨자고 한다. 다 뜨면 고맙다는 쪽지가 온다.
   안 해도 아무 일 없고, 다음 날 새 쪽지가 온다. 서버를 쓰지 않고 폰에만 적는다(S.fm) */
const FMN=[['소매',DOOS[2][0],'#9CC4E4','#9CC4E4',''],['실나무',DOOS[3][0],'#A9744F','#A9CF8B',''],['덜뜬이',DOOS[0][0],'#A9CF8B','#A9CF8B',''],['모자집 도토리',DOOS[1][0],'#F2C25B','#F7A6AE',''],['바늘도치',DOOS[4][0],'#FFF1CF','#C8A2DC',''],['자투리',DOOS[5][0],'#FFFFFF','#B79CCB',''],['느린이',DOOS[6][0],'#FDEAC6','#F5925C','']],
FMA=[3,5,4,6,5,3,8],
fmDn=d=>Math.round(new Date(d+'T00:00:00').getTime()/864e5),
// cm로 세는 작품은 앱의 다른 곳처럼 1cm를 3단으로 친다
fmRows=()=>{const d=S.days?.[dk()];return Math.floor((d?.rows||0)+(d?.cm||0)*3)},
fmNew=()=>(S.fm?.l||[]).filter(q=>q.nw).length,
fmFace=b=>`<svg class="fmf" viewBox="-68 -162 136 178" aria-hidden="true">${critter(FMN[b][1],FMN[b][2],{cloth:FMN[b][3],acc:FMN[b][4],knit:false})}</svg>`;
function fmPut(k,a,b){
 const f=S.fm;
 f.l.unshift({i:Date.now().toString(36)+k,t:Date.now(),k,a,b,nw:1});
 f.l=f.l.slice(0,10)
}
// 쪽지 글: 볼 때 만든다. 그래야 고른 말로 나온다
// 달이 바뀌고 처음 온 날에 오는 쪽지. 이달의 물건(room.js의 moIt)을 알려 준다
const FMO=['새해 복 많이 받으세요. 올해도 한 단씩 같이 떠요. 1월에는 한 단만 떠도 벽에 걸 복주머니가 하나 생겨요.',
 '2월이에요. 달콤한 게 당기는 날이 많죠. 이달에 한 단만 떠도 초콜릿 상자가 하나 생겨요.',
 '3월이에요. 창가에 새싹이 올라왔어요. 이달에 한 단만 떠도 새싹 화분이 하나 생겨요.',
 '벚꽃이 피는 4월이에요. 떨어진 가지를 주워 꽃병에 꽂아 뒀어요. 이달에 한 단만 떠도 벚꽃 가지가 하나 생겨요.',
 '5월이에요. 실이랑 바늘 챙겨서 소풍 가고 싶네요. 이달에 한 단만 떠도 소풍 바구니가 하나 생겨요.',
 '비가 잦은 6월이에요. 빗소리 들으면서 뜨면 잘 떠져요. 이달에 한 단만 떠도 우산과 장화가 생겨요.',
 '더운 7월이에요. 수박 한 입 먹고 한 단 떠요. 이달에 한 단만 떠도 수박 쿠션이 하나 생겨요.',
 '8월이에요. 바람이 불면 유리 풍경이 딸랑 울려요. 이달에 한 단만 떠도 유리 풍경이 하나 생겨요.',
 '9월이에요. 둥근 달을 보면서 송편을 빚었어요. 이달에 한 단만 떠도 송편 접시가 하나 생겨요.',
 '10월이에요. 호박 속에 불을 켜 뒀어요. 이달에 한 단만 떠도 호박 등이 하나 생겨요.',
 '11월이에요. 손이 시리면 군고구마를 쥐고 있다가 떠요. 이달에 한 단만 떠도 군고구마 봉투가 하나 생겨요.',
 '12월이에요. 남은 실뭉치를 쌓아 트리를 만들었어요. 이달에 한 단만 떠도 뜨개 트리가 하나 생겨요.'];
function fmT(q){
 if(q.k=='mo')return FMO[q.a[0]-1]||'';
 const[n,m]=q.a,b=q.b%FMN.length;
 if(q.k=='hi')return[
  `${n}일 만이네요. 그동안 저는 소매를 ${m}단 더 떴어요. 또 길어졌어요. 오늘은 한 단만 떠도 충분해요.`,
  `${n}일 만이에요! 그동안 저는 ${m}단을 떴다가 조금 풀었어요. 제 실 끝을 쥐고 기다렸어요. 오늘은 한 단만 떠도 충분해요.`,
  `${n}일 만이에요! 그동안 저는 ${m}단 더 떠졌어요! 아직도 덜 떴지만요. 오늘은 한 단만 떠도 충분해요!`,
  `${n}일 만이에요… 그동안 저는 졸면서 ${m}단을 더 떴어요. 모자 창문으로 우편함을 보고 있었어요. 오늘은 한 단만 떠도 충분해요.`,
  `${n}일 만이네요. 기다린 건 아니에요. 그동안 컵받침을 ${m}단 더 떴어요. 오늘은 한 단만 떠도 충분해요.`,
  `${n}일 만이에요. 그동안 저는 구름을 세다가 ${m}단을 더 떴어요. 구름은 몇 개까지 셌는지 잊었어요. 오늘은 한 단만 떠도 충분해요.`,
  `${n}일 만이에요. 저한테는 금방이었어요. 그동안 목도리를 ${n*2}단 더 떴어요. 오늘은 한 단만 떠도 충분해요.`][b];
 if(q.k=='ty')return[
  `오늘 ${n}단 같이 떠 줘서 고마워요. 제 소매도 조금 더 길어졌어요. 같이 뜬 날이 ${m}일이 됐어요.`,
  `오늘 ${n}단을 같이 떠 줘서 고마워요. 덕분에 오늘은 한 단도 안 풀었어요. 같이 뜬 날이 ${m}일이 됐어요.`,
  `오늘 ${n}단을 같이 떠 줘서 고마워요! 저도 그만큼 더 떠졌어요! 같이 뜬 날이 ${m}일이 됐어요!`,
  `오늘 ${n}단을 같이 떠 줘서 고마워요… 덕분에 안 졸고 끝까지 떴어요. 같이 뜬 날이 ${m}일이 됐어요.`,
  `오늘 ${n}단 같이 떠 줘서… 고마워요. 덕분에 컵받침이 덜 삐뚤어요. 같이 뜬 날이 ${m}일이 됐어요.`,
  `오늘 ${n}단을 같이 떠 줘서 고마워요. 덕분에 오늘은 딴생각을 조금만 했어요. 같이 뜬 날이 ${m}일이 됐어요.`,
  `오늘 ${n}단을 같이 떠 줘서 고마워요. 제 목도리가 등껍질을 한 바퀴 더 감았어요. 같이 뜬 날이 ${m}일이 됐어요.`][b];
 const a=S.fm.ask,on=a&&a.i==q.i&&a.d==dk()&&!a.done;
 return[
  `오늘 저랑 ${n}단만 같이 뜰래요. 저는 천천히 떠요. 못 떠도 괜찮아요.`,
  `오늘 저랑 ${n}단만 같이 뜰래요? 풀었다 다시 떠도 한 단이에요. 못 떠도 괜찮아요.`,
  `오늘 저랑 ${n}단만 같이 뜰래요? 저도 아직 덜 떠졌거든요! 못 떠도 괜찮아요!`,
  `오늘 저랑… ${n}단만 같이 뜰래요? 저는 졸다가 밤에 뜰게요. 못 떠도 괜찮아요.`,
  `…오늘 ${n}단만 같이 뜰래요? 혼자 뜨기 심심해서 그런 건 아니에요. 못 떠도 괜찮아요.`,
  `오늘 저랑 ${n}단만 같이 뜰래요? 하늘 한 번 보고 한 코 뜨면 돼요. 못 떠도 괜찮아요.`,
  `오늘 저랑 ${n}단만 같이 뜰래요? 저는 그거면 하루가 꽉 차요. 못 떠도 괜찮아요.`][b]+(on?` (${Math.min(n,Math.max(0,fmRows()-a.r0))}/${n}단)`:'')
}
const fmList=()=>{
 const l=S.fm?.l||[];
 if(!l.length)return'';
 const h=`<h3 class="fmh">코코 주민이 넣고 간 쪽지</h3>${l.map(q=>`<div class="mlr fmr fk-${q.k}${q.nw?' nw':''}">${fmFace(q.b)}<b>${FMN[q.b][0]}</b><small>${mlDay(q.t)}</small>${q.nw?'<i class="mln" role="img" aria-label="새 쪽지">N</i>':''}<p>${fmT(q)}</p></div>`).join('')}${fmsBoard(S.fm.n||0)}`;
 for(const q of l)q.nw=0;
 save();
 return h
};
// 앱을 열 때와 마을에 들어갈 때 본다
function fmTick(){
 if(typeof S=='undefined'||!S.town||!S.days||S.opt?.fm===false)return;
 const f=S.fm||={l:[],seen:'',ask:null,n:0},d=dk(),dn=fmDn(d);
 let put=0;
 const ym=d.slice(0,7),mo=+d.slice(5,7);
 // 오늘 처음 온 사람과, 달 중간에 이 기능이 생긴 폰에는 보내지 않는다(1월은 새해 인사라 보낸다)
 const go=f.mo!=ym&&f.seen&&(f.mo||mo==1);
 if(!go&&f.seen&&f.seen!=d){const g=dn-fmDn(f.seen);if(g>=3){fmPut('hi',[g,4+g*3%17],(dn+2)%FMN.length);put=1}}
 if(f.ask?.d!=d){
  // 느린이는 늘 두 단만. 나머지는 주마다 부탁하는 수가 하나씩 밀린다
  const b=dn%FMN.length,n=b==6?2:FMA[(dn+(dn/7|0))%7];
  fmPut('ask',[n],b);
  f.ask={d,b,n,r0:fmRows(),done:0,i:f.l[0].i};
  put=1
 }
 if(go){fmPut('mo',[mo],(dn+1)%FMN.length);put=1}
 if(f.seen!=d||put||f.mo!=ym){f.seen=d;f.mo=ym;save()}
 if(put&&typeof T!='undefined'){T.ml=(T.ml||0)+1}
 return put
}
// 오늘 부탁한 만큼 떴는지 본다
function fmCheck(){
 const a=typeof S!='undefined'&&S.fm?.ask;
 if(!a||a.done||document.hidden||S.opt?.fm===false)return;
 if(a.d!=dk())return void fmTick();
 if(fmRows()<a.r0)a.r0=fmRows();
 if(fmRows()-a.r0<a.n)return;
 a.done=1;
 S.fm.n=(S.fm.n||0)+1;
 fmPut('ty',[a.n,S.fm.n],a.b);
 save();
 if(typeof T!='undefined')T.ml=(T.ml||0)+1;
 fx('mail');
 hap('ok');
 toast(`${FMN[a.b][0]}가 고맙다는 쪽지를 우편함에 넣었어요`)
}
setTimeout(()=>{fmTick();setInterval(fmCheck,4000)},3000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)fmTick()});
