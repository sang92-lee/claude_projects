/* ---------- 칭호 증표 ----------
   실에 매단 꼬리표 모양. 왼쪽 구멍에 실 고리를 꿰었고, 그 옆에 칭호 그림을 수놓은 동그란 천을 붙였다. 지도에서는 이름표 바로 아래에 매달린다. t는 천 색: 0 크림, 1 분홍(천 단), 2 노랑(만 단). 순위가 아니라 실 색이 다른 것뿐이다
   n 이름과 h 얻는 법은 예시 글이니 정한 글로 바꿔 쓰면 된다 */
const tgIC=(O,s,f,e)=>{
 const c=(x,y,r,q,w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${q}" stroke="${O}" stroke-width="${w}"/>`,
 l=(d,q,W=5,w=2)=>s(d,W)+`<path d="${d}" fill="none" stroke="${q}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 return{
  // 걸상에 나란히 앉은 새싹 실뭉치와 방울 실뭉치
  to1:()=>s('M8 25V29M13 25V29M20.500 25V28M24.500 25V28',2.4)+s('M10.500 6V3.500')+f('M10.500 4Q6 5 5 1.500Q9.500 .500 10.500 4Z','#A9CF8B')+f('M10.500 4Q11.500 .500 16 1.500Q15 5 10.500 4Z','#A9CF8B')+c(10.5,13.5,7.8,'#C4A8DA')+c(23,16.2,5.9,'#FBE3A6')+c(23,9,2.1,'#EE93A6',1.7)+e(8,13,13)+s('M9.300 16Q10.500 17.200 11.700 16',1.4)+e(21,16,25)+s('M22 18.300Q23 19.200 24 18.300',1.4)+f('M4 20.500H28Q30.500 20.500 30.500 23T28 25.500H4Q1.500 25.500 1.500 23T4 20.500Z','#E6BE8E'),
  // 띠지를 두른 실 한 타래와 말풍선
  toh1:()=>f('M7 16Q16 14 25 16Q30.500 17 30.500 22.500T25 29Q16 31 7 29Q1.500 28 1.500 22.500T7 16Z','#9CC4DE')+s('M5 20Q7.500 18.800 10 19M4.500 24.500Q7 23.300 10 23.500M22 19Q24.500 18.800 27 20M22 23.500Q25 23.300 27.500 24.500',1.6)+f('M10.500 15H21.500V30H10.500Z','#FFF1DC')+f('M16 26Q11.800 23.300 13.200 21.200Q14.700 19.700 16 21.600Q17.300 19.700 18.800 21.200Q20.200 23.300 16 26Z','#EE93A6').replace('stroke-width="2"','stroke-width="1.500"')+f('M10 1.500H24Q27 1.500 27 4.500V7.500Q27 10.500 24 10.500H19L15 13.500V10.500H10Q7 10.500 7 7.500V4.500Q7 1.500 10 1.500Z','#FFFDF6')+[12.5,17,21.5].map(x=>`<circle cx="${x}" cy="6" r="1.400" fill="${O}"/>`).join(''),
  // 귀퉁이마다 술이 달린 폭신한 방석
  toh10:()=>s('M6 8L2.500 5M6 8L4.500 3.500M26 8L29.500 5M26 8L27.500 3.500M6 25L2.500 28M6 25L4.500 29.500M26 25L29.500 28M26 25L27.500 29.500',1.8)+f('M5.500 7.500Q16 3.500 26.500 7.500Q30 16.500 26.500 25.500Q16 29.500 5.500 25.500Q2 16.500 5.500 7.500Z','#A9CF8B')+s('M9.500 11L12.500 13.500M22.500 11L19.500 13.500M9.500 22L12.500 19.500M22.500 22L19.500 19.500',1.7)+f('M16 20.500Q10.500 17 12.500 14.300Q14.500 12.300 16 14.800Q17.500 12.300 19.500 14.300Q21.500 17 16 20.500Z','#EE93A6'),
  // 천막 밖으로 쏙 나온 양말 두 짝
  toh50:()=>s('M16 5L13.500 2.500M16 5L18.500 2.500')+f('M16 4.500L30 27H2Z','#F4A08C')+f('M16 10L25 27H7Z','#FBE3A6')+[-1,1].map(d=>`<g transform="translate(${16+d*4.6} 23.500) rotate(${d*24})">${f('M-3.700 1Q-3.700 -6.500 0 -6.500T3.700 1Q3.700 6 0 6T-3.700 1Z','#9CC4DE')+f('M-3.500 -2Q-3.300 -6.500 0 -6.500T3.500 -2Q0 -.300 -3.500 -2Z','#EE93A6')}</g>`).join(''),
  // 손가락마다 색이 다른 장갑
  top5:()=>l('M9.500 18L5.800 10.500','#9CC4DE',6.4,2.800)+l('M12.500 17L11 5.800','#A9CF8B',6.4,2.800)+l('M16.300 17L16.800 4.500','#F2C25B',6.4,2.800)+l('M19.500 17L22.500 6.500','#F4A08C',6.4,2.800)+l('M20 21L27.500 15','#C4A8DA',6.4,2.800)+f('M8 15.500Q14.500 13 21.500 15.500L22 24H9Z','#FFF1DC')+f('M8 23H22.500V29H8Z','#EE93A6')+s('M12 24V28M15.300 24V28M18.600 24V28',1.4),
  // 발볼이 아주 넓은 양말
  top20:()=>f('M6 8H16V13Q29.500 12 30 20.500Q30 28 19 28H12Q4 28 4.500 20.500Q6 16 6 8Z','#A9CF8B')+f('M23 13.500Q29.700 15 30 20.500Q29.700 25.500 24 27.300Q20 20 23 13.500Z','#F2C25B')+f('M5 3.500H17V9H5Z','#FFFDF6')+s('M9 4.500V8M13 4.500V8',1.4)+e(11,19.5,16.5)+s('M12.400 22.500Q13.800 23.800 15.200 22.500',1.4),
  // 모닥불에 빙 둘러앉은 일곱
  tof7:()=>['#EE93A6','#F2C25B','#9CC4DE','#A9CF8B','#C4A8DA','#F4A08C','#FFF1DC'].map((q,i)=>{const a=(i/7*2-.5)*Math.PI;return c((16+11.3*Math.cos(a)).toFixed(1),(16.3+11.3*Math.sin(a)).toFixed(1),3.700,q,1.8)}).join('')+f('M16 9.800Q21.500 14.500 20.800 18.500Q20 22.300 16 22.300T11.200 18.500Q11 16 13 14.500Q13.500 16 14.500 16Q14.300 12.500 16 9.800Z','#D9616F')+'<path d="M16 16.200Q18.500 18.500 17.900 20Q17.300 21.200 16 21.200T14.100 20Q13.700 18.500 16 16.200Z" fill="#FBE3A6"/>',
  // 두 색 실로 묶은 리본 매듭
  hmd:()=>l('M15 15Q12 21 6 27','#A9CF8B',5.4,2.200)+l('M17 15Q20 21 26 27','#F4A08C',5.4,2.200)+l('M14 13Q4 3 3.800 10.500T14 14','#F4A08C',5.4,2.200)+l('M18 13Q28 3 28.200 10.500T18 14','#A9CF8B',5.4,2.200)+f('M12.500 10.500Q16 8.800 19.500 10.500V16.500Q16 18.200 12.500 16.500Z','#F2C25B'),
  // 알림이 쏟아지는 전화기
  pal10:()=>f('M7 3.500H19Q21.500 3.500 21.500 6V26Q21.500 28.500 19 28.500H7Q4.500 28.500 4.500 26V6Q4.500 3.500 7 3.500Z','#C4A8DA')+f('M7.500 7.500H18.500V23.500H7.500Z','#FFFDF6')+s('M12 26H14',1.5)+s('M10.500 19.500H15',1.6)+f('M14.500 5.500H27.500Q30 5.500 30 8V11Q30 13.500 27.500 13.500H18L14.500 16V13.500Q12 13.500 12 11V8Q12 5.500 14.500 5.500Z','#FBE3A6')+s('M16 9.500H26',1.7)+f('M17.500 17H27.500Q30 17 30 19.500V21.500Q30 24 27.500 24V26.500L24 24H17.500Q15 24 15 21.500V19.500Q15 17 17.500 17Z','#EE93A6')+s('M19 20.500H26',1.7),
  // 실 국수를 말아 낸 잔칫상 그릇
  pal20:()=>s('M21 12L27 2M25 13L30.500 4',2.2)+s('M8 8Q6 6 8 4T8 1.500M14 7Q12 5 14 3',1.6)+f('M5 15Q5 9.500 10 10.500Q13 7.500 17 10Q22 8 24 11.500Q28 12 27 16Z','#FFF1DC')+s('M8 14.500Q9 11.500 12 13.500M13.500 14.500Q15.500 11 18.500 13.500M20 14.500Q22 12 24 14',1.5)+f('M2.500 15.500H29.500Q29 24 21.500 26.500V29H10.500V26.500Q3 24 2.500 15.500Z','#D9616F')+'<path d="M7 20.300q2.250 3 4.500 0t4.500 0t4.500 0t4.500 0" fill="none" stroke="#FFFDF6" stroke-width="1.800" stroke-linecap="round"/>',
  // 지붕에 실뭉치를 실은 버스
  pal30:()=>c(9.5,6.5,3.6,'#EE93A6',1.8)+c(16.5,5.5,3.9,'#A9CF8B',1.8)+c(23,7,3.2,'#C4A8DA',1.8)+f('M5 9H25Q29 9 29.500 14L30.500 20V26H1.500V12.500Q1.500 9 5 9Z','#F2C25B')+f('M4.500 12H15.500V19H4.500ZM18.500 12H26L27.500 19H18.500Z','#D3E7F2')+c(9,26,3.3,'#FFFDF6')+c(23.5,26,3.3,'#FFFDF6')
 }
};

const TTL={
 new:{n:'뜨내기',h:'뜨숲에 이사 오면 받아요'},
 first:{n:'첫 코 뗀 사람',h:'첫 단을 적으면 받아요'},
 steady:{n:'꾸준 뜨개인',h:'뜬 날이 모두 30일이 되면 받아요'},
 r100:{n:'백 단 뜨개인',h:'모두 100단을 뜨면 받아요'},
 r1000:{n:'천 단 장인',h:'모두 1,000단을 뜨면 받아요',t:1},
 mid:{n:'중급 뜨개인',h:'수업을 모두 끝내거나, 들른 날이 모두 15일이 되거나, 모두 1,000단을 뜨면 받아요',t:1},
 to1:{n:'옆자리 데뷔',h:'모임터나 뜨숲에서 다른 사람과 처음 같이 뜨면 받아요'},
 toh1:{n:'수다 한 타래',h:'사람들과 같이 뜬 시간이 모두 1시간이 되면 받아요'},
 toh10:{n:'내 방석 있음',h:'사람들과 같이 뜬 시간이 모두 10시간이 되면 받아요'},
 toh50:{n:'거의 여기 삼',h:'사람들과 같이 뜬 시간이 모두 50시간이 되면 받아요',t:1},
 top5:{n:'오색 손가락',h:'같이 떠 본 사람이 모두 다섯 명이 되면 받아요'},
 top20:{n:'발 넓은 양말',h:'같이 떠 본 사람이 모두 스무 명이 되면 받아요',t:1},
 tof7:{n:'옹기종기 일곱',h:'모임터가 일곱 명으로 가득 찼을 때 같이 뜨면 받아요'},
 hmd:{n:'매듭까지 같이',h:'함뜨 방에 이어 둔 작품을 끝까지 완성하면 받아요'},
 pal10:{n:'단톡방 시끌',h:'뜨친이 열 명이면 받아요'},
 pal20:{n:'오늘도 잔칫집',h:'뜨친이 스무 명이면 받아요',t:1},
 pal30:{n:'관광버스 대절',h:'뜨친이 서른 명이면 받아요',t:2},
 r10000:{n:'만 단 전설',h:'모두 10,000단을 뜨면 받아요',t:2},
 owl:{n:'밤뜨개 올빼미',h:'밤 11시 넘어 뜬 날이 열 번이면 받아요'},
 dawn:{n:'새벽 뜨개인',h:'아침 7시 전에 뜬 날이 열 번이면 받아요'},
 done:{n:'완성의 맛',h:'작품을 하나 완성하면 받아요'},
 octo:{n:'문어발 뜨개인',h:'작품 다섯 개를 같이 뜨면 받아요'},
 yarn:{n:'실 부자',h:'실을 스무 개 적어 두면 받아요'},
 coco:{n:'코코 단짝',h:'코코 주민과 열 날 같이 뜨면 받아요'},
 pace:{n:'페이스 메이커',h:'페이스를 열 번 재면 받아요'},
 frog:{n:'푸르시오 경험자',h:'뜬 단을 풀어 본 적이 있으면 받아요'},
 pal:{n:'함뜨 친구',h:'함뜨 방에 들어가면 받아요'},
 r500:{n:'가터뜨기 일꾼',h:'모두 500단을 뜨면 받아요'},
 r5000:{n:'메리야스 달인',h:'모두 5,000단을 뜨면 받아요',t:1},
 d7:{n:'작심칠일 돌파',h:'뜬 날이 모두 7일이 되면 받아요'},
 d100:{n:'백일의 기적',h:'뜬 날이 모두 100일이 되면 받아요',t:1},
 d365:{n:'사계절 뜨개인',h:'뜬 날이 모두 365일이 되면 받아요',t:2},
 day100:{n:'하루 백 단',h:'하루에 100단을 뜨면 받아요'},
 day1:{n:'한 단의 미학',h:'딱 한 단만 뜬 날이 있으면 받아요'},
 long1:{n:'엉덩이 무거운 뜨개인',h:'한 번에 1시간을 재며 뜨면 받아요'},
 long3:{n:'시간 순삭',h:'한 번에 3시간을 재며 뜨면 받아요'},
 done10:{n:'코막음 부자',h:'작품을 열 개 완성하면 받아요',t:1},
 goal:{n:'목표 단수 명중',h:'목표 단수를 채우면 받아요'},
 rest3:{n:'잠자는 편물 수집가',h:'쉬는 작품이 세 개면 받아요'},
 kinds:{n:'뜨 두 리스트 부자',h:'네 가지 종류를 떠 보면 받아요'},
 parts:{n:'탑다운 설계자',h:'작품을 부위로 나눠 세면 받아요'},
 yarn50:{n:'실 창고 주인',h:'실을 쉰 개 적어 두면 받아요',t:1},
 edu1:{n:'사슬뜨기 졸업',h:'수업을 하나 끝내면 받아요'},
 eduall:{n:'수업 완주',h:'수업을 모두 끝내면 받아요',t:1},
 quiz:{n:'뜨개 척척박사',h:'퀴즈를 다 맞히면 받아요'},
 pal1:{n:'첫 뜨친',h:'뜨친이 한 명 생기면 받아요'},
 pal5:{n:'뜨뜨맘',h:'뜨친이 다섯 명이면 받아요'},
 dex10:{n:'줍줍 수집가',h:'마을에서 열 가지를 주우면 받아요'},
 tree:{n:'나무 옷 재단사',h:'내가 뜬 단이 중앙 나무 옷이 되면 받아요'},
 doo:{n:'내 손으로 그린 나',h:'내 캐릭터를 직접 그리면 받아요'},
 coco30:{n:'코코 한식구',h:'코코 주민과 서른 날 같이 뜨면 받아요',t:1},
 pace30:{n:'뜨개 마라토너',h:'페이스를 서른 번 재면 받아요'},
 fast:{n:'손이 풀린 날',h:'예전 내 기록보다 빨라지면 받아요'},
 xmas:{n:'산타의 조수',h:'12월 24일이나 25일에 뜨면 받아요'},
 ny:{n:'새해 첫 코',h:'1월 1일에 뜨면 받아요'},
 back:{n:'돌아온 뜨개인',h:'한 달 쉬고 다시 뜨면 받아요'},
 frog10:{n:'과감한 푸르시오',h:'한 번에 열 단 넘게 풀면 받아요'},
 hook:{n:'코바늘파',h:'코바늘 작품을 뜨면 받아요'},
 ndl:{n:'대바늘파',h:'대바늘 작품을 뜨면 받아요'},
 both:{n:'바늘 안 가리는 사람',h:'코바늘과 대바늘 작품을 둘 다 뜨면 받아요'},
 zap:{n:'번개 손',h:'한 단을 1분 안에 뜨는 페이스면 받아요'},
 turtle:{n:'느긋한 거북이',h:'천천히 꾸준히 뜨면 받아요'}
},
TTLC=[['#FFF4E0','#B98F6B','#D9788C'],['#FBD9DF','#B4667A','#FFFAF0'],['#FBE09A','#A87B2C','#FFFAF0']],
ttlIc=k=>{
 const O='#6B4636',s=(d,w=2)=>`<path d="${d}" fill="none" stroke="${O}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,f=(d,c)=>`<path d="${d}" fill="${c}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`,
 b=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${O}" stroke-width="2"/>`+s(`M${x-r*.8} ${y-r*.15}Q${x} ${y-r*.75} ${x+r*.8} ${y-r*.3}M${x-r*.5} ${y+r*.7}Q${x-r*.2} ${y} ${x+r*.75} ${y+r*.2}`,1.6),
 e=(a,y,c)=>`<circle cx="${a}" cy="${y}" r="1.5" fill="${O}"/><circle cx="${c}" cy="${y}" r="1.5" fill="${O}"/>`,
 v=(y,c)=>[8,16,24].map(x=>f(`M${x} ${y+6}L${x-4} ${y}L${x-4} ${y-4}L${x} ${y+1}L${x+4} ${y-4}L${x+4} ${y}Z`,c)).join('');
 return`<svg viewBox="0 0 32 32" aria-hidden="true">${({
  ...tgIC(O,s,f,e),
  new:()=>s('M16 27V15')+f('M16 16Q6 17 5 8Q15 6 16 16Z','#A9CF8B')+f('M16 14Q17 5 27 6Q26 16 16 14Z','#C5E0A8')+s('M9 27H23'),
  first:()=>s('M4 22L28 13',5)+'<path d="M4 22L28 13" stroke="#E6BE8E" stroke-width="2" stroke-linecap="round"/>'+'<path d="M12 27C10 12 13 7 17 8C21 9 20 18 18 26" fill="none" stroke="#6B4636" stroke-width="6" stroke-linecap="round"/><path d="M12 27C10 12 13 7 17 8C21 9 20 18 18 26" fill="none" stroke="#EE93A6" stroke-width="3" stroke-linecap="round"/>',
  mid:()=>s('M3.500 28L22 4',4.6)+'<path d="M3.500 28L22 4" stroke="#E6BE8E" stroke-width="1.800" stroke-linecap="round"/><circle cx="22.500" cy="3.800" r="2.600" fill="#F2C25B" stroke="#6B4636" stroke-width="1.800"/>'+s('M19 27.500Q24.500 30.500 29 26.500',1.8)+f('M22.500 12.500Q27 12 30.500 7.500L31 12.500Q28 15 24 15Z','#D9616F')+f('M22.500 13.500Q27 14 30.500 19L26.500 20.500Q25.500 17 22 15.500Z','#D9616F')+'<circle cx="14.500" cy="18" r="10.500" fill="#9CC4DE" stroke="#6B4636" stroke-width="2"/>'+'<path d="M10 10.800Q14.500 9 19 10.800M6 19.500Q6.500 24 10.500 26.500M18 26.800Q22 24.500 23 20" fill="none" stroke="#6FA3C4" stroke-width="1.300" stroke-linecap="round"/>'+f('M4.800 13.400Q14.500 10 24.200 13.400L24.900 17Q14.500 13.500 4.100 17Z','#D9616F')+s('M8.900 18.300L12 19.300M20.100 18.300L17 19.300',1.7)+e(10.9,21.600,18.1)+s('M13.200 24.900Q14.500 23.900 15.800 24.900',1.5),
  steady:()=>f('M6 8H26V27H6Z','#FFFDF6')+f('M6 8H26V13H6Z','#EE93A6')+s('M11 5V10M21 5V10')+s('M11 20L15 23.500L21 17',2.4),
  r100:()=>v(12,'#EE93A6')+v(21,'#FBD0D8'),
  r1000:()=>v(8,'#EE93A6')+v(16,'#FFF1DC')+v(24,'#EE93A6'),
  r10000:()=>f('M6 7H21Q26 7 26 12V26H11Q6 26 6 21Z','#F2C25B')+f('M21 7Q17 8 17 12H26Q26 7 21 7Z','#FBE3A6')+s('M10 17H22M10 21.500H22'),
  owl:()=>f('M7 6L12 9H20L25 6V18Q25 27 16 27T7 18Z','#C4A8DA')+'<circle cx="12" cy="15" r="4" fill="#FFFDF6" stroke="#6B4636" stroke-width="1.8"/><circle cx="20" cy="15" r="4" fill="#FFFDF6" stroke="#6B4636" stroke-width="1.8"/>'+e(12.5,15,19.5)+f('M14.500 19H17.500L16 21.500Z','#F2C25B'),
  dawn:()=>f('M8 21A8 8 0 0 1 24 21Z','#F9C46B')+s('M4 21H28M9 25.500H23M16 6V9M6 11L8 13M26 11L24 13'),
  done:()=>f('M11 6L4 10L7 16L10 14.500V26H22V14.500L25 16L28 10L21 6Q16 10 11 6Z','#EE93A6')+s('M12.500 19L15 21.500L19.500 16.500',2.2),
  octo:()=>f('M8 14Q8 5 16 5T24 14V19Q28 20 27 25Q24 27 22 22Q21 28 18 27Q16 26 16 23Q16 26 14 27Q11 28 10 22Q8 27 5 25Q4 20 8 19Z','#F4A08C')+e(13,14,19)+s('M14.500 17Q16 18.500 17.500 17',1.6),
  yarn:()=>b(16,11,6.500,'#EE93A6')+b(9.500,21,6.500,'#F2C25B')+b(22.500,21,6.500,'#9CC4DE'),
  coco:()=>s('M16 9Q11 3 17 3.500Q21 5 17 8',1.8)+'<circle cx="16" cy="18" r="9.500" fill="#F5CB6B" stroke="#6B4636" stroke-width="2"/>'+e(12.5,17.5,19.5)+s('M14 21Q16 23 18 21',1.6),
  help:()=>f('M4 20H9L14 17.500Q18 18 17 21H22L27 18Q29.500 19 27 22L20 27H9H4Z','#FCDCC4')+f('M16 13C8 8 12 2.500 16 6.500C20 2.500 24 8 16 13Z','#EE93A6'),
  pace:()=>s('M16 4V8M13 4H19')+'<circle cx="16" cy="18" r="9.500" fill="#D3E7F2" stroke="#6B4636" stroke-width="2"/>'+s('M16 18V12.500M16 18L20 20',2.2),
  frog:()=>f('M5 7H20V15H5Z','#EE93A6')+s('M8 11H17',1.6)+'<path d="M20 15Q9 16 11 20T22 20T24 25T8 26" fill="none" stroke="#6B4636" stroke-width="5" stroke-linecap="round"/><path d="M20 15Q9 16 11 20T22 20T24 25T8 26" fill="none" stroke="#EE93A6" stroke-width="2.200" stroke-linecap="round"/>',
  pal:()=>b(10,18,7,'#EE93A6')+b(22,18,7,'#9CC4DE')+s('M10 11Q10 5 16 7Q22 5 22 11',1.8),
  // 가터뜨기 조각 (가로 물결)
  r500:()=>f('M4 5H28V27H4Z','#F4A08C')+s('M7 11q2.3 -3.6 4.5 0t4.5 0t4.5 0t4.5 0',1.9)+s('M7 17q2.3 -3.6 4.5 0t4.5 0t4.5 0t4.5 0',1.9)+s('M7 23q2.3 -3.6 4.5 0t4.5 0t4.5 0t4.5 0',1.9),
  // 메리야스 조각 (통통한 V)
  r5000:()=>f('M9.5 29L3.5 24V19Q8.5 20 9.5 24Q10.5 20 15.5 19V24Z','#9CC4DE')+f('M22.5 29L16.5 24V19Q21.5 20 22.5 24Q23.5 20 28.5 19V24Z','#9CC4DE')+f('M9.5 21.5L3.5 16.5V11.5Q8.5 12.5 9.5 16.5Q10.5 12.5 15.5 11.5V16.5Z','#D3E7F2')+f('M22.5 21.5L16.5 16.5V11.5Q21.5 12.5 22.5 16.5Q23.5 12.5 28.5 11.5V16.5Z','#D3E7F2')+f('M9.5 14L3.5 9V4Q8.5 5 9.5 9Q10.5 5 15.5 4V9Z','#9CC4DE')+f('M22.5 14L16.5 9V4Q21.5 5 22.5 9Q23.5 5 28.5 4V9Z','#9CC4DE'),
  // 일곱 알 줄
  d7:()=>s('M3 6Q16 36 29 6',1.8)+'<circle cx="4.6" cy="9" r="2.9" fill="#EE93A6" stroke="#6B4636" stroke-width="1.7"/><circle cx="7.6" cy="14.5" r="2.9" fill="#F2C25B" stroke="#6B4636" stroke-width="1.7"/><circle cx="11.5" cy="19" r="2.9" fill="#9CC4DE" stroke="#6B4636" stroke-width="1.7"/><circle cx="16" cy="21" r="2.9" fill="#A9CF8B" stroke="#6B4636" stroke-width="1.7"/><circle cx="20.5" cy="19" r="2.9" fill="#C4A8DA" stroke="#6B4636" stroke-width="1.7"/><circle cx="24.4" cy="14.5" r="2.9" fill="#F4A08C" stroke="#6B4636" stroke-width="1.7"/><circle cx="27.4" cy="9" r="2.9" fill="#FBD0D8" stroke="#6B4636" stroke-width="1.7"/>',
  // 길게 두른 목도리
  d100:()=>f('M18 12H26V26H18Z','#EE93A6')+s('M18 17H26M18 21.5H26',1.8)+s('M19.5 26V29.5M22 26V29.5M24.5 26V29.5',1.7)+f('M8 12H16V22H8Z','#EE93A6')+s('M8 17H16',1.8)+s('M9.5 22V25.5M12 22V25.5M14.5 22V25.5',1.7)+f('M4 9Q4 3 16 3T28 9T16 15.5T4 9Z','#EE93A6')+f('M9 8Q9 6 16 6T23 8T16 10.5T9 8Z','#FFF1DC'),
  // 네 철 조각 담요
  d365:()=>f('M4 4H16V16H4Z','#FBD0D8')+f('M16 4H28V16H16Z','#A9CF8B')+f('M16 16H28V28H16Z','#F4A08C')+f('M4 16H16V28H4Z','#D3E7F2')+'<circle cx="8.3" cy="8.3" r="1.9" fill="#FFFDF6" stroke="#6B4636" stroke-width="1.3"/><circle cx="11.7" cy="8.3" r="1.9" fill="#FFFDF6" stroke="#6B4636" stroke-width="1.3"/><circle cx="8.3" cy="11.7" r="1.9" fill="#FFFDF6" stroke="#6B4636" stroke-width="1.3"/><circle cx="11.7" cy="11.7" r="1.9" fill="#FFFDF6" stroke="#6B4636" stroke-width="1.3"/>'+s('M19 13Q19 7.5 25 7.5Q25 13 19 13',1.7)+'<circle cx="22" cy="22.8" r="2.9" fill="#F2C25B" stroke="#6B4636" stroke-width="1.6"/>'+s('M22 19.5V18.5M10 19V25M7.3 20.5L12.7 23.5M12.7 20.5L7.3 23.5',1.6),
  // 바늘에서 쏟아져 쌓인 편물
  day100:()=>f('M5 23H27Q29 23 29 25.5T27 28H5Q3 28 3 25.5T5 23Z','#EE93A6')+f('M8 18H24Q26 18 26 20.5T24 23H8Q6 23 6 20.5T8 18Z','#FBD0D8')+f('M9 6H23V18H9Z','#EE93A6')+s('M12 9.5L16 12.5L20 9.5M12 13L16 16L20 13',1.7)+s('M4 6H28',4.6)+'<path d="M4 6H28" fill="none" stroke="#E6BE8E" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  // 커다란 코 하나
  day1:()=>f('M16 28L6 17V6Q13 7 16 15Q19 7 26 6V17Z','#EE93A6')+s('M10 11.5V15L12.5 18M22 11.5V15L19.5 18',1.6),
  // 푹신한 안락의자
  long1:()=>f('M8 16V10Q8 4 16 4T24 10V16Z','#C4A8DA')+f('M9 16H23V23H9Z','#E6D8F0')+f('M4 17Q4 13.5 7 13.5T10 17V21H22V17Q22 13.5 25 13.5T28 17V26H4Z','#C4A8DA')+s('M8 26V29M24 26V29',2.4),
  // 풀려 나가는 시계
  long3:()=>s('M9 23Q4 28 10 28.5T18 27T28 28',5)+'<path d="M9 23Q4 28 10 28.5T18 27T28 28" fill="none" stroke="#F2C25B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="14" r="10" fill="#FBE3A6" stroke="#6B4636" stroke-width="2"/>'+s('M17 14V8M17 14L12.5 16.5',2.2)+s('M17 5.5V6M25.5 14H25M17 22.5V22M8.5 14H9',1.8),
  // 코막음한 조각 여러 장
  done10:()=>f('M13 10L27 5L30 20L17 24Z','#A9CF8B')+f('M9 10L23 9L25 24L11 25Z','#FBE3A6')+f('M3 13H19V28H3Z','#EE93A6')+s('M3 13q2 -3.5 4 0t4 0t4 0t4 0',2)+s('M7 18.5L11 21.5L15 18.5M7 23L11 26L15 23',1.6),
  // 과녁 뜨개에 꽂힌 바늘
  goal:()=>'<circle cx="14" cy="18" r="11" fill="#EE93A6" stroke="#6B4636" stroke-width="2"/><circle cx="14" cy="18" r="7" fill="#FFFDF6" stroke="#6B4636" stroke-width="2"/><circle cx="14" cy="18" r="3" fill="#EE93A6" stroke="#6B4636" stroke-width="2"/>'+s('M14 18L25 7',4.6)+'<path d="M14 18L25 7" fill="none" stroke="#E6BE8E" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="26.5" cy="5.5" r="2.8" fill="#F2C25B" stroke="#6B4636" stroke-width="1.8"/>',
  // 눈 감고 자는 편물
  rest3:()=>f('M5 14Q9 12 13 14T21 14L25 15V28H5Z','#FBD0D8')+s('M9 20Q10.5 21.5 12 20M18 20Q19.5 21.5 21 20',1.7)+s('M13.8 24H16.2',1.5)+s('M22 4H27.5L22 10H27.5')+s('M14 6H17.5L14 10H17.5',1.6),
  // 뜰 것 목록 쪽지
  kinds:()=>f('M5 4H27V28H5Z','#FFFDF6')+'<circle cx="10.5" cy="10" r="2.6" fill="#EE93A6" stroke="#6B4636" stroke-width="1.6"/><circle cx="10.5" cy="16.5" r="2.6" fill="#9CC4DE" stroke="#6B4636" stroke-width="1.6"/><circle cx="10.5" cy="23" r="2.6" fill="#F2C25B" stroke="#6B4636" stroke-width="1.6"/>'+s('M16 10H23M16 16.5H23M16 23H21',2),
  // 목부터 내려 뜨는 옷
  parts:()=>f('M11 4Q16 8 21 4L29 13L24 17L22 15V19H10V15L8 17L3 13Z','#C4A8DA')+s('M9 9.5Q16 15 23 9.5',1.7)+s('M5 19H27',4.6)+'<path d="M5 19H27" fill="none" stroke="#E6BE8E" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'+s('M16 22.5V29M12.5 26L16 29.5L19.5 26',2.2),
  // 실 가득한 선반
  yarn50:()=>f('M3 4H29V28H3Z','#E6BE8E')+f('M6 7H26V25H6Z','#FFF1DC')+s('M4 16H28')+'<circle cx="9.5" cy="11.7" r="3.1" fill="#EE93A6" stroke="#6B4636" stroke-width="1.6"/><circle cx="16" cy="11.7" r="3.1" fill="#9CC4DE" stroke="#6B4636" stroke-width="1.6"/><circle cx="22.5" cy="11.7" r="3.1" fill="#F2C25B" stroke="#6B4636" stroke-width="1.6"/><circle cx="9.5" cy="21.5" r="3.1" fill="#A9CF8B" stroke="#6B4636" stroke-width="1.6"/><circle cx="16" cy="21.5" r="3.1" fill="#C4A8DA" stroke="#6B4636" stroke-width="1.6"/><circle cx="22.5" cy="21.5" r="3.1" fill="#F4A08C" stroke="#6B4636" stroke-width="1.6"/>',
  // 사슬 코
  edu1:()=>'<ellipse cx="8" cy="24" rx="5.8" ry="3.4" transform="rotate(-45 8 24)" fill="none" stroke="#6B4636" stroke-width="4.8"/><ellipse cx="8" cy="24" rx="5.8" ry="3.4" transform="rotate(-45 8 24)" fill="none" stroke="#EE93A6" stroke-width="1.8"/><ellipse cx="16" cy="16" rx="5.8" ry="3.4" transform="rotate(-45 16 16)" fill="none" stroke="#6B4636" stroke-width="4.8"/><ellipse cx="16" cy="16" rx="5.8" ry="3.4" transform="rotate(-45 16 16)" fill="none" stroke="#EE93A6" stroke-width="1.8"/><ellipse cx="24" cy="8" rx="5.8" ry="3.4" transform="rotate(-45 24 8)" fill="none" stroke="#6B4636" stroke-width="4.8"/><ellipse cx="24" cy="8" rx="5.8" ry="3.4" transform="rotate(-45 24 8)" fill="none" stroke="#EE93A6" stroke-width="1.8"/>',
  // 실 술 달린 학사모
  eduall:()=>f('M8 14V22Q16 27 24 22V14Z','#C4A8DA')+f('M16 5L30 12L16 19L2 12Z','#C4A8DA')+s('M16 12L26 14.5V21',4.2)+'<path d="M16 12L26 14.5V21" fill="none" stroke="#F2C25B" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>'+f('M24 21H28L29 28H23Z','#F2C25B'),
  // 물음표 말풍선
  quiz:()=>f('M4 4H28V23H17L11 29V23H4Z','#FBE3A6')+s('M12.3 10.5Q12.8 7.5 16 7.5T19.7 10.8Q19.7 13 16 14.5V15.5',2.6)+'<circle cx="16" cy="19.3" r="1.6" fill="#6B4636"/>',
  // 끈으로 이은 장갑
  pal1:()=>s('M8.5 13Q9 4 16 6.5T23.5 13',1.8)+f('M5 25V16Q5 11.5 8.5 11.5T12 16V17.5Q15 16 15 19T12 23V25Z','#EE93A6')+f('M27 25V16Q27 11.5 23.5 11.5T20 16V17.5Q17 16 17 19T20 23V25Z','#9CC4DE')+f('M4.5 24H12.5V28H4.5ZM19.5 24H27.5V28H19.5Z','#FFF1DC'),
  // 옹기종기 다섯
  pal5:()=>'<circle cx="7.5" cy="10" r="4.5" fill="#9CC4DE" stroke="#6B4636" stroke-width="2"/><circle cx="24.5" cy="10" r="4.5" fill="#A9CF8B" stroke="#6B4636" stroke-width="2"/><circle cx="16" cy="8" r="4.5" fill="#C4A8DA" stroke="#6B4636" stroke-width="2"/><circle cx="9.5" cy="20.5" r="6.5" fill="#F2C25B" stroke="#6B4636" stroke-width="2"/><circle cx="22.5" cy="20.5" r="6.5" fill="#EE93A6" stroke="#6B4636" stroke-width="2"/>'+e(7.5,20,11.5)+e(20.5,20,24.5)+s('M8.3 23Q9.5 24 10.7 23M21.3 23Q22.5 24 23.7 23',1.4),
  // 주운 것 담은 바구니
  dex10:()=>f('M7 15Q5 9 9 6Q14 9 13 15Z','#F4A08C')+'<circle cx="17" cy="11" r="4.5" fill="#FBE3A6" stroke="#6B4636" stroke-width="2"/>'+f('M20 15Q19 8 26 6Q28 12 25 16Z','#A9CF8B')+f('M4 15H28L25 27H7Z','#E6BE8E')+s('M5.5 19.5H26.5M12 15.5L13 26.5M20 15.5L19 26.5',1.6),
  // 옷 입은 나무
  tree:()=>f('M12 15H20V28H12Z','#EE93A6')+s('M12 19.5H20M12 23.5H20')+f('M16 3Q22 2 23.5 7Q28 8.5 26.5 13T19 17H13Q6 18 5.5 13T8.5 7Q10 2 16 3Z','#A9CF8B')+s('M8 28.5H24'),
  // 연필로 그린 나
  doo:()=>f('M9.8 15Q5 12 6.5 7.5T12.5 3.5T18.5 7.5T15.2 15Q21 17 20.5 22.5T12.5 28T4.5 22.5T9.8 15Z','#FFFDF6')+e(10.3,9,14.7)+s('M11.3 11.7Q12.5 12.7 13.7 11.7',1.4)+f('M26 7L30 9.5L21.5 23L17.5 25L17.8 20.5Z','#F2C25B'),
  // 코코가 사는 모자집
  coco30:()=>'<circle cx="16" cy="5" r="2.5" fill="#FFF1DC" stroke="#6B4636" stroke-width="1.7"/>'+f('M5 21Q4 7 16 7T27 21Z','#EE93A6')+f('M3 20H29V28H3Z','#FFF1DC')+f('M9.5 28V20A6.5 6.5 0 0 1 22.5 20V28Z','#F5CB6B')+e(13.7,20.5,18.3)+s('M14.7 23.3Q16 24.5 17.3 23.3',1.5),
  // 머리띠 하고 뛰는 실뭉치
  pace30:()=>s('M13 21L9 26H5M19 21L23 25L26.5 22.5',2.8)+s('M7 14L3.5 17M25 13L28.5 10',2.4)+'<circle cx="16" cy="13.5" r="9.5" fill="#F4A08C" stroke="#6B4636" stroke-width="2"/>'+s('M10.5 6.5Q16 4.5 21 8M22 20Q23.5 18.5 24.3 16.5',1.6)+f('M7.5 9Q16 5.5 24.5 9L25.5 13Q16 9 6.5 13Z','#FFFDF6')+e(12.5,15,19.5)+s('M14 18Q16 20 18 18',1.6),
  // 쌩쌩 움직이는 장갑
  fast:()=>f('M14 21V11Q14 5 19 5T24 11V13Q28.5 11.5 28.5 15.5T24 20.5V21Z','#F2C25B')+f('M12.5 21H25.5V27H12.5Z','#FFF1DC')+s('M3 9H9.5M2 15H9.5M4 21H8.5',2.3),
  // 털 방울 빨간 모자
  xmas:()=>f('M5 22Q6 7 17 5Q25 5 27 15L22 13Q22 17 25 22Z','#D9616F')+f('M3 21H27V27H3Z','#FFFDF6')+'<circle cx="27" cy="17" r="3.3" fill="#FFFDF6" stroke="#6B4636" stroke-width="1.8"/>',
  // 복주머니
  ny:()=>f('M11 11Q3 16 4.5 23T16 28.5T27.5 23T21 11Z','#E8788C')+f('M11 11Q6 8 8.5 5T13.5 5Q16 2.5 18.5 5T23.5 5T21 11Z','#FBD0D8')+s('M10.5 11.5H21.5',4.4)+'<path d="M10.5 11.5H21.5" fill="none" stroke="#F2C25B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'+s('M20 12Q24 14 23 18',4)+'<path d="M20 12Q24 14 23 18" fill="none" stroke="#F2C25B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'+s('M10.5 18.5L15 23L19.5 18.5',2.2),
  // 되돌아온 실
  back:()=>s('M11 22H20Q27.5 22 27.5 15T20 8H9',5.2)+'<path d="M11 22H20Q27.5 22 27.5 15T20 8H9" fill="none" stroke="#C4A8DA" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'+s('M12.5 3.5L7.5 8L12.5 12.5',2.6)+b(9.5,22,6.5,'#C4A8DA'),
  // 한꺼번에 푼 실 더미
  frog10:()=>f('M3 4H15V11H3Z','#9CC4DE')+s('M6 7.5H12',1.5)+s('M15 9Q21 5 23 10T14 15T5 19T11 26T22 25T22 16T11 19T17 24T19 17T10 14',4.7)+'<path d="M15 9Q21 5 23 10T14 15T5 19T11 26T22 25T22 16T11 19T17 24T19 17T10 14" fill="none" stroke="#9CC4DE" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>'+s('M22 25Q24 27.5 27 27',4.7)+'<path d="M22 25Q24 27.5 27 27" fill="none" stroke="#9CC4DE" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>',
  // 코바늘 하나
  hook:()=>s('M6 27L22 11Q26 7 23.5 5T19 8',6.4)+'<path d="M6 27L22 11Q26 7 23.5 5T19 8" fill="none" stroke="#9CC4DE" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 25L13 20" fill="none" stroke="#FFF1DC" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  // 대바늘 두 자루
  ndl:()=>f('M8 8L12 7L15.5 29Z','#E6BE8E')+f('M24 8L20 7L16.5 29Z','#E6BE8E')+'<circle cx="9.3" cy="6" r="3.6" fill="#EE93A6" stroke="#6B4636" stroke-width="1.9"/><circle cx="22.7" cy="6" r="3.6" fill="#EE93A6" stroke="#6B4636" stroke-width="1.9"/>',
  // 엇갈린 코바늘과 대바늘
  both:()=>s('M7 7L26 27',5)+'<path d="M7 7L26 27" fill="none" stroke="#E6BE8E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6.5" cy="6.5" r="3.3" fill="#EE93A6" stroke="#6B4636" stroke-width="1.8"/>'+s('M6 27L23 10Q26.5 6.5 24 4.8T20 7.5',5.4)+'<path d="M6 27L23 10Q26.5 6.5 24 4.8T20 7.5" fill="none" stroke="#9CC4DE" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  // 바늘 꿰인 번개
  zap:()=>s('M4 22L28 10',4.8)+'<path d="M4 22L28 10" fill="none" stroke="#E6BE8E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'+f('M18 3L7 18H14L12 29L25 13H17.5Z','#F2C25B')+'<circle cx="28" cy="10" r="2.2" fill="#EE93A6" stroke="#6B4636" stroke-width="1.6"/>',
  // 실뭉치 진 거북이
  turtle:()=>f('M5 22H10.5V27.5H5ZM16 22H21.5V27.5H16Z','#A9CF8B')+f('M19 22Q23 21 22 16Q21.5 10.5 26 10.5T30 15Q30 24 20 24Z','#A9CF8B')+b(12.5,15,9.5,'#EE93A6')+s('M3 23.5H21',2.2)+'<circle cx="27" cy="14.5" r="1.4" fill="#6B4636"/>'+s('M26 18Q27.3 18.7 28.3 17.7',1.3)
 })[k]()}</svg>`},
/* 꼬리표 머리 그림: 구멍 보강 고리, 구멍에 꿴 실 고리, 수놓은 그림. 꼬리표 몸(바탕과 테두리)은 따로 그리고 이 그림을 그 위에 얹는다
   큰 것(창·방·알림): 꼬리표 높이 28 기준, viewBox 0 0 44 40 안에서 꼬리표 왼쪽 위 모서리가 (3,11)
   작은 것(지도): 꼬리표 높이 15.5 기준, viewBox 0 0 26 20 안에서 꼬리표 왼쪽 위 모서리가 (1.5,3.5). 실 고리는 짧게, 천 조각 없이 그림만 */
ttlHd=(k,mini)=>{
 const[bg,ed,st]=TTLC[TTL[k].t||0],O='#6B4636',
 ln=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
 // 실 고리: 뒷가닥(f에서 꼬리표 뒤로 들어감)을 먼저 그리고, 그 끝을 꼬리표 윗변(c)으로 덮은 다음, 구멍에서 나온 앞가닥(a)을 얹는다
 yarn=(a,f,c,w,v)=>ln(f,O,w)+ln(f,st,v)+c+ln(a,O,w)+ln(a,st,v)+ln(f.split('C')[0]+'l0 .01',st,v),
 pic=(x,y,w)=>ttlIc(k).replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${w}" `);
 return mini?`<svg viewBox="0 0 26 20"><circle cx="6.9" cy="11.25" r="2.75" fill="#FFFDF6" stroke="${ed}" stroke-width="1"/><circle cx="6.9" cy="11.25" r="1.25" fill="${O}"/>${yarn('M6.9 11.2C5.9 8 5.6 4 7.7 2.2C9.3 1 11.5 1.8 11 3.3','M11 3.3C10.8 3.9 10.6 4.2 10.3 4.8',`<path d="M8.7 4.5H11.7V6H8.7Z" fill="${bg}"/><path d="M8.7 4H11.7" stroke="${ed}" stroke-width="1"/>`,2.2,1)}${pic(12.2,5,12.5)}</svg>`
 :`<svg viewBox="0 0 44 40"><circle cx="12" cy="25" r="5" fill="#FFFDF6" stroke="${ed}" stroke-width="1.5"/><circle cx="12" cy="25" r="2.7" fill="${O}"/><circle cx="31.5" cy="25" r="11.6" fill="#FFFDF6"/><circle cx="31.5" cy="25" r="10.3" fill="none" stroke="${ed}" stroke-width="1.1" stroke-linecap="round" stroke-dasharray="2.1 2.5"/>${yarn('M12 25C10.2 19 9.4 9 13.5 4.2C16 1.3 20.6 2.6 20.1 6.6','M20.1 6.6C19.8 8.7 18.8 10.2 17.6 12.4',`<path d="M14.4 12H21.4V14.3H14.4Z" fill="${bg}"/><path d="M14.4 11.7H21.4" stroke="${ed}" stroke-width="1.5"/>`,3.3,1.6)}${pic(23.2,16.7,16.6)}</svg>`},
// 한 번 구운 머리 그림을 두고 쓴다 (삼성 인터넷이 SVG 색을 바꾸므로 캔버스로). w는 구울 너비 픽셀
TTLH=new Map(),
ttlHead=(k,w,mini)=>{const id=k+'|'+w+'|'+(mini?1:0);let p=TTLH.get(id);if(!p){p=Promise.resolve().then(()=>bake(ttlHd(k,mini),w,Math.round(w*(mini?20/26:40/44))));TTLH.set(id,p);p.catch(()=>TTLH.delete(id));if(TTLH.size>80)TTLH.delete(TTLH.keys().next().value)}return p},
// 창·방·알림에서 쓰는 증표
ttlTag=k=>TTL[k]?`<span class="ttl t${TTL[k].t||0}"><ttl-i k="${k}"></ttl-i><b>${TTL[k].n}</b></span>`:'';
// <ttl-i k="칭호">: 붙는 자리에서 스스로 구운 머리 그림을 채운다
if(typeof customElements=='object'&&!customElements.get('ttl-i'))customElements.define('ttl-i',class extends HTMLElement{
 connectedCallback(){
  const k=this.getAttribute('k');
  if(!TTL[k])return;
  this.setAttribute('aria-hidden','true');
  ttlHead(k,Math.round(50*dpr())).then(c=>{
   if(!this.isConnected)return;
   const v=document.createElement('canvas');
   v.width=c.width;v.height=c.height;
   v.getContext('2d').drawImage(c,0,0);
   this.replaceChildren(v)
  },()=>{})
 }
});

/* 지도: X와 y는 이름표(pill)에 준 값 그대로, z는 이름표 크기. 배율 k는 pill과 같다 */
const ttlW=(x,t)=>txW(x,t,10.6,600)+31.5;
/* 지도 증표: 꼬리표 몸과 머리 그림을 칭호마다 한 장으로 구워 두고, 프레임마다 그 한 장과 글자만 그린다. 머리 그림은 다 구워지면 그 장에 얹힌다
   꼬리표 높이 15.5. 실 고리는 위로 2.3만 나와서 이름표에 닿지 않는다. 확대하는 동안에는 새로 굽지 않고, 멈춰 있을 때 크기(TTLK)로 구운 것을 늘여 쓴다 */
const TTLK={k:0,s:0},TTLP=new Map(),
ttlPlate=(key,k,w)=>{
 const id=key+'|'+k+'|'+w;
 let c=TTLP.get(id);
 if(c)return c;
 const[bg,ed]=TTLC[TTL[key].t||0],h=15.5;
 c=document.createElement('canvas');
 c.width=Math.ceil((w+3)*k);
 c.height=Math.ceil(20*k);
 const x=c.getContext('2d');
 x.scale(k,k);
 x.translate(1.5,3.5);
 // 몸: 왼쪽 두 귀를 접은 꼬리표
 x.beginPath();
 x.moveTo(5,.5);x.lineTo(w-2,.5);x.quadraticCurveTo(w-.5,.5,w-.5,2);x.lineTo(w-.5,h-2);x.quadraticCurveTo(w-.5,h-.5,w-2,h-.5);x.lineTo(5,h-.5);x.lineTo(.5,h-5);x.lineTo(.5,5);
 x.closePath();
 x.fillStyle=bg;x.fill();
 x.strokeStyle=ed;x.lineWidth=1;x.lineJoin='round';x.stroke();
 x.setTransform(1,0,0,1,0,0);
 ttlHead(key,Math.round(26*k),1).then(v=>x.drawImage(v,0,0),()=>{});
 TTLP.set(id,c);
 if(TTLP.size>60)TTLP.delete(TTLP.keys().next().value);
 return c
};
function ttlDraw(x,k,key,X,y,z=12.5){
 const q=TTL[key];
 if(!q)return;
 const w=ttlW(x,q.n),L=X-w/2,U=y+z*.8+3,s=TTLK.s||k,c=ttlPlate(key,s,w),m=x.getTransform();
 if(s==k)x.drawImage(c,Math.round((L-1.5)*k+m.e)-m.e,Math.round((U-3.5)*k+m.f)-m.f);
 else x.drawImage(c,(L-1.5)*k,(U-3.5)*k,c.width*k/s,c.height*k/s);
 x.font=`600 ${10.6*k}px ${TXF}`;
 x.fillStyle='#4B3345';
 x.textAlign='center';
 x.textBaseline='middle';
 x.fillText(q.n,(X+9.5)*k,(U+15.5/2+.6)*k)
}
/* 여럿 모였을 때: 내 것은 늘, 다른 사람은 가까운 넷까지만. 이름표, 다른 사람 몸, 먼저 놓인 딱지와 겹치면 그 사람 것은 쉬어 간다
   P=[{k:칭호,X,y,me:1}] (칭호가 없는 사람도 k 없이 넣으면 얼굴을 안 가린다), lab은 이름표 목록 그대로 */
function ttlAll(x,k,P,lab){
 if(k==TTLK.k||!TTLK.s)TTLK.s=k;
 TTLK.k=k;
 const me=P.find(p=>p.me),d=p=>me?Math.hypot(p.X-me.X,p.y-me.y):0,
 B=lab.map(([t,X,y,z=15])=>{const w=txW(x,t,z*.86)+18;return[X-w/2,y-z*.8,X+w/2,y+z*.8,X,y]});
 for(const p of P)B.push([p.X-18,p.y-68,p.X+18,p.y-20,p.X,p.y]);
 let n=0;
 for(const p of P.filter(p=>TTL[p.k]).sort((a,b)=>(b.me||0)-(a.me||0)||d(a)-d(b))){
  if(!p.me&&(n>3||d(p)>190))break;
  const w=ttlW(x,TTL[p.k].n),U=p.y+(p.z||12.5)*.8+3,b=[p.X-w/2,U-2,p.X+w/2,U+15.5];
  if(!p.me){if(B.some(q=>!(q[4]==p.X&&q[5]==p.y)&&b[0]<q[2]+2&&b[2]>q[0]-2&&b[1]<q[3]&&b[3]>q[1]))continue;n++}
  B.push([...b]);
  ttlDraw(x,k,p.k,p.X,p.y,p.z)
 }
}

/* 고르는 창: me 이름, on 지금 건 칭호(없으면 ''), got 얻은 칭호들, G 묶음 [[제목,[칭호 키…]],…]
   ttlPick 을 이것으로 바꾼다. 걸 수 있는 것은 맨 위에 모으고, 못 얻은 것은 묶음마다 접어 둔다. 묶음에 빠진 키는 "그 밖에"로 간다 */
const TTLG=[
 ['단수',['first','r100','r500','r1000','r5000','r10000','day1','day100','frog','frog10']],
 ['뜬 날과 시간',['steady','d7','d100','d365','long1','long3','owl','dawn']],
 ['바늘과 작품',['hook','ndl','both','done','done10','goal','octo','rest3','kinds','parts','yarn','yarn50']],
 ['페이스와 수업',['pace','pace30','fast','zap','turtle','edu1','eduall','mid','quiz']],
 ['마을과 친구',['new','doo','pal','pal1','pal5','pal10','pal20','pal30','coco','coco30','dex10','tree']],
 ['다 같이',['to1','toh1','toh10','toh50','top5','top20','tof7','hmd']],
 ['특별한 날',['xmas','ny','back']]
],
ttlPick=(me,on,got,G=TTLG)=>{
 const ok='<svg class="ttlk" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
 row=(k,g)=>g?`<button type="button" class="ttlr" data-a="ttlSet" data-id="${k}" aria-pressed="${k==on}"><i>${ttlIc(k)}</i><span><b>${TTL[k].n}</b></span>${ok}</button>`:`<div class="ttlr no"><i>${ttlIc(k)}</i><span><b>${TTL[k].n}</b><small>${TTL[k].h}</small></span></div>`,
 K=Object.keys(TTL),has=new Set(got),all=new Set(G.flatMap(q=>q[1])),rest=K.filter(k=>!all.has(k)),
 L=(rest.length?[...G,['그 밖에',rest]]:G).map(([t,l])=>[t,l.filter(k=>TTL[k])]),
 mine=L.flatMap(q=>q[1]).filter(k=>has.has(k));
 return`<h2>칭호</h2><div class="ttlv"><span class="ttlm">${me}</span>${ttlTag(on)}</div><h3>걸 수 있는 칭호</h3><div class="grp ttlg"><button type="button" class="ttlr" data-a="ttlSet" data-id="" aria-pressed="${!on}"><i class="ttl0"></i><span><b>안 걸기</b></span>${ok}</button>${mine.map(k=>row(k,1)).join('')}</div>${mine.length<K.length?`<h3>뜨다 보면 생겨요</h3>${L.map(([t,l])=>{
  const n=l.filter(k=>!has.has(k));
  return n.length?`<details class="grp ttld"><summary><span class="ttls">${n.slice(0,3).map(k=>`<i>${ttlIc(k)}</i>`).join('')}</span><b>${t}</b><small>${n.length}개</small><svg class="ttlc" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary>${n.map(k=>row(k,0)).join('')}</details>`:''
 }).join('')}`:''}`
};
// 새 칭호 알림. body 끝에 넣고 5초쯤 뒤 .bye 를 붙였다가 지운다
const ttlNew=k=>`<div class="ttln" role="status"><span><small>새 칭호를 받았어요</small>${ttlTag(k)}</span><button type="button" class="btn" data-a="ttlSet" data-id="${k}">걸기</button></div>`;

/* ---------- 칭호 얻기: 뜨다 보면 저절로 생기고, 한 번 얻으면 안 사라진다. 벌도 순위도 없다 ---------- */
const ttlS=()=>S.tt||={got:{},on:'',owl:[],dawn:[]},
ttlRows=()=>Math.max(Object.values(S.days||{}).reduce((a,d)=>a+(d.rows||0),0),S.projects.reduce((a,p)=>a+(U(p)=='cm'?0:p.rows||0),0)),
TTLOK={
 new:()=>!!S.town,
 first:()=>ttlRows()>0,
 steady:()=>Object.values(S.days||{}).filter(d=>d.rows>0).length>=30,
 r100:()=>ttlRows()>=100,
 r1000:()=>ttlRows()>=1000,
 mid:()=>TTLOK.eduall()||uqDays()>=15||ttlRows()>=1000,
 r10000:()=>ttlRows()>=10000,
 owl:()=>ttlS().owl.length>=10,
 dawn:()=>ttlS().dawn.length>=10,
 done:()=>S.projects.some(p=>p.status=='done'),
 octo:()=>S.projects.filter(p=>p.status=='ing').length>=5,
 yarn:()=>(S.yarns||[]).length>=20,
 coco:()=>(S.fm?.n||0)>=10,
 pace:()=>S.projects.reduce((a,p)=>a+(p.pc?.length||0),0)>=10,
 frog:()=>!!ttlS().frog,
 pal:()=>Object.keys(S.hm||{}).length>0,
 r500:()=>ttlRows()>=500,
 r5000:()=>ttlRows()>=5000,
 d7:()=>ttlDays().length>=7,
 d100:()=>ttlDays().length>=100,
 d365:()=>ttlDays().length>=365,
 day100:()=>Object.values(S.days||{}).some(d=>d.rows>=100),
 day1:()=>Object.values(S.days||{}).some(d=>d.rows==1),
 long1:()=>(ttlS().lg||0)>=3600,
 long3:()=>(ttlS().lg||0)>=10800,
 done10:()=>S.projects.filter(p=>p.status=='done').length>=10,
 goal:()=>S.projects.some(p=>p.goal>0&&p.rows>=p.goal),
 rest3:()=>S.projects.filter(p=>p.status=='wait').length>=3,
 kinds:()=>new Set(S.projects.map(p=>kindOf(p))).size>=4,
 parts:()=>S.projects.some(p=>p.parts?.length>=2),
 yarn50:()=>(S.yarns||[]).length>=50,
 edu1:()=>Object.keys(S.edu||{}).length>=1,
 eduall:()=>typeof EDU!='undefined'&&EDU.length>0&&EDU.every(e=>S.edu?.[e.i]),
 quiz:()=>typeof QZ!='undefined'&&QZ.length>0&&QZ.every((_,i)=>S.qz?.[i]),
 pal1:()=>(S.pn||0)>=1,
 pal5:()=>(S.pn||0)>=5,
 pal10:()=>(S.pn||0)>=10,
 pal20:()=>(S.pn||0)>=20,
 pal30:()=>(S.pn||0)>=30,
 to1:()=>(S.tog?.p||[]).length>=1,
 top5:()=>(S.tog?.p||[]).length>=5,
 top20:()=>(S.tog?.p||[]).length>=20,
 toh1:()=>(S.tog?.s||0)>=3600,
 toh10:()=>(S.tog?.s||0)>=36e3,
 toh50:()=>(S.tog?.s||0)>=18e4,
 tof7:()=>!!S.tog?.f,
 hmd:()=>Object.values(S.hm||{}).some(i=>P(i)?.status=='done'),
 dex10:()=>Object.keys(S.dex||{}).length>=10,
 tree:()=>!!S.trd,
 doo:()=>(S.doos||[]).length>0,
 coco30:()=>(S.fm?.n||0)>=30,
 pace30:()=>ttlPc().length>=30,
 fast:()=>S.projects.some(p=>pcCmp(p)),
 xmas:()=>ttlDays().some(k=>/-12-2[45]$/.test(k)),
 ny:()=>ttlDays().some(k=>/-01-01$/.test(k)),
 back:()=>ttlDays().some((k,i,l)=>i&&new Date(k)-new Date(l[i-1])>=30*864e5),
 frog10:()=>!!ttlS().frog10,
 hook:()=>S.projects.some(ttlHk),
 ndl:()=>S.projects.some(p=>!ttlHk(p)),
 both:()=>S.projects.some(ttlHk)&&S.projects.some(p=>!ttlHk(p)),
 zap:()=>ttlPc().some(q=>q[1]<60),
 turtle:()=>ttlPc().filter(q=>q[1]>=240).length>=5
},
ttlDays=()=>Object.keys(S.days||{}).filter(k=>S.days[k].rows>0).sort(),
ttlPc=()=>S.projects.flatMap(p=>p.pc||[]),
ttlHk=p=>/코바늘|crochet|かぎ針/i.test(p.needle||''),
ttlLong=s=>{const o=ttlS();if(s>(o.lg||0)){o.lg=Math.round(s);clearTimeout(ttlMark.t);ttlMark.t=setTimeout(ttlCheck,2500)}},
ttlGot=()=>Object.keys(TTL).filter(k=>ttlS().got[k]);
// 무엇이든 저장될 때 부른다(app/02-save.js). 켜고 나서 조용히 한 번 챙긴 뒤부터(ttlRd) 새로 얻은 것을 알린다
let ttlNt=0,ttlRd=0,ttlTm=0,ttlPd='',ttlWt=0;
const ttlSoon=()=>{if(ttlRd&&!ttlTm)ttlTm=setTimeout(()=>{ttlTm=0;try{ttlCheck();moChk()}catch(e){}},1500)},
// 창이나 '편하게 세기', 도안이 떠 있으면 알림을 미루고, 다 닫으면 보여 준다
ttlBusy=()=>document.querySelector('#sheet[open]')||(typeof BC!='undefined'&&BC)||(typeof view!='undefined'&&view)||(typeof RS!='undefined'&&RS),
ttlWait=()=>{clearTimeout(ttlWt);ttlWt=setTimeout(()=>{if(!ttlPd)return;if(ttlBusy())return ttlWait();const k=ttlPd;ttlPd='';if(TTL[k])ttlShow(k)},600)},
ttlShow=(k,s)=>{
 ttlBye();document.querySelector('.ttln')?.remove();
 document.body.insertAdjacentHTML('beforeend',s||ttlNew(k));
 const e=document.querySelector('.ttln');
 try{e.popover='manual';e.showPopover()}catch(x){}
 ttlNt=setTimeout(ttlBye,6000)
};

function ttlBye(){clearTimeout(ttlNt);const e=document.querySelector('.ttln');if(!e)return;e.classList.add('bye');setTimeout(()=>e.remove(),200)}
// 단을 더하거나 뺄 때 부른다: 밤·새벽에 뜬 날과 풀어 본 일을 적는다
function ttlMark(d){
 const o=ttlS(),h=new Date().getHours(),k=dk();
 if(d<0)o.frog=1;
 if(d<=-10)o.frog10=1;
 else if(d>0){const l=h>=23||h<4?o.owl:h<7?o.dawn:null;if(l&&!l.includes(k)&&l.length<10)l.push(k)}
 clearTimeout(ttlMark.t);ttlMark.t=setTimeout(ttlCheck,1500)
}
function ttlCheck(q){
 const o=ttlS(),nw=[];
 if(o.on&&!TTL[o.on]){o.on='';o.set=0}
 for(const k in TTL)if(!o.got[k]&&TTLOK[k]&&(()=>{try{return TTLOK[k]()}catch(e){return 0}})()){o.got[k]=Date.now();nw.push(k)}
 if(!o.set&&!o.on&&!nw.length){const g=Object.keys(o.got).filter(k=>TTL[k]);if(g.length){o.on=o.got.new?'new':g[0];save();if(typeof twSoon=='function')twSoon()}}
 if(!nw.length)return;
 const top=nw.at(-1);
 // 아직 아무것도 골라 본 적이 없으면 처음 얻은 칭호를 걸어 둔다
 if(!o.set&&!o.on){o.on=nw[0];if(typeof twSoon=='function')twSoon()}
 save();
 if(q||!S.town)return;
 if(ttlBusy()){ttlPd=top;ttlWait();return}
 ttlShow(top)
}
Object.assign(WA,{
 ttlOpen(){ttlCheck();ttlPd='';smk('ttl',WA.ttlOpen);sheet(ttlPick(esc(S.town?.n||S.me.name||'나'),ttlS().on,ttlGot()))},
 ttlSet(id){const o=ttlS();if(id&&!o.got[id])return;o.on=id||'';o.set=1;save();ttlBye();if(typeof twSoon=='function')twSoon();WA.ttlOpen();toast(id?'칭호를 걸었어요':'칭호를 내렸어요')}
});
// 마을 정보는 조금 늦게 올 수 있어 몇 번 본다
for(const t of[2500,9000,30000])setTimeout(()=>{try{if(typeof S=='object'&&S){ttlCheck(!ttlRd);if(ttlRd)moChk();ttlRd=1}}catch(e){}},t);

// 새 칭호 알림: 알림 밖을 누르면 바로 사라져 밑의 단추를 가리지 않는다
document.addEventListener('pointerdown',e=>{if(document.querySelector('.ttln')&&!e.target.closest?.('.ttln'))ttlBye()},true);

// 위젯에 넘길 칭호 꼬리표 그림. 지도 증표와 같은 그림을 크게 구워 글자까지 얹는다
async function ttlPng(key){
 const q=TTL[key],k=6;
 if(!q)return'';
 try{await document.fonts.ready}catch(e){}
 const w=ttlW(document.createElement('canvas').getContext('2d'),q.n),p=ttlPlate(key,k,w);
 try{await ttlHead(key,Math.round(26*k),1)}catch(e){}
 await new Promise(r=>setTimeout(r));
 const c=document.createElement('canvas');
 c.width=p.width;c.height=p.height;
 const x=c.getContext('2d');
 x.drawImage(p,0,0);
 x.font=`600 ${10.6*k}px ${TXF}`;x.fillStyle='#4B3345';x.textAlign='center';x.textBaseline='middle';
 x.fillText(q.n,(1.5+w/2+9.5)*k,(3.5+15.5/2+.6)*k);
 return c.toDataURL('image/png').split(',')[1]
}

/* 함께 뜬 시간: 뜨기 시간을 재는 동안 진짜 사람(코코 주민은 빼고)이 곁에 있으면 30초마다 더한다. S.tog = {s 초, p 같이 뜬 사람 집 번호(스물까지), f 가득 찬 모임터}
   모임터는 옆에서 뜨는 중인 사람, 뜨숲은 화면 안에 보이는 사람, 방에 놀러 가면 그 방에 있는 사람. 앱이 안 보이는 동안은 세지 않는다 */
const togReal=i=>!!i&&i!=S.town?.id&&!/^coco/.test(i),
togL=()=>T.camp!=null?(T.pp||[]).filter(h=>h.on).map(h=>h.i||h.id).filter(togReal)
 :typeof SQ!='undefined'&&SQ?.in?[...SQ.pp.keys()].filter(togReal)
 :T.me?[...LV.m.values()].filter(o=>Math.abs(o.x-T.me.x)<240&&Math.abs(o.y-T.me.y)<380).map(o=>o.i).filter(togReal):[],
togTick=(s=30)=>{
 if(document.hidden||!S.timer||!S.town||tab!='town')return;
 const l=togL();
 if(!l.length)return;
 const o=S.tog||={s:0,p:[]},a=o.s,n=o.p.length;
 o.s+=s;
 for(const i of l)if(o.p.length<20&&!o.p.includes(i))o.p.push(i);
 const f=!o.f&&T.camp!=null&&T.pp.length>=6;
 if(f)o.f=1;
 // 다른 저장에 묻어가고, 새 사람을 만났거나 5분이 찼을 때만 따로 저장한다
 if(f||o.p.length>n||Math.floor(a/300)!=Math.floor(o.s/300))save()
};
setInterval(togTick,30000,30);
