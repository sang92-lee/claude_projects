# 뜨숲 알림 — 옮기기용 명세

`DecoratedCustomViewStyle` 안의 가운데 칸. 머리줄과 단추는 폰이 그린다. 지금 `Knit.kt`의 `face()`는 그대로 쓸 수 있다(id 7개 같음).

## 정한 것
| | 뜨는 중 | 쉬는 중 |
|---|---|---|
| 표시 | 꽉 찬 점 10dp + "뜨는 중" | 세로 막대 둘 10×12dp + "쉬는 중" |
| 시간 | `clock` 초록, **굵게**, 흐름 | `still` 회색, **보통 굵기**, 멈춤 |
| 단추 | 한 단 / 쉬기 | 한 단 / 다시 뜨기 |

색을 못 봐도 점·막대 모양, 시간 굵기, 낱말로 갈린다.

## 색 (모두 이미 colors.xml 에 있다)
| 이름 | 밝은 | 어두운 | 쓰는 곳 |
|---|---|---|---|
| w_clk | #2F7D55 | #8FD6A8 | 점, 뜨는 중, 흐르는 시간 |
| w_sub | #7A6470 | #D0BCC9 | 막대, 쉬는 중, 멈춘 시간, 작품 이름 |
| w_ink | #3B2A36 | #F7ECF1 | 현재 단수, 남은 단 |
| w_rim | #333B2A36 | #4DFFFFFF | 펼친 칸 가로줄 1dp |

## 글자 크기
| | 접힘 (dp) | 펼침 |
|---|---|---|
| 시간 | 28 | 44**dp** |
| 현재 23단째 | 18 굵게 | 18sp 굵게 |
| 32단 남았어요 | 14 | 14sp |
| 뜨는 중 / 쉬는 중 | 14 굵게 | 15sp 굵게 |
| 작품 이름 | 14 | 14sp |

- 접힌 칸은 48dp를 넘으면 잘리므로 전부 dp다. 글자를 키운 사람은 펼친 칸에서 커진 글자를 본다.
- 높이(계산값): 접힘 47.2dp, 펼침 125.6dp, 펼침 1.3배 142.2dp.
- 한글 글꼴은 줄이 더 높다. `fallbackLineSpacing="false"`(API 28+)와 `includeFontPadding="false"`를 빼면 접힌 칸이 48dp를 넘는다.

## 줄임 규칙
1. 줄어드는 것은 작품 이름이 먼저다(한 줄, 끝에 …). 시간과 상태 낱말은 줄이지 않는다.
2. 접힘: 이름이 남는 폭을 쓰고 "남은 단"은 제 폭을 지킨다. 목표가 없으면 `left`를 GONE, 이름이 그 자리까지 쓴다.
3. 펼침: 이름은 한 줄을 혼자 쓴다. 단수 줄에서 자리가 모자라면 "남은 단"에 …. 360dp, 1.3배, 네 자리 단수까지는 시안에서 안 줄었다.

## layout/n_small.xml
```xml
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android" android:layout_width="match_parent" android:layout_height="wrap_content" android:orientation="vertical">
    <!-- 시간 | 현재 단수. 글자 밑줄을 맞춘다 -->
    <LinearLayout android:layout_width="match_parent" android:layout_height="wrap_content" android:orientation="horizontal" android:baselineAligned="true">
        <Chronometer android:id="@+id/clock" android:layout_width="wrap_content" android:layout_height="wrap_content" android:maxLines="1" android:includeFontPadding="false" android:fallbackLineSpacing="false" android:fontFeatureSettings="tnum" android:textColor="@color/w_clk" android:textSize="28dp" android:textStyle="bold" />
        <TextView android:id="@+id/still" android:layout_width="wrap_content" android:layout_height="wrap_content" android:maxLines="1" android:includeFontPadding="false" android:fallbackLineSpacing="false" android:fontFeatureSettings="tnum" android:textColor="@color/w_sub" android:textSize="28dp" android:visibility="gone" />
        <TextView android:id="@+id/at" android:layout_width="0dp" android:layout_height="wrap_content" android:layout_weight="1" android:layout_marginStart="12dp" android:gravity="end" android:maxLines="1" android:ellipsize="end" android:includeFontPadding="false" android:fallbackLineSpacing="false" android:textColor="@color/w_ink" android:textSize="18dp" android:textStyle="bold" />
    </LinearLayout>
    <!-- 상태 | 작품 이름 | 남은 단 -->
    <LinearLayout android:layout_width="match_parent" android:layout_height="wrap_content" android:layout_marginTop="-2dp" android:orientation="horizontal" android:gravity="center_vertical" android:baselineAligned="false">
        <LinearLayout android:id="@+id/on" android:layout_width="wrap_content" android:layout_height="wrap_content" android:orientation="horizontal" android:gravity="center_vertical">
            <ImageView android:layout_width="10dp" android:layout_height="10dp" android:src="@drawable/n_dot" android:contentDescription="@null" />
            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:layout_marginStart="6dp" android:maxLines="1" android:includeFontPadding="false" android:fallbackLineSpacing="false" android:text="@string/s_on" android:textColor="@color/w_clk" android:textSize="14dp" android:textStyle="bold" />
        </LinearLayout>
        <LinearLayout android:id="@+id/off" android:layout_width="wrap_content" android:layout_height="wrap_content" android:orientation="horizontal" android:gravity="center_vertical" android:visibility="gone">
            <ImageView android:layout_width="10dp" android:layout_height="12dp" android:src="@drawable/n_bars" android:contentDescription="@null" />
            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:layout_marginStart="6dp" android:maxLines="1" android:includeFontPadding="false" android:fallbackLineSpacing="false" android:text="@string/s_off" android:textColor="@color/w_sub" android:textSize="14dp" android:textStyle="bold" />
        </LinearLayout>
        <TextView android:id="@+id/name" android:layout_width="0dp" android:layout_height="wrap_content" android:layout_weight="1" android:layout_marginStart="10dp" android:maxLines="1" android:ellipsize="end" android:includeFontPadding="false" android:fallbackLineSpacing="false" android:textColor="@color/w_sub" android:textSize="14dp" />
        <TextView android:id="@+id/left" android:layout_width="wrap_content" android:layout_height="wrap_content" android:layout_marginStart="10dp" android:maxLines="1" android:includeFontPadding="false" android:fallbackLineSpacing="false" android:textColor="@color/w_ink" android:textSize="14dp" />
    </LinearLayout>
</LinearLayout>
```

## layout/n_big.xml
```xml
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android" android:layout_width="match_parent" android:layout_height="wrap_content" android:orientation="vertical">
    <LinearLayout android:id="@+id/on" android:layout_width="wrap_content" android:layout_height="wrap_content" android:orientation="horizontal" android:gravity="center_vertical">
        <ImageView android:layout_width="10dp" android:layout_height="10dp" android:src="@drawable/n_dot" android:contentDescription="@null" />
        <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:layout_marginStart="6dp" android:maxLines="1" android:includeFontPadding="false" android:fallbackLineSpacing="false" android:text="@string/s_on" android:textColor="@color/w_clk" android:textSize="15sp" android:textStyle="bold" />
    </LinearLayout>
    <LinearLayout android:id="@+id/off" android:layout_width="wrap_content" android:layout_height="wrap_content" android:orientation="horizontal" android:gravity="center_vertical" android:visibility="gone">
        <ImageView android:layout_width="10dp" android:layout_height="12dp" android:src="@drawable/n_bars" android:contentDescription="@null" />
        <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:layout_marginStart="6dp" android:maxLines="1" android:includeFontPadding="false" android:fallbackLineSpacing="false" android:text="@string/s_off" android:textColor="@color/w_sub" android:textSize="15sp" android:textStyle="bold" />
    </LinearLayout>
    <Chronometer android:id="@+id/clock" android:layout_width="wrap_content" android:layout_height="wrap_content" android:maxLines="1" android:includeFontPadding="false" android:fallbackLineSpacing="false" android:fontFeatureSettings="tnum" android:textColor="@color/w_clk" android:textSize="44dp" android:textStyle="bold" />
    <TextView android:id="@+id/still" android:layout_width="wrap_content" android:layout_height="wrap_content" android:maxLines="1" android:includeFontPadding="false" android:fallbackLineSpacing="false" android:fontFeatureSettings="tnum" android:textColor="@color/w_sub" android:textSize="44dp" android:visibility="gone" />
    <ImageView android:layout_width="match_parent" android:layout_height="1dp" android:layout_marginTop="6dp" android:layout_marginBottom="8dp" android:background="@color/w_rim" android:contentDescription="@null" />
    <TextView android:id="@+id/name" android:layout_width="match_parent" android:layout_height="wrap_content" android:maxLines="1" android:ellipsize="end" android:includeFontPadding="false" android:fallbackLineSpacing="false" android:textColor="@color/w_sub" android:textSize="14sp" />
    <LinearLayout android:layout_width="match_parent" android:layout_height="wrap_content" android:layout_marginTop="4dp" android:orientation="horizontal" android:baselineAligned="true">
        <TextView android:id="@+id/at" android:layout_width="wrap_content" android:layout_height="wrap_content" android:maxLines="1" android:includeFontPadding="false" android:fallbackLineSpacing="false" android:textColor="@color/w_ink" android:textSize="18sp" android:textStyle="bold" />
        <TextView android:id="@+id/left" android:layout_width="0dp" android:layout_height="wrap_content" android:layout_weight="1" android:layout_marginStart="10dp" android:gravity="end" android:maxLines="1" android:ellipsize="end" android:includeFontPadding="false" android:fallbackLineSpacing="false" android:textColor="@color/w_ink" android:textSize="14sp" />
    </LinearLayout>
</LinearLayout>
```

## drawable/n_bars.xml (바꾸기: 막대 사이를 벌렸다)
```xml
<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="10dp" android:height="12dp" android:viewportWidth="10" android:viewportHeight="12"><path android:strokeColor="@color/w_sub" android:strokeWidth="3" android:strokeLineCap="round" android:pathData="M1.5,1.5v9M8.5,1.5v9"/></vector>
```
`n_dot.xml`은 지금 것 그대로.

## 쉬는 중 상태 표시줄 아이콘
지금 `ic_stat_rest.xml` 그대로 쓴다. 24×24, 채움 없음, 선 2, 끝 둥글게, 흰색.
```
M12,3.5a8.5,8.5 0,1 1,-0.01 0zM9.5,8.5v7M14.5,8.5v7
```
