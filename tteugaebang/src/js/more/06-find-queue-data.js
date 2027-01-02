/* ---------- 작품 찾기, 뜰 예정 ---------- */
// wkPn 상태마다 펼친 수, wkPf 찾는 동안만 쓰는 펼친 수(지우면 wkN으로 돌아온다)
let wkQ='',wkPn={},wkPf={};
// 다른 탭에서 왔으면 처음 상태로. 작품을 고치고 다시 그릴 때는 펼친 만큼 그대로
const wkNew=()=>{if(!$('#wkl')){wkQ='';wkPn={};wkPf={}}};
const wkNm=t=>String(t||'').normalize('NFC').toLowerCase().replace(/\s/g,''),
wkHit=(p,q)=>!q||wkNm([p.name,p.who,p.note,p.needle,p.size,Y(p.yarn)?.name].join(' ')).includes(q);
const wkSrch=()=>wkNew()||S.projects.length>4?`<label class="srch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/></svg><input data-wq value="${esc(wkQ)}" placeholder="이름, 실, 메모로 찾기" aria-label="작품 찾기" autocomplete="off" enterkeyhint="search"></label>`:(wkQ='','');
document.addEventListener('input',e=>{if(!e.target.matches?.('[data-wq]'))return;wkQ=e.target.value;wkPf={};const l=$('#wkl');if(l){l.innerHTML=wkList();paint(l);works(l);fillImgs(l)}});
document.addEventListener('submit',e=>{
 const f=e.target;
 if(!f.dataset?.pf)return;
 e.preventDefault();
 const n=f.name_?.value||f.elements.namedItem('name').value.trim();
 if(!n)return toast('무엇을 뜰지 적어 주세요');
 const t=f.note.value.trim(),u=(t.match(/https?:\/\/[^\s]+/g)||[]).slice(0,10);
 S.projects.unshift({
  id:uid(),
  name:n,
  rows:0,
  goal:0,
  unit:'row',
  rep:0,
  sec:0,
  status:'plan',
  color:YCOL[S.projects.length%YCOL.length],
  mix:[],
  needle:'',
  note:t.replace(/https?:\/\/[^\s]+/g,'').trim(),
  links:u.map(u=>({u})),
  marks:[],
  photos:[],
  pages:[],
  created:Date.now()
 });
 save();
 close();
 render();
 hap('ok');
 toast('뜰 예정에 적어 뒀어요')
});
// 예정이던 작품은 뜨기 시작한 날부터 센다
const planGo=p=>{if(p.status=='plan'&&!p.rows)p.created=Date.now()};
