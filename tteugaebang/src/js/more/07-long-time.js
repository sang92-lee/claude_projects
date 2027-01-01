/* ---------- 오랜만에 온 작품: 한 단만 권하거나, 작은 걸로 바꾸거나, 쉬게 한다. 벌이나 재촉은 없다 ---------- */
const TTD=5*864e5,ttOn=p=>!!p&&p.status=='ing'&&p.rows>0&&!!p.lt&&Date.now()-p.lt>TTD&&S.timer?.pid!=p.id;
const TTM=[['coaster','컵받침','코바늘',16],['toy','작은 인형','코바늘',30],['hat','인형 모자','대바늘',20],['bag','작은 파우치','코바늘',24]];
Object.assign(A,{
 planS,
 ttS:ttSheet,
 ttSm:ttSmall,
 ttGo(){close();tab='home';render();toast(stcOn(cur())?'다 뜨면 ‘1단 했어요’를 눌러 주세요':'다 뜨면 가운데 실뭉치를 톡 눌러 주세요')},
 ttWt(){
  const p=cur();
  if(!p)return;
  if(S.timer?.pid==p.id)commit();
  p.status='wait';
  S.cur=S.projects.find(x=>x.status=='ing')?.id||null;
  save();
  close();
  render();
  toast(`${p.name}, 쉬는 중으로 옮겨 뒀어요`)
 },
 ttPk(i){
  const q=TTM[i];
  if(!q)return;
  const p={
   id:uid(),
   kind:q[0],
   name:q[1],
   rows:0,
   goal:q[3],
   unit:'row',
   rep:0,
   sec:0,
   status:'ing',
   color:YCOL[(i*3+1)%YCOL.length],
   mix:[],
   needle:q[2],
   note:'',
   marks:[],
   photos:[],
   pages:[],
   created:Date.now()
  };
  if(S.timer)commit();
  S.projects.unshift(p);
  S.cur=p.id;
  save();
  close();
  tab='home';
  render();
  hap('ok');
  toast('가볍게 떠 봐요')
 }
});
const ttBump=bump;
bump=function(p,d){const a=d>0&&ttOn(p);ttBump(p,d);if(a){hap('win');toast('다시 떴네요! 반가워요')}};
