// 뜨개인들이 자주 찾는 것들: 부위별로 세기, 겉면·안면, 반복 메모, 도안 링크, 뜬 시간 고치기, 지운 작품 되살리기
/* ---------- 부위별로 세기: 한 단을 누르면 전체랑 지금 부위가 같이 올라간다 ---------- */
const ptNow=p=>p?.part&&(p.parts||[]).find(q=>q.id==p.part),ptTx=(p,q)=>`${esc(q.n)} ${q.v}${q.g?'/'+q.g:''}${U(p)}`;
const mGo=(a,id,t,d)=>gon(a,t,d).replace('<button ',`<button data-id="${id}" `);
const PT={toy:['頭','ボディ','左うで','右うで','左足','右足'],bag:['底','側面','持ち手'],cloth:['後ろ身ごろ','前身ごろ','左そで','右そで','えりぐり'],pair:['左','右'],hat:['ゴム編み','ボディ','目を減らす'],etc:['編みはじめ','まんなか','仕上げ']};
const ptKind=k=>k=='sweater'||k=='vest'?'cloth':k=='sock'||k=='mitten'?'pair':PT[k]?k:'etc';
function ptSheet(id){const p=P(id);if(!p)return;const l=p.parts||[],u=U(p),sg=PT[ptKind(kindOf(p))].filter(n=>!l.some(q=>q.n==n));
 smk('pt',()=>P(id)?ptSheet(id):close()),sheet(`<h2>パーツごとに数える</h2><p>${l.length?'いま編むパーツを選んでおくと、「1段」を押したとき全体といっしょに増えます。':'前身ごろやそでのように分けて編むとき、パーツごとに別々に数えます。全体の段数もそのまま増えます。'}</p>
 ${l.length?`<div class="grp ptl">${l.map(q=>`<div class="gr pt${q.id==p.part?' on':''}"><button class="ptn" data-a="ptPick" data-id="${q.id}" data-p="${id}" aria-pressed="${q.id==p.part}"><i></i><span><b>${esc(q.n)}</b><small>${q.g?q.v>=q.g?'編めました':`あと${q.g-q.v}${u}です`:q.id==p.part?'いま編んでいます':'押すとこのパーツを数えます'}</small></span></button><button class="pts" data-a="ptAdd" data-id="${q.id}" data-p="${id}" data-d="-1" aria-label="${esc(q.n)}をひとつ減らす">−</button><button class="ptv" data-a="ptEd" data-id="${q.id}" data-p="${id}" aria-label="${esc(q.n)}を直す">${q.v}${q.g?`<small>/${q.g}</small>`:''}</button><button class="pts" data-a="ptAdd" data-id="${q.id}" data-p="${id}" data-d="1" aria-label="${esc(q.n)}をひとつ足す">+</button></div>`).join('')}</div>${p.part?`<button class="lk" data-a="ptPick" data-id="" data-p="${id}">パーツなしで全体だけ数える</button>`:''}`:''}
 <h3>パーツを足す</h3>${sg.length?`<div class="pick">${sg.map(n=>`<button type="button" data-a="ptNew" data-id="${id}" data-n="${n}">${n}</button>`).join('')}</div>`:''}<form data-mf="pt" data-id="${id}"><div class="mrow m2"><label class="f">自分で書く<input name="n" maxlength="14" required placeholder="ポケット"></label><button class="btn">追加</button></div></form>`)}
function ptMake(p,n){const q={id:uid(),n,v:0,g:0};(p.parts||=[]).push(q);if(!ptNow(p))p.part=q.id;save();panel();hap('ok');ptSheet(p.id)}
// 단이 오르내릴 때 지금 부위도 같이
const _bump=bump;bump=function(p,d){const b=p?.rows,q=ptNow(p),v=q?.v;if(q)q.v=Math.max(0,Math.round((q.v+d)*10)/10);_bump(p,d);if(q&&p.rows==b){q.v=v;panel()}else if(q&&d>0&&q.g&&v<q.g&&q.v>=q.g){hap('win');setTimeout(()=>toast(`${q.n}、編めました！次のパーツを選んでください`),900)}};
/* ---------- 겉면·안면 ---------- */
const sideOf=p=>p?.side&&U(p)=='段'?((p.rows+1)%2==(p.side==1?1:0)?'表側':'裏側'):'';
/* ---------- 작품 창에 더하는 것 ---------- */
const lkName=u=>{try{const h=new URL(u).hostname.replace(/^www\.|^m\./,'');return/youtu/.test(h)?'YouTube動画':/blog\.naver/.test(h)?'NAVERブログ':/ravelry/.test(h)?'Ravelryの編み図':/instagram/.test(h)?'Instagram':/pinterest|pin\.it/.test(h)?'Pinterest':h}catch(e){return'リンク'}};
const lkUrl=u=>{u=(u||'').trim();if(!u)return'';if(!/^https?:\/\//i.test(u))u='https://'+u;try{const x=new URL(u);return/^https?:$/.test(x.protocol)&&/\../.test(x.hostname)?x.href.slice(0,600):''}catch(e){return''}};
const ptRow=p=>`<div class="grp mrg">${mGo('ptS',p.id,'パーツごとに数える',ptNow(p)?'いま '+ptTx(p,ptNow(p)):p.parts.map(q=>esc(q.n)).join(', '))}</div>`;
const moreTop=p=>`<div class="mrg">${p.parts?.length?'':mGo('ptS',p.id,'パーツごとに数える','前身ごろ、そでのように分けて数えるとき')}${U(p)=='段'?mGo('sideS',p.id,'表側・裏側をお知らせ',p.side?`次の段は${sideOf(p)}です`:'この段がどちら側か迷うとき'):''}</div>`;
const lkRows=p=>(p.links||[]).map((l,i)=>`<div class="ml lnk"><button class="lko" data-a="lkGo" data-id="${p.id}" data-i="${i}"><b>${esc(l.t||lkName(l.u))}</b><small>${esc(l.u.replace(/^https?:\/\/(www\.)?/,'').slice(0,46))}</small></button><button data-a="lkDel" data-id="${p.id}" data-i="${i}" aria-label="${esc(l.t||lkName(l.u))}のリンクを消す">×</button></div>`).join('');
const lkForm=p=>`<form data-mf="lk" data-id="${p.id}"><div class="mrow m2"><label class="f">アドレスを貼りつけ<input name="u" inputmode="url" autocapitalize="off" autocomplete="off" required maxlength="600" placeholder="youtube.com/…"></label><button class="btn">追加</button></div></form>`;
/* ---------- 몇 단마다 되풀이하는 메모 ---------- */
function rmSheet(id){const p=P(id);if(!p)return;const u=U(p),f=(n,t,v,ph)=>`<label class="f">${t}<input name="${n}" type="number" inputmode="numeric" min="0" max="99999" value="${v}" placeholder="${ph}"></label>`;sheet(`<h2>くり返しメモ</h2><p>そでや帽子のように何${u}かごとに目数が変わるとき、一度書くだけで、そのつどひとつずつお知らせします。</p><form data-mf="rm" data-id="${id}"><p class="pl">やること</p><div class="pick seg" data-rm="d">${[['-','目を減らす'],['+','目を増やす'],['','ほかのこと']].map(([v,t],i)=>`<button type="button" data-a="rmD" data-v="${v}" aria-pressed="${!i}">${t}</button>`).join('')}</div><input type="hidden" name="d" value="-"><label class="f" id="rmT" hidden>書くこと<input name="t" maxlength="40" placeholder="なわ編みを交差"></label>
 <div class="two">${f('s',`1回目は何${u}目に`,Math.round(p.rows)+6,'6')}${f('e',`何${u}ごと`,6,'6')}</div><div class="two">${f('n','何回',5,'5')}<span id="rmK">${f('k','一度に何目',2,'2')}</span></div><div id="rmC">${f('c','いま何目ですか？書くと残りの目数もお知らせします','','96')}</div><p id="rmO" class="rmo" role="status"></p><button class="btn main wd">このまま入れる</button></form>`);rmOut()}
function rmList(f){const g=n=>Math.floor(+f.elements.namedItem(n).value||0),d=f.d.value,t=d=='-'?'目を減らす':d=='+'?'目を増やす':f.t.value.trim(),n=Math.min(60,g('n')),e=g('e'),s=g('s');let c=g('c');const o=[];if(s<1||n<1||(n>1&&e<1)||!t)return o;for(let i=0;i<n;i++){let x=t;if(d){x=`${g('k')}${t.replace('目 ','目 ')}`;if(c){c+=(d=='-'?-1:1)*g('k');if(c<1)break;x+=`、これで${c}目`}}if(n>1)x+=` (${i+1}/${n})`;o.push({row:s+i*e,text:x.slice(0,60)})}return o}
function rmOut(){const f=$('#sheet form[data-mf=rm]');if(!f)return;const l=rmList(f),u=U(P(f.dataset.id));$('#rmO').innerHTML=l.length?`<b>${l[0].row}${u}</b> ${esc(l[0].text)}${l.length>1?`<br>${l.length>2?'… ':''}<b>${l.at(-1).row}${u}</b> ${esc(l.at(-1).text)}`:''}`:'空欄をうめると、どうお知らせするかがここに出ます。'}
document.addEventListener('input',e=>{if(e.target.closest?.('form[data-mf=rm]'))rmOut()});
/* ---------- 지운 작품은 30일 동안 남겨둔다 ---------- */
const BIN=30*864e5,binLeft=p=>Math.max(1,Math.ceil((p.del+BIN-Date.now())/864e5));
async function binDrop(p){for(const g of p.pages||[]){await del('blob',g.b);await del('kv','st:'+g.b)}for(const b of p.photos||[])await del('blob',b);if(p.pic)await del('blob',p.pic)}
async function binClean(){const o=(S.bin||[]).filter(p=>Date.now()-p.del>BIN);if(!o.length)return;S.bin=S.bin.filter(p=>!o.includes(p));save();for(const p of o)await binDrop(p)}
const binRow=()=>S.bin?.length?`<button class="lk binl" data-a="binS">消した作品 ${S.bin.length}個</button>`:'';
function binSheet(){smk('bin',binSheet),sheet(`<h2>消した作品</h2><p>消した日から30日間ここにあります。そのあとは完全になくなります。</p><div class="grp">${(S.bin||[]).map(p=>`<div class="gr bnr">${workSvg(kindOf(p),hex(p.color||YCOL[0]))}<span><b>${esc(p.name)}</b><small>${p.rows}${U(p)}、あと${binLeft(p)}日</small></span><button class="btn" data-a="binUp" data-id="${p.id}">元に戻す</button><button class="binx" data-a="binX" data-id="${p.id}" aria-label="${esc(p.name)}を完全に消す">×</button></div>`).join('')||'<div class="gr"><span>空っぽです。</span></div>'}</div>`)}
/* ---------- 뜬 시간 고치기: 켜 둔 채 잊은 시간을 날짜별로 뺀다. 작품의 합계와 달력이 같이 바뀐다 ---------- */
let TC=null;
// old: 날짜별로 나눠 적기 전의 기록
const tcSum=id=>Object.values(S.days).reduce((a,x)=>a+(x?.w?.[id]?.s||0),0),tcMin=(id,k)=>Math.floor((k=='old'?Math.max(0,(P(id)?.sec||0)-tcSum(id)):dayN(k).L.find(q=>q[0]==id)?.[1].s||0)/60),
 tcNow=()=>TC.e[TC.id+'|'+TC.k]??tcMin(TC.id,TC.k),
 tcDays=id=>[...new Set([...Object.keys(S.days),dk()])].filter(k=>k<=dk()&&tcMin(id,k)>0).sort().reverse().slice(0,14).concat(tcMin(id,'old')>0?['old']:[]);
function tcPut(p,k,D){const now=Date.now(),t=S.timer;p.se=now;if(k=='old'){p.sec=Math.max(0,(p.sec||0)+D);return}
 if(t?.pid==p.id){if(D<0&&k==dk()&&dk(t.start)==k&&(now-t.start)/1000>=-D){t.start-=D*1000;t.last=Math.max(t.last,t.start);t.brk=Math.max(t.brk||0,t.start);return}bank(now);t.start=now}
 const x=day(k),w=dayP(k,p),over=tcSum(p.id)>(p.sec||0)+60,s=Math.max(0,w.s+D),d=s-w.s;w.s=s;x.sec=Math.max(0,(x.sec||0)+d);w.e=x.e=now;p.sec=over&&d<0?Math.min(p.sec||0,tcSum(p.id)):Math.max(0,(p.sec||0)+d)}
const tcL=k=>k=='old'?'以前の記録':k==dk()?'今日':k==dk(Date.now()-864e5)?'きのう':dayTxt(k).replace(/ [^ ]+$/,'');
const tcM=t=>hm(t).replace(/(\D)0\D+$/,'$1').trim();
function tcH(){const{id,k,w,f}=TC,L=f=='c'?[k]:[...new Set([k,...tcDays(id)])].sort((a,b)=>a=='old'?1:b=='old'?-1:a<b?1:-1),v=tcNow(),b=tcMin(id,k),B=(d,t)=>`<button type="button" data-a="tcD" data-id="${d}" ${d<0&&!v?'disabled':''}>${t}</button>`;
 return`${w.length>1?`<p class="pl">作品</p><div class="pick">${w.map(i=>`<button type="button" data-a="tcI" data-id="${i}" aria-pressed="${i==id}">${esc(P(i).name)}</button>`).join('')}</div>`:''}<p class="pl">いつ</p><div class="pick">${L.map(q=>`<button type="button" data-a="tcK" data-id="${q}" aria-pressed="${q==k}">${tcL(q)}</button>`).join('')}</div>
 <div class="tcv" aria-live="polite"><b>${tcM(v*60)}</b><small>${v==b?k=='old'?'日ごとの記録を始める前の時間です':'今の記録です':v<b?`${tcM(b*60)}から${tcM((b-v)*60)}引きました`:`${tcM(b*60)}に${tcM((v-b)*60)}足しました`}</small></div>
 <div class="tcb">${B(-60,'−1時間')}${B(-10,'−10分')}${B(-1,'−1分')}${B(60,'+1時間')}${B(10,'+10分')}${B(1,'+1分')}</div><button type="button" class="tcl" data-a="tcD" data-id="0" ${v?'':'style="visibility:hidden"'}>この時間を全部引く</button><button type="button" class="btn main wd" data-a="tcOk">保存</button>`}
function tcR(){const e=$('#tc');if(e)e.innerHTML=tcH()}
Object.assign(A,{ptS:id=>ptSheet(id),ptNew(id,e,el){ptMake(P(id),el.dataset.n)},ptPick(i,e,el){const p=P(el.dataset.p);p.part=p.part==i?'':i;save();panel();hap('tick');ptSheet(p.id)},ptAdd(i,e,el){const p=P(el.dataset.p),q=p.parts.find(q=>q.id==i),d=+el.dataset.d;if(q.v+d<0)return;q.v+=d;hap(d>0?'row':'back');save();panel();ptSheet(p.id)},
 ptEd(i,e,el){const p=P(el.dataset.p),q=p.parts.find(q=>q.id==i);sheet(`<h2>${esc(q.n)}</h2><form data-mf="pe" data-id="${p.id}" data-q="${i}"><label class="f">名前<input name="n" maxlength="14" required value="${esc(q.n)}"></label><p class="pl">ここまで編んだ${U(p)}</p>${step('v',q.v,1)}<p class="pl">目標 <small>なければ空欄のままで</small></p>${step('g',q.g,5)}<button class="btn main wd">保存</button><button type="button" class="btn bad wd" style="margin-top:10px" data-a="ptDel" data-id="${i}" data-p="${p.id}">このパーツを消す</button></form>`)},
 ptDel(i,e,el){const p=P(el.dataset.p);p.parts=p.parts.filter(q=>q.id!=i);if(p.part==i)p.part='';save();panel();ptSheet(p.id)},
 sideS(id){const p=P(id);sheet(`<h2>表側・裏側をお知らせ</h2><p>いま${p.rows}段まで編んだので、次は${p.rows+1}段目です。これから編む段はどちら側ですか？</p><div class="pick seg">${[['表側'],['裏側'],['','表示しない']].map(([v,t])=>`<button data-a="sideV" data-id="${id}" data-v="${v}" aria-pressed="${sideOf(p)==v}">${t||v}</button>`).join('')}</div><p class="muted">最初の画面の段数の上に「次の段は表側」のように出します。輪に編むときはいつも表側なので、必要ありません。</p>`)},
 sideV(id,e,el){const p=P(id),v=el.dataset.v;p.side=v?((p.rows+1)%2==1)==(v=='表側')?1:2:0;save();hap('ok');panel();openP(id)},
 lkGo(id,e,el){const l=P(id).links[+el.dataset.i],u=l&&lkUrl(l.u);if(u)window.open(u,'_blank','noopener,noreferrer')},lkDel(id,e,el){P(id).links.splice(+el.dataset.i,1);save();keepS(()=>openP(id))},
 rmS:id=>rmSheet(id),rmD(_,e,el){const f=el.closest('form'),v=el.dataset.v;f.d.value=v;el.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b==el));$('#rmT').hidden=!!v;$('#rmK').hidden=$('#rmC').hidden=!v;hap('tick');rmOut()},
 secS(id,e,el){const k=el?.dataset.k;TC={id,k:k||(tcMin(id,dk())||!tcDays(id).length?dk():tcDays(id)[0]),e:{},f:k?'c':el?.dataset.r?'r':'p',w:k?dayN(k).L.filter(([i,v])=>P(i)&&v.s>=60).map(q=>q[0]):[id]};
  sheet(`<h2>編んだ時間を直す</h2><p>つけっぱなしだった時間を引いてください。カレンダーの記録も一緒に変わります。</p><div id="tc">${tcH()}</div>`)},
 tcI(id){TC.id=id;tcR()},tcK(k){TC.k=k;tcR()},tcD(d){const q=TC.id+'|'+TC.k,v=tcNow(),n=d=='0'?0:Math.max(0,Math.min(TC.k=='old'?6e5:1440,v+ +d));TC.e[q]=n;hap('tick');tcR()},
 tcOk(){let ch=0,off=0;for(const q in TC.e){const[i,k]=q.split('|'),b=tcMin(i,k),d=TC.e[q]-b;if(d&&P(i)){tcPut(P(i),k,d*60);ch++;off+=d}}const{id,f}=TC;TC=null;if(ch){save();twSoon();tmNote()}hap('ok');
  if(f=='r'){render();const s=dayN(dk()).L.find(q=>q[0]==id)?.[1].s||0;rowsSheet('どのくらい編めましたか？',s>=60?`今日は${tcM(s)}編みました。`:'段数だけ書いて、ゆっくり休んでね。')}else if(f=='c'){close();render()}else openP(id);
  toast(!ch?'時間は変わっていません':off<0?`${tcM(-off*60)}引きました`:'編んだ時間を直しました')},
 binS:binSheet,async binUp(id){const p=(S.bin||[]).find(p=>p.id==id);if(!p)return;S.bin=S.bin.filter(q=>q!=p);delete p.del;S.projects.unshift(p);if(!S.cur&&p.status=='ing')S.cur=p.id;save();close();render();hap('ok');toast(`${p.name}、おかえりなさい`)},
 binX(id){const p=S.bin.find(p=>p.id==id);confirmSheet('完全に消しますか？',`${esc(p.name)}の段数、編み図、写真がすべて消え、元に戻せません。`,'binX2',id)},async binX2(id){const p=S.bin.find(p=>p.id==id);if(!p)return;S.bin=S.bin.filter(q=>q!=p);save();S.bin.length?binSheet():close();render();await binDrop(p)},
 delP(id){confirmSheet('作品を消しますか？',`${esc(P(id).name)}を片づけますか？30日以内なら、「作品」タブの一番下の「消した作品」から元に戻せます。`,'delP2',id)},
 async delP2(id){const p=P(id);if(!p)return;if(S.timer?.pid==id)commit();S.projects=S.projects.filter(x=>x.id!=id);(S.bin||=[]).unshift({...p,del:Date.now()});if(S.cur==id)S.cur=S.projects.find(x=>x.status=='ing')?.id||null;save();close();render();toast('消しました。30日以内なら元に戻せます')}});
// 창을 다시 그려도 보던 자리에 그대로
const keepS=f=>{const s=$('#sheet').scrollTop;f();$('#sheet').scrollTop=s};
document.addEventListener('submit',e=>{const f=e.target,k=f.dataset?.mf;if(!k)return;e.preventDefault();const d=Object.fromEntries(new FormData(f)),p=P(f.dataset.id),n=x=>Math.max(0,Math.floor(+x||0));if(!p)return;
 if(k=='pt'&&d.n.trim())ptMake(p,d.n.trim());
 if(k=='pe'){const q=p.parts.find(q=>q.id==f.dataset.q);Object.assign(q,{n:d.n.trim()||q.n,v:n(d.v),g:n(d.g)});save();panel();hap('ok');ptSheet(p.id)}
 if(k=='lk'){const u=lkUrl(d.u);if(!u)return toast('アドレスをもう一度確認してください。youtube.comのように点が必要です');(p.links||=[]).push({u});save();hap('ok');keepS(()=>openP(p.id))}
 if(k=='rm'){const l=rmList(f);if(!l.length)return toast('残りの空欄もうめてください');(p.marks||=[]).push(...l);save();panel();hap('ok');openP(p.id);toast(`メモを${l.length}個入れました`)}
});
// 안드로이드 앱(위젯이 되는 판) 받기
Object.assign(A,{apk(){sheet(`<h2>Androidアプリを入手</h2><p>ホーム画面ウィジェットと「編み中」タイマーが使えるアプリです。Androidではこのアプリひとつで大丈夫です。</p><div class="grp"><div class="gr"><b>1. ダウンロードしたファイルを押してインストールします</b><small>スマホに「提供元不明のアプリ」と聞かれたら、このブラウザだけ許可してください。</small></div><div class="gr"><b>2. アプリでログインします</b><small>${S.acct?`${esc(S.acct)}のアカウントでログインすると、いまの記録がそのまま移ります。`:'先にここでアカウントを作っておくと、いまの記録がそのまま移ります。'}</small></div><div class="gr"><b>3. 設定からウィジェットを置きます</b><small>アプリを開かなくても、ホーム画面で一段書けます。</small></div></div><a class="btn main wd" href="tteusup.apk" download>アプリのファイルを入手（1.8MB）</a>`)}});
binClean();

// 내 바늘: 가진 바늘을 적어 둔다. 같은 바늘을 또 사지 않게
const NDK={k:'棒針',r:'輪針',c:'かぎ針'};
const ndBox=()=>{const L=(S.ndl||[]).slice().sort((a,b)=>'krc'.indexOf(a.t)-'krc'.indexOf(b.t)||a.mm-b.mm);return`<div class="ndh"><h2>針</h2><button class="btn" data-a="ndEd">針を入れる</button></div>${L.length?`<div class="ndls">${L.map(n=>`<button data-a="ndEd" data-id="${n.id}"><b>${NDK[n.t]||NDK.k} ${esc(n.mm)}mm</b>${n.len||n.note?`<small>${[n.len,n.note].filter(Boolean).map(esc).join(', ')}</small>`:''}</button>`).join('')}</div>`:'<p class="muted ndp0">持っている針を書いておくと、同じ針をまた買わずにすみます。</p>'}`};
function ndSheet(id){const n=(S.ndl||[]).find(q=>q.id==id)||{t:'k',mm:'4'};smk('nd',()=>ndSheet(id));sheet(`<h2>${id?'針を直す':'針を入れる'}</h2><div class="ndf" data-id="${id||''}"><div class="ezt" role="tablist" aria-label="針の種類">${Object.entries(NDK).map(([k,v])=>`<button type="button" role="tab" data-a="ndK" data-id="${k}" aria-selected="${k==n.t}">${v}</button>`).join('')}</div><label class="ndl1"><span>太さ</span><select id="nd_mm">${NDL.map(r=>`<option value="${r[0]}" ${r[0]==n.mm?'selected':''}>${r[0]}mm</option>`).join('')}</select></label><label class="ndl1"><span>長さ</span><input id="nd_len" maxlength="12" value="${esc(n.len||'')}" placeholder="80cm" autocomplete="off"></label><label class="ndl1"><span>メモ</span><input id="nd_note" maxlength="30" value="${esc(n.note||'')}" placeholder="竹、2組" autocomplete="off"></label></div><button class="btn main wd" data-a="ndSave">保存</button>${id?'<button class="btn wd" data-a="ndDel">リストから外す</button>':''}`)}
Object.assign(A,{ndEd(id){ndSheet(id)},ndK(k,e,el){el.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b==el))},
 ndSave(){const f=$('#sheet .ndf'),id=f.dataset.id,o={t:f.querySelector('[aria-selected=true]').dataset.id,mm:$('#nd_mm').value,len:$('#nd_len').value.trim(),note:$('#nd_note').value.trim()};S.ndl=S.ndl||[];const q=id&&S.ndl.find(n=>n.id==id);q?Object.assign(q,o):S.ndl.push({id:Date.now().toString(36),...o});save();close();render();toast(q?'針を直しました':'針を入れました')},
 ndDel(){const id=$('#sheet .ndf').dataset.id;S.ndl=(S.ndl||[]).filter(n=>n.id!=id);save();close();render();toast('針をリストから外しました')}});
