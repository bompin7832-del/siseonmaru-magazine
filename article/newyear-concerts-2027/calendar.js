/* =========================================================
   시선마루 — 2027년 1월 문화달력 (인터랙티브)
   · 외부 라이브러리 없음. 순수 자바스크립트.
   · 데이터는 review-newyear-concerts-2027/index.html 에 이미 검증돼 들어 있는
     신년음악회 11편 · 전통·가족·뮤지컬·연극 9편 · 겨울 전시 9편(개막)과 표 4 예매 달력에서만 펼쳤다.
   ========================================================= */
(function () {
  'use strict';

  function initNewYearCalendar() {

  var DATA = {"year":2027,"month":1,"days":31,"firstWeekday":5,"weekdays":["일","월","화","수","목","금","토"],"events":[{"d":1,"cat":"music","time":"17:00","title":"앙상블 버라이어티 신년음악회 〈축배의 노래〉","place":"세종문화회관 세종체임버홀","note":"전석 3만 원 · 7세 이상","href":"#ny-0101","tag":null,"sub":null},{"d":3,"cat":"music","time":"13:00·17:00","title":"2027 국립오페라단 신년음악회","place":"국립극장 해오름극장","note":"V 12만·R 9만·S 7만·A 5만 원 · 초등학생 이상","href":"#ny-0103","tag":null,"sub":null},{"d":6,"cat":"music","time":"19:00","title":"2027 신년음악회 — 문화체육관광부·예술의전당·KBS","place":"예술의전당 콘서트홀","note":"일반석 1만 원(1인 2매) · 초등학생 이상","href":"#ny-0106","tag":null,"sub":null},{"d":7,"cat":"music","time":"19:30","title":"2027 누구나 클래식 with 경기필하모닉오케스트라","place":"세종문화회관 세종대극장","note":"선택제 1천~1만 원 · 7세 이상","href":"#ny-0107","tag":null,"sub":null},{"d":8,"cat":"music","time":"19:30","title":"국립국악관현악단 〈2027 신년 음악회〉","place":"국립극장 해오름극장","note":"R 5만·S 3만·A 2만 원 · 초등학생 이상","href":"#ny-0108","tag":null,"sub":null},{"d":9,"cat":"music","time":"19:30","title":"2027 서울시향 신년 음악회","place":"롯데콘서트홀","note":"R 12만·S 9만·A 6만·B 4만·C 2만 원 · 초등학생 이상","href":"#ny-0109","tag":null,"sub":null},{"d":12,"cat":"music","time":"19:30","title":"이 무지치 창단 75주년 신년음악회","place":"예술의전당 콘서트홀","note":"R 13만·S 10만·A 7만·B 5만 원 · 초등학생 이상","href":"#ny-0112","tag":null,"sub":null},{"d":18,"cat":"music","time":"19:30","title":"조수미 & 빈 요한 슈트라우스 오케스트라 〈신년음악회〉","place":"롯데콘서트홀","note":"R 22만·S 16만·A 12만·B 9만 원 · 초등학생 이상","href":"#ny-0118","tag":null,"sub":null},{"d":20,"cat":"music","time":"19:30","title":"강남심포니오케스트라 창단 30주년 제121회 정기연주회 〈2027 신년음악회〉","place":"롯데콘서트홀","note":"R 5만·S 3만·A 2만 원 · 초등학생 이상","href":"#ny-0120","tag":null,"sub":null},{"d":22,"cat":"music","time":"20:00","title":"2027 대원문화재단 신년음악회","place":"롯데콘서트홀","note":"전석 초대(일반 판매 없음) · 초등학생 이상","href":"#ny-0122","tag":null,"sub":null},{"d":23,"cat":"music","time":"17:00","title":"2027 빈 소년 합창단 신년음악회","place":"예술의전당 콘서트홀","note":"R 12만·S 9만·A 6만·B 3만 원 · 초등학생 이상","href":"#ny-0123","tag":null,"sub":null},{"d":1,"cat":"stage","time":"19:30","title":"국립극장 마당놀이 《춘풍처도 온다》","place":"국립극장 하늘극장","note":"전석 7만 원 · 초등학생 이상 · 120분","href":"#st-chunpung","tag":null,"sub":null,"dot":true,"close":false},{"d":2,"cat":"stage","time":"15:00","title":"국립극장 마당놀이 《춘풍처도 온다》","place":"국립극장 하늘극장","note":"전석 7만 원 · 초등학생 이상 · 120분","href":"#st-chunpung","tag":null,"sub":null,"dot":true,"close":false},{"d":3,"cat":"stage","time":"15:00","title":"국립극장 마당놀이 《춘풍처도 온다》","place":"국립극장 하늘극장","note":"전석 7만 원 · 초등학생 이상 · 120분","href":"#st-chunpung","tag":null,"sub":null,"dot":true,"close":false},{"d":5,"cat":"stage","time":"15:00","title":"국립극장 마당놀이 《춘풍처도 온다》","place":"국립극장 하늘극장","note":"전석 7만 원 · 초등학생 이상 · 120분","href":"#st-chunpung","tag":null,"sub":null,"dot":false,"close":false},{"d":6,"cat":"stage","time":"15:00","title":"국립극장 마당놀이 《춘풍처도 온다》","place":"국립극장 하늘극장","note":"전석 7만 원 · 초등학생 이상 · 120분","href":"#st-chunpung","tag":null,"sub":null,"dot":true,"close":false},{"d":7,"cat":"stage","time":"15:00","title":"국립극장 마당놀이 《춘풍처도 온다》","place":"국립극장 하늘극장","note":"전석 7만 원 · 초등학생 이상 · 120분","href":"#st-chunpung","tag":null,"sub":null,"dot":false,"close":false},{"d":8,"cat":"stage","time":"19:30","title":"국립극장 마당놀이 《춘풍처도 온다》","place":"국립극장 하늘극장","note":"전석 7만 원 · 초등학생 이상 · 120분","href":"#st-chunpung","tag":null,"sub":null,"dot":true,"close":false},{"d":9,"cat":"stage","time":"15:00","title":"국립극장 마당놀이 《춘풍처도 온다》","place":"국립극장 하늘극장","note":"전석 7만 원 · 초등학생 이상 · 120분","href":"#st-chunpung","tag":null,"sub":null,"dot":true,"close":false},{"d":10,"cat":"stage","time":"15:00","title":"국립극장 마당놀이 《춘풍처도 온다》","place":"국립극장 하늘극장","note":"전석 7만 원 · 초등학생 이상 · 120분","href":"#st-chunpung","tag":null,"sub":null,"dot":true,"close":false},{"d":12,"cat":"stage","time":"15:00","title":"국립극장 마당놀이 《춘풍처도 온다》","place":"국립극장 하늘극장","note":"전석 7만 원 · 초등학생 이상 · 120분","href":"#st-chunpung","tag":null,"sub":null,"dot":false,"close":false},{"d":13,"cat":"stage","time":"15:00","title":"국립극장 마당놀이 《춘풍처도 온다》","place":"국립극장 하늘극장","note":"전석 7만 원 · 초등학생 이상 · 120분","href":"#st-chunpung","tag":null,"sub":null,"dot":false,"close":false},{"d":14,"cat":"stage","time":"15:00","title":"국립극장 마당놀이 《춘풍처도 온다》","place":"국립극장 하늘극장","note":"전석 7만 원 · 초등학생 이상 · 120분","href":"#st-chunpung","tag":null,"sub":null,"dot":false,"close":false},{"d":15,"cat":"stage","time":"19:30","title":"국립극장 마당놀이 《춘풍처도 온다》","place":"국립극장 하늘극장","note":"전석 7만 원 · 초등학생 이상 · 120분","href":"#st-chunpung","tag":null,"sub":null,"dot":false,"close":false},{"d":16,"cat":"stage","time":"15:00","title":"국립극장 마당놀이 《춘풍처도 온다》","place":"국립극장 하늘극장","note":"전석 7만 원 · 초등학생 이상 · 120분","href":"#st-chunpung","tag":null,"sub":null,"dot":true,"close":false},{"d":17,"cat":"stage","time":"15:00","title":"국립극장 마당놀이 《춘풍처도 온다》","place":"국립극장 하늘극장","note":"전석 7만 원 · 초등학생 이상 · 120분","href":"#st-chunpung","tag":null,"sub":null,"dot":true,"close":false},{"d":19,"cat":"stage","time":"15:00","title":"국립극장 마당놀이 《춘풍처도 온다》","place":"국립극장 하늘극장","note":"전석 7만 원 · 초등학생 이상 · 120분","href":"#st-chunpung","tag":null,"sub":null,"dot":false,"close":false},{"d":20,"cat":"stage","time":"15:00","title":"국립극장 마당놀이 《춘풍처도 온다》","place":"국립극장 하늘극장","note":"전석 7만 원 · 초등학생 이상 · 120분","href":"#st-chunpung","tag":null,"sub":null,"dot":true,"close":false},{"d":21,"cat":"stage","time":"15:00","title":"국립극장 마당놀이 《춘풍처도 온다》","place":"국립극장 하늘극장","note":"전석 7만 원 · 초등학생 이상 · 120분","href":"#st-chunpung","tag":null,"sub":null,"dot":true,"close":false},{"d":22,"cat":"stage","time":"19:30","title":"국립극장 마당놀이 《춘풍처도 온다》","place":"국립극장 하늘극장","note":"전석 7만 원 · 초등학생 이상 · 120분","href":"#st-chunpung","tag":null,"sub":null,"dot":false,"close":false},{"d":23,"cat":"stage","time":"15:00","title":"국립극장 마당놀이 《춘풍처도 온다》","place":"국립극장 하늘극장","note":"전석 7만 원 · 초등학생 이상 · 120분","href":"#st-chunpung","tag":null,"sub":null,"dot":true,"close":false},{"d":24,"cat":"stage","time":"15:00","title":"국립극장 마당놀이 《춘풍처도 온다》","place":"국립극장 하늘극장","note":"전석 7만 원 · 초등학생 이상 · 120분","href":"#st-chunpung","tag":"폐막","sub":null,"dot":true,"close":true},{"d":6,"cat":"stage","time":"11:00","title":"가족 뮤지컬 《나는 반딧불》","place":"꿈의숲아트센터 퍼포먼스홀","note":"반디석 7만 원 · 24개월 이상 · 60분","href":"#st-firefly","tag":"개막","sub":null,"dot":true,"close":false},{"d":13,"cat":"stage","time":"11:00","title":"가족 뮤지컬 《나는 반딧불》","place":"꿈의숲아트센터 퍼포먼스홀","note":"반디석 7만 원 · 24개월 이상 · 60분","href":"#st-firefly","tag":null,"sub":null,"dot":false,"close":false},{"d":20,"cat":"stage","time":"11:00","title":"가족 뮤지컬 《나는 반딧불》","place":"꿈의숲아트센터 퍼포먼스홀","note":"반디석 7만 원 · 24개월 이상 · 60분","href":"#st-firefly","tag":null,"sub":null,"dot":true,"close":false},{"d":27,"cat":"stage","time":"11:00","title":"가족 뮤지컬 《나는 반딧불》","place":"꿈의숲아트센터 퍼포먼스홀","note":"반디석 7만 원 · 24개월 이상 · 60분","href":"#st-firefly","tag":null,"sub":null,"dot":false,"close":false},{"d":7,"cat":"stage","time":"11:00","title":"가족 뮤지컬 《나는 반딧불》","place":"꿈의숲아트센터 퍼포먼스홀","note":"반디석 7만 원 · 24개월 이상 · 60분","href":"#st-firefly","tag":null,"sub":null,"dot":false,"close":false},{"d":14,"cat":"stage","time":"11:00","title":"가족 뮤지컬 《나는 반딧불》","place":"꿈의숲아트센터 퍼포먼스홀","note":"반디석 7만 원 · 24개월 이상 · 60분","href":"#st-firefly","tag":null,"sub":null,"dot":false,"close":false},{"d":21,"cat":"stage","time":"11:00","title":"가족 뮤지컬 《나는 반딧불》","place":"꿈의숲아트센터 퍼포먼스홀","note":"반디석 7만 원 · 24개월 이상 · 60분","href":"#st-firefly","tag":null,"sub":null,"dot":true,"close":false},{"d":28,"cat":"stage","time":"11:00","title":"가족 뮤지컬 《나는 반딧불》","place":"꿈의숲아트센터 퍼포먼스홀","note":"반디석 7만 원 · 24개월 이상 · 60분","href":"#st-firefly","tag":null,"sub":null,"dot":true,"close":false},{"d":8,"cat":"stage","time":"19:30","title":"가족 뮤지컬 《나는 반딧불》","place":"꿈의숲아트센터 퍼포먼스홀","note":"반디석 7만 원 · 24개월 이상 · 60분","href":"#st-firefly","tag":null,"sub":null,"dot":true,"close":false},{"d":15,"cat":"stage","time":"19:30","title":"가족 뮤지컬 《나는 반딧불》","place":"꿈의숲아트센터 퍼포먼스홀","note":"반디석 7만 원 · 24개월 이상 · 60분","href":"#st-firefly","tag":null,"sub":null,"dot":false,"close":false},{"d":22,"cat":"stage","time":"19:30","title":"가족 뮤지컬 《나는 반딧불》","place":"꿈의숲아트센터 퍼포먼스홀","note":"반디석 7만 원 · 24개월 이상 · 60분","href":"#st-firefly","tag":null,"sub":null,"dot":false,"close":false},{"d":29,"cat":"stage","time":"19:30","title":"가족 뮤지컬 《나는 반딧불》","place":"꿈의숲아트센터 퍼포먼스홀","note":"반디석 7만 원 · 24개월 이상 · 60분","href":"#st-firefly","tag":null,"sub":null,"dot":false,"close":false},{"d":9,"cat":"stage","time":"11:00·14:00·16:30","title":"가족 뮤지컬 《나는 반딧불》","place":"꿈의숲아트센터 퍼포먼스홀","note":"반디석 7만 원 · 24개월 이상 · 60분","href":"#st-firefly","tag":null,"sub":null,"dot":true,"close":false},{"d":16,"cat":"stage","time":"11:00·14:00·16:30","title":"가족 뮤지컬 《나는 반딧불》","place":"꿈의숲아트센터 퍼포먼스홀","note":"반디석 7만 원 · 24개월 이상 · 60분","href":"#st-firefly","tag":null,"sub":null,"dot":true,"close":false},{"d":23,"cat":"stage","time":"11:00·14:00·16:30","title":"가족 뮤지컬 《나는 반딧불》","place":"꿈의숲아트센터 퍼포먼스홀","note":"반디석 7만 원 · 24개월 이상 · 60분","href":"#st-firefly","tag":null,"sub":null,"dot":true,"close":false},{"d":30,"cat":"stage","time":"11:00·14:00·16:30","title":"가족 뮤지컬 《나는 반딧불》","place":"꿈의숲아트센터 퍼포먼스홀","note":"반디석 7만 원 · 24개월 이상 · 60분","href":"#st-firefly","tag":null,"sub":null,"dot":true,"close":false},{"d":10,"cat":"stage","time":"11:00·14:00","title":"가족 뮤지컬 《나는 반딧불》","place":"꿈의숲아트센터 퍼포먼스홀","note":"반디석 7만 원 · 24개월 이상 · 60분","href":"#st-firefly","tag":null,"sub":null,"dot":true,"close":false},{"d":17,"cat":"stage","time":"11:00·14:00","title":"가족 뮤지컬 《나는 반딧불》","place":"꿈의숲아트센터 퍼포먼스홀","note":"반디석 7만 원 · 24개월 이상 · 60분","href":"#st-firefly","tag":null,"sub":null,"dot":true,"close":false},{"d":24,"cat":"stage","time":"11:00·14:00","title":"가족 뮤지컬 《나는 반딧불》","place":"꿈의숲아트센터 퍼포먼스홀","note":"반디석 7만 원 · 24개월 이상 · 60분","href":"#st-firefly","tag":null,"sub":null,"dot":true,"close":false},{"d":31,"cat":"stage","time":"11:00·14:00","title":"가족 뮤지컬 《나는 반딧불》","place":"꿈의숲아트센터 퍼포먼스홀","note":"반디석 7만 원 · 24개월 이상 · 60분","href":"#st-firefly","tag":null,"sub":null,"dot":true,"close":false},{"d":8,"cat":"stage","time":"11:00·14:00","title":"《넘버블록스 시즌2: 자이언트 랜드를 찾아서》","place":"국립중앙박물관 극장 용","note":"VIP 7만 7천·R 6만 6천·S 4만 4천 원 · 24개월 이상 · 75분","href":"#st-numberblocks","tag":"개막","sub":null,"dot":true,"close":false},{"d":9,"cat":"stage","time":"11:00·14:00·16:30","title":"《넘버블록스 시즌2: 자이언트 랜드를 찾아서》","place":"국립중앙박물관 극장 용","note":"VIP 7만 7천·R 6만 6천·S 4만 4천 원 · 24개월 이상 · 75분","href":"#st-numberblocks","tag":null,"sub":null,"dot":true,"close":false},{"d":10,"cat":"stage","time":"11:00·14:00·16:30","title":"《넘버블록스 시즌2: 자이언트 랜드를 찾아서》","place":"국립중앙박물관 극장 용","note":"VIP 7만 7천·R 6만 6천·S 4만 4천 원 · 24개월 이상 · 75분","href":"#st-numberblocks","tag":null,"sub":null,"dot":true,"close":false},{"d":12,"cat":"stage","time":"11:00·14:00","title":"《넘버블록스 시즌2: 자이언트 랜드를 찾아서》","place":"국립중앙박물관 극장 용","note":"VIP 7만 7천·R 6만 6천·S 4만 4천 원 · 24개월 이상 · 75분","href":"#st-numberblocks","tag":null,"sub":null,"dot":false,"close":false},{"d":13,"cat":"stage","time":"11:00·14:00","title":"《넘버블록스 시즌2: 자이언트 랜드를 찾아서》","place":"국립중앙박물관 극장 용","note":"VIP 7만 7천·R 6만 6천·S 4만 4천 원 · 24개월 이상 · 75분","href":"#st-numberblocks","tag":null,"sub":null,"dot":false,"close":false},{"d":14,"cat":"stage","time":"11:00·14:00","title":"《넘버블록스 시즌2: 자이언트 랜드를 찾아서》","place":"국립중앙박물관 극장 용","note":"VIP 7만 7천·R 6만 6천·S 4만 4천 원 · 24개월 이상 · 75분","href":"#st-numberblocks","tag":null,"sub":null,"dot":false,"close":false},{"d":15,"cat":"stage","time":"11:00·14:00","title":"《넘버블록스 시즌2: 자이언트 랜드를 찾아서》","place":"국립중앙박물관 극장 용","note":"VIP 7만 7천·R 6만 6천·S 4만 4천 원 · 24개월 이상 · 75분","href":"#st-numberblocks","tag":null,"sub":null,"dot":false,"close":false},{"d":16,"cat":"stage","time":"11:00·14:00·16:30","title":"《넘버블록스 시즌2: 자이언트 랜드를 찾아서》","place":"국립중앙박물관 극장 용","note":"VIP 7만 7천·R 6만 6천·S 4만 4천 원 · 24개월 이상 · 75분","href":"#st-numberblocks","tag":null,"sub":null,"dot":true,"close":false},{"d":17,"cat":"stage","time":"11:00·14:00·16:30","title":"《넘버블록스 시즌2: 자이언트 랜드를 찾아서》","place":"국립중앙박물관 극장 용","note":"VIP 7만 7천·R 6만 6천·S 4만 4천 원 · 24개월 이상 · 75분","href":"#st-numberblocks","tag":null,"sub":null,"dot":true,"close":false},{"d":19,"cat":"stage","time":"11:00·14:00","title":"《넘버블록스 시즌2: 자이언트 랜드를 찾아서》","place":"국립중앙박물관 극장 용","note":"VIP 7만 7천·R 6만 6천·S 4만 4천 원 · 24개월 이상 · 75분","href":"#st-numberblocks","tag":null,"sub":null,"dot":false,"close":false},{"d":20,"cat":"stage","time":"11:00·14:00","title":"《넘버블록스 시즌2: 자이언트 랜드를 찾아서》","place":"국립중앙박물관 극장 용","note":"VIP 7만 7천·R 6만 6천·S 4만 4천 원 · 24개월 이상 · 75분","href":"#st-numberblocks","tag":"영어 회차","sub":"11시·14시 회차 전체 영어 진행","dot":true,"close":false},{"d":21,"cat":"stage","time":"11:00·14:00","title":"《넘버블록스 시즌2: 자이언트 랜드를 찾아서》","place":"국립중앙박물관 극장 용","note":"VIP 7만 7천·R 6만 6천·S 4만 4천 원 · 24개월 이상 · 75분","href":"#st-numberblocks","tag":null,"sub":null,"dot":true,"close":false},{"d":22,"cat":"stage","time":"11:00·14:00","title":"《넘버블록스 시즌2: 자이언트 랜드를 찾아서》","place":"국립중앙박물관 극장 용","note":"VIP 7만 7천·R 6만 6천·S 4만 4천 원 · 24개월 이상 · 75분","href":"#st-numberblocks","tag":null,"sub":null,"dot":false,"close":false},{"d":23,"cat":"stage","time":"11:00·14:00·16:30","title":"《넘버블록스 시즌2: 자이언트 랜드를 찾아서》","place":"국립중앙박물관 극장 용","note":"VIP 7만 7천·R 6만 6천·S 4만 4천 원 · 24개월 이상 · 75분","href":"#st-numberblocks","tag":null,"sub":null,"dot":true,"close":false},{"d":24,"cat":"stage","time":"11:00·14:00·16:30","title":"《넘버블록스 시즌2: 자이언트 랜드를 찾아서》","place":"국립중앙박물관 극장 용","note":"VIP 7만 7천·R 6만 6천·S 4만 4천 원 · 24개월 이상 · 75분","href":"#st-numberblocks","tag":null,"sub":null,"dot":true,"close":false},{"d":26,"cat":"stage","time":"11:00·14:00","title":"《넘버블록스 시즌2: 자이언트 랜드를 찾아서》","place":"국립중앙박물관 극장 용","note":"VIP 7만 7천·R 6만 6천·S 4만 4천 원 · 24개월 이상 · 75분","href":"#st-numberblocks","tag":null,"sub":null,"dot":false,"close":false},{"d":27,"cat":"stage","time":"11:00·14:00","title":"《넘버블록스 시즌2: 자이언트 랜드를 찾아서》","place":"국립중앙박물관 극장 용","note":"VIP 7만 7천·R 6만 6천·S 4만 4천 원 · 24개월 이상 · 75분","href":"#st-numberblocks","tag":null,"sub":null,"dot":false,"close":false},{"d":28,"cat":"stage","time":"11:00·14:00","title":"《넘버블록스 시즌2: 자이언트 랜드를 찾아서》","place":"국립중앙박물관 극장 용","note":"VIP 7만 7천·R 6만 6천·S 4만 4천 원 · 24개월 이상 · 75분","href":"#st-numberblocks","tag":"영어 회차","sub":"11시·14시 회차 전체 영어 진행","dot":true,"close":false},{"d":29,"cat":"stage","time":"11:00·14:00","title":"《넘버블록스 시즌2: 자이언트 랜드를 찾아서》","place":"국립중앙박물관 극장 용","note":"VIP 7만 7천·R 6만 6천·S 4만 4천 원 · 24개월 이상 · 75분","href":"#st-numberblocks","tag":null,"sub":null,"dot":false,"close":false},{"d":30,"cat":"stage","time":"11:00·14:00·16:30","title":"《넘버블록스 시즌2: 자이언트 랜드를 찾아서》","place":"국립중앙박물관 극장 용","note":"VIP 7만 7천·R 6만 6천·S 4만 4천 원 · 24개월 이상 · 75분","href":"#st-numberblocks","tag":null,"sub":null,"dot":true,"close":false},{"d":31,"cat":"stage","time":"11:00·14:00·16:30","title":"《넘버블록스 시즌2: 자이언트 랜드를 찾아서》","place":"국립중앙박물관 극장 용","note":"VIP 7만 7천·R 6만 6천·S 4만 4천 원 · 24개월 이상 · 75분","href":"#st-numberblocks","tag":null,"sub":null,"dot":true,"close":false},{"d":21,"cat":"stage","time":"19:30","title":"뮤지컬 《해밀턴》 내한공연 — 서울","place":"세종문화회관 대극장","note":"VIP 22만·R 18만·S 14만·A 10만·B 7만 원 · 중학생 이상 · 170분","href":"#st-hamilton","tag":"개막","sub":null,"dot":true,"close":false},{"d":22,"cat":"stage","time":"19:30","title":"뮤지컬 《해밀턴》 내한공연 — 서울","place":"세종문화회관 대극장","note":"VIP 22만·R 18만·S 14만·A 10만·B 7만 원 · 중학생 이상 · 170분","href":"#st-hamilton","tag":null,"sub":null,"dot":false,"close":false},{"d":23,"cat":"stage","time":"14:00·19:00","title":"뮤지컬 《해밀턴》 내한공연 — 서울","place":"세종문화회관 대극장","note":"VIP 22만·R 18만·S 14만·A 10만·B 7만 원 · 중학생 이상 · 170분","href":"#st-hamilton","tag":null,"sub":null,"dot":true,"close":false},{"d":24,"cat":"stage","time":"14:00·19:00","title":"뮤지컬 《해밀턴》 내한공연 — 서울","place":"세종문화회관 대극장","note":"VIP 22만·R 18만·S 14만·A 10만·B 7만 원 · 중학생 이상 · 170분","href":"#st-hamilton","tag":null,"sub":null,"dot":true,"close":false},{"d":26,"cat":"stage","time":"19:30","title":"뮤지컬 《해밀턴》 내한공연 — 서울","place":"세종문화회관 대극장","note":"VIP 22만·R 18만·S 14만·A 10만·B 7만 원 · 중학생 이상 · 170분","href":"#st-hamilton","tag":null,"sub":null,"dot":false,"close":false},{"d":27,"cat":"stage","time":"19:30","title":"뮤지컬 《해밀턴》 내한공연 — 서울","place":"세종문화회관 대극장","note":"VIP 22만·R 18만·S 14만·A 10만·B 7만 원 · 중학생 이상 · 170분","href":"#st-hamilton","tag":null,"sub":null,"dot":false,"close":false},{"d":28,"cat":"stage","time":"19:30","title":"뮤지컬 《해밀턴》 내한공연 — 서울","place":"세종문화회관 대극장","note":"VIP 22만·R 18만·S 14만·A 10만·B 7만 원 · 중학생 이상 · 170분","href":"#st-hamilton","tag":null,"sub":null,"dot":true,"close":false},{"d":29,"cat":"stage","time":"19:30","title":"뮤지컬 《해밀턴》 내한공연 — 서울","place":"세종문화회관 대극장","note":"VIP 22만·R 18만·S 14만·A 10만·B 7만 원 · 중학생 이상 · 170분","href":"#st-hamilton","tag":null,"sub":null,"dot":false,"close":false},{"d":30,"cat":"stage","time":"14:00·19:00","title":"뮤지컬 《해밀턴》 내한공연 — 서울","place":"세종문화회관 대극장","note":"VIP 22만·R 18만·S 14만·A 10만·B 7만 원 · 중학생 이상 · 170분","href":"#st-hamilton","tag":null,"sub":null,"dot":true,"close":false},{"d":31,"cat":"stage","time":"14:00·19:00","title":"뮤지컬 《해밀턴》 내한공연 — 서울","place":"세종문화회관 대극장","note":"VIP 22만·R 18만·S 14만·A 10만·B 7만 원 · 중학생 이상 · 170분","href":"#st-hamilton","tag":null,"sub":null,"dot":true,"close":false},{"d":16,"cat":"stage","time":"19:00","title":"뮤지컬 《모차르트!》","place":"예술의전당 오페라극장","note":"R·OP 18만·S 15만·A 12만·B 9만 원 · 초등학생 이상 · 170분","href":"#st-mozart","tag":"개막","sub":null,"dot":true,"close":false},{"d":17,"cat":"stage","time":"14:00·19:30","title":"뮤지컬 《모차르트!》","place":"예술의전당 오페라극장","note":"R·OP 18만·S 15만·A 12만·B 9만 원 · 초등학생 이상 · 170분","href":"#st-mozart","tag":null,"sub":null,"dot":true,"close":false},{"d":19,"cat":"stage","time":"19:30","title":"뮤지컬 《모차르트!》","place":"예술의전당 오페라극장","note":"R·OP 18만·S 15만·A 12만·B 9만 원 · 초등학생 이상 · 170분","href":"#st-mozart","tag":null,"sub":null,"dot":false,"close":false},{"d":20,"cat":"stage","time":"2회(시간표 확인)","title":"뮤지컬 《모차르트!》","place":"예술의전당 오페라극장","note":"R·OP 18만·S 15만·A 12만·B 9만 원 · 초등학생 이상 · 170분","href":"#st-mozart","tag":null,"sub":null,"dot":true,"close":false},{"d":21,"cat":"stage","time":"19:30","title":"뮤지컬 《모차르트!》","place":"예술의전당 오페라극장","note":"R·OP 18만·S 15만·A 12만·B 9만 원 · 초등학생 이상 · 170분","href":"#st-mozart","tag":null,"sub":null,"dot":true,"close":false},{"d":22,"cat":"stage","time":"2회(시간표 확인)","title":"뮤지컬 《모차르트!》","place":"예술의전당 오페라극장","note":"R·OP 18만·S 15만·A 12만·B 9만 원 · 초등학생 이상 · 170분","href":"#st-mozart","tag":null,"sub":null,"dot":false,"close":false},{"d":23,"cat":"stage","time":"2회(시간표 확인)","title":"뮤지컬 《모차르트!》","place":"예술의전당 오페라극장","note":"R·OP 18만·S 15만·A 12만·B 9만 원 · 초등학생 이상 · 170분","href":"#st-mozart","tag":null,"sub":null,"dot":true,"close":false},{"d":24,"cat":"stage","time":"15:00","title":"뮤지컬 《모차르트!》","place":"예술의전당 오페라극장","note":"R·OP 18만·S 15만·A 12만·B 9만 원 · 초등학생 이상 · 170분","href":"#st-mozart","tag":null,"sub":null,"dot":true,"close":false},{"d":26,"cat":"stage","time":"19:30","title":"뮤지컬 《모차르트!》","place":"예술의전당 오페라극장","note":"R·OP 18만·S 15만·A 12만·B 9만 원 · 초등학생 이상 · 170분","href":"#st-mozart","tag":null,"sub":null,"dot":false,"close":false},{"d":27,"cat":"stage","time":"2회(시간표 확인)","title":"뮤지컬 《모차르트!》","place":"예술의전당 오페라극장","note":"R·OP 18만·S 15만·A 12만·B 9만 원 · 초등학생 이상 · 170분","href":"#st-mozart","tag":null,"sub":null,"dot":false,"close":false},{"d":28,"cat":"stage","time":"19:30","title":"뮤지컬 《모차르트!》","place":"예술의전당 오페라극장","note":"R·OP 18만·S 15만·A 12만·B 9만 원 · 초등학생 이상 · 170분","href":"#st-mozart","tag":null,"sub":null,"dot":true,"close":false},{"d":29,"cat":"stage","time":"2회(시간표 확인)","title":"뮤지컬 《모차르트!》","place":"예술의전당 오페라극장","note":"R·OP 18만·S 15만·A 12만·B 9만 원 · 초등학생 이상 · 170분","href":"#st-mozart","tag":null,"sub":null,"dot":false,"close":false},{"d":30,"cat":"stage","time":"2회(시간표 확인)","title":"뮤지컬 《모차르트!》","place":"예술의전당 오페라극장","note":"R·OP 18만·S 15만·A 12만·B 9만 원 · 초등학생 이상 · 170분","href":"#st-mozart","tag":null,"sub":null,"dot":true,"close":false},{"d":31,"cat":"stage","time":"15:00","title":"뮤지컬 《모차르트!》","place":"예술의전당 오페라극장","note":"R·OP 18만·S 15만·A 12만·B 9만 원 · 초등학생 이상 · 170분","href":"#st-mozart","tag":null,"sub":null,"dot":true,"close":false},{"d":23,"cat":"stage","time":"주간 회차","title":"창작가무극 《신과 함께_저승편》","place":"국립극장 해오름극장","note":"R 11만·S 8만·A 5만·B 3만 원 · 초등학생 이상 · 155분","href":"#st-withgods","tag":"개막","sub":null,"dot":true,"close":false},{"d":24,"cat":"stage","time":"주간 회차","title":"창작가무극 《신과 함께_저승편》","place":"국립극장 해오름극장","note":"R 11만·S 8만·A 5만·B 3만 원 · 초등학생 이상 · 155분","href":"#st-withgods","tag":null,"sub":null,"dot":true,"close":false},{"d":26,"cat":"stage","time":"19:30","title":"창작가무극 《신과 함께_저승편》","place":"국립극장 해오름극장","note":"R 11만·S 8만·A 5만·B 3만 원 · 초등학생 이상 · 155분","href":"#st-withgods","tag":null,"sub":null,"dot":false,"close":false},{"d":27,"cat":"stage","time":"주간 회차","title":"창작가무극 《신과 함께_저승편》","place":"국립극장 해오름극장","note":"R 11만·S 8만·A 5만·B 3만 원 · 초등학생 이상 · 155분","href":"#st-withgods","tag":null,"sub":null,"dot":false,"close":false},{"d":28,"cat":"stage","time":"19:30","title":"창작가무극 《신과 함께_저승편》","place":"국립극장 해오름극장","note":"R 11만·S 8만·A 5만·B 3만 원 · 초등학생 이상 · 155분","href":"#st-withgods","tag":null,"sub":null,"dot":true,"close":false},{"d":29,"cat":"stage","time":"19:30","title":"창작가무극 《신과 함께_저승편》","place":"국립극장 해오름극장","note":"R 11만·S 8만·A 5만·B 3만 원 · 초등학생 이상 · 155분","href":"#st-withgods","tag":null,"sub":null,"dot":false,"close":false},{"d":30,"cat":"stage","time":"주간 회차","title":"창작가무극 《신과 함께_저승편》","place":"국립극장 해오름극장","note":"R 11만·S 8만·A 5만·B 3만 원 · 초등학생 이상 · 155분","href":"#st-withgods","tag":null,"sub":null,"dot":true,"close":false},{"d":31,"cat":"stage","time":"주간 회차","title":"창작가무극 《신과 함께_저승편》","place":"국립극장 해오름극장","note":"R 11만·S 8만·A 5만·B 3만 원 · 초등학생 이상 · 155분","href":"#st-withgods","tag":null,"sub":null,"dot":true,"close":false},{"d":8,"cat":"stage","time":"14:00 등","title":"연극 《꽃본듯이》","place":"세종S씨어터","note":"R 7만·S 5만 5천 원 · 13세 이상 · 75분","href":"#st-flowers","tag":"개막","sub":null,"dot":true,"close":false},{"d":9,"cat":"stage","time":"14:00 등","title":"연극 《꽃본듯이》","place":"세종S씨어터","note":"R 7만·S 5만 5천 원 · 13세 이상 · 75분","href":"#st-flowers","tag":null,"sub":null,"dot":true,"close":false},{"d":10,"cat":"stage","time":"14:00 등","title":"연극 《꽃본듯이》","place":"세종S씨어터","note":"R 7만·S 5만 5천 원 · 13세 이상 · 75분","href":"#st-flowers","tag":null,"sub":null,"dot":true,"close":false},{"d":12,"cat":"stage","time":"19:30","title":"연극 《꽃본듯이》","place":"세종S씨어터","note":"R 7만·S 5만 5천 원 · 13세 이상 · 75분","href":"#st-flowers","tag":null,"sub":null,"dot":false,"close":false},{"d":14,"cat":"stage","time":"19:30","title":"연극 《꽃본듯이》","place":"세종S씨어터","note":"R 7만·S 5만 5천 원 · 13세 이상 · 75분","href":"#st-flowers","tag":null,"sub":null,"dot":false,"close":false},{"d":15,"cat":"stage","time":"14:00 등","title":"연극 《꽃본듯이》","place":"세종S씨어터","note":"R 7만·S 5만 5천 원 · 13세 이상 · 75분","href":"#st-flowers","tag":null,"sub":null,"dot":false,"close":false},{"d":16,"cat":"stage","time":"14:00 등","title":"연극 《꽃본듯이》","place":"세종S씨어터","note":"R 7만·S 5만 5천 원 · 13세 이상 · 75분","href":"#st-flowers","tag":null,"sub":null,"dot":true,"close":false},{"d":17,"cat":"stage","time":"14:00 등","title":"연극 《꽃본듯이》","place":"세종S씨어터","note":"R 7만·S 5만 5천 원 · 13세 이상 · 75분","href":"#st-flowers","tag":null,"sub":null,"dot":true,"close":false},{"d":19,"cat":"stage","time":"19:30","title":"연극 《꽃본듯이》","place":"세종S씨어터","note":"R 7만·S 5만 5천 원 · 13세 이상 · 75분","href":"#st-flowers","tag":null,"sub":null,"dot":false,"close":false},{"d":21,"cat":"stage","time":"19:30","title":"연극 《꽃본듯이》","place":"세종S씨어터","note":"R 7만·S 5만 5천 원 · 13세 이상 · 75분","href":"#st-flowers","tag":null,"sub":null,"dot":true,"close":false},{"d":22,"cat":"stage","time":"14:00 등","title":"연극 《꽃본듯이》","place":"세종S씨어터","note":"R 7만·S 5만 5천 원 · 13세 이상 · 75분","href":"#st-flowers","tag":null,"sub":null,"dot":false,"close":false},{"d":23,"cat":"stage","time":"14:00 등","title":"연극 《꽃본듯이》","place":"세종S씨어터","note":"R 7만·S 5만 5천 원 · 13세 이상 · 75분","href":"#st-flowers","tag":null,"sub":null,"dot":true,"close":false},{"d":24,"cat":"stage","time":"14:00 등","title":"연극 《꽃본듯이》","place":"세종S씨어터","note":"R 7만·S 5만 5천 원 · 13세 이상 · 75분","href":"#st-flowers","tag":null,"sub":null,"dot":true,"close":false},{"d":26,"cat":"stage","time":"19:30","title":"연극 《꽃본듯이》","place":"세종S씨어터","note":"R 7만·S 5만 5천 원 · 13세 이상 · 75분","href":"#st-flowers","tag":null,"sub":null,"dot":false,"close":false},{"d":28,"cat":"stage","time":"19:30","title":"연극 《꽃본듯이》","place":"세종S씨어터","note":"R 7만·S 5만 5천 원 · 13세 이상 · 75분","href":"#st-flowers","tag":null,"sub":null,"dot":true,"close":false},{"d":29,"cat":"stage","time":"14:00 등","title":"연극 《꽃본듯이》","place":"세종S씨어터","note":"R 7만·S 5만 5천 원 · 13세 이상 · 75분","href":"#st-flowers","tag":null,"sub":null,"dot":false,"close":false},{"d":30,"cat":"stage","time":"14:00 등","title":"연극 《꽃본듯이》","place":"세종S씨어터","note":"R 7만·S 5만 5천 원 · 13세 이상 · 75분","href":"#st-flowers","tag":null,"sub":null,"dot":true,"close":false},{"d":31,"cat":"stage","time":"14:00 등","title":"연극 《꽃본듯이》","place":"세종S씨어터","note":"R 7만·S 5만 5천 원 · 13세 이상 · 75분","href":"#st-flowers","tag":null,"sub":null,"dot":true,"close":false},{"d":1,"cat":"stage","time":"11:00·14:00·16:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":true,"close":false},{"d":2,"cat":"stage","time":"11:00·14:00·16:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":true,"close":false},{"d":3,"cat":"stage","time":"11:00·14:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":true,"close":false},{"d":6,"cat":"stage","time":"11:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":true,"close":false},{"d":7,"cat":"stage","time":"11:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":false,"close":false},{"d":8,"cat":"stage","time":"11:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":true,"close":false},{"d":9,"cat":"stage","time":"11:00·14:00·16:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":true,"close":false},{"d":10,"cat":"stage","time":"11:00·14:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":true,"close":false},{"d":13,"cat":"stage","time":"11:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":false,"close":false},{"d":14,"cat":"stage","time":"11:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":false,"close":false},{"d":15,"cat":"stage","time":"11:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":false,"close":false},{"d":16,"cat":"stage","time":"11:00·14:00·16:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":true,"close":false},{"d":17,"cat":"stage","time":"11:00·14:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":true,"close":false},{"d":20,"cat":"stage","time":"11:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":true,"close":false},{"d":21,"cat":"stage","time":"11:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":true,"close":false},{"d":22,"cat":"stage","time":"11:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":false,"close":false},{"d":23,"cat":"stage","time":"11:00·14:00·16:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":true,"close":false},{"d":24,"cat":"stage","time":"11:00·14:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":true,"close":false},{"d":27,"cat":"stage","time":"11:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":false,"close":false},{"d":28,"cat":"stage","time":"11:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":true,"close":false},{"d":29,"cat":"stage","time":"11:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":false,"close":false},{"d":30,"cat":"stage","time":"11:00·14:00·16:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":null,"sub":null,"dot":true,"close":false},{"d":31,"cat":"stage","time":"11:00·14:00","title":"매직드로잉가족극 《두들팝》","place":"상상나라극장","note":"전석 5만 원 · 24개월 이상 · 60분","href":"#st-doodlepop","tag":"폐막","sub":null,"dot":true,"close":true},{"d":1,"cat":"stage","time":"11:00·14:00·16:30","title":"한글용사 아이야 라이브 — 〈달라도 친구야!〉","place":"NOL 씨어터 합정 동양생명홀","note":"VIP 7만·R 5만 원 · 24개월 이상 · 65분","href":"#st-hangul","tag":null,"sub":null,"dot":true,"close":false},{"d":2,"cat":"stage","time":"11:00·14:00·16:30","title":"한글용사 아이야 라이브 — 〈달라도 친구야!〉","place":"NOL 씨어터 합정 동양생명홀","note":"VIP 7만·R 5만 원 · 24개월 이상 · 65분","href":"#st-hangul","tag":null,"sub":null,"dot":true,"close":false},{"d":3,"cat":"stage","time":"11:00·14:00·16:30","title":"한글용사 아이야 라이브 — 〈달라도 친구야!〉","place":"NOL 씨어터 합정 동양생명홀","note":"VIP 7만·R 5만 원 · 24개월 이상 · 65분","href":"#st-hangul","tag":null,"sub":null,"dot":true,"close":false},{"d":7,"cat":"stage","time":"11:00·14:00·16:30","title":"한글용사 아이야 라이브 — 〈달라도 친구야!〉","place":"NOL 씨어터 합정 동양생명홀","note":"VIP 7만·R 5만 원 · 24개월 이상 · 65분","href":"#st-hangul","tag":null,"sub":null,"dot":false,"close":false},{"d":8,"cat":"stage","time":"11:00·14:00·16:30","title":"한글용사 아이야 라이브 — 〈달라도 친구야!〉","place":"NOL 씨어터 합정 동양생명홀","note":"VIP 7만·R 5만 원 · 24개월 이상 · 65분","href":"#st-hangul","tag":null,"sub":null,"dot":true,"close":false},{"d":9,"cat":"stage","time":"11:00·14:00·16:30","title":"한글용사 아이야 라이브 — 〈달라도 친구야!〉","place":"NOL 씨어터 합정 동양생명홀","note":"VIP 7만·R 5만 원 · 24개월 이상 · 65분","href":"#st-hangul","tag":null,"sub":null,"dot":true,"close":false},{"d":10,"cat":"stage","time":"11:00·14:00·16:30","title":"한글용사 아이야 라이브 — 〈달라도 친구야!〉","place":"NOL 씨어터 합정 동양생명홀","note":"VIP 7만·R 5만 원 · 24개월 이상 · 65분","href":"#st-hangul","tag":"폐막","sub":null,"dot":true,"close":true},{"d":1,"cat":"exp","time":"10:00","title":"국립중앙박물관 1월 16~31일 티켓 오픈","place":"국립중앙박물관 특별전시실 1·2","note":"《마리 앙투아네트 스타일》·《모던 아트의 탄생》 · 티켓링크·네이버","href":"#ex-marie","tag":"예매 오픈","sub":null},{"d":5,"cat":"exp","time":"15:00","title":"누구나 클래식 잔여석 예매 시작","place":"세종문화회관 세종대극장 (1월 7일 공연)","note":"1월 7일 17:30까지 · 1인 2매","href":"#ny-0107","tag":"예매 오픈","sub":null},{"d":22,"cat":"exp","time":"10:00~19:00","title":"한가람미술관 재개관 — 《보티첼리: 르네상스의 서막을 열다》 개막","place":"예술의전당 한가람미술관 제1·2전시실","note":"1월 22일~5월 30일 · 성인 25,000원 · 매주 월요일 휴관","href":"#ex-botticelli","tag":"개막","sub":null},{"d":23,"cat":"exp","time":"10:00~19:00","title":"《BLACK CUBE》 개막","place":"한가람미술관 제5·6전시실","note":"1월 23일~5월 30일 · 일반 10,000원 · 매주 월요일 휴관","href":"#ex-blackcube","tag":"개막","sub":null},{"d":28,"cat":"exp","time":"10:00~19:00","title":"《새로운 지평: 모네에서 몬드리안까지》 개막","place":"한가람미술관 제3·4전시실","note":"1월 28일~5월 30일 · 일반 25,000원 · 매주 월요일 휴관","href":"#ex-monet","tag":"개막","sub":null}],"notices":[{"d":1,"title":"1월 1일(금) 신정 — 미술관·박물관 휴관","text":"국립현대미술관 서울·국립중앙박물관·서울시립미술관 모두 휴관합니다. 한가람미술관은 1월 22일 재개관합니다. 공연은 정상 진행합니다.","href":"#before"}],"ongoing":[{"title":"《서도호》","place":"국립현대미술관 서울","period":"~2월 9일","closed":"1/1 휴관 · 월요일 개장","price":"성인 8,000원","href":"#ex-seodoho"},{"title":"《마리 앙투아네트 스타일》","place":"국립중앙박물관 특별전시실 2","period":"~3월 31일","closed":"1/1 휴관 · 월요일 개장","price":"성인 8,000원","href":"#ex-marie"},{"title":"《모던 아트의 탄생》","place":"국립중앙박물관 특별전시실 1","period":"~4월 18일","closed":"1/1 휴관 · 월요일 개장","price":"성인 20,000원","href":"#ex-modern"},{"title":"《린 허쉬만 리슨: 나의 [나]들》","place":"서울시립미술관 서소문본관","period":"~2월 21일","closed":"매주 월요일·1/1 휴관","price":"무료","href":"#ex-lynn"},{"title":"《요모조모 이슬기》","place":"서울시립미술관 서소문본관","period":"~2월 28일","closed":"매주 월요일·1/1 휴관","price":"무료","href":"#ex-iseulgi"},{"title":"《관조―추상》","place":"서울시립미술관 서소문본관","period":"~3월 21일","closed":"매주 월요일·1/1 휴관","price":"무료","href":"#ex-gwanjo"}],"dots":{"1":["music","stage","exp"],"2":["stage"],"3":["music","stage"],"4":[],"5":["exp"],"6":["music","stage"],"7":["music"],"8":["music","stage"],"9":["music","stage"],"10":["stage","exp"],"11":[],"12":["music"],"13":[],"14":[],"15":[],"16":["stage"],"17":["stage"],"18":["music"],"19":[],"20":["music","stage"],"21":["stage"],"22":["music","exp"],"23":["music","stage","exp"],"24":["stage","exp"],"25":[],"26":[],"27":[],"28":["stage","exp"],"29":[],"30":["stage"],"31":["stage","exp"]}};

  var root = document.getElementById('month-calendar');
  var tbody = document.getElementById('nycalBody');
  if (!root || !tbody) return;

  var MONTH = DATA.month;
  var WD = DATA.weekdays;                 // ['일','월','화','수','목','금','토']
  var CAT_LABEL = { music: '신년음악회', stage: '공연·가족', exp: '전시·오픈' };
  var CAT_ORDER = { music: 0, stage: 1, exp: 2 };
  var FILTER_LABEL = { all: '전체', music: '신년음악회', stage: '공연·가족', exp: '전시·오픈' };

  var eventsByDay = {};
  var i, n;
  for (i = 0, n = DATA.events.length; i < n; i++) {
    var e = DATA.events[i];
    if (!eventsByDay[e.d]) eventsByDay[e.d] = [];
    e._i = i;
    eventsByDay[e.d].push(e);
  }
  for (var dayKey in eventsByDay) {
    if (!Object.prototype.hasOwnProperty.call(eventsByDay, dayKey)) continue;
    eventsByDay[dayKey].sort(function (a, b) {
      if (a.cat !== b.cat) return CAT_ORDER[a.cat] - CAT_ORDER[b.cat];
      var ta = a.tag ? 0 : 1, tb = b.tag ? 0 : 1;
      if (ta !== tb) return ta - tb;
      var ma = /^(\d{1,2}):/.exec(a.time), mb = /^(\d{1,2}):/.exec(b.time);
      var na = ma ? parseInt(ma[1], 10) : 99, nb = mb ? parseInt(mb[1], 10) : 99;
      if (na !== nb) return na - nb;
      return a._i - b._i;
    });
  }

  var noticesByDay = {};
  for (i = 0, n = DATA.notices.length; i < n; i++) {
    var nt = DATA.notices[i];
    (noticesByDay[nt.d] = noticesByDay[nt.d] || []).push(nt);
  }

  var state = { day: 1, filter: 'all' };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function weekdayIndex(d) {
    // 0 = 일요일 ... 6 = 토요일
    return (DATA.firstWeekday + d - 1) % 7;
  }
  function weekdayKR(d) { return WD[weekdayIndex(d)]; }

  function dayEvents(d) { return eventsByDay[d] || []; }

  function matches(ev, filter) {
    if (filter === 'all') return true;
    if (filter === 'music') return ev.cat === 'music';
    if (filter === 'stage') return ev.cat === 'stage';
    if (filter === 'exp') return ev.cat === 'exp' || ev.close === true;
    return true;
  }

  function filteredEvents(d, filter) {
    var list = dayEvents(d), out = [], k;
    for (k = 0; k < list.length; k++) if (matches(list[k], filter)) out.push(list[k]);
    return out;
  }

  function countsForDay(d) {
    var list = dayEvents(d), c = { music: 0, stage: 0, exp: 0 };
    for (var k = 0; k < list.length; k++) {
      if (list[k].cat === 'music') c.music++;
      else if (list[k].cat === 'stage') c.stage++;
      else c.exp++;
      if (list[k].close) c.exp++;
    }
    return c;
  }

  // ------------------------------------------------------------ 달력 격자
  function renderGrid() {
    var first = DATA.firstWeekday;                       // 2027-01-01 = 금요일 → 5
    var days = DATA.days;                                // 31
    var totalCells = Math.ceil((first + days) / 7) * 7;  // 42칸 (6주)
    var html = '';
    var d = 1;
    for (var r = 0; r < totalCells; r += 7) {
      html += '<div class="nycal__row" role="row">';
      for (var c = 0; c < 7; c++) {
        var idx = r + c;
        if (idx < first || d > days) {
          html += '<div class="nycal__cell nycal__cell--blank" role="gridcell" aria-hidden="true"></div>';
          continue;
        }
        var dots = DATA.dots[String(d)] || [];
        var cn = countsForDay(d);
        var ariaparts = [];
        if (cn.music) ariaparts.push('신년음악회 ' + cn.music + '건');
        if (cn.stage) ariaparts.push('공연·가족 ' + cn.stage + '건');
        if (cn.exp) ariaparts.push('전시·오픈 ' + cn.exp + '건');
        var aria = MONTH + '월 ' + d + '일 ' + weekdayKR(d) + '요일' + (ariaparts.length ? ' — ' + ariaparts.join(', ') : ' — 일정 없음');
        html += '<div class="nycal__cell" role="gridcell">' +
          '<button type="button" class="nycal__day" data-day="' + d + '" aria-label="' + esc(aria) + '"' + (d === 1 ? ' aria-current="true"' : '') + '>' +
          '<span class="nycal__num">' + d + '</span>' +
          '<span class="nycal__dots" aria-hidden="true">' +
          dots.map(function (k) { return '<i class="nycal__dot nycal__dot--' + k + '"></i>'; }).join('') +
          '</span>' +
          '</button></div>';
        d++;
      }
      html += '</div>';
    }
    tbody.innerHTML = html;
  }

  // ------------------------------------------------------------ 이달 내내 장기 전시
  function renderOngoing() {
    var ul = document.getElementById('nycalOngoingList');
    if (!ul) return;
    var html = '';
    for (var k = 0; k < DATA.ongoing.length; k++) {
      var o = DATA.ongoing[k];
      html += '<li class="nycal__ong">' +
        '<a class="nycal__ongtitle" href="' + esc(o.href) + '" data-toc-jump="' + esc(String(o.href).replace(/^#/, '')) + '">' + esc(o.title) + '</a>' +
        '<span class="nycal__ongmeta">' + esc(o.place) + ' · ' + esc(o.period) + ' · ' + esc(o.price) + '</span>' +
        '<span class="nycal__ongclosed">' + esc(o.closed) + '</span>' +
        '</li>';
    }
    ul.innerHTML = html;
  }

  // ------------------------------------------------------------ 선택한 날 일정 패널
  function tagClass(tag) {
    if (tag === '개막') return 'open';
    if (tag === '폐막') return 'close';
    if (tag === '예매 오픈') return 'book';
    if (tag === '영어 회차') return 'en';
    return 'plain';
  }

  function cardHTML(ev) {
    return '<a class="nycal__ev nycal__ev--' + ev.cat + '" href="' + esc(ev.href) + '" data-toc-jump="' + esc(String(ev.href).replace(/^#/, '')) + '">' +
      '<span class="nycal__evtop">' +
        '<span class="nycal__time">' + esc(ev.time) + '</span>' +
        (ev.tag ? '<span class="nycal__tag nycal__tag--' + tagClass(ev.tag) + '">' + esc(ev.tag) + '</span>' : '') +
      '</span>' +
      '<span class="nycal__evtitle">' + esc(ev.title) + '</span>' +
      '<span class="nycal__evmeta">' + esc(ev.place) + '</span>' +
      '<span class="nycal__evnote">' + esc(ev.note) + '</span>' +
      (ev.sub ? '<span class="nycal__evsub">' + esc(ev.sub) + '</span>' : '') +
      '<span class="nycal__evgo">해설 보기 →</span>' +
    '</a>';
  }

  function noticeHTML(o) {
    return '<a class="nycal__notice" href="' + esc(o.href) + '" data-toc-jump="' + esc(String(o.href).replace(/^#/, '')) + '">' +
      '<span class="nycal__noticetop"><span class="nycal__noticetag">안내</span><span class="nycal__noticetitle">' + esc(o.title) + '</span></span>' +
      '<span class="nycal__noticetext">' + esc(o.text) + '</span>' +
    '</a>';
  }

  function groupsFor(d, filter) {
    var list = filteredEvents(d, filter), groups = [], k;
    var music = [], stage = [], exp = [];
    for (k = 0; k < list.length; k++) {
      var ev = list[k];
      if (ev.cat === 'music') music.push(ev);
      else if (ev.cat === 'stage') stage.push(ev);
      else exp.push(ev);
    }
    if (filter === 'exp') {
      // 폐막(주요 마감)은 공연이지만 ‘전시·오픈’ 갈래에 함께 보여 준다
      var closeInExp = [];
      for (k = 0; k < stage.length; k++) if (stage[k].close) closeInExp.push(stage[k]);
      exp = exp.concat(closeInExp);
      if (exp.length) groups.push({ key: 'exp', label: '전시·오픈 · 주요 마감', items: exp });
      return groups;
    }
    if (music.length) groups.push({ key: 'music', label: '신년음악회', items: music });
    if (stage.length) groups.push({ key: 'stage', label: '공연·가족', items: stage });
    if (exp.length) groups.push({ key: 'exp', label: '전시·오픈 · 예매', items: exp });
    return groups;
  }

  function renderPanel() {
    var panel = document.getElementById('nycalPanel');
    if (!panel) return;
    var d = state.day, filter = state.filter;
    var groups = groupsFor(d, filter);
    var total = 0, k, g;
    for (k = 0; k < groups.length; k++) total += groups[k].items.length;

    var html = '<div class="nycal__panelhead">' +
      '<p class="nycal__date"><span class="nycal__dnum">' + MONTH + '월 ' + d + '일</span> ' +
      '<span class="nycal__wd">(' + weekdayKR(d) + ')</span></p>' +
      '<p class="nycal__count">' + (filter === 'all' ? '일정 ' + total + '건' : FILTER_LABEL[filter] + ' ' + total + '건') + '</p>' +
      '</div>';

    var noticeList = noticesByDay[d] || [];
    if (noticeList.length && (filter === 'all' || filter === 'exp')) {
      for (k = 0; k < noticeList.length; k++) html += noticeHTML(noticeList[k]);
    }

    if (!total) {
      if (filter === 'all') {
        html += '<div class="nycal__empty">' +
          '<p class="nycal__emptytitle">' + MONTH + '월 ' + d + '일 (' + weekdayKR(d) + ')에는 새로 여는 공연·전시 일정이 없습니다.</p>' +
          '<p class="nycal__emptysub">이달 내내 열리는 장기 전시는 아래 <strong>‘이달 내내 열리는 장기 전시’</strong>에서, 점이 찍힌 다른 날짜는 달력에서 눌러 확인하세요.</p>' +
          '</div>';
      } else {
        html += '<div class="nycal__empty">' +
          '<p class="nycal__emptytitle">' + MONTH + '월 ' + d + '일 (' + weekdayKR(d) + ')에는 ‘' + FILTER_LABEL[filter] + '’ 일정이 없습니다.</p>' +
          '<p class="nycal__emptysub">점이 있는 다른 날짜를 누르거나 <strong>전체</strong>로 돌려 보세요.</p>' +
          '</div>';
      }
    } else {
      for (k = 0; k < groups.length; k++) {
        g = groups[k];
        html += '<div class="nycal__group" data-group="' + g.key + '">' +
          '<p class="nycal__grouphead"><i class="nycal__dot nycal__dot--' + g.key + '" aria-hidden="true"></i>' +
          '<span>' + g.label + '</span><em>' + g.items.length + '</em></p>' +
          '<div class="nycal__list">' + g.items.map(cardHTML).join('') + '</div>' +
          '</div>';
      }
    }
    panel.innerHTML = html;
  }

  function renderState() {
    root.setAttribute('data-filter', state.filter);
    var chips = root.querySelectorAll('.nycal__chip');
    for (var k = 0; k < chips.length; k++) {
      var on = chips[k].getAttribute('data-filter') === state.filter;
      chips[k].setAttribute('aria-pressed', on ? 'true' : 'false');
      chips[k].classList.toggle('is-active', on);
    }
    var btns = tbody.querySelectorAll('.nycal__day');
    for (var j = 0; j < btns.length; j++) {
      var d = parseInt(btns[j].getAttribute('data-day'), 10);
      var sel = d === state.day;
      btns[j].classList.toggle('is-selected', sel);
      if (sel) btns[j].setAttribute('aria-current', 'true');
      else btns[j].removeAttribute('aria-current');
      var has = state.filter === 'all' ? true : filteredEvents(d, state.filter).length > 0;
      btns[j].classList.toggle('is-muted', !has);
    }
    renderPanel();
  }

  function selectDay(d, opts) {
    if (d < 1 || d > DATA.days) return;
    state.day = d;
    renderState();
    if (opts && opts.scroll) {
      // 날짜를 누르면 달력 아래 패널이 화면에 들어오도록 부드럽게 내린다(모바일)
      var panel = document.getElementById('nycalPanel');
      if (panel && typeof panel.scrollIntoView === 'function') {
        var rect = panel.getBoundingClientRect();
        if (rect.top > window.innerHeight - 120 || rect.top < 0) {
          panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    }
  }

  function nearestMatchingDay(from, filter) {
    for (var pass = 0; pass < 2; pass++) {
      var start = pass === 0 ? from : 1;
      var end = pass === 0 ? DATA.days : from - 1;
      for (var d = start; d <= end; d++) {
        if (filteredEvents(d, filter).length > 0) return d;
      }
    }
    return from;
  }

  function setFilter(filter) {
    if (!FILTER_LABEL[filter]) filter = 'all';
    state.filter = filter;
    if (filter !== 'all' && filteredEvents(state.day, filter).length === 0) {
      state.day = nearestMatchingDay(state.day, filter);
    }
    renderState();
  }

  tbody.addEventListener('click', function (ev) {
    var t = ev.target;
    while (t && t !== tbody && !(t.classList && t.classList.contains('nycal__day'))) t = t.parentNode;
    if (!t || t === tbody) return;
    selectDay(parseInt(t.getAttribute('data-day'), 10), { scroll: true });
  });

  root.addEventListener('click', function (ev) {
    var t = ev.target;
    while (t && t !== root && !(t.classList && t.classList.contains('nycal__chip'))) t = t.parentNode;
    if (!t || t === root) return;
    setFilter(t.getAttribute('data-filter'));
  });

  // 첫 화면: 1월 1일(금) 선택 · ‘전체’ 보기
  renderGrid();
  renderOngoing();
  renderState();

  // 검증용 읽기 전용 참조
  window.__NYCAL__ = {
    data: DATA,
    state: state,
    selectDay: selectDay,
    setFilter: setFilter
  };
  }

  window.__initNewYearCalendar = initNewYearCalendar;
  if (document.getElementById('month-calendar')) initNewYearCalendar();
})();
