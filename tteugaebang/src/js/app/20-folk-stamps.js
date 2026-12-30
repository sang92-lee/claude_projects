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
// 특별 도장 2: 우편함 쪽지에 나오는 코코 주민 얼굴. k 0 소매 1 실나무 2 덜뜬이 3 모자집 도토리 4 바늘도치
fmsFace=k=>{const P=dPic(FMN[k%5][1]);return P?`<svg class="fmsi" viewBox="-32 -32 64 64" aria-hidden="true"><image href="${P.u('st')}" x="-24" y="-24" width="48" height="48"/></svg>`:fmsFaceNew(k)},
fmsW2=(s,g=0,x=0,z=1,y=x/3)=>`<svg class="fmsi" viewBox="-32 -32 64 64" aria-hidden="true"><g transform="translate(${x} ${y}) rotate(${g}) scale(${z})">${s}</g></svg>`,
fmsFaceNew=k=>{
 const O='#2B2226',p=(f,q)=>`<path d="${q}" fill="${f}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`,
 s=(q,w=2.8,c=O)=>`<path d="${q}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
 e=(x,y,cx=0)=>`<circle cx="${cx-x}" cy="${y}" r="2.800" fill="${O}"/><circle cx="${cx+x}" cy="${y}" r="2.800" fill="${O}"/>`,
 ck=(x,y,cx=0)=>`<ellipse cx="${cx-x}" cy="${y}" rx="3.800" ry="2.600" fill="#F7A6AE"/><ellipse cx="${cx+x}" cy="${y}" rx="3.800" ry="2.600" fill="#F7A6AE"/>`,
 nd=(a,b,x,y,c)=>s(`M${a} ${b}L${x} ${y}`,5.6)+s(`M${a} ${b}L${x} ${y}`,2.4,'#F2C25B')+`<circle cx="${x}" cy="${y}" r="3.600" fill="${c}" stroke="${O}" stroke-width="2.400"/>`;
const Z=[[0,3,.8],[0,4,.84],[0,2,.9],[0,4,.78],[-1,5,.84]][k%5];
 return fmsW2([
  // 소매: 목 고무단 위로 나온 그루터기 머리, 축 처진 파란 어깨
  p('#9CC4E4','M-28 28Q-28 12-14 9H14Q28 12 28 28Z')+s('M9-22Q10-29 16-30')+p('#A9CF8B','M16-30Q22-34 25-28Q20-25 16-30Z')+p('#A9744F','M-13 4L-12-20Q0-25 12-20L13 4Z')+'<ellipse cy="-20" rx="11.500" ry="3.600" fill="#FFF1CF" stroke="#2B2226" stroke-width="2.400"/>'+s('M-9-8h6M3-8h6')+ck(10,-2)+s('M-2-1h4',2.4)+p('#FFF1CF','M-16 3H16Q20 8 16 13H-16Q-20 8-16 3Z')+s('M-8 5V11M0 5V11M8 5V11',2.2),
  // 실나무: 초록 실뭉치 머리와 바늘 두 개, 아래에 나무 얼굴
  nd(-6,-12,-17,-28,'#E8694F')+nd(6,-12,17,-28,'#9CC4E4')+p('#A9744F','M-11 4L-14 28H14L11 4Z')+p('#A9CF8B','M0-27A17 17 0 1 1-.1-27Z')+s('M-14-14Q-3-20 14-16M-16-7Q-2-13 16-9M-13 1Q0-5 14-2',2.2,'#FFFFFF')+e(5,15)+ck(8.500,21)+s('M-3 21q1.500 2 3 0q1.500 2 3 0',2.2),
  // 덜뜬이: 윗단 코에 바늘이 꽂힌 초록 편물
  p('#A9CF8B','M-20 26L-21-12Q-18-22-14-12Q-10-22-7-12Q-3-22 0-12Q4-22 7-12Q11-22 14-12Q18-22 21-12L20 26Z')+nd(27,-19,-26,-14,'#E8694F')+s('M-21-12Q-18-22-14-12Q-10-22-7-12Q-3-22 0-12Q4-22 7-12Q11-22 14-12Q18-22 21-12',3)+e(8,2)+ck(14,10)+'<ellipse cy="11" rx="2.600" ry="3.400" fill="#2B2226"/>',
  // 모자집 도토리: 문 달린 분홍 모자, 졸린 눈
  p('#F2C25B','M-17 4Q-18 22 0 29Q18 22 17 4Z')+p('#F7A6AE','M-22-2Q-22-25 0-25T22-2Z')+p('#FFF1CF','M-3-31A5.500 5.500 0 1 1-2.900-31Z')+p('#A9744F','M-4.500-3V-12Q0-17 4.500-12V-3Z')+p('#F2C25B','M10-16h7v7h-7Z')+p('#FFF1CF','M-23-4H23Q27 2 23 8H-23Q-27 2-23-4Z')+s('M-12-2V6M0-2V6M12-2V6',2.2)+s('M-11 13q3.500 3.500 7 0M4 13q3.500 3.500 7 0')+ck(12,20)+s('M-2.500 21q2.500 2 5 0',2.4),
  // 바늘도치: 왼쪽을 보는 뾰족한 코, 보라 등, 등에 난 바늘, 성난 눈썹
  nd(6,-10,2,-29,'#E8694F')+nd(14,-8,17,-29,'#F2C25B')+nd(21,-2,29,-20,'#9CC4E4')+p('#FFF1CF','M-29 8Q-18-14 4-15Q26-12 27 8Q26 26 4 27H-10Q-22 24-29 8Z')+p('#C8A2DC','M2-15Q26-12 27 8Q26 26 6 27L1 20L7 13L0 6L6-1L-1-8Z')+'<circle cx="-28" cy="8" r="3.600" fill="#2B2226"/>'+s('M-21-4L-14 0M-3-4L-9 0',3)+e(5.500,5,-11.500)+ck(8.500,12,-10)+s('M-15 19q4-4 8 0')
 ][k%5],0,Z[0],Z[2],Z[1])},
// 특별 도장 3: 대바늘 꽂은 큰 실뭉치와 하트 (h 하트 색)
fmsHeart=(c,d,l,h='#FFF4E4')=>fmsW(`<path d="M-25-24L18 20M25-24L-18 20" fill="none" stroke="#6B4636" stroke-width="6.600" stroke-linecap="round"/><path d="M-25-24L18 20M25-24L-18 20" fill="none" stroke="#E6BE8E" stroke-width="2.800" stroke-linecap="round"/><circle cx="-25" cy="-24" r="4" fill="#F2C25B" stroke="#6B4636" stroke-width="2.400"/><circle cx="25" cy="-24" r="4" fill="#F2C25B" stroke="#6B4636" stroke-width="2.400"/><g transform="translate(0 5)">${fmsB(c,d,l)}</g><path d="M0 18C-19 7-12-8-3.500-4.500Q-1-3.500 0-1Q1-3.500 3.500-4.500C12-8 19 7 0 18Z" fill="${h}" stroke="${d}" stroke-width="2.800" stroke-linejoin="round"/>`,0,-1.500,.91),
// 빈 칸: 점선 동그라미. s=1이면 특별한 날 자리라 작은 리본이 비친다
fmsNone=(s=0)=>`<svg class="fmsi" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-dasharray="5.500 6.020"/>${s?'<path d="M29 29Q22 20 17 23T19 35Q24 36 29 31M35 29Q42 20 47 23T45 35Q40 36 35 31M30 34L25 42M34 34L39 42" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="30" r="3.600" fill="currentColor"/>':''}</svg>`,
// i번째 날(1부터)의 도장. 5·15·25일 리본, 10·30·50일 주민 얼굴, 20·40일 하트
fmsAt=i=>{const q=FMSC[(i-1)*2%5],a=[-8,6,-3,10,0][i%5];return i%20==0?fmsHeart(...FMSC[0]):i%10==0?fmsFace(((i/10-1)/2|0)%5):i%5==0?fmsBow(...FMSC[1]):fmsBall(...q,a)},
// 도장판 한 장. 최근 세 줄만 펼치고, 그 앞 도장은 접어 둔다
fmsRow=(f,t,n)=>Array.from({length:t-f},(_,k)=>f+k+1).map(i=>`<i class="${i>n?'no':i%5?'on':'on sp'}">${i>n?fmsNone(i%5==0):fmsAt(i)}</i>`).join(''),
fmsBoard=n=>{const R=(n/5|0)+1,h=Math.max(0,R-3)*5;return`<section class="fms"><h4 class="fmst">코코 주민과 같이 뜬 날<b>${n}일</b></h4>${h?`<details class="fmsd"><summary>앞에 찍은 도장 ${h}개 보기</summary><div class="fmsg" aria-hidden="true">${fmsRow(0,h,n)}</div></details>`:''}<div class="fmsg" role="img" aria-label="도장 ${n}개">${fmsRow(h,R*5,n)}</div><p class="fmsn">${n?'다섯 칸마다 특별한 도장이 찍혀요. 쉬어도 도장은 그대로예요':'같이 뜬 날마다 실뭉치가 하나씩 찍혀요'}</p></section>`};
