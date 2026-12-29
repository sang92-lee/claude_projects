// 화면을 그리는 파일들. 한국어가 원본이고, 영어·일본어는 번역기(i18n)가 만든 이름.언어.js를 읽는다
(function(){
 var W={en:['Menu','View pattern','Pick a color'],ja:['メニュー','編み図を見る','色を選ぶ']}[LANG];
 W&&['tabs','viewer','cp'].forEach(function(i,k){document.getElementById(i).setAttribute('aria-label',W[k])});
 var sp=document.getElementById('splash');
 if(sp&&LANG!='ko')sp.setAttribute('aria-label',LANG=='ja'?'あみもり':'Knitwood');
 var L=LANG=='ko'?'':'.'+LANG,V=document.currentScript.src.split('?')[1];
 if(L){
  document.querySelector('link[rel=manifest]').href='manifest'+L+'.webmanifest';
  document.querySelector('meta[name=apple-mobile-web-app-title]').content=document.title
 }
 if(LANG=='ja'){
  var f=document.createElement('link');
  f.rel='stylesheet';
  f.href='https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@500;800&display=swap';
  document.head.append(f)
 }
 ['art','doodle','work','stash','draw','nap','town','room','tree','dex','mini','camp','live','app','more','ham','nat','coco','alarm','learn','share','help'].forEach(function(n){document.write('<script src="'+n+L+'.js?'+V+'"></scr'+'ipt>')})
})();
