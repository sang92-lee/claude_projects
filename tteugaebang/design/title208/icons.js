/* 새 칭호 그림 35개. ttlIc 안 객체 {new:()=>…, pal:()=>…} 의 맨 끝에 그대로 이어 붙인다 (앞 줄 뒤에 쉼표 하나) */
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
