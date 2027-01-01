# 어두운 화면 · 홈 타이머 단추

## 1. 어두운 화면

CSS (새 파일이나 15번 뒤에 그대로):

```css
/* ---------- 어두운 화면 (rs-) : 여기부터 끝까지 그대로 앱에 붙인다. 애니메이션·흐림·그림자 없음 ---------- */
.rs-ov{position:fixed;inset:0;z-index:75;overflow:hidden;background:#120D10;color:#F3E3D3;font-family:var(--f);cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none;opacity:1;transition:opacity .3s ease-out}
.rs-ov.bye{opacity:0;pointer-events:none}
/* 번짐 막기: 보이는 것이 모두 이 안에 있다. 코드가 가끔 --rx, --ry 를 -6px~6px 사이로 바꾼다 */
.rs-in{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;text-align:center;padding:calc(env(safe-area-inset-top) + 21vw) 24px calc(env(safe-area-inset-bottom) + 20px);transform:translate(var(--rx,0px),var(--ry,0px))}
.rs-in p{margin:0}
/* 불 끈 방의 전구 줄. 하나만 켜져 있다 */
.rs-gl{position:absolute;left:-8px;top:env(safe-area-inset-top);width:calc(100% + 16px);height:auto;overflow:visible;fill:none;stroke:#5A4250;stroke-width:1.5;stroke-linecap:round;pointer-events:none}
.rs-gl .lit{fill:#F7CE72;stroke:none}
/* 상태 + 큰 시간 */
.rs-st{display:flex;align-items:center;gap:9px;margin-top:auto!important;font:700 22px/28px var(--f);color:#8FD6A8}
.rs-st:before{content:"";flex:none;width:14px;height:14px;border-radius:50%;background:currentColor}
.rs-t{margin:8px 0 auto!important;font:800 min(22.2vw,13vh,104px)/1 "Pretendard Variable",Pretendard,var(--f);font-variant-numeric:tabular-nums;font-feature-settings:"tnum","case";letter-spacing:-.01em;white-space:nowrap}
.rs-t.l{font-size:min(19vw,13vh,90px)}
/* 작품 */
.rs-nm{max-width:100%;padding-top:10px;font:600 16px/22px var(--f);color:#D9B8C9;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-wrap:balance;overflow-wrap:anywhere}
.rs-r{display:flex;align-items:baseline;justify-content:center;gap:5px;white-space:nowrap;color:#FF9FB5}
.rs-n{font:400 min(17vw,9.5vh,72px)/1.08 var(--j);font-variant-numeric:tabular-nums}
.rs-u{font:700 24px/1 var(--f);color:#D9B8C9}
.rs-l{font:600 18px/25px var(--f);color:#D9B8C9}
.rs-mk{max-width:100%;margin-top:3px!important;font:700 18px/25px var(--f);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-wrap:balance;overflow-wrap:anywhere}
.rs-mk.go{color:#F7CE72}
.rs-l:empty,.rs-mk:empty{display:none}
/* 한 단: 홈의 실뭉치 단추와 거의 같은 자리 */
.rs-add{flex:none;display:grid;justify-items:center;gap:9px;margin-top:6px;padding:10px 30px;border:0;border-radius:28px;background:none;color:inherit;cursor:pointer;touch-action:manipulation}
.rs-add svg{display:block;width:92px;height:92px;overflow:visible;fill:none;stroke:#CF93A8;stroke-width:1.1;stroke-linecap:round;stroke-linejoin:round}
.rs-add .o{fill:#21151B;stroke-width:1.3}
.rs-al{min-width:64px;padding:0 16px;border:1.5px solid #7A566A;border-radius:17px;font:700 17px/31px var(--f);white-space:nowrap}
.rs-add:active svg,.rs-add:active .rs-al{stroke:#FF9FB5;border-color:#FF9FB5}
.rs-add:focus-visible{outline:3px solid #F7CE72;outline-offset:-3px}
.rs-h{flex:none;margin-top:14px!important;font:500 13px/18px var(--f);color:#B3A3AB}
/* 키 작은 화면 */
@media(max-height:700px){.rs-in{padding-top:calc(env(safe-area-inset-top) + 18vw);padding-bottom:calc(env(safe-area-inset-bottom) + 12px)}.rs-st{font-size:19px;line-height:24px}.rs-nm{padding-top:4px;font-size:15px;line-height:20px;-webkit-line-clamp:1}.rs-l,.rs-mk{font-size:16px;line-height:22px}.rs-mk{-webkit-line-clamp:1;margin-top:0!important}.rs-add{margin-top:2px;padding:6px 30px;gap:7px}.rs-add svg{width:72px;height:72px}.rs-al{font-size:16px;line-height:28px}.rs-h{margin-top:8px!important}}
/* 가로로 눕힌 폰: 왼쪽 시간, 오른쪽 작품과 한 단 */
@media(max-height:460px) and (orientation:landscape){.rs-gl{display:none}.rs-in{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);grid-template-rows:1fr auto auto auto auto 1fr;column-gap:24px;justify-items:center;padding:14px 28px}.rs-st{grid-area:1/1/4/2;align-self:end;margin:0 0 50px!important}.rs-t,.rs-t.l{grid-area:1/1/7/2;align-self:center;font-size:min(13vw,30vh);margin:24px 0 0!important}.rs-t.l{font-size:min(11vw,30vh)}.rs-nm{grid-area:1/2;align-self:end}.rs-r{grid-area:2/2}.rs-l{grid-area:3/2}.rs-mk{grid-area:4/2}.rs-add{grid-area:5/2}.rs-h{grid-area:6/1;align-self:end}}
@media(prefers-reduced-motion:reduce){.rs-ov{transition:none}}
```

HTML (글자는 예시. 작품 이름과 메모는 esc() 로 감싼다):

```html
<div class="rs-ov" role="dialog" aria-modal="true" aria-label="어두운 화면">
 <div class="rs-in">
  <svg class="rs-gl" viewBox="0 0 376 84" aria-hidden="true"><path d="M-6 20Q172 86 382 26"/><path d="M20.9 29.2v4M61 40.1v4M101.8 48v4M143.4 52.8v4M185.8 54.6v4M229 53.3v4M272.9 49v4M317.7 41.6v4M361.1 31.7v4"/><circle cx="20.9" cy="38.7" r="5.2"/><circle cx="61" cy="49.6" r="5.2"/><circle cx="101.8" cy="57.5" r="5.2"/><circle cx="185.8" cy="64.1" r="5.2"/><circle cx="229" cy="62.8" r="5.2"/><circle cx="272.9" cy="58.5" r="5.2"/><circle cx="317.7" cy="51.1" r="5.2"/><circle cx="361.1" cy="41.2" r="5.2"/><circle class="lit" cx="143.4" cy="62.3" r="5.6"/></svg>
  <p class="rs-st">뜨는 중</p>
  <p class="rs-t tm">1:15:21</p>
  <p class="rs-nm">모자</p>
  <p class="rs-r"><span class="rs-n">41</span><span class="rs-u">단</span></p>
  <p class="rs-l">39단 남았어요</p>
  <p class="rs-mk">9단 뒤에 색 바꾸기</p>
  <button class="rs-add" type="button" aria-label="하나 더하기"><svg viewBox="0 0 44 44" aria-hidden="true"><path class="o" d="M41.5 25.9C41.1 28.4 40.4 30.9 39 33C37.6 35.1 35.3 37.1 33.1 38.5C30.8 39.9 28.3 40.8 25.8 41.3C23.2 41.9 20.4 42.2 18 41.6C15.6 41.1 13.1 39.6 11.1 38.1C9.1 36.7 7.2 35.2 5.7 33.1C4.2 31 2.8 28.2 2.1 25.7C1.5 23.2 1.3 20.4 1.8 18C2.4 15.5 3.7 12.9 5.3 10.9C6.8 8.9 9 7.3 11.2 6.1C13.3 4.8 15.7 3.7 18.2 3.2C20.6 2.7 23.5 2.6 25.9 3C28.3 3.4 30.7 4.4 32.9 5.7C35 7 37.1 8.8 38.6 10.9C40.1 13 41.2 15.7 41.7 18.2C42.1 20.7 42 23.5 41.5 25.9Z"/><path d="M3.4 17.6Q20 4 37 10.2M3.2 25.1Q22 11 41 19.9M6.1 32.6Q24 20 40.1 28M16.3 40.2Q16 25 24.7 16.5M25.1 40.8Q25.5 31 30.8 25.1"/><path d="M37.5 8.2C42 2.5 47.5 9.5 52.5 4.5S58 .5 60.5 3"/></svg><span class="rs-al">한 단</span></button>
  <p class="rs-h">화면을 만지면 돌아가요</p>
 </div>
</div>
```

- `--rx`, `--ry`: `.rs-ov` 에 넣는다. -6px~6px. 몇 분에 한 번이면 된다(옮길 때 미끄러지지 않고 바로 바뀐다).
- 10시간부터(36000초) `.rs-t` 에 `l` 을 붙인다. 안 붙이면 360 폭에서 화면 밖으로 나간다.
- 남은 단·메모가 없으면 `.rs-l`, `.rs-mk` 를 완전히 빈 글로(빈칸도 없이) 둔다. `:empty` 로 사라진다.
- 지금 단이 메모한 단이면 `.rs-mk` 에 `go`, 글은 `지금 …` (노란 글자).
- `.rs-add` 누르면 전파를 막고 한 단 더하기. cm 작품은 `.rs-al` 이 `1cm`.
- 돌아갈 때 `.rs-ov` 에 `bye`, 300ms 뒤 지운다.
- 덮을 때는 바로 나타난다.

## 2. 홈 (src/js/app/09-room-screen.js 203줄 근처, `.acts` 의 세 번째 단추)

지금 `<button data-a="timer">…</button>` 을 통째로 바꾼다.

뜨는 중:
```html
<button class="tb on" data-a="timer"><i>쉬기</i><span class="ts"><svg viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="4.4"/></svg>뜨는 중</span><b class="tm">0:42:10</b></button>
```
쉬는 중, 오늘 이 작품을 잰 적 있음:
```html
<button class="tb" data-a="timer" aria-label="뜨기 시작"><i><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg></i><span class="ts"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.6.5h2.5v9H1.6zM5.9.5h2.5v9H5.9z"/></svg>쉬는 중</span><b class="tm">0:42:10</b></button>
```
쉬는 중, 잰 적 없음: 위에서 `<b class="tm">…</b>` 대신 `<span>뜨기 시작</span>`, aria-label 은 뺀다.

- 10시간부터 `b.tm` 에 `l`. 1초 박자(16-buttons.js 355줄)는 `.tm` 의 글만 바꾸므로 36000초를 넘길 때 `l` 도 붙여야 한다.
- **멈춘 시간 값이 지금은 없다.** commit() 이 S.timer 를 지우기 때문. 쉴 때 `S.lst={pid,s,d:dk()}` 처럼 마지막으로 잰 초를 남기고, 지금 작품이고 오늘일 때만 보여 준다(다른 작품·다음 날은 "뜨기 시작").
- 그 `S.lst` 를 panel() 의 `el.dataset.k` 비교에도 넣는다(두 곳). 안 넣으면 단추가 안 바뀔 수 있다.
- 다시 누르면 지금 동작대로 0:00:00 부터 센다. 멈춘 시간에서 이어 세게 할지는 따로 정할 일.
- (시안에 같이 넣음, 안 해도 됨) 혼자 있을 때 방 안 "나 0:42:10" 은 같은 시간이 두 번이라 작품에 들인 시간 "나 2시간 52분" 으로. 캔버스 이름표라서 안 바꿔도 단추에는 영향 없다.

CSS (11-small-phone.css 뒤에 오게):

```css
/* ---------- 타이머 단추: 상태 딱지 + 누를 일 + 큰 시간 ---------- */
.acts>button.tb{position:relative}
/* 상태 딱지: 동그라미 위 가장자리에 걸친다. 뜨는 중 = 초록 점, 쉬는 중 = 회색 막대 둘 */
.acts>button.tb>.ts{position:absolute;left:50%;top:-12px;transform:translateX(-50%);z-index:1;display:flex;align-items:center;gap:5px;height:22px;padding:0 9px 0 8px;border-radius:11px;background:var(--hc);box-shadow:var(--sd);font:700 13px/22px var(--f);white-space:nowrap;color:#7A6470}
.acts>button.tb>.ts svg{flex:none;width:10px;height:10px;fill:currentColor}
.acts>button.tb.on>.ts{color:#2F7D55}
:root.night .acts>button.tb>.ts{color:#D0BCC9}
:root.night .acts>button.tb.on>.ts{color:#8FD6A8}
/* 뜨는 중: 동그라미가 초록으로 차고 안에 "쉬기"라고 적는다(막대 그림은 쉬는 중에만 쓴다) */
.acts>button.tb.on>i{background:#2F7D55;color:#fff;font:700 18px/1 var(--f);font-style:normal;padding-top:6px}
:root.night .acts>button.tb.on>i{background:#2F7D55}
.acts>button.tb.on>i>.bk{display:none!important}
/* 이름표 자리의 큰 시간 */
.acts>button.tb>.tm{font:800 min(7.8vw,32px)/26px "Pretendard Variable",Pretendard,var(--f);letter-spacing:-.02em;font-variant-numeric:tabular-nums;font-feature-settings:"tnum","case";white-space:nowrap;color:#7A6470}
.acts>button.tb.on>.tm{color:var(--hi)}
:root.night .acts>button.tb:not(.on)>.tm{color:#D0BCC9}
.acts>button.tb>.tm.l{font-size:min(6.6vw,27px)}
:root:lang(ja) .acts>button.tb>.ts{font-size:12px}
@media(max-height:700px){.acts>button.tb>.ts{top:-8px;height:19px;font-size:12px;line-height:19px}.acts>button.tb.on>i{font-size:16px}}
/* 아주 낮은 화면(360×560 등): 시간이 아래 탭에 가리지 않게 동그라미를 줄인다 */
@media(max-height:590px) and (min-width:340px){.acts>button.tb{gap:1px}.acts>button.tb>i{width:40px;height:40px}.acts>button.tb>i svg{width:20px;height:20px}.acts>button.tb.on>i{font-size:14px;padding-top:7px}.acts>button.tb>.tm{line-height:24px}}
```

## 3. 새 글

| 한국어 | 영어 | 일본어 |
|---|---|---|
| 화면을 만지면 돌아가요 | Touch the screen to go back | 画面にふれると戻ります |
| 어두운 화면 (aria-label) | Dark screen | 暗い画面 |

이미 번역이 있는 글: 뜨는 중, 쉬는 중, 쉬기, 뜨기 시작, 한 단, `{0}{1} 남았어요`, 다 떴어요!, `{0}{1} 뒤에 {2}`, `지금 {0}`. "하나 더하기" 도 홈에서 쓰는 글.
