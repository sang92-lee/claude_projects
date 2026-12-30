# 뜨숲 위젯 옮기기 (dp·sp, 색은 안드로이드 #AARRGGBB)

어두운 색은 `values-night/colors.xml` 로 나누면 XML 색은 저절로 바뀐다. 단, 코드에서 `setTextColor(정수)`로 넣은 색은 안 바뀌니 `c.getColor(R.color.…)`로 읽고, 어두운 모드가 바뀔 때 위젯을 다시 그린다.

## 색

| 이름 | 밝은 | 어두운 | 쓰는 곳 |
|---|---|---|---|
| card | #FFFFFF | #35273F | 카드 바탕 |
| ink | #3B2A36 | #F7ECF1 | 작품 이름, 빈 안내 |
| sub | #7A6470 | #D0BCC9 | 남은 단, 단위, 오늘 |
| num | #C24D6B | #FFF1F4 | 큰 단수, 쉴 때 페이스 그림 |
| clk | #2F7D55 | #8FD6A8 | 시계 |
| soft | #F8EEEB | #51405D | 재생 단추 바탕 |
| ic | #C24D6B | #FFC3D0 | 재생·멈춤 그림 |
| trk / bar | #F3E8E4 / #C24D6B | #51405D / #F08CA3 | 목표 막대 바탕 / 채움 |
| sky1 → sky2 | #5B4A78 → #A87A82 | #2B2145 → #6A4E6E | 왼쪽 벽 (위 → 아래) |
| floor | #FFF0DF | #806579 | 왼쪽 바닥 |
| wire / bulb | #8E7398 / #FFD98A | #7A6488 / #F2C878 | 전구 줄 / 전구 |
| hem / rib | #F8EEEB / #DDBFC0 | #51405D / #7C6689 | 밑단, 쉴 때 |
| hem_i / hem_s | #3B2A36 / #7A6470 | #F7ECF1 / #D9C6D2 | 밑단 숫자 / 작은 글자, 쉴 때 |
| hem_on / rib_on | #FCDDE3 / #E58DA0 | #6A3A55 / #B0647F | 밑단, 재는 중 |
| hem_on_i / hem_on_s | #A93553 / #7A4A58 | #FFD3DC / #F0C4CF | 밑단 숫자·그림 / 작은 글자, 재는 중 |
| un / un_line / un_i | #FFFFFF / #DDC6C4 / #7A6470 | #51405D / #8D7799 / #E6D6E0 | −1 단추 바탕 / 테두리 / 글자 |
| rim | #333B2A36 | #4DFFFFFF | 실뭉치 테두리 |
| pill / pill_i | #FFF9EF / #3B2A36 | #35273F / #F7ECF1 | 작은 위젯 페이스 딱지 |
| shade | #00000000 | #1A000000 | 작은 위젯 실 색 눌러 주기 |

칭호 라벨은 두 모드가 같다. 글자 #4B3345, 바늘땀 #D9788C.
- 기본: 바탕 #FFF4E0, 테두리 #B98F6B
- t:1: 바탕 #FBD9DF, 테두리 #B4667A
- t:2: 바탕 #FBE09A, 테두리 #A87B2C

## 큰 위젯 (4×2)

```
root FrameLayout  바탕 card, 둥글기 26
└ LinearLayout 가로, baselineAligned=false
  ├ scene FrameLayout  폭 0 / 무게 38
  │ ├ LinearLayout 세로: 벽 무게 62 + 바닥 무게 38   (칭호 없으면 70 + 30)
  │ ├ ImageView 전구 줄   폭 전체 × 24, 위, fitXY
  │ ├ ImageView 전구      폭 전체 × 24, 위, fitXY
  │ └ LinearLayout 세로, 여백 좌우 6 / 위 10 / 아래 9 (칭호 없으면 아래 6)
  │   ├ ImageView me   폭 전체, 높이 0 / 무게 1, fitCenter
  │   └ FrameLayout label  wrap × wrap, 가운데, 위 여백 3
  └ right FrameLayout  폭 0 / 무게 62
    ├ LinearLayout body 세로
    │ ├ LinearLayout top 세로, 높이 0 / 무게 1, 여백 왼 14 / 오른 12 / 위 8 (낮은 위젯은 6)
    │ │ ├ LinearLayout 가로, 세로 가운데
    │ │ │ ├ LinearLayout 세로, 폭 0 / 무게 1: name, left 또는 clock
    │ │ │ └ FrameLayout go 58×44: 가운데에 원 36×36(soft) + 그림 18×18
    │ │ ├ LinearLayout 가로, 높이 0 / 무게 1, 세로 가운데
    │ │ │ ├ LinearLayout 세로, 폭 0 / 무게 1, 오른 여백 8
    │ │ │ │ ├ LinearLayout 가로 (글자 밑줄 맞춤): rows, unit(왼 여백 4)
    │ │ │ │ └ today
    │ │ │ └ FrameLayout add 58×58
    │ │ └ ProgressBar 높이 6, 위 4 / 아래 8 (낮은 위젯은 위 2 / 아래 6)
    │ └ FrameLayout hem 높이 32
    │   ├ ImageView rib 높이 5, 위
    │   └ LinearLayout 가로, 위 여백 5, 왼 13 / 오른 70, 세로 가운데: 그림 18, pace(왼 5), per(왼 1), undo_hint
    ├ FrameLayout undo 58×44, 오른쪽 아래, 오른 여백 12
    │ └ TextView 38×21, 아래 가운데, 아래 여백 3
    └ empty LinearLayout 세로, 가운데, 여백 14 (평소 GONE)
```

- "낮은 위젯"은 높이 160dp 미만, "좁은 위젯"은 폭 300dp 미만이다.
- 재생, 한 단, −1 은 모두 폭 58이고 오른 여백 12라서 가운데가 세로로 한 줄에 맞는다.
- −1 의 누르는 자리(44)는 밑단(32)보다 12 높이 올라와 목표 막대와 겹친다. 막대는 누르는 것이 아니라서 괜찮다. "한 단"과는 317×176 에서 약 14dp, 280×150 에서 약 3dp 떨어진다.

### 글자

모두 한 줄(maxLines 1), ellipsize end, includeFontPadding false.

| id | 크기 | 굵기 | 색 |
|---|---|---|---|
| name | 15sp | 굵게 | ink |
| left | 12sp, 위 2 | 보통 | sub |
| clock | 13sp, 위 2 | 굵게 | clk |
| rows | 34dp (네 글자부터 28dp) | 굵게 | num |
| unit | 13sp | 굵게 | sub |
| today | 12sp | 보통 | sub |
| plus | 14dp (다섯 글자부터 13dp) | 굵게 | 실 색에 따라 #3B2A36 / #FFFFFF |
| pace | 15sp | 굵게 | hem_i / hem_on_i |
| per | 12sp | 보통 | hem_s / hem_on_s |
| undo_hint | 12sp, 폭 0 / 무게 1, 오른쪽 맞춤 | 보통 | hem_s / hem_on_s |
| −1 | 12dp | 굵게 | un_i |
| label | 12sp (두 줄이면 11sp), 가운데, maxLines 2 | 굵게 | #4B3345 |
| empty | 14sp, 가운데, 여러 줄, 위 10 | 보통 | ink |

rows·plus·−1 은 자리가 정해져 있어 일부러 sp 가 아닌 dp 다.

### 상태

- 재는 중: left GONE, clock 보임, 그림은 ic_stop, hem·rib·pace·per·페이스 그림을 on 색으로.
- 목표 없음: left 와 bar 를 GONE.
- 페이스 없음: 페이스 그림·pace·per GONE, undo_hint "되돌리기"/"Undo"/"戻す" 보임. 밑단이 비어 보이지 않게 하려는 것. 페이스가 있으면 undo_hint GONE.
- 오늘 0단: today GONE.
- 칭호 없음: label GONE, 벽·바닥 비율과 아래 여백을 바꾼다. 비율은 벽·바닥 묶음을 두 벌 두고 보이기로 바꾼다.
- 긴 칭호: 한글 9글자, 영어 13글자부터 가운데에 가장 가까운 빈칸을 줄바꿈으로 바꿔 넣는다. 안드로이드가 알아서 접으면 낱말 중간에서 끊길 수 있다.
- 좁은 위젯에서 단위가 세 글자 이상("rows")이고 단수가 세 글자 이상이면 unit GONE.
- 낮은 위젯: add 의 위아래 여백 3 으로 실뭉치를 52 로. add 의 자식은 match_parent 이고 fitCenter 여야 찌그러지지 않는다.
- 단수 0: undo 는 눌러도 아무 일이 없게.
- 작품 없음: body·undo GONE, empty 보임. 실뭉치 44(#E8758F 원 + 실 가닥 + 가운데 가닥) 아래 글자.

## 작은 위젯 (2×2)

```
root FrameLayout
├ ImageView bg     전체, solid.xml(둥글기 26), 실 색 틴트
├ ImageView shade  전체, 둥글기 26, 색 shade
├ ImageView strands_big  76×76, 오른쪽 위 (작품 없음이면 GONE)
├ ImageView ground      높이 30, 아래, #1F3B2A36, 아래 두 모서리 둥글기 26
├ ImageView me     전체, 여백 왼 64 / 위 52 / 오른 8 / 아래 5, fitEnd
├ LinearLayout body 세로, 여백 왼 15 / 위 12 / 오른 10
│ ├ 가로: rows 36dp 굵게 + unit 14sp 굵게(왼 3)
│ ├ left 12sp 보통
│ └ clock 13sp 굵게
├ LinearLayout pace_box 가로, 왼쪽 아래, 왼 10 / 아래 9, 안여백 9·4, 바탕 pill, 둥글기 12, 테두리 1 #333B2A36
│ └ pace 13sp 굵게 + per 11sp 보통(왼 1), 색 pill_i
└ empty TextView 12sp, 여백 14
```

rows·unit·left·clock·empty 색은 실 색에 따라 #3B2A36 / #FFFFFF. strands_big 은 왼쪽·오른쪽 위 모서리 밖으로 나가는 선이라 그림의 오른쪽 위가 카드 둥근 모서리에 걸린다. API 31 부터는 폰이 모서리를 잘라 주지만, 그 아래에서는 선이 삐져나오니 GONE 으로 둔다.

실 색 기준: 지금 코드의 `> 165` 를 `> 140` 으로 낮추기를 권한다. 분홍 #E8758F 에 흰 글자는 대비 2.8, 진한 글자는 4.7 이다.

## 모양 조각

- sky: 세로 그라데이션 sky1→sky2, 왼쪽 위 둥글기 26. floor: 단색, 왼쪽 아래 26.
- hem: 단색, 오른쪽 아래 26. 쉴 때와 재는 중 두 벌.
- rib: 바탕이 투명한 가로 점선. `shape="line"`, stroke 폭 5, dashWidth 3, dashGap 5. ImageView 높이 5. (위젯에서는 그냥 `View` 를 못 쓴다.)
- label 바탕: 둥글기 4, 테두리 1. 글자 여백 좌우 10, 위아래 3.
- 바늘땀: ImageView 폭 2, 높이 match_parent, 위아래 여백 3, 왼쪽 4 와 오른쪽 4 에 하나씩, fitXY.
- −1 바탕: un, 둥글기 11, 테두리 1 un_line.
- 실뭉치: 원(실 색 틴트) → 실 가닥 → 테두리(원, 테두리 2 rim, 속은 투명) → 글자 순서로 겹친다.
- bar: 바탕 trk 둥글기 3, 채움 bar 둥글기 3 (clip).

점선은 API 28 아래에서 이어진 선으로 보일 수 있다 (minSdk 26).

## 그림 path

| 이름 | viewport | 그리기 | path |
|---|---|---|---|
| ic_play | 24×24 | 채움 ic | `M8,5l11,7 -11,7z` (지금 것) |
| ic_stop | 24×24 | 채움 ic | `M7,5h3.5v14H7zM13.5,5H17v14h-3.5z` (지금 것) |
| ic_pace | 24×24 | 선 2, 끝 둥글게 | `M12,6.5a7.3,7.3 0,1 1,-0.01 0zM10,2.8h4M12,2.8v3.5M18.3,6.7l1.4,-1.4M12,14l2.8,-3` |
| strands | 40×40 | 선 2, 끝 둥글게, #33401A28 | `M6,11.5Q19.5,3.5 33.5,11M9.5,7.5Q20,2.5 29.5,6.5M4,28.5Q19,24.5 36.5,28.5M7.5,33.5Q20,29.5 31,34.5` |
| 빈 안내의 가운데 가닥 | 40×40 | strands 에 더함 | `M3,19.5Q20,14 37,20` |
| wire | 120×24 | 선 1.5, wire | `M0,5Q20,17 40,9T80,8T120,6` |
| bulbs | 120×24 | 채움 bulb | `M10,10a3,3 0,1 0,6 0a3,3 0,1 0,-6 0zM34,12.5a3,3 0,1 0,6 0a3,3 0,1 0,-6 0zM58,6a3,3 0,1 0,6 0a3,3 0,1 0,-6 0zM82,11a3,3 0,1 0,6 0a3,3 0,1 0,-6 0zM104,14a3,3 0,1 0,6 0a3,3 0,1 0,-6 0z` |
| stitch | 2×17 | 선 2, 끝 각지게, #D9788C | `M1,1V4M1,7V10M1,13V16` |
| strands_big | 76×76 | 선 4, 끝 둥글게, #1F3B2A36 | `M20,-4Q28,34 80,44M38,-4Q46,20 80,27M57,-4Q62,8 80,11` |

wire 는 왼쪽 위 둥근 모서리에 살짝 걸린다. API 31 아래에서 삐져나오면 시작을 `M9,8` 로 바꾼다.
