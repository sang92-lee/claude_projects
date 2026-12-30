/* ---------- 같이 뜬 날 도장판 그림 ----------
   도장은 viewBox가 -32로 시작해서 앱의 paint()가 캔버스로 굽는다. 빈 칸은 글자색(currentColor)을 따라가는 그냥 svg다.
   c 몸 색, d 테두리와 실결 색, l 밝은 실 색. a는 기울기(도) */
const FMSC=[['#F09AAB','#8E4458','#FBD0D8'],['#F2C25B','#8A5F1E','#FBE3A6'],['#9CC4DE','#40677F','#D3E7F2'],['#A9CB8E','#557240','#D9EBC9'],['#C4A8DA','#6E5388','#E6D8F0']],
fmsW=(s,g=0,x=0,z=1)=>`<svg class="fmsi" viewBox="-32 -32 64 64" aria-hidden="true"><g transform="translate(${x} ${x/3}) rotate(${g}) scale(${z})">${s}</g></svg>`,
// 실뭉치 몸: 감긴 실 두 방향과 굴러 나온 실 끝
fmsB=(c,d,l)=>`<path d="M13 15Q19 25 26 20T22 12" fill="none" stroke="${d}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 15Q19 25 26 20T22 12" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle r="21" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M-15-9Q-6-20 8-16" fill="none" stroke="${l}" stroke-width="3.6" stroke-linecap="round"/><path d="M-18-3Q-3-14 16-11M-19 5Q-3-6 19-3" fill="none" stroke="${d}" stroke-width="2.6" stroke-linecap="round"/><path d="M-13 15Q-11 5 -1 1M-4 19Q-2 8 9 3M6 19Q8 11 17 7" fill="none" stroke="${d}" stroke-width="2.6" stroke-linecap="round"/>`,
// 보통 도장
fmsBall=(c,d,l,a=0)=>fmsW(fmsB(c,d,l),a,-3,.96),
// 특별 도장 1: 리본 묶은 실뭉치 (r 리본 색)
fmsBow=(c,d,l,r='#C8506E')=>fmsW(`<g transform="translate(0 4)">${fmsB(c,d,l)}</g><path d="M-2-16Q-10-30-19-26T-17-10Q-11-8-2-14ZM2-16Q10-30 19-26T17-10Q11-8 2-14Z" fill="${r}" stroke="#6B3346" stroke-width="2.6" stroke-linejoin="round"/><path d="M-15-21L-8-17M15-21L8-17" fill="none" stroke="#F9C3CE" stroke-width="2.2" stroke-linecap="round"/><circle cy="-15.500" r="4.800" fill="${r}" stroke="#6B3346" stroke-width="2.6"/>`,0,-2.4,.92),
// 특별 도장 2: 우편함 쪽지에 나오는 코코 주민 얼굴. k 0 보풀이 1 또롱이 2 알록이 3 꾸벅이 4 첫코
fmsFace=k=>{
 const O='#2B2226',p=(f,q)=>`<path d="${q}" fill="${f}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`,
 e=(x,y)=>`<circle cx="${-x}" cy="${y}" r="2.800" fill="${O}"/><circle cx="${x}" cy="${y}" r="2.800" fill="${O}"/>`,
 ck=(x,y)=>`<ellipse cx="${-x}" cy="${y}" rx="3.800" ry="2.600" fill="#F7A6AE"/><ellipse cx="${x}" cy="${y}" rx="3.800" ry="2.600" fill="#F7A6AE"/>`,
 m=(y,w=4)=>`<path d="M${-w} ${y}q${w} 4 ${w*2} 0" fill="none" stroke="${O}" stroke-width="2.600" stroke-linecap="round"/>`,
 n='<path d="M-9 25L9 13M9 25L-9 13" fill="none" stroke="#2B2226" stroke-width="5.600" stroke-linecap="round"/><path d="M-9 25L9 13M9 25L-9 13" fill="none" stroke="#E9C98E" stroke-width="2.400" stroke-linecap="round"/>';
 return fmsW([
  p('#FFFDF8','M-8-21Q0-28 8-21Q18-23 20-14Q28-8 24 1Q28 11 19 15Q15 24 5 21Q-3 27-10 21Q-20 22-21 13Q-29 7-24-2Q-27-13-18-16Q-16-23-8-21Z')+'<path d="M-13-2h7M6-2h7" fill="none" stroke="#2B2226" stroke-width="2.800" stroke-linecap="round"/>'+ck(15,6)+m(6),
  p('#A5C9E4','M-15 27V-10Q-15-28 0-28T15-10V27Z')+'<path d="M-9-14Q-8-21-1-22" fill="none" stroke="#D3E7F2" stroke-width="3.600" stroke-linecap="round"/>'+e(6.500,-6)+ck(10,1)+'<ellipse cy="4" rx="3" ry="3.600" fill="#2B2226"/>',
  p('#F2C25B','M0-28Q4-26 8-11Q26-12 28-7Q27-1 14 7Q20 23 16 26Q11 27 0 18Q-11 27-16 26Q-20 23-14 7Q-27-1-28-7Q-26-12-8-11Q-4-26 0-28Z')+e(6,-1)+ck(12,4)+m(5,3.500),
  p('#FFFDF8','M-10-1Q-16-6-16-13Q-15-28 0-28T16-13Q16-6 10-1Q23 6 23 16Q22 28 0 28T-23 16Q-23 6-10-1Z')+e(6,-15)+ck(10,-9)+m(-9,3)+n,
  p('#F2C25B','M-4-26Q9-29 18-11Q28 9 17 20Q7 27-6 24Q-24 20-22 2Q-19-19-4-26Z')+'<circle cx="-9" cy="-15" r="1.700" fill="#B9803A"/><circle cx="7" cy="-19" r="1.700" fill="#B9803A"/><circle cx="16" cy="13" r="1.700" fill="#B9803A"/>'+e(7,-3)+ck(13,4)+m(5)
 ][k%5])},
// 특별 도장 3: 대바늘 꽂은 큰 실뭉치와 하트 (h 하트 색)
fmsHeart=(c,d,l,h='#FFF4E4')=>fmsW(`<path d="M-25-24L18 20M25-24L-18 20" fill="none" stroke="#6B4636" stroke-width="6.600" stroke-linecap="round"/><path d="M-25-24L18 20M25-24L-18 20" fill="none" stroke="#E6BE8E" stroke-width="2.800" stroke-linecap="round"/><circle cx="-25" cy="-24" r="4" fill="#F2C25B" stroke="#6B4636" stroke-width="2.400"/><circle cx="25" cy="-24" r="4" fill="#F2C25B" stroke="#6B4636" stroke-width="2.400"/><g transform="translate(0 5)">${fmsB(c,d,l)}</g><path d="M0 18C-19 7-12-8-3.500-4.500Q-1-3.500 0-1Q1-3.500 3.500-4.500C12-8 19 7 0 18Z" fill="${h}" stroke="${d}" stroke-width="2.800" stroke-linejoin="round"/>`,0,-1.500,.91),
// 빈 칸: 점선 동그라미. s=1이면 특별한 날 자리라 작은 리본이 비친다
fmsNone=(s=0)=>`<svg class="fmsi" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-dasharray="5.500 6.020"/>${s?'<path d="M29 29Q22 20 17 23T19 35Q24 36 29 31M35 29Q42 20 47 23T45 35Q40 36 35 31M30 34L25 42M34 34L39 42" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="30" r="3.600" fill="currentColor"/>':''}</svg>`,
// i번째 날(1부터)의 도장. 5·15·25일 리본, 10·30·50일 주민 얼굴, 20·40일 하트
fmsAt=i=>{const q=FMSC[(i-1)*2%5],a=[-8,6,-3,10,0][i%5];return i%20==0?fmsHeart(...FMSC[0]):i%10==0?fmsFace(((i/10-1)/2|0)%5):i%5==0?fmsBow(...FMSC[1]):fmsBall(...q,a)},
// 도장판 한 장. 최근 세 줄만 펼치고, 그 앞 도장은 접어 둔다
fmsRow=(f,t,n)=>Array.from({length:t-f},(_,k)=>f+k+1).map(i=>`<i class="${i>n?'no':i%5?'on':'on sp'}">${i>n?fmsNone(i%5==0):fmsAt(i)}</i>`).join(''),
fmsBoard=n=>{const R=(n/5|0)+1,h=Math.max(0,R-3)*5;return`<section class="fms"><h4 class="fmst">코코 주민과 같이 뜬 날<b>${n}일</b></h4>${h?`<details class="fmsd"><summary>앞에 찍은 도장 ${h}개 보기</summary><div class="fmsg" aria-hidden="true">${fmsRow(0,h,n)}</div></details>`:''}<div class="fmsg" role="img" aria-label="도장 ${n}개">${fmsRow(h,R*5,n)}</div><p class="fmsn">${n?'다섯 칸마다 특별한 도장이 찍혀요. 쉬어도 도장은 그대로예요':'같이 뜬 날마다 실뭉치가 하나씩 찍혀요'}</p></section>`};
