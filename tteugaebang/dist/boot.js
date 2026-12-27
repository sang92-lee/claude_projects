if(matchMedia('(prefers-color-scheme:dark)').matches||localStorage.getItem('tteu-fd')=='1')document.documentElement.classList.add('night');
// 카톡 안에서 열리면 진짜 브라우저로 옮긴다 (설치와 기록 보관이 거기서만 제대로 된다)
if(/KAKAOTALK/i.test(navigator.userAgent))location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(location.href);
addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.installEv=e;window.onInstallReady&&onInstallReady()});
// 글꼴은 화면을 막지 않고 나중에 입힌다
addEventListener('load',function(){document.querySelectorAll('[data-late]').forEach(function(l){l.media='all'})});
