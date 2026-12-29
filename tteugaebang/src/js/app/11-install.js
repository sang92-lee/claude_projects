/* ---------- 앱 설치 ---------- */
const UA=navigator.userAgent,
isApp=()=>/TteusupApp/.test(UA)||matchMedia('(display-mode:standalone)').matches||navigator.standalone===true,
IOS=/iPhone|iPad|iPod/.test(UA)||(/Macintosh/.test(UA)&&navigator.maxTouchPoints>1),
AND=/Android/.test(UA);
let noInst=false;
try{if(/[?&]install/.test(location.search))localStorage.removeItem('tteu-noinst');noInst=!!localStorage.getItem('tteu-noinst')}catch(e){}
function inst(){
 const e=$('.inst');
 if(!e)return;
 const nv=!!window.TteuNative||/TteusupApp/.test(UA),mv=AND&&isApp()&&!nv&&!noInst,i=!isApp()&&!noInst,l=!S.acct;
 e.hidden=!i&&!l&&!mv;
 e.innerHTML=(l?'<button class="lg" data-a="acIn">로그인</button>':'')+(mv?'<button data-a="apk">위젯 되는 앱으로 옮기기</button><button class="nx" data-a="noinst" aria-label="설치 안내 닫기">×</button>':i?`<button data-a="${AND?'apk':'install'}">앱으로 설치</button><button class="nx" data-a="noinst" aria-label="설치 안내 닫기">×</button>`:'')
}
window.onInstallReady=()=>{inst();if(/[?&]install/.test(location.search)&&!isApp())instSheet()};
const SHARE='<svg viewBox="0 0 24 24"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>',
PLUS='<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',
DOTS='<svg viewBox="0 0 24 24"><path d="M12 5v.1M12 12v.1M12 19v.1" stroke-width="3"/></svg>';
function instSheet(){
 if(AND&&!window.TteuNative)return A.apk();
 if(window.installEv)return sheet(`<h2>앱으로 설치할까요?</h2><p>누르면 폰이 한 번 더 물어봐요. <b>설치</b>를 고르면 홈 화면에 생겨요.</p><button class="btn main" style="width:100%" data-a="doinst">지금 설치</button>`);
 if(IOS)return sheet(`<h2>아이폰에 설치하기</h2><ol class="steps"><li>사파리 아래쪽 공유 버튼을 눌러요${SHARE}</li><li>내려서 ‘홈 화면에 추가’를 골라요${PLUS}</li><li>오른쪽 위 ‘추가’를 눌러요</li></ol><p class="muted">아이폰은 버튼 하나로 설치하는 걸 막아둬서 직접 눌러야 해요. 설치한 뒤에는 홈 화면 아이콘으로 열어서 기록하세요. 공유 버튼에 이 메뉴가 없으면 사파리로 열어주세요.</p>`);
 if(AND)return sheet(`<h2>갤럭시에 설치하기</h2><p>지금 열린 창에서는 바로 설치가 안 돼요. 크롬에서 열면 설치 버튼이 나와요.</p><a class="btn main" style="display:grid;place-items:center;text-decoration:none" href="intent://${location.host}${location.pathname}?install=1#Intent;scheme=https;package=com.android.chrome;end">크롬에서 열기</a><div class="sec">크롬에서도 버튼이 안 나오면</div><ol class="steps"><li>오른쪽 위 점 세 개를 눌러요${DOTS}</li><li>‘홈 화면에 추가’나 ‘앱 설치’를 골라요${PLUS}</li></ol>`);
 sheet(`<h2>컴퓨터에 설치하기</h2><p>크롬 주소창 오른쪽의 설치 아이콘을 누르거나, 폰에서 이 주소를 열어 설치하세요.</p>`)
}
addEventListener('appinstalled',()=>{window.installEv=null;noInst=true;inst();close();toast('설치했어요! 홈 화면에서 열어보세요')});
