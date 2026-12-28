// 안드로이드 앱(위젯, 상단 알림)과 잇는 곳. 앱 안에서 열렸을 때만 움직인다
const NV=window.TteuNative;let nvS='',nvP='',nvT,nvReady=0;
const nvMe=async p=>{const c=await bake(`<svg viewBox="-60 -166 120 184">${critter(S.me.kind,S.me.color,{yarn:p?pcol(p):'#C24D6B',cloth:S.me.cloth,acc:S.me.acc,sz:S.me.sz,len:26,seed:5})}</svg>`,360,552);return c.toDataURL('image/png').split(',')[1]};
function nvPush(){if(!NV||!nvReady)return;clearTimeout(nvT);nvT=setTimeout(async()=>{const t=S.timer,p=t?P(t.pid):cur(),o=JSON.stringify(p?{p:p.id,n:p.name,r:p.rows,u:U(p),g:p.goal||0,st:t?t.start:0,c:pcol(p)}:{p:''});if(o!=nvS){nvS=o;NV.setState(o)}
 const k=JSON.stringify([S.me,p&&pcol(p)]);if(k!=nvP){nvP=k;try{NV.setPic(await nvMe(p))}catch(e){}}},200)}
// 앱을 닫아둔 동안 위젯에서 누른 것을 진짜 기록에 더한다. 누른 그 시각, 그 날짜로 적는다
function nvOps(){if(!NV||!nvReady)return;let L;try{L=JSON.parse(NV.take()||'[]')}catch(e){return}if(!L.length)return;let n=0,nm='';
 for(const{k,p:id,t}of L){const p=P(id);if(!p)continue;if(k=='row'){p.rows+=1;const d=dk(t),uk=U(p)=='cm'?'cm':'rows',w=dayP(d,p),x=day(d);x[uk]=(x[uk]||0)+1;w.r+=1;useYarn(p,1);if(S.timer)S.timer.last=t;n++;nm=p.name}
  else if(k=='stop'&&S.timer?.pid==id)commit(Math.max(S.timer.start,t));else if(k=='start'){if(S.timer&&S.timer.pid!=id)commit(t);if(!S.timer){S.cur=id;S.timer={pid:id,start:t,last:t,brk:t}}}}
 nvS='';save();if(!$('#sheet').open)render();if(n&&!document.hidden)toast(`Added ${n}${U(P(L.at(-1).p))||' rows'} from your widget`)}
if(NV){document.documentElement.classList.add('nat');
 const sv=save;save=()=>{sv();nvPush()};
 wake=on=>NV.awake(!!on);
 tmNote=async ask=>{if(ask&&S.timer)NV.askNotify();nvPush()};
 navigator.share=async o=>NV.share([o.text,o.url].filter(Boolean).join('\n'));
 window.nvInit=()=>{nvReady=1;nvOps();nvPush()};window.nvSaved=ok=>{if(ok){S.backup=Date.now();save()}toast(ok?'Saved as a file':'Couldn\'t save the file')};
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)nvOps()})}
Object.assign(WA,{nvPin(){NV?.pin?.()}});
