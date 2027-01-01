// 쓰는 말: 고른 말, 아니면 폰 언어. 고르기 전부터 쓰던 사람은 한국어 그대로
window.LANG=(function(){
 try{var v=localStorage.getItem('tteu-lang');if(/^(ko|en|ja)$/.test(v))return v;if(localStorage.getItem('tteugaebang'))return'ko'}catch(e){}var l=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'']).map(function(x){return x.slice(0,2)}).filter(function(x){return/^(ko|en|ja)$/.test(x)});
 var w=l[0]||'en';
 try{localStorage.setItem('tteu-lang',w)}catch(e){}return w
})();
window.LANGS=[['ko','한국어'],['en','English'],['ja','日本語']];
document.documentElement.lang=LANG;
// 서버가 붙여 보내는 기본 이름과 화면 밖의 말
window.SRVT={
 en:{'뜨친':'Knit pal','이사 간 뜨친':'A pal who moved','뜨는 중인 것':'Something on the needles'},
 ja:{'뜨친':'編みとも','이사 간 뜨친':'引っこした編みとも','뜨는 중인 것':'編みかけの作品'}
}[LANG];
// 날씨를 볼 첫 도시 (내 위치를 켜기 전)
window.LOC0=(function(){
 var T={
  'Asia/Seoul':['서울',37.57,126.98],
  'Asia/Tokyo':[LANG=='ja'?'東京':'Tokyo',35.68,139.69],
  'America/New_York':['New York',40.71,-74],
  'America/Chicago':['Chicago',41.88,-87.63],
  'America/Denver':['Denver',39.74,-104.99],
  'America/Los_Angeles':['Los Angeles',34.05,-118.24],
  'America/Toronto':['Toronto',43.65,-79.38],
  'Europe/London':['London',51.51,-.13],
  'Europe/Paris':['Paris',48.86,2.35],
  'Europe/Berlin':['Berlin',52.52,13.4],
  'Australia/Sydney':['Sydney',-33.87,151.21],
  'Asia/Singapore':['Singapore',1.35,103.82]
 },
 z='';
 try{z=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}var c=LANG=='ko'?T['Asia/Seoul']:z=='Asia/Seoul'?['Seoul',37.57,126.98]:T[z]||T[LANG=='ja'?'Asia/Tokyo':'America/New_York'];
 window.CITYW=LANG=='ko'?null:Object.keys(T).filter(function(k){return LANG!='ja'||k!='Asia/Seoul'}).map(function(k){return k=='Asia/Seoul'?['Seoul',37.57,126.98]:T[k]});
 if(LANG=='ja')CITYW=[['札幌',43.06,141.35],['仙台',38.27,140.87],['東京',35.68,139.69],['名古屋',35.18,136.91],['大阪',34.69,135.5],['広島',34.39,132.46],['福岡',33.59,130.4],['那覇',26.21,127.68]];
 return{n:c[0],la:c[1],lo:c[2]}
})();
if(LANG!='ko')document.title=LANG=='ja'?'あみもり':'Knitwood';
// 화면은 늘 밝게. 브라우저가 색을 억지로 어둡게 바꿀 때만 어두운 화면으로 맞춘다
if(localStorage.getItem('tteu-fd')=='1')document.documentElement.classList.add('night');
if(/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent))document.querySelector('meta[name=color-scheme]').content='light';
// 카톡 안에서 열리면 진짜 브라우저로 옮긴다 (설치와 기록 보관이 거기서만 제대로 된다)
if(/KAKAOTALK/i.test(navigator.userAgent))location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(location.href);
addEventListener('pointerdown',function(){document.documentElement.classList.add('ptr')},true);
addEventListener('keydown',function(e){if(e.key=='Tab')document.documentElement.classList.remove('ptr')},true);
addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.installEv=e;window.onInstallReady&&onInstallReady()});
// 글꼴은 화면을 막지 않고 나중에 입힌다
addEventListener('load',function(){document.querySelectorAll('[data-late]').forEach(function(l){l.media='all'})});
