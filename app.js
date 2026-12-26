/* =========================================================
   시선마루 · 문화예술정보지
   기사 데이터 + 화면 동작
   - 카테고리 필터, 기사 읽기(주소 공유·글자 크기·링크 복사·한눈에 보기), 독자 투고 안내
   ========================================================= */

(function () {
  'use strict';

  /* 7개 섹션 체계 (2026-12-18 개편 · 2026-12-26 영화·교육 섹션 추가) */
  var CAT_LABEL = {
    all: '전체',
    stage: '공연·전시',
    movie: '영화',
    space: '공간·체험',
    travel: '여행·일상',
    people: '인물',
    education: '교육',
    column: '칼럼'
  };

  /* 지면 순서 — 탭과 같은 차례를 씁니다 */
  var CAT_ORDER = ['stage', 'movie', 'space', 'travel', 'people', 'education', 'column'];

  /* 지난 주소(#/category/info·event 등)로 들어온 독자를 새 섹션으로 이어 줍니다 */
  var LEGACY_CAT = {
    cover: 'column', interview: 'people', stage: 'stage', crew: 'space',
    info: 'space', travel: 'travel', event: 'stage', column: 'column'
  };

  /* ---------------------------------------------------------
     2026년 12월 남은 공연예술 행사 (12.13 ~ 12.31)
     ※ 2026-12-12 각 기관 공식 공연 안내 페이지·공식 예매처에서
       일정·회차·장소·관람 연령·요금·러닝타임을 직접 확인한 자료입니다.
       요금은 할인 전 정가이고, 잔여석은 예매처에서 다시 확인해야 합니다.
     --------------------------------------------------------- */
  var STAGE_EVENTS = [
    {
      title: '뮤지컬 〈크리스마스 캐럴〉',
      org: '서울시뮤지컬단',
      dateShort: '12.2~12.27',
      period: '2026. 12. 2(수) ~ 12. 27(일) · 월요일 공연 없음',
      rounds: '평일 19:30 / 토·일·공휴일 15:00, 토요일·공휴일 19:00 추가 · 12.25(금) 15:00',
      venueShort: '세종M씨어터',
      place: '세종문화회관 세종M씨어터 (서울 종로구 세종대로 175 · 5호선 광화문역 2번 출구 130m)',
      ageShort: '만 5세 이상',
      age: '만 5세 이상 (2021년 포함 이전 출생자)',
      feeShort: 'R 80,000 / S 60,000원',
      fee: 'R석 80,000원 / S석 60,000원',
      run: '100분',
      book: '세종문화티켓 02-399-1000',
      desc: '<p>서울시뮤지컬단이 연말마다 올리는 창작 가족뮤지컬입니다. 디킨스의 『크리스마스 캐럴』을 아이들의 눈높이에 맞춰 각색해, 인색한 스크루지가 어느 밤 세 정령을 만나고 나서 달라지는 이야기를 노래와 춤으로 들려줍니다. 공연장이 광화문 한복판이라 공연 전후로 서울라이트 광화문(12.11~1.10) 빛축제와 함께 묶어 보기 좋습니다. 12월 25일과 주말 낮 회차는 가족 단위 관객이 몰리니 미리 예매하는 편이 낫습니다.</p>',
      poster: 'assets/posters/poster-01-carol.jpg',
      posterW: 700,
      posterH: 985,
      posterAlt: '뮤지컬 〈크리스마스 캐럴〉 공식 포스터 — 초록 벽 패널 사이로 열린 문 너머로 금빛 크리스마스 트리가 빛난다',
      posterCredit: '포스터 · 세종문화회관 제공',
      src: 'https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=36793&menuNo=200320',
      srcLabel: '세종문화회관 공연 안내'
    },
    {
      title: '발레 〈호두까기 인형〉',
      org: '예술의전당 · 국립발레단',
      dateShort: '12.11~12.27',
      period: '2026. 12. 11(금) ~ 12. 27(일) · 월요일 공연 없음 (12.11·12·15는 전관 대관으로 일반 판매 마감)',
      rounds: '화~금 19:30 / 토·일 14:00, 18:30 · 12.25(금)·12.27(일)은 14:00 한 회',
      venueShort: '예술의전당 오페라극장',
      place: '예술의전당 오페라극장 (서울 서초구 남부순환로 2406)',
      ageShort: '48개월 이상',
      age: '48개월 이상 (유아는 의료보험증 등 연령 증빙 지참)',
      feeShort: 'R 120,000 ~ C 10,000원',
      fee: 'R 120,000 / S 100,000 / A 60,000 / B 30,000 / C 10,000원 (C석은 할인 제외)',
      run: '120분 (1막 50분 · 휴식 20분 · 2막 50분)',
      book: '예술의전당 1668-1352 · NOL 티켓 1544-1555 · YES24 1544-6399',
      desc: '<p>2000년부터 매년 겨울 예술의전당과 국립발레단이 함께 올려 온 연말 공연의 대표작입니다. 볼쇼이발레단을 33년 이끈 유리 그리고로비치의 판본으로, 국립심포니오케스트라가 차이콥스키의 음악을 연주합니다. 아이와 처음 큰 극장을 찾는다면 B석(30,000원)과 어린이 할인(48개월~만 12세 30%)을 조합하는 방법이 있습니다. 12월 19일 18:30과 12월 26일 14:00 회차는 여자 주역 캐스팅이 안수연에서 박예은으로 바뀌었다고 공지되어 있습니다.</p>',
      poster: 'assets/poster-knballet-nutcracker-2026.jpg',
      posterW: 900,
      posterH: 1298,
      posterAlt: '국립발레단 〈호두까기 인형〉 2026 공식 포스터 — 짙은 초록 바탕에 붉은 필기체 The Nutcracker, 가운데 붉은 제복을 입은 호두까기 병정이 서 있다',
      posterCredit: '포스터 · 국립발레단 제공',
      src: 'https://www.sac.or.kr/site/main/show/show_view?SN=86292',
      srcLabel: '예술의전당 상세 정보'
    },
    {
      title: '발레 〈호두까기 인형〉',
      org: '유니버설발레단',
      dateShort: '12.17~12.30',
      period: '2026. 12. 17(목) ~ 12. 30(수)',
      rounds: '화~금 19:30 / 토·일 14:00, 18:00 · 12.25(금) 14:00, 18:00',
      venueShort: '세종대극장',
      place: '세종문화회관 대극장 (서울 종로구 세종대로 175)',
      ageShort: '만 4세 이상',
      age: '만 4세 이상 (2022년 포함 이전 출생자)',
      feeShort: 'VIP 140,000 ~ B 30,000원',
      fee: 'VIP 140,000 / R 120,000 / S 90,000 / A 60,000 / B 30,000원',
      run: '120분 (인터미션 20분)',
      book: '세종문화티켓 02-399-1000 · 유니버설발레단 02-6949-1777',
      desc: '<p>국립발레단 판본(예술의전당)과 같은 작품을 다른 무대·다른 안무로 비교해 볼 수 있는 자리입니다. 유니버설발레단은 군무의 규모와 화려한 무대 전환이 강점으로 꼽힙니다. 세종문화회관 대극장은 광화문역에서 바로 이어져 아이와 이동하기 편하고, 공연이 끝난 뒤 광화문광장의 겨울 마켓(서울윈터페스티벌)으로 이어 걷기 좋습니다.</p>',
      poster: 'assets/posters/poster-03-nutcracker-universal.jpg',
      posterW: 700,
      posterH: 985,
      posterAlt: '유니버설발레단 〈호두까기 인형〉 창단 40주년 공식 포스터 — 붉은 바탕에 커다란 40과 호두까기 인형',
      posterCredit: '포스터 · 유니버설발레단 제공',
      src: 'https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37726&menuNo=200320',
      srcLabel: '세종문화회관 공연 안내'
    },
    {
      title: '〈얍 판 츠베덴의 베토벤 환희의 송가〉',
      org: '서울시립교향악단',
      dateShort: '12.17~12.18',
      period: '2026. 12. 17(목) 19:30 (①) · 12. 18(금) 19:30 (②)',
      rounds: '두 회차 모두 같은 프로그램',
      venueShort: '예술의전당 콘서트홀',
      place: '예술의전당 콘서트홀 (서울 서초구 남부순환로 2406)',
      ageShort: '초등학생 이상',
      age: '초등학생 이상 (만 7세 이상)',
      feeShort: 'R 150,000 ~ C 10,000원',
      fee: 'R 150,000 / S 120,000 / A 80,000 / B 40,000 / C 10,000원',
      run: '약 1시간 20분',
      book: '서울시립교향악단 1588-1210',
      desc: '<p>음악감독 얍 판 츠베덴이 이끄는 서울시향의 올해 마지막 정기공연입니다. 1부는 슈만의 〈네 대의 호른과 관현악을 위한 작품〉(호른 윤 젱·이세르게이·김병훈·최윤), 2부는 베토벤 교향곡 9번 ‘합창’(소프라노 홍혜란, 메조 양송미, 테너 김성호, 베이스 심기환, 고양시립합창단·안양시립합창단). 한 해를 닫는 ‘환희의 송가’를 처음 듣는 사람도 부담 없이 고를 수 있도록 C석을 10,000원으로 열어 두었습니다. 초등학생부터 입장할 수 있어 아이와 함께 듣는 첫 교향악 연주회로도 무난합니다.</p>',
      poster: 'assets/posters/poster-04-seoulphil-ode.jpg',
      posterW: 900,
      posterH: 1273,
      posterAlt: '서울시향 〈얍 판 츠베덴의 베토벤 환희의 송가〉 공식 포스터 — 지휘하는 얍 판 츠베덴과 오케스트라의 흑백 사진 위로 초록색 제목',
      posterCredit: '포스터 · 서울시립교향악단 제공',
      src: 'https://www.seoulphil.or.kr/perf/view?perfNo=7167',
      srcLabel: '서울시립교향악단 공연 안내'
    },
    {
      title: '음악극 〈다정히 세상을 누리면〉',
      org: '국립극장',
      pick: true,
      pickNote: '한 마리 개의 눈으로 차별을 보는 음악극. 전 회차 수어 통역·한글 자막·음성 해설이 있는 무장애 공연이라, 누구와 앉아도 같은 장면을 봅니다.',
      dateShort: '12.17~12.20',
      period: '2026. 12. 17(목) ~ 12. 20(일)',
      rounds: '목·금 19:30 / 토·일 15:00',
      venueShort: '국립극장 달오름극장',
      place: '국립극장 달오름극장 (서울 중구 장충단로 59 · 3호선 동대입구역 6번 출구 도보 약 5분)',
      ageShort: '초등학생 이상',
      age: '초등학생 이상 (2019년 12월 31일 이전 출생자)',
      feeShort: 'R 40,000 / S 30,000원',
      fee: 'R석 40,000원 / S석 30,000원',
      run: '100분 (휴식 없음)',
      book: '국립극장 02-2280-4114',
      desc: '<p>1811년 홍경래의 난을 배경으로, 이름 없는 개의 눈으로 신분과 장애, 언어의 차별을 바라보는 창작 음악극입니다. 2025년 9월 초연 뒤 1년 만에 돌아왔습니다. <strong>모든 회차가 무장애(배리어프리) 공연</strong>으로 열려, 수어 통역사 5명이 무대에서 그림자 통역을 하고 실시간 한글 자막과 폐쇄형 음성 해설, 로비의 촉각 무대 모형이 함께 제공됩니다. “누구나 같은 자리에서 볼 수 있는 공연”을 지면에 소개하려는 시선마루가 가장 먼저 담고 싶어 한 무대이자, <strong>이번 호에서 추천 공연으로 고른 한 편</strong>입니다.</p>',
      poster: 'assets/posters/poster-05-dajeonghi.jpg',
      posterW: 900,
      posterH: 1264,
      posterAlt: '국립극장 〈다정히 세상을 누리면〉 공식 포스터 — 푸른 조명 아래 무릎을 꿇은 배우와 세로쓰기 제목',
      posterCredit: '포스터 · 국립극장 제공',
      src: 'https://www.ntok.go.kr/ntok/pm/prfmng/performanceDetail.do?mi=21008&perfId=267148',
      srcLabel: '국립극장 공연 안내'
    },
    {
      title: '전통공연 〈항해: 빛으로의 여행〉',
      org: '송파구립민속예술단 창단 30주년',
      dateShort: '12.19',
      period: '2026. 12. 19(토) 15:30 ~ 17:00 (1회)',
      rounds: '낮 공연 1회',
      venueShort: '송파문화예술회관',
      place: '송파문화예술회관 3층 송파아트홀',
      ageShort: '전체 관람가',
      age: '전체 관람가',
      feeShort: '무료 (사전 예약)',
      fee: '전석 무료 (사전 예약 필요)',
      run: '약 90분',
      book: '네이버 예약(12.4 오전 11시부터 접수) · 송파구 문화예술과 02-2147-2814',
      desc: '<p>1997년 창단한 송파구립민속예술단이 30년을 돌아보며 올리는 가무악 무대입니다. 축원음악 〈비나리〉로 문을 열어 〈화선풍류〉(부채춤), 〈송파 사물놀이〉, 향발을 쓰는 춤 〈찬란한 순간〉, 대북 3대와 모둠북의 협연 〈코리아판타지〉, 박병천류 〈진도북춤〉, 가야금 독주 〈뱃노래〉와 국악 합주로 이어집니다. 마지막은 타악과 무용을 엮은 주제곡 〈항해: 빛으로의 여행〉. <strong>값이 없는데도 무대의 규모가 큰</strong>, 이번 달 가장 부담 없는 선택지입니다. 다만 전석 무료라 예약이 빨리 마감될 수 있으니 서두르는 편이 좋습니다.</p>',
      poster: 'assets/posters/poster-06-songpa-voyage.jpg',
      posterW: 900,
      posterH: 1273,
      posterAlt: '송파구립민속예술단 창단 30주년 〈항해: 빛으로의 여행〉 공식 포스터 — 부채춤과 대북 연주 인물을 그린 수채화',
      posterCredit: '포스터 · 송파구 제공',
      src: 'https://www.songpa.go.kr/gumin/detailInfo.do?key=6227&rcpp=3&resrceCd=CT0325-1084310&sc1=CT0325',
      srcLabel: '송파문화예술회관 공연 상세'
    },
    {
      title: '〈제18기 시민연극교실 — 레미제라블〉',
      org: '세종문화회관 · 서울시극단',
      dateShort: '12.19~12.20',
      period: '2026. 12. 19(토) ~ 12. 20(일)',
      rounds: '15:00 (2회)',
      venueShort: '세종S씨어터',
      place: '세종문화회관 세종S씨어터 (서울 종로구 세종대로 175)',
      ageShort: '만 5세 이상',
      age: '만 5세 이상 (2021년 포함 이전 출생자)',
      feeShort: '전석 15,000원',
      fee: '전석 15,000원 (19·20일 양일 예매 시 20% 할인)',
      run: '90분',
      book: '세종문화티켓 02-399-1000',
      desc: '<p>2009년부터 이어 온 시민연극교실은 일반 시민이 연극의 기초 이론부터 연기 훈련, 작품 분석, 무대 실연까지 공연 제작의 전 과정을 경험하는 예술교육 프로그램입니다. 올해는 8월에 선발된 시민 배우 17명이 5개월 동안 준비한 빅토르 위고의 〈레미제라블〉을 음악극으로 올립니다. 회차마다 배역을 바꿔 출연하고, 공연 말미에는 출연진과 관객이 함께 이야기하는 ‘시민 토론’ 시간이 있습니다. <strong>무대에 서는 사람도 관객도 시민</strong>이라는 이 프로그램의 성격은 시선마루가 독자 투고를 받는 방식과도 닮아 있습니다.</p>',
      poster: 'assets/posters/poster-07-citizen-lesmis.jpg',
      posterW: 700,
      posterH: 985,
      posterAlt: '제18기 시민연극교실 〈레미제라블〉 공식 포스터 — 어두운 바탕에 프랑스 국기와 촛대, Les Misérables 제목',
      posterCredit: '포스터 · 세종문화회관 제공',
      src: 'https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37912&menuNo=200320',
      srcLabel: '세종문화회관 공연 안내'
    },
    {
      title: '2026 송년음악회 〈One Voice, One Dream〉',
      org: '(사)세계판소리협회',
      dateShort: '12.26',
      period: '2026. 12. 26(토) · 14:00 무료 초청 공연 / 19:00 일반 공연',
      rounds: '14:00(무료 초청) · 19:00(유료)',
      venueShort: '국립국악원 예악당',
      place: '국립국악원 예악당 (서울 서초구 남부순환로 2364 · 3호선 남부터미널역 도보 약 14분)',
      ageShort: '만 7세 이상',
      age: '만 7세 이상 (2019년 12월 31일 이전 출생자)',
      feeShort: 'S 50,000 / A 30,000 / B 20,000원',
      fee: '19:00 공연 S 50,000 / A 30,000 / B 20,000원 · 14:00 공연 전석 무료(단체 사전 신청)',
      run: '90분',
      book: 'NOL 티켓 1544-1555 · 세계판소리협회 02-904-2835',
      desc: '<p>창립 5주년을 맞은 세계판소리협회의 송년 무대입니다. 창작 판소리 합창 〈One Voice, One Dream〉과 〈판소리 다섯 바탕〉, 영국·중국·미국·일본·프랑스·러시아 등에서 온 외국인 소리꾼 10명으로 꾸린 창극단의 첫 작품 〈기생점고〉, 남도민요 연곡 〈남도의 사계〉로 이어집니다. 오후 2시 공연은 소방관·경찰관·의료진·돌봄 종사자 등에게 감사를 전하는 무료 초청 자리로, 소속 기관을 통한 사전 단체 신청으로 운영됩니다. <strong>판소리가 한국인만의 것이 아니라 세계인이 함께 부르는 소리</strong>가 되는 순간을 보여 주는 무대입니다.</p>',
      poster: 'assets/posters/poster-08-onevoice.jpg',
      posterW: 840,
      posterH: 1199,
      posterAlt: '2026 송년음악회 〈One Voice, One Dream〉 공식 포스터 — 꽃송이로 만든 ONE VOICE ONE DREAM 글자',
      posterCredit: '포스터 · (사)세계판소리협회 제공',
      src: 'https://www.gugak.go.kr/site/program/performance/detail?menuid=001001001001&performance_id=391381',
      srcLabel: '국립국악원 공연 상세'
    }
  ];

  var STAGE_MORE = [
    {
      title: '크리스마스 발레 〈호두까기 인형〉',
      org: '성동문화재단 · M발레단',
      period: '2026. 12. 18(금) 19:30 · 12. 19(토) 15:00 (2회)',
      place: '소월아트홀(성동문화회관) · 서울 성동구 왕십리로 281 (왕십리역 도보 약 6분)',
      age: '만 5세 이상 · 러닝타임 70분',
      fee: '전석 30,000원 · 성동구민·초중고 학생 50% 할인(증빙 지참)',
      book: '성동문화재단 홈페이지 · YES24 · 네이버 예약',
      src: 'https://news.seoul.go.kr/culture/archives/535568',
      srcLabel: '서울시 「2026. 12월 문화달력」'
    },
    {
      title: '〈2026 송년판소리 — 소리정담〉',
      org: '국립창극단',
      period: '2026. 12. 26(토) 15:00 (90분, 휴식 없음)',
      place: '국립극장 달오름극장',
      age: '초등학생 이상 (2019년 12월 31일 이전 출생자)',
      fee: '전석 30,000원',
      desc: '국가무형유산 판소리 ‘적벽가’ 보유자 윤진철 명창의 예술 인생을 소리·대담·영상으로 풀어내는 렉처 콘서트입니다. 제자와 함께 만드는 무대가 더해집니다.',
      book: '국립극장 02-2280-4114 · NOL 티켓',
      src: 'https://www.ntok.go.kr/changgeuk/pm/prfmng/performanceDetail.do?mi=21214&perfId=267141',
      srcLabel: '국립창극단 공연 안내'
    }
  ];

  function stageTableHTML() {
    var rows = STAGE_EVENTS.map(function (e) {
      return '<tr><td data-label="공연">' +
        (e.pick ? '<span class="pick-badge">추천</span> ' : '') +
        '<strong>' + e.title + '</strong><br>' + e.org + '</td>' +
        '<td data-label="일정">' + e.dateShort + '</td>' +
        '<td data-label="장소">' + e.venueShort + '</td>' +
        '<td data-label="관람 연령">' + e.ageShort + '</td>' +
        '<td data-label="요금">' + e.feeShort + '</td></tr>';
    }).join('');
    return '<div class="table-wrap"><table>' +
      '<thead><tr><th scope="col">공연</th><th scope="col">일정</th><th scope="col">장소</th><th scope="col">관람 연령</th><th scope="col">요금</th></tr></thead>' +
      '<tbody>' + rows + '</tbody></table></div>';
  }

  function stageMetaLine(e) {
    /* 기관명이 장소명 앞에 이미 들어 있으면(국립극장 · 국립극장 달오름극장) 한 번만 적습니다. */
    return e.venueShort.indexOf(e.org) === 0 ? e.venueShort : e.org + ' · ' + e.venueShort;
  }

  function stageSpecHTML(rows) {
    return '<dl class="spec">' + rows.filter(function (r) { return r[1]; }).map(function (r) {
      return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>';
    }).join('') + '</dl>';
  }

  function stageSrcHTML(e) {
    return '<p class="src">확인한 페이지 · <a href="' + e.src + '" target="_blank" rel="noopener noreferrer">' + e.srcLabel + '</a></p>';
  }

  /* 기사 상단 대표 지면 — 이번 호 추천 공연의 공식 포스터를 곁들입니다. */
  function stagePosterHeroHTML() {
    var pick = STAGE_EVENTS.filter(function (e) { return e.pick; })[0];
    if (!pick || !pick.poster) return '';
    return '<figure class="article__figure article__figure--posterhero">' +
      '<div class="posterhero">' +
        '<div class="posterhero__shot">' +
          '<img src="' + pick.poster + '" alt="' + pick.posterAlt + '" width="' + pick.posterW + '" height="' + pick.posterH + '">' +
        '</div>' +
        '<div class="posterhero__text">' +
          '<span class="posterhero__badge">시선마루 추천</span>' +
          '<p class="posterhero__label">이번 호 추천 공연</p>' +
          '<p class="posterhero__title">국립극장 기획 음악극<br>〈다정히 세상을 누리면〉</p>' +
          '<p class="posterhero__note">' + pick.pickNote + '</p>' +
          '<p class="posterhero__meta">2026. 12. 17(목)~20(일) · 국립극장 달오름극장<br>초등학생 이상 · R 40,000 / S 30,000원 · 100분</p>' +
        '</div>' +
      '</div>' +
      '<figcaption><span class="cap">12월의 여덟 편 가운데 시선마루가 먼저 권하는 무대. 전 회차 무장애 공연으로 열립니다.</span> <span class="credit">' + pick.posterCredit + '</span></figcaption>' +
      '</figure>';
  }

  function stageArticleBody() {
    var parts = [];

    parts.push('<p>12월의 절반이 지났습니다. 남은 스무 날 동안 서울에는 크리스마스와 겨울방학을 겨냥한 무대가 한꺼번에 올라옵니다. 문제는 무엇을 고르느냐입니다. 값이 없는 구립 예술단의 무대부터 세 시간을 앉아 있어야 하는 발레까지, 같은 “연말 공연”이라도 관람 연령과 값, 극장까지의 거리가 모두 다릅니다.</p>');

    parts.push('<p>시선마루는 12월 13일부터 31일 사이에 실제로 관람할 수 있는 공연 가운데 <strong>가족·어린이·청소년과 일반 시민이 함께 앉을 수 있는 여덟 편</strong>을 골랐습니다. 검색 결과의 요약만 보고 날짜를 적지 않았습니다. 각 기관의 공연 안내 페이지에서 회차와 관람 연령, 좌석 요금을 확인했고, 아래 모든 항목에 그 페이지 주소를 달았습니다.</p>');

    parts.push('<h3>이번 호 추천 공연 — 왜 이 무대인가 <span class="h3-sub">국립극장 〈다정히 세상을 누리면〉 · 12.17~12.20</span></h3>');

    parts.push('<p>여덟 편 가운데 시선마루가 먼저 권하는 무대는 국립극장 기획 음악극 〈다정히 세상을 누리면〉입니다. 창간사에서 약속한 “누구나 같은 높이에 앉는 평평한 마루”를 이번 달 지면에서 가장 문자 그대로 확인할 수 있는 공연이기 때문입니다. 1811년 홍경래의 난을 배경으로, 이름조차 없는 개의 눈을 빌려 신분과 지역, 장애의 차별을 따라갑니다. 노비 먹쇠는 딸에게 “차별 없이 세상을 누리며 살라”는 뜻으로 ‘누리’라는 새 이름을 지어 주고, 말을 하지 못하는 소년은 평등을 외치는 봉기군 안에서도 또 한 번 배척됩니다. 차별을 없애겠다던 사람들이 다시 차별하는 자리에서, 누리와 소년이 서로에게 손을 내미는 이야기입니다.</p>');

    parts.push('<p>공연 평에서 되풀이해 꼽힌 관람 포인트는 셋입니다. 첫째, 개를 연기하는 국립창극단 정보권의 소리. 계간 《국립극장》에 평을 쓴 구수정 평론가는 “창극의 도창처럼 소리로 극의 중심을 잡았다”고 썼습니다. 둘째, 배우들의 몸으로 만드는 숲과 바람입니다. 12미터 들꽃 오브제와 여러 형태의 퍼펫, 배우들이 서로의 몸을 연결해 나무와 꽃을 만드는 장면은 “민준호 연출의 전작 〈거울공주 평강이야기〉를 연상하게 한다”는 평이 있었습니다. 셋째, 무장애 장치가 관람의 일부가 되는 경험입니다. 무대 위 수어 통역사 다섯 명의 그림자 통역, 실시간 한글 자막, 수신기로 듣는 폐쇄형 음성 해설, 로비의 촉각 무대 모형까지 갖추었습니다. 주간경향에 쓴 이주영 문화칼럼니스트는 이 작품을 “무장애를 미학적으로 재해석한 신개념 공연”으로 꼽으며, 커튼콜에서 관객이 노래를 수어로 함께 합창하는 장면을 이 공연의 무장애성으로 짚었습니다. 이음온라인은 기획위원 등 전문가 37명의 추천으로 이 작품을 ‘2025년 우리가 주목한 공연’ 가운데 하나로 골랐고, 그 이유로 “장애예술과 국악 분야를 동시에 흔든 작품”이라는 평을 달았습니다.</p>');

    parts.push('<p>초등 자녀와 함께 앉기를 권합니다. 100분, 휴식 없이 이어지지만 배우들의 움직임과 퍼펫, 판소리와 서양악기가 어우러진 7인 라이브 연주가 무대를 계속 움직입니다. 국악을 처음 듣는 어른에게도, 반려견과 사는 사람에게도 남는 장면이 있습니다. 다만 만 7세(초등학생) 이상만 입장할 수 있어 유아 동반 가족에게는 맞지 않습니다. 그렇다면 같은 기간 예술의전당에서 열리는 국립발레단 〈호두까기 인형〉이 대안입니다. 48개월부터 볼 수 있고 B석 30,000원에 어린이 할인(48개월~만 12세 30%)도 있습니다. 다만 120분이라, 관람 후기에는 아이가 중간에 잠들었다는 이야기도 있습니다.</p>');

    parts.push('<p class="note">한 가지 덧붙입니다. 구수정 평론가는 “차별하지 말자”는 주제를 비장애인 관점에서 풀어낸 점, 홍경래의 테마 넘버가 판소리 결에서 벗어난 점을 한계로 지적했습니다. 초연 호평으로 1년 만에 재공연이 결정됐지만, 무장애 공연을 다정한 교훈으로만 소비하지 않으려면 관객의 질문도 함께 필요합니다. 12월 11일 공연예술통합전산망 예매 현황은 4회 합계 699건(회차당 510석)이었습니다. 잔여석은 예매처에서 확인해 주세요.</p>');

    parts.push('<p class="src">평·자료 · <a href="https://www.ntok.go.kr/ntok/wz/webz/webzineView.do?chapSn=52078&amp;mi=21057&amp;wzSn=206005" target="_blank" rel="noopener noreferrer">계간 국립극장 2025년 9월호 「‘다정’이 ‘혁명’이 될 때」</a> · <a href="https://www.ntok.go.kr/ntok/wz/webz/webzineView.do?chapSn=52127&amp;mi=21057&amp;wzSn=206007" target="_blank" rel="noopener noreferrer">계간 국립극장 2025년 11월호 「다정함으로 무장해제」</a> · <a href="https://weekly.khan.co.kr/article/202509261507001" target="_blank" rel="noopener noreferrer">주간경향 「신개념 무장애 공연 이끄는 ‘포용과 관찰’」</a> · <a href="https://www.ieum.or.kr/user/webzine/view.do?idx=848" target="_blank" rel="noopener noreferrer">이음온라인 「2025년 우리가 주목한 공연」</a></p>');

    parts.push('<h3>한눈에 보기</h3>');
    parts.push(stageTableHTML());
    parts.push('<p>날짜가 있는 공연은 하루를 정하면 되지만, 기간으로 열리는 공연은 <strong>12월 25일(금) 공휴일 회차</strong>를 먼저 확인해야 합니다. 대부분 평일과 시간이 다르게 운영합니다.</p>');

    STAGE_EVENTS.forEach(function (e, i) {
      parts.push('<section class="evblock' + (e.pick ? ' evblock--pick' : '') + '">');
      parts.push('<h3>' + (i + 1) + '. ' + e.title + ' <span class="h3-sub">' + e.org + '</span></h3>');
      parts.push('<div class="evblock__grid">');
      if (e.poster) {
        parts.push('<figure class="evblock__poster">' +
          '<img src="' + e.poster + '" alt="' + e.posterAlt + '" width="' + e.posterW + '" height="' + e.posterH + '" loading="lazy">' +
          '<figcaption class="evblock__credit">' + e.posterCredit + '</figcaption>' +
          '</figure>');
      }
      parts.push('<div class="evblock__info">');
      if (e.pick) parts.push('<span class="evblock__badge">시선마루 추천</span>');
      parts.push(stageSpecHTML([
        ['일정', e.period],
        ['회차', e.rounds],
        ['장소', e.place],
        ['관람 연령', e.age],
        ['요금', e.fee],
        ['러닝타임', e.run],
        ['예매·문의', e.book]
      ]));
      parts.push(e.desc);
      parts.push(stageSrcHTML(e));
      parts.push('</div></div></section>');
    });

    parts.push('<h3>이 밖에 눈에 띈 공연</h3>');
    parts.push('<p>여덟 편에 넣지 못했지만 값과 조건이 좋아 함께 적어 둡니다.</p>');
    STAGE_MORE.forEach(function (e) {
      parts.push('<p><strong>' + e.title + '</strong> <span class="h3-sub">' + e.org + '</span></p>');
      parts.push(stageSpecHTML([
        ['일정', e.period],
        ['장소', e.place],
        ['관람 연령', e.age],
        ['요금', e.fee],
        ['소개', e.desc],
        ['예매', e.book]
      ]));
      parts.push(stageSrcHTML(e));
    });

    parts.push('<h3>고를 때 확인할 것</h3>');
    parts.push('<ul>' +
      '<li><strong>관람 연령</strong> — 이번 목록은 만 4세부터 초등학생까지 제각각입니다. 연령을 모르고 갔다가 입장하지 못하면 당일 취소·환불이 되지 않습니다. 생년월일 확인 서류를 챙기세요.</li>' +
      '<li><strong>온라인 예매 마감</strong> — 국립극장 계열은 공연 전날 오후 5시에 온라인 예매가 닫힙니다. 세종문화회관은 관람일 전일 오후 5시까지 취소·변경이 가능합니다.</li>' +
      '<li><strong>교통</strong> — 연말에는 극장 주변이 상습 정체입니다. 주차 지연으로 못 본 공연도 환불되지 않으니 대중교통을 권합니다.</li>' +
      '<li><strong>값의 폭</strong> — 무료(송파구립민속예술단)에서 150,000원(서울시향 R석)까지입니다. 처음 가는 가족이라면 15,000~30,000원대 공연으로 먼저 극장에 익숙해지는 편이 좋습니다.</li>' +
      '</ul>');

    parts.push('<p class="note">이 기사는 2026년 12월 12일, 각 기관의 공식 공연 안내 페이지와 공식 예매처를 직접 열어 확인한 내용입니다. 요금은 할인 전 정가이고, 잔여석과 당일 예매 가능 여부는 예매처에서 다시 확인해 주세요.</p>');

    parts.push('<p class="sign">— 시선마루 편집부 (AI 자료 지원 · 최하진 감수) · 2026. 12. 12.</p>');

    return parts.join('');
  }

  /* ---------------------------------------------------------
     2026년 12월 무료·할인 문화생활 (12.14 ~ 12.31)
     ※ 2026-12-13 각 기관·기업 공식 누리집에서 운영 시간·요금·할인
       조건·예약 방식을 직접 확인한 자료입니다. 확인되지 않은 날짜와
       조건은 적지 않았습니다.
     --------------------------------------------------------- */
  function freeBenefitsArticleBody() {
    var parts = [];

    parts.push('<p>12월의 절반이 지났습니다. 남은 보름은 크리스마스와 연말 사이, 집에 있기에는 아깝고 나가기에는 지갑이 무거운 시간입니다. 지난 지면에서 시선마루가 공연 여덟 편을 골라 드렸다면, 이번에는 <strong>값의 문턱을 낮추는 쪽</strong>을 골랐습니다.</p>');

    parts.push('<p>기준은 하나였습니다. 값이 없다고 적으려면 기관의 안내문에 그렇게 적혀 있어야 합니다. 검색 결과의 요약은 근거로 삼지 않았고, 날짜는 2026년 12월의 달력에서 다시 세었습니다. 그렇게 확인하는 동안, 이번 기간에는 아예 열리지 않는 혜택도 하나 나왔습니다. 그것부터 적겠습니다.</p>');

    parts.push('<h3>먼저, 이번 기간에는 없는 것 <span class="h3-sub">세종문화회관 ‘천원의 행복’</span></h3>');

    parts.push('<p>세종문화회관의 ‘누구나 클래식’은 2024년부터 1,000원·3,000원·5,000원·10,000원 가운데 관객이 값을 고르는 ‘관람료 선택제’로 운영됩니다. 올해의 마지막 공연은 <strong>12월 1일(화)</strong> 대극장 무대였습니다. 해마다 몇 차례 열리는 공연이라 12월 14일 이후에는 이 혜택이 없고, 다음 시즌은 내년입니다. 헛걸음하지 않도록 먼저 적어 둡니다.</p>');

    parts.push('<p class="src">확인한 페이지 · <a href="https://news.seoul.go.kr/culture/archives/535011" target="_blank" rel="noopener noreferrer">서울시 「2026년 12월 누구나클래식 with 원주시립교향악단 행복동행석 신청안내」</a></p>');

    parts.push('<h3>1. 12월 30일, 영화관이 1만 원이 되는 날</h3>');

    parts.push('<p>2026년 4월 1일부터 ‘문화가 있는 날’은 <strong>매주 수요일</strong>로 넓어졌습니다. 다만 영화관 할인은 매주가 아닙니다. CGV·롯데시네마·메가박스 세 곳은 <strong>매달 두 번째 수요일과 마지막 수요일, 오후 5시부터 9시 사이에 시작하는 회차</strong>만 값을 낮춥니다. 12월의 수요일은 다섯 번이라 마지막 수요일은 23일이 아니라 <strong>30일</strong>이고, 둘째 수요일인 9일은 이미 지났습니다. 남은 할인일은 하루입니다.</p>');

    parts.push(stageSpecHTML([
      ['날짜', '2026. 12. 30(수) · 17:00~21:00 사이에 상영이 시작하는 회차'],
      ['값', '일반 2D 성인 10,000원 / 청소년 8,000원'],
      ['극장', 'CGV · 롯데시네마 · 메가박스'],
      ['빠지는 것', '특별관(IMAX·4DX·SCREENX 등)과 특별 콘텐츠, 21시 이후 시작하는 회차']
    ]));

    parts.push('<p>주의할 것이 셋입니다. 23일에는 할인이 없습니다. 특별관은 값이 다릅니다. 다른 할인과 겹쳐 쓸 수 없습니다. 예매 화면에서 상영 시작 시각이 17~21시 안에 있는지, 결제 직전 금액이 10,000원으로 바뀌는지만 보면 됩니다.</p>');

    parts.push('<p class="note">CGV는 같은 날 4DX와 SCREENX를 전 시간대 별도 요금(일반 13,000원·청소년 11,000원)으로 안내합니다. 문화가 있는 날의 1만 원은 어디까지나 일반 2D 영화의 값입니다. 신용카드 청구할인과 정부 지원 6천 원 할인쿠폰만 예외적으로 함께 적용됩니다.</p>');

    parts.push('<p class="src">확인한 페이지 · <a href="https://cgv.co.kr/evt/eventDetail?evntNo=202605218253" target="_blank" rel="noopener noreferrer">CGV 「문화가 있는 날 CGV 와야 하는 이유」</a> · <a href="https://www.korea.kr/news/policyNewsView.do?newsId=148961892" target="_blank" rel="noopener noreferrer">문화체육관광부 보도자료(2026. 4. 1.)</a> · <a href="https://www.rcs.or.kr" target="_blank" rel="noopener noreferrer">문화가 있는 날 공식 누리집 ‘문화요일’</a></p>');

    parts.push('<h3>2. 이제 매주 수요일이 ‘문화요일’입니다</h3>');

    parts.push('<p>문화기본법 시행령이 바뀌면서 국공립 박물관·미술관·도서관의 무료 입장과 야간 연장 개방도 매주 수요일로 늘었습니다. 신청도, 나이와 소득 조건도 없습니다. 대상 기간의 수요일은 <strong>12월 16일·23일·30일</strong>입니다.</p>');

    parts.push('<p>다만 민간 시설은 자율 참여입니다. “문화가 있는 날이니 어디든 싸다”는 말은 사실이 아닙니다. 영화는 한 달에 두 번, 나머지 수요일은 국공립 시설의 문이 늦게 닫히는 날이라고 생각하는 편이 정확합니다. 아래 세 곳은 그 문이 실제로 어떻게 열리는지 확인한 예입니다.</p>');

    parts.push('<h3>3. 국립중앙박물관 — 상설전시는 값이 없습니다</h3>');

    parts.push(stageSpecHTML([
      ['관람시간', '월·화·목·금·일 09:30~17:30 / 수·토 09:30~21:00 (입장 마감은 폐관 30분 전)'],
      ['관람료', '상설전시관·어린이박물관·무료 특별전시 무료. 유료 특별전시만 별도 관람권'],
      ['휴관', '1월 1일·설날·추석. 12월 남은 기간에 정기 휴관일은 없습니다(12월 7일 휴실은 지났습니다)'],
      ['가는 길', '서울 용산구 서빙고로 137 · 4호선 이촌역 2번 출구 방향 박물관 나들길']
    ]));

    parts.push('<p>수요일과 토요일은 밤 9시까지 엽니다. 상설전시관은 값이 없으니, 저녁을 먹고 들어가 한 시간 반을 걷는 일이 가능합니다. 다만 <strong>상설전시관 일부가 보수로 2027년 1월 28일까지 닫혀 있습니다.</strong> 3층 불교조각실·금속공예실, 2층 불교회화실·목칠공예실, 서화실 일부입니다. 청자실과 분청사기·백자실, 서화실 202-1·2호는 정상입니다. 불교미술이나 서화를 보러 간다면 출발 전에 휴관 구간을 확인하세요.</p>');

    parts.push('<p>12월에는 유료 특별전 《모던 아트의 탄생 — 스위스 쿤스트하우스 취리히 소장품 특별전》(11.27~2027.4.18)과 《천년의 봉인을 열다 — 돈황 불교 사경 소장품 특별공개》(10.23~2027.1.24)가 열립니다. 전시 목록에 관람료가 적혀 있지 않아 금액은 적지 않았습니다. 매표소(02-2077-9000)에서 확인해 주세요.</p>');

    parts.push('<p class="src">확인한 페이지 · <a href="https://mvcm.museum.go.kr/MUSEUM/main/index.do" target="_blank" rel="noopener noreferrer">국립중앙박물관 관람안내(관람시간·관람료)</a></p>');

    parts.push('<h3>4. 국립현대미술관 서울관 — 수·토 저녁 6시부터는 값이 없습니다</h3>');

    parts.push(stageSpecHTML([
      ['관람시간', '월·화·목·금·일 10:00~18:00 / 수·토 10:00~21:00 (18:00~21:00 야간개장)'],
      ['야간 무료', '수·토 18:00~21:00'],
      ['무료 관람일', '매월 마지막 수요일 — 대상 기간에는 12월 30일(수)'],
      ['할인', '다둥이카드 20% · 예술인패스 50% (신분증·증빙 제시)'],
      ['무료 대상', '만 24세 이하 · 만 65세 이상 · 대학생(학부) · 장애인 및 동행보호자 · 문화누리카드 소지자'],
      ['휴관', '1월 1일·설날·추석 (2026년 임시 휴관일 12월 1일은 지났습니다)']
    ]));

    parts.push('<p>수요일과 토요일 저녁 여섯 시가 지나면 기획전 관람료가 없어집니다. 여기에 만 24세 이하와 만 65세 이상은 요일과 상관없이 무료입니다. 다만 기획전은 전시마다 값을 따로 받고, 《서도호》처럼 한 시간 단위 회차로 운영하는 전시는 무료 시간대에도 <strong>회차 예약</strong>이 필요할 수 있습니다. 무료라도 표를 받아야 한다는 뜻이니 예매 화면을 먼저 보세요.</p>');

    parts.push('<p>미술관이 삼청로 초입, 광화문광장이 그 바로 아래입니다. 같은 저녁에 미술관을 돌고 내려와 광화문의 빛을 보는 순서가 자연스럽습니다.</p>');

    parts.push('<p class="src">확인한 페이지 · <a href="https://mmca.go.kr/seoul/viewingInfo/information.do" target="_blank" rel="noopener noreferrer">국립현대미술관 서울관 관람정보</a></p>');

    parts.push('<h3>5. 서울시립미술관 — 서소문본관은 문을 열면 값이 없습니다</h3>');

    parts.push('<p>서울시립미술관 서소문본관은 관람료가 무료입니다. 값이 붙는 것은 특별전뿐인데, 이번 기간에 서소문본관에서 열리는 전시는 셋 다 무료입니다. 같은 계열의 서서울미술관 전시까지 함께 적었습니다. 금요일은 밤 9시까지 문을 엽니다.</p>');

    parts.push('<div class="table-wrap"><table class="tbl-free">' +
      '<thead><tr><th scope="col">전시</th><th scope="col">기간</th><th scope="col">장소</th><th scope="col">값</th><th scope="col">해설</th></tr></thead>' +
      '<tbody>' +
      '<tr><td data-label="전시"><strong>《요모조모 이슬기》</strong><br>사물을 매개로 언어와 공예, 기억이 교차하는 작품 70여 점</td><td data-label="기간">11.26~2027.2.28</td><td data-label="장소">서소문본관 1층</td><td data-label="값">무료</td><td data-label="해설">매일 13:00</td></tr>' +
      '<tr><td data-label="전시"><strong>《관조―추상》</strong><br>송수련컬렉션 기증기획전, 기증 작품 18점</td><td data-label="기간">12.17~2027.3.21</td><td data-label="장소">서소문본관 2층</td><td data-label="값">무료</td><td data-label="해설">—</td></tr>' +
      '<tr><td data-label="전시"><strong>〈바 카 바, 영원히 교차하는 춤〉</strong><br>에르네스토 네토, 로비 설치</td><td data-label="기간">~12.31</td><td data-label="장소">서소문본관 1층 로비</td><td data-label="값">무료</td><td data-label="해설">—</td></tr>' +
      '<tr><td data-label="전시"><strong>《셰자드 다우드: 미래의 기억》</strong><br>서서울미술관 개관 후 첫 뉴미디어 국제전</td><td data-label="기간">12.3~2027.2.28</td><td data-label="장소">서울시립 서서울미술관</td><td data-label="값">무료</td><td data-label="해설">매일 15:00</td></tr>' +
      '</tbody></table></div>');

    parts.push('<p>에르네스토 네토의 로비 작업은 <strong>12월 31일까지만</strong> 볼 수 있습니다. 12월 17일에는 송수련컬렉션 기증기획전 《관조―추상》이 문을 엽니다. 같은 건물에서 1층과 2층을 오가면 한나절이 채워집니다.</p>');

    parts.push('<p>휴관은 매주 월요일입니다. 12월 14일·21일·28일이 여기에 해당합니다. 월요일이 공휴일이면 정상 개관하므로, 12월 25일(금) 크리스마스는 엽니다. 다만 토·일·공휴일은 동절기 시간표라 오후 6시에 닫습니다.</p>');

    parts.push('<p class="src">확인한 페이지 · <a href="https://sema.seoul.go.kr/kr/visit/seosomun" target="_blank" rel="noopener noreferrer">서울시립미술관 서소문본관 방문 안내</a> · <a href="https://sema.seoul.go.kr/kr/whatson/exhibition/detail?exNo=1596752" target="_blank" rel="noopener noreferrer">《요모조모 이슬기》</a> · <a href="https://sema.seoul.go.kr/kr/whatson/exhibition/detail?exNo=1607616" target="_blank" rel="noopener noreferrer">《관조―추상》</a> · <a href="https://sema.seoul.go.kr/kr/whatson/exhibition/detail?adminYn=Y&amp;exNo=1431437&amp;glolangType=KOR" target="_blank" rel="noopener noreferrer">에르네스토 네토 로비 프로젝트</a> · <a href="https://mediahub.seoul.go.kr/archives/2020319" target="_blank" rel="noopener noreferrer">서울시 「이번 주말은 여기다」</a></p>');

    parts.push('<h3>6. 국악당의 무료 무대 — 값은 없지만 좌석은 적습니다</h3>');

    parts.push('<p>12월 중순부터 말까지 국립국악원과 서울돈화문국악당, 서울남산국악당에는 <strong>전석 무료·초대</strong> 공연이 드문드문 들어 있습니다. 대부분 국립·공립 시설의 대관 공연이라 값은 없지만, 예약은 주최 단체가 받습니다. 풍류사랑방과 우면당은 좌석이 많지 않아 일찍 닫힙니다.</p>');

    parts.push('<div class="table-wrap"><table class="tbl-free">' +
      '<thead><tr><th scope="col">공연</th><th scope="col">날짜·시간</th><th scope="col">장소</th><th scope="col">값·관람</th><th scope="col">문의</th></tr></thead>' +
      '<tbody>' +
      '<tr><td data-label="공연"><strong>고제거문고산조연구회 창단연주회</strong> (60분)</td><td data-label="날짜">12.15(화) 19:30</td><td data-label="장소">국립국악원 우면당</td><td data-label="값">전석 초대<br>7세 이상</td><td data-label="문의">010-7592-7301</td></tr>' +
      '<tr><td data-label="공연"><strong>제11회 가즌악회 정기연주회</strong> (90분)</td><td data-label="날짜">12.16(수) 19:30</td><td data-label="장소">국립국악원 풍류사랑방</td><td data-label="값">전석 초대<br>7세 이상</td><td data-label="문의">02-2220-1279</td></tr>' +
      '<tr><td data-label="공연"><strong>전통음악집단 ‘희희’ 「서평곡 – ㅅㅜㅍ」</strong> (60분)</td><td data-label="날짜">12.16(수) 19:30</td><td data-label="장소">서울돈화문국악당</td><td data-label="값">무료<br>전체관람가</td><td data-label="문의">010-9510-1182</td></tr>' +
      '<tr><td data-label="공연"><strong>관객과의 대화 — 송년공연 〈왕조의 꿈, 태평서곡〉</strong> (50분)</td><td data-label="날짜">12.20(일) 15:00 · 12.22(화) 17:00</td><td data-label="장소">국립국악원 예악당</td><td data-label="값">전석 무료<br>선착순 50석, 1인 2매</td><td data-label="문의">02-580-3300</td></tr>' +
      '<tr><td data-label="공연"><strong>김상아 가야금 독주회 ‘Scène’</strong> (60분)</td><td data-label="날짜">12.23(수) 19:30</td><td data-label="장소">서울돈화문국악당</td><td data-label="값">무료<br>만 8세 이상</td><td data-label="문의">010-2534-4726</td></tr>' +
      '<tr><td data-label="공연"><strong>제6회 금천청소년국악단 정기연주회</strong> (약 90분)</td><td data-label="날짜">12.26(토) 15:00</td><td data-label="장소">서울남산국악당</td><td data-label="값">전석 무료<br>전 연령</td><td data-label="문의">02-6358-5500</td></tr>' +
      '<tr><td data-label="공연"><strong>차승재 거문고 독주회 〈한갑득류 거문고산조 전바탕〉</strong> (90분)</td><td data-label="날짜">12.26(토) 19:00</td><td data-label="장소">서울돈화문국악당</td><td data-label="값">전석 초대<br>7세 이상</td><td data-label="문의">010-9296-6010</td></tr>' +
      '</tbody></table></div>');

    parts.push('<p>값이 붙는 공연에도 할인이 있습니다. 국립국악원이 안내하는 할인은 <strong>예술인패스 30%, 다둥이카드 20%, 청소년·대학생(8~24세) 30%, 경로(65세 이상) 50%, 장애인·국가유공자 50%, 문화릴레이티켓 20%</strong>입니다. 12월 18~23일 송년공연 〈왕조의 꿈, 태평서곡〉은 R 50,000 / S 30,000 / A 20,000원인데, 이 할인을 얹으면 값이 꽤 달라집니다.</p>');

    parts.push('<p class="src">확인한 페이지 · <a href="https://www.gugak.go.kr/site/program/performance/month_list?menuid=001001001001&amp;month=12&amp;year=2026" target="_blank" rel="noopener noreferrer">국립국악원 2026년 12월 월간공연일정</a> · <a href="https://www.gugak.go.kr/site/program/performance/detail?menuid=001001001001&amp;performance_id=398191" target="_blank" rel="noopener noreferrer">고제거문고산조연구회</a> · <a href="https://www.gugak.go.kr/site/program/performance/detail?menuid=001001001001&amp;performance_id=397861" target="_blank" rel="noopener noreferrer">가즌악회</a> · <a href="https://www.gugak.go.kr/site/program/performance/detail?menuid=001001001&amp;performance_id_main=39838" target="_blank" rel="noopener noreferrer">관객과의 대화</a> · <a href="https://www.sgtt.kr/program/detail/7279" target="_blank" rel="noopener noreferrer">희희 「서평곡」</a> · <a href="https://www.sgtt.kr/program/detail/7263" target="_blank" rel="noopener noreferrer">김상아 가야금 독주회</a> · <a href="https://www.sgtt.kr/program/detail/7266" target="_blank" rel="noopener noreferrer">차승재 거문고 독주회</a> · <a href="https://www.sgtt.kr/program/detail/7409" target="_blank" rel="noopener noreferrer">금천청소년국악단</a></p>');

    parts.push('<h3>7. 구청과 문화원의 송년음악회 — 전석 무료</h3>');

    parts.push('<p>해마다 12월이면 각 구와 문화원이 송년음악회를 엽니다. 값은 대개 없습니다. 문제는 예약이 선착순이라 금방 닫힌다는 것. 공식 공지를 확인한 것만 적었습니다.</p>');

    parts.push('<div class="table-wrap"><table class="tbl-free">' +
      '<thead><tr><th scope="col">공연</th><th scope="col">날짜·시간</th><th scope="col">장소</th><th scope="col">값</th><th scope="col">예약</th></tr></thead>' +
      '<tbody>' +
      '<tr><td data-label="공연"><strong>제10회 강동문화원 송년음악회</strong><br>강동필하모닉오케스트라</td><td data-label="날짜">12.15(화) 18:00</td><td data-label="장소">강동구민회관 3층 대강당</td><td data-label="값">전석 무료</td><td data-label="예약">선착순 예약 마감 · 02-488-0386</td></tr>' +
      '<tr><td data-label="공연"><strong>2026 송년음악회 : 크로스오버 콘서트</strong><br>프레미에필하모닉, 테너 정의근·소프라노 신승아·바이올린 양성식·뮤지컬 배우 배해선·박완</td><td data-label="날짜">12.16(수) 19:00</td><td data-label="장소">서초문화예술회관 아트홀</td><td data-label="값">전석 무료</td><td data-label="예약">YES24 · 02-2155-8607</td></tr>' +
      '<tr><td data-label="공연"><strong>송년음악회 〈강서의 합창〉</strong> (약 90분)</td><td data-label="날짜">12.19(토) 16:00</td><td data-label="장소">강서아트리움 아리홀</td><td data-label="값">전석 무료</td><td data-label="예약">카카오 예약, 선착순 1인 2매 · 02-2692-4266</td></tr>' +
      '<tr><td data-label="공연"><strong>2026 제25회 한마음 송년음악회</strong></td><td data-label="날짜">12.23(수) 18:30</td><td data-label="장소">양천문화회관 대극장</td><td data-label="값">선착순 무료</td><td data-label="예약">현장 선착순 · 02-2651-5300</td></tr>' +
      '</tbody></table></div>');

    parts.push('<p>무료 공연은 표가 빨리 닫힙니다. 예약이 끝났다면 당일 현장석을 문의해 보세요. 강서구는 공연장 밖에서도 값을 받지 않습니다. 12월 24일까지 매주 목요일과 12월 23일(수), 강서통합청사 1층 로비에서 12시 30분부터 30분간 점심시간 작은 음악회를 엽니다. 예약이 필요 없습니다.</p>');

    parts.push('<p>지난 지면에 실은 구립 무대 두 편도 같은 흐름입니다. 송파구립민속예술단 〈항해: 빛으로의 여행〉(12.19 15:30, 송파문화예술회관, 전석 무료·사전 예약)과 세종문화회관·서울시극단 〈제18기 시민연극교실 — 레미제라블〉(12.19~20 15:00, 세종S씨어터, 전석 15,000원)입니다. 일정과 예매처는 <a href="#/article/stage-december-2026">「12월 남은 공연예술 행사」</a>에 정리해 두었습니다.</p>');

    parts.push('<p class="src">확인한 페이지 · <a href="https://www.gangdong.go.kr/web/newportal/bbs/b_068/158596?baCategory1=U0072" target="_blank" rel="noopener noreferrer">강동구청 「제10회 강동문화원 송년음악회」</a> · <a href="https://www.seocho.go.kr/site/seocho/ex/bbs/View.do?bcIdx=413143&amp;cbIdx=61" target="_blank" rel="noopener noreferrer">서초구청 보도자료(2026. 12. 8.)</a> · <a href="https://culture.gangseo.seoul.kr/gsfc/culture/gsculture/event/view.do?cultureSn=271&amp;menuNo=800169" target="_blank" rel="noopener noreferrer">강서아트리움 공연 안내</a> · <a href="https://xn--z92b72qn1at0nqrn.kr/554" target="_blank" rel="noopener noreferrer">양천문화원 「한마음 송년음악회」</a></p>');

    parts.push('<h3>이 밖에 — 값 없이 열린 겨울밤</h3>');

    parts.push('<p><strong>2026 서울라이트 광화문</strong>(12.11~2027.1.10, 무료). 광화문광장 일대가 매일 오후 6시부터 11시까지 빛으로 열립니다. 광화문 미디어파사드 6편은 2027년 1월 3일까지 30분 간격으로 하루 열 번, 마지막 회차가 밤 10시 30분입니다. 12월 31일 밤 10시부터는 신년 카운트다운이 열립니다. 값이 없고 예약도 없습니다.</p>');

    parts.push('<p><strong>서울시청 하늘전망대</strong>(12.11~2027.2.9, 무료). 시청 본관 8·9층을 시민에게 연 곳입니다. 이 기간에는 월~목 밤 9시, 금·토 밤 10시까지 늘리고, 원래 쉬던 일요일에도 오전 10시부터 밤 9시까지 엽니다. 예약도 입장료도 없고, 1층 로봇카페 옆 전용 엘리베이터를 타면 됩니다. 덕수궁과 도심 야경이 한눈에 들어옵니다.</p>');

    parts.push('<p><strong>서울시립 서서울미술관 《셰자드 다우드: 미래의 기억》</strong>(12.3~2027.2.28, 무료). 개관 후 첫 뉴미디어 국제전으로, 회화와 직물, 영상, VR·AR 작품 40여 점이 걸립니다. 예약 없이 무료이고 해설은 매일 오후 3시에 시작합니다.</p>');

    parts.push('<p class="src">확인한 페이지 · <a href="https://news.seoul.go.kr/culture/archives/535691" target="_blank" rel="noopener noreferrer">서울시 「2026 서울라이트 광화문」</a> · <a href="https://www.mcst.go.kr/site/s_culture/festival/festivalView.jsp?pSeq=12107" target="_blank" rel="noopener noreferrer">문체부 지역축제 정보(요금 무료)</a> · <a href="https://mediahub.seoul.go.kr/archives/2020319" target="_blank" rel="noopener noreferrer">서울시 「이번 주말은 여기다!」</a></p>');

    parts.push('<h3>생활 할인 — 카드와 나이로 값이 줄어드는 것들</h3>');

    parts.push('<p><strong>청년문화예술패스.</strong> 대한민국 19~20세(2006~2007년생)에게 공연·전시·영화·도서에 쓸 수 있는 지원금을 주는 제도입니다. 수도권 15만 원, 비수도권 20만 원입니다. 다만 <strong>2026년 신청은 12월 10일로 끝났습니다.</strong> 이미 발급받은 사람에게 남은 것은 기한입니다. 영화는 결제와 관람 모두 12월 31일까지, 공연·전시는 12월 31일까지 결제하면 2027년 2월 28일 관람분까지 쓸 수 있습니다. 자녀나 조카가 이 나이라면, 남은 18일 동안 쓰게 하는 것이 지금 할 수 있는 일입니다.</p>');

    parts.push('<p><strong>예술인패스.</strong> 예술활동증명을 마친 예술인, 학예사·문화예술교육사, 미술관·박물관 관장이 신청하는 할인 카드입니다. 국공립 미술관·박물관·공연장에서 값을 깎아 줍니다. 상시 신청이고 1~2주면 모바일 카드로 나오며, 2023년 9월부터 <strong>유효기간이 없어</strong> 한 번 받으면 계속 씁니다. 국립현대미술관 50%, 국립국악원 30%가 확인된 예입니다.</p>');

    parts.push('<p><strong>다둥이행복카드·경로·청소년.</strong> 다둥이행복카드는 국립현대미술관 20%, 국립국악원 20%, 서울시립미술관 주차 50%(막내 13세 이하)입니다. 만 65세 이상은 국립현대미술관이 무료이고 국립국악원이 50%입니다. 만 19세 미만은 문화가 있는 날 영화가 8,000원입니다. 모두 현장에서 신분증이나 카드를 보여 줘야 합니다.</p>');

    parts.push('<p class="src">확인한 페이지 · <a href="https://youthculturepass.or.kr/kr/bbs/list.do?bbsId=B0000080&amp;menuSn=204984&amp;searchCate=001" target="_blank" rel="noopener noreferrer">청년문화예술패스 공식 누리집 FAQ</a> · <a href="https://www.kawf.kr/social/sub10.do" target="_blank" rel="noopener noreferrer">한국예술인복지재단 예술인패스</a> · <a href="https://mmca.go.kr/seoul/viewingInfo/information.do" target="_blank" rel="noopener noreferrer">국립현대미술관 할인·무료 대상</a></p>');

    parts.push('<h3>고를 때 확인할 것</h3>');

    parts.push('<ul>' +
      '<li><strong>무료라도 예약이 있습니다.</strong> 국악당의 대관 공연은 주최 단체 번호로, 미술관의 인기 기획전은 회차 예약으로 받습니다. 값이 없는 것과 자리가 있는 것은 다른 문제입니다.</li>' +
      '<li><strong>휴관일이 서로 다릅니다.</strong> 서울시립미술관과 분관은 월요일에 쉽니다. 국립현대미술관 서울관과 국립중앙박물관은 월요일에도 엽니다.</li>' +
      '<li><strong>12월 25일은 공휴일입니다.</strong> 미술관·박물관은 대부분 열지만 회차와 마감 시간이 평일과 다릅니다. 서울시립미술관은 공휴일 시간표로 오후 6시에 닫습니다.</li>' +
      '<li><strong>무료 공연은 표가 먼저 닫힙니다.</strong> 예약이 끝났으면 당일 현장석을 문의하세요. 대관 공연은 주최가 당일 잔여석을 현장에서 푸는 경우가 있습니다.</li>' +
      '</ul>');

    parts.push('<p>값이 없다는 것은 그 무대가 작다는 뜻이 아닙니다. 국립중앙박물관의 상설전시관도, 서울시립미술관의 기획전도, 국악당의 대관 무대도 값이 없습니다. 다만 값이 없는 자리는 대개 조용히 열리고 조용히 닫힙니다. 이번 겨울에는 그 문 앞에 서 보시길 권합니다.</p>');

    parts.push('<p class="note">이 기사는 2026년 12월 13일, 각 기관·기업의 공식 누리집에서 확인한 내용입니다. 무료 공연의 예약은 수시로 닫히고, 일정과 요금은 주최 측 사정으로 바뀔 수 있습니다. 확인되지 않은 날짜와 조건은 적지 않았습니다.</p>');

    parts.push('<p class="sign">— 정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수) · 2026. 12. 13.</p>');

    return parts.join('');
  }

  /* ---------------------------------------------------------
     2027 겨울방학 어린이·가족 뮤지컬 7편
     ※ 2026-12-13 각 작품의 공식 예매처(NOL 티켓) 상품 페이지와
       공연장·제작사 안내 페이지에서 기간·회차·장소·관람 연령·
       러닝타임·좌석 등급별 정가를 직접 확인한 자료입니다.
       할인은 예매처의 권종 안내로 확인된 것만 적었고,
       잔여석과 매진 여부는 적지 않았습니다.
       포스터는 각 작품의 공식 예매처 상품 페이지에서 받았습니다.
     --------------------------------------------------------- */
  var WINTER_SHOWS = [
    {
      slug: 'shark',
      title: '〈아기상어 쿵짝쿵짝 뮤지컬 in 영등포〉',
      sub: '돌 지난 아이의 첫 극장',
      org: '더핑크퐁컴퍼니 · 라이브커넥션',
      dateShort: '2026.12.2~2027.3.28',
      period: '2026. 12. 2(수) ~ 2027. 3. 28(일) · 월·화 공연 없음',
      rounds: '수 11:30 / 목·금·공휴일 11:30, 14:30 / 토·일 11:30, 14:30, 16:30 · 12.23·30(수)은 두 회, 12.24(목)·25(금)은 세 회 · 2.7(일)·2.10(수)·2.11(목)은 공연 없음, 3.1(월)은 두 회',
      venueShort: '영등포아트스퀘어',
      place: '영등포아트스퀘어 (서울 영등포구 영중로 15, 타임스퀘어 지하 2층)',
      ageShort: '12개월 이상',
      age: '12개월 이상 — 12개월 미만은 보호자 동반과 관계없이 입장 불가 · 12개월 이상은 아이도 1인 1티켓',
      feeShort: '비지정석 80,000원',
      fee: '비지정석 80,000원 (단일 등급)',
      run: '60분 (인터미션 없음)',
      mode: '지정석이 없는 이동형 참여 관람 — 240평 공연장을 일곱 개 테마존으로 나누고, 배우와 함께 공간을 옮겨 다니며 목소리와 율동으로 무대를 완성하는 “사운드 플레이 뮤지컬”입니다. 입장할 때 공연 흐름에 따라 색이 바뀌는 별빛 마이크를 받습니다',
      book: 'NOL 티켓 · 티켓링크 · 네이버 예약 · 나눔티켓(문화누리카드) · 공연 문의 02-2238-0110',
      desc: '아기상어 올리가 만든 노래가 담긴 뮤직박스가 갑자기 멈추면서 시작하는 이야기입니다. 올리와 친구들이 사라진 리듬과 멜로디를 되찾아 모두의 목소리로 하모니를 완성해 갑니다. 올리의 세쌍둥이 동생들이 이번 작품에서 처음 등장하고, 아이가 든 별빛 마이크의 색이 공연 흐름에 맞춰 실시간으로 바뀝니다. 관람 연령은 12개월 이상이지만 앉아서 보는 무대가 아니라 공간을 옮겨 다니며 율동과 활동에 직접 참여하는 체험형이라, 걷기 시작해 몸을 움직이며 호응하는 아이가 가장 재미있어합니다. 12개월 미만은 보호자 동반과 관계없이 입장할 수 없고, 12개월 이상은 아이도 보호자도 각각 티켓이 있어야 들어갈 수 있습니다. 미취학 아동은 보호자와 함께 오시길 권합니다. 매표소는 공연 시작 50분 전에 열고, 주말은 오전부터 주차장이 찹니다. 지하철 1호선 영등포역 지하 연결통로에서 도보 7분, 2호선 문래역 4번 출구에서 7분, 5호선 영등포시장역 4번 출구에서 10분입니다. 조명과 미디어 연출로 어두워지는 구간이 있고 공간 이동이 많으니 편한 복장과 운동화가 좋습니다. 관람 당일 교통·주차 문제로 인한 날짜 변경과 환불은 되지 않습니다.',
      discount: '지금은 두 갈래가 열려 있습니다. 12월 17일부터 1월 7일까지 예매하면 2월 3일~3월 1일 회차는 2차 조기 예매가(평일 31,000원·주말 35,000원), 12월 17일~1월 31일 회차는 연말 특별 할인가(평일 32,000원·주말 36,000원)로 살 수 있습니다. 재관람 할인은 평일 30,000원·주말 34,000원(1인 4매, 지난 예매내역이나 실물 티켓 증빙), 영등포구민은 평일·주말 모두 26,000원(1인 4매, 서울시 영등포구 주소가 적힌 신분증·등본 등 실물 증빙)입니다. 20명 이상 단체는 라이브커넥션 02-2238-0110으로 문의합니다. 증빙을 내지 못하면 정가와의 차액을 현장에서 내야 하고, 할인은 서로 겹쳐 적용되지 않습니다.',
      poster: 'assets/posters/winter-shark.jpg',
      posterAlt: '〈아기상어 쿵짝쿵짝 뮤지컬 in 영등포〉 공식 포스터 — 무대 조명 아래 노란 아기상어와 핑크퐁 친구들이 음악 상자에서 노래하는 모습',
      posterCredit: '포스터 · 더핑크퐁컴퍼니 제공',
      links: [
        ['NOL 티켓 예매 페이지', 'https://nol.yanolja.com/ticket/products/26015158'],
        ['티켓링크 예매 페이지', 'https://www.ticketlink.co.kr/product/66422'],
        ['더핑크퐁컴퍼니 보도자료', 'https://www.thepinkfongcompany.com/news/pr/293?page=1'],
        ['영등포구 공연 안내', 'https://www.ydp.go.kr/www/selectBbsNttView.do?bbsNo=40&key=2848&nttNo=421842']
      ]
    },
    {
      slug: 'hachuping',
      title: '뮤지컬 〈사랑의 하츄핑: 고래보석의 전설〉',
      sub: '방학의 대표 흥행작',
      org: 'SAMG엔터테인먼트',
      dateShort: '2027.1.9~3.1',
      period: '2027. 1. 9(토) ~ 3. 1(월) · 월 공연 없음',
      rounds: '화~금·일 11:00, 14:00 / 토 11:00, 14:00, 16:30 · 개막 주말과 설 연휴는 별도 편성(2.10 공연 없음)',
      venueShort: '올림픽공원 우리금융아트홀',
      place: '올림픽공원 우리금융아트홀 (서울 송파구 올림픽로 424)',
      ageShort: '24개월 이상',
      age: '24개월 이상',
      feeShort: 'VIP 80,000 / R 70,000 / S 50,000원',
      fee: 'VIP 80,000 / R 70,000 / S 50,000원',
      run: '70분 (인터미션 없음)',
      book: 'NOL 티켓 · 티켓링크 · 예스24 · 클립서비스 1577-3363',
      desc: '제10회 한국뮤지컬어워즈 아동가족뮤지컬상을 받은 〈사랑의 하츄핑〉의 후속편입니다. 전편이 땅에서 벌어진 이야기였다면 이번에는 무대가 바다로 내려갑니다. 엄마를 찾아 바다로 떠나는 로미와 하츄핑의 모험을 축으로, 대형 세트와 3D 홀로그램, 퍼펫으로 심해를 그립니다. 연출은 〈오페라의 유령〉〈레미제라블〉〈캣츠〉〈위키드〉에 참여한 홍승희, 퍼펫 제작은 브로드웨이 제페토 스튜디오, 총감독은 일루셔니스트 이은결입니다. 캐릭터를 이미 아는 4~7세에게 가장 안전한 선택이고, 70분이라 오래 앉아 있기 어려운 아이도 끝까지 갑니다.',
      discount: '평일 45%(R석 38,500원), 주말 40%(R석 42,000원), 주말·공휴일 16:30 회차 45%. 장애인·국가유공자 50%(동반 1인까지), 재관람 50%(1인 4매, 12월 5일~3월 1일 예매분). 조기 예매(평일 50%)는 12월 4일에 끝났으니 지금은 위 권종이 기준입니다.',
      poster: 'assets/posters/winter-hachuping.jpg',
      posterAlt: '뮤지컬 〈사랑의 하츄핑: 고래보석의 전설〉 공식 포스터 — 바다 위에서 두 팔을 벌린 로미와 하츄핑, 돌고래',
      posterCredit: '포스터 · SAMG엔터테인먼트 제공',
      links: [
        ['NOL 티켓 예매 페이지', 'https://nol.yanolja.com/ticket/products/26016146']
      ]
    },
    {
      slug: 'firefly',
      title: '어린이 가족 뮤지컬 〈나는 반딧불〉',
      sub: '노래 한 곡에서 시작한 창작극',
      org: '꿈의숲 아트센터',
      dateShort: '2027.1.6~2.9',
      period: '2027. 1. 6(수) ~ 2. 9(화) · 월·화 공연 없음',
      rounds: '수·목 11:00 / 금 19:30 / 토 11:00, 14:00, 16:30 / 일 11:00, 14:00 · 2월 5일과 설 당일은 휴연',
      venueShort: '꿈의숲 아트센터 퍼포먼스홀',
      place: '꿈의숲 아트센터 퍼포먼스홀 (서울 강북구 월계로 173)',
      ageShort: '24개월 이상',
      age: '24개월 이상',
      feeShort: '반디석 70,000원',
      fee: '반디석 70,000원 (단일 등급)',
      run: '60분',
      book: 'NOL 티켓 · 공연 문의 뉴스1 02-737-7026 (티켓은 현장 수령만 가능)',
      desc: '싱어송라이터 정중식의 노래 〈나는 반딧불〉에서 출발한 그림책을 무대로 옮긴 창작 뮤지컬입니다. “나는 내가 빛나는 별인 줄 알았어요 … 그래도 괜찮아 난 눈부시니까”라는 노랫말이 작품의 뼈대입니다. 아빠를 떠나보낸 뒤 어둠을 두려워하게 된 서윤이가 여름방학에 아빠 고향 무주로 내려가 반딧불의 전설을 듣고, 작은 빛을 따라 숲으로 들어갑니다. 지난 9월 9일부터 10월 5일까지 예림당아트홀에서 38회 초연했고, 그때 NOL 아동·가족극 부문 일간 1위에 올랐던 작품이 두 달 만에 앙코르로 돌아옵니다. 연출 배석준, 작가 이환, 음악감독 박신애. 이별을 처음 겪은 아이, 밤을 무서워하는 아이와 앉기 좋습니다. 내년 1월 열리는 제11회 한국뮤지컬어워즈 ‘어린이가족뮤지컬상’ 후보에 올랐습니다.',
      discount: '작품이 제11회 한국뮤지컬어워즈 ‘어린이가족뮤지컬상’ 후보에 오른 것을 기념해, 전 좌석 55% 특별 할인과 원작 그림책 증정 이벤트가 열렸습니다. 예매 화면에서 [어워즈 노미네이트 기념 55%] 권종을 고르면 반디석 정가 70,000원이 31,500원이 되며, 한정 수량이 소진되면 마감됩니다. 같은 기간 유료 티켓 2매당 원작 그림책 《나는 반딧불》(정가 18,000원) 1권을 공연 당일 현장 매표소나 로비 부스에서 실물 티켓을 확인한 뒤 드립니다. 2~3매를 사면 1권, 4매를 사면 2권이고, 이벤트 전에 이미 예매한 관객도 같은 조건으로 받을 수 있어 취소 후 다시 예매할 필요가 없습니다. 동일 회차·동일 예매번호 기준 유료 티켓 매수로 세며, 초대권·증정권·프로모션 링크·24개월 미만 무료입장 인원은 매수에서 빠집니다. 다른 할인과는 중복 적용되지 않고, 부분 취소로 최종 유료 매수가 1매가 되면 증정 대상에서 제외됩니다. 그림책은 공연 당일 관람 회차에 한해 현장에서만 받을 수 있고(사후 택배 발송·대리 수령 불가), 수량이 소진되면 예고 없이 조기 마감될 수 있습니다. 기존에 안내되던 가족 할인 25%(둘, 52,500원)·45%(셋 이상, 38,500원), 강북구 주민 50%(35,000원), 서포터즈 40%, 재관람·복지 50% 권종은 예매처에서 함께 확인하세요.',
      poster: 'assets/posters/winter-firefly.jpg',
      posterW: 1200,
      posterH: 1824,
      posterAlt: '제11회 한국뮤지컬어워즈 어린이가족뮤지컬상 노미네이트를 표기한 어린이 가족 뮤지컬 〈나는 반딧불〉 공식 포스터 — 밤 숲에서 반딧불을 손으로 받는, 기타를 멘 아이',
      posterCredit: '포스터 · 뉴스1 제공',
      links: [
        ['NOL 티켓 예매 페이지', 'https://nol.yanolja.com/ticket/products/26017167']
      ]
    },
    {
      slug: 'numberblocks',
      title: '뮤지컬 〈넘버블록스 시즌2: 자이언트 랜드를 찾아서〉',
      sub: '박물관과 하루 코스',
      org: '브러쉬씨어터 · 국립박물관문화재단',
      dateShort: '2027.1.8~3.1',
      period: '2027. 1. 8(금) ~ 3. 1(월) · 월요일, 2.7(설 당일), 2.10(수) 공연 없음',
      rounds: '화~금 11:00, 14:00 / 토·일·공휴일 11:00, 14:00, 16:30',
      venueShort: '국립중앙박물관 극장 용',
      place: '국립중앙박물관 극장 용 (서울 용산구 서빙고로 137, 박물관 4층)',
      ageShort: '24개월 이상',
      age: '24개월 이상',
      feeShort: 'VIP 77,000 / R 66,000 / S 44,000원',
      fee: 'VIP 77,000 / R 66,000 / S 44,000원',
      run: '75분',
      book: 'NOL 티켓 · 티켓링크 · 네이버 예약 · 카카오톡 예약 · 1544-5955',
      desc: '숫자 블록 캐릭터가 거대한 숫자들이 사는 자이언트 랜드를 찾아 떠나는 이야기입니다. 브러쉬씨어터가 국립박물관문화재단, 대교와 함께 만들었고, 공연장이 국립중앙박물관 4층 극장 용이라 오전 공연 뒤 어린이박물관을 도는 하루 코스가 자연스럽게 만들어집니다. 같은 건물에서 공연과 전시를 한 번에 만나는 구성은 아이에게 문화재가 있는 곳에 극장도 있다는 기억을 남깁니다. 주말·공휴일에는 박물관과 주차장을 함께 쓰기 때문에 진입 대기만 1~2시간 걸릴 수 있습니다. 대중교통을 권합니다.',
      discount: '2차 조기 예매와 카카오톡 채널 추가 할인 47%(주말, R석 34,980원)·49%(평일, R석 33,660원), 2027년 1월 7일까지 예매분. 1월 8~17일 회차에는 프리뷰 50%(R석 33,000원). 다둥이 38%, 문화릴레이티켓 38~40%, 임산부·예술인패스 40%, 장애인·국가유공자·문화가 있는 날·대교 회원 50%.',
      poster: 'assets/posters/winter-numberblocks.jpg',
      posterAlt: '뮤지컬 〈넘버블록스 시즌2〉 공식 포스터 — 파란 하늘을 배경으로 숫자 블록 캐릭터들이 둘러선 모습',
      posterCredit: '포스터 · 브러쉬씨어터 제공',
      links: [
        ['NOL 티켓 예매 페이지', 'https://nol.yanolja.com/ticket/products/26016075'],
        ['문화포털 공연 정보', 'https://www.culture.go.kr/portal/cltInfo/oneCltInfo/oneCltInfoView.do?menuNo=200010&pblprfrSn=410652']
      ]
    },
    {
      slug: 'jangsutang',
      title: '뮤지컬 〈장수탕 선녀님〉',
      sub: '이번 호 추천',
      pick: true,
      org: '할리퀸크리에이션즈 · 강동문화재단',
      dateShort: '2027.1.23~1.24',
      period: '2027. 1. 23(토) · 1. 24(일) — 이틀, 하루 3회',
      rounds: '11:00 · 14:00 · 16:00',
      venueShort: '강동아트센터 대극장 한강',
      place: '강동아트센터 대극장 한강 (서울 강동구 동남로 870)',
      ageShort: '24개월 이상',
      age: '만 24개월 이상 (24개월 미만 입장 불가)',
      feeShort: 'R 66,000 / S 44,000원',
      fee: 'R 66,000 / S 44,000원',
      run: '약 60분 (인터미션 없음)',
      open: '12. 15(화) 11:00 강동문화재단 선예매(베스티클럽) / 14:00 NOL 티켓 일반 예매',
      book: '강동아트센터 02-440-0500 · 할리퀸크리에이션즈 02-336-2528',
      desc: '백희나의 그림책 《장수탕 선녀님》을 옮긴 무대입니다. 낡은 목욕탕 냉탕에서 날개옷을 잃은 선녀 할머니를 만난 덕지의 이야기로, 2021년 초연 뒤 1년 만에 관객 10만 명을 넘겼고 2024년 제8회 한국뮤지컬어워즈 아동가족뮤지컬상을 받았습니다. 할리퀸크리에이션즈가 백희나의 책을 무대로 옮긴 두 번째 작품이고, 연출 홍승희·대본 정준·음악 조한나가 참여했습니다.',
      tip: '객석 참고 — 1층 A~C블럭 1~3열은 객석 단차가 없고 무대가 높아 시야가 가릴 수 있습니다. 2층 1열과 5열 앞에는 안전 난간이 있습니다. 어린아이와 함께라면 1층 중·후열이나 2층 중간이 무난합니다. 주차요금은 5시간 3,000원이고 매표소에서 할인권을 받습니다.',
      discount: '아직 권종이 공개되지 않았습니다. 다만 예매처의 필수 확인 사항에 강동구 다둥이 행복카드 할인 안내가 올라와 있고, 금액은 적혀 있지 않습니다. 12월 15일 예매가 열리면 예매 화면의 가격 전체 보기에서 확인하세요. 모든 할인은 중복 적용되지 않고, 예매 후 할인 변경은 되지 않습니다.',
      poster: 'assets/posters/winter-jangsutang.jpg',
      posterAlt: '뮤지컬 〈장수탕 선녀님〉 공식 포스터 — 목욕탕에서 비눗방울을 부는 선녀 할머니와 세로쓰기 제목',
      posterCredit: '포스터 · 할리퀸크리에이션즈㈜ 제공',
      links: [
        ['강동문화재단 공연 안내', 'https://www.gdfac.or.kr/product/ko/performance/258558'],
        ['NOL 티켓 예매 페이지', 'https://nol.yanolja.com/ticket/products/26017434'],
        ['제작사 작품 소개', 'http://hqcreations.co.kr/TheBathFairy']
      ]
    },
    {
      slug: 'ghostmom',
      title: '가족뮤지컬 〈엄마가 유령이 되었어!〉',
      sub: '가장 낮은 값, 가장 가까운 자리',
      org: 'ES생활문화',
      dateShort: '2026.12.24~2027.3.1',
      period: '2026. 12. 24(목) ~ 2027. 3. 1(월) · 월 공연 없음',
      rounds: '평일 11:00, 14:00 / 토·일·공휴일 11:00, 14:00, 16:30',
      venueShort: 'NOL 씨어터 합정 ABL생명홀',
      place: 'NOL 씨어터 합정 ABL생명홀 (서울 마포구 양화로 45, 메세나폴리스 2층 · 합정역 도보 약 5분)',
      ageShort: '전체 관람가',
      age: '전체 관람가',
      feeShort: 'R 35,900원',
      fee: 'R석 35,900원 (단일 등급, 296석)',
      run: '70분',
      book: 'NOL 티켓 · 네이버 예약 · 카카오톡 예약 · 1544-1555',
      desc: 'SNS에서 화제가 된 노부미의 그림책 《엄마가 유령이 되었어!》를 무대로 옮겼습니다. 교통사고로 세상을 떠나 유령이 된 엄마가 홀로 남은 아들을 걱정해 밤마다 집을 찾아오고, 그날 밤 아들이 엄마를 보게 되면서 벌어지는 일을 그립니다. 죽음과 이별이라는 주제를 아이의 눈높이에서 유쾌하게, 그러나 애틋하게 다룬 작품으로 한·일 양국에서 화제가 됐습니다. 300석이 채 되지 않는 소극장이라 아이가 무대와 눈을 맞추기 쉽고, 12월 24일 개막이라 크리스마스 연휴에 바로 볼 수 있습니다.',
      discount: 'ES 블프 할인 31,900원, ES 카카오톡 채널 친구 추가 시 29,900원 (둘 다 12월 9일~16일 예매분). 일곱 편 가운데 정가가 가장 낮습니다.',
      poster: 'assets/posters/winter-ghostmom.jpg',
      posterAlt: '가족뮤지컬 〈엄마가 유령이 되었어!〉 공식 포스터 — 노란 달을 배경으로 아들을 안고 있는 하얀 유령 엄마',
      posterCredit: '포스터 · ES생활문화 제공',
      links: [
        ['NOL 티켓 예매 페이지', 'https://nol.yanolja.com/ticket/products/26015755'],
        ['공연장 안내', 'https://noltheater-hapjeong.com/performance/view/236551']
      ]
    },
    {
      slug: 'frozen',
      title: '뮤지컬 〈겨울왕국〉 한국 초연',
      sub: '초등 고학년의 겨울',
      org: '샤롯데씨어터',
      dateShort: '2026.8.13~2027.3.1',
      period: '2026. 8. 13(목) ~ 2027. 3. 1(월) · 월 공연 없음',
      rounds: '화~목 19:30 / 금 14:30, 19:30 / 토 14:00, 19:00 / 일 15:00 · 12.25(금)·1.1(금)은 14:00·19:00 두 회',
      venueShort: '샤롯데씨어터',
      place: '샤롯데씨어터 (서울 송파구 올림픽로 240, 잠실)',
      ageShort: '8세 이상',
      age: '8세 이상 — 미취학 아동 입장 불가 (2027년 공연 기준 2020년 12월 31일 이전 출생)',
      feeShort: 'VIP 190,000 / R 160,000 / S 130,000 / A 90,000원',
      fee: 'VIP 190,000 / R 160,000 / S 130,000 / A 90,000원',
      run: '135분 (인터미션 20분 포함)',
      book: 'NOL 티켓 · 예스24 · 샤롯데씨어터 · 회차당 1인 4매',
      desc: '디즈니 애니메이션을 무대로 옮긴 한국 초연입니다. 엘사와 안나를 각각 세 배우가 번갈아 연기하고, 영화에서 익힌 노래를 무대에서 다시 만납니다. 2시간 15분으로 이 목록에서 가장 길어, 처음 극장에 가는 아이보다는 영화를 여러 번 본 초등학생에게 맞습니다. 관람 연령 확인을 위해 생년월일 증빙을 요구받을 수 있으니 건강보험증이나 학생증을 챙기세요. 공연 시작 뒤에는 지정된 시간 외 입장이 제한되고, 도중에 나가면 다시 들어갈 수 없습니다.',
      discount: 'NOL 카드 할인 10%(R석 144,000원, 12월 14일까지 예매), 3인 패키지 5%·4인 패키지 10%(2027년 1월 3일까지 예매), 송파지역 거주·근무자 10%(1인 2매), 디즈니 뮤지컬 재관람 10%, 장애인·국가유공자 30%.',
      poster: 'assets/posters/winter-frozen.jpg',
      posterAlt: '뮤지컬 〈겨울왕국〉 한국 초연 공식 포스터 — 얼음빛 광선이 퍼지는 배경에 한 팔을 든 엘사의 실루엣과 FROZEN 제목',
      posterCredit: '포스터 · 에스앤코(주) 제공',
      links: [
        ['NOL 티켓 예매 페이지', 'https://nol.yanolja.com/ticket/products/26007416'],
        ['공식 홈페이지', 'https://www.frozenthemusical.com/']
      ]
    }
  ];

  /* 전화번호가 줄바꿈으로 끊기지 않도록 감쌈니다 */
  function winterTel(s) {
    return String(s).replace(/(\d{2,4}-\d{3,4}-\d{4})/g, '<span class="nb">$1</span>');
  }

  function winterLinksHTML(e) {
    return '<p class="src">확인한 페이지 · ' + e.links.map(function (l) {
      return '<a href="' + l[1] + '" target="_blank" rel="noopener noreferrer">' + l[0] + '</a>';
    }).join(' · ') + '</p>';
  }

  /* 기사 상단 — 일곱 편 포스터 콜라주 갤러리 */
  function winterPosterCollageHTML() {
    var items = WINTER_SHOWS.map(function (e, idx) {
      return '<div class="poster-collage__item">' +
        (e.pick ? '<span class="poster-collage__tag">추천</span>' : '') +
        '<img src="' + e.poster + '" alt="' + e.posterAlt + '" width="' + (e.posterW || 750) + '" height="' + (e.posterH || 1000) + '" loading="lazy">' +
        '<span class="poster-collage__cap">' + (idx + 1) + '. ' + e.title.replace(/〈|〉/g, '') + '</span>' +
        '</div>';
    }).join('');
    return '<figure class="article__figure">' +
      '<div class="poster-collage">' +
      '<div class="poster-collage__grid">' + items + '</div>' +
      '</div>' +
      '<figcaption><span class="cap">겨울방학 어린이·가족 뮤지컬 일곱 편 포스터 — 12개월 아기상어부터 2시간 15분짜리 〈겨울왕국〉까지</span> <span class="credit">포스터 · 각 제작·주최 기관 제공</span></figcaption>' +
      '</figure>';
  }

  /* 개막일순 공연 일정 목록 */
  function winterScheduleListHTML() {
    var sorted = [
      { date: '공연 중 ~ 3. 1', title: '뮤지컬 〈겨울왕국〉 한국 초연', place: '샤롯데씨어터', age: '8세 이상 (초등생 추천)', note: '2시간 15분 · 인터미션 포함' },
      { date: '공연 중 ~ 3. 28', title: '〈아기상어 쿵짝쿵짝 뮤지컬 in 영등포〉', place: '영등포아트스퀘어', age: '12개월 이상', note: '이동형 참여 관람 · 60분 · 아이도 1인 1티켓' },
      { date: '12. 24 ~ 3. 1', title: '가족뮤지컬 〈엄마가 유령이 되었어!〉', place: 'NOL 씨어터 합정', age: '전체 관람가', note: '296석 소극장 · 정가 35,900원' },
      { date: '1. 6 ~ 2. 9', title: '어린이 가족 뮤지컬 〈나는 반딧불〉', place: '꿈의숲 아트센터', age: '24개월 이상', note: '그림책 원작 · 어워즈 노미네이트 기념 55%(31,500원)' },
      { date: '1. 8 ~ 3. 1', title: '뮤지컬 〈넘버블록스 시즌2〉', place: '국립중앙박물관 극장 용', age: '24개월 이상', note: '박물관 전시와 하루 코스' },
      { date: '1. 9 ~ 3. 1', title: '뮤지컬 〈사랑의 하츄핑: 고래보석의 전설〉', place: '올림픽공원 우리금융아트홀', age: '24개월 이상', note: '심해 모험 대형 세트' },
      { date: '1. 23 ~ 1. 24', pick: true, title: '뮤지컬 〈장수탕 선녀님〉', place: '강동아트센터 대극장 한강', age: '만 24개월 이상', note: '이틀 6회 한정 · 12.15(화) 14:00 티켓 오픈' }
    ];

    var rows = sorted.map(function (s) {
      return '<li class="schedule-list__item">' +
        '<span class="schedule-list__date">' + s.date + '</span>' +
        '<div class="schedule-list__main">' +
          '<div class="schedule-list__title">' + (s.pick ? '<span class="pick-badge">시선마루 추천</span> ' : '') + s.title + '</div>' +
          '<div class="schedule-list__meta">' + s.place + ' · ' + s.age + ' (' + s.note + ')</div>' +
        '</div>' +
        '</li>';
    }).join('');

    return '<ul class="schedule-list">' + rows + '</ul>';
  }

  /* 연령대별 한눈에 — 아이 나이로 먼저 고르는 네 갈래 */
  function winterAgeGuideHTML() {
    var bands = [
      ['12개월부터', '〈아기상어 쿵짝쿵짝 뮤지컬〉', '지정석 없이 함께 움직이는 60분. 12개월 미만은 입장할 수 없고, 12개월 이상은 아이도 1인 1티켓입니다.'],
      ['24개월부터', '하츄핑 · 나는 반딧불<br>넘버블록스 · 장수탕 선녀님', '아는 캐릭터로 시작해도, 그림책에서 온 이야기로 가도 좋은 나이. 60~75분입니다.'],
      ['전체 관람가', '〈엄마가 유령이 되었어!〉', '나이 제한이 없는 유일한 무대. 296석 소극장이라 아이가 무대와 눈을 맞춥니다.'],
      ['8세 이상', '〈겨울왕국〉 한국 초연', '2시간 15분을 앉아 있을 수 있고, 영화의 노래를 이미 아는 아이에게.']
    ];
    return '<div class="ageguide">' + bands.map(function (b) {
      return '<div class="ageguide__item">' +
        '<span class="ageguide__age">' + b[0] + '</span>' +
        '<span class="ageguide__works">' + b[1] + '</span>' +
        '<span class="ageguide__note">' + b[2] + '</span>' +
        '</div>';
    }).join('') + '</div>';
  }

  function winterTableHTML() {
    var rows = WINTER_SHOWS.map(function (e) {
      return '<tr><td data-label="공연">' +
        (e.pick ? '<span class="pick-badge">추천</span> ' : '') +
        '<strong>' + e.title + '</strong></td>' +
        '<td data-label="관람 연령">' + e.ageShort + '</td>' +
        '<td data-label="기간">' + e.dateShort.replace('~', '~<wbr>') + '</td>' +
        '<td data-label="장소">' + e.venueShort + '</td>' +
        '<td data-label="러닝타임">' + e.run.replace(/ \(.*\)$/, '') + '</td>' +
        '<td data-label="정가">' + e.feeShort + '</td></tr>';
    }).join('');
    return '<div class="table-wrap"><table class="tbl-winter">' +
      '<thead><tr><th scope="col">공연</th><th scope="col">관람 연령</th><th scope="col">기간</th><th scope="col">장소</th><th scope="col">러닝타임</th><th scope="col">정가</th></tr></thead>' +
      '<tbody>' + rows + '</tbody></table></div>';
  }

  function winterArticleBody() {
    var parts = [];

    /* 1. 날짜별로 공연 이름 나열 (상단 figureHTML의 포스터 콜라주 바로 아래에 이어짐) */
    parts.push('<h3>개막일순 공연 일정</h3>');
    parts.push(winterScheduleListHTML());

    /* 3. 본문 도입과 나이별 고르기 */
    parts.push('<p>겨울방학 석 달, 서울의 어린이 무대는 크게 둘로 갈립니다. 아이가 이미 아는 얼굴이 나오는 무대 — 아기상어, 하츄핑, 넘버블록스, 겨울왕국 — 와, 그림책에서 출발해 처음 만나는 이야기를 하는 무대 — 나는 반딧불, 장수탕 선녀님, 엄마가 유령이 되었어! — 입니다.</p>');

    parts.push('<p>앞의 넷은 아이가 처음 극장 문을 여는 날에 어울립니다. 노래를 따라 부를 수 있고, 무엇이 나올지 아이가 이미 알고 있어서 낯설지 않습니다. 뒤의 셋은 아이와 어른이 나란히 앉아 무언가를 나눠 갖고 싶은 날에 어울립니다. 이별, 상실, 다른 세계에서 온 손님 같은 이야기를 무섭지 않게 데리고 갑니다.</p>');

    parts.push('<p>일곱 편을 고르는 첫 기준은 값도 규모도 아니라 <strong>아이의 개월 수</strong>였습니다. 관람 연령이 12개월부터 8세까지 제각각이라, 좋은 공연을 고르기 전에 아이가 들어갈 수 있는 공연을 먼저 골라야 합니다. 연령 확인은 대개 개월 수나 출생연도 기준이라, 아이 생년월일로 한 번 더 계산해 보시길 권합니다.</p>');

    parts.push('<h3>이번 호 추천 — 〈장수탕 선녀님〉, 티켓이 12월 15일 오후 2시에 열립니다</h3>');

    parts.push('<p>일곱 편 가운데 시선마루가 먼저 권하는 무대는 백희나 작가의 그림책을 옮긴 뮤지컬 〈장수탕 선녀님〉입니다. 우리 지면이 계속 이야기해 온 “한 권의 책에서 시작하는 일”을 이번 겨울에는 무대에서 그대로 만날 수 있기 때문입니다.</p>');

    parts.push('<p>무대는 동네의 낡은 목욕탕 ‘장수탕’입니다. 냉탕에 나타난 선녀 할머니와 아이 덕지가 빚어 가는 이야기는, 익숙한 공간이 갑자기 상상의 장소로 바뀌는 순간을 아이에게 보여 줍니다. 목욕탕은 부모 세대에게는 지워진 기억이고, 아이에게는 한 번도 가 본 적 없는 낯선 세계입니다. 같은 자리에 앉은 두 세대가 서로 다른 것을 떠올리며 웃는 무대라, 세대교감이라는 말이 광고 문구로만 남지 않습니다.</p>');

    parts.push('<p>작품의 이력도 단단합니다. 2021년 초연 뒤 1년 만에 관객 10만 명을 넘겼고, 2024년 제8회 한국뮤지컬어워즈 아동가족뮤지컬상을 받았습니다. 원작자 백희나는 2020년 아동문학의 노벨상이라 불리는 아스트리드 린드그렌상을 받은 작가이고, 이 작품은 할리퀸크리에이션즈가 백희나의 책을 무대로 옮긴 두 번째 작품입니다(첫 작품이 〈알사탕〉). 연출은 홍승희, 대본 정준, 음악 조한나.</p>');

    parts.push('<p><strong>다만 알아 둘 것.</strong> 공연이 <strong>1월 23일과 24일 이틀, 하루 세 회(11시·14시·16시)</strong>뿐입니다. 티켓은 <strong>12월 15일(화) 오전 11시 강동문화재단 홈페이지 선예매(베스티클럽), 오후 2시 NOL 티켓 일반 예매</strong>로 열립니다. 지면을 보고 계획을 세우는 사이에 날짜가 사라질 수 있는 무대입니다.</p>');

    parts.push('<h3>아이 나이로 먼저 고르는 네 갈래</h3>');
    parts.push(winterAgeGuideHTML());
    parts.push(winterTableHTML());
    parts.push('<p>표의 러닝타임은 작품이 안내한 값입니다. 〈겨울왕국〉의 135분에는 인터미션 20분이 들어 있습니다. 세 시간을 앉아 있기 어려운 아이에게는 60분 안팎의 네 편(아기상어·반딧불·장수탕·엄마가 유령)이, 영화를 여러 번 본 초등학생에게는 135분의 겨울왕국이 맞습니다.</p>');

    /* 4. 밑에 상세내용 */
    parts.push('<h3>일곱 편 상세 안내</h3>');

    WINTER_SHOWS.forEach(function (e, i) {
      parts.push('<section class="evblock' + (e.pick ? ' evblock--pick' : '') + '">');
      parts.push('<h3>' + (i + 1) + '. ' + e.title + ' <span class="h3-sub">' + e.sub + '</span></h3>');
      parts.push('<div class="evblock__grid">');
      parts.push('<figure class="evblock__poster">' +
        '<img src="' + e.poster + '" alt="' + e.posterAlt + '" width="' + (e.posterW || 750) + '" height="' + (e.posterH || 1000) + '" loading="lazy">' +
        '<figcaption class="evblock__credit">' + e.posterCredit + '</figcaption>' +
        '</figure>');
      parts.push('<div class="evblock__info">');
      if (e.pick) parts.push('<span class="evblock__badge">시선마루 추천</span>');
      parts.push(stageSpecHTML([
        ['일정', e.period],
        ['회차', e.rounds],
        ['티켓 오픈', e.open],
        ['장소', e.place],
        ['관람 연령', e.age],
        ['요금', e.fee],
        ['러닝타임', e.run],
        ['관람 방식', e.mode],
        ['예매·문의', winterTel(e.book)]
      ]));
      parts.push('<p>' + e.desc + '</p>');
      parts.push('<p class="evblock__discount"><strong>지금 확인되는 할인</strong> — ' + e.discount + '</p>');
      if (e.tip) parts.push('<p class="note">' + e.tip + '</p>');
      parts.push(winterLinksHTML(e));
      parts.push('</div></div></section>');
    });

    parts.push('<h3>지금 확인되는 할인, 한 줄씩</h3>');

    parts.push('<ul>' +
      '<li><strong>아기상어</strong> — 31,000원 (2차 조기 예매, 평일 61%. 12.17~1.7 예매 + 2.3~3.1 회차). 영등포구민은 26,000원</li>' +
      '<li><strong>하츄핑</strong> — 38,500원 (평일 45%, R석). 재관람 50%는 12월 5일~3월 1일 예매분</li>' +
      '<li><strong>나는 반딧불</strong> — 31,500원 (한국뮤지컬어워즈 노미네이트 기념 전 좌석 55%, 한정 수량 소진 시까지). 유료 티켓 2매당 원작 그림책 《나는 반딧불》 1권 증정</li>' +
      '<li><strong>넘버블록스</strong> — 33,660원 (평일 49%, R석). 2027.1.7까지 예매 + 카톡 채널 추가</li>' +
      '<li><strong>장수탕 선녀님</strong> — 미공개. 12월 15일 예매가 열리면 확인</li>' +
      '<li><strong>엄마가 유령이 되었어!</strong> — 29,900원 (카톡 채널 친구 추가, 12.9~12.16 예매분)</li>' +
      '<li><strong>겨울왕국</strong> — 144,000원 (NOL 카드 10%, R석). 12.14까지 예매</li>' +
      '</ul>');

    parts.push('<p>할인은 대체로 <strong>중복 적용이 되지 않고, 증빙을 내지 않으면 정가 차액을 현장에서 내야 합니다.</strong> 아이 연령 확인 서류(건강보험증·주민등록등본)를 함께 챙기면 두 가지를 한 번에 해결할 수 있습니다.</p>');

    parts.push('<h3>예매 전에 확인할 것</h3>');

    parts.push('<ul>' +
      '<li><strong>연령 기준이 제각각입니다.</strong> 12개월 이상(아기상어), 24개월 이상(하츄핑·반딧불·넘버블록스·장수탕), 전체 관람가(엄마가 유령), 8세 이상·출생연도 기준(겨울왕국). 개월 수는 관람일 기준이라 생일이 지나지 않은 아이는 계산이 달라집니다. 〈아기상어〉는 12개월 미만이면 보호자와 함께여도 들어갈 수 없고, 12개월 이상은 아이도 1인 1티켓을 사야 합니다.</li>' +
      '<li><strong>월요일은 대부분 공연이 없습니다.</strong> 설 연휴 편성도 작품마다 다릅니다. 하츄핑·넘버블록스는 2월 7일을 설 당일로 적고, 나는 반딧불은 2월 5일과 설 당일을 휴연으로 적습니다. 연휴에 볼 생각이라면 예매처 달력에서 날짜를 직접 확인하세요.</li>' +
      '<li><strong>취소 수수료는 관람일 기준입니다.</strong> NOL 티켓 기준 10일 전까지 장당 4,000원(10% 이내), 9~7일 전 10%, 6~3일 전 20%, 2일 전부터 30%. 예매 당일 자정 전에는 수수료가 없습니다.</li>' +
      '<li><strong>온라인 예매 마감 시각이 다릅니다.</strong> NOL 기준 월~토 관람분은 전날 17시, 일요일 관람분은 전날 11시입니다. 겨울왕국은 관람 4시간 전, 엄마가 유령은 2시간 전, 아기상어는 3시간 전까지입니다.</li>' +
      '<li><strong>주차보다 대중교통.</strong> 극장 용(주말 1~2시간 대기), 샤롯데씨어터, 강동아트센터 모두 주차가 좁습니다.</li>' +
      '</ul>');

    parts.push('<p>겨울방학은 아이의 시간이 가장 길어지는 석 달입니다. 그 석 달에 한 번, 아이 손을 잡고 어두운 극장에 앉는 일을 권합니다. 무대 위에서 누군가 다른 삶을 살아 보는 것을 처음 본 아이는, 그날 밤 잠들기 전에 자기가 본 것을 오래 이야기합니다. 일곱 편 가운데 무엇을 고르든, 그 이야기가 아이 안에서 자라는 시간이 공연 시간보다 길 것입니다.</p>');

    /* 5. 회색 출처·확인 안내 박스는 본문 맨 밑으로 배치 */
    parts.push('<p class="note">이 기사는 2026년 12월 13일, 일곱 작품의 공식 예매처(NOL 티켓) 상품 페이지와 공연장·제작사 안내 페이지를 직접 열어 확인한 내용입니다. 2026년 12월 17일에는 〈아기상어 쿵짝쿵짝 뮤지컬 in 영등포〉를 더핑크퐁컴퍼니가 보내 온 자료(공식 보도자료·할인 안내)와 NOL 티켓·티켓링크 상품 페이지로 다시 대조해 할인·관람 연령 안내·크레딧을 고쳤습니다. 2026년 12월 18일에는 〈나는 반딧불〉의 주최·제작사인 뉴스1의 요청에 따라 포스터 출처를 ‘뉴스1 제공’으로, 문의처를 뉴스1 02-737-7026으로 고치고, 뉴스1이 보내 준 고해상도 포스터 원본으로 다시 저장해 실었습니다. 2026년 12월 24일에는 〈나는 반딧불〉이 제11회 한국뮤지컬어워즈 ‘어린이가족뮤지컬상’ 후보에 오른 것을 기념해 뉴스1이 보내 온 노미네이트 포스터로 교체하고, 전 좌석 55% 할인·원작 그림책 증정 이벤트를 반영했습니다. 요금은 할인 전 정가를 먼저 적고, 그 아래에 지금 확인되는 할인을 적었습니다. 잔여석과 매진 여부는 적지 않았습니다. 포스터는 각 작품의 공식 예매처 상품 페이지에서 받았고, 〈겨울왕국〉 포스터는 에스앤코(주)가, 〈장수탕 선녀님〉 포스터는 할리퀸크리에이션즈㈜가, 〈나는 반딧불〉 포스터는 뉴스1이 보내 준 원본을 웹에 맞게 다시 저장해 실었습니다. 이미지의 권리는 각 제작·주최 기관에 있습니다.</p>');

    parts.push('<p class="sign">— 정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수) · 2026. 12. 14. · 〈아기상어〉·〈겨울왕국〉 2026. 12. 17. 고침, 〈장수탕〉 포스터·출처 2026. 12. 17. 교체, 〈나는 반딧불〉 포스터·출처·문의처 2026. 12. 18. 고침, 〈나는 반딧불〉 노미네이트 포스터·할인·증정 2026. 12. 24. 고침</p>');

    return parts.join('');
  }

  /* ---------------------------------------------------------
     서울 지하철 1~9호선 문화공간 (창간특집)
     ※ 2026-12-13 각 기관 공식 누리집·서울시 공식 안내와 maps places로
       역명·출구·주소·휴관일·관람료를 확인한 값만 적었습니다.
       자료가 서로 다른 출구 번호는 비워 두고 역명과 방향만 적었습니다.
     --------------------------------------------------------- */
  var SUBWAY_LINES = [
    {
      no: '1',
      name: '1호선',
      color: '#0052A4',
      route: '서울역 · 시청 · 종로3가',
      intro: '서울역의 옛 역사에서 시작해 종로의 오래된 공원까지. 도심의 시간이 가장 촘촘하게 겹쳐 있는 구간입니다.',
      places: [
        {
          station: '서울역',
          lines: '1·4호선',
          exit: '2번 출구',
          walk: '도보 5분',
          name: '문화역서울284',
          desc: '1925년 지은 옛 서울역사. 기차가 떠난 자리에 전시와 공연이 들어왔고, 1층 홀의 천장 높이는 그대로입니다.',
          fee: '무료',
          closed: '월요일(공휴일이면 다음 날)',
          addr: '서울 중구 통일로 1',
          url: 'https://www.seoul284.org/cms/content/view/250',
          note: '전시·행사가 없는 날은 휴관'
        },
        {
          station: '시청역',
          lines: '1·2호선',
          exit: '5번 출구',
          walk: '',
          name: '서울도서관',
          desc: '옛 서울시청사가 도서관이 되었습니다. 1~2층 열람실은 누구나 무료로 들어가 앉을 수 있습니다.',
          fee: '무료',
          closed: '월요일·공휴일',
          addr: '서울 중구 세종대로 110',
          url: 'https://lib.seoul.go.kr/rwww/html/ko/map.jsp',
          note: '화~금 09:00~21:00 · 토·일 09:00~18:00'
        },
        {
          station: '시청역',
          lines: '1호선',
          exit: '1번 출구',
          walk: '도보 6분',
          name: '서울시립미술관 서소문본관',
          desc: '덕수궁 돌담길 건너편, 옛 대법원 자리. 상설전과 기획전을 한 동에서 봅니다.',
          fee: '무료 (특별전 유료)',
          closed: '월요일, 1월 1일',
          addr: '서울 중구 덕수궁길 61',
          url: 'https://sema.seoul.go.kr/kr/visit/seosomun',
          note: '금요일은 21:00까지'
        },
        {
          station: '종로3가역',
          lines: '1·3·5호선',
          exit: '1번 출구',
          walk: '도보 7분',
          name: '탑골공원',
          desc: '사적 제354호. 국보 원각사지 10층 석탑 곁에서 1919년 3월 1일의 함성이 처음 울렸습니다.',
          fee: '무료',
          closed: '연중무휴',
          addr: '서울 종로구 종로 99',
          url: 'https://parks.seoul.go.kr/park/detailView.do?key=2604070019&pIdx=60',
          note: '동절기 09:00~17:00'
        }
      ]
    },
    {
      no: '2',
      name: '2호선',
      color: '#00A84D',
      route: '뚝섬 · 동대문역사문화공원 · 홍대입구 · 을지로입구',
      intro: '서울을 한 바퀴 도는 순환선입니다. 숲과 디자인, 대학로 곁의 골목 문화가 한 줄에 고르게 놓여 있습니다.',
      places: [
        {
          station: '뚝섬역',
          lines: '2호선',
          exit: '8번 출구',
          walk: '537m',
          name: '서울숲',
          desc: '문화예술공원·체험학습원·생태숲·습지생태원 네 구역. 한강과 맞닿은 서울의 큰 마당입니다.',
          fee: '무료',
          closed: '연중무휴',
          addr: '서울 성동구 뚝섬로 273',
          url: 'https://seoulforest.or.kr/info/park-info',
          note: '24시간 · 일부 시설은 월요일 휴관'
        },
        {
          station: '동대문역사문화공원역',
          lines: '2·4·5호선',
          exit: '1번 출구',
          walk: '37m',
          name: '동대문디자인플라자(DDP)',
          desc: '자하 하디드가 그린 은빛 곡면. 건물 자체가 전시장이고, 밤이면 외벽이 스크린이 됩니다.',
          fee: '무료 (전시별 유료)',
          closed: '1월 1일·설·추석 당일',
          addr: '서울 중구 을지로 281',
          url: 'http://www.ddp.or.kr',
          note: '10:00~20:00'
        },
        {
          station: '홍대입구역',
          lines: '2호선',
          exit: '9번 출구',
          walk: '',
          name: 'KT&G 상상마당 홍대',
          desc: '갤러리·시네마·라이브홀이 한 건물에 쌓여 있습니다. 신진 작가의 전시는 대개 값 없이 열립니다.',
          fee: '전시·영화·공연별 요금',
          closed: '갤러리 월요일 휴관',
          addr: '서울 마포구 어울마당로 65',
          url: 'https://www.sangsangmadang.com/main/HD',
          note: '건물 11:00~21:00'
        },
        {
          station: '을지로입구역',
          lines: '2호선',
          exit: '7번 출구',
          walk: '롯데백화점 방향',
          name: '한국은행 화폐박물관',
          desc: '한국은행 본점 안의 박물관. 옛 화폐와 경제사 자료가 조용히 쌓여 있습니다.',
          fee: '무료',
          closed: '월요일, 설·추석 연휴, 12월 29일~1월 2일',
          addr: '서울 중구 남대문로 39',
          url: 'https://www.bok.or.kr/museum/main/contents.do?menuNo=700112',
          note: '화~일 10:00~17:00'
        }
      ]
    },
    {
      no: '3',
      name: '3호선',
      color: '#EF7C1C',
      route: '안국 · 경복궁 · 남부터미널 · 독립문',
      intro: '궁궐 담장을 따라 걷다가 강남의 극장에 닿는 선입니다. 미술관과 박물관이 앞뒤로 마주 서 있습니다.',
      places: [
        {
          station: '안국역',
          lines: '3호선',
          exit: '1번 출구',
          walk: '광화문 방향',
          name: '국립현대미술관 서울',
          desc: '경복궁 옆 옛 국군기무사령부 자리. 다른 국립관과 달리 월요일에도 문을 엽니다.',
          fee: '전시별 개별권 / 통합권 10,000원',
          closed: '1월 1일·설·추석 당일',
          addr: '서울 종로구 삼청로 30',
          url: 'https://mmca.go.kr/visitingInfo/seoulInfo.do',
          note: '수·토 18:00~21:00 무료'
        },
        {
          station: '안국역·경복궁역',
          lines: '3호선',
          exit: '안국 1번 / 경복궁 5번 출구',
          walk: '도보 14~15분',
          name: '국립민속박물관',
          desc: '경복궁 안, 겨울 한복 소매 끝까지 살피는 전시. 상설전은 값 없이 열려 있습니다.',
          fee: '무료 (경복궁 관람은 유료)',
          closed: '1월 1일·설·추석 당일',
          addr: '서울 종로구 삼청로 37',
          url: 'https://www.nfm.go.kr/home/subIndex/1239.do',
          note: '동절기 09:00~17:00'
        },
        {
          station: '남부터미널역',
          lines: '3호선',
          exit: '5번 출구',
          walk: '도보 5~10분',
          name: '예술의전당',
          desc: '오페라하우스·음악당·한가람미술관이 한 언덕에 모여 있습니다. 겨울밤의 연말 공연이 이 자리에서 열립니다.',
          fee: '공연·전시별 유료',
          closed: '공연 일정에 따름',
          addr: '서울 서초구 남부순환로 2406',
          url: 'https://app.sac.or.kr/my/cs/directions',
          note: '마을버스 서초22번 두 정거장'
        },
        {
          station: '독립문역',
          lines: '3호선',
          exit: '5번 출구',
          walk: '독립공원 방향',
          name: '서대문형무소역사관',
          desc: '일제강점기의 감옥이 그대로 남았습니다. 돌벽보다 오래 남은 것은 그 안에 갇혔던 사람들의 이름입니다.',
          fee: '성인 3,000원 / 청소년·군인 1,500원 / 어린이 1,000원',
          closed: '월요일(공휴일이면 다음 날), 1월 1일·설·추석',
          addr: '서울 서대문구 통일로 251',
          url: 'https://sphh.sscmc.or.kr/',
          note: '동절기 09:30~17:00'
        }
      ]
    },
    {
      no: '4',
      name: '4호선',
      color: '#00A5DE',
      route: '혜화 · 충무로 · 이촌 · 삼각지',
      intro: '대학로의 극장과 용산의 박물관, 두 개의 다른 서울을 한 줄로 잇습니다.',
      places: [
        {
          station: '혜화역',
          lines: '4호선',
          exit: '2번 출구',
          walk: '100m',
          name: '아르코예술극장',
          desc: '1981년 개관한 대학로의 오래된 극장. 마로니에공원을 등지고 서 있습니다.',
          fee: '공연별 유료',
          closed: '공연 일정에 따름',
          addr: '서울 종로구 대학로8길 7',
          url: 'https://theater.arko.or.kr/theaterguide/location/arko',
          note: '대극장·소극장·스튜디오 다락'
        },
        {
          station: '이촌역',
          lines: '4호선·경의중앙선',
          exit: '2번 출구',
          walk: '도보 10분',
          name: '국립중앙박물관',
          desc: '이촌역 2번 출구의 ‘박물관 나들길’ 지하 통로가 거울못 앞으로 이어집니다. 상설전시는 값이 없습니다.',
          fee: '상설전시 무료 (특별전 유료)',
          closed: '1월 1일·설·추석 당일',
          addr: '서울 용산구 서빙고로 137',
          url: 'https://www.museum.go.kr/MUSEUM/contents/M0101000000.do?menuId=facilities',
          note: '12월 7일 상설전시관 휴실'
        },
        {
          station: '충무로역',
          lines: '3·4호선',
          exit: '4번 출구',
          walk: '',
          name: '남산골한옥마을',
          desc: '도심 한가운데 옮겨 온 한옥 다섯 채와 전통정원. 겨울 저녁에도 정원은 닫지 않습니다.',
          fee: '무료',
          closed: '월요일(공휴일이면 개관)',
          addr: '서울 중구 퇴계로34길 28',
          url: 'https://hanokmaeul.co.kr/guide',
          note: '전통가옥 동절기 09:00~20:00'
        },
        {
          station: '삼각지역',
          lines: '4·6호선',
          exit: '',
          walk: '이태원로 방향',
          name: '전쟁기념관',
          desc: '전쟁의 기록을 모은 자리. 야외 전시장의 항공기와 탱크는 공원처럼 열려 있습니다.',
          fee: '무료',
          closed: '월요일(연휴 다음 날), 1월 1일·설·추석 당일',
          addr: '서울 용산구 이태원로 29',
          url: 'https://www.warmemo.or.kr:8443/Home/H10000/H10100/html',
          note: '09:30~17:40 (입장 17:00)'
        }
      ]
    },
    {
      no: '5',
      name: '5호선',
      color: '#996CAC',
      route: '서대문 · 광화문 · 고덕',
      intro: '광화문에서 강동까지, 강을 따라 동쪽으로 길게 뻗은 선입니다. 도심의 박물관과 동쪽 끝의 극장이 한 줄에 있습니다.',
      places: [
        {
          station: '서대문역',
          lines: '5호선',
          exit: '4번 출구',
          walk: '도보 9분(640m)',
          name: '서울역사박물관',
          desc: '경희궁 담장 아래, 조선의 도읍부터 오늘의 서울까지를 한 동에 담은 도시사 박물관. 3층 상설전시장은 값이 없습니다.',
          fee: '무료',
          closed: '월요일(공휴일이면 개관), 1월 1일',
          addr: '서울 종로구 새문안로 55',
          url: 'https://museum.seoul.go.kr/www/guide/vis/infomation.jsp',
          note: '화~일 09:00~18:00(입장 17:30) · 광화문역 7번 출구 460m'
        },
        {
          station: '광화문역',
          lines: '5호선',
          exit: '1·8번 출구',
          walk: '200m',
          name: '세종문화회관',
          desc: '광화문광장과 지하로 이어지는 대극장. 연말이면 서울시뮤지컬단과 발레가 이 무대에 오릅니다.',
          fee: '공연별 유료',
          closed: '공연 일정에 따름',
          addr: '서울 종로구 세종대로 175',
          url: 'http://version.sejongpac.or.kr/v2/customer/direction.do',
          note: '7번 출구 300m'
        },
        {
          station: '광화문역',
          lines: '5호선',
          exit: '2번 출구',
          walk: '250m',
          name: '대한민국역사박물관',
          desc: '해방 이후 오늘까지의 시간을 층별로 쌓았습니다. 8~9층 전망 쉼터에서는 광화문이 한눈에 들어옵니다.',
          fee: '무료',
          closed: '1월 1일·설·추석 당일',
          addr: '서울 종로구 세종대로 198',
          url: 'https://www.much.go.kr/MUCH/contents/M01020100000.do',
          note: '수·토 21:00까지'
        },
        {
          station: '고덕역',
          lines: '5호선',
          exit: '4번 출구',
          walk: '도보 7분',
          name: '강동아트센터',
          desc: '대극장 한강(850석)과 소극장 드림. 서울 동쪽 끝에서 열리는 공연이 이 자리에서 시작됩니다.',
          fee: '공연별 유료',
          closed: '공연 일정에 따름',
          addr: '서울 강동구 동남로 870',
          url: 'https://gdfac.or.kr/',
          note: '강동경희대병원 옆'
        }
      ]
    },
    {
      no: '6',
      name: '6호선',
      color: '#CD7C2F',
      route: '한강진 · 월드컵경기장 · 효창공원앞',
      intro: '한남동 언덕의 미술관에서 마포의 옛 탱크까지, 서울의 옆구리를 지나는 선입니다.',
      places: [
        {
          station: '한강진역',
          lines: '6호선',
          exit: '1번 출구',
          walk: '도보 5분',
          name: '리움미술관',
          desc: '언덕 위에 세 개의 건물이 나란히. 고미술 상설전은 값 없이 열려 있고, 기획전은 예약하고 갑니다.',
          fee: '고미술 상설전 무료 / 기획전 유료',
          closed: '월요일, 1월 1일·설·추석 당일',
          addr: '서울 용산구 이태원로55길 60-16',
          url: 'http://www.leeumhoam.org/leeum/info/visit',
          note: '12월 기획전 성인 18,000원'
        },
        {
          station: '월드컵경기장역',
          lines: '6호선',
          exit: '2·3번 출구',
          walk: '도보 10분',
          name: '문화비축기지',
          desc: '석유를 넣어 두던 탱크 다섯 기가 공연장과 전시장이 되었습니다. 야외공원은 밤에도 열려 있습니다.',
          fee: '무료',
          closed: '야외 연중무휴 · 탱크 내부 월요일',
          addr: '서울 마포구 증산로 87',
          url: 'https://parks.seoul.go.kr/content.do?key=2604300014',
          note: '탱크 내부는 유료 프로그램 운영 시 출입'
        },
        {
          station: '효창공원앞역',
          lines: '6호선·경의중앙선',
          exit: '1번 출구',
          walk: '872m',
          name: '백범김구기념관',
          desc: '효창공원 안, 김구 선생 묘소와 나란히 선 기념관. 서른 해의 기록이 연표 하나로 이어집니다.',
          fee: '무료',
          closed: '월요일, 1월 1일·5월 1일·설·추석',
          addr: '서울 용산구 임정로 26',
          url: 'https://www.kimkoomuseum.org/main/',
          note: '동절기 10:00~17:00'
        }
      ]
    },
    {
      no: '7',
      name: '7호선',
      color: '#747F00',
      route: '하계 · 어린이대공원 · 건대입구',
      intro: '노원의 미술관과 건대의 컨테이너. 서울 동북권의 생활 문화가 역마다 줄지어 있습니다.',
      places: [
        {
          station: '하계역·중계역',
          lines: '7호선',
          exit: '하계 1번 / 중계 3번 출구',
          walk: '도보 5분',
          name: '서울시립 북서울미술관',
          desc: '등나무공원 안의 낮은 미술관. 상설전과 대부분의 기획전이 값 없이 열립니다.',
          fee: '무료 (특별전 유료)',
          closed: '월요일, 1월 1일',
          addr: '서울 노원구 동일로 1238',
          url: 'https://sema.seoul.go.kr/kr/visit/bukseoul',
          note: '금요일은 21:00까지'
        },
        {
          station: '어린이대공원역',
          lines: '7호선',
          exit: '1번 출구',
          walk: '106m',
          name: '서울어린이대공원',
          desc: '문을 나서면 바로 정문. 입장이 없고, 동물원은 열 시에 문을 엽니다.',
          fee: '무료',
          closed: '연중무휴',
          addr: '서울 광진구 능동로 216',
          url: 'https://sisul.or.kr/open_content/childrenpark/introduce/use.jsp',
          note: '05:00~22:00 · 동물원 10:00~17:00'
        },
        {
          station: '건대입구역',
          lines: '2·7호선',
          exit: '6번 출구',
          walk: '196m',
          name: '커먼그라운드',
          desc: '컨테이너 200개를 쌓아 올린 복합문화공간. 광장에서 주말마다 마켓과 공연이 열립니다.',
          fee: '무료 입장',
          closed: '연중무휴(매장별 상이)',
          addr: '서울 광진구 아차산로 200',
          url: 'https://www.common-ground.co.kr/',
          note: '11:00~22:00'
        }
      ]
    },
    {
      no: '8',
      name: '8호선',
      color: '#E6186C',
      route: '몽촌토성 · 암사',
      intro: '몽촌토성과 암사. 백제의 시간이 역 이름에 남아 있는 선입니다.',
      places: [
        {
          station: '몽촌토성역',
          lines: '8호선',
          exit: '1번 출구',
          walk: '남2문 방향 650m',
          name: '한성백제박물관',
          desc: '몽촌토성이 내려다보이는 자리. 2,000년 전 한성의 도시를 층층이 복원해 두었습니다.',
          fee: '상설전시 무료 (특별전 유료)',
          closed: '월요일(공휴일이면 개관), 1월 1일',
          addr: '서울 송파구 위례성대로 71',
          url: 'https://baekjemuseum.seoul.go.kr/contents.jsp?mpid=SBM0101000000',
          note: '상설전시실 12월 22일 재개관 예정'
        },
        {
          station: '몽촌토성역·한성백제역',
          lines: '8호선 / 9호선',
          exit: '몽촌토성 1번 / 한성백제 2번 출구',
          walk: '200m / 지하 연결',
          name: '소마미술관',
          desc: '올림픽공원 조각공원 안. 1관은 지상, 2관은 지하철과 지하로 바로 이어집니다.',
          fee: '1관 성인 5,000원 / 청소년 4,000원 / 어린이 3,000원',
          closed: '월요일, 1월 1일·설·추석 당일',
          addr: '서울 송파구 올림픽로 424',
          url: 'https://soma.kspo.or.kr/ucms/contents/600013',
          note: '10:00~18:00 (입장 17:00)'
        },
        {
          station: '암사역',
          lines: '8호선',
          exit: '4번 출구',
          walk: '도보 15분 (1번 출구 마을버스 02번)',
          name: '서울암사동유적',
          desc: '신석기 사람들이 살던 움집이 그 자리에 복원되어 있습니다. 빗살무늬토기의 곡선을 눈으로 확인하는 자리.',
          fee: '어른 500원 / 어린이 300원',
          closed: '월요일(공휴일이면 다음 평일), 1월 1일',
          addr: '서울 강동구 올림픽로 875',
          url: 'https://sunsa.gangdong.go.kr/site/main/content/viewing_guide',
          note: '09:30~18:00'
        }
      ]
    },
    {
      no: '9',
      name: '9호선',
      color: '#BDB092',
      route: '선유도 · 노들 · 봉은사',
      intro: '한강을 따라 서에서 동으로. 강 위의 섬과 강변의 공원이 역마다 이어집니다.',
      places: [
        {
          station: '선유도역',
          lines: '9호선',
          exit: '2번 출구',
          walk: '782m',
          name: '선유도공원',
          desc: '옛 정수장 건물을 그대로 살린 환경재생 공원. 양화대교 중간에서 한강을 가장 가까이 봅니다.',
          fee: '무료',
          closed: '공원 연중무휴(이야기관 월요일)',
          addr: '서울 영등포구 선유로 343',
          url: 'https://parks.seoul.go.kr/content.do?key=2604300019',
          note: '06:00~24:00'
        },
        {
          station: '노들역',
          lines: '9호선',
          exit: '2번 출구',
          walk: '한강대교 방면 600~700m',
          name: '노들섬',
          desc: '한강 한가운데의 섬. 라이브하우스와 갤러리, 서가가 모여 있고 야외 광장은 밤에도 열려 있습니다.',
          fee: '무료 (공연·프로그램 별도)',
          closed: '월요일, 1월 1일·설·추석(야외는 24시간)',
          addr: '서울 용산구 양녕로 445',
          url: 'https://nodeul.org/guide/',
          note: '동절기 화~일 10:00~20:00'
        },
        {
          station: '봉은사역',
          lines: '9호선',
          exit: '7번 출구',
          walk: '328m',
          name: '별마당도서관',
          desc: '13m 서가와 7만 권. 값도 예약도 없이 코엑스몰 한가운데 앉아 책을 펼 수 있습니다.',
          fee: '무료 (관내 열람)',
          closed: '연중무휴(몰 영업일 기준)',
          addr: '서울 강남구 영동대로 513',
          url: 'https://www.starfield.co.kr/coexmall/starfieldLibrary/library.do',
          note: '10:30~22:00'
        }
      ]
    }
  ];

  /* 노선 색 위에 올릴 글자색 — 밝은 색(9호선 등)은 먹색, 어두운 색은 흰색 */
  function lineInk(hex) {
    var r = parseInt(hex.slice(1, 3), 16);
    var g = parseInt(hex.slice(3, 5), 16);
    var b = parseInt(hex.slice(5, 7), 16);
    var y = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return y > 0.62 ? '#16130f' : '#ffffff';
  }

  function subwayJumpHTML() {
    return '<nav class="linejump" aria-label="노선별로 바로 가기">' +
      '<p class="linejump__lead">집 앞 노선을 누르면 그 줄로 바로 갑니다</p>' +
      '<ul class="linejump__list">' +
      SUBWAY_LINES.map(function (l) {
        return '<li><button class="linejump__btn" type="button" data-subway-jump="' + l.no + '"' +
          ' aria-controls="subway-line-' + l.no + '" style="--lc:' + l.color + ';--lct:' + lineInk(l.color) + '">' +
          '<span class="linejump__no" aria-hidden="true">' + l.no + '</span>' +
          '<span class="linejump__name">' + l.name + '</span>' +
          '</button></li>';
      }).join('') +
      '</ul></nav>';
  }

  function subwayPlaceHTML(p) {
    var exitText = p.exit ? p.exit + (p.walk ? ' · ' + p.walk : '') : p.walk;
    return '<li class="stopcard">' +
      '<p class="stopcard__station"><span class="stopcard__dot" aria-hidden="true"></span>' +
        '<span class="stopcard__stop">' + p.station + '</span>' +
        (p.lines ? ' <span class="stopcard__lines">' + p.lines + '</span>' : '') +
        (exitText ? ' <span class="stopcard__exit">' + exitText + '</span>' : '') +
      '</p>' +
      '<h4 class="stopcard__name">' + p.name + '</h4>' +
      '<p class="stopcard__desc">' + p.desc + '</p>' +
      '<dl class="stopcard__spec">' +
        '<div><dt>관람료</dt><dd>' + p.fee + '</dd></div>' +
        '<div><dt>휴관</dt><dd>' + p.closed + '</dd></div>' +
        (p.note ? '<div><dt>참고</dt><dd>' + p.note + '</dd></div>' : '') +
      '</dl>' +
      '<p class="stopcard__foot">' +
        '<span class="stopcard__addr">' + p.addr + '</span>' +
        '<a class="stopcard__link" href="' + p.url + '" target="_blank" rel="noopener noreferrer">공식 홈페이지 ↗</a>' +
      '</p>' +
      '</li>';
  }

  function subwayLineHTML(l) {
    return '<section class="subline" id="subway-line-' + l.no + '" aria-labelledby="subway-h-' + l.no + '" style="--lc:' + l.color + ';--lct:' + lineInk(l.color) + '">' +
      '<div class="subline__band">' +
        '<span class="subline__no">' + l.no + '</span>' +
        '<div class="subline__head">' +
          '<h3 class="subline__title" id="subway-h-' + l.no + '">' + l.name +
            '<span class="subline__route">' + l.route + '</span></h3>' +
          '<p class="subline__intro">' + l.intro + '</p>' +
        '</div>' +
        '<button class="subline__top" type="button" data-subway-top="1">맨 위로</button>' +
      '</div>' +
      '<ul class="stoplist">' + l.places.map(subwayPlaceHTML).join('') + '</ul>' +
      '</section>';
  }

  /* 지하철 문화공간 지도 — 상설 지도 바로 열기 안내 */
  function subwayMapCTA() {
    return [
      '<aside class="mapcta">',
      '<div class="mapcta__text">',
      '<p class="mapcta__kicker">상설 코너 · 지도</p>',
      '<p class="mapcta__title">서른두 곳을 한 장의 지도 위에서</p>',
      '<p class="mapcta__desc">노선 색을 따라 점을 누르면 관람 정보와 가는 길이 열립니다. 로그인 없이 바로 보실 수 있습니다.</p>',
      '</div>',
      '<a class="btn btn--primary mapcta__btn" href="' + mapHref('subway-map/') + '">서울 지하철 1~9호선 문화공간 지도 바로 보기 ↗</a>',
      '</aside>'
    ].join('');
  }

  function subwayArticleBody() {
    var parts = [];

    parts.push('<p>서울에서 문화공간을 찾아 나설 때 가장 먼저 정하는 것은 무엇을 볼지가 아니라 어느 선을 탈지입니다. 지하철 한 장이면 궁궐 옆 미술관에도, 강 건너 섬에도, 동네 도서관에도 닿습니다. 시선마루는 창간호 특집으로 1호선부터 9호선까지 노선마다 세 곳에서 네 곳, 모두 서른두 곳의 문화공간을 골랐습니다.</p>');

    parts.push('<p>고르는 기준은 하나였습니다. <strong>지하철역에서 걸어갈 수 있고, 문을 여는 날과 값이 분명한 곳.</strong> 그래서 모든 카드에는 역과 출구, 도보 거리, 주소, 관람료, 휴관일을 함께 적었습니다. 값이 없는 곳은 ‘무료’라고 적었고, 공연장처럼 값이 공연마다 달라지는 곳은 ‘공연별 유료’라고 밝혔습니다. 확인한 날은 2026년 12월 13일, 각 기관의 공식 안내와 서울시 안내입니다. 자료마다 출구 번호가 달라 확정할 수 없는 곳은 번호를 비우고 역명과 방향만 적었습니다. 추측으로 채운 숫자는 이 지면에 하나도 없습니다.</p>');

    parts.push(subwayMapCTA());

    parts.push(subwayJumpHTML());

    parts.push(SUBWAY_LINES.map(subwayLineHTML).join(''));

    parts.push('<h3>한 줄로 다시 정리하면</h3>');
    parts.push('<p>값 없이 하루를 채우고 싶다면 1호선 서울도서관에서 시작해 시청역 곁의 미술관을 지나 종로3가의 탑골공원까지 걷는 길이 가장 짧습니다. 아이 손을 잡았다면 7호선 어린이대공원역에서 내려 공원을 한 바퀴 돌고, 8호선 몽촌토성역으로 옮겨 한성백제박물관과 소마미술관을 보는 하루가 좋습니다. 겨울 저녁에 무대가 보고 싶다면 3호선 남부터미널역의 예술의전당, 5호선 광화문역의 세종문화회관, 5호선 고덕역의 강동아트센터가 각각 다른 동네의 불을 켭니다.</p>');

    parts.push('<p>지하철은 목적지에 닿는 수단이지만, 가끔은 그 자체로 서울을 읽는 방법이 됩니다. 같은 선을 타고 앉아 있으면 강남과 노원이, 종로와 마포가 한 줄로 이어집니다. 이번 겨울, 집 앞 역에서 한 정거장만 더 가 보시길 권합니다. 문을 여는 시간과 값은 위에 적었고, 나머지는 그 자리에서 만나게 될 것입니다.</p>');

    parts.push(subwayMapCTA());

    parts.push('<p class="note">이 특집은 노선 순서대로 실었습니다. 각 노선의 첫 카드가 그 선에서 가장 먼저 만나는 자리이고, 마지막 카드가 선의 끝자락입니다. 카드 오른쪽 아래 <strong>공식 홈페이지 ↗</strong>를 누르면 그 기관의 관람안내 페이지로 갑니다. 12월 14일 이후 일정이 바뀌는 곳은 카드의 ‘참고’에 그 사실을 적었습니다. 관람 정보와 값은 2026년 12월 13일 각 기관 공식 누리집과 서울시 안내로 확인했고, 서른두 곳의 공식 홈페이지 주소는 2026년 12월 14일에 모두 다시 접속해 확인했습니다. 지도에서 바로 보실 수 있습니다.</p>');

    parts.push('<p class="sign">— 정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수) · 2026. 12. 14.</p>');

    return parts.join('');
  }

  /* ---------------------------------------------------------
     특집 · 서울 실내 체험관 다섯 곳
     ※ 2026년 12월 14일, 다섯 기관의 공식 누리집(관람안내·예약안내·
       오시는길)을 직접 열어 확인한 값만 실었습니다.
     --------------------------------------------------------- */
  var KIDS_ROOMS = [
    {
      name: '서울상상나라',
      sub: '광진 · 어린이대공원 안 · 36개월부터 열 살까지',
      photo: 'assets/kids/seoul-childrens-museum.jpg',
      photoAlt: '서울상상나라 전시장에서 물놀이 벽 Splish Splash에 손을 대고 들여다보는 아이',
      photoW: 686,
      photoH: 386,
      photoCap: '서울상상나라 전시장. 아이가 물놀이 벽에 손을 대고 안쪽을 들여다본다.',
      photoCredit: '사진 · 서울상상나라',
      lead: '<p>어린이대공원 정문 옆, 나지막한 건물 안에 서울상상나라가 있습니다. 36개월부터 열 살까지 아이를 기준으로 지은 복합문화공간입니다. 1층 상설전시는 「매일의 다정함」, 지하 1층 기획전시는 「통-하다」입니다.</p>' +
        '<p>전시 이름처럼 이곳은 크게 말을 걸지 않습니다. 물과 빛, 소리처럼 아이가 본능적으로 손을 대는 것들이 놓여 있고, 아이 키에 맞춘 체험물 앞에서 아이가 먼저 멈춰 섭니다. 전시장 곳곳에 앉아 쉴 자리가 있고, 3층에는 가족이 음식을 먹을 수 있는 쉼터가 따로 있습니다.</p>',
      spec: [
        ['주소', '서울특별시 광진구 능동로 216 (어린이대공원 내) · 02-6450-9500'],
        ['찾아가는 길', '7호선 어린이대공원역 1번 출구 도보 5분, 5·7호선 군자역 6번 출구 도보 10분. 자가용은 내비게이션에 ‘어린이대공원 정문 주차장’을 찍으면 됩니다. 주말에는 주차장 진입 대기가 길어 대중교통이 낫습니다.'],
        ['운영', '10:00~18:00 (입장 마감 17:00). 매주 월요일, 1월 1일, 설·추석 연휴, 보수 기간 휴관'],
        ['요금', '36개월 이상 어린이·성인 4,000원, 단체(20명 이상) 3,000원. 36개월 미만, 한부모가족, 다둥이카드 소지자(서울시 거주), 기초생활수급자, 장애인과 동반 1인, 만 65세 이상은 무료(증빙 지참)'],
        ['예약', '온라인 사전예약은 관람일 2주 전 0시부터 입장 30분 전까지. 개인은 한 번에 7명씩 두 번까지, 최대 14명. 현장에서도 표를 팔지만 사전예약자가 먼저 들어가므로 주말에는 당일 입장이 마감되는 일이 흔합니다'],
        ['아이와 갈 때', '유아차 대여는 하지 않고 가져온 유아차는 1층 매표소 뒤에 두고 들어갑니다. 전시장 안에는 웨건·자전거·킥보드·푸시카를 들고 들어갈 수 없습니다. 36개월 미만은 아이 2명당 보호자 1명이 함께해야 하고, 10세 이하 아이는 보호자와 동행해야 합니다. 뜨거운 물을 제공하지 않아 컵라면·커피는 두고 가야 합니다']
      ],
      src: [
        { u: 'https://seoulchildrensmuseum.org/reservation/viewAdmission.do', t: '입장·요금 안내' },
        { u: 'https://www.seoulchildrensmuseum.org/reservation/faq.do', t: '자주하는 질문' },
        { u: 'https://seoulchildrensmuseum.org/reservation/viewLocation.do', t: '오시는 길' }
      ]
    },
    {
      name: '국립중앙박물관 어린이박물관',
      sub: '용산 · 이촌역 · 유물을 보는 눈을 손에 쥐여 주는 곳',
      photo: 'assets/kids/nmk-childrens-museum.jpg',
      photoAlt: '국립중앙박물관 어린이박물관 상설전시 새롭게 관찰해요의 크게 보는 눈 자리',
      photoW: 940,
      photoH: 529,
      photoCap: '상설전시 ‘새롭게 관찰해요’의 ‘크게 보는 눈’ 자리. 돋보기로 작은 것을 크게 보는 방이다.',
      photoCredit: '사진 · 국립중앙박물관 어린이박물관',
      lead: '<p>용산 국립중앙박물관 서관 1층, 어린이박물관은 하루에 다섯 번만 문을 엽니다. 9시 30분, 11시, 1시, 2시 30분, 4시. 회차마다 80분, 280명입니다. 값은 없습니다. 대신 예약이 없으면 들어갈 수 없습니다. 현장에서 표를 팔지 않습니다.</p>' +
        '<p>전시는 ‘새롭게 관찰해요’, ‘다르게 생각해요’, ‘마음을 이어요’ 세 갈래로 이어집니다. 유물을 유리장 안에 세워 두는 대신, 유물을 보는 눈을 아이 손에 쥐여 줍니다. 돋보기로 작은 것을 크게 보고, 문헌 유산을 엑스레이로 들여다보고, 같은 물건을 다르게 생각해 봅니다. 박물관에 처음 가는 아이에게 권할 만한 곳입니다. 같은 건물의 본관 상설전시가 무료이므로, 어린이박물관 회차를 잡고 본관까지 반나절로 묶는 일정이 자연스럽습니다.</p>',
      spec: [
        ['주소', '서울특별시 용산구 서빙고로 137 · 02-2077-9647'],
        ['찾아가는 길', '4호선·경의중앙선 이촌역 2번 출구 방향 ‘박물관 나들길’ 지하보도로 도보 10분. 나들길은 07:00~23:00에 열립니다(휴관일에는 열지 않음). 400·502번 버스는 국립중앙박물관 정류장에 섭니다'],
        ['운영', '09:30~17:20, 하루 5회 — 1회 09:30~10:50 / 2회 11:00~12:20 / 3회 13:00~14:20 / 4회 14:30~15:50 / 5회 16:00~17:20. 회차당 280명'],
        ['휴관', '1월 1일, 설날(2026년 2월 17일)·추석(9월 25일) 당일. 매년 3·6·9·12월 첫째 월요일은 정기휴실이며, 2026년 12월은 12월 7일(월)이었습니다'],
        ['요금', '무료'],
        ['예약', '관람일 14일 전 0시부터. 1회 5매까지, 1인 1일 1회만. 해당 회차가 시작되고 50분이 지나면 그 회차 예약은 닫힙니다. 2026년 12월 15일 관람분부터 미입장 예약의 자동 취소가 회차 시작 30분에서 20분으로 앞당겨집니다'],
        ['아이와 갈 때', '36개월 미만 아이도 예약해야 합니다. 어린이를 동반하지 않은 성인, 보호자를 동반하지 않은 아이는 들어갈 수 없습니다. 예약을 취소하지 않고 나타나지 않으면 60일 동안 어린이박물관 관람이 제한됩니다. 주차는 지하 1층 관람객용 522대, 기본 60분 1,000원에 이후 10분당 500원(하루 최대 30,000원), 세 자녀 이상 다자녀 가정은 50% 할인']
      ],
      src: [
        { u: 'https://www.museum.go.kr/CHILD/main/index.do', t: '어린이박물관 누리집' },
        { u: 'https://vcm.museum.go.kr/MUSEUM/contents/M0104010000.do?act=intro&schM=child', t: '관람 예약' },
        { u: 'https://www.museum.go.kr/MUSEUM/contents/M0101000000.do?menuId=facilities', t: '관람 안내' }
      ]
    },
    {
      name: '국립어린이과학관',
      sub: '종로 · 혜화역 · 도르래를 당기고 배를 띄우는 손',
      photo: 'assets/kids/national-childrens-science-museum.jpg',
      photoAlt: '국립어린이과학관 상설전시 탐구놀이터의 도구와 도르래 체험 자리',
      photoW: 1400,
      photoH: 788,
      photoCap: '상설전시 ‘탐구놀이터’의 도구·도르래 자리. 아이들이 당겨 보고 들어 올리는 체험물이 늘어서 있다.',
      photoCredit: '사진 · 국립어린이과학관',
      lead: '<p>창경궁 담장 건너편, 종로구 창경궁로에 국립어린이과학관이 있습니다. 4세부터 초등학생까지를 염두에 둔 곳입니다. 상설전시관은 읽는 과학이 아니라 겪는 과학입니다. 도르래를 당겨 무거운 것을 들어 올리고, 부력으로 배를 띄우고, 열에너지가 무엇을 움직이는지 손으로 확인합니다. 도르래 편에는 “같은 상자가 더 가볍게 느껴지는 도르래는 무엇인가요?” 같은 물음이 아이 눈높이에 붙어 있습니다.</p>' +
        '<p>건물 안에는 천체투영관과 빛놀이터가 따로 있습니다. 천체투영관은 상설전시관 안에 있어, 상설전시를 예약하고 들어간 뒤 상영 시간에 맞춰 자리를 잡습니다. 다만 4세 미만은 보호자와 함께여도 들어갈 수 없습니다.</p>',
      spec: [
        ['주소', '서울특별시 종로구 창경궁로 215 · 02-3668-3350'],
        ['찾아가는 길', '4호선 혜화역 4번 출구에서 창경궁 방향으로 도보 약 7분. 전용 주차장이 없어 인근 민간·공영 주차장을 이용해야 하므로 대중교통이 편합니다'],
        ['운영', '09:30~17:30 (입장 마감 16:30). 매주 월요일 휴관하며, 월요일이 공휴일이면 그날은 열고 화요일에 쉽니다. 1월 1일, 설·추석 당일 휴관'],
        ['요금', '상설전시관 — 어른(19세 이상) 2,000원, 청소년(13~18세) 1,000원, 초등학생(7~12세) 1,000원, 6세 이하 무료. 천체투영관 — 어른 1,500원, 청소년·초등학생 1,000원, 4~6세 1,000원(보호자 결제 필요). 65세 이상·장애인·국가유공자·기초생활수급자 등은 무료'],
        ['예약', '관람일 14일 전 0시부터, 한 번에 5명까지. 결제까지 마쳐야 확정됩니다. 천체투영관과 빛놀이터는 인터넷 예매만 받고(100%), 상설전시관은 12월 평일 인터넷 50%·현장 50%, 주말은 인터넷 75%·현장 25%입니다. 하루 입장 인원은 1,600명까지'],
        ['아이와 갈 때', '나이는 모두 ‘연나이’(올해 − 태어난 해)로 셉니다. 무료 대상인 6세 이하도 예약 인원에 넣어야 합니다. 당일에는 입장권으로 다시 들어갈 수 있어 점심 뒤에 한 번 더 보기에 좋습니다. 어린이를 동반하지 않은 성인·청소년, 보호자 없는 9세 이하 아이는 입장이 제한됩니다. 다자녀카드가 있으면 상설전시 개인요금이 50%']
      ],
      src: [
        { u: 'https://www.sciencecenter.go.kr/csc/intro/usage', t: '이용안내' },
        { u: 'https://www.sciencecenter.go.kr/csc/reserve/reserve-guide', t: '예약안내' },
        { u: 'https://www.sciencecenter.go.kr/csc/intro/location', t: '오시는 길' }
      ]
    },
    {
      name: '서울공예박물관 어린이박물관',
      sub: '종로 · 안국역 · 그릇을 빚고 그물을 기어오르는 80분',
      photo: 'assets/kids/semoca-childrens-museum.png',
      photoAlt: '서울공예박물관 어린이박물관 3층 아이들스튜디오의 초록 그물놀이터',
      photoW: 431,
      photoH: 242,
      photoCap: '3층 아이들스튜디오의 그물놀이터. 천장에 매단 그물 위를 아이들이 기어오른다.',
      photoCredit: '사진 · 서울공예박물관 (서울시 보도자료)',
      lead: '<p>안국역 1번 출구에서 60미터, 조선 시대 안동별궁 터에 선 서울공예박물관의 교육동 2~3층이 어린이박물관입니다. 다섯 곳 가운데 나이의 위쪽 끝이 가장 낮은 곳입니다. 대상은 보호자를 동반한 <strong>연나이 9세 이하</strong> 아이로, 2026년 기준 2017년 1월 1일 이후에 태어난 아이까지입니다. 대신 그 안에서는 가장 넓게 열려 있습니다.</p>' +
        '<p>2층 ‘공예마을’에는 백자 할아버지, 목수 아주머니, 대장장이 형제의 공방이 있습니다. 아이는 그릇을 빚고, 나무를 두드리고, 쇠를 두드리는 흉내를 냅니다. 3층 ‘아이들스튜디오’에는 그물로 만든 놀이터가 있어 아이들이 그 위를 기어오릅니다. 한 번의 예약으로 두 층의 전시와 창작활동을 모두 씁니다.</p>',
      spec: [
        ['주소', '서울특별시 종로구 율곡로3길 4 (교육동 2~3층) · 02-6450-7000'],
        ['찾아가는 길', '3호선 안국역 1번 출구에서 도보 1분(약 60m). 안동별궁터를 지키기 위해 일반 관람객 주차장이 없습니다(장애인 주차 공간만 운영). 인근 공영주차장에 세우고 걸어오는 시간을 넉넉히 잡아야 합니다'],
        ['운영', '화~일 10:00~17:50, 하루 4회 — 1회 10:00~11:20 / 2회 13:10~14:30 / 3회 14:50~16:10 / 4회 16:30~17:50 (회차당 80분). 매주 월요일, 1월 1일, 그 밖에 관장이 지정한 날 휴관'],
        ['요금', '무료'],
        ['예약', '관람일 7일 전부터 누리집에서 온라인 예약. 회차당 50명까지. 보호자도 인원에 넣어야 하고 성인이 최소 1명 들어가야 합니다. 한 아이디로 4명까지 예약되며, 5명 이상 가족은 방문할 때 가족관계증명서나 다둥이카드로 확인받습니다. 예약이 열리는 시각은 오후 3시 무렵으로 안내되어 있으니 예약 화면의 공지를 확인하는 편이 좋습니다'],
        ['아이와 갈 때', '5~9세 아이를 기준으로 활동 난이도가 짜여 있습니다. 보호자는 이용 시간 동안 활동 영역 안에 함께 있어야 하고, 아이만 두고 나가면 퇴장 조치될 수 있습니다. 3층 그물놀이터는 키 100~140cm 아이가 미끄럼 방지 양말을 신어야 이용할 수 있습니다. 10~12세 아이는 어린 동생과 가족임을 확인받으면 함께 들어갈 수 있습니다']
      ],
      src: [
        { u: 'https://craftmuseum.seoul.go.kr/chimsm/introduce', t: '어린이박물관 소개' },
        { u: 'https://craftmuseum.seoul.go.kr/preview/visit', t: '관람안내' },
        { u: 'https://www.seoul.go.kr/news/news_report.do?nttNo=452028', t: '서울시 보도자료(2026. 2. 11.)' }
      ]
    },
    {
      name: '송파책박물관 북키움',
      sub: '송파 · 송파역 · 동화 속으로 걸어 들어가는 방',
      photo: 'assets/kids/bookmuseum-bookium.jpg',
      photoAlt: '송파책박물관 1층 북키움 전시장. 동화를 옮겨 놓은 낮은 아치와 벽화가 이어진다',
      photoW: 800,
      photoH: 450,
      photoCap: '송파책박물관 1층 북키움. 동화를 옮겨 놓은 낮은 아치와 벽화가 이어진다.',
      photoCredit: '사진 · 송파구청 공식 블로그',
      lead: '<p>송파역 4번 출구에서 5분, 책을 주제로 세운 우리나라 첫 공립 책박물관 1층에 ‘북키움’이라는 방이 있습니다. 이 다섯 곳 가운데 나이 제한이 가장 분명한 곳입니다. 권장 나이는 5세에서 7세, 취학 전 아이까지입니다. 8세가 넘으면 예약을 해도 들어갈 수 없습니다. 대신 그 또래 아이에게는 이만큼 정확히 맞춰진 방이 드뭅니다.</p>' +
        '<p>방 안에는 세계 명작 동화가 서 있습니다. 헨젤과 그레텔의 과자 집, 백설공주의 성, 빨간 모자, 잭과 콩나무. 아이는 동화 속 주인공이 되어 문을 열고 들어갑니다. 방문 전에 그 동화를 한 번 읽고 가면 아이가 알아보는 것이 훨씬 많아집니다. 박물관 2층 상설전시와 1층 어울림홀의 책 만 권도 값 없이 볼 수 있으니, 북키움 회차 앞뒤로 시간을 붙여 두면 하루가 됩니다.</p>',
      spec: [
        ['주소', '서울특별시 송파구 송파대로37길 77 · 02-2147-2486'],
        ['찾아가는 길', '8호선 송파역 4번 출구 도보 5분. 지하주차장이 있지만 북키움 관람은 주차 감면 대상이 아닙니다'],
        ['운영', '박물관은 화~일 10:00~18:00(입장 마감 17:30). 북키움은 하루 3회 — 1회 10:00~11:50 / 2회 13:00~14:50 / 3회 15:00~16:50, 회차당 60명. 12:00~12:50은 정리 시간. 매주 월요일, 1월 1일, 설·추석 당일 휴관'],
        ['요금', '무료'],
        ['예약', '관람일 14일 전 오전 10시부터 누리집에서만. 전화 예약과 전화 취소는 받지 않습니다. 보호자와 아이 모두 인원에 넣어야 하고, 개인은 최대 5명(6명 이상 가족은 가족관계증명서 확인). 예약하면 카카오톡으로 QR코드가 오고 입구 검표기에 대고 들어갑니다. 회차 시작 20분 안에 들어가지 않으면 예약이 자동 취소되며, 그 뒤 남은 자리는 회차 시작 20분 후부터 회차 종료 30분 전까지 온라인 선착순으로 다시 풀립니다'],
        ['아이와 갈 때', '보호자(성인)를 동반한 아이만 들어갈 수 있습니다. ‘잭과 콩나무’ 전시물은 안전상 키 100cm 미만 아이가 이용할 수 없습니다. 성인만의 관람은 제한되며, 현장 답사는 전화로 미리 문의해야 합니다']
      ],
      src: [
        { u: 'https://www.bookmuseum.go.kr/exhibit/exhibit_book_info.do', t: '북키움 안내' },
        { u: 'https://www.bookmuseum.go.kr/board/board_view.do?bd_idx=573', t: '예약시스템 개선 안내(2026. 6. 15.)' }
      ]
    }
  ];

  function kidsSrcHTML(e) {
    return '<p class="src">확인한 페이지 · ' + e.src.map(function (s) {
      return '<a href="' + s.u + '" target="_blank" rel="noopener noreferrer">' + s.t + '</a>';
    }).join(' · ') + '</p>';
  }

  function kidsTableHTML() {
    var rows = [
      ['서울상상나라', '광진 · 어린이대공원역 도보 5분', '36개월~10세', '어린이·성인 4,000원', '2주 전 0시'],
      ['국립중앙박물관 어린이박물관', '용산 · 이촌역 도보 10분', '유아~초등', '무료', '14일 전 0시'],
      ['국립어린이과학관', '종로 · 혜화역 도보 7분', '4세~초등', '어른 2,000원 · 초등 1,000원', '14일 전 0시'],
      ['서울공예박물관 어린이박물관', '종로 · 안국역 도보 1분', '연나이 9세 이하', '무료', '7일 전부터'],
      ['송파책박물관 북키움', '송파 · 송파역 도보 5분', '5~7세, 취학 전', '무료', '14일 전 오전 10시']
    ].map(function (r) {
      return '<tr><td data-label="체험관"><strong>' + r[0] + '</strong></td>' +
        '<td data-label="자리">' + r[1] + '</td>' +
        '<td data-label="권장 연령">' + r[2] + '</td>' +
        '<td data-label="입장료">' + r[3] + '</td>' +
        '<td data-label="예약 열리는 때">' + r[4] + '</td></tr>';
    }).join('');
    return '<div class="table-wrap"><table>' +
      '<thead><tr><th scope="col">체험관</th><th scope="col">자리</th><th scope="col">권장 연령</th><th scope="col">입장료</th><th scope="col">예약 열리는 때</th></tr></thead>' +
      '<tbody>' + rows + '</tbody></table></div>';
  }

  function kidsHeroHTML() {
    return '<figure class="article__figure">' +
      '<img src="assets/photo-kids-indoor.jpg" alt="겨울 오후의 밝은 창가, 나무 체험 탁자에 무릎을 꿇고 앉아 놀잇감을 만지고 있는 아이의 뒷모습" width="1400" height="933">' +
      '<figcaption><span class="cap">겨울 오후의 실내 체험관. 아이는 신발을 벗고 들어가 저 높이에서 세상을 만진다.</span> <span class="credit">사진 · 시선마루 편집부 (이미지 생성)</span></figcaption>' +
      '</figure>';
  }

  function kidsIndoorArticleBody() {
    var parts = [];

    parts.push('<p>겨울이 오면 아이와 갈 곳이 줄어듭니다. 놀이터는 얼고, 공원은 바람이 세고, 집에서는 하루가 길어집니다. 그때 부모가 떠올리는 것이 실내 체험관입니다. 다만 이름만 듣고 갔다가 헛걸음하기 쉬운 곳이기도 합니다. 예약이 없으면 들어가지 못하고, 아이 나이가 맞지 않으면 문 앞에서 돌아서야 하고, 월요일에는 문이 닫혀 있습니다.</p>');

    parts.push('<p>그래서 이번 겨울, 시선마루는 다섯 곳을 골라 공식 안내를 직접 열어 확인했습니다. 나이의 폭을 넓게 잡았습니다. 돌이 지나지 않은 아이와 갈 곳, 다섯 살에서 일곱 살 사이에 가장 잘 맞는 곳, 손으로 예술을 만지는 곳, 몸으로 과학을 겪는 곳, 그리고 처음 박물관 문을 여는 아이에게 알맞은 곳입니다.</p>');

    parts.push('<p>다섯 곳 모두 12월 현재 정상 운영 중입니다. 예약이 열리는 시각은 제각각이고, 나이를 세는 방식도 다릅니다. 어떤 곳은 ‘연나이’(올해에서 태어난 해를 뺀 수)로, 어떤 곳은 ‘취학 전’으로, 어떤 곳은 ‘36개월’로 셉니다. 아래에 그 차이를 함께 적었습니다.</p>');

    parts.push('<h3>한눈에 보기</h3>');
    parts.push(kidsTableHTML());
    parts.push('<p>값이 없는 곳이 셋, 있는 곳이 둘입니다. 예약이 열리는 때는 다섯 곳이 모두 다릅니다. 주말과 방학 첫 주는 그 시각에 맞춰 들어가도 몇 분 만에 닫히므로, 아이와 갈 날짜를 먼저 정하고 그날의 예약 시각을 달력에 적어 두는 편이 좋습니다.</p>');

    KIDS_ROOMS.forEach(function (e) {
      parts.push('<section class="evblock">');
      parts.push('<h3>' + e.name + ' <span class="h3-sub">' + e.sub + '</span></h3>');
      parts.push('<div class="evblock__info">');
      parts.push(e.lead);
      parts.push('<figure class="figure figure--inline">' +
        '<img src="' + e.photo + '" alt="' + e.photoAlt + '" width="' + e.photoW + '" height="' + e.photoH + '" loading="lazy">' +
        '<figcaption><span class="cap">' + e.photoCap + '</span> <span class="credit">' + e.photoCredit + '</span></figcaption>' +
        '</figure>');
      parts.push(stageSpecHTML(e.spec));
      parts.push(kidsSrcHTML(e));
      parts.push('</div></section>');
    });

    parts.push('<h3>고를 때 확인할 것</h3>');
    parts.push('<ul>' +
      '<li><strong>나이를 세는 방식이 다릅니다</strong> — 서울공예박물관과 국립어린이과학관은 ‘연나이’(올해 − 태어난 해)로 셉니다. 생일이 지났는지 따지지 않습니다. 북키움은 ‘취학 전’까지, 서울상상나라는 ‘36개월’부터입니다. 같은 일곱 살이라도 어느 곳은 되고 어느 곳은 안 됩니다.</li>' +
      '<li><strong>예약이 열리는 시각이 다섯 가지입니다</strong> — 서울상상나라는 2주 전 0시, 국립중앙박물관 어린이박물관과 국립어린이과학관은 14일 전 0시, 북키움은 14일 전 오전 10시, 서울공예박물관은 7일 전 오후 3시 무렵입니다.</li>' +
      '<li><strong>월요일은 다섯 곳이 모두 닫습니다</strong> — 다만 국립어린이과학관은 월요일이 공휴일이면 열고 화요일에 쉽니다. 서울공예박물관 어린이박물관은 공휴일 월요일에도 닫습니다. 국립중앙박물관 어린이박물관은 12월 첫째 월요일(12월 7일)에 정기휴실이 있었습니다.</li>' +
      '<li><strong>현장에서 표를 살 수 있는 곳과 없는 곳이 갈립니다</strong> — 서울상상나라는 잔여석에 한해 현장 판매를 하고, 국립어린이과학관 상설전시도 평일 절반을 현장에 남깁니다. 반면 국립중앙박물관 어린이박물관과 북키움은 예약 없이는 들어갈 수 없습니다.</li>' +
      '<li><strong>아이 없이 어른만은 안 됩니다</strong> — 다섯 곳 모두 어린이 동반을 전제로 문을 엽니다. 성인만의 관람은 제한되거나 사전에 별도 절차를 밟아야 합니다.</li>' +
      '<li><strong>짐과 유모차</strong> — 서울상상나라는 유아차를 빌려주지 않고 맡아 두기만 합니다. 서울공예박물관과 국립어린이과학관은 주차장이 아예 없거나 일반 차량을 받지 않습니다. 국립중앙박물관은 주차가 유료(기본 60분 1,000원)입니다.</li>' +
      '</ul>');

    parts.push('<h3>마루 끝에서</h3>');
    parts.push('<p>실내 체험관에 다녀온 날 저녁, 아이가 먼저 하는 말은 대개 “또 가고 싶다”입니다. 어른이 기억하는 장면은 조금 다릅니다. 신발을 벗고 방에 들어서던 아이의 등, 낯선 전시 앞에서 처음 손을 뻗던 망설임, 나가는 길에 벤치에서 잠든 얼굴. 그런 것은 사진에도 잘 담기지 않습니다.</p>');

    parts.push('<p>다섯 곳을 다 돌 필요는 없습니다. 이번 겨울에 한 곳만 정해 보시길 권합니다. 아이 나이에 맞는 곳을 하나 고르고, 그날의 예약 시간에 맞춰 하루를 천천히 쓰는 것. 값이 없는 곳이 셋이나 되니, 마음에 들면 다음 주에 다른 곳으로 옮겨 가도 좋습니다.</p>');

    parts.push('<p>값과 시간은 바뀌고, 사람의 사정도 바뀝니다. 출발 전에 기관의 공식 안내를 한 번 더 열어 보시고, 확인되지 않은 것은 전화로 물어보시길. 시선마루는 그렇게 확인한 것만 지면에 싣습니다.</p>');

    parts.push('<p class="note">이 기사는 2026년 12월 14일, 다섯 기관의 공식 누리집에 있는 관람안내·예약안내·오시는 길을 직접 열어 확인한 내용입니다. 요금은 할인 전 정가이고, 나이는 기관이 쓰는 기준 그대로 적었습니다. 12월 현재 리모델링이나 휴관으로 닫힌 곳은 넣지 않았습니다. 각 체험관 소개에 실린 사진은 기관이 공개한 안내 사진을 받아 실었고, 출처는 사진마다 캡션에 적었습니다.</p>');

    parts.push('<p class="sign">— 정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수) · 2026. 12. 14.</p>');

    return parts.join('');
  }

  /* ---------------------------------------------------------
     2026 연말 서울 빛 축제 — 서울라이트 광화문 · 광화문 마켓
     · 서울빛초롱축제 · 서울라이트 DDP (2026. 12. 24. 기준)
     ※ 2026-12-24 서울시 문화본부(news.seoul.go.kr), 서울라이트 광화문
       공식 누리집, 서울시 내 손안에 서울(mediahub.seoul.go.kr),
       서울관광재단 보도자료(16891·16910), 서울디자인재단 보도자료(4598),
       서울시 펀서울, 서울 공식 관광정보(Visit Seoul)에서 직접 확인했습니다.
       사진은 사용 허락을 받은 서울시·서울관광재단 보도사진만 자르지 않고 실었습니다.
     --------------------------------------------------------- */
  function yearendLightFigureHTML() {
    return '<figure class="article__figure article__figure--illust">' +
      '<img src="assets/yearend-light-gwanghwamun.jpg" alt="광화문 미디어파사드와 빛줄기가 밤하늘로 퍼진 2026 서울라이트 광화문 야경" width="1200" height="675">' +
      '<figcaption><span class="cap">광화문 미디어파사드와 빛 조형물이 펼쳐진 2026 서울라이트 광화문 야경(2026년 12월 12일 촬영).</span> <span class="credit">사진, 서울시 제공</span></figcaption>' +
    '</figure>';
  }

  function yearendLightArticleBody() {
    var parts = [];

    parts.push('<p>12월 24일, 크리스마스 이브. 해가 진 뒤 서울 도심 네 곳이 빛을 켭니다. 광화문광장의 서울라이트 광화문과 광화문 마켓, 청계천의 서울빛초롱축제, 동대문디자인플라자(DDP)의 서울라이트 DDP입니다. 네 곳 모두 관람료가 없고 예약도 필요하지 않습니다.</p>');

    parts.push('<p>올겨울 이 네 곳은 12월 11일 시작한 2026 서울윈터페스티벌의 축입니다. 12월 11일 문을 연 서울라이트 광화문과 서울빛초롱축제·광화문 마켓은 1월 10일과 1월 31일까지 이어지고, 12월 17일 시작한 서울라이트 DDP는 12월 31일에 닫힙니다. 같은 밤에 함께 볼 수 있지만 끝나는 날이 저마다 다르니, 먼저 가고 싶은 곳의 날짜부터 챙기셔야 합니다.</p>');

    parts.push('<div class="tablewrap"><table class="overview overview--light">' +
      '<caption>네 곳, 한눈에 · 2026. 12. 24. 확인</caption>' +
      '<thead><tr><th scope="col">축제</th><th scope="col">기간</th><th scope="col">운영 시간</th><th scope="col">장소</th><th scope="col">지하철</th><th scope="col">무료 · 특이사항</th></tr></thead>' +
      '<tbody>' +
      '<tr><td data-label="축제"><strong>서울라이트 광화문</strong></td><td data-label="기간">12.11~1.10<br>(미디어파사드 1.3까지)</td><td data-label="운영 시간">매일 18:00~23:00</td><td data-label="장소">광화문·광화문광장 일대</td><td data-label="지하철">5호선 광화문역 7·9번<br>3호선 경복궁역 6번</td><td data-label="무료 · 특이사항">무료. 12.31 22:00 신년 카운트다운</td></tr>' +
      '<tr><td data-label="축제"><strong>광화문 마켓</strong></td><td data-label="기간">12.11~1.10</td><td data-label="운영 시간">일~목 17:30~22:00<br>금·토 17:30~22:30<br>12.31은 다음 날 00:30까지</td><td data-label="장소">광화문광장 남측·세종로공원 일대</td><td data-label="지하철">5호선 광화문역 9번</td><td data-label="무료 · 특이사항">입장 무료. 스탬프 투어로 루돌프 회전목마 무료</td></tr>' +
      '<tr><td data-label="축제"><strong>서울빛초롱축제</strong></td><td data-label="기간">12.11~1.31 (52일)</td><td data-label="운영 시간">매일 18:00~23:00</td><td data-label="장소">청계천 청계광장~삼일교 약 1.2km</td><td data-label="지하철">5호선 광화문역 5번(146m)</td><td data-label="무료 · 특이사항">무료. 네 구역, 한 바퀴 20~30분</td></tr>' +
      '<tr><td data-label="축제"><strong>서울라이트 DDP</strong></td><td data-label="기간">12.17~12.31</td><td data-label="운영 시간">일~목 18:00~22:00<br>금·토·12.24~25 18:00~23:00</td><td data-label="장소">DDP 전면·어울림광장 일대</td><td data-label="지하철">2·4·5호선 동대문역사문화공원역 1번(365m)</td><td data-label="무료 · 특이사항">무료. 12.31 23:00~1.1 01:00 카운트다운·불꽃쇼</td></tr>' +
      '</tbody></table></div>');

    parts.push('<h3>광화문, 600년의 벽 위에 빛이 흐른다</h3>');
    parts.push('<p>2026 서울라이트 광화문의 주제는 ‘윤슬: 시간의 수면’입니다. 윤슬은 햇빛이나 달빛에 비쳐 반짝이는 잔물결을 뜻하는 순우리말로, 축제에서는 과거와 현재, 미래와 상상이 정해진 순서 없이 섞이는 시간의 흐름을 가리킵니다. 행사는 12월 11일 시작해 1월 10일까지 광화문과 광화문광장 일대에서 매일 오후 6시부터 11시까지 열립니다. 관람료는 없습니다.</p>');

    parts.push('<p>광화문 외벽에 빛을 쏘는 미디어파사드는 1월 3일까지만 상영합니다. 여섯 편의 작품이 이어집니다. 포바이포가 교대 의식에서 착안한 ‘빛의 교대’로 시작해 로와정의 ‘마주치는 시간’(과거), 홍승혜의 ‘하늘-땅-사람’(현재), 장진승의 ‘데이터 궤적’(미래), 람한의 ‘임계의 낙원’(상상)이 뒤를 잇고, 마지막은 프랑스 작가 필립 로카의 ‘INCIDENCE’가 장식합니다.</p>');

    parts.push('<p>상영은 오후 6시부터 오후 10시 30분까지 30분 간격으로 하루 열 번 시작하며, 한 회차는 약 28분입니다. 다만 서울시 안내 가운데에는 상영 시각을 ‘매시 20분·50분’으로 적은 자료도 있어, 가기 전에 축제 공식 누리집의 그날 시간표를 한 번 확인하는 편이 좋습니다.</p>');

    parts.push('<p>광장에는 빛 조형물 네 점이 세종대왕 동상 북측에서 광화문까지 이어집니다. 관람객의 움직임을 따라 윤슬이 깨어나는 입구 조형물 ‘빛의 발원’, 길이 30m의 빛 터널 ‘빛의 물길’, 지름 15m의 바닥 조명 ‘빛의 여울’을 지나면 2027년 정미년 양의 해를 형상화한 포토존 ‘빛의 구름’이 나옵니다. 조형물에서는 매시 20분과 50분에 회당 약 4분의 라이팅 공연이 펼쳐집니다. 조형물과 포토존은 1월 10일까지 남습니다.</p>');

    parts.push('<p>시민이 만든 빛도 함께 걸립니다. 세종문화회관 외벽에는 공모 선정작 여섯 점이 매시 30분부터 상영되고, 광화문역 9번 출구 해치마당 미디어월에서는 QR 코드로 새해 소원을 띄우는 ‘모두의 소원’에 참여할 수 있습니다.</p>');

    parts.push('<p>12월 31일 오후 10시부터는 광화문광장 북측 야외무대에서 ‘2027 광화문 신년 카운트다운’이 다음 날 오전 0시 30분까지 이어집니다. 래이부, 최재림, 안세권, QWER 등이 무대에 오르고, 자정에는 광화문과 명동 일대 16곳의 전광판에서 카운트다운 영상이 동시에 상영됩니다.</p>');

    parts.push('<h3>광화문광장 남쪽, 시간이 멈춘 산타마을</h3>');
    parts.push('<p>광화문광장 남측과 세종로공원 일대에는 1월 10일까지 2026 광화문 마켓이 섭니다. 주제는 ‘광화문의 크리스마스, 시간이 멈춘 산타마을’입니다. 오후 5시 30분에 문을 열어 일요일부터 목요일까지는 오후 10시, 금요일과 토요일은 오후 10시 30분에 닫습니다. 12월 31일에는 다음 날 오전 0시 30분까지 연장합니다. 입장료는 없습니다.</p>');

    parts.push('<p>시계가 멈춘 산타마을을 옮겨 놓은 공간은 네 곳입니다. ‘시간의 광장’에는 시간의 관람차와 산타의 목소리를 들을 수 있는 전화부스가 서고, ‘마켓 빌리지’에는 높이 15m의 크리스마스트리 아래 소상공인 부스 32개 동과 산타의 집·산타 극장이 들어섭니다. ‘글로벌 마켓’은 영국·독일·뉴질랜드 등 7개국의 먹거리를, ‘테이스트 가든’은 지역 농특산물 장터 ‘서로장터’와 푸드트럭을 소개합니다.</p>');

    parts.push('<figure class="figure figure--inline figure--photo"><img src="assets/yearend-light-market-tree.jpg" alt="광화문광장의 15m 대형 크리스마스트리와 마켓 부스들 — 2026 광화문 마켓" width="1200" height="800" loading="lazy" decoding="async"><figcaption><span class="cap">광화문광장의 15m 크리스마스트리와 마켓 부스.</span> <span class="credit">사진 · 서울관광재단 제공</span></figcaption></figure>');

    parts.push('<p>현장에서 안내 책자를 받아 스탬프 투어를 마치면 루돌프 회전목마를 무료로 탈 수 있습니다. 지하철 5호선 광화문역 9번 출구로 나오면 마켓이 바로 앞입니다.</p>');

    parts.push('<h3>청계천 1.2km, 52일의 빛</h3>');
    parts.push('<p>청계광장에서 삼일교까지 약 1.2km 구간에서는 2026 서울빛초롱축제가 1월 31일까지 열립니다. 2009년 시작한 축제의 18회째이자 역대 가장 긴 52일입니다. 매일 오후 6시부터 11시까지 불을 켜며 관람료는 없습니다. 주제는 ‘서울의 낭만: 빛의 교향곡’입니다.</p>');

    parts.push('<p>구간은 네 개의 악장으로 나뉩니다. 1구역 ‘한양서곡’은 경복궁 근정전을 대형 LED로 되살리고 청계천 산책로 벽면에 100m 길이의 미디어월을 세워 조선 궁궐과 육조거리의 풍경을 보여 줍니다. 2구역 ‘아날로그 랩소디’에서는 한지로 만든 옛 TV 모양에 130인치 LED 화면을 붙인 ‘브라운관 TV’가 옛 장면을 내보냅니다. 3구역 ‘네온 소나타’는 100m 길이의 빛 터널 ‘마이 소울 로드’를 따라 서울의 랜드마크와 해치를 보여 주고, 4구역 ‘빛의 환상곡’의 삼일교에는 대형 성 ‘판타지아 캐슬’이 섰습니다.</p>');

    parts.push('<figure class="figure figure--inline figure--photo"><img src="assets/yearend-light-chorong-tv.jpg" alt="청계천 물가에 세운 한지 브라운관 TV 조형물을 감상하는 사람들" width="1200" height="800" loading="lazy" decoding="async"><figcaption><span class="cap">청계천 2구역 ‘아날로그 랩소디’의 한지 ‘브라운관 TV’.</span> <span class="credit">사진 · 서울관광재단 제공</span></figcaption></figure>');

    parts.push('<figure class="figure figure--poster figure--photo"><img src="assets/yearend-light-chorong-view.jpg" alt="2026 서울빛초롱축제 전경 — 광화문과 광화문광장 일대가 밤에 불을 밝힌 모습" width="1200" height="1500" loading="lazy" decoding="async"><figcaption><span class="cap">보도자료에 ‘2026 서울빛초롱축제 전경’으로 실린 사진. 광화문과 광화문광장 일대가 함께 담겨 있다.</span> <span class="credit">사진 · 서울관광재단 제공</span></figcaption></figure>');

    parts.push('<p>청계광장에서 삼일교까지 쉬지 않고 걸으면 20~30분이 걸립니다. 어르신이나 어린이가 함께라면 1~2구역만 보고 되돌아오는 편이 낫습니다. 청계천 바닥은 돌길이라 해가 진 뒤 얼어붙기 쉽습니다. 지하철 5호선 광화문역 5번 출구에서 청계광장까지 약 146m입니다.</p>');

    parts.push('<h3>동대문 DDP, 222m 외벽이 선물 상자로</h3>');
    parts.push('<p>동대문디자인플라자(DDP)에서는 12월 17일 시작한 서울라이트 DDP 2026 겨울이 12월 31일까지 15일간 열립니다. 올해 주제는 ‘K-아이코닉 라이트’입니다. 222m 길이의 DDP 외벽에 모스그래픽의 ‘Open the Box’를 시작으로 카카오프렌즈의 ‘FRIENDS UNIVERSE: Finding Stars’, 오요우의 ‘빛나는 모든 계절’, 성립의 ‘Between the Lines’, 해치&소울프렌즈의 ‘Seoulful Winter’ 다섯 편의 미디어아트가 30분 간격으로 반복 상영됩니다.</p>');

    parts.push('<p>일요일부터 목요일까지는 오후 6시부터 10시까지, 금요일과 토요일, 크리스마스 이브와 당일인 12월 24~25일에는 오후 11시까지 연장합니다. 관람료는 없고 예약도 필요하지 않습니다. 24~25일에는 라이언·춘식이·복심이가 K-팝에 맞춰 춤을 추는 특별 영상 ‘라춘복즈 퍼포먼스’가 추가로 상영됩니다. 한파쉼터와 캐릭터 포토존, AI 포토부스도 운영합니다.</p>');

    parts.push('<p>12월 31일 밤 11시부터 다음 날 오전 1시까지는 어울림광장과 DDP 전면부에서 새해맞이 카운트다운 ‘2027 First Light’가 이어집니다. SM엔터테인먼트의 나이비스가 미디어파사드 DJ쇼를, 장기하와 힙노시스테라피가 라이브 공연을 맡습니다. 자정에는 불꽃쇼가 오르고, 이어서 카카오프렌즈 K-POP 퍼포먼스가 2027년의 첫 순간을 장식합니다.</p>');

    parts.push('<p>메인 행사가 끝난 뒤 1월 1일부터 31일까지는 ‘365라이트쇼’가 이어집니다. 지하철 2·4·5호선 동대문역사문화공원역 1번 출구에서 약 365m입니다.</p>');

    parts.push('<h3>남은 날짜로 고르기</h3>');
    parts.push('<p>네 곳을 다 보려면 순서를 정하면 됩니다. 광화문광장에서 청계광장까지는 걸어 5분 남짓이니, 서울라이트 광화문과 광화문 마켓을 같은 저녁에 보고 청계천으로 내려가는 동선이 편합니다. 다만 미디어파사드는 1월 3일, 서울라이트 DDP는 12월 31일에 끝나니 이 둘을 먼저 챙기셔야 합니다.</p>');

    parts.push('<p>12월 25일 성탄절 낮에는 광화문광장에서 K-댄스 퍼포먼스 전국 경연대회 결선이 오후 2시부터 3시 30분까지 열립니다. 12월 31일 밤에는 광화문과 DDP에서 각각 카운트다운이 열립니다. 한 사람이 양쪽을 다 볼 수는 없으니 한 곳을 고르셔야 합니다. 두 곳 모두 인파가 크게 몰리고 도심 교통이 통제될 수 있어 대중교통과 막차 시간을 미리 확인하는 편이 좋습니다.</p>');

    parts.push('<h3>추위에 대비할 것들</h3>');
    parts.push('<p>네 곳 모두 바깥에서 보는 행사입니다. 세 가지만 챙기시면 됩니다. 첫째는 손끝과 귀를 가릴 장갑·목도리·핫팩, 둘째는 미끄러지지 않는 신발입니다. 청계천 산책로는 돌길이고 물가라 해가 진 뒤 잘 얼어붙습니다. 셋째는 몸을 녹일 곳을 미리 알아 두는 것입니다. DDP는 행사 기간 한파쉼터를 열고, 광화문 마켓에는 따뜻한 음식과 음료를 파는 푸드트럭과 식음 공간이 있습니다.</p>');

    parts.push('<p>미디어파사드와 라이팅 공연은 정해진 시각에 반복하니, 시작 시각에 맞춰 급히 나서기보다 여유 있게 도착해 중간에 몸을 녹였다 돌아오는 편이 낫습니다. 서울시는 기상과 현장 상황에 따라 프로그램과 운영 시간이 바뀔 수 있다고 밝혔습니다.</p>');

    parts.push('<h3>출처와 확인</h3>');
    parts.push('<ul class="sources">' +
      '<li>서울특별시 문화본부 「2026 서울라이트 광화문」 (2026. 12. 10. 수정) · <a href="https://news.seoul.go.kr/culture/archives/535691" target="_blank" rel="noopener noreferrer">news.seoul.go.kr/culture/archives/535691</a></li>' +
      '<li>2026 서울라이트 광화문 공식 누리집 — 미디어파사드 · 빛의 여정 · 신년 카운트다운 · <a href="https://www.seoullightgwanghwamun.com/ko/facade/program" target="_blank" rel="noopener noreferrer">seoullightgwanghwamun.com/ko/facade/program</a> · <a href="https://www.seoullightgwanghwamun.com/ko/journey/program" target="_blank" rel="noopener noreferrer">…/journey/program</a> · <a href="https://www.seoullightgwanghwamun.com/ko/countdown/program" target="_blank" rel="noopener noreferrer">…/countdown/program</a></li>' +
      '<li>서울특별시 「2026 서울윈터페스티벌」 안내 (2026. 12. 21. 수정) · <a href="https://news.seoul.go.kr/culture/archives/535603" target="_blank" rel="noopener noreferrer">news.seoul.go.kr/culture/archives/535603</a></li>' +
      '<li>서울시 내 손안에 서울 「빛과 낭만의 겨울 동화가 펼쳐진다! ‘서울윈터페스티벌’ 200% 즐기기」 (2026. 12. 16.) · <a href="https://mediahub.seoul.go.kr/archives/2020365" target="_blank" rel="noopener noreferrer">mediahub.seoul.go.kr/archives/2020365</a></li>' +
      '<li>서울시 내 손안에 서울 「2026 서울라이트 광화문 개막」 (2026. 12. 3.) · <a href="https://mediahub.seoul.go.kr/archives/2020235" target="_blank" rel="noopener noreferrer">mediahub.seoul.go.kr/archives/2020235</a></li>' +
      '<li>서울관광재단 보도자료 「서울빛초롱축제·광화문 마켓 12월 11일 개막…」 (2026. 12. 3.) · <a href="https://www.sto.or.kr/press/16891_/16891" target="_blank" rel="noopener noreferrer">sto.or.kr/press/16891_/16891</a></li>' +
      '<li>서울관광재단 보도자료 「서울빛초롱축제·광화문 마켓 개막, 서울의 겨울을 밝히다!」 (2026. 12. 14.) · <a href="https://www.sto.or.kr/press/16910_/16910" target="_blank" rel="noopener noreferrer">sto.or.kr/press/16910_/16910</a></li>' +
      '<li>2026 서울빛초롱축제·광화문 마켓 공식 누리집 · <a href="https://stolantern.com/main" target="_blank" rel="noopener noreferrer">stolantern.com/main</a></li>' +
      '<li>서울디자인재단 보도자료 「DDP 222m 외벽 밝히는 K-아이콘… ‘서울라이트 DDP 겨울’ 개막」 (2026. 12. 4.) · <a href="https://www.seouldesign.or.kr/?act=view&amp;bbsno=4598&amp;boardno=36&amp;cates=&amp;menuno=578&amp;siteno=1" target="_blank" rel="noopener noreferrer">seouldesign.or.kr (bbsno=4598)</a></li>' +
      '<li>서울시 펀서울 「서울라이트 DDP 2026 겨울」 · <a href="https://festival.seoul.go.kr/festival/main/festivalView.do?festacode=452" target="_blank" rel="noopener noreferrer">festival.seoul.go.kr (festacode=452)</a></li>' +
      '<li>서울 공식 관광정보 Visit Seoul — 서울라이트 DDP 2026 겨울 · 2026 서울빛초롱축제 · 2026 광화문 마켓 · <a href="https://korean.visitseoul.net/events/SeoulLightDDP2026Winter/KOP4vpsb4" target="_blank" rel="noopener noreferrer">korean.visitseoul.net (DDP)</a> · <a href="https://korean.visitseoul.net/events/2026SeoulLanternFestival/KOPi0rhml" target="_blank" rel="noopener noreferrer">(빛초롱축제)</a> · <a href="https://korean.visitseoul.net/events/2026GwanghwamunMarket/KOP0rc1ic" target="_blank" rel="noopener noreferrer">(광화문 마켓)</a></li>' +
    '</ul>');

    parts.push('<p class="note">이 기사는 2026년 12월 24일 서울시 문화본부와 서울라이트 광화문 공식 누리집, 서울관광재단·서울디자인재단 보도자료, 서울시 펀서울, 서울 공식 관광정보(Visit Seoul)를 직접 열어 확인한 내용으로 썼습니다. 행사 기간과 시간은 기상과 현장 상황에 따라 바뀔 수 있습니다. 서울라이트 광화문 미디어파사드의 상영 시각은 서울시 안내와 축제 누리집이 서로 다르게 적고 있어, 본문은 축제 누리집의 시간표를 따르되 방문 전 재확인을 권했습니다. 사진은 서울시와 서울관광재단에서 보도용으로 제공받아 자르지 않고 그대로 실었습니다. 서울라이트 광화문의 사진 크레딧은 서울시가 지정한 문구 그대로 ‘사진, 서울시 제공’이고, 서울빛초롱축제와 광화문 마켓은 ‘사진 · 서울관광재단 제공’입니다.</p>');

    parts.push('<p class="sign">— 정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수) · 2026. 12. 24.</p>');

    return parts.join('');
  }

  /* ---------------------------------------------------------
     기사 데이터
     ※ sample: true 인 글은 지면 확인용 예시 원고입니다.
       실제 인물·기관·작품을 취재한 내용이 아닙니다.
     --------------------------------------------------------- */
  /* ---------------------------------------------------------
     주말 공연 5선 + 국립발레단 〈호두까기인형〉 (2026. 12. 19~20)
     ※ 본문 일러스트 6장은 각 공연 h3 바로 뒤의
       figure.figure--stage[data-stage=beethoven|seaside|hatshepsut|
       hyangyeon|salon|nutcracker] 자리에 있습니다.
       제작사 포스터 게재 허락이 오면 그 figure 한 칸만 포스터로 바꿉니다.
     ※ 2026-12-17 예술의전당·NOL 티켓 공식 페이지에서 회차·값·캐스팅·공지를 확인했습니다.
       잔여석은 예매처 로그인 없이 볼 수 없어 좌석 수를 적지 않았습니다.
     --------------------------------------------------------- */
  var WEEKEND_STAGE_BODY = "<p>12월 셋째 주말, 서울은 영하로 내려간다. 토요일 낮 최고 0도, 일요일은 3도에 눈발이 섞인다는 예보다. 바깥에 오래 서 있기 어려운 날, 문을 여는 방들이 있다. 서초 예술의전당의 콘서트홀과 오페라극장, 남산 자락의 해오름극장, 대학로 소극장, 구의동 골목의 50석 살롱. 이번 주말 무대 다섯 편을 골랐고, 아이 손을 잡고 갈 발레 한 편을 더 붙였다. 값과 남은 자리까지 12월 17일 오후에 다시 확인했다.</p>\n<span class=\"wxcredit\"><a href=\"https://developer.apple.com/weatherkit/data-source-attribution/\" rel=\"nofollow noopener\">&#xF8FF; Weather</a></span>\n\n<p>표는 하루 사이에도 움직인다. 확인한 시각을 함께 적어 두었으니 예매 직전에 한 번 더 보시길.</p>\n\n<div class=\"tablewrap\">\n  <table class=\"overview\">\n    <caption>한눈에 보기 · 12월 19~20일</caption>\n    <thead>\n      <tr>\n        <th scope=\"col\">공연</th>\n        <th scope=\"col\">회차</th>\n        <th scope=\"col\">값</th>\n        <th scope=\"col\">예매 현황 (12/17 오후)</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <th scope=\"row\">예술의전당 토요콘서트 〈프리뷰 베토벤 — 장엄 미사〉</th>\n        <td>19일 17:00</td>\n        <td>40,000 / 20,000</td>\n        <td>예매 진행 중, 좌석 수는 로그인 후 확인</td>\n      </tr>\n      <tr>\n        <th scope=\"row\">연극 〈바닷마을 다이어리〉</th>\n        <td>19일 15:00·19:30<br />20일 14:00·18:30</td>\n        <td>R 88,000 / S 77,000 / A 55,000<br />프리뷰 40% → R 52,800 · A 33,000</td>\n        <td>19일 19:30 R110·S20·A2<br />20일 14:00 R15·S19·A3</td>\n      </tr>\n      <tr>\n        <th scope=\"row\">뮤지컬 〈하트셉수트〉</th>\n        <td>19일 19:00(개막)<br />20일 18:00</td>\n        <td>R 70,000 / S 50,000<br />프리뷰 40% → R 42,000 · S 30,000</td>\n        <td>19일 R15·S13<br />20일 R32·S16</td>\n      </tr>\n      <tr>\n        <th scope=\"row\">국립무용단 〈향연〉</th>\n        <td>19일·20일 15:00</td>\n        <td>VIP 70,000 / R 50,000 / S 30,000 / A 20,000</td>\n        <td>19일 A석 12석<br />20일 A석 29석</td>\n      </tr>\n      <tr>\n        <th scope=\"row\">살롱오페라 〈사랑의 묘약〉</th>\n        <td>19일 19:30<br />20일 17:30(폐막)</td>\n        <td>전석 30,000</td>\n        <td>두 회차 매진<br />(18일 19:30 · 14석)</td>\n      </tr>\n      <tr>\n        <th scope=\"row\">국립발레단 〈호두까기인형〉</th>\n        <td>19일 14:00·18:30<br />20일 14:00·18:30</td>\n        <td>R 120,000 / S 100,000 / A 60,000<br />B 30,000 / C 10,000<br />48개월~만 12세 30%(C석 제외)</td>\n        <td>예매 진행 중, 좌석 수는 로그인 후 확인</td>\n      </tr>\n    </tbody>\n  </table>\n</div>\n\n<h3>베토벤, 한 해의 끝에서</h3>\n<figure class=\"figure figure--inline figure--stage\" data-stage=\"beethoven\">\n  <img src=\"assets/weekend-stage-beethoven.jpg\" alt=\"따뜻한 조명 아래 오케스트라와 대규모 합창단이 함께 선 콘서트홀 무대를 객석 뒤에서 바라본 수채화 일러스트\" width=\"1344\" height=\"756\" loading=\"lazy\">\n  <figcaption><span class=\"cap\">합창과 오케스트라가 한자리에 서는 밤. 3층석 2만 원의 자리에서도 무대 전체가 한눈에 들어온다.</span> <span class=\"credit\">일러스트 · 시선마루 편집부</span></figcaption>\n</figure>\n\n<div class=\"spec\">\n  <div class=\"spec__row\"><div class=\"spec__key\">일시</div><div>12월 19일(토) 오후 5시 · 90분</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">장소</div><div>예술의전당 콘서트홀 — 서울 서초구 남부순환로 2406</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>일반석 40,000원 · 3층석 20,000원 (관람석 2,505석)</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">출연</div><div>지휘·해설 장윤성 · 소프라노 박재은 · 메조소프라노 신성희 · 테너 김정훈 · 베이스 송일도 · 노이오페라코러스 · 경기필하모닉오케스트라</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">프로그램</div><div>베토벤 〈장엄 미사〉 D장조 Op.123</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매·문의</div><div>예술의전당 홈페이지(sac.or.kr) · 1668-1352 · NOL 티켓. 좌석 잔여는 예매 화면에서 확인(로그인 필요)</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">관람</div><div>초등학생 이상 · 지연 관객은 중간 입장 없음</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">가는 길</div><div>3호선 남부터미널(예술의전당)역 5번 출구에서 걸어 5~10분, 또는 마을버스 서초22</div></div>\n</div>\n\n<p>2월부터 이어온 ‘2026 프리뷰 베토벤’의 마지막 무대다. 2027년 서거 200주년을 앞두고 교향곡과 협주곡을 차례로 세워 온 여정을, 독창 네 사람과 대규모 합창으로 닫는다. 지휘자 장윤성이 해설을 곁들이니 이 곡을 처음 듣는 사람도 흐름을 놓치지 않는다. 『장엄 미사』는 베토벤이 삶의 후반기에 완성한 작품이다. 신앙의 언어로 쓰였지만, 끝까지 남는 것은 인간을 향한 간절함이다.</p>\n\n<p>올해부터 토요콘서트는 오전 11시에서 오후 5시로 시간을 옮겼다. 해가 진 뒤 시작하는 음악회라 귀가 시간을 생각해야 하고, 늦으면 중간에 들여보내 주지 않는다. 넉넉히 20분은 일찍 도착하는 편이 좋다. 3층석이 2만 원이니, 서초에서 한 해를 정리하는 마음으로 앉아 있기 좋은 값이다.</p>\n\n<h3>바다가 보이는 집, 세 번째 겨울</h3>\n<figure class=\"figure figure--inline figure--stage\" data-stage=\"seaside\">\n  <img src=\"assets/weekend-stage-seaside.jpg\" alt=\"눈 내리는 겨울 바닷가의 목조 주택, 창문마다 따뜻한 불이 켜지고 그 안에 네 여인이 둘러앉은 수채화 일러스트\" width=\"1344\" height=\"756\" loading=\"lazy\">\n  <figcaption><span class=\"cap\">바다가 보이는 집, 그 안에 모인 네 자매. 눈 내리는 저녁 창문마다 불이 켜진다.</span> <span class=\"credit\">일러스트 · 시선마루 편집부</span></figcaption>\n</figure>\n\n<div class=\"spec\">\n  <div class=\"spec__row\"><div class=\"spec__key\">일시</div><div>12월 19일(토) 15:00·19:30 / 12월 20일(일) 14:00·18:30 · 110분, 인터미션 없음</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">장소</div><div>예술의전당 자유소극장 (같은 캠퍼스 안)</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>R석 88,000원 · S석 77,000원(2층 발코니 시야제한석, ‘시야제한 50%’ 권종 38,500원) · A석 55,000원</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">할인</div><div>프리뷰 40% — R석 52,800원 · A석 33,000원 (1인 4매). 같은 40%의 타임세일도 12월 20일까지 예매분에 적용</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">출연</div><div>사치 역 박효주·장희진·전소민 / 요시노 역 김재경·서예화·김려은 / 치카 역 류이재·소주연·이사계 / 스즈 역 유나·임하윤·김소율 · 연출 이준우 · 각색 황정은</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매 가능 좌석</div><div>12/17 오후 NOL 기준 — 19일 15:00 R48·S20·A1 / 19:30 R110·S20·A2 · 20일 14:00 R15·S19·A3 / 18:30 R125·S20·A8</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매·문의</div><div>NOL 티켓 1644-2620 · 예술의전당</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">관람</div><div>초등학생 이상</div></div>\n</div>\n\n<p>12월 17일 개막한 세 번째 시즌이다. 2023년 초연, 2025년 재연을 거쳐 다시 올린 무대에 황정은이 각색으로, 이준우가 연출로 이름을 얹었다. 바다가 보이는 가마쿠라 집에 네 자매가 살고, 막내가 들어오면서 생기는 일을 담담하게 따라간다. 사건을 크게 만들지 않고 사람 사이의 온도로 가는 작품이라, 문장의 결을 보는 사람에게 오래 남는다.</p>\n\n<p>이번 주말에 개막 할인이 붙는다. 예매 화면에서 프리뷰할인 40%를 고르면 R석이 5만2,800원, A석이 3만3,000원이 된다. 2층 발코니 S석은 시야제한 50% 권종을 고를 때 3만8,500원이다. 일요일 오후 2시가 가장 빠듯하니 그 회차를 노린다면 서둘러야 한다. 반대로 일요일 저녁 6시 30분은 아직 백 석 넘게 남아 있다.</p>\n\n<h3>왕좌를 둘러싼 두 여자</h3>\n<figure class=\"figure figure--inline figure--stage\" data-stage=\"hatshepsut\">\n  <img src=\"assets/weekend-stage-hatshepsut.jpg\" alt=\"황금빛 햇살이 쏟아지는 고대 이집트 신전, 왕좌 앞에 선 여자와 기둥 그늘 뒤에서 지켜보는 여자를 그린 수채화 일러스트\" width=\"1344\" height=\"756\" loading=\"lazy\">\n  <figcaption><span class=\"cap\">왕좌 앞에 선 여자와, 기둥 그늘에서 지켜보는 여자. 두 사람 사이의 거리가 이 작품의 긴장이다.</span> <span class=\"credit\">일러스트 · 시선마루 편집부</span></figcaption>\n</figure>\n\n<div class=\"spec\">\n  <div class=\"spec__row\"><div class=\"spec__key\">일시</div><div>12월 19일(토) 19:00 개막 / 12월 20일(일) 18:00 — 개막 주말은 정규 시간표(토 15시·19시, 일 14시·18시)와 다르다</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">장소</div><div>예스24아트원 2관 — 서울 종로구 대학로12길 83</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>R석 70,000원 · S석 50,000원 · 프리뷰 40%(12월 19~23일 공연 예매 시) → R 42,000원 · S 30,000원</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">출연</div><div>19일 신의정(하트셉수트)·최수현(아문) / 20일 전성민·박소은</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매 가능 좌석</div><div>12/17 오후 티켓링크 기준 — 19일 R15·S13 / 20일 R32·S16</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매·문의</div><div>티켓링크(ticketlink.co.kr/product/67091) · 클립서비스 1577-3363</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">관람</div><div>90분, 인터미션 없음, 만 14세 이상</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">가는 길</div><div>4호선 혜화역 2번 출구에서 286m, 걸어 5분. 건물 주차 없음</div></div>\n</div>\n\n<p>고대 이집트의 여성 파라오 하트셉수트와, 복수를 꿈꾸는 여인을 맞세운 창작뮤지컬이 12월 19일 개막한다. 2025년 초연에 이은 두 번째 시즌이다. 왕좌를 둘러싼 두 여자의 자리 다툼은, 권한과 이름을 오래 다뤄 온 사람에게 곱씹을 대목을 남긴다.</p>\n\n<p>90분이면 저녁 7시에 앉아 9시 전에 나올 수 있다. 개막 주간에는 40% 할인이 붙어 S석이 3만 원, R석이 4만2,000원이 된다. 남은 자리는 많지 않다. 19일은 R석 15석, S석 13석뿐이다.</p>\n\n<h3>사계절로 풀어낸 한국춤</h3>\n<figure class=\"figure figure--inline figure--stage\" data-stage=\"hyangyeon\">\n  <img src=\"assets/weekend-stage-hyangyeon.jpg\" alt=\"봄여름가을겨울 네 계절로 나뉜 무대 위에서 붉고 푸른 한복 소매를 휘날리는 한국춤과 북춤을 그린 수채화 일러스트\" width=\"1344\" height=\"756\" loading=\"lazy\">\n  <figcaption><span class=\"cap\">봄여름가을겨울, 한 해를 춤으로 풀어낸 무대. 50여 명의 무용수가 사계절을 잇는다.</span> <span class=\"credit\">일러스트 · 시선마루 편집부</span></figcaption>\n</figure>\n\n<div class=\"spec\">\n  <div class=\"spec__row\"><div class=\"spec__key\">일시</div><div>12월 19일(토)·20일(일) 오후 3시 · 100분, 휴식 없음</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">장소</div><div>국립극장 해오름극장 — 서울 중구 장충단로 59</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>VIP 70,000 / R 50,000 / S 30,000 / A 20,000원</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">연출</div><div>총예술감독 조흥동 · 연출·시노그라피 정구호 · 안무 이매방·조흥동·김영숙·양성옥</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매 가능 좌석</div><div>12/17 오후 국립극장 기준 — 19일 A석 12석 / 20일 A석 29석. VIP·R·S는 매진</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매·문의</div><div>국립극장 홈페이지(ntok.go.kr) · 02-2280-4114 · NOL 티켓</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">관람</div><div>초등학생 이상(2019년 12월 31일 이전 출생)</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">가는 길</div><div>3호선 동대입구역 6번 출구에서 걸어 10~15분(오르막). 공연 1시간 전부터 20분 전까지 역 앞에서 셔틀버스</div></div>\n</div>\n\n<p>2015년 초연 뒤 연일 매진으로 ‘한국춤 신드롬’을 일으킨 작품이 개막 주말을 맞는다. 종묘제례의 궁중무용과 바라춤 같은 의식무, 장구춤을 봄여름가을겨울로 풀어내고, 50여 명의 무용수가 무대에 오른다. 무용을 잘 모르더라도 사계절이라는 뼈대가 있어 따라가기 쉽다.</p>\n\n<p>다만 개막 회차라 좋은 자리는 이미 나갔다. 19일은 A석 12석, 20일도 A석 29석이 남은 전부다. A석 2만 원으로도 괜찮다면 20일 오후 3시가 19일보다 여유가 있다. 남산 오르막이 부담스러우면 역 앞에서 서는 셔틀을 타면 된다.</p>\n\n<h3>50석 방에서 울리는 사랑의 묘약</h3>\n<figure class=\"figure figure--inline figure--stage\" data-stage=\"salon\">\n  <img src=\"assets/weekend-stage-salon.jpg\" alt=\"따뜻한 조명 아래 그랜드피아노와 나무 의자 몇 개가 놓인 작은 살롱 음악방, 창밖은 눈 내리는 겨울 저녁인 수채화 일러스트\" width=\"1152\" height=\"864\" loading=\"lazy\">\n  <figcaption><span class=\"cap\">50석 방을 객석으로 바꾼 살롱 오페라. 무대와 객석 사이의 거리가 몇 걸음도 되지 않는다.</span> <span class=\"credit\">일러스트 · 시선마루 편집부</span></figcaption>\n</figure>\n\n<div class=\"spec\">\n  <div class=\"spec__row\"><div class=\"spec__key\">일시</div><div>12월 19일(토) 19:30(A팀) / 12월 20일(일) 17:30(B팀·폐막) · 90분</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">장소</div><div>자양스테이션(파리뮤직포럼) — 서울 광진구 자양로11길 18, 지하 1층</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>전석 30,000원 (객석 50석)</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">출연</div><div>아디나 박은영·정예진 / 네모리노 김은교·오광석 / 벨꼬레 김대은·홍승범 / 돌까마라 백진호·박범 / 잔넷타 최윤서·정민승 · 음악감독 김은교 · 음악코치 홍성미·윤여진</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매 현황</div><div>12/17 오후 네이버 예약 기준 — 19일·20일 모두 매진. 12월 18일(금) 19:30 회차에 14석</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매·문의</div><div>네이버 예약(booking.naver.com/booking/5/bizes/1750713) · 02-458-4840</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">관람</div><div>만 7세 이상</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">가는 길</div><div>2호선 구의역 4번 출구에서 404m. 주차 불가</div></div>\n</div>\n\n<p>대극장에서는 들을 수 없는 가수의 떨림과 숨결까지 들리는 살롱 오페라다. 2024 시즌 〈카르멘 튜즈데이〉에 이은 2026 시즌 작품으로, 순박한 시골 청년 네모리노와 지주 아디나, 약장수 둘까마라가 엮는 도니체티의 희극오페라를 피아노 반주로 올린다. 50석 방에서는 무대와 객석 사이가 몇 걸음도 되지 않는다.</p>\n\n<p>문제는 표다. 12월 17일 오후 네이버 예약 화면에서 이번 주말 두 회차는 이미 매진으로 잠겨 있었다. 일요일 5시 30분은 이 공연의 마지막 무대다. 취소표를 기다리거나, 하루 앞선 18일(금) 저녁 7시 30분 회차로 날을 옮기는 수밖에 없다. 3만 원, 90분, 지하철로 닿는 거리니 금요일 저녁을 내줄 수 있다면 이 편이 낫다.</p>\n\n<h3>아이 손을 잡고 앉을 한 편 더</h3>\n<figure class=\"figure figure--inline figure--stage figure--stageposter\" data-stage=\"nutcracker\">\n  <img src=\"assets/poster-knballet-nutcracker-2026.jpg\" alt=\"국립발레단 〈호두까기 인형〉 2026 공식 포스터 — 짙은 초록 바탕에 붉은 필기체 The Nutcracker, 가운데 붉은 제복을 입은 호두까기 병정이 서 있다\" width=\"900\" height=\"1298\" loading=\"lazy\">\n  <figcaption><span class=\"cap\">국립발레단 〈호두까기 인형〉 공식 포스터. 12월 27일까지 예술의전당 오페라극장에서 이어지는 무대다.</span> <span class=\"credit\">포스터 · 국립발레단 제공</span></figcaption>\n</figure>\n\n<div class=\"spec\">\n  <div class=\"spec__row\"><div class=\"spec__key\">일시</div><div>12월 19일(토)·20일(일) 오후 2시·6시 30분 · 120분(1막 50분·휴식 20분·2막 50분)</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">장소</div><div>예술의전당 오페라극장 — 서울 서초구 남부순환로 2406 (관람석 2,270석)</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>R 120,000 / S 100,000 / A 60,000 / B 30,000 / C 10,000원. 48개월~만 12세 어린이는 R~B석 30%(R 84,000·S 70,000·A 42,000·B 21,000원), C석은 할인 없음</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">출연</div><div>지휘 필립 엘리스 · 국립심포니오케스트라 / 안무 유리 그리고로비치 · 무대·의상 시몬 비르살라제 · 단장 겸 예술감독 김주원</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">캐스팅</div><div>주말 네 회차 ‘마리’·‘왕자’ — 19일 14:00 엄나윤·나대한 / 19일 18:30 박예은·김윤 / 20일 14:00 한나래·곽동현 / 20일 18:30 박슬기·허서명</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">공지</div><div>19일 18:30 회차는 당초 ‘마리’ 역이 안수연이었으나 무용수 부상으로 박예은으로 바뀌었다. 이 회차를 예매한 관객은 공연 전날까지 수수료 없이 환불받을 수 있다(예매처 고객센터로 연락)</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매·문의</div><div>예술의전당(sac.or.kr) 1668-1352 · NOL 티켓 1544-1555 · 예스24 1544-6399</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매 현황</div><div>12/17 오후 — 주말 네 회차 모두 예매 진행 중. 남은 좌석 수는 예매처 로그인 없이 확인할 수 없어 적지 않았다. 12월 11·12·15일은 전관 대관으로 판매가 닫혔다</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">관람</div><div>48개월 이상 · 미취학 어린이는 성인 보호자와 함께, 1인 1티켓. 나이를 확인할 서류(의료보험증 등)를 지참하지 않으면 보호자가 함께 있어도 입장할 수 없다</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">가는 길</div><div>3호선 남부터미널(예술의전당)역 5번 출구에서 걸어 5~10분. 공연장 주차는 혼잡하다</div></div>\n</div>\n\n<p>2000년부터 예술의전당과 국립발레단이 매년 겨울 함께 올려 온 무대다. 볼쇼이발레단을 33년 이끈 유리 그리고로비치의 안무로, 마리가 호두까기인형을 선물받는 크리스마스 이브에서 시작해 사탕 요정과 꽃의 왈츠로 끝난다. 음악은 차이콥스키, 지휘는 필립 엘리스, 연주는 국립심포니오케스트라가 맡는다.</p>\n\n<p>이번 주말 네 회차 모두 예매가 열려 있다. R석 12만 원은 가족 단위에 부담이지만, 어린이 할인 30%를 쓰면 B석이 2만 1,000원이고 C석은 1만 원이다. 다만 C석에는 어떤 할인도 붙지 않는다. 48개월이 되지 않으면 표가 있어도 들어갈 수 없으니 아이 나이를 먼저 확인하는 편이 좋다. 19일 저녁 6시 30분 회차는 ‘마리’ 역이 안수연에서 박예은으로 바뀌었다. 무용수 부상에 따른 변경이고, 이 회차를 예약한 관객은 공연 전날까지 수수료 없이 표를 되돌릴 수 있다.</p>\n\n<p>전석이 다 나간 회차에만 시야제한석이 풀린다. 남은 자리는 예매처 화면에서 회차를 고른 뒤에 보이니, 좌석 수는 예매처에서 직접 확인하시길.</p>\n\n<h3>이번 주말, 어떻게 앉을까</h3>\n<p>토요일 하루에 두 편을 보려면 예술의전당이 편하다. 오후 5시 토요콘서트가 90분 만에 끝나고, 같은 캠퍼스 자유소극장에서 7시 30분에 연극이 시작한다. 두 건물 사이는 걸어 5분, 저녁을 먹을 시간이 한 시간 남는다. 다만 연극 3시 회차와 콘서트는 10분 차이라 겹친다. 아이와 함께라면 토요일 오후가 좋다. 오페라극장 발레가 2시에 시작해 4시에 끝나고, 같은 캠퍼스 콘서트홀에서 5시에 토요콘서트가 열린다. 한 시간이면 저녁을 먹고 건물을 옮겨 앉을 수 있다.</p>\n\n<p>일요일은 2시 연극으로 문을 열고, 4시 무렵 나와 늦은 점심을 먹은 뒤 저녁을 고르면 된다. 대학로 6시 〈하트셉수트〉나 구의동 5시 30분 〈사랑의 묘약〉. 후자는 표가 있을 때의 이야기다.</p>\n\n<p>표가 남은 순서대로 잡는 게 먼저다. 〈향연〉은 A석뿐이고, 〈하트셉수트〉도 19일은 서른 석을 넘지 않는다. 서초와 대학로는 지하철로 이어지지만 이동에 시간이 걸리니, 같은 날 두 편을 볼 때는 사이를 넉넉히 두는 편이 좋다.</p>\n\n<h3>출처와 확인</h3>\n<ul class=\"sources\">\n  <li>예술의전당 토요콘서트 – 프리뷰 베토벤(12월) 상세 · <a href=\"https://www.sac.or.kr/site/main/show/show_view?SN=80174\" rel=\"nofollow noopener\" target=\"_blank\">sac.or.kr/site/main/show/show_view?SN=80174</a></li>\n  <li>예술의전당 보도자료 「베토벤의 명작을 만나는 시간, 예술의전당 토요콘서트」(2026. 11. 11.) · <a href=\"https://www.sac.or.kr/site/main/board/pressrelease/319465\" rel=\"nofollow noopener\" target=\"_blank\">sac.or.kr/site/main/board/pressrelease/319465</a></li>\n  <li>예술의전당 오시는 길 · <a href=\"https://app.sac.or.kr/my/cs/directions\" rel=\"nofollow noopener\" target=\"_blank\">app.sac.or.kr/my/cs/directions</a></li>\n  <li>NOL 티켓 연극 〈바닷마을 다이어리〉 · <a href=\"https://nol.yanolja.com/ticket/products/26017001\" rel=\"nofollow noopener\" target=\"_blank\">nol.yanolja.com/ticket/products/26017001</a></li>\n  <li>티켓링크 뮤지컬 〈하트셉수트〉 · <a href=\"https://www.ticketlink.co.kr/product/67091\" rel=\"nofollow noopener\" target=\"_blank\">ticketlink.co.kr/product/67091</a></li>\n  <li>국립극장 국립무용단 〈향연〉 공연안내 · <a href=\"https://www.ntok.go.kr/dance/pm/prfmng/performanceDetail.do?mi=21205&amp;perfId=267178\" rel=\"nofollow noopener\" target=\"_blank\">ntok.go.kr (perfId=267178)</a></li>\n  <li>국립극장 오시는 길 · <a href=\"https://www.ntok.go.kr/ntok/lm/location/locationMapView.do?mi=21040\" rel=\"nofollow noopener\" target=\"_blank\">ntok.go.kr/ntok/lm/location/locationMapView.do?mi=21040</a></li>\n  <li>네이버 예약 〈도니제티의 사랑의 묘약〉 · <a href=\"https://booking.naver.com/booking/5/bizes/1750713\" rel=\"nofollow noopener\" target=\"_blank\">booking.naver.com/booking/5/bizes/1750713</a></li>\n  <li>서울문화포털 예스24아트원 공연장 안내(교통) · <a href=\"https://culture.seoul.go.kr/culture/culture/cultureSpace/view.do?facCode=102381&amp;menuNo=200119\" rel=\"nofollow noopener\" target=\"_blank\">culture.seoul.go.kr (facCode=102381)</a></li>\n  <li>공연예술통합전산망(KOPIS) 공연·공연장 정보(자양스테이션 객석 50석) · <a href=\"https://kopis.or.kr/por/db/pblprfr/pblprfrView.do?menuId=MNU_00020&amp;mt20Id=PF303103\" rel=\"nofollow noopener\" target=\"_blank\">kopis.or.kr (PF303103)</a></li>\n  <li>예술의전당 국립발레단 〈호두까기인형〉 상세·캐스팅 변경 안내 · <a href=\"https://www.sac.or.kr/site/main/show/show_view?SN=86292\" rel=\"nofollow noopener\" target=\"_blank\">sac.or.kr/site/main/show/show_view?SN=86292</a></li>\n  <li>NOL 티켓 국립발레단 〈호두까기인형〉(가격·할인·공지) · <a href=\"https://nol.yanolja.com/ticket/products/26015601\" rel=\"nofollow noopener\" target=\"_blank\">nol.yanolja.com/ticket/products/26015601</a></li>\n  <li>국립발레단 홈페이지(회차별 배역표·공지) · <a href=\"https://www.korean-national-ballet.kr/\" rel=\"nofollow noopener\" target=\"_blank\">korean-national-ballet.kr</a></li>\n</ul>\n\n<p class=\"note\">이 기사는 2026년 12월 17일 오후 각 공연장과 예매처의 공식 페이지에서 확인한 내용으로 썼습니다. 회차·가격·남은 좌석은 하루 사이에도 달라지니 예매 전에 한 번 더 확인하시기 바랍니다. 〈호두까기인형〉의 회차별 남은 좌석과 토요콘서트 좌석은 예매처 로그인 없이 볼 수 없어 좌석 수를 적지 않았습니다. 대표 이미지와 본문 일러스트 다섯 장은 이 기사를 위해 새로 그린 것이며, 국립발레단 〈호두까기인형〉 소개 부분에는 국립발레단이 보내 주신 공식 포스터를 실었습니다(포스터 · 국립발레단 제공). 2026년 12월 24일 포스터 게재 허락을 받아 그날까지 쓰던 일러스트를 공식 포스터로 바꿨습니다.</p>\n\n<p class=\"sign\">— 글 · 시선마루 편집부 · 2026. 12. 17.</p>\n";

  /* 2026-12-18 인물 인터뷰 — 레드클래식 안희정 대표 (review-interview-anhuijeong-20261218) */
  var INTERVIEW_ANHUIJEONG_BODY = "<p class=\"lede\">“익숙한 소재로 익숙하지 않은 이야기를 하고 싶었습니다.” 〈화이트 라이 크리스마스〉를 처음 구상하게 된 계기를 묻자 안희정 대표가 한 말이다.</p>\n\n<figure class=\"figure figure--shorts\">\n  <video src=\"assets/siseonmaru-anhuijeong-shorts-20261220.mp4\" poster=\"assets/interview-anhuijeong-profile.jpg\" width=\"1080\" height=\"1920\" controls playsinline preload=\"metadata\" aria-label=\"시선마루 쇼츠로 보는 안희정 대표 인터뷰 (41초)\"></video>\n  <figcaption>▶ 시선마루 쇼츠로 보는 안희정 대표 인터뷰 (41초)<span class=\"shorts__credit\"> · 사진 레드클래식 제공</span></figcaption>\n</figure>\n\n<p>안 대표는 클래식 피아니스트로 활동하며 음악이 지닌 아름다움과 감동을 더 많은 사람과 나누고 싶었다고 한다. 클래식 음악을 어렵게 느끼는 이들도 조금 더 쉽고 친근하게 클래식을 경험할 수 있도록 한 것이 공연 기획의 출발점이었다. 안 대표가 이끄는 레드클래식은 클래식 음악의 정통성을 기반으로 연극·뮤지컬·무용·미디어아트 등 장르의 경계를 넘어 새로운 예술적 경험을 만들어가는 공연예술 기획·제작 단체다. 슬로건은 ‘Taste the Arts’다.</p>\n\n<p>〈화이트 라이 크리스마스〉는 작곡가가 이전에 피노키오와 한 소녀를 소재로 만들었던 짧은 리딩 공연에서 시작됐다. 새로운 작품을 구상하던 중 그 공연에서 가능성을 발견한 안 대표는 창작진과 함께 이야기의 구조와 인물의 관계를 넓혀 갔고, 소녀에게는 성냥팔이 소녀라는 또 다른 고전 인물의 서사를 부여했다. 진짜 사람이 되기를 꿈꾸는 피노키오와 인간다운 삶의 온기를 바라는 성냥팔이 소녀. 서로 다른 결핍과 소망을 가진 두 인물이 클래식 선율과 노래, 연기가 어우러지는 한 무대에서 만난다. 이 무대를 기획·제작한 레드클래식의 안희정 대표를 서면으로 만났다.</p>\n\n<figure class=\"figure figure--inline figure--stage\">\n  <img src=\"assets/interview-anhuijeong-stage.jpg?v=20261218-rot\" alt=\"소월아트홀 무대 위 〈화이트 라이 크리스마스〉 화면 앞으로 피아노와 의자, 크리스마스트리와 곰인형 소품이 놓여 있고 객석이 관객으로 가득 찬 공연 현장\" width=\"1344\" height=\"1344\" loading=\"lazy\" decoding=\"async\">\n  <figcaption><span class=\"cap\">소월아트홀에서 진행된 〈화이트 라이 크리스마스〉 공연 현장. 레드클래식에 따르면 여섯 차례 공연 모두 객석을 가득 채웠다.</span> <span class=\"credit\">사진 · 레드클래식 제공</span></figcaption>\n</figure>\n\n<h3>여섯 번의 무대, 레드클래식이 밝힌 약 3,000명의 관객</h3>\n<div class=\"qa\">\n<p class=\"q\">Q. 2026 공연봄날에 지원한 253개 작품 가운데 선정되어 소월아트홀에서 〈화이트 라이 크리스마스〉를 선보이셨습니다. 실제 공연에서 관객들의 반응은 어땠나요?</p>\n<div class=\"a\">\n<p>이번 〈화이트 라이 크리스마스〉는 소월아트홀에서 진행된 여섯 차례의 공연 모두 객석을 가득 채우며 약 3,000명의 관객과 만날 수 있었습니다.</p><p>레드클래식은 올해로 네 번째 공연봄날을 함께하고 있습니다. 그동안 클래식 음악과 프로젝션 맵핑을 활용한 〈클래식x미디어아트 인생그림책〉으로 학생 관객들에게 많은 사랑을 받았는데, 올해는 클래식과 뮤지컬을 융합한 창작 음악극으로 또 한 번 좋은 반응을 얻을 수 있어 뜻깊었습니다.</p><p>공연 이후 관객분들이 남겨주신 후기를 읽으면서 특히 인상적이었던 것은 작품을 감상하는 관점이 다양했다는 점입니다. 클래식 피아노 선율과 배우들의 노래, 연기가 어우러지는 무대에 대한 호평도 있었고, 작품 속 인물의 선택과 행동에 대해 자신의 생각을 풀어낸 후기도 있었습니다.</p><p>클래식 음악을 기반으로 다양한 형태의 창작 작품을 선보이고 있는데, 이번 공연에서도 관객들이 음악과 이야기를 함께 즐기고 작품이 던지는 질문에 공감해 주셨다는 점이 제작자로서 무엇보다 기뻤습니다.</p>\n</div>\n</div>\n\n<blockquote class=\"pullquote\"><p>관객들이 음악과 이야기를 함께 즐기고 작품이 던지는 질문에 공감해 주셨다는 점이 제작자로서 무엇보다 기뻤습니다.</p><cite>— 안희정 레드클래식 대표</cite></blockquote>\n\n<h3>‘Taste the Arts’ — 클래식의 정통성 위에서</h3>\n<div class=\"qa\">\n<p class=\"q\">Q. 제작자로서의 감동이 더욱 컸겠습니다. 레드클래식은 어떤 회사인가요?</p>\n<div class=\"a\">\n<p>레드클래식은 클래식 음악의 정통성을 기반으로 장르의 경계를 넘어 새로운 예술적 경험을 만들어가는 공연예술 기획, 제작 단체입니다.</p><p>클래식 피아니스트로 활동하면서 음악이 지닌 아름다움과 감동을 더 많은 사람과 나누고 싶었습니다. 클래식 음악을 어렵게 느끼는 분들이 조금 더 쉽고 친근하게 클래식 음악을 경험할 수 있도록 하고자 시작한 것이 공연 기획의 출발점이었습니다. 누구나 자신의 감각과 경험을 통해 예술을 향유할 수 있기를 바라는 마음은 레드클래식의 슬로건인 ‘Taste the Arts’에도 담겨 있습니다.</p><p>이러한 생각은 클래식 음악을 연극, 뮤지컬, 무용, 미디어아트 등 다양한 예술 장르와 결합하는 창작 작업으로 이어졌습니다. 각 장르의 고유한 예술성과 전문성을 존중하면서 서로의 표현 가능성을 확장하는 작품을 만들어가고 있습니다. 저희에게 장르의 융합은 이야기를 전달하는 하나의 방법이며, 그 이야기의 중심에는 언제나 사람이 있습니다.</p>\n</div>\n</div>\n\n<blockquote class=\"pullquote\"><p>장르의 융합은 이야기를 전달하는 하나의 방법이며, 그 이야기의 중심에는 언제나 사람이 있습니다.</p><cite>— 안희정 레드클래식 대표</cite></blockquote>\n\n<h3>익숙한 소재로, 익숙하지 않은 이야기</h3>\n<div class=\"qa\">\n<p class=\"q\">Q. 〈화이트 라이 크리스마스〉를 처음 구상하시게 된 계기가 궁금합니다.</p>\n<div class=\"a\">\n<p>익숙한 소재로 익숙하지 않은 이야기를 하고 싶었습니다.</p><p>새로운 작품을 구상하던 중 작곡가가 이전에 피노키오와 한 소녀를 소재로 제작했던 짧은 리딩 공연을 접하게 되었습니다. 그 안에서 새로운 작품으로 발전시킬 수 있는 가능성을 발견했고, 창작진과 함께 이야기의 구조와 인물의 관계를 확장해 나가기 시작했습니다.</p><p>그 과정에서 소녀에게 성냥팔이 소녀라는 또 다른 고전 속 인물의 서사를 부여하고, 제페토와 다양한 인형 캐릭터를 등장시키며 작품의 세계를 더욱 풍성하게 만들었습니다.</p><p>진짜 사람이 되기를 꿈꾸는 피노키오와 인간다운 삶의 온기를 바라는 성냥팔이 소녀. 서로 다른 결핍과 소망을 가진 두 인물의 만남을 통해 관객들이 익숙하게 알고 있던 고전 속에서 새로운 이야기와 질문을 발견할 수 있기를 바랐습니다.</p>\n</div>\n</div>\n\n<h3>선의의 거짓말, 그 선택에 담긴 마음</h3>\n<div class=\"qa\">\n<p class=\"q\">Q. 제목의 ‘화이트 라이(선의의 거짓말)’가 이 작품에서는 어떤 의미로 다가오는지, 관객들에게 가장 전하고 싶었던 메시지는 무엇인가요?</p>\n<div class=\"a\">\n<p>진짜 사람이 되기 위해 거짓말을 해서는 안 되는 피노키오가 누군가를 위해 거짓말을 해야 한다면 어떤 선택을 할까요?</p><p>〈화이트 라이 크리스마스〉는 이러한 역설적인 상황을 통해 무엇이 우리를 진정으로 인간답게 만드는지 질문하는 작품입니다. 거짓말이라는 행위 자체의 옳고 그름을 넘어, 그 선택에 담긴 마음을 들여다보고 싶었습니다.</p><p>기술의 발전으로 세상은 빠르게 변화하고 있지만, 사랑받고 싶은 마음, 누군가와 연결되고 싶은 마음, 타인의 아픔에 공감하는 마음은 시대가 변해도 달라지지 않는다고 생각합니다. 실제로 공연 이후 선의의 거짓말이 과연 옳은 선택인지 고민하며 자신의 생각을 풀어낸 관객 후기도 있었습니다. 작품이 던진 질문이 공연이 끝난 이후에도 이어지고 있다는 점이 인상적이었습니다.</p><p>결국 이 작품을 통해 이야기하고 싶었던 것은 거짓말 자체보다는 사람을 향한 마음입니다. 하나의 정답을 제시하기보다는 관객들이 각자의 삶 속에서 소중한 사람과 관계를 돌아보고, 진정한 인간다움의 의미를 생각해 볼 수 있기를 바랐습니다.</p>\n</div>\n</div>\n\n<blockquote class=\"pullquote\"><p>결국 이 작품을 통해 이야기하고 싶었던 것은 거짓말 자체보다는 사람을 향한 마음입니다.</p><cite>— 안희정 레드클래식 대표</cite></blockquote>\n\n<h3>클래식과 극, 경계를 넘는 무대</h3>\n<div class=\"qa\">\n<p class=\"q\">Q. 레드클래식은 평소 살롱 콘서트나 클래식 전통을 넘나드는 무대를 꾸준히 만들어 오셨는데, 이번 작품에서도 클래식 피아노 선율과 배우들의 노래·연기가 어우러진 점이 인상적이었습니다. 음악과 극을 결합할 때 가장 신경 쓰신 부분은 무엇인가요?</p>\n<div class=\"a\">\n<p>가장 중요하게 생각한 것은 뮤지컬의 극적 전달력을 살리면서도 클래식 음악이 지닌 고유의 깊이와 울림을 잃지 않는 것이었습니다.</p><p>이번 작품에서는 뮤지컬 작가와 작곡가의 창작 역량에 레드클래식의 클래식 음악적 전문성을 결합했습니다. 기존 클래식 음악이 단순한 배경음악에 머무르지 않고 인물의 감정과 극의 흐름을 이끌어갈 수 있도록 음악과 장면의 관계를 중요하게 고려했습니다. 특히 작곡가는 기존 클래식 작품과 편곡, 새롭게 창작한 음악을 유기적으로 연결해 작품 전체에 음악적 통일성을 더해주었습니다.</p><p>로시니의 오페라 〈세비야의 이발사〉 중 ‘Zitti, zitti, piano, piano’를 활용한 장면이 대표적인 예입니다. 원곡이 지닌 위트와 리듬감은 극적 재미를 더하고, 관객은 이야기에 몰입하는 과정에서 자연스럽게 오페라 음악의 매력을 경험하게 됩니다.</p><p>클래식 음악을 통해 극의 표현력을 확장하고, 극을 통해 클래식 음악을 새로운 방식으로 경험하게 하는 것. 그것이 레드클래식이 추구하는 장르 융합의 방향입니다.</p>\n</div>\n</div>\n\n<h3>객석 안의 아이와 어른</h3>\n<div class=\"qa\">\n<p class=\"q\">Q. 이번 공연이 청소년과 가족 관객이 함께 보는 무대였는데, 객석에서 특별히 기억에 남는 반응이나 에피소드가 있었나요? 아이들과 어른들이 느끼는 포인트가 달랐을 것 같은데요.</p>\n<div class=\"a\">\n<p>공연봄날은 학생들이 직접 공연장을 찾아 수준 높은 공연예술을 경험할 수 있도록 마련된 사업인데, 올해는 처음으로 가족과 함께 관람할 수 있는 기회도 마련되었습니다. 덕분에 초등학생부터 고등학생, 어린아이부터 부모님까지 폭넓은 연령층의 관객을 만날 수 있었습니다.</p><p>피노키오를 응원하는 아이들의 목소리와 이야기에 몰입해 눈물을 흘리는 아이들과 부모님들의 모습이 기억에 남습니다. 특히 가족 관람 회차에서 다음에 펼쳐질 장면을 미리 이야기하는 아이들이 있었는데, 이미 공연을 관람한 아이들이 다시 찾아온 것 같아 무척 반갑고 기뻤습니다.</p><p>아이들이 인물과 이야기에 몰입하며 즉각적인 반응을 보여주었다면, 어른들은 작품 속 관계와 선택의 의미를 자신의 삶에 비추어 감상하기도 했습니다. 아이를 위해 공연을 보러 왔지만 어른인 자신에게도 많은 생각할 거리를 남겨준 작품이었다는 후기도 기억에 남습니다.</p><p>저는 좋은 가족 공연이란 모든 세대가 같은 감동을 느끼는 공연이 아니라, 하나의 작품 안에서 각자의 감동을 발견할 수 있는 공연이라고 생각합니다. 이번 공연을 통해 그러한 가능성을 다시 한번 확인할 수 있었습니다.</p>\n</div>\n</div>\n\n<figure class=\"figure figure--inline figure--stage\">\n  <img src=\"assets/interview-anhuijeong-shoot.jpg?v=20261218-rot\" alt=\"소월아트홀 무대 위에 카메라와 조명을 세우고 촬영이 진행 중인 현장 — 분홍색 정장을 입은 안희정 대표가 의자에 앉아 있고 앞쪽 객석에 스태프들이 보인다\" width=\"1344\" height=\"1008\" loading=\"lazy\" decoding=\"async\">\n  <figcaption><span class=\"cap\">무대 위에서 진행된 인터뷰 촬영 현장.</span> <span class=\"credit\">사진 · 레드클래식 제공</span></figcaption>\n</figure>\n\n<blockquote class=\"pullquote\"><p>좋은 가족 공연이란 모든 세대가 같은 감동을 느끼는 공연이 아니라, 하나의 작품 안에서 각자의 감동을 발견할 수 있는 공연이라고 생각합니다.</p><cite>— 안희정 레드클래식 대표</cite></blockquote>\n\n<h3>내년, 그리고 베토벤 서거 200주년</h3>\n<div class=\"qa\">\n<p class=\"q\">Q. 연말을 지나 내년에는 레드클래식에서 어떤 새로운 무대나 프로젝트를 준비하고 계신지 살짝 들려주실 수 있을까요?</p>\n<div class=\"a\">\n<p>내년에는 그동안 제작해 온 어린이 음악극을 비롯한 기존 창작 레퍼토리의 완성도를 높이고, 보다 다양한 무대에서 관객들과 만날 수 있도록 준비하고 있습니다. 한 번의 공연으로 끝나는 것이 아니라 지속적으로 발전하고 사랑받을 수 있는 레퍼토리를 구축하는 것 역시 레드클래식의 중요한 과제입니다.</p><p>또한 2027년 베토벤 서거 200주년을 맞아 그의 음악과 삶을 조명하는 공연도 구상하고 있습니다. 위대한 작곡가로서의 베토벤뿐만 아니라 한 인간으로서 그가 겪었던 고뇌와 삶에 대한 의지를 이야기하고 싶습니다.</p><p>지금은 수많은 자극과 콘텐츠가 넘쳐나지만, 충분히 느끼고 생각하기도 전에 모든 것이 빠르게 소비되고 잊히는 시대인 것 같습니다. 그런 시대를 살아가면서 수백 년이 지나도 변함없이 사랑받고, 다시 마주할 때마다 새로운 감동을 주는 고전의 힘을 더욱 깊이 느끼게 됩니다.</p><p>저는 클래식 음악이 지닌 그 힘을 믿습니다. 앞으로도 클래식의 본질을 지키면서 사람의 마음에 닿는 작품을 만들어가고 싶습니다. 더 강렬한 자극보다는 더 깊은 울림을 주고, 관객이 잠시 머물러 느끼고 생각할 수 있는 공연, 그리고 무대의 막이 내린 이후에도 오래도록 여운이 남는 작품을 준비해 나가겠습니다.</p>\n</div>\n</div>\n\n<h3>독자에게 — 자신만의 방식으로 예술을 즐기길</h3>\n<div class=\"qa\">\n<p class=\"q\">Q. 마지막으로 문화예술정보지 《시선마루》 독자분들과 공연을 사랑하는 분들께 따뜻한 인사 한마디 부탁드립니다.</p>\n<div class=\"a\">\n<p>레드클래식의 슬로건인 ‘Taste the Arts’처럼 예술은 누군가의 해석이나 정해진 기준이 아니라 자신의 감각과 경험으로 즐길 때 더욱 특별해진다고 생각합니다.</p><p>《시선마루》 독자 여러분께서도 일상 속에서 자신만의 방식으로 예술을 즐기는 순간이 많아지기를 바랍니다.</p><p>올 한 해 공연장에서 함께해 주신 모든 분께 감사드리며, 새해에도 좋은 작품으로 찾아뵙겠습니다. 따뜻하고 행복한 연말 보내시기를 바랍니다.</p>\n</div>\n</div>\n\n<blockquote class=\"pullquote\"><p>‘Taste the Arts’처럼 예술은 누군가의 해석이나 정해진 기준이 아니라 자신의 감각과 경험으로 즐길 때 더욱 특별해진다고 생각합니다.</p><cite>— 안희정 레드클래식 대표</cite></blockquote>\n\n<p class=\"note\">이 인터뷰는 서면으로 진행했습니다. 안희정 대표가 2026년 12월 18일 보내 주신 답변을 바탕으로 정리했고, 사진은 레드클래식에서 제공했습니다.</p>\n\n<p class=\"sign\">— 정리 · 시선마루 편집부 · 2026. 12. 18.</p>";

  var INTERVIEW_KOMABOOK_BODY = "<p class=\"lede\" id=\"intro\">“For Children으로 기울어진 사회에 By Children이 필요하다고 생각했습니다.”</p>\n\n<figure class=\"figure figure--shorts\">\n<video src=\"assets/siseonmaru-komabook-shorts-20261223.mp4\" poster=\"assets/interview-komabook-07.jpg\" width=\"1080\" height=\"1920\" controls playsinline preload=\"metadata\" aria-label=\"시선마루 쇼츠로 보는 책방 꼬마 KOMA 인터뷰 (48초)\"></video>\n<figcaption>▶ 시선마루 쇼츠로 보는 책방 꼬마 KOMA 인터뷰 (48초)<span class=\"shorts__credit\">· 사진 책방 꼬마 KOMA 제공</span></figcaption>\n</figure>\n\n<p>책방 꼬마 KOMA의 설계를 열흘 앞두고, ‘어린이 책방인데 어른들이 다 결정해도 괜찮을까’ 하는 물음에서 어린이 자문위원단이 꾸려졌다. 장애·비장애 어린이 10명이다. 답은 그 한 문장으로 돌아온다.</p>\n\n<p>홍제동 골목, 40년 넘게 미용실로 쓰였던 8평 남짓한 자리에 그림책방이 문을 열었다. 문 앞 계단 두 개에는 전국 20개 팀이 보내 온 레고 브릭으로 만든 경사로가 놓여 있다. 어른들이 운영하는 매장에는 경사로가 없는 경우가 많은데, 이 작은 가게의 경사로에는 이름이 붙어 있다. ‘경꾸’, 경사로 꾸미기다.</p>\n\n<p>책방을 연 사람은 홍제동에 사는 나리(윤나리)와 토토(주순민)다. 나리는 그림책 작가로, 토토는 아동권리 활동가로 어린이 곁에서 10년을 지냈다. 두 사람은 앞으로의 10년을 설계하며 먼 곳이 아닌 우리 동네에서 새로운 활동을 해보고 싶었다고 한다.</p>\n\n<p>제1회 꼬마그림책축제에는 538명의 독자가 찾아왔다. 사전 교육과 온라인 행진 참여 인원까지 합치면 1,288명이다. 모든 어린이를 환영하기 위해 접근성 프로그램을 높이는 데 예산을 다 써서, 홍보비는 50만 원도 채 쓰지 않았다.</p>\n\n<p>〈문화예술 현장을 지키는 사람들〉 취재팀이 책방지기 나리와 토토를 서면으로 만났다. 답변은 토토 책방지기가 보내왔다.</p>\n\n<h3>1. 홍제동에 문화촌이 있었습니다</h3>\n\n<div class=\"qa\">\n<p class=\"q\">Q. 먼저 책방 꼬마 KOMA가 어떤 곳인지 소개해 주세요. ‘KOMA’는 Kids Of Meaningful Archive의 약자라고 들었습니다. 번화가가 아닌 홍제동 골목, 40년 넘게 미용실로 쓰였던 8평 남짓한 자리에 문을 여신 이유가 궁금합니다.</p>\n<div class=\"a\">\n<p>책방지기인 나리와 토토가 홍제동에 살기 때문입니다. 홍제동은 예로부터 문화촌이란 마을이 있었는데요. 동시 〈과수원길〉로 유명한 박화목 시인과 문인들이 살았던 곳이라 합니다. 하지만 현재는 어린이들이 문화예술을 향유할 수 있는 공간이 없는 것이 사실입니다.</p>\n<p>저희도 어린이를 키우면서 서대문구가 아닌 마포구나 종로구, 은평구로 나가곤 했는데요. 나리는 그림책 작가로, 토토는 아동권리 활동가로 어린이 곁에서 10년 동안 활동한 두 사람은 앞으로 10년을 설계하며, 먼 곳이 아닌 우리 동네에서부터 새로운 활동을 해보고 싶었습니다.</p>\n</div>\n</div>\n\n<figure class=\"figure figure--inline figure--photo figure--portrait\">\n<img src=\"assets/interview-komabook-07.jpg\" alt=\"제1회 꼬마그림책축제 현장에 놓인 낮은 나무 전시대 — 그림책들이 표지를 앞으로 해서 진열되어 있고, 뒤 기둥에는 노란 축제 포스터가 붙어 있다\" width=\"864\" height=\"1152\" loading=\"lazy\" decoding=\"async\">\n<figcaption><span class=\"cap\">제1회 꼬마그림책축제 현장의 그림책 진열대. 뒤 기둥에는 노란 축제 포스터가 붙어 있다.</span> <span class=\"credit\">사진 · 책방 꼬마 KOMA 제공</span></figcaption>\n</figure>\n\n<h3>2. For Children으로 기울어진 사회에 By Children</h3>\n\n<div class=\"qa\">\n<p class=\"q\">Q. 장애·비장애 어린이 자문위원 10명과 함께 공간을 설계하셨다고 들었습니다. 설계를 열흘 앞두고 “어린이 책방인데 어른들이 다 결정해도 괜찮을까” 하는 물음에서 자문단을 꾸리셨다는데, 아이들의 그림과 말이 ‘모든 어린이를 환영하는 그림책방’을 어떻게 만들어 갔는지 궁금합니다.</p>\n<div class=\"a\">\n<p>우리 사회의 어른들은 어린이에게 좋은 걸 많이 주려고 하는 성향이 있습니다. 좋은 태도라고 생각하는데, 한편으론 이 때문에 어린이의 의견을 듣는 것이 낯설어 보이기도 합니다. For Children으로 기울어진 사회에 By Children이 필요하다고 생각했습니다. 유엔아동권리협약 제12조 아동의견존중에 따르면, 아동은 아동과 관련된 현안에 의견을 낼 권리가 있습니다. 세이브더칠드런 재직 당시, 항상 지켜왔던 사업 접근 방식을 책방에도 그대로 적용해본 것입니다.</p>\n</div>\n</div>\n\n<blockquote class=\"pullquote\">\n<p>For Children으로 기울어진 사회에 By Children이 필요하다고 생각했습니다.</p>\n<cite>— 책방 꼬마 KOMA 토토 책방지기</cite>\n</blockquote>\n\n<figure class=\"figure figure--inline figure--photo\">\n<img src=\"assets/interview-komabook-05.jpg\" alt=\"책방 꼬마 유리창 앞에 나란히 선 책방지기 나리와 토토 — 창에는 ‘책방 꼬마’ 판과 흰색 그림 장식이 붙어 있다\" width=\"1200\" height=\"900\" loading=\"lazy\" decoding=\"async\">\n<figcaption><span class=\"cap\">책방 꼬마 유리창 앞의 책방지기 나리와 토토. 창에는 ‘책방 꼬마’ 판과 흰색 그림 장식이 붙어 있다.</span> <span class=\"credit\">사진 · 책방 꼬마 KOMA 제공</span></figcaption>\n</figure>\n\n<h3>3. ‘휠꾸’를 보고 놀랐습니다</h3>\n\n<div class=\"qa\">\n<p class=\"q\">Q. 자문위원 중 휠체어 탄 어린이의 이야기와, 1만여 개의 레고 브릭으로 만든 경사로 이야기도 함께 들려주세요.</p>\n<div class=\"a\">\n<p>특히 인상깊었던 건 자문위원 중 휠체어 탄 어린이가 있었는데, 그 어린이의 휠체어가 꾸며져 있었습니다. 일명 ‘휠꾸’를 보고 많이 놀랐던 기억이 납니다. 어린이들은 이미 다른 세계로 나아간 기분이었던 거죠.</p>\n<p>반면 어른들이 운영하는 매장들은 경사로가 없는 경우가 많았고요. 때문에 우리는 ‘경꾸(경사로 꾸미기)’를 해봐야겠다고 마음 먹었고, 우연히 사회적협동조합 ‘오늘의 행동’에서 하는 레고 경사로를 접하게 되었습니다.</p>\n<p>책방 앞 계단이 2개여서, 레고 브릭이 많이 필요한 상황이었던 터라, 집에 잠들어있는 레고 브릭을 기부해달라고 SNS에 요청했습니다. 전국 20개팀에서 보내온 레고 브릭으로 만들어진 레고 경사로는 다른 어린이의 길이 되었습니다. 저희에겐 더 없이 값진 보물입니다.</p>\n</div>\n</div>\n\n<figure class=\"figure figure--inline figure--photo figure--portrait\">\n<img src=\"assets/interview-komabook-03.jpg\" alt=\"‘휠꾸’로 꾸민 휠체어를 타고 책방 꼬마 앞 레고 경사로를 내려오는 어린이 — 휠체어에는 작은 별들이 달려 있다\" width=\"1200\" height=\"1601\" loading=\"lazy\" decoding=\"async\">\n<figcaption><span class=\"cap\">‘휠꾸’로 꾸민 휠체어를 타고 책방 꼬마 앞 레고 경사로를 내려오는 어린이. 휠체어에는 작은 별들이 달려 있다.</span> <span class=\"credit\">사진 · 책방 꼬마 KOMA 제공</span></figcaption>\n</figure>\n\n<blockquote class=\"pullquote\">\n<p>어린이들은 이미 다른 세계로 나아간 기분이었던 거죠.</p>\n<cite>— 책방 꼬마 KOMA 토토 책방지기</cite>\n</blockquote>\n\n<figure class=\"figure figure--inline figure--photo figure--portrait\">\n<img src=\"assets/interview-komabook-02.jpg\" alt=\"책방 꼬마 문 앞 계단을 오르는 발 — 두 개의 계단 위로 레고 브릭 경사로가 덮여 있다\" width=\"1200\" height=\"1600\" loading=\"lazy\" decoding=\"async\">\n<figcaption><span class=\"cap\">책방 꼬마 문 앞 계단을 오르는 발. 두 개의 계단 위로 레고 브릭 경사로가 덮여 있다.</span> <span class=\"credit\">사진 · 책방 꼬마 KOMA 제공</span></figcaption>\n</figure>\n\n<h3>4. 그림책은 생애 처음 맞이하는 매체입니다</h3>\n\n<div class=\"qa\">\n<p class=\"q\">Q. 신발을 벗고 들어와 바닥에 누워 책을 보고, 책방을 “집 같다”고 말하는 아이들이 있다고 들었습니다. 그림책이 어린이에게, 또 그 아이를 데리고 온 어른에게 어떤 힘을 건넨다고 보시나요?</p>\n<div class=\"a\">\n<p>그림책은 인간의 생애주기에서 가장 처음으로 맞이하는 매체입니다. 그림책을 통해 어린이는 세상을 배우고 세상에 나갈 준비를 할 수 있습니다. 한편으로 그림책은 어린이 독자를 포함한 다양한 연령을 아우르는 하나의 장르입니다. 어린이와 어른은 공동 독자로서 그림책이 건네는 다정하고도 근사(近似)한 세계를 마주하게 됩니다.</p>\n<p>그림책방인 꼬마는 그 누구도 배제되지 않도록 모든 독자들을 맞이하는 공간으로서 설계/운영하고자 했습니다. 유니버설 디자인을 적용한 책방과 축제에 온 장애/비장애 어린이들이 그림책이란 매체를 통해 함께 어우러지는 모습들을 볼 때면 ‘우리는 앞으로 이렇게 살아야 하는 거구나’ 속으로 생각합니다. 꼬마는 그 어린이 독자들을 통해 배우고 있습니다.</p>\n</div>\n</div>\n\n<figure class=\"figure figure--inline figure--photo figure--portrait\">\n<img src=\"assets/interview-komabook-04.jpg\" alt=\"책방 꼬마 안, 바닥에 엎드려 그림책을 들여다보는 어린이\" width=\"1200\" height=\"1601\" loading=\"lazy\" decoding=\"async\">\n<figcaption><span class=\"cap\">책방 꼬마 안, 바닥에 엎드려 그림책을 들여다보는 어린이.</span> <span class=\"credit\">사진 · 책방 꼬마 KOMA 제공</span></figcaption>\n</figure>\n\n<h3>5. 책은 상품이면서 공공재입니다</h3>\n\n<div class=\"qa\">\n<p class=\"q\">Q. 작은 동네 그림책방을 지켜 오시는 보람과 현실적인 고민을 솔직하게 들려주세요. 지역에서 어린이 문화 공간을 꾸준히 이어 가는 데 가장 어려운 점은 무엇인지도 궁금합니다.</p>\n<div class=\"a\">\n<p>매출입니다. 책방을 오픈하고 축제까지 진행하며 퇴직금을 다 썼네요. 책방은 책 판매만으로는 지속이 어렵습니다. 이제 6개월밖에 되지 않은 책방이 우는 소리를 하고 싶진 않습니다. 그럼에도 책 읽는 인구가 줄어들고, 온라인 대형 서점들 틈에서 동네 책방의 운영은 확실히 어렵다고 느꼈습니다. 책은 상품이면서도 공공재로 여겨지기 때문에, 어린이 독자의 책 구매는 제한적일 수밖에 없다는 것도 알게 됐습니다.</p>\n<p>책방 꼬마가 예비 사회적기업 지정을 받고 소셜임팩트 섹터의 일원으로 책방의 역할을 찾기 위해 고군분투하는 것도 이러한 이유입니다. 동네에 거점을 둔 마이크로 복합문화예술공간으로서 기능하며, 새로운 활로를 찾아내보고자 노력 중입니다.</p>\n</div>\n</div>\n\n<h3>6. 538명, 그리고 1,288명</h3>\n\n<div class=\"qa\">\n<p class=\"q\">Q. 앞으로 책방 꼬마에서 꿈꾸시는 프로그램이나 계획이 있다면 들려주세요.</p>\n<div class=\"a\">\n<p>제1회 꼬마그림책축제에 538명의 독자 분들이 방문해주셨습니다. 사전 교육과 온라인 행진 참여 인원까지 합치면 1,288명의 독자 분들을 만났습니다. 모든 어린이를 환영하기 위해 접근성 프로그램을 높이는 데 예산을 다 써서, 홍보비는 50만 원도 채 쓰지 않았는데 이뤄낸 결과입니다. 홍제동/홍은동 주민 분들이, 그림책을 좋아하는 독자 분들이 이런 축제를 기다려왔다는 걸 느낄 수 있었던 하루였습니다. 사회적기업 창업팀으로 선정되어 그 예산으로 축제를 개최할 수 있었지만, 내년에는 어떻게 독자 분들을 만날 수 있을지 고민 중입니다.</p>\n<p>더하여, ‘모든’ 어린이에는 장애/비장애 어린이뿐 아니라 취약계층 어린이, 이주배경 어린이 등도 포함되어야 할 것입니다. 모든 어린이의 독서 접근권과 문해력 격차 해소라는 비전을 세우고 새로운 활동을 궁리하고 있습니다.</p>\n</div>\n</div>\n\n<p>공식 포스터에 적힌 대로 제1회 꼬마그림책축제는 2026년 11월 7일(토), 홍제유연(서울시 서대문구 홍제동 266-271 · 홍제교 부근)에서 열렸다.</p>\n\n<figure class=\"figure figure--inline figure--photo figure--portrait\">\n<img src=\"assets/interview-komabook-06.jpg\" alt=\"제1회 꼬마 그림책 축제 공식 포스터 — 2026년 11월 7일(토) 홍제유연, 서울시 서대문구 홍제동 266-271 홍제교 부근\" width=\"1200\" height=\"1697\" loading=\"lazy\" decoding=\"async\">\n<figcaption><span class=\"cap\">제1회 꼬마그림책축제 공식 포스터 — 2026년 11월 7일(토) 홍제유연(서울시 서대문구 홍제동 266-271 · 홍제교 부근).</span> <span class=\"credit\">이미지 · 책방 꼬마 KOMA 제공</span></figcaption>\n</figure>\n\n<h3>7. 자신의 목소리로 세상을 바꾸는 동네</h3>\n\n<div class=\"qa\">\n<p class=\"q\">Q. 문화예술과 어린이 문화 현장의 일선을 지키는 사람으로서, 시선마루 독자들에게 마지막으로 전하고 싶은 말씀이 있다면 부탁드립니다.</p>\n<div class=\"a\">\n<p>어린이를 소비자가 아닌 독자로서, 문화예술을 향유할 권리가 있는 사회의 한 구성원으로서 책방 꼬마는 여러 실험과 활동을 해보고 있습니다. 꼬마는 모든 어린이가 자기 방식으로 책을 만나고, 자신의 목소리로 세상을 바꾸는 동네를 꿈꿉니다. 책방 꼬마의 비전과 미션에 공감하는 분들은 앞으로도 많은 관심과 애정을 보내주시길 바랍니다. 후원, 협찬, 협력 모두 환영입니다. <a href=\"https://www.komabook.co.kr\" target=\"_blank\" rel=\"noopener noreferrer\">www.komabook.co.kr</a></p>\n</div>\n</div>\n\n<blockquote class=\"pullquote\">\n<p>꼬마는 모든 어린이가 자기 방식으로 책을 만나고, 자신의 목소리로 세상을 바꾸는 동네를 꿈꿉니다.</p>\n<cite>— 책방 꼬마 KOMA 토토 책방지기</cite>\n</blockquote>\n\n<p class=\"note\">이 인터뷰는 서면으로 진행했습니다. 책방 꼬마 KOMA의 토토 책방지기가 2026년 12월 23일 보내 주신 답변을 바탕으로 정리했고, 사진은 책방 꼬마 KOMA에서 제공했습니다. 공식 출처 — <a href=\"https://www.komabook.co.kr\" target=\"_blank\" rel=\"noopener noreferrer\">https://www.komabook.co.kr</a> (확인일 2026-12-23).</p>\n\n<p class=\"sign\">— 정리 · 시선마루 편집부 · 2026. 12. 23.</p>";

  /* 2026-12-24 정식 발행 — [어른 편]·[아이 편] 숨은 공간 (미리보기 review-hidden-*-20261224 의 본문, 부록 제외) */
  var HIDDEN_ADULTS_BODY = "        <dl class=\"spec spec--source\" aria-label=\"기사 정보\">\n          <div class=\"spec__row\"><dt class=\"spec__key\">대상 기간</dt><dd>2026년 12월 ~ 2027년 1월</dd></div>\n          <div class=\"spec__row\"><dt class=\"spec__key\">검증 방법</dt><dd>각 공간의 공식 누리집·공식 예약 페이지·공식 인스타그램 공지와 한국관광공사·서울시·성북구의 공식 관광 정보를 직접 열어 운영시간·휴무·요금·예약 방식을 확인했다. 검색 요약만으로 판단하지 않았고, 다섯 곳 모두 현장을 직접 방문한 취재는 아니다.</dd></div>\n          <div class=\"spec__row\"><dt class=\"spec__key\">표기 원칙</dt><dd>요금과 시간은 2026년 12월 24일 확인 기준. 연말연시와 1월의 임시 휴무·시간 변경이 있을 수 있으므로 방문 전에 공식 안내를 다시 확인하기를 권한다.</dd></div>\n          <div class=\"spec__row\"><dt class=\"spec__key\">사진</dt><dd>무단 도용·임의 크롤링은 하지 않았다. 다섯 곳(A-1~A-5) 모두 편집부가 상상해 그린 삽화(삽화 · 시선마루 편집부)로 실었고, 실제 공간 사진이 아니다.</dd></div>\n        </dl>\n\n<h2 id=\"overview\">한눈에 보기</h2>\n<div class=\"tablewrap\">\n  <table class=\"overview\">\n    <thead>\n      <tr>\n        <th scope=\"col\">공간</th>\n        <th scope=\"col\">자리</th>\n        <th scope=\"col\">운영시간 · 휴무</th>\n        <th scope=\"col\">값</th>\n        <th scope=\"col\">예약 · 문의</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <td data-label=\"공간\"><strong>예술가의집 사운드 챔버</strong></td>\n        <td data-label=\"자리\">종로구 동숭길 3, 예술가의집 2층 라운지 내 (혜화역 2번 출구)</td>\n        <td data-label=\"운영시간 · 휴무\">매주 토 10:00~18:00, 2시간씩 4타임(10·12·14·16시). 일요일·공휴일·라운지 대관일 휴무</td>\n        <td data-label=\"값\">1인 1타임 후원금 10,000원 (드립커피 또는 무카페인 허브티 1잔 포함)</td>\n        <td data-label=\"예약 · 문의\">구글폼 사전예약. 매주 월 10:00~목 20:00 신청, 다음 날 20:00까지 문자 안내. 02-760-4716</td>\n      </tr>\n      <tr>\n        <td data-label=\"공간\"><strong>리홀뮤직갤러리</strong></td>\n        <td data-label=\"자리\">성북구 성북로31길 9, 3층 (성북동)</td>\n        <td data-label=\"운영시간 · 휴무\">금 17:00~20:50 / 토·일·공휴일 12:00~20:50. 월~목 휴무, 설·추석 당일 및 전날 휴무</td>\n        <td data-label=\"값\">입장료 10,000원</td>\n        <td data-label=\"예약 · 문의\">전화 02-745-0202 · 인스타그램 @rheehallmusicgallery (평일 대관은 DM)</td>\n      </tr>\n      <tr>\n        <td data-label=\"공간\"><strong>더 콘체르토하우스 서울</strong></td>\n        <td data-label=\"자리\">마포구 동교로22길 14, 3층 (서교동 · 홍대입구역 1번 출구 도보 7분)</td>\n        <td data-label=\"운영시간 · 휴무\">월 휴무. 화·목·금 Request 세션, 수 클래식 데이, 토·일·공휴일 LP 큐레이션 세션. 세션 13:00~15:00 / 16:00~18:00 / 19:00~21:00</td>\n        <td data-label=\"값\">주중 16,000원 / 주말·공휴일 20,000원 (커피 또는 생수 1병 포함)</td>\n        <td data-label=\"예약 · 문의\">네이버 예약(사전예약 권장, 현장결제 가능). 02-336-1930</td>\n      </tr>\n      <tr>\n        <td data-label=\"공간\"><strong>수연산방</strong></td>\n        <td data-label=\"자리\">성북구 성북로26길 8, 상허 이태준 가옥 (성북동)</td>\n        <td data-label=\"운영시간 · 휴무\">수~금 11:30~17:50(라스트오더 17:00) / 토·일 11:30~19:50(라스트오더 19:00). 월·화 휴무, 1월 1일 휴무</td>\n        <td data-label=\"값\">쌍화차 13,500원 · 대추쌍화차 15,500원 · 국산 수제 단팥죽 15,500원 · 단호박 빙수 16,000원 · 단호박 범벅 16,500원</td>\n        <td data-label=\"예약 · 문의\">전화 02-764-1736 · 인스타그램 @sooyeonsanbang</td>\n      </tr>\n      <tr>\n        <td data-label=\"공간\"><strong>라끌레</strong></td>\n        <td data-label=\"자리\">종로구 팔판길 42, 지하 1층 (삼청동)</td>\n        <td data-label=\"운영시간 · 휴무\">19:00~22:30 (금·토 23:00까지). 매주 수요일, 격주 화요일 휴무. 공연 20:00~21:45</td>\n        <td data-label=\"값\">공연 관람비 1인 5,000원 (현금·계좌이체). 음료·안주 별도</td>\n        <td data-label=\"예약 · 문의\">전화 02-734-7752 · 인스타그램 @lacle_bukchon</td>\n      </tr>\n    </tbody>\n  </table>\n</div>\n<p class=\"src\">2026년 12월 24일 확인. 운영시간·요금은 공간 사정에 따라 바뀔 수 있다.</p>\n<p class=\"note\"><strong>한 줄 요약</strong> — 다섯 곳이 모두 문을 여는 날은 토요일뿐이다. 월요일에는 라끌레 한 곳만 열고, 수요일에는 라끌레가 쉰다. 날짜를 먼저 정하고, 그날 문을 여는 곳을 고르면 헛걸음이 없다.</p>\n<h2 id=\"intro\">어른에게는 보는 곳보다 앉는 곳이 필요하다</h2>\n<p>미술관은 좋은 곳이다. 다만 어른이 된 뒤에 미술관에서 하는 일은 거의 걷는 일이다. 큰 전시를 보고 나오면 다리에 힘이 빠지고, 어디에 앉을 자리가 있었는지 떠올리기 어렵다. 벤치는 늘 사람으로 차 있고, 카페는 줄이 길다. 무엇을 보았는지보다 어디에 잠깐 앉았는지가 기억에 남는 날이 있다.</p>\n<p>이번 겨울 시선마루가 골라 본 곳들은 미술관이 아니다. 소리를 듣는 방, 오래된 레코드가 꽂힌 갤러리, 출판사 사옥 3층의 청음 라운지, 소설가가 살던 한옥의 찻집, 삼청동 골목 지하의 재즈 바다. 하나같이 '무엇을 보아야 한다'는 의무가 없다. 두 시간을 앉아 있든, 차 한 잔을 들고 마당을 보다 나오든 아무도 나무라지 않는다. 어른의 시간을 위해 마련된, 조용하고 조금은 숨은 자리들이다.</p>\n<p>고른 기준은 분명하다. 2026년 12월과 2027년 1월에도 실제로 문을 연다는 사실이 공식 누리집·공식 예약·공식 공지로 확인되는 곳만 실었다. 후보에 올랐던 대학로의 '르네쌍스'는 아쉽게도 2026년 3월 31일 운영을 마쳤다. 그러나 그 자리는 비어 있지 않다. 같은 곳에 2026년 5월 '사운드 챔버'가 문을 열어, 고전음악감상실의 자리를 이어 가고 있다. 그래서 이 글에는 옛 이름 대신 새 방을 싣는다.</p>\n<h2 id=\"ch1\">1. 대학로, 예술가의집 2층 — 르네쌍스의 자리를 이은 '사운드 챔버'</h2>\n<p>한국문화예술위원회 예술가의집은 대학로 마로니에공원 곁, 동숭길 3에 서 있다. 그 2층 라운지 안에 작은 음악 감상실이 있다. 2026년 5월 문을 연 '사운드 챔버(Sound Chamber)'다. 예술가의집은 이 방을 \"예술에 관심 있는 사람이라면 누구나 예술후원인이 되어 참여할 수 있는 열린 공간\"이라 소개한다. 아늑한 방에서 LP와 CD로 음악을 듣고, 커피를 마시며 대화를 나누는 곳이다.</p>\n<p>이 자리에는 앞선 이름이 있었다. 2025년 예술가의집 라운지에 재현됐던 '르네쌍스, Re:네쌍스'다. 목록에 올랐던 옛 클래식 감상실의 이름과 소장 음반을 이어 받은 공간이었지만, 아르코는 2026년 2월 27일 공지로 \"르네쌍스 음악감상실의 컨셉 재설정 및 공간 구성을 위해 오는 3월 말일을 끝으로 운영을 종료한다\"고 알렸다. 그 뒤 5월에 새로 단장한 방이 사운드 챔버다. 르네쌍스를 찾아가려던 사람은 이제 사운드 챔버의 예약을 잡아야 한다.</p>\n<p>운영은 주말 한 낮에 집중된다. 매주 토요일 오전 10시부터 오후 6시까지, 두 시간 단위로 네 타임(10:00~12:00 / 12:00~14:00 / 14:00~16:00 / 16:00~18:00)을 연다. 일요일과 공휴일, 라운지에 다른 행사가 잡힌 날은 쉰다. 예약은 구글 설문지로 받는다. 매주 월요일 오전 10시부터 목요일 오후 8시까지 신청할 수 있고, 신청한 다음 날 오후 8시까지 문자로 예약 여부를 알려 준다. 2026년 12월 24일 현재 예약 폼에는 12월 26일(토)과 2027년 1월 2일·9일·16일·23일·30일(토)의 네 타임이 모두 예약 선택지에 올라 있었다. 2월분은 1월 11일(월) 오전 10시에 열린다.</p>\n<p>값은 입장료가 아니라 후원금이다. 1인 1타임 10,000원을 내면 드립커피나 무카페인 허브티 한 잔을 준비해 준다. 예약한 날 라운지에 와서 후원금을 내면 입장용 카드키를 받는다. 카드와 현금을 모두 받고, 후원금 성격이라 환불은 어렵다.</p>\n<p>방 안의 기기들은 이름만 들어도 오래된 오디오 애호가의 귀를 세울 만하다. 탄노이 웨스트민스터 로열 스피커, 매킨토시 C40 프리앰프와 MC7200 파워앰프, 매킨토시 MCD7007 CD 플레이어, 오디오테크니카 AT-LP3XBT 턴테이블이다. 아르코는 \"예약 후 방문하시면 다양한 장르의 음악(클래식·재즈·올드팝·뮤지컬·대중가요 등)을 들으며 대화를 나눌 수 있다\"고 안내한다. 한 타임에 함께 앉는 사람은 지금은 최대 여덟 명이다. 이 방에서는 각자 고른 앨범을 모두가 함께 듣는다. 다른 팀과 함께 쓸 때는 한 사람당 앨범 하나씩, 차례를 지켜 튼다. 개인 소장 앨범을 가져와도 되지만, 9인치 LP는 재생할 수 없다.</p>\n<p>예술가의집 라운지 자체는 월요일과 금요일 오전 10시부터 오후 8시까지, 화요일·수요일·목요일·토요일은 오전 10시부터 오후 6시까지 문을 연다. 일요일과 공휴일은 쉬고, 라운지에 행사가 잡히면 부분 또는 전체 휴관한다. 아르코는 이런 휴관 일정을 매주 금요일 공지로 알린다. 사운드 챔버를 예약했다면 같은 주의 공지도 함께 보는 것이 좋다. 문의는 예술가의집 라운지(02-760-4716, artisthouse@arko.or.kr)로 하면 된다.</p>\n<figure class=\"figure figure--inline figure--illus\" id=\"photo-a-1\">\n  <img src=\"assets/illus-adults-soundchamber.jpg\" alt=\"오래된 고목 천장과 붉은 벽돌 벽의 아늑한 음악 감상실, 커다란 빈티지 혼 스피커 두 대와 턴테이블, 진공관 앰프의 불빛 아래 나란히 놓인 청음 의자들 삽화\" width=\"1152\" height=\"864\" loading=\"lazy\" decoding=\"async\">\n  <figcaption><span class=\"cap\">예술가의집 2층 사운드 챔버 풍경 삽화 — 오래된 고목 천장과 붉은 벽돌 벽, 커다란 빈티지 혼 스피커 두 대와 턴테이블, 따뜻한 조명 아래 나란히 놓인 청음 의자들. 편집부가 상상해 그린 삽화로 실제 공간 사진이 아니다.</span> <span class=\"credit\">삽화 · 시선마루 편집부</span></figcaption>\n</figure>\n<h2 id=\"ch2\">2. 성북동, 리홀뮤직갤러리 — 십이만 장의 레코드, 1930년대 스피커</h2>\n<p>성북동 성북로31길 9의 3층에 '리홀뮤직갤러리'가 있다. 공식 관광 정보에 따르면 양쪽 벽면을 LP와 CD가 채우고 있다. 한국관광공사의 공식 소개에 따르면 소장 음반은 12만여 장, 진공관 시스템과 1930년대에 만들어진 빈티지 스피커로 음악을 듣는 전용 공간이다. 다루는 장르는 클래식, 팝, 재즈 셋이다.</p>\n<p>여기서 음악을 듣는 방식이 이 집의 성격을 말해 준다. 신청곡 종이에 듣고 싶은 곡을 적어 DJ에게 건네면, DJ는 곡과 장르에 어울리는 스피커를 골라 바꿔 가며 틀어 준다. 같은 음악도 어떤 스피커로 듣느냐에 따라 소리가 달라진다는 것을 몸으로 겪게 되는 셈이다. 관광공사는 \"양쪽의 벽면을 가득 채운 음반들이 주는 향수와 최초의 진공관 사운드가 주는 편안함 속에서 일상의 부산스러움을 잊고 오롯이 음악을 감상할 수 있다\"고 적어 두었다. 비정기적으로 음악회와 인문학 강연도 연다.</p>\n<p>문은 금요일 오후 5시에 열어 오후 8시 50분까지, 토요일과 일요일, 공휴일은 낮 12시부터 오후 8시 50분까지 연다. 월요일부터 목요일은 쉰다. 설과 추석 당일, 그 전날도 쉰다. 입장료는 10,000원이다. 리홀뮤직갤러리의 공식 인스타그램 소개에는 \"1930's 빈티지스피커 &amp; 진공관앰프로 12만 장 Vinyl &amp; CD 감상이 가능한 뮤직 갤러리\"라고 적혀 있고, 평일에는 대관도 받는다고 한다. 대관 문의는 인스타그램 메시지로 받는다. 전화는 02-745-0202다.</p>\n<p>연말의 운영은 공식 인스타그램이 가장 먼저 알렸다. 2026년 12월 23일 올라온 공지는 이랬다. \"24일(목)과 25일(금)은 '메리홀음악감상회' 진행으로 인해 정상영업은 쉬어갑니다. 26일(토), 27일(일)에 뵈어요.\" 12월 24일과 25일에는 제5회 메리홀크리스마스 '아날로그의 밤'이 열려 정기 관람을 받지 않고, 26일과 27일은 정상 영업한다는 뜻이다. 12월 24일 현재 1월 1일(금) 운영 여부는 따로 공지되지 않았다. 공휴일은 낮 12시에 연다는 안내가 있으나, 연휴 첫날은 전화나 인스타그램으로 확인하고 가는 편이 안전하다.</p>\n<p>성북동에는 이 집 말고도 걸어서 갈 만한 곳이 여럿이지만, 리홀은 하루에 한 곳만 골라도 아쉽지 않다.</p>\n<figure class=\"figure figure--inline figure--illus\" id=\"photo-a-2\">\n  <img src=\"assets/illus-adults-rheehall.jpg\" alt=\"벽면을 가득 채운 LP 레코드와 1930년대 대형 빈티지 혼 스피커, 진공관 앰프의 따뜻한 불빛이 감도는 아늑한 음악감상실 삽화\" width=\"1152\" height=\"864\" loading=\"lazy\" decoding=\"async\">\n  <figcaption><span class=\"cap\">리홀뮤직갤러리 풍경 삽화 — 벽면을 가득 채운 LP 레코드, 1930년대 빈티지 혼 스피커, 진공관 앰프의 불빛. 편집부가 상상해 그린 삽화로 실제 공간 사진이 아니다.</span> <span class=\"credit\">삽화 · 시선마루 편집부</span></figcaption>\n</figure>\n<h2 id=\"ch3\">3. 서교동, 더 콘체르토하우스 서울 — 동양북스 사옥 3층의 청음 라운지</h2>\n<p>홍대입구역 1번 출구에서 486미터, 걸어 7분쯤 되는 동교로22길 14. 책을 만들고 파는 출판사 동양북스의 사옥 3층에 2026년 7월 음악감상실 '더 콘체르토하우스 서울'이 문을 열었다. 한국경제가 전한 바로는 동양북스 김태웅 대표가 30여 년 모은 LP 2만여 장을 들여 \"은퇴 세대에게 헌정하기 위한 음악적 오브제\"로 꾸민 공간이다. 1930년대 실제 극장에서 쓰이던 알텍 A4 스피커, 세계에 30대만 보급됐다는 자기부상형 턴테이블 아이리스 레퍼런스, 국내에 단 세 조뿐이라는 지오메트리 풀 시스템이 놓여 있다. 공식 안내는 이곳을 \"어느 LP 수집가의 프라이빗한 청음 라운지\"라 부른다.</p>\n<p>하루 세 번, 오후 1시와 4시, 7시에 두 시간씩 세션이 열린다. 요일에 따라 세션의 성격이 다르다. 화요일·목요일·금요일은 손님이 신청한 곡과 진행자의 선곡을 무손실 음원으로 듣는 '리퀘스트 세션', 수요일은 클래식 중심의 '클래식 데이', 토요일·일요일·공휴일은 매달 새로 준비한 주제로 LP를 고르는 'LP 큐레이션 세션'이다. 월요일은 쉰다. 세션 시작 40분 전부터 입장할 수 있어, 처음 가는 사람도 공간을 둘러보고 자리를 잡을 여유가 있다.</p>\n<p>값은 주중 리퀘스트 세션 16,000원, 주말·공휴일 LP 큐레이션 세션 20,000원이다. 예약하면 커피(디카페인 가능)나 에비앙 생수 가운데 하나를 무료로 준다. 와인은 따로 판다. 공식 소개에는 '최대 24석, 사전예약제'라 적혀 있다. 다만 한국관광공사의 관광 정보에는 '세션당 18명'으로 적혀 있어, 자리 수는 시기나 세션에 따라 달라질 수 있다. 네이버 예약을 권장하지만 현장 결제도 가능하다. 12월 한 달은 예약 고객에게 동양북스의 책 200권을 선착순으로 주는 행사도 열고 있었다.</p>\n<p>건물 1층에 주차장이 있어 무료로 쓸 수 있고, 만차일 때는 주변 유료 주차장을 이용한다. 전화는 02-336-1930이다.</p>\n<p>2027년 1월의 문도 활짝 열려 있다. 12월 24일 네이버 예약 화면에서 리퀘스트 세션은 1월 5일부터 8일, 12일부터 15일, 19일부터 22일, 26일부터 29일까지 예약을 받고 있었다. 월요일과 주말(토·일은 LP 세션)은 이 상품에서 빠져 있고, 1월 1일과 2일, 3일도 닫혀 있었다. 연말에는 12월 24일과 25일에 별도의 라이브 세션 '크리스마스 인더룸'을 50,000원에 팔았고, 12월 한 달 동안은 세션 사이 쉬는 시간에 김광석 30주기 추모 라이브와 이문세 라이브 영상을 들려주는 특집이 열렸다. 이 특집은 12월 한정이므로 1월에는 세션 운영이 조금 달라질 수 있다.</p>\n<figure class=\"figure figure--inline figure--illus\" id=\"photo-a-3\">\n  <img src=\"assets/illus-adults-concertohouse.jpg\" alt=\"적벽돌 건물 3층, 붉은 커튼과 턴테이블, 청음용 의자들, 창밖 겨울 햇살이 비치는 클래식 청음 살롱 삽화\" width=\"1152\" height=\"864\" loading=\"lazy\" decoding=\"async\">\n  <figcaption><span class=\"cap\">더 콘체르토하우스 서울 풍경 삽화 — 적벽돌 벽과 붉은 커튼, 턴테이블, 청음용 의자들, 창밖 겨울 햇살. 편집부가 상상해 그린 삽화로 실제 공간 사진이 아니다.</span> <span class=\"credit\">삽화 · 시선마루 편집부</span></figcaption>\n</figure>\n<h2 id=\"ch4\">4. 성북동, 수연산방 — 상허 이태준이 1933년에 지은 집에서 차 한 잔</h2>\n<p>성북구 성북로26길 8에는 1933년에 지은 한옥 한 채가 있다. 소설가 상허 이태준이 1933년부터 1946년까지 살면서 『달밤』, 『돌다리』, 『황진이』, 『왕자 호동』 같은 작품을 쓴 집이다. 이 집을 지은 해에 이태준은 정지용, 김유영 등과 함께 구인회를 결성했고, 이 집은 구인회의 주요 활동무대가 됐다. 1977년 3월 17일 서울특별시 민속문화재(지금의 민속문화유산) 제11호로 지정됐다. 지금은 이태준의 외종손녀가 '수연산방(壽硯山房)'이라는 옛 당호를 그대로 걸고 전통찻집으로 운영한다. 1998년부터 손님을 받아 온 집이다.</p>\n<p>집은 대청을 가운데 두고 누마루와 안방, 건넌방을 둔 1933년의 개량 한옥이다. 서울에서 한옥으로 남은 옛 집에서 차를 마시고 싶다면, 이 집보다 문학의 자취가 진한 곳을 찾기는 어렵다. 메뉴는 차와 죽으로 단출하다. 쌍화차 13,500원, 대추를 더한 대추쌍화차 15,500원, 국산 수제 단팥죽 15,500원, 단호박 빙수 16,000원, 단호박 범벅 16,500원이다. 가격은 2026년 12월 24일 네이버 플레이스에 업체가 올린 메뉴 기준이다. 겨울에는 쌍화차와 대추쌍화차, 따뜻한 죽이 어울린다.</p>\n<p>운영시간을 적을 때는 조금 조심해야 한다. 2026년 12월 24일 네이버 플레이스에 적힌 시간은 수요일부터 금요일까지 오전 11시 30분부터 오후 5시 50분까지(라스트오더 오후 5시), 토요일과 일요일은 오전 11시 30분부터 오후 7시 50분까지(라스트오더 오후 7시)다. 월요일과 화요일은 쉬고, 1월 1일 새해 첫날도 휴무다. 그러나 수연산방의 공식 인스타그램 소개글에는 토요일과 일요일 영업시간이 오후 10시까지(라스트오더 오후 9시)로 적혀 있다. 한국관광공사의 영어 안내에도 토요일은 오후 9시 50분까지로 적혀 있어, 자료마다 주말 마감 시간이 다르다. 이 글은 네이버 플레이스의 가게 게시 정보를 따랐다. 주말 저녁에 갈 계획이라면 02-764-1736으로 전화해 마감 시간을 확인하는 것이 좋다.</p>\n<p>주차는 맞은편과 옆 건물 사이에 마련된 전용 자리 몇 곳(라 19·20·21, 라 5·6)뿐이다. 수연산방의 공식 블로그는 주변 주택가 사유지에 차를 대지 말고 이 자리를 이용해 달라고 안내한다. 대중교통으로 간다면 4호선 한성대입구역에서 마을버스 1111번 또는 2112번을 타고 '이태준가옥'에서 내리면 된다. 성북동 산책길과 이어 붙이기 좋다.</p>\n<figure class=\"figure figure--inline figure--illus\" id=\"photo-a-4\">\n  <img src=\"assets/illus-adults-sooyeonsanbang.jpg\" alt=\"한옥 누마루의 작은 나무 상에 놓인 김이 나는 쌍화차 한 잔과 대추·호두 접시, 창살 너머 눈 덮인 고즈넉한 마당 삽화\" width=\"1152\" height=\"864\" loading=\"lazy\" decoding=\"async\">\n  <figcaption><span class=\"cap\">수연산방 풍경 삽화 — 한옥 누마루의 작은 나무 상에 놓인 따뜻한 쌍화차 한 잔, 창살 너머 고즈넉한 마당. 편집부가 상상해 그린 삽화로 실제 공간 사진이 아니다.</span> <span class=\"credit\">삽화 · 시선마루 편집부</span></figcaption>\n</figure>\n<h2 id=\"ch5\">5. 삼청동, 라끌레 — 지하 계단을 내려가면 저녁 여덟 시, 재즈</h2>\n<p>삼청동 팔판길 42, 골목 안쪽 지하 1층에 '라끌레(La Clé)'가 있다. 공식 인스타그램은 이 집을 \"외로운 재즈바\"라 불러 왔다. 1997년에 문을 열어 30년 가까이 이어진 재즈 바다. 화려한 살롱이라기보다 오랜 시간 음악을 좋아하는 사람들이 드나드는 작은 재즈 바다.</p>\n<p>문은 매일 저녁 7시에 연다. 금요일과 토요일은 밤 11시까지, 나머지 요일은 밤 10시 30분까지다. 매주 수요일과 격주 화요일은 쉰다. 공연은 저녁 8시에 시작하는 1부와 9시에 시작하는 2부로 이어지고, 공식 안내의 공연시간은 20:00부터 21:45까지다. 요일마다 다른 팀이 오른다.</p>\n<p>공연 관람비는 1인 5,000원이다. 현금이나 계좌이체로 받는다. 음료와 안주는 따로 주문하고 모두 선불이다. 전화는 02-734-7752다.</p>\n<p>2026년 크리스마스 이브와 성탄절은 조금 특별하게 연다. 12월 22일 공식 인스타그램은 12월 24일과 25일에는 저녁 6시 30분부터 밤 11시까지 열고, 특별한 공연과 함께 관람비를 10,000원으로 받는다고 알렸다. \"올해도 시간 지정 예약 없이 워크인으로만\" 운영한다는 문구도 함께 적혀 있었다. 평소의 정기 공연 관람비 5,000원과는 다른 날이니 참고해야 한다. 2027년 1월 1일은 쉬는 것으로 안내돼 있다.</p>\n<figure class=\"figure figure--inline figure--illus\" id=\"photo-a-5\">\n  <img src=\"assets/illus-adults-lacle.jpg\" alt=\"삼청동 골목 지하, 따뜻한 조명 아래 콘트라베이스와 피아노가 놓인 작은 무대와 나무 테이블이 있는 재즈 바 삽화\" width=\"1152\" height=\"864\" loading=\"lazy\" decoding=\"async\">\n  <figcaption><span class=\"cap\">라끌레 풍경 삽화 — 삼청동 골목 지하, 따뜻한 조명 아래 콘트라베이스와 피아노가 놓인 작은 무대와 나무 테이블. 편집부가 상상해 그린 삽화로 실제 공간 사진이 아니다.</span> <span class=\"credit\">삽화 · 시선마루 편집부</span></figcaption>\n</figure>\n<h2 id=\"days\">요일부터 정하자 — 다섯 곳이 모두 문을 여는 날은 토요일뿐</h2>\n<p>어른의 외출은 날씨보다 요일에 먼저 걸린다. 월요일에 문을 닫는 곳이 많고, 수요일에는 재즈 바가 쉰다. 다섯 곳의 문 여닫음을 한 표에 모았다.</p>\n<div class=\"tablewrap\">\n  <table class=\"overview\">\n    <thead>\n      <tr>\n        <th scope=\"col\">요일</th>\n        <th scope=\"col\">문을 여는 곳</th>\n        <th scope=\"col\">쉬는 곳</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <td data-label=\"요일\">월요일</td>\n        <td data-label=\"문을 여는 곳\">라끌레</td>\n        <td data-label=\"쉬는 곳\">사운드 챔버(토요일만 운영) · 리홀뮤직갤러리 · 더 콘체르토하우스 서울 · 수연산방</td>\n      </tr>\n      <tr>\n        <td data-label=\"요일\">화요일</td>\n        <td data-label=\"문을 여는 곳\">더 콘체르토하우스 서울(리퀘스트 세션) · 라끌레(격주만 운영)</td>\n        <td data-label=\"쉬는 곳\">사운드 챔버 · 리홀뮤직갤러리 · 수연산방, 라끌레는 격주 화요일</td>\n      </tr>\n      <tr>\n        <td data-label=\"요일\">수요일</td>\n        <td data-label=\"문을 여는 곳\">수연산방 · 더 콘체르토하우스 서울(클래식 데이)</td>\n        <td data-label=\"쉬는 곳\">사운드 챔버 · 리홀뮤직갤러리 · 라끌레</td>\n      </tr>\n      <tr>\n        <td data-label=\"요일\">목요일</td>\n        <td data-label=\"문을 여는 곳\">수연산방 · 더 콘체르토하우스 서울 · 라끌레</td>\n        <td data-label=\"쉬는 곳\">사운드 챔버 · 리홀뮤직갤러리</td>\n      </tr>\n      <tr>\n        <td data-label=\"요일\">금요일</td>\n        <td data-label=\"문을 여는 곳\">수연산방 · 더 콘체르토하우스 서울 · 라끌레 · 리홀뮤직갤러리(17:00부터)</td>\n        <td data-label=\"쉬는 곳\">사운드 챔버</td>\n      </tr>\n      <tr>\n        <td data-label=\"요일\">토요일</td>\n        <td data-label=\"문을 여는 곳\">다섯 곳 모두 (사운드 챔버는 예약 필수)</td>\n        <td data-label=\"쉬는 곳\">—</td>\n      </tr>\n      <tr>\n        <td data-label=\"요일\">일요일</td>\n        <td data-label=\"문을 여는 곳\">리홀뮤직갤러리 · 더 콘체르토하우스 서울 · 수연산방 · 라끌레</td>\n        <td data-label=\"쉬는 곳\">사운드 챔버</td>\n      </tr>\n    </tbody>\n  </table>\n</div>\n<p class=\"src\">2026년 12월 24일 확인. 2027년 1월 1일(금)은 수연산방이 쉽니다. 다른 곳의 설 연휴·공휴일 운영은 방문 전에 각 공간 공지로 확인하십시오.</p>\n<p><strong>시선마루의 제안</strong> — 토요일 오전에 사운드 챔버를 예약하고, 점심 무렵 성북동으로 넘어가 리홀뮤직갤러리에서 이어 듣는 길이 있다. 혹은 수요일 오후 수연산방에서 차를 마시고, 저녁에는 서교동 더 콘체르토하우스의 클래식 데이로 가도 좋다. 삼청동의 밤은 라끌레로 마무리한다. 어느 쪽이든 하루에 두 곳을 넘기지 않는 편이 좋다. 이 글의 다섯 곳은 '많이 보는' 곳이 아니라 '오래 머무는' 곳이기 때문이다.</p>\n\n      ";

  var HIDDEN_KIDS_BODY = "        <dl class=\"spec spec--source\" aria-label=\"기사 정보\">\n          <div class=\"spec__row\"><dt class=\"spec__key\">대상 기간</dt><dd>2026년 12월 ~ 2027년 2월</dd></div>\n          <div class=\"spec__row\"><dt class=\"spec__key\">검증 방법</dt><dd>기관의 공식 누리집·공지사항·보도자료와 서울시 공공서비스예약 안내를 직접 열어 확인했다. 검색 요약만으로 판단하지 않았고, 공식 자료끼리 어긋나는 부분은 본문에 밝혔다.</dd></div>\n          <div class=\"spec__row\"><dt class=\"spec__key\">표기 원칙</dt><dd>요금과 운영시간은 2026년 12월 24일 확인 기준. 기관 사정에 따라 바뀔 수 있으므로 방문 전에 다시 확인하기를 권한다.</dd></div>\n          <div class=\"spec__row\"><dt class=\"spec__key\">사진</dt><dd>서울시 보도자료로 받은 공식 포스터 1장과 편집부가 상상해 그린 삽화 3장(서울아트책보고·마포365천문대·의정부음악도서관)을 실었다. 삽화는 실제 공간 사진이 아니다.</dd></div>\n        </dl>\n\n        <h2 id=\"overview\">한눈에 비교</h2>\n\n        <div class=\"tablewrap\">\n          <table class=\"overview\">\n            <caption>아이와 가기 전에 한눈에 보는 세 곳</caption>\n            <thead>\n              <tr>\n                <th scope=\"col\">장소</th>\n                <th scope=\"col\">어떤 곳</th>\n                <th scope=\"col\">언제</th>\n                <th scope=\"col\">값</th>\n                <th scope=\"col\">꼭 챙길 것</th>\n              </tr>\n            </thead>\n            <tbody>\n              <tr>\n                <td>서울아트책보고 《책마을, 마을책》</td>\n                <td data-label=\"어떤 곳\">고척스카이돔 지하 갤러리. 종이집 22채로 만든 마을에서 그림책을 읽고 색칠하는 체험형 전시</td>\n                <td data-label=\"언제\">2026.12.18(금)~2027.2.28(일)<br>화~금 10:00~19:00 · 토·일·공휴일 10:00~20:00<br>휴관 매주 월요일·1.1·설·추석 연휴</td>\n                <td data-label=\"값\">무료</td>\n                <td data-label=\"꼭 챙길 것\">12.25(금)·26(토) 고척돔 주차 불가. 1호선 구일역 2번 출구 150m</td>\n              </tr>\n              <tr>\n                <td>마포365천문대</td>\n                <td data-label=\"어떤 곳\">당인구민체육센터 옥상의 천체관측실. 망원경 관측과 천문 교육을 하는 사전 예약제 시설</td>\n                <td data-label=\"언제\">12월: 평일 주간 수·목·금 / 야간 화~금 / 토요일 주간 1회·야간 2회<br>정기휴무 일~월</td>\n                <td data-label=\"값\">유료</td>\n                <td data-label=\"꼭 챙길 것\">초등(만 7세) 이상만 신청. 미취학 아동 불가. 보호자 동반. 이용일 7일 전 09:00 선착순</td>\n              </tr>\n              <tr>\n                <td>의정부음악도서관</td>\n                <td data-label=\"어떤 곳\">음악 특화 공공도서관. 3층 오디오룸에서 하루 두 차례 음악·영상 감상회</td>\n                <td data-label=\"언제\">화~금 09:00~21:00 · 토·일 09:00~18:00<br>오디오룸·LP존 등 3층은 18:00까지<br>월요일·법정공휴일 휴관 · 12.25 휴관</td>\n                <td data-label=\"값\">무료</td>\n                <td data-label=\"꼭 챙길 것\">감상회 예약 없이 누구나. 12.26(토) 정상 운영</td>\n              </tr>\n            </tbody>\n          </table>\n        </div>\n        <p class=\"src\">2026년 12월 24일 확인. 기관 사정에 따라 바뀔 수 있다.</p>\n\n        <p class=\"note\"><strong>한 줄 요약</strong> — 셋 다 “무료라서” 좋은 곳이 아니다. 종이집은 아이가 색을 칠해야 완성되고, 천문대는 맑은 날과 초등학생 이상만 받으며, 음악도서관의 오디오룸은 정해진 시간에만 문을 연다. 날짜와 나이를 먼저 맞추고 가야 헛걸음이 없다.</p>\n\n        <h2 id=\"intro\">겨울방학, 아이가 먼저 문을 여는 곳</h2>\n\n        <p class=\"lede\">겨울방학이 길다. 미술관은 좋지만 아이가 금세 지루해하고, 실내 놀이터는 부모가 지친다. 그 사이에서 시선마루는 ‘미술관 말고’ 갈 만한 세 곳을 골랐다. 고척스카이돔 지하의 종이집 마을 <strong>서울아트책보고</strong>, 한강이 내려다보이는 체육관 옥상의 <strong>마포365천문대</strong>, 그리고 음악을 듣는 도서관 <strong>의정부음악도서관</strong>이다. 둘은 값이 없고, 천문대만 유료다.</p>\n\n        <p>세 곳의 공통점은 화려하지 않다는 것이다. 대신 아이가 손을 대고, 눈을 대고, 귀를 기울여야 내용이 완성된다. 부모가 미리 챙겨야 할 것은 단단히 있다. 주차 불가일, 예약이 열리는 시각, 그리고 아이의 나이다.</p>\n\n        <h2 id=\"artbook\">1. 야구장 지하, 종이로 지은 마을 — 서울아트책보고 《책마을, 마을책》</h2>\n\n        <p>고척스카이돔 지하 1층에 내려가면 야구장 소음 대신 하얀 종이집들이 서 있다. 서울아트책보고가 12월 18일 개막한 겨울방학 기획전 《책마을, 마을책》이다. 2027년 2월 28일까지 이어지며, 관람료는 없다. 지하철 1호선 구일역 2번 출구에서 약 150m 직진, 걸어서 3분이면 닿는다.</p>\n\n        <figure class=\"figure figure--inline figure--photo figure--portrait\">\n          <img src=\"assets/hidden-kids-chaekmaeul-poster.jpg\" alt=\"서울아트책보고 겨울방학 기획전 《책마을, 마을책》 공식 포스터. 종이집 마을과 ‘2026.12.18.~2027.2.28.’ 기간이 적혀 있다\" width=\"1063\" height=\"1394\" loading=\"lazy\">\n          <figcaption><span class=\"cap\">서울아트책보고 겨울방학 기획전 《책마을, 마을책》 공식 포스터(2026.12.18.~2027.2.28.).</span> <span class=\"credit\">포스터 · 서울시 제공 (서울시 보도자료, 공공누리 제1유형)</span></figcaption>\n        </figure>\n\n        <p>허니콤보드와 강골판지 같은 재활용 종이로 집 22채와 거리, 광장, 나무를 세워 겨울 마을을 꾸몄다. 집마다 주제가 다르다. ‘매일 크리스마스인 집’, ‘외계인과 친구가 되는 집’, ‘탐정의 손전등을 비춰보는 집’처럼 이름이 붙어 있고, 아이는 마을을 탐험하듯 집을 돌아다니며 그 주제에 맞춰 고른 책을 읽는다. 종이집은 유아부터 초등학생까지 드나들 수 있는 크기다. 가운데 중정 광장에는 서울아트책보고가 소장한 그림책과 방석, 이불, 손전등이 놓여 있어 읽고 싶은 책을 골라 마음에 드는 집에서 펼칠 수 있다.</p>\n\n        <p>이 전시는 처음에 새하얗다. 관람객이 곳곳을 색칠하고 꾸미면서 날마다 모습이 달라진다. 아이가 색연필을 들고 집 벽에 한 줄을 긋는 순간, 전시는 관람 대상이 아니라 함께 만드는 마을이 된다. 전시실을 나오면 어린이 열람실에 세계 그림책이 자유롭게 놓여 있다. 도서는 대출·외부 반출이 되지 않고 내부에서만 본다.</p>\n\n        <p>시간을 볼 때 한 가지 걸리는 대목이 있다. 서울아트책보고 누리집 이용안내와 서울시 보도자료는 평일(화~금) 오전 10시~오후 7시, 주말·공휴일 오전 10시~오후 8시로 적고 있다. 그런데 같은 누리집의 전시 상세 페이지에는 운영시간이 ‘10:00~19:00’ 하나로만 적혀 있다. 주말 저녁 7시 이후에 갈 계획이라면 대표 전화(02-2066-4830)로 입장 가능 시각을 먼저 물어보는 편이 안전하다. 휴관일은 매주 월요일, 1월 1일, 설날·추석 연휴다.</p>\n\n        <p>부모가 가장 조심할 것은 주차다. 고척스카이돔 야구장은 경기와 공연이 있는 날 주최 측이 주차장 전체를 대관해 일반 차량은 쓸 수 없다. 서울아트책보고가 공지한 12월 주차 안내에는 3~6일, 13일, 20일, 25일, 26일이 주차 불가로 표시돼 있다. 크리스마스 연휴인 <strong>12월 25일(금)과 26일(토)이 바로 그 날들</strong>이다. 행사가 없는 날에도 부설주차장은 08:00~22:00, 30분 900원(484면)으로 좁다.</p>\n\n        <p>차를 가져간다면 인근 주차장을 미리 정해 두는 게 낫다. 가장 가까운 곳은 <strong>생각공장 구로</strong>(경인로 482, 550m·도보 10분, 24시간, 10분 1,000원, 약 950면)다. <strong>동양미래대학교</strong>(경인로 445)는 도보 3분(50m)이지만 평일에는 주차할 수 없고 토·일·공휴일에만 08:00~23:00 연다(1시간 3,600원, 약 320면). <strong>중앙유통단지</strong>(경인로 53길 15, 700m)는 30분 1,000원으로 넉넉하지만 카드 결제가 되지 않는다. <strong>고척산업용품종합상가</strong>(800m, 30분 1,000원, 약 1,000면)와 <strong>아이파크몰 고척점</strong>(1,000m, 10분 1,000원, 매장별 할인 상이)도 범위 안에 있다. 대중교통이 가장 편하다.</p>\n\n        <p>전시장 안에서는 식수를 뺀 음식물 반입이 안 되고, 전시물을 훼손하면 배상 책임을 물을 수 있다. 7세 이하 아이는 보호자가 안전과 지도를 맡는다.</p>\n\n        <figure class=\"figure figure--inline figure--illus\" id=\"photo-a-2\">\n          <img src=\"assets/illus-kids-artbookbogo.jpg\" alt=\"높은 천장의 밝은 실내에 지어진 알록달록하고 따뜻한 종이집 책마을, 그림책이 꽂힌 낮은 서가들과 바닥에 둘러앉아 그림책을 읽는 가족과 아이들 삽화\" width=\"1152\" height=\"864\" loading=\"lazy\" decoding=\"async\">\n          <figcaption><span class=\"cap\">서울아트책보고 《책마을, 마을책》 전시장 풍경 삽화 — 높은 천장 아래 지어진 종이집 책마을, 그림책이 꽂힌 낮은 서가, 바닥에 둘러앉아 그림책을 읽는 가족과 아이들. 편집부가 상상해 그린 삽화로 실제 공간 사진이 아니다.</span> <span class=\"credit\">삽화 · 시선마루 편집부</span></figcaption>\n        </figure>\n\n        <h2 id=\"astro\">2. 체육관 옥상에 돔이 열린다 — 마포365천문대</h2>\n\n        <p>지하철 6호선 상수역 4번 출구에서 상수동 사거리 방면으로 300m, 횡단보도를 건너 100m를 더 가면 당인구민체육센터가 나온다. 이 체육관 옥상에 지름 5m짜리 원형 돔 천체관측실이 숨어 있다. 이름은 마포365천문대다. 교육은 4층 천문교육실에서 하고, 관측은 옥상 천체관측실에서 한다.</p>\n\n        <p>가기 전에 이름 하나를 새겨 둬야 한다. <strong>2026년 12월 4일부로 마포365구민센터의 명칭이 ‘당인구민체육센터’로 바뀌었다.</strong> 천문대 이름은 마포365천문대 그대로다. 예약은 ‘마포365천문대’로 하면 되지만, 길을 찾을 때 옛 이름으로 검색하면 헷갈리기 쉽다.</p>\n\n        <p>관측실에는 구경 200mm 굴절망원경과 100mm 태양망원경이 들어 있다. 낮에는 태양을, 밤에는 달과 별, 행성을 망원경으로 본다. 프로그램은 천체와 망원경에 대한 설명을 듣고, 개폐식 돔을 열어 직접 관측하는 차례다. 마포구 보도자료에 따르면 천문 강연과 망원경 실습, 천체관측 체험이 함께 진행된다. 다만 날이 흐리거나 비가 오면 실제 관측 대신 인공천체 수업으로 바뀐다.</p>\n\n        <p>대상은 <strong>초등학생 이상, 만 7세 이상</strong>만 받는다. 미취학 아동은 신청할 수 없고, 신청하면 자동 취소된다. 미성년자는 반드시 보호자를 포함해 신청해야 하며, 미성년자만으로는 신청할 수 없다. 정원은 회당 20명이고, 최소 운영 인원 5명에 못 미치면 폐강된다. 신청할 때 아이의 학년을 빠뜨리면 이것도 자동 취소된다. 예약에는 서울 통합계정 가입과 휴대폰 본인인증이 필요하다.</p>\n\n        <p>언제 여는지는 달마다 조금씩 다르다. 마포스포츠클럽이 올린 <strong>12월 운영일정</strong>은 이렇다. 평일 주간은 수·목·금, 평일 야간은 화·수·목·금, 토요일은 주간 1회와 야간 2회. 정기휴무는 일요일과 월요일이고, 화요일 오전은 정비 시간이다. 시간대는 서울시 공공서비스예약 안내 기준으로 평일 주간 14:00~15:00, 평일 야간 19:30~21:00, 주말은 14:00~21:30 범위에서 회차가 나뉜다. 회차마다 실제 시간은 예약 화면에서 다시 확인해야 한다.</p>\n\n        <p>예약은 서울시 공공서비스예약(<code>yeyak.seoul.go.kr</code>)에서 ‘마포365천문대’를 검색하면 된다. <strong>이용일 7일 전 오전 9시에 열려 전날 밤 11시에 닫는다.</strong> 선착순으로, 한 번에 1~20명까지 신청할 수 있다. 취소는 이용일 하루 전까지다. 값은 유료다. 요금과 감면(마포구민 등)은 예약 화면에 안내되는 금액을 확인하는 게 정확하다. 문의는 마포365천문대(02-6958-7056)나 마포스포츠클럽(02-6958-7124)으로 하면 된다.</p>\n\n        <p>2027년 1월을 기다리는 가정에는 반가운 소식이 있다. 서울시 공공서비스예약에 <strong>‘마포365천문대 겨울방학 어린이 천문교실’</strong>이 12월 22일 새로 올라왔다. 초등 1~2학년, 3~4학년, 5~6학년 세 갈래로 나뉘고, 2026년 12월 22일~2027년 1월 15일 기간에 14:00~15:30에 열린다. 정원은 20명, 접수는 <strong>2027년 1월 4일(월) 오전 9시</strong>에 열려 1월 12일(화) 밤 11시에 닫는다(1~2학년 페이지 기준, 학년별 페이지 표기가 조금씩 다르니 열기 직전에 다시 확인). 유료이며, 학년별 출생연도 기준이 빡빡하다(1~2학년은 2019~2020년생, 3~4학년은 2017~2018년생, 5~6학년은 2015~2016년생). 반면 2027년 1월 정규 관측 프로그램의 월별 운영일정 공지는 12월 24일 현재 아직 올라오지 않았다. 1월에 갈 생각이라면 마포스포츠클럽 공지와 예약 시스템을 함께 봐야 한다.</p>\n\n        <figure class=\"figure figure--inline figure--illus\" id=\"photo-b-1\">\n          <img src=\"assets/illus-kids-mapo365.jpg\" alt=\"맑은 겨울 저녁 푸른 하늘 아래 한강이 내려다보이는 옥상의 원형 흰색 천문대 돔, 돔 안쪽의 큰 망원경과 별빛을 바라보는 아이와 부모의 뒷모습 삽화\" width=\"1152\" height=\"864\" loading=\"lazy\" decoding=\"async\">\n          <figcaption><span class=\"cap\">마포365천문대 옥상 천문대 풍경 삽화 — 한강이 내려다보이는 옥상의 원형 흰색 돔, 돔 안쪽의 큰 망원경, 별빛을 바라보는 아이와 부모. 편집부가 상상해 그린 삽화로 실제 공간 사진이 아니다.</span> <span class=\"credit\">삽화 · 시선마루 편집부</span></figcaption>\n        </figure>\n\n        <h2 id=\"music\">3. 도서관인데 오디오룸이 있다 — 의정부음악도서관</h2>\n\n        <p>경전철 발곡역 1·2번 출구에서 걸어 2분. 장암 근린공원 안에 음악을 테마로 만든 공공도서관이 있다. 1호선 의정부역이나 회룡역에서 의정부경전철로 갈아타도 금방이다. 전시나 체험이 아니라, ‘듣는’ 도서관이다.</p>\n\n        <p>여는 시간은 화~금요일 오전 9시부터 오후 9시까지, 토·일요일은 오전 9시부터 오후 6시까지다. 휴관일은 매주 월요일과 일요일을 제외한 법정공휴일이다. <strong>12월 25일(금) 크리스마스는 휴관하고 12월 26일(토)은 정상 운영한다.</strong> 1월 1일도 법정공휴일이라 문을 닫는다. 입장료는 없다.</p>\n\n        <p>다만 도서관 전체가 열려 있어도 3층 음악 공간은 일찍 닫는다. 스튜디오A·B, 오디오룸, 뮤직홀, LP존의 운영시간은 09:00~18:00이고, 악기와 음향기기를 준비하는 시간이 09:00~09:30이다. 평일 저녁 7시에 가면 일반 열람실은 열려 있지만 오디오룸은 이미 닫혀 있다.</p>\n\n        <p>3층 뮤직스테이지의 오디오룸에서 하루 두 차례 음악 감상회가 열린다. <strong>오전 9시와 오후 3시</strong>다. 예약은 필요 없다. 도서관 방문객이면 누구나 별도 예약 없이 들을 수 있다. 오후 영상 상영 시간은 2026년 11월 1일부로 오후 2시에서 오후 3시로 바뀌었다. 선곡표는 매주 새로 나오고, 도서관 누리집과 인스타그램(<code>@musiclib_of_ujb</code>)에 올라온다.</p>\n\n        <p>12월 22일부터 27일까지의 선곡표를 보면 오전과 오후의 결이 다르다. 오전 9시에는 돌비 애트모스로 듣는 음반들이 흐르고, 오후 3시에는 공연 실황 영상이 상영된다.</p>\n\n        <ul>\n          <li>12월 22일(화) — 오전 9시: 조 헨더슨 《Page One》 / 오후 3시: 롭벤 포드 《New Morning: The Paris Concert》(1시간 28분)</li>\n          <li>12월 23일(수) — 오전 9시: 오케스트라 재팬, 디즈니를 연주하다 / 오후 3시: 요한 제바스티안 바흐 《크리스마스 오라토리오》 BWV 248 (2시간 37분)</li>\n          <li>12월 24일(목) — 오전 9시: 에이미 그랜트 《Home for Christmas》 / 오후 3시: 베니 골슨·터비 헤이스와 브리티시 오케스트라 1966 《Symphonic Jazz》(1시간 18분)</li>\n          <li>12월 25일(금) — 크리스마스 휴관</li>\n          <li>12월 26일(토) — 오전 9시: 데이비드 포스터 &amp; 캐서린 맥피 《Christmas Songs》 / 오후 3시: 《피아노 레전즈 호스티드 바이 칙 코리아》(1시간 3분)</li>\n          <li>12월 27일(일) — 오전 9시: 이글스 《Hotel California》 / 오후 3시: 뮤지컬 《캣츠》 무대 실황(2시간)</li>\n        </ul>\n\n        <p>선곡표 맨 아래에는 “도서관 운영 일정에 따라 곡목이나 시간이 변경될 수 있습니다”라고 적혀 있다. 오디오룸 말고도 아이와 둘러볼 곳이 있다. 1층에는 아동도서존이 있고, 2층 테이블에서는 헤드셋과 태블릿으로 원하는 음악을 들을 수 있다. 주차 공간이 좁아 도서관은 대중교통을 권한다. 가까운 공영주차장(신곡1동 동신2차아파트 옆)은 유료다. 문의는 031-828-4850이다.</p>\n\n        <figure class=\"figure figure--inline figure--illus\" id=\"photo-c-1\">\n          <img src=\"assets/illus-kids-uijeongbu-audio.jpg\" alt=\"턴테이블과 대형 우드 스피커, 청음용 의자와 소파, 겨울 햇살이 드는 통창 너머 서가와 LP 진열이 보이는 도서관 오디오룸 삽화\" width=\"1152\" height=\"864\" loading=\"lazy\" decoding=\"async\">\n          <figcaption><span class=\"cap\">의정부음악도서관 3층 오디오룸 풍경 삽화 — 턴테이블과 대형 우드 스피커, 청음용 의자와 소파, 겨울 햇살이 드는 통창 너머 서가와 LP 진열. 편집부가 상상해 그린 삽화로 실제 공간 사진이 아니다.</span> <span class=\"credit\">삽화 · 시선마루 편집부</span></figcaption>\n        </figure>\n\n        <h2 id=\"closing\">세 곳을 다녀오며</h2>\n\n        <p>세 곳 모두 한 번 다녀오는 데 반나절이면 충분하다. 값이 싸서 좋은 곳이 아니라, 아이가 직접 손을 대고 귀를 기울이는 동안 시간이 천천히 흐르는 곳이다. 다만 셋 다 부모의 확인이 먼저다. 종이집 마을은 주말 저녁 마감 시각과 고척돔 주차일을, 천문대는 초등학생 이상이라는 나이 기준과 7일 전 오전 9시라는 예약 시각을, 음악도서관은 오후 6시에 닫히는 3층과 크리스마스 휴관을 기억해 두자.</p>\n\n        <p class=\"note\">이 기사는 기관의 공식 누리집·공지사항·보도자료를 2026년 12월 24일 직접 열어 확인했습니다. 공식 자료끼리 표기가 다른 부분은 본문에 그대로 적었습니다. 요금과 운영시간은 기관 사정에 따라 바뀔 수 있으니 방문 전에 다시 확인하시기 바랍니다.</p>\n\n        <p class=\"sign\">— 정리 · 시선마루 편집부 · 2026. 12. 24.</p>\n\n      ";

  /* ---------------------------------------------------------
     주말에 뭐하지? — 한파 속, 불을 켜 둔 다섯 개의 방 (2026. 12. 26)
     12월 마지막 주말(26~27일) 서울 실내 5곳 + 연말(28~31일) 공연 4편
     ※ 검토용 사실 검증표·편집 메모는 뺀 정식 지면 본문입니다.
     --------------------------------------------------------- */
  var WEEKEND_INDOOR_BODY = "\n      <p>12월의 마지막 주말, 서울은 영하 십몇 도까지 내려간다. 토요일 낮 최고는 영하 7도, 일요일은 영하 2도에 눈이 섞인다는 예보다. 바깥에 오래 서 있기 어려운 날이다. 그래서 이번 「주말에 뭐하지?」는 문을 닫는 대신 불을 켜 둔 실내 다섯 곳으로 추렸다. 물가의 유리집, 14년 만에 새로 열린 백제의 방, 일요일에 막이 내리는 리움의 구정아, 무늬를 입은 공예의 방, 그리고 토요일 밤 아홉 시까지 늦게 닫는 박물관이다.</p>\n      <span class=\"wxcredit\"><a href=\"https://developer.apple.com/weatherkit/data-source-attribution/\" rel=\"nofollow noopener\" target=\"_blank\">&#xF8FF; Weather</a></span>\n\n      <p>한 해의 마지막 나흘(12월 28~31일)에는 무대 이야기를 곁들인다. 아이와 손주를 데리고 앉기 좋은 창극과 발레, 베토벤의 아홉 번째 교향곡, 그리고 자정을 넘기며 울리는 제야의 음악회다. 시간과 값은 12월 25일 저녁, 각 기관의 공식 안내에서 다시 확인했다. 표는 하루 사이에도 움직이니, 예매 직전에 한 번 더 보시길.</p>\n\n      <div class=\"tablewrap\">\n        <table class=\"overview\">\n          <caption>한눈에 보기 · 이번 주말(12월 26~27일) 실내 5곳</caption>\n          <thead>\n            <tr>\n              <th scope=\"col\">곳</th>\n              <th scope=\"col\">때</th>\n              <th scope=\"col\">값 · 예약</th>\n              <th scope=\"col\">놓치기 쉬운 점</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <th scope=\"row\">한강플플 〈크리스마스 캔디케인〉</th>\n              <td>26일 10:00~22:00<br />27일 10:00~21:00</td>\n              <td>무료<br />예약 없이</td>\n              <td>27일에 끝난다. 소품 만들기는 회차당 16명 현장 선착순</td>\n            </tr>\n            <tr>\n              <th scope=\"row\">한성백제박물관 재개관 · 《다시, 한성》</th>\n              <td>매일 09:00~18:00<br />(월 휴관)</td>\n              <td>무료<br />예약 없이</td>\n              <td>12월 22일 14년 만의 재개관. 12월 28일은 쉰다</td>\n            </tr>\n            <tr>\n              <th scope=\"row\">리움미술관 《구정아: 우스모스》</th>\n              <td>10:00~18:00<br />(매표 마감 17:30)</td>\n              <td>성인 18,000원<br />청소년·청년·시니어 9,000원</td>\n              <td>27일 폐막. 온라인 예약이나 현장 발권. 월 휴관</td>\n            </tr>\n            <tr>\n              <th scope=\"row\">서울공예박물관 《에퀴녹스: 추분_춘분》</th>\n              <td>10:00~18:00<br />(입장 마감 17:30)</td>\n              <td>무료<br />예약 없이 자유관람</td>\n              <td>12월은 야간 개장 없음. 어린이박물관은 사전예약제</td>\n            </tr>\n            <tr>\n              <th scope=\"row\">국립중앙박물관 토요 야간개장</th>\n              <td>26일 09:30~21:00<br />27일 09:30~17:30</td>\n              <td>상설전시관 무료<br />특별전 성인 8,000원</td>\n              <td>토요일 특별전 회차는 20:00까지. 20:30 회차 없음</td>\n            </tr>\n          </tbody>\n        </table>\n      </div>\n\n      <h3><span class=\"num\">1</span>물가의 유리집, 27일이면 문을 닫는다 — 한강플플 〈크리스마스 캔디케인〉</h3>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">일시</div><div>12월 18일(금)~27일(일) · 토요일 10:00~22:00 / 일요일 10:00~21:00(연장 운영)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">장소</div><div>뚝섬한강공원 한강플플(자벌레) 1·3층 — 7호선 자양역 3번 출구와 연결</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>1·3층 무료 · 예약 없이 (소품 만들기만 현장 접수)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">소품 만들기</div><div>26일 클레이 장식 · 27일 미니 리스 — 12:00·13:00·15:00·16:00·17:00·18:00, 회차당 16명 선착순. 매시 40분부터 1층 리버뷰 라운지에서 접수</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">사탕·산타</div><div>산타와의 사진, 숨은 캔디케인 찾기, 인스타그램 팔로우 사탕 증정 — 13:00~19:00. 연장 운영일에도 19시에 끝난다</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">문의</div><div>프로그램 070-7771-8696 · 시설 이용 02-3780-0517</div></div>\n      </div>\n\n      <p>한강플플의 크리스마스는 27일 일요일에 끝난다. 뚝섬한강공원의 자벌레를 다시 꾸민 이 복합문화공간은 1층과 3층을 무료로 연다. 1층 한강 파노라마존의 큰 트리와 수달놀이터의 산타 수달이 기다리고, 3층 ‘언더더브릿지’에서는 캐럴을 들으며 크리스마스 엽서를 색칠할 수 있다. 자양역 3번 출구에서 바로 이어지는 실내 동선이라 영하의 바람을 길게 맞을 일은 없다.</p>\n\n      <p>이번 주말에는 소품 만들기가 남았다. 토요일은 클레이 장식, 일요일은 미니 리스다. 열두 시부터 여섯 시까지 여섯 회차, 회차마다 열여섯 명이 현장에서 먼저 온 차례대로 앉는다. 접수는 회차 시작 이십 분 전인 매시 사십 분부터 받는다. 산타와 사진을 찍거나 숨은 캔디케인을 찾아 사탕을 받는 일은 오후 한 시부터 일곱 시까지다. 27일은 시설을 밤 아홉 시까지 연장하지만, 사탕 증정과 산타 포토타임은 그날도 일곱 시에 문을 닫는다.</p>\n\n      <h3><span class=\"num\">2</span>14년 만에 다시 열린 한성의 방 — 한성백제박물관 《다시, 한성》</h3>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">일시</div><div>매일 09:00~18:00 · 휴관 12월 28일(월), 1월 1일</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">장소</div><div>한성백제박물관 1층 상설전시실 · 상설전시실 2존 내 기획전시실 — 송파구 위례성대로 71</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>상설전시실 무료 · 예약 없이</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">전시</div><div>상설전시실 재개관(12월 22일) · 《다시, 한성 Hanseong, Once Again》 2026.12.22~2027.2.21</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">문의</div><div>02-2152-5800</div></div>\n      </div>\n\n      <p>12월 22일, 한성백제박물관이 2012년 개관 이후 14년 만에 상설전시실을 전면 개편해 문을 열었다. 지상 1층과 지하 1층에 흩어져 있던 전시실을 1층으로 모으고, 돌·나무·흙 세 가지 재료에서 영감을 받은 다섯 개의 존으로 백제의 첫 왕도 한성과 그 사람들의 일상을 다시 엮었다. 궁자명 곧은 입 항아리, 중국 남조에서 건너온 흑유계수호, 연꽃무늬 수막새와 서까래기와가 새로 얼굴을 보인다. 만져 볼 수 있는 체험물과 영상 자막을 두어 아이와 함께 가도 지루하지 않다.</p>\n\n      <p>상설전시실 안에 마련한 작은 기획전시실에서는 《다시, 한성》이 내년 2월 21일까지 이어진다. 보물로 지정된 나주 정촌고분의 금동신발과 익산 입점리 고분의 금동관모 두 점이 실물로 놓이고, 다른 지역의 금동관모와 금동신발은 홀로그램 영상으로 함께 펼쳐진다. 백제가 지방의 힘 있는 이들에게 보내던 위세품을 통해, 한강을 넘어 뻗어 나간 백제의 관계를 읽을 수 있다. 상설전시실 관람은 무료고 예약도 없다. 12월 28일 월요일은 쉰다. 박물관은 내년 1월부터 야간 개방을 비롯한 교육·해설 프로그램을 운영할 예정이라고 밝혔다.</p>\n\n      <h3><span class=\"num\">3</span>일요일에 막이 내리는 방 — 리움미술관 《구정아: 우스모스》</h3>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">일시</div><div>2026. 9. 5.~12. 27.(일) 폐막 · 화~일 10:00~18:00, 매표 마감 17:30 · 월 휴관</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">장소</div><div>리움미술관 M2·로비·M1 고미술 상설전시실·야외 — 용산구 이태원로55길 60-16</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>성인 18,000원 · 용산구민 15,000원 · 청년(만 19~24세)·대학(원)생·청소년(만 7~18세)·시니어(만 65세 이상) 9,000원 · 미취학 아동·장애인·국가유공자 등 무료. M1 상설전과 야외 정원은 무료</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">예약</div><div>온라인 사전 예약은 관람일 14일 전부터, 1인 4매. 현장 발권도 가능. 12월 25일 저녁 기준 26일·27일 모두 10:00~17:00 여덟 회차 예약 가능</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">예매·문의</div><div>리움미술관 홈페이지(ticket.leeum.org) · 02-2014-6900</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">찾아가기</div><div>6호선 한강진역 1번 출구에서 약 5분(언덕길)</div></div>\n      </div>\n\n      <p>리움미술관 《구정아: 우스모스》가 12월 27일 일요일로 끝난다. 9월 5일 개막한 이번 전시는 2024년 제60회 베니스 비엔날레 한국관 대표작가 구정아의 30여 년 작업을 한자리에 모은 국내 최대 규모 개인전이다. 1990년대 초기작부터 리움미술관을 위해 만든 대형 신작까지 주요 작품 35점이 M2 전시실을 넘어 로비, M1 고미술 상설전시실, 창밖의 옹벽 틈까지 스며 있다.</p>\n\n      <p>이 전시는 무료가 아니다. 성인은 18,000원, 청소년·청년·대학(원)생·시니어는 9,000원이고 용산구민은 15,000원이다. 미취학 아동과 장애인, 국가유공자 등은 무료다. M1 고미술 상설전과 야외 정원은 원래 무료라 같은 관람권으로 함께 볼 수 있다. 12월 25일 저녁 공식 예매 화면에서 보니, 토요일과 일요일 모두 열 시부터 다섯 시까지 여덟 회차가 아직 예약 가능했다. 온라인 예약은 관람일 14일 전부터 1인 4매까지 받고, 미처 예약하지 못했더라도 로비 안내데스크에서 현장 발권을 할 수 있다. 다만 마지막 주말인 만큼 사람이 몰릴 수 있어 원하는 시간이 있으면 예약을 권한다.</p>\n\n      <p>‘우스모스’는 작가가 1990년대 중반부터 발전시켜 온 ‘우스(OUSSS)’와 우주 ‘코스모스(COSMOS)’를 합친 말이다. 정해진 중심도, 정해진 관람 순서도 없다. 빛이 꺼질수록 모습을 드러내는 작품, 공간에 스며들었다 사라지는 향, 자력과 중력 사이에서 흔들리는 물체를 각자의 방식으로 이어 보는 전시다.</p>\n\n      <h3><span class=\"num\">4</span>무늬가 방이 될 때 — 서울공예박물관 《에퀴녹스: 추분_춘분》</h3>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">일시</div><div>2026. 9. 22.~2027. 3. 7. · 화~일 10:00~18:00(입장 마감 17:30) · 월 휴관</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">장소</div><div>서울공예박물관 전시1동 3층 기획전시실 — 종로구 율곡로3길 4</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>무료 · 예약 없이 자유관람</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">찾아가기</div><div>3호선 안국역 1번 출구에서 약 137m</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">어린이박물관</div><div>연나이 9세 이하 어린이와 성인 보호자 · 10:00~17:50 4회차 · 온라인 사전예약제 · 무료</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">문의</div><div>02-6450-7000</div></div>\n      </div>\n\n      <p>서울공예박물관의 현대공예 기증특별전 《에퀴녹스: 추분_춘분》은 디자인과 공예의 경계를 오간 장응복의 40여 년을 조명한다. 규방공예와 민예에서 찾은 100여 종의 무늬를 직물과 가구, 생활 공간으로 넓혀 온 작업이다. 전시1동 3층 기획전시실에서 ‘무늬집’ ‘집 속의 집’ ‘탑돌이’의 세 부분으로 이어지고, 내년 3월 7일까지 무료로 열린다.</p>\n\n      <p>12월에는 야간 개장 없이 오전 열 시부터 오후 여섯 시까지 연다. 입장은 오후 다섯 시 반까지다. 박물관은 내년 1월부터 화·수·금·토·일요일 밤 아홉 시까지 야간 관람을 다시 넓힌다고 안내하고 있다. 이번 주말은 낮에만 문을 여는 셈이니 늦은 오후라면 서둘러야 한다.</p>\n\n      <p>아이를 데려간다면 교육동의 어린이박물관도 기억해 둘 만하다. 연나이 9세 이하 어린이와 어른 보호자가 함께하는 공간으로, 열 시부터 다섯 시 오십 분까지 네 회차를 온라인 사전예약으로 운영한다. 무료지만 예약 없이는 들어갈 수 없다.</p>\n\n      <h3><span class=\"num\">5</span>토요일 밤 아홉 시의 박물관 — 국립중앙박물관</h3>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">일시</div><div>12월 26일(토) 09:30~21:00(입장 마감 20:30) / 12월 27일(일) 09:30~17:30(입장 마감 17:00)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">장소</div><div>국립중앙박물관 — 용산구 서빙고로 137</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>상설전시관 무료 · 특별전 《마리 앙투아네트 스타일》 성인 8,000원 · 청소년(만 13~24세) 6,000원 · 어린이(만 7~12세) 4,000원 · 만 6세 이하·만 65세 이상 무료</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">특별전</div><div>2026. 12. 18.~2027. 3. 31. · 특별전시실2 · 30분 단위 회차제 · 수·토 09:30~21:00(발권·입장 마감 20:20) · 토요일 회차 09:30~20:00</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">예매</div><div>티켓링크(ticketlink.co.kr/product/67417) · 1인 4매 · 잔여석은 예매 화면에서 확인 · 현장에서는 당일 표만 판매</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">문의</div><div>02-2077-9000</div></div>\n      </div>\n\n      <p>국립중앙박물관은 수요일과 토요일에 밤 아홉 시까지 문을 연다. 이번 주말로 치면 토요일인 26일이 그날이다. 상설전시관은 원래 무료고, 입장은 밤 여덟 시 반까지 받는다. 낮에 사람이 많은 곳을 피해 저녁에 도착하는 방법도 있다. 다음 날 27일은 일요일 시간표대로 오후 다섯 시 반에 닫는다.</p>\n\n      <p>지금 특별전시실 2에서는 영국 빅토리아앨버트박물관과 공동 기획한 《마리 앙투아네트 스타일》이 열리고 있다. 18세기 프랑스 왕비의 옷과 보석, 가구와 장식이 어떤 유행을 만들고, 230여 년 동안 어떻게 다시 해석돼 왔는지를 190여 점으로 보여 준다. 성인 8,000원, 청소년 6,000원, 어린이 4,000원이고 만 6세 이하와 만 65세 이상은 무료다.</p>\n\n      <p>이 전시는 30분 단위 회차제다. 토요일은 아홉 시 반부터 밤 여덟 시까지 회차가 열리고, 발권과 입장 마감이 밤 여덟 시 이십 분이라 여덟 시 반 회차는 없다. 미리 표를 잡아 두면 저녁 시간이 훨씬 한가하다. 예약은 티켓링크에서 한다. 잔여 좌석은 예매 화면에서 봐야 한다.</p>\n\n      <figure class=\"figure figure--inline figure--illus\">\n        <img src=\"assets/weekend-indoor-20261226-stage.jpg\" alt=\"눈 내리는 큰 창 앞의 작은 무대에서 흰 한복을 입은 소리꾼이 부채를 들고 북과 가야금 옆에서 노래하는 모습을 그린 수채화 일러스트\" width=\"1152\" height=\"864\" loading=\"lazy\" />\n        <figcaption><span class=\"cap\">한 해의 마지막 밤, 창밖에 눈이 내리고 무대 위의 북과 가야금이 한 해를 닫는다.</span> <span class=\"credit\">일러스트 · 시선마루 (AI 생성 이미지)</span></figcaption>\n      </figure>\n\n      <h3>한 해의 마지막 나흘, 네 개의 무대</h3>\n\n      <p>12월 28일부터 31일까지는 무대가 더 분주하다. 가족과 함께 앉기 좋은 두 편을 앞에 두고, 클래식의 밤을 뒤에 놓았다. 아래 잔여석은 12월 25일 저녁 각 예매처 화면에서 본 그대로다.</p>\n\n      <div class=\"tablewrap\">\n        <table class=\"overview\">\n          <caption>한눈에 보기 · 연말 공연(12월 26~31일)</caption>\n          <thead>\n            <tr>\n              <th scope=\"col\">공연</th>\n              <th scope=\"col\">회차</th>\n              <th scope=\"col\">값</th>\n              <th scope=\"col\">예매 현황 (12/25 저녁)</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <th scope=\"row\">국립창극단 〈2026 송년음악회-어질더질〉</th>\n              <td>31일 19:30</td>\n              <td>R 60,000 / S 40,000 / A 20,000</td>\n              <td>R 22석 · S 23석 · A 18석 (국립극장)</td>\n            </tr>\n            <tr>\n              <th scope=\"row\">유니버설발레단 〈호두까기인형〉</th>\n              <td>26·27일 14:00·18:00<br />29·30일 19:30<br />(28일 공연 없음)</td>\n              <td>VIP 140,000 / R 120,000 / S 90,000 / A 60,000 / B 30,000</td>\n              <td>회차 예매 가능(NOL은 잔여석 미표시)</td>\n            </tr>\n            <tr>\n              <th scope=\"row\">KBS교향악단 제833회 정기연주회</th>\n              <td>30일 20:00</td>\n              <td>R 150,000 / S 120,000 / A 80,000 / B 50,000 / C 10,000</td>\n              <td>NOL 전 등급 0석 (C석은 NOL 미판매)</td>\n            </tr>\n            <tr>\n              <th scope=\"row\">2026 예술의전당 제야음악회</th>\n              <td>31일 22:00</td>\n              <td>R 120,000 / S 100,000 / A 70,000 / B·합창석 50,000</td>\n              <td>전석 매진 (12/20 보도)</td>\n            </tr>\n            <tr>\n              <th scope=\"row\">제야 야외 카운트다운</th>\n              <td>31일 자정 무렵</td>\n              <td>무료</td>\n              <td>표 없이 시민 누구나</td>\n            </tr>\n          </tbody>\n        </table>\n      </div>\n\n      <h3><span class=\"num\">6</span>소리꾼의 인사로 한 해를 닫는다 — 국립창극단 〈어질더질〉</h3>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">일시</div><div>12월 31일(목) 19:30 · 100분, 휴식 없음</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">장소</div><div>국립극장 해오름극장 — 중구 장충단로 59</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>R석 60,000원 · S석 40,000원 · A석 20,000원</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">잔여석</div><div>12월 25일 저녁 국립극장 기준 — R 22석 · S 23석 · A 18석</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">출연</div><div>국립창극단 · 국립국악관현악단 · 청년교육단원 및 객원, 모두 65명 · 연출 정종임 · 음악감독 이향하 · 지휘·편곡 장태평</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">프로그램</div><div>단가 ‘사철가’ · 국립창극단 기악부 ‘흥타령’ 외 · 〈귀토〉〈효명〉〈보허자: 허공을 걷는 자〉〈오이디푸스〉 주요 넘버</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">관람</div><div>초등학생 이상 (2019년 12월 31일 이전 출생)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">예매·문의</div><div>국립극장 02-2280-4114 · NOL 티켓</div></div>\n      </div>\n\n      <p>‘어질더질’은 소리꾼이 긴 완창을 마친 뒤 관객에게 건네는 인사다. 국립창극단은 2026년의 마지막 날, 이 인사로 한 해를 닫는다. 올해 무대에 올린 네 편의 창극 〈보허자: 허공을 걷는 자〉〈효명〉〈귀토〉〈오이디푸스〉에서 주요 넘버와 장면을 골라 잇는 갈라 콘서트다. 단가 ‘사철가’로 문을 열고, 국립창극단 기악부와 국립국악관현악단, 청년교육단원, 객원 연주자가 함께하는 35인조 연주가 무대를 받친다.</p>\n\n      <p>저녁 일곱 시 반에 시작해 백 분 만에 끝난다. 초등학생 이상이면 가족이 함께 앉을 수 있고, 공연이 밤 아홉 시 십 분쯤 끝나니 지하철 막차 걱정도 덜하다. 12월 25일 저녁 국립극장 예매 화면에는 R석 22석, S석 23석, A석 18석이 남아 있었다. 세 등급 모두 아직 자리가 있어 골라 앉을 수 있다.</p>\n\n      <h3><span class=\"num\">7</span>4세부터 앉는 겨울의 고전 — 유니버설발레단 〈호두까기인형〉</h3>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">일시</div><div>2026. 12. 17.~12. 30. · 26·27일 14:00·18:00 / 29·30일 19:30 (12월 28일 공연 없음) · 120분(인터미션 20분)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">장소</div><div>세종문화회관 세종대극장 — 종로구 세종대로 175</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>VIP 140,000원 · R 120,000원 · S 90,000원 · A 60,000원 · B 30,000원</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">관람</div><div>4세 이상(2022년 12월 31일 이전 출생) — 생년월일 증빙 지참</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">특별출연</div><div>드로셀마이어 역 배우 박상원 — 12월 27일 14:00 · 30일 19:30 (25일 18:00도)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">캐스팅</div><div>클라라 역 강미선 → 이유림 (부상 변경, 12월 27일 18:00 등 3개 회차)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">예매·문의</div><div>세종문화회관 02-399-1000 · NOL 티켓 1544-1555 · 유니버설발레단 02-6949-1777. NOL은 잔여석을 표시하지 않아 예매 화면에서 회차를 골라 확인</div></div>\n      </div>\n\n      <p>유니버설발레단의 겨울 무대는 12월 30일 수요일까지 이어진다. 토요일과 일요일은 오후 두 시와 여섯 시, 29일과 30일은 저녁 일곱 시 반이다. 28일 월요일은 공연이 없다. 120분, 그 사이 이십 분의 인터미션이 들어간다.</p>\n\n      <p>관람 연령은 4세 이상이다. 2022년 12월 31일 이전에 태어난 아이면 앉을 수 있지만, 육안으로 나이를 확인할 수 없으니 생년월일이 적힌 건강보험증이나 등본을 반드시 챙겨야 한다. 드로셀마이어 역에는 배우 박상원이 특별출연한다. 12월 27일 오후 두 시와 30일 저녁 일곱 시 반이 그 회차다. 클라라 역은 강미선이 부상으로 빠져 이유림으로 바뀌었고, 27일 저녁 여섯 시 등 세 회차가 해당된다.</p>\n\n      <p>값은 B석 30,000원에서 VIP석 140,000원까지다. 이번 주말 회차들은 예매 화면에서 예매할 수 있는 상태지만, NOL 티켓은 잔여 좌석을 표시하지 않는다. 세종문화회관이나 NOL 예매 화면에서 날짜를 골라 확인해야 한다. 세종문화회관은 자체 주차장이 없다. 세종로 공영주차장도 일찍 만차가 되니 대중교통이 낫다.</p>\n\n      <h3><span class=\"num\">8</span>합창, 한 해의 끝에서 — KBS교향악단 제833회 정기연주회</h3>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">일시</div><div>12월 30일(수) 20:00</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">장소</div><div>예술의전당 콘서트홀 — 서초구 남부순환로 2406</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>R 150,000원 · S 120,000원 · A 80,000원 · B 50,000원 · C 10,000원</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">출연</div><div>지휘 조너선 노트 · 피아노 백건우(1부) · 소프라노 박소영 · 메조소프라노 이단비 · 테너 손지훈 · 바리톤 유한승(2부) · 고양시립합창단 · 서울시합창단 · 안양시립합창단</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">프로그램</div><div>모차르트 피아노 협주곡 제25번 C장조 K.503 · 베토벤 교향곡 제9번 d단조 Op.125 ‘합창’</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">잔여석</div><div>12월 25일 저녁 NOL 기준 전 등급 0석 (C석은 NOL에서 판매하지 않음 — 예술의전당 예매 화면에서 확인)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">예매·문의</div><div>예술의전당 1668-1352 · NOL 티켓 1544-1555</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">알림</div><div>일부 좌석에서 KBS중계석 실황 녹화가 진행돼 카메라 소리가 날 수 있음 · 초등학생 이상(예술의전당 기준)</div></div>\n      </div>\n\n      <p>12월 30일 저녁 여덟 시, 예술의전당 콘서트홀에서는 KBS교향악단의 제833회 정기연주회가 열린다. 지휘는 조너선 노트. 1부에서는 백건우가 모차르트 피아노 협주곡 제25번을 치고, 2부에서는 소프라노 박소영, 메조소프라노 이단비, 테너 손지훈, 바리톤 유한승과 세 합창단이 베토벤 교향곡 9번 ‘합창’을 노래한다.</p>\n\n      <p>이날을 KBS교향악단 창단 70주년 송년음악회로 알린 글이 있다면 두루 봐야 한다. 70주년 기념 송년음악회는 12월 24일에 손민수의 ‘황제’ 협연으로 열렸고, 30일은 제833회 정기연주회다. 처음 안내됐던 지휘자 장한나의 이름도 조너선 노트로 바뀌었고, 1부 모차르트와 백건우가 더해졌다.</p>\n\n      <p>표는 R석 150,000원, S석 120,000원, A석 80,000원, B석 50,000원, C석 10,000원이다. 12월 25일 저녁 NOL 티켓 화면에는 NOL이 파는 등급이 모두 0석으로 떴다. C석은 NOL에서 팔지 않으니 예술의전당 예매 화면에서 확인해야 한다. 이날 공연은 일부 좌석에서 KBS중계석 실황 녹화가 진행돼 카메라 소리가 날 수 있다.</p>\n\n      <h3><span class=\"num\">9</span>자정 전, 콘서트홀에서 — 2026 예술의전당 제야음악회</h3>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">일시</div><div>12월 31일(목) 22:00</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">장소</div><div>예술의전당 콘서트홀 — 서초구 남부순환로 2406 (관람석 2,505석)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>R 120,000원 · S 100,000원 · A 70,000원 · B·합창석 50,000원</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">출연</div><div>지휘 이병욱 · 국립심포니오케스트라 · 플루트 최나경 · 발레 유니버설발레단 강민우(수석무용수)·홍서연(코르드발레) · 사회 한석준</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">프로그램</div><div>바그너 〈탄호이저〉 서곡 · 생상스 〈서주와 론도 카프리치오소〉(최나경 편곡) · 비제/보른 〈카르멘 환상곡〉(최나경 편곡) · 하차투리안 〈스파르타쿠스〉 아다지오 · 차이콥스키 〈호두까기 인형〉 ‘스노우 파드되’ · 차이콥스키 〈1812년 서곡〉</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">예매 상황</div><div>전석 매진 — 12월 20일 연합뉴스 보도. 공식 예매 화면은 회원 로그인 뒤에 열려 잔여석 직접 확인은 하지 못함</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">야외 행사</div><div>자정 무렵 야외광장 — 오페라하우스 외벽 미디어파사드 · 불꽃놀이 · 카운트다운. 표 없이 시민 누구나(연합뉴스 12월 20일)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">중계</div><div>예술의전당 영상 플랫폼 ‘디지털 스테이지’ 실시간 중계</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">문의</div><div>예술의전당 1668-1352 · NOL 티켓</div></div>\n      </div>\n\n      <p>1994년부터 이어진 예술의전당 제야음악회가 12월 31일 밤 열 시 콘서트홀에서 열린다. 지휘자 이병욱과 국립심포니오케스트라가 함께하고, 2015년 이후 11년 만에 플루티스트 최나경이 제야 무대에 돌아와 직접 편곡한 생상스와 비제/보른을 연주한다. 2부에는 2010년 이후 16년 만에 발레가 오른다. 유니버설발레단 수석무용수 강민우와 코르드발레 홍서연이 차이콥스키 〈호두까기 인형〉의 ‘스노우 파드되’를 춘다. 사회는 한석준이 맡는다.</p>\n\n      <p>표는 이미 다 나갔다. 12월 20일 연합뉴스는 콘서트홀 2,505석에 추가로 연 합창석까지 모두 팔렸다고 전했다. 예술의전당 예매 페이지는 회원 로그인 뒤에 열려 잔여석을 직접 확인하지는 못했다. 취소표가 나오지 않는다면 콘서트홀에 앉기는 어렵다.</p>\n\n      <p>그래도 자정의 풍경은 남아 있다. 공연이 막을 내리면 야외광장에서 오페라하우스 외벽을 스크린 삼은 미디어파사드와 불꽃놀이, 카운트다운이 이어진다. 관객이 아니어도 시민 누구나 함께할 수 있다. 집에서 본다면 예술의전당의 영상 플랫폼 ‘디지털 스테이지’가 공연을 실시간으로 중계한다.</p>\n\n      <h3>이번 주말, 어떻게 움직일까</h3>\n      <p>토요일 하루에 두 곳을 본다면 용산이 편하다. 오전에 리움 《구정아: 우스모스》를 보고, 저녁에 국립중앙박물관의 토요 야간개장으로 옮기는 식이다. 리움과 국립중앙박물관은 같은 용산구에 있다. 일요일은 눈 예보가 있다. 한강플플과 리움 모두 이날이 마지막이니 사람이 몰릴 수 있다.</p>\n\n      <p>연말 무대는 시간이 겹친다. 국립창극단 〈어질더질〉은 31일 저녁 일곱 시 반 한 회뿐이라, 같은 날 예술의전당 야외 카운트다운으로 달려가기는 어렵다. 창극을 볼 것인지, 자정의 불꽃을 볼 것인지 하나를 고르는 편이 낫다. 발레 〈호두까기인형〉은 30일 저녁 회차까지 남아 있으니, KBS교향악단과 겹치는 30일은 하나를 골라야 한다.</p>\n\n      <h3>출처와 확인</h3>\n      <ul class=\"sources\">\n        <li>서울시 「한강플플 크리스마스 캔디케인 행사 및 프로그램 안내(12. 18.~27.)」(2026. 12. 16. 수정) · <a href=\"https://news.seoul.go.kr/env/archives/571822\" rel=\"nofollow noopener\" target=\"_blank\">news.seoul.go.kr/env/archives/571822</a></li>\n        <li>서울관광재단 비짓서울 한강플플 안내(이용요금 무료) · <a href=\"https://korean.visitseoul.net/entertainment/HangangPlayPlace/KOPqb6ctu\" rel=\"nofollow noopener\" target=\"_blank\">korean.visitseoul.net/entertainment/HangangPlayPlace/KOPqb6ctu</a></li>\n        <li>서울시 보도자료 「서울 2천 년 역사의 뿌리를 만나다… 한성백제박물관 상설전시실 재개관」(2026. 12. 22.) · <a href=\"https://www.seoul.go.kr/news/news_report.do?bbsNo=158&nttNo=472706\" rel=\"nofollow noopener\" target=\"_blank\">seoul.go.kr/news/news_report.do?bbsNo=158&amp;nttNo=472706</a></li>\n        <li>한성백제박물관 관람안내 · <a href=\"https://baekjemuseum.seoul.go.kr/contents.jsp?mpid=SBM0101000000\" rel=\"nofollow noopener\" target=\"_blank\">baekjemuseum.seoul.go.kr/contents.jsp?mpid=SBM0101000000</a></li>\n        <li>한성백제박물관 특별전시 《다시, 한성》 · <a href=\"https://baekjemuseum.seoul.go.kr/module/index.jsp?boardid=a&amp;code=DP&amp;mmode=content&amp;mpid=SBM0203000000&amp;pid=23766\" rel=\"nofollow noopener\" target=\"_blank\">baekjemuseum.seoul.go.kr (pid=23766)</a></li>\n        <li>리움미술관 《구정아: 우스모스》 전시 상세 · <a href=\"https://www.leeumhoam.org/leeum/exhibition/94\" rel=\"nofollow noopener\" target=\"_blank\">leeumhoam.org/leeum/exhibition/94</a></li>\n        <li>리움미술관 방문안내(관람시간·요금·예약) · <a href=\"https://www.leeumhoam.org/leeum/info/visit\" rel=\"nofollow noopener\" target=\"_blank\">leeumhoam.org/leeum/info/visit</a></li>\n        <li>리움미술관 온라인 예약·예매 · <a href=\"https://ticket.leeum.org/leeum/personal/exhibitList.do\" rel=\"nofollow noopener\" target=\"_blank\">ticket.leeum.org/leeum/personal/exhibitList.do</a></li>\n        <li>서울공예박물관 《에퀴녹스: 추분_춘분》 전시 안내 · <a href=\"https://craftmuseum.seoul.go.kr/exhibit/plan/view/194\" rel=\"nofollow noopener\" target=\"_blank\">craftmuseum.seoul.go.kr/exhibit/plan/view/194</a></li>\n        <li>서울공예박물관 관람안내(관람시간·휴관·무료) · <a href=\"https://craftmuseum.seoul.go.kr/preview/visit\" rel=\"nofollow noopener\" target=\"_blank\">craftmuseum.seoul.go.kr/preview/visit</a></li>\n        <li>서울공예박물관 어린이박물관 소개(사전예약·연령) · <a href=\"https://craftmuseum.seoul.go.kr/chimsm/introduce\" rel=\"nofollow noopener\" target=\"_blank\">craftmuseum.seoul.go.kr/chimsm/introduce</a></li>\n        <li>국립중앙박물관 《마리 앙투아네트 스타일》 전시 안내 · <a href=\"https://www.museum.go.kr/MUSEUM/contents/M0202010000.do?exhiSpThemId=3763677&amp;schM=view\" rel=\"nofollow noopener\" target=\"_blank\">museum.go.kr/MUSEUM/contents/M0202010000.do</a></li>\n        <li>국립중앙박물관 관람 안내(관람시간·휴관) · <a href=\"https://www.museum.go.kr/MUSEUM/contents/M0101000000.do\" rel=\"nofollow noopener\" target=\"_blank\">museum.go.kr/MUSEUM/contents/M0101000000.do</a></li>\n        <li>티켓링크 《마리 앙투아네트 스타일》 · <a href=\"https://www.ticketlink.co.kr/product/67417\" rel=\"nofollow noopener\" target=\"_blank\">ticketlink.co.kr/product/67417</a></li>\n        <li>국립극장 국립창극단 〈2026 송년음악회-어질더질〉 공연안내 · <a href=\"https://www.ntok.go.kr/changgeuk/pm/prfmng/performanceDetail.do?mi=21215&amp;perfId=267143\" rel=\"nofollow noopener\" target=\"_blank\">ntok.go.kr (perfId=267143)</a></li>\n        <li>국립극장 보도자료 「국립창극단 〈2026 송년음악회-어질더질〉」(2026. 12. 14.) · <a href=\"https://www.ntok.go.kr/ntok/na/ntt/selectNttInfo.do?bbsId=12034&amp;mi=21056&amp;nttSn=1002097\" rel=\"nofollow noopener\" target=\"_blank\">ntok.go.kr (nttSn=1002097)</a></li>\n        <li>세종문화회관 2026 유니버설발레단 〈호두까기인형〉 공연일정 · <a href=\"https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?performIdx=37726&amp;menuNo=200320\" rel=\"nofollow noopener\" target=\"_blank\">sejongpac.or.kr (performIdx=37726)</a></li>\n        <li>NOL 티켓 2026 유니버설발레단 〈호두까기인형〉 · <a href=\"https://nol.yanolja.com/ticket/products/P0004869\" rel=\"nofollow noopener\" target=\"_blank\">nol.yanolja.com/ticket/products/P0004869</a></li>\n        <li>KBS교향악단 제833회 정기연주회 공연소개 · <a href=\"http://kbssymphony.org/ko/concerts/concerts_view.php?number=29293\" rel=\"nofollow noopener\" target=\"_blank\">kbssymphony.org (number=29293)</a></li>\n        <li>예술의전당 KBS교향악단 제833회 정기연주회 상세(출연진 변경 안내) · <a href=\"https://www.sac.or.kr/site/main/show/show_view?SN=74852\" rel=\"nofollow noopener\" target=\"_blank\">sac.or.kr/site/main/show/show_view?SN=74852</a></li>\n        <li>NOL 티켓 KBS교향악단 제833회 정기연주회 · <a href=\"https://nol.yanolja.com/ticket/products/25017207\" rel=\"nofollow noopener\" target=\"_blank\">nol.yanolja.com/ticket/products/25017207</a></li>\n        <li>예술의전당 「우리금융그룹과 함께하는 2026 예술의전당 제야음악회」 상세 · <a href=\"https://www.sac.or.kr/site/main/show/show_view?SN=73992\" rel=\"nofollow noopener\" target=\"_blank\">sac.or.kr/site/main/show/show_view?SN=73992</a></li>\n        <li>예술의전당 보도자료 「우리금융그룹과 함께하는 2026 예술의전당 제야음악회」(2026. 12. 9.) · <a href=\"https://www.sac.or.kr/site/main/board/pressrelease/319760\" rel=\"nofollow noopener\" target=\"_blank\">sac.or.kr/site/main/board/pressrelease/319760</a></li>\n        <li>연합뉴스 「한 해의 마지막 밤까지 공연장에서…전국 제야 무대 인기」(2026. 12. 20.) · <a href=\"https://www.yna.co.kr/view/AKR20261220011200005\" rel=\"nofollow noopener\" target=\"_blank\">yna.co.kr/view/AKR20261220011200005</a></li>\n        <li>서울 날씨 예보 — Apple Weather(2026. 12. 25. 21:45 조회) · <a href=\"https://developer.apple.com/weatherkit/data-source-attribution/\" rel=\"nofollow noopener\" target=\"_blank\">Apple Weather 데이터 출처</a></li>\n      </ul>\n\n      <p class=\"note\">이 기사는 2026년 12월 25일 저녁 각 기관의 공식 누리집·보도자료·예매처 안내에서 확인한 내용으로 썼습니다. 회차·가격·남은 좌석은 하루 사이에도 달라지니 예매 전에 한 번 더 확인하시기 바랍니다. 본문의 일러스트 두 점은 글에 맞춰 새로 만든 AI 생성 이미지이며 실제 장소의 사진이 아닙니다. 공연 포스터와 타사 사진은 쓰지 않았습니다.</p>\n\n      <p class=\"sign\">— 글 · 시선마루 편집부 · 2026. 12. 25.</p>";

  /* ---------------------------------------------------------
     2026-12-26 정식 발행 — 영화 「겨울방학, 아이와 앉아 볼 영화 열 편」
     미리보기 review-winter-movies-20261226 의 본문(검토용 메모·사실 검증표 제외)에
     작품별 공식 포스터 10점(assets/posters/movie-*.jpg)을 넣은 정식 지면 본문입니다.
     --------------------------------------------------------- */
  var WINTER_MOVIES_BODY = "<p>겨울방학은 저녁이 길다. 해가 지면 아이는 방과 거실을 오가고, 어른은 저녁상을 치우다 문득 오늘 하루가 어땠는지 돌아보게 된다. 그런 밤에 한 편의 영화만큼 좋은 자리는 없다. 불을 조금 낮추고, 다섯이든 셋이든 빈자리 없이 앉아서, 한 시간 반 동안 다른 사람의 삶을 같이 들여다보는 일이다.</p>\n\n      <p>이번 겨울 시선마루에 모은 열 편은 편집인 최하진 님이 직접 고른 목록이다. 새 영화는 한 편도 없고, 십 년, 이십 년이 지난 작품이 여럿이다. 이스라엘의 아파트와 이란의 국경, 사우디아라비아의 교실과 일본의 식탁, 한국의 수영장, 그리고 태평양 한가운데까지. 아이가 어른으로 넘어가는 나이의 이야기를 저마다 다른 목소리로 품고 있는 영화들이다. 목록의 순서는 편집인이 적어 준 그대로 두었다.</p>\n\n      <p>관람등급부터 적어 둔다. 열 편 가운데 일곱 편은 전체관람가이고, 「아름다운 비행」은 1996년 당시 등급인 연소자관람가다. 연소자관람가는 오늘의 전체관람가에 해당하는 등급이다. 열다섯 살 이상이어야 볼 수 있는 영화는 「4등」과 「꾸뻬씨의 행복여행」 두 편이고, 12세 이상 관람가 작품은 없다.</p>\n\n      <p>두 편은 영화가 다루는 사정이 무겁거나 화면에 어른의 장면이 스치기 때문에 등급이 높다. 부모가 먼저 한 번 보고 아이와 같이 앉기를 권한다. 두 편 모두 부모 등 보호자를 동반하면 등급보다 어린 아이도 볼 수 있지만, 그 전에 무엇을 함께 이야기할지 어른이 먼저 생각해 두면 좋다.</p>\n\n      <p>등급이 낮은 영화도 모두 가볍지는 않다. 「아무도 모른다」와 「취한 말들을 위한 시간」은 어른이 보아도 마음이 아픈 사정을 담았다. 이 두 편은 초등학교 고학년 이상이 어른과 함께 보고, 보고 난 뒤의 대화를 영화의 절반으로 생각하는 편이 좋다. 어디서 볼 수 있는지(스트리밍·다운로드 서비스)는 이번 글에서 확인하지 않았다.</p>\n\n      <div class=\"tablewrap\">\n        <table class=\"overview\">\n          <caption>한눈에 보기 · 편집인이 고른 영화 10편 (목록 순서)</caption>\n          <thead>\n            <tr>\n              <th scope=\"col\">#</th>\n              <th scope=\"col\">영화 (원제)</th>\n              <th scope=\"col\">나라 · 연도</th>\n              <th scope=\"col\">감독</th>\n              <th scope=\"col\">러닝타임</th>\n              <th scope=\"col\">관람등급</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <td>1</td>\n              <th scope=\"row\">누들<br><span style=\"font-weight:400;color:var(--ink-3);font-size:.92em\">Noodle</span></th>\n              <td>이스라엘 · 2007</td>\n              <td>아일레트 메나헤미</td>\n              <td>100분</td>\n              <td>전체관람가</td>\n            </tr>\n            <tr>\n              <td>2</td>\n              <th scope=\"row\">취한 말들을 위한 시간<br><span style=\"font-weight:400;color:var(--ink-3);font-size:.92em\">A Time for Drunken Horses</span></th>\n              <td>이란 · 2000</td>\n              <td>바흐만 고바디</td>\n              <td>80분</td>\n              <td>전체관람가</td>\n            </tr>\n            <tr>\n              <td>3</td>\n              <th scope=\"row\">우리들<br><span style=\"font-weight:400;color:var(--ink-3);font-size:.92em\">The World of Us</span></th>\n              <td>한국 · 2016</td>\n              <td>윤가은</td>\n              <td>94분</td>\n              <td>전체관람가</td>\n            </tr>\n            <tr>\n              <td>4</td>\n              <th scope=\"row\">4등<br><span style=\"font-weight:400;color:var(--ink-3);font-size:.92em\">Fourth Place</span></th>\n              <td>한국 · 2014</td>\n              <td>정지우</td>\n              <td>119분</td>\n              <td><strong>15세이상관람가</strong></td>\n            </tr>\n            <tr>\n              <td>5</td>\n              <th scope=\"row\">아무도 모른다<br><span style=\"font-weight:400;color:var(--ink-3);font-size:.92em\">Nobody Knows</span></th>\n              <td>일본 · 2004</td>\n              <td>고레에다 히로카즈</td>\n              <td>140분</td>\n              <td>전체관람가</td>\n            </tr>\n            <tr>\n              <td>6</td>\n              <th scope=\"row\">걸어도 걸어도<br><span style=\"font-weight:400;color:var(--ink-3);font-size:.92em\">Still Walking</span></th>\n              <td>일본 · 2008</td>\n              <td>고레에다 히로카즈</td>\n              <td>114분</td>\n              <td>전체관람가</td>\n            </tr>\n            <tr>\n              <td>7</td>\n              <th scope=\"row\">와즈다<br><span style=\"font-weight:400;color:var(--ink-3);font-size:.92em\">Wadjda</span></th>\n              <td>사우디아라비아 · 독일 · 2012</td>\n              <td>하이파 알-만수르</td>\n              <td>97분</td>\n              <td>전체관람가</td>\n            </tr>\n            <tr>\n              <td>8</td>\n              <th scope=\"row\">꾸뻬씨의 행복여행<br><span style=\"font-weight:400;color:var(--ink-3);font-size:.92em\">Hector and the Search for Happiness</span></th>\n              <td>영국 · 독일 · 캐나다 · 남아프리카공화국 · 2014</td>\n              <td>피터 첼섬</td>\n              <td>119분</td>\n              <td><strong>15세이상관람가</strong></td>\n            </tr>\n            <tr>\n              <td>9</td>\n              <th scope=\"row\">아름다운 비행<br><span style=\"font-weight:400;color:var(--ink-3);font-size:.92em\">Fly Away Home</span></th>\n              <td>미국 · 1996</td>\n              <td>캐럴 발라드</td>\n              <td>107분</td>\n              <td>연소자관람가</td>\n            </tr>\n            <tr>\n              <td>10</td>\n              <th scope=\"row\">라이프 오브 파이<br><span style=\"font-weight:400;color:var(--ink-3);font-size:.92em\">Life of Pi</span></th>\n              <td>미국 · 2012</td>\n              <td>이안</td>\n              <td>127분</td>\n              <td>전체관람가</td>\n            </tr>\n          </tbody>\n        </table>\n      </div>\n\n      <h3 id=\"noodle\"><span class=\"num\">1</span>누들 — 국수 한 그릇이 이름이 될 때</h3>\n      <figure class=\"figure figure--poster\"><img src=\"assets/posters/movie-noodle.jpg\" alt=\"영화 《누들》 한국 개봉 공식 포스터 — 붉은 스카프를 두른 스튜어디스 미리와 아래쪽의 여섯 살 누들\" width=\"628\" height=\"900\" loading=\"lazy\" decoding=\"async\"><figcaption><span class=\"cap\">공식 포스터. 붉은 스카프를 두른 스튜어디스 미리와 아래쪽에서 정면을 바라보는 여섯 살 누들.</span> <span class=\"credit\">포스터 · 배급·수입 프리비젼엔터테인먼트</span></figcaption></figure>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">원제</div><div>Noodle</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">국가 · 연도</div><div>이스라엘 · 2007년 작</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">국내 개봉</div><div>2008년 8월 14일</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">감독</div><div>아일레트 메나헤미</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">러닝타임</div><div>100분 (국내 개봉판 기준)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">관람등급</div><div>전체관람가 (2008년 6월 24일 분류 · 2008-F264)</div></div>\n      </div>\n\n      <p>비행을 마치고 돌아온 스튜어디스 미리의 집에, 중국인 가정부가 급한 볼일이 있다며 여섯 살 아들을 한 시간만 봐 달라고 맡기고 나간다. 그러나 가정부는 돌아오지 않는다. 불법 체류자였던 그녀는 이미 강제 출국된 뒤였고, 말이 통하지 않는 아이만 미리의 집에 남는다. 밤새 엄마를 기다리던 아이는 식탁 위의 국수를 후루룩 비워 내고, 그날부터 ‘누들’이라는 이름을 얻는다.</p>\n\n      <p>미리는 아이를 베이징에 있는 엄마에게 돌려보내기로 마음먹는다. 전쟁으로 남편을 두 번 잃은 사람이다. 까칠한 언니 길라와 형부 이지가 함께 사는 집에 말도 통하지 않는 아이 하나가 들어오면서, 어색하게 어긋나 있던 가족의 저녁상이 조금씩 달라진다. 아이는 어른들의 말을 알아듣지 못하지만 표정과 젓가락질과 국수 한 그릇으로 먼저 다가오고, 어른이 아이를 돌본다고 생각했는데 되돌아오는 쪽은 미리 가족이다.</p>\n\n      <p>국내 개봉 당시 전체관람가를 받았다. 등급만 보면 초등학교 저학년도 볼 수 있다. 다만 영화의 출발점이 ‘엄마와 헤어진 아이’이고, 그 엄마가 이민국에 잡혀 강제 출국했다는 사정은 어린 관객에게 질문을 남길 수 있다. 보고 나서는 “누들은 왜 이름을 얻게 되었을까”, “말이 통하지 않는 사람과 친해지려면 무엇이 필요할까”를 물어보면 좋다.</p>\n      <h3 id=\"drunken-horses\"><span class=\"num\">2</span>취한 말들을 위한 시간 — 국경을 건너는 열두 살 가장</h3>\n      <figure class=\"figure figure--poster\"><img src=\"assets/posters/movie-drunken-horses.jpg\" alt=\"영화 《취한 말들을 위한 시간》 한국 개봉 공식 포스터 — 눈 내리는 국경 마을 앞에 선 소녀의 얼굴\" width=\"800\" height=\"1146\" loading=\"lazy\" decoding=\"async\"><figcaption><span class=\"cap\">공식 포스터. 눈 내리는 국경 마을과 소녀의 얼굴이 겹쳐진다.</span> <span class=\"credit\">포스터 · 배급 영화사 백두대간</span></figcaption></figure>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">원제</div><div>A Time for Drunken Horses</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">국가 · 연도</div><div>이란 · 2000년 작</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">국내 개봉</div><div>2004년 7월 30일</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">감독</div><div>바흐만 고바디</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">러닝타임</div><div>80분</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">관람등급</div><div>전체관람가 (2004년 3월 23일 분류 · 2004-F087)</div></div>\n      </div>\n\n      <p>이란과 이라크의 국경 마을 바네. 어머니가 막내를 낳다 세상을 떠나고, 아버지마저 지뢰를 밟고 숨지면서 열두 살 아윱은 갑자기 동생들의 가장이 된다. 학교를 그만두고 일을 찾아 나선 아윱에게 다리가 불편한 동생 마디의 수술은 감당하기 어려운 숙제다. 수술비를 마련하려던 끝에 그는 국경을 넘나드는 밀수 행렬의 심부름꾼이 된다.</p>\n\n      <p>눈보라를 맞으며 짐을 나르는 길에서 밀수꾼들은 말과 노새에게 술을 먹인다. 뼈를 파고드는 추위를 버티게 하려고. 영화의 제목은 여기서 왔을 것이다. 바흐만 고바디 감독은 자기 고향 마을의 사람들을 데리고, 직업 배우가 아닌 얼굴들로 이 이야기를 찍었다. 80분의 짧은 시간 동안 영화는 전쟁이 끝난 뒤에도 국경에 남은 것과, 가난이 아이에게 어떤 일을 시키는지를 담담하게 보여 준다. 2000년 칸 영화제 카메라도르상을 공동 수상했다.</p>\n\n      <p>전체관람가이지만, 영화가 담고 있는 사정은 결코 가볍지 않다. 지뢰, 밀수, 아동 노동, 동생의 수술비를 조건으로 누나가 시집을 가는 대목이 차례로 지나간다. 초등학교 고학년 이상이 부모와 함께 보기를 권한다. 보기 전에 “이란과 이라크의 국경은 어떤 곳인지”, “전쟁이 끝난 뒤에도 왜 사람들은 가난할까”를 짧게 이야기해 두고, 보고 나서는 “아윱은 왜 학교를 그만두었을까”, “가족을 위해 누나가 감당한 일은 무엇이었을까”를 물어보면 좋다.</p>\n      <h3 id=\"world-of-us\"><span class=\"num\">3</span>우리들 — 방학과 개학 사이, ‘친구’라는 이름</h3>\n      <figure class=\"figure figure--poster\"><img src=\"assets/posters/movie-world-of-us.jpg\" alt=\"영화 《우리들》 한국 개봉 공식 포스터 — 붉은 꽃이 핀 자리에 마주 앉은 두 소녀\" width=\"800\" height=\"1146\" loading=\"lazy\" decoding=\"async\"><figcaption><span class=\"cap\">공식 포스터. 붉은 꽃이 핀 자리, 마주 앉아 서로를 바라보는 두 소녀.</span> <span class=\"credit\">포스터 · 배급 엣나인필름</span></figcaption></figure>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">원제</div><div>The World of Us</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">국가 · 연도</div><div>한국 · 2016년 작</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">국내 개봉</div><div>2016년 6월 16일</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">감독</div><div>윤가은</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">러닝타임</div><div>94분 29초</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">관람등급</div><div>전체관람가 (2016년 4월 26일 분류 · 2016-MF00636)</div></div>\n      </div>\n\n      <p>방학식 날, 친구들의 생일 초대를 받지 못하고 혼자 교실 청소를 하던 열한 살 선은 전학 온 지아를 만난다. 늘 혼자였던 선에게 처음으로 친구가 생긴다. 두 아이는 서로의 집에 놀러 가고 비밀을 나누며 그해 여름 가장 반짝이는 방학을 보낸다.</p>\n\n      <p>개학이 다가오면서 일이 틀어진다. 지아는 학원에서 만난 아이들의 무리에 끼고 싶어 하고, 그 무리를 이끄는 보라와 선 사이에는 이미 보이지 않는 선이 그어져 있다. 지아는 선과의 약속을 어기고, 선은 다시 혼자가 된다. 어른들은 아이들의 다툼을 성장통쯤으로 넘기지만, 윤가은 감독은 교실을 하나의 작은 사회로 놓고 누군가를 밀어내고 다시 손을 잡는 아이들의 마음을 오래 따라간다.</p>\n\n      <p>윤가은 감독의 첫 장편으로, 2016년 청룡영화상 신인감독상과 2017년 백상예술대상 영화 각본상을 받았고, 2016년 베를린국제영화제 제너레이션 부문에도 초청됐다. 전체관람가. 동갑내기 아이들은 자기 이야기처럼 볼 것이다. 보고 나서는 “학교에서 누군가를 따돌리는 일은 왜 생길까”, “그때 나는 어느 쪽에 서 있었을까”를 물어보면 좋다. 어른도 자기 학창 시절의 답을 함께 찾아보게 된다.</p>\n      <h3 id=\"fourth-place\"><span class=\"num\">4</span>4등 — 0.02초 뒤의 아이</h3>\n      <figure class=\"figure figure--poster\"><img src=\"assets/posters/movie-fourth-place.jpg\" alt=\"영화 《4등》 한국 개봉 공식 포스터 — 수영장 물속에서 카메라를 올려다보는 준호\" width=\"800\" height=\"1144\" loading=\"lazy\" decoding=\"async\"><figcaption><span class=\"cap\">공식 포스터. 수영장 물속, 물안경을 이마에 올린 준호가 위를 올려다본다.</span> <span class=\"credit\">포스터 · 배급 프레인글로벌</span></figcaption></figure>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">원제</div><div>Fourth Place</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">국가 · 연도</div><div>한국 · 2014년 작</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">국내 개봉</div><div>2016년 4월 13일</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">감독</div><div>정지우</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">러닝타임</div><div>119분 37초 (영상물등급위원회·KOBIS 기준. 한국영화데이터베이스에는 116분으로 적혀 있다)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">관람등급</div><div>15세이상관람가 (2016년 3월 24일 분류 · 2016-MF00433 · 주제·폭력성·대사·모방위험 15세, 공포·약물 12세)</div></div>\n      </div>\n\n      <p>수영이 좋은 열두 살 준호. 그러나 대회만 나가면 4등을 벗어나지 못한다. 1등만 기억하는 세상에서 엄마는 아들의 4등을 견디지 못하고, 새 코치 광수를 찾아간다. 16년 전 아시아 신기록을 세웠다는 국가대표 출신 광수는 엄마에게 연습 기간 수영장 출입을 금지하고 아이를 홀로 맡는다.</p>\n\n      <p>대회를 앞두고도 PC방 마우스와 소주잔을 손에 쥐고 있는 코치. 의심 반 기대 반으로 시간이 흐르고, 준호는 마침내 1등과 0.02초 차이로 생애 첫 은메달을 목에 건다. 온 집안에 웃음이 번지던 그때, 동생 기호가 해맑게 묻는다. “정말 맞고 하니까 잘 한 거야? 예전에는 안 맞아서 맨날 4등 했던 거야, 형?” 이 한 마디에 준호의 멍든 몸이 드러난다.</p>\n\n      <p>국가인권위원회가 제작에 함께한 인권 영화다. 감독은 훈련이라는 이름으로 아이에게 쏟아지는 폭력을 정면으로 들여다본다. 등급은 15세 이상 관람가로, 주제·폭력성·대사·모방위험이 열다섯 살 기준이고 공포·약물은 열두 살 기준이다. 부모 등 보호자를 동반하면 등급보다 어린 아이도 볼 수 있지만, 부모가 먼저 보고 판단하기를 권한다. 함께 본다면 “선수를 만드는 일과 사람을 망가뜨리는 일은 어디서 갈릴까”, “1등이 아니면 아무것도 아닌 걸까”를 이야기해 보면 좋다.</p>\n      <h3 id=\"nobody-knows\"><span class=\"num\">5</span>아무도 모른다 — 엄마가 남긴 쪽지 한 장</h3>\n      <figure class=\"figure figure--poster\"><img src=\"assets/posters/movie-nobody-knows.jpg\" alt=\"영화 《아무도 모른다》 2017년 재개봉 공식 포스터 — 마루에 나란히 앉은 네 남매\" width=\"800\" height=\"1146\" loading=\"lazy\" decoding=\"async\"><figcaption><span class=\"cap\">공식 포스터(2017년 재개봉). 마루에 나란히 앉은 네 남매.</span> <span class=\"credit\">포스터 · 배급 디스테이션 · 수입 엔케이컨텐츠</span></figcaption></figure>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">원제</div><div>Nobody Knows (誰も知らない)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">국가 · 연도</div><div>일본 · 2004년 작</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">국내 개봉</div><div>2005년 4월 1일 (재개봉 2017년 2월 8일)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">감독</div><div>고레에다 히로카즈</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">러닝타임</div><div>140분 40초</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">관람등급</div><div>전체관람가 (2005년 3월 9일 · 2005-F059 / 2016년 12월 5일 재분류 · 2016-MF01982)</div></div>\n      </div>\n\n      <p>도쿄의 작은 아파트에 네 남매가 산다. 열두 살 아키라, 교코, 시게루, 그리고 막내 유키. 어느 날 엄마가 ‘크리스마스 전에는 돌아오겠다’는 메모와 약간의 돈을 남기고 떠난다. 아이들은 엄마가 돌아오기를 기다리며 하루하루를 보낸다. 겨울이 지나고 봄이 되어도 엄마는 오지 않는다.</p>\n\n      <p>1988년 일본에서 실제로 있었던 사건에 바탕을 둔 이야기다. 고레에다 히로카즈 감독은 아이들의 눈높이에 카메라를 두고, 방 안에 차츰 어수선해지는 살림과 어른 없이도 서로를 돌보려는 아이들의 하루를 담담하게 담아낸다. 아키라를 연기한 야기라 유야는 2004년 칸 영화제에서 최연소 남우주연상을 받았다.</p>\n\n      <p>전체관람가이지만, 영화의 무게를 미리 알고 보는 편이 좋다. 부모의 방치와 아이들의 가난과 고립이 영화의 바탕이다. 초등학교 고학년 이상이 어른과 함께 보기를 권한다. 보고 나서는 “우리 주변에 보이지 않는 아이는 없는지”, “어른이 있어야 할 자리는 어디인지”를 함께 이야기해 보면 좋다.</p>\n      <figure class=\"figure figure--inline figure--illus\">\n        <img src=\"assets/winter-movies-20261226-cinema.jpg\" alt=\"눈 쌓인 동네 극장 앞, 할머니와 아이가 손을 잡고 불 켜진 문으로 걸어가는 겨울 저녁 수채화 일러스트\" width=\"1152\" height=\"864\" loading=\"lazy\" decoding=\"async\">\n        <figcaption><span class=\"cap\">눈 내리는 저녁, 할머니와 아이가 손잡고 동네 극장의 불 켜진 문으로 걸어간다. 영화는 다 보고 난 뒤에 다시 시작된다.</span> <span class=\"credit\">일러스트 · 시선마루 (AI 생성 이미지)</span></figcaption>\n      </figure>\n      <h3 id=\"still-walking\"><span class=\"num\">6</span>걸어도 걸어도 — 기일 상에 모인 가족</h3>\n      <figure class=\"figure figure--poster\"><img src=\"assets/posters/movie-still-walking.jpg\" alt=\"영화 《걸어도 걸어도》 2025년 재개봉 공식 포스터 — 여름 숲길에 나란히 선 네 사람\" width=\"800\" height=\"1146\" loading=\"lazy\" decoding=\"async\"><figcaption><span class=\"cap\">공식 포스터(2025년 재개봉). 여름 숲길에 나란히 선 네 사람.</span> <span class=\"credit\">포스터 · 배급·수입 영화사 진진</span></figcaption></figure>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">원제</div><div>Still Walking (歩いても 歩いても)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">국가 · 연도</div><div>일본 · 2008년 작</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">국내 개봉</div><div>2009년 6월 18일 (재개봉 2016년 8월 4일 · 2025년 5월 21일)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">감독</div><div>고레에다 히로카즈</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">러닝타임</div><div>114분</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">관람등급</div><div>전체관람가 (2009년 6월 4일 분류 · 2009-F187)</div></div>\n      </div>\n\n      <p>열두 해 전, 바다에서 다른 아이를 구하다 세상을 떠난 장남 준페이. 해마다 그의 기일이 돌아오면 요코야마 집안 사람들이 고향집에 모인다. 은퇴한 의사인 아버지와 어머니, 살아남은 아들 료타와 누나 지나미 가족, 그리고 료타가 데려온 아내 유카리와 의붓아들 아쓰시. 영화는 그날 하루의 시간을 거의 그대로 따라간다.</p>\n\n      <p>장남을 잃은 부모는 십 년이 지나도 그를 놓지 못하고, 살아남은 아들은 그 자리에 서지 못한 자신을 자꾸만 들여다본다. 아버지는 아들이 의사가 되지 않은 것을 서운해하고, 어머니는 장남이 구해 준 소년 요시오를 해마다 초대하면서도 마음 한구석에 말하지 못한 것을 묻어 둔다. 밥상을 차리고 차를 나누는 동안 가족은 조금씩 서로에게 상처를 주고, 조금씩 다시 곁에 앉는다.</p>\n\n      <p>고레에다 히로카즈 감독이 2008년에 내놓은 작품으로, 마르델플라타 국제영화제에서 최우수작품상을 받았다. 전체관람가로 가족이 함께 앉기 좋은 영화다. 보고 나서는 “부모와 자식은 왜 가까울수록 표현이 서툴까”, “우리 집 식탁에는 말하지 못한 이야기가 무엇인지”를 조용히 나누어 보면 좋다.</p>\n      <h3 id=\"wadjda\"><span class=\"num\">7</span>와즈다 — 초록 자전거를 향한 열 살의 질문</h3>\n      <figure class=\"figure figure--poster\"><img src=\"assets/posters/movie-wadjda.jpg\" alt=\"영화 《와즈다》 한국 개봉 공식 포스터 — 검은 머리수건을 쓴 와즈다의 옆얼굴과 자전거를 타는 두 아이\" width=\"800\" height=\"1140\" loading=\"lazy\" decoding=\"async\"><figcaption><span class=\"cap\">공식 포스터. 검은 머리수건을 쓴 와즈다의 옆얼굴, 아래쪽에는 자전거를 나란히 탄 두 아이.</span> <span class=\"credit\">포스터 · 배급 프레인글로벌 · 수입 크리스리픽쳐스인터내셔널</span></figcaption></figure>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">원제</div><div>Wadjda (وجدة)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">국가 · 연도</div><div>사우디아라비아 · 독일 · 2012년 작</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">국내 개봉</div><div>2014년 6월 19일</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">감독</div><div>하이파 알-만수르</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">러닝타임</div><div>97분 34초</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">관람등급</div><div>전체관람가 (2014년 5월 2일 분류 · 2014-MF00483)</div></div>\n      </div>\n\n      <p>열 살 와즈다의 요즘 최고 관심사는 자전거다. 이웃집 압둘라가 타고 다니는 것이 늘 부러웠는데, 단골 가게에 마음에 쏙 드는 초록색 자전거가 새로 들어온다. 그러나 엄마는 여자가 자전거를 타면 아이를 못 낳는다며 사 주지 않는다.</p>\n\n      <p>와즈다는 팔찌를 만들어 팔고, 몰래 연애편지를 전하는 심부름도 하며 돈을 모은다. 하지만 800리얄은 좀처럼 모이지 않는다. 그때 학교에서 상금 1,000리얄이 걸린 코란 경전 퀴즈대회가 열린다는 소식이 들린다. 사우디아라비아에서 전편을 촬영한 첫 장편영화이자, 사우디 여성 감독이 만든 첫 장편영화다. 이 영화는 사우디아라비아가 처음으로 아카데미 외국어영화상에 출품한 작품이기도 하다.</p>\n\n      <p>전체관람가. 학교와 거리에서 지켜야 하는 규칙이 낯설게 느껴질 수 있으니, “그곳에서는 이렇다는데 우리는 어떨까” 하고 비교해 보는 것도 좋다. 보고 나서는 와즈다의 질문 “왜 여자는 자전거를 탈 수 없나요?”를 다시 꺼내 보면 좋다. 규칙이 부당하다고 느낄 때 사람은 어떻게 행동할 수 있는지, 세상은 어디서부터 조금씩 바뀌는지 이야기해 보면 좋다.</p>\n      <h3 id=\"hector\"><span class=\"num\">8</span>꾸뻬씨의 행복여행 — 행복을 적는 노트 한 권</h3>\n      <figure class=\"figure figure--poster\"><img src=\"assets/posters/movie-hector.jpg\" alt=\"영화 《꾸뻬씨의 행복여행》 한국 개봉 공식 포스터 — 빨간 나비넥타이를 맨 헥터와 옆을 나는 빨간 비행기\" width=\"800\" height=\"1140\" loading=\"lazy\" decoding=\"async\"><figcaption><span class=\"cap\">공식 포스터. 빨간 나비넥타이를 맨 헥터와 그 옆을 나는 빨간 비행기.</span> <span class=\"credit\">포스터 · 배급·수입 그린나래미디어</span></figcaption></figure>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">원제</div><div>Hector and the Search for Happiness</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">국가 · 연도</div><div>영국 · 독일 · 캐나다 · 남아프리카공화국 · 2014년 작</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">국내 개봉</div><div>2014년 11월 27일</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">감독</div><div>피터 첼섬</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">러닝타임</div><div>119분 29초</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">관람등급</div><div>15세이상관람가 (2014년 10월 28일 분류 · 2014-MF01163 · 선정성 15세, 그 밖의 항목 12세)</div></div>\n      </div>\n\n      <p>정신과 의사 헥터는 매일 자신이 불행하다고 호소하는 사람들을 만난다. 과연 진정한 행복이란 무엇일까. 그는 모든 것을 제쳐 두고 행복의 비밀을 찾아 여행을 떠난다. 상하이의 사업가, 아프리카의 마약 밀매상, 생애 마지막 여행을 떠난 말기암 환자, 그리고 LA에 두고 온 첫사랑. 여행지에서 만난 인연들과 부딪히며 헥터는 조금씩 자기만의 행복 목록을 완성해 간다.</p>\n\n      <p>프랑수아 를로르의 소설을 바탕으로 했고, 피터 첼섬 감독이 연출했다. 사이먼 페그가 헥터를, 로자먼드 파이크가 그의 연인 클라라를 연기한다. 수다스럽고 유쾌한 여행담 같지만, 영화가 끝까지 붙들고 있는 질문은 하나다. 행복은 어디에 있고, 우리는 그것을 알아보고 있는가.</p>\n\n      <p>등급은 15세 이상 관람가다. 영상물등급위원회는 이 영화의 선정성 항목을 15세로 분류하면서, “일부 장면에서 자녀들에게 보여주고 싶지 않은 내용이 있을 수 있어 관람 전 부모 등의 검토 및 주의가 필요한 영화”라고 적어 두었다. 부모가 먼저 보고 괜찮다고 판단되면 고등학생 자녀와 함께 보기 좋다. 보고 나서는 “돈과 사랑과 건강 가운데 무엇이 행복을 만드는가”, “행복은 목록으로 적을 수 있는 것인가”를 물어보면 좋다.</p>\n      <h3 id=\"fly-away-home\"><span class=\"num\">9</span>아름다운 비행 — 기러기와 함께 가을을 건너는 법</h3>\n      <figure class=\"figure figure--poster\"><img src=\"assets/posters/movie-fly-away-home.jpg\" alt=\"영화 《아름다운 비행》 한국 개봉 공식 포스터 — 노을 진 하늘을 나는 초경량 비행기와 기러기 떼\" width=\"800\" height=\"1156\" loading=\"lazy\" decoding=\"async\"><figcaption><span class=\"cap\">공식 포스터. 노을 진 하늘을 가로질러 초경량 비행기와 기러기 떼가 날아오른다.</span> <span class=\"credit\">포스터 · 수입 콜럼비아 트라이스타</span></figcaption></figure>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">원제</div><div>Fly Away Home</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">국가 · 연도</div><div>미국 · 1996년 작</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">국내 개봉</div><div>1996년 12월 28일</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">감독</div><div>캐럴 발라드</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">러닝타임</div><div>107분</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">관람등급</div><div>연소자관람가 (1996년 10월 29일 분류 · 96-383 — 오늘의 전체관람가에 해당)</div></div>\n      </div>\n\n      <p>교통사고로 엄마를 잃은 열세 살 에이미는 캐나다 온타리오에 사는 아버지 곁으로 간다. 발명가인 아버지와 낯선 살림을 시작한 어느 날, 에이미는 공사 현장에 밀려 버려진 야생 기러기 알을 발견해 집으로 가져온다. 알에서 깨어난 새끼 기러기들은 에이미를 엄마로 여기고 그녀의 걸음만 따라다닌다.</p>\n\n      <p>기러기는 태어나서 처음 만난 존재를 어미로 여기고, 어미가 가르쳐 준 길로 철을 난다. 그러나 사람 손에서 자란 기러기는 날지 못하면 날개를 잘라야 한다는 규칙이 있다. 에이미는 아버지와 함께 초경량 비행기를 만들고, 기러기들이 그 비행기를 어미처럼 따르게 해 남쪽으로 이끌고 가기로 한다. 실제로 캐나다의 빌 리시먼이 기러기와 초경량 항공기로 철새 이동을 이끌었던 일을 바탕으로 한 이야기다.</p>\n\n      <p>연소자관람가 등급은 오늘의 전체관람가에 해당한다. 그러나 영화 첫머리에서 엄마가 교통사고로 세상을 떠나는 장면이 나오므로, 어린아이와 본다면 그 장면을 곁에서 안아 주며 넘기면 좋다. 보고 나서는 “기러기는 왜 에이미를 엄마라고 생각했을까”, “작은 생명을 돌본다는 건 무엇일까”를 물어보면 좋다.</p>\n      <h3 id=\"life-of-pi\"><span class=\"num\">10</span>라이프 오브 파이 — 호랑이와 함께 보낸 이백이십칠 일</h3>\n      <figure class=\"figure figure--poster\"><img src=\"assets/posters/movie-life-of-pi.jpg\" alt=\"영화 《라이프 오브 파이》 2018년 재개봉 공식 포스터 — 구명보트 위의 파이와 벵골 호랑이 리처드 파커\" width=\"800\" height=\"1148\" loading=\"lazy\" decoding=\"async\"><figcaption><span class=\"cap\">공식 포스터(2018년 재개봉). 구명보트에 선 파이와 벵골 호랑이 리처드 파커.</span> <span class=\"credit\">포스터 · 배급·수입 월트디즈니컴퍼니코리아</span></figcaption></figure>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">원제</div><div>Life of Pi</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">국가 · 연도</div><div>미국 · 2012년 작</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">국내 개봉</div><div>2013년 1월 1일 (재개봉 2018년 4월 12일)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">감독</div><div>이안</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">러닝타임</div><div>126분 51초</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">관람등급</div><div>전체관람가 (2012년 10월 17일 3D · 2012-F782 / 2012년 10월 23일 · 2012-F805 / 2018년 3월 19일 · 2018-MF00499)</div></div>\n      </div>\n\n      <p>인도 퐁디셰리에서 동물원을 운영하던 파이의 가족이 캐나다로 이민을 떠난다. 동물들을 싣고 가던 화물선이 폭풍우 속에서 침몰하고, 파이만 간신히 구명보트에 오른다. 보트에는 다리를 다친 얼룩말과 굶주린 하이에나, 바나나 뭉치를 타고 올라온 오랑우탄이 있었고, 보트 아래에는 벵골 호랑이 ‘리처드 파커’가 숨어 있었다.</p>\n\n      <p>결국 보트에는 파이와 리처드 파커만 남는다. 파이는 배에서 발견한 생존 지침서를 펼치며 호랑이와 함께 바다 위에서 살아가는 법을 익혀 간다. 태평양 한가운데서 그는 집채만 한 고래와 빛을 내는 해파리, 하늘을 나는 물고기, 미어캣이 사는 섬을 지나간다. 영화는 이 기이한 항해를 통해, 사람이 무엇을 믿고 살아가는지를 묻는다.</p>\n\n      <p>얀 마텔의 2001년 소설을 바탕으로 이안 감독이 연출했고, 제85회 아카데미영화제에서 감독상을 포함해 네 부문을 받았다. 전체관람가지만 폭풍우로 배가 침몰하는 장면과 동물들 사이의 다툼이 나오므로, 어린아이는 부모와 함께 보기를 권한다. 보고 나서는 “이야기는 왜 우리에게 필요한가”, “믿음은 어디에서 오는가”를 물어보면 좋다.</p>\n\n      <h3 id=\"howto\">아이와 함께 볼 때</h3>\n\n      <p>겨울방학이 열흘 남짓 있다면 하루 한 편이면 족하다. 가벼운 마음으로 시작하고 싶은 날에는 「와즈다」나 「우리들」, 「아름다운 비행」을 권한다. 마음이 따뜻해지는 쪽으로 가고 싶으면 「누들」과 「걸어도 걸어도」, 크게 숨을 쉬고 싶은 날에는 「라이프 오브 파이」. 무거운 세 편(「아무도 모른다」, 「취한 말들을 위한 시간」, 「4등」)은 시간을 넉넉히 두고, 보고 난 뒤 이야기할 틈을 남겨 두고 보기를 권한다. 「꾸뻬씨의 행복여행」은 부모가 먼저 보고 아이와 앉을지 정하면 좋다.</p>\n\n      <p>영화를 다 보고 나서 아이에게 한 가지만 물어보자. “오늘 가장 기억에 남는 장면은 뭐였어?” 정답을 원하지 않고, 아이가 고른 장면을 그대로 들어 주는 것만으로도 영화는 두 번 보는 것이 된다. 불을 다시 켜고, 아이가 먼저 입을 떼기를 조용히 기다리는 그 몇 분이 그날 영화의 마지막 장면이다.</p>\n\n      <h3 id=\"sources\">출처와 확인</h3>\n      <ul class=\"sources\">\n        <li>KOBIS 영화관입장권통합전산망 — 「누들」 작품 정보 · <a href=\"https://www.kobis.or.kr/kobis/business/mast/mvie/searchMovieDtl.do?code=20081092\" rel=\"nofollow noopener\" target=\"_blank\">kobis.or.kr (code=20081092)</a></li>\n        <li>KOBIS — 「취한 말들을 위한 시간」 작품 정보 · <a href=\"https://www.kobis.or.kr/kobis/business/mast/mvie/searchMovieDtl.do?code=20040635\" rel=\"nofollow noopener\" target=\"_blank\">kobis.or.kr (code=20040635)</a></li>\n        <li>KOBIS — 「우리들」 작품 정보 · <a href=\"https://www.kobis.or.kr/kobis/business/mast/mvie/searchMovieDtl.do?code=20153450\" rel=\"nofollow noopener\" target=\"_blank\">kobis.or.kr (code=20153450)</a></li>\n        <li>KOBIS — 「4등」 작품 정보 · <a href=\"https://www.kobis.or.kr/kobis/business/mast/mvie/searchMovieDtl.do?code=20145182\" rel=\"nofollow noopener\" target=\"_blank\">kobis.or.kr (code=20145182)</a></li>\n        <li>KOBIS — 「아무도 모른다」 작품 정보 · <a href=\"https://www.kobis.or.kr/kobis/business/mast/mvie/searchMovieDtl.do?code=20050038\" rel=\"nofollow noopener\" target=\"_blank\">kobis.or.kr (code=20050038)</a></li>\n        <li>KOBIS — 「걸어도 걸어도」 작품 정보 · <a href=\"https://www.kobis.or.kr/kobis/business/mast/mvie/searchMovieDtl.do?code=20090340\" rel=\"nofollow noopener\" target=\"_blank\">kobis.or.kr (code=20090340)</a></li>\n        <li>KOBIS — 「와즈다」 작품 정보 · <a href=\"https://www.kobis.or.kr/kobis/business/mast/mvie/searchMovieDtl.do?code=20148762\" rel=\"nofollow noopener\" target=\"_blank\">kobis.or.kr (code=20148762)</a></li>\n        <li>KOBIS — 「꾸뻬씨의 행복여행」 작품 정보 · <a href=\"https://www.kobis.or.kr/kobis/business/mast/mvie/searchMovieDtl.do?code=20142843\" rel=\"nofollow noopener\" target=\"_blank\">kobis.or.kr (code=20142843)</a></li>\n        <li>KOBIS — 「아름다운 비행」 작품 정보 · <a href=\"https://www.kobis.or.kr/kobis/business/mast/mvie/searchMovieDtl.do?code=19960366\" rel=\"nofollow noopener\" target=\"_blank\">kobis.or.kr (code=19960366)</a></li>\n        <li>KOBIS — 「라이프 오브 파이」 작품 정보 · <a href=\"https://www.kobis.or.kr/kobis/business/mast/mvie/searchMovieDtl.do?code=20128386\" rel=\"nofollow noopener\" target=\"_blank\">kobis.or.kr (code=20128386)</a></li>\n        <li>영상물등급위원회(KMRB) 등급분류 검색 — 영화 목록 · <a href=\"https://www.kmrb.or.kr/main/gd/grade/selectGradeList.do?category=MV&amp;mi=1090\" rel=\"nofollow noopener\" target=\"_blank\">kmrb.or.kr (category=MV)</a></li>\n        <li>KMRB 「누들」 등급분류 상세(전체관람가, 2008-F264) · <a href=\"https://www.kmrb.or.kr/main/gd/grade/selectGradeInfo.do?category=MV&rcvNo=4727\" rel=\"nofollow noopener\" target=\"_blank\">kmrb.or.kr (rcvNo=4727)</a></li>\n        <li>KMRB 「취한 말들을 위한 시간」 등급분류 상세(전체관람가, 2004-F087) · <a href=\"https://www.kmrb.or.kr/main/gd/grade/selectGradeInfo.do?category=MV&rcvNo=-10994\" rel=\"nofollow noopener\" target=\"_blank\">kmrb.or.kr (rcvNo=-10994)</a></li>\n        <li>KMRB 「우리들」 등급분류 상세(전체관람가, 2016-MF00636) · <a href=\"https://www.kmrb.or.kr/main/gd/grade/selectGradeInfo.do?category=MV&rcvNo=1146527\" rel=\"nofollow noopener\" target=\"_blank\">kmrb.or.kr (rcvNo=1146527)</a></li>\n        <li>KMRB 「4등」 등급분류 상세(15세이상관람가, 2016-MF00433) · <a href=\"https://www.kmrb.or.kr/main/gd/grade/selectGradeInfo.do?category=MV&rcvNo=1140761\" rel=\"nofollow noopener\" target=\"_blank\">kmrb.or.kr (rcvNo=1140761)</a></li>\n        <li>KMRB 「아무도 모른다」 등급분류 상세(전체관람가, 2016-MF01982) · <a href=\"https://www.kmrb.or.kr/main/gd/grade/selectGradeInfo.do?category=MV&rcvNo=1187228\" rel=\"nofollow noopener\" target=\"_blank\">kmrb.or.kr (rcvNo=1187228)</a></li>\n        <li>KMRB 「걸어도 걸어도」 등급분류 상세(전체관람가, 2009-F187) · <a href=\"https://www.kmrb.or.kr/main/gd/grade/selectGradeInfo.do?category=MV&rcvNo=9541\" rel=\"nofollow noopener\" target=\"_blank\">kmrb.or.kr (rcvNo=9541)</a></li>\n        <li>KMRB 「와즈다」 등급분류 상세(전체관람가, 2014-MF00483) · <a href=\"https://www.kmrb.or.kr/main/gd/grade/selectGradeInfo.do?category=MV&rcvNo=1046062\" rel=\"nofollow noopener\" target=\"_blank\">kmrb.or.kr (rcvNo=1046062)</a></li>\n        <li>KMRB 「꾸뻬씨의 행복여행」 등급분류 상세(15세이상관람가, 2014-MF01163) · <a href=\"https://www.kmrb.or.kr/main/gd/grade/selectGradeInfo.do?category=MV&rcvNo=1064823\" rel=\"nofollow noopener\" target=\"_blank\">kmrb.or.kr (rcvNo=1064823)</a></li>\n        <li>KMRB 「아름다운 비행」 등급분류 상세(연소자관람가, 96-383) · <a href=\"https://www.kmrb.or.kr/main/gd/grade/selectGradeInfo.do?category=MV&rcvNo=-9041\" rel=\"nofollow noopener\" target=\"_blank\">kmrb.or.kr (rcvNo=-9041)</a></li>\n        <li>KMRB 「라이프 오브 파이」 등급분류 상세(전체관람가, 2012-F805) · <a href=\"https://www.kmrb.or.kr/main/gd/grade/selectGradeInfo.do?category=MV&rcvNo=50586\" rel=\"nofollow noopener\" target=\"_blank\">kmrb.or.kr (rcvNo=50586)</a></li>\n        <li>KMRB 등급분류 원칙(보호자 동반 관람) · <a href=\"https://www.kmrb.or.kr/main/cm/cntnts/cntntsView.do?cntntsId=1061&amp;mi=1086\" rel=\"nofollow noopener\" target=\"_blank\">kmrb.or.kr/main/cm/cntnts/cntntsView.do?cntntsId=1061</a></li>\n        <li>한국영화데이터베이스(KMDb) 「우리들」 · <a href=\"https://www.kmdb.or.kr/db/kor/detail/movie/K/15227\" rel=\"nofollow noopener\" target=\"_blank\">kmdb.or.kr (K/15227)</a></li>\n        <li>KMDb 「4등」 · <a href=\"https://www.kmdb.or.kr/db/kor/detail/movie/K/14528\" rel=\"nofollow noopener\" target=\"_blank\">kmdb.or.kr (K/14528)</a></li>\n        <li>위키백과(원제·국가·수상 이력 교차 확인) — <a href=\"https://en.wikipedia.org/wiki/Noodle_(film)\" rel=\"nofollow noopener\" target=\"_blank\">Noodle (film)</a> · <a href=\"https://en.wikipedia.org/wiki/A_Time_for_Drunken_Horses\" rel=\"nofollow noopener\" target=\"_blank\">A Time for Drunken Horses</a> · <a href=\"https://en.wikipedia.org/wiki/The_World_of_Us\" rel=\"nofollow noopener\" target=\"_blank\">The World of Us</a> · <a href=\"https://en.wikipedia.org/wiki/Nobody_Knows_(2004_film)\" rel=\"nofollow noopener\" target=\"_blank\">Nobody Knows (2004 film)</a> · <a href=\"https://en.wikipedia.org/wiki/Still_Walking\" rel=\"nofollow noopener\" target=\"_blank\">Still Walking</a> · <a href=\"https://en.wikipedia.org/wiki/Wadjda\" rel=\"nofollow noopener\" target=\"_blank\">Wadjda</a> · <a href=\"https://en.wikipedia.org/wiki/Hector_and_the_Search_for_Happiness_(film)\" rel=\"nofollow noopener\" target=\"_blank\">Hector and the Search for Happiness (film)</a> · <a href=\"https://en.wikipedia.org/wiki/Fly_Away_Home\" rel=\"nofollow noopener\" target=\"_blank\">Fly Away Home</a> · <a href=\"https://en.wikipedia.org/wiki/Life_of_Pi_(film)\" rel=\"nofollow noopener\" target=\"_blank\">Life of Pi (film)</a> · <a href=\"https://ko.wikipedia.org/wiki/대한민국의_영상물_등급_제도\" rel=\"nofollow noopener\" target=\"_blank\">대한민국의 영상물 등급 제도</a></li>\n        <li>한겨레 「이방인 꼬마의 엄마를 찾아라」(2008. 8. 10.) — 「누들」 인물 배경 · <a href=\"https://www.hani.co.kr/arti/culture/movie/303367.html\" rel=\"nofollow noopener\" target=\"_blank\">hani.co.kr/arti/culture/movie/303367.html</a></li>\n        <li>문화일보 「중국인 아이와 우연한 만남 따뜻한 감성 이스라엘 영화」(2008. 8. 14.) · <a href=\"https://www.munhwa.com/article/10641928\" rel=\"nofollow noopener\" target=\"_blank\">munhwa.com/article/10641928</a></li>\n        <li>영화 포스터 10점 — KOBIS 작품 정보에 등록된 공식 포스터(한국 개봉판) · <a href=\"https://www.kobis.or.kr/kobis/business/mast/mvie/searchMovieMstList.do\" rel=\"nofollow noopener\" target=\"_blank\">kobis.or.kr</a> · 「누들」·「아름다운 비행」은 TMDB 한국어 포스터 · <a href=\"https://www.themoviedb.org/movie/44511/images/posters\" rel=\"nofollow noopener\" target=\"_blank\">themoviedb.org (Noodle, 44511)</a> · <a href=\"https://www.themoviedb.org/movie/11076-fly-away-home/images/posters\" rel=\"nofollow noopener\" target=\"_blank\">themoviedb.org (Fly Away Home, 11076)</a></li>\n      </ul>\n\n      <p class=\"note\">이 기사는 2026년 12월 26일 새벽, 영화진흥위원회 KOBIS(영화관입장권통합전산망)와 영상물등급위원회(KMRB)의 작품별 등록 정보, 한국영화데이터베이스(KMDb)를 직접 열어 확인한 내용으로 썼습니다. 줄거리는 공식 시놉시스와 등급분류 내용정보를 바탕으로 스포일러 없이 다시 썼습니다. 일러스트 두 점은 글에 맞춰 새로 만든 AI 생성 이미지이며 실제 영화 장면이 아닙니다. 작품별 포스터 열 장은 영화진흥위원회 KOBIS 작품 정보에 등록된 공식 포스터(한국 개봉판)를 실었고, 「누들」과 「아름다운 비행」은 TMDB에 등록된 한국어 포스터를 받았습니다. 포스터의 권리는 각 배급사·수입사에 있습니다. 영화 스틸컷은 쓰지 않았습니다.</p>\n\n      <p class=\"sign\">— 글 · 시선마루 편집부 · 2026. 12. 26.</p>";

  /* ---------------------------------------------------------
     2026-12-26 정식 발행 — 영화 칼럼 《그을린 사랑》
     미리보기 review-incendies-20261226 의 원고(도입부 3줄 + 본문 5문단)와 영화 정보 표·
     스포일러 안내·공식 포스터를 그대로 옮기고, 검수용 사실 검증표·편집인 메모만 뺀 정식 지면 본문입니다.
     --------------------------------------------------------- */
  var INCENDIES_BODY = "<p class=\"spoiler\"><strong>결말 스포일러 주의</strong> — 이 글은 영화의 결말과 반전을 밝힙니다. 아직 보지 않으셨다면 관람한 뒤에 읽으시길 권합니다.</p>\n\n      <div class=\"spec spec--film\">\n        <div class=\"spec__row\"><div class=\"spec__key\">제목 · 원제</div><div>그을린 사랑 <span class=\"sub\">Incendies · 2010</span></div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">감독</div><div>드니 빌뇌브 <span class=\"sub\">각본 겸</span></div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">원작</div><div>와즈디 무아와드의 희곡 《화염》 <span class=\"sub\">Incendies, 2003</span></div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">출연</div><div>루브나 아자발 · 멜리사 디소르미스-폴린 · 막심 고데트 <span class=\"sub\">나왈 · 잔느 · 시몽 남매 역</span></div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">제작국 · 연도</div><div>캐나다 · 2010년</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">러닝타임</div><div>130분</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">관람등급</div><div>청소년관람불가 (19세 이상) <span class=\"sub\">2011년 7월 4일 등급분류 · 심의번호 2011-F345</span></div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">국내 개봉</div><div>2011년 7월 21일 · 2025년 6월 25일 4K 리마스터링 재개봉</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">배급 · 수입</div><div>㈜티캐스트 <span class=\"sub\">2025년 재개봉 포스터에 티캐스트·씨네큐브 공동 표기</span></div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">시청 가능</div><div><span class=\"ott\">넷플릭스</span><span class=\"ott\">왓챠</span> 구독 · <span class=\"ott\">웨이브</span> 대여 <span class=\"sub\">2026. 12. 26. JustWatch 기준 · 서비스 목록은 바뀔 수 있습니다</span></div></div>\n      </div>\n\n      <figure class=\"figure figure--poster\">\n        <img src=\"assets/posters/movie-incendies.jpg\" alt=\"영화 《그을린 사랑》 2025년 4K 리마스터링 재개봉 공식 포스터 — 붉은 연기 속에 눈을 감은 여인의 옆얼굴과 불타는 버스, 아래에 제목 그을린 사랑\" width=\"800\" height=\"1143\" loading=\"lazy\" decoding=\"async\" />\n        <figcaption><span class=\"cap\">공식 포스터(2025년 4K 리마스터링 재개봉). 붉은 연기 속에 눈을 감은 여인의 옆얼굴과 불타는 버스 — “두 통의 편지, 하나의 진실”.</span> <span class=\"credit\">포스터 · 배급·수입 ㈜티캐스트 · 2025년 재개봉 씨네큐브</span></figcaption>\n      </figure>\n\n      <p class=\"ask\">여러분에게 묻습니다.<br>1+1의 정답은 무엇인가요?<br>이 답을 찾는 것으로 영화를 풀어가겠습니다.</p>\n\n      <p>죽은 어머니가 두 통의 편지를 남겼다. 한 통은 죽은 줄 알았던 아버지에게, 다른 한 통은 존재조차 몰랐던 형에게 전하라는 유언이다. 딸 잔느와 아들 시몽은 어머니 나왈의 침묵 속에 묻힌 반세기를 거슬러 중동으로 향한다. 라디오헤드의 노래가 낮게 깔리는 첫 장면, 소년의 머리카락이 바리캉 아래서 속절없이 밀려 나가는 순간부터 영화 《그을린 사랑》은 한 인간이 감당하기엔 너무 거대한 운명의 무게를 예감하게 한다.</p>\n      <p>드니 빌뇌브 감독은 영화 속 땅에 특정한 국명이나 종파의 이름을 붙이지 않았다. 하지만 레바논 내전의 참상을 품은 와즈디 무아와드의 희곡을 원작으로 삼은 이 영화의 풍경은, 오늘날에도 총성이 멈추지 않는 중동의 비극 그 자체다. 기독교도 여인 나왈이 무슬림 청년을 사랑했다는 이유만으로 연인은 처형당하고 갓 태어난 아들은 빼앗긴다. 신의 이름이 기도가 아니라 검문소의 총구가 되고, 버스를 태우는 불길이 되고, 독방의 고문으로 변할 때 종교는 인간을 구원하지 못한다. 맹목의 신념과 배제가 피의 보복을 낳고, 그 보복이 다시 한 세대를 잿더미로 만드는 땅. 나왈은 아들을 찾기 위해, 그리고 이 광기를 멈추기 위해 총을 들고 '노래하는 여인'이 되지만, 돌아오는 것은 15년의 감옥과 이름 모를 고문관 아부 타렉의 폭력뿐이었다.</p>\n      <p>어머니의 발자취를 좇는 잔느와 시몽의 여정은 그리스 비극 《오이디푸스 왕》을 닮았다. 델포이의 신탁을 피해 달아날수록 오히려 파멸의 예언을 완성해 버린 테베의 왕처럼, 남매가 진실의 조각을 맞출수록 드러나는 것은 차마 눈 뜨고 볼 수 없는 혈연의 굴레다. 마침내 닿은 진실 앞에서 시몽은 공증인에게 되묻는다. <mark class=\"hl\">“1 더하기 1이 1이 될 수 있나요?”</mark> 오이디푸스가 끔찍한 진실 앞에 스스로 두 눈을 찌르며 무너졌듯, 아버지이자 형이라는 한 남자의 실체는 이성과 수학, 인간에 대한 마지막 믿음마저 산산조각 낸다.</p>\n      <p>그럼에도 《그을린 사랑》이 단순한 운명론의 비극으로 끝나지 않는 이유는 나왈의 선택에 있다. 15년의 고문과 평생의 침묵을 견뎌 온 어머니는, 죽음을 앞두고 증오의 유산을 물려주는 대신 두 통의 편지를 통해 진실을 직시하게 한다. 아들에게는 아비로서의 진실을, 고문관에게는 자신이 낳은 아들을 향한 마지막 용서를 건넨다. 오이디푸스 신화가 저주의 대물림과 파멸로 막을 내렸다면, <mark class=\"hl\">나왈은 “함께 있다는 것은 멋진 일이다”라는 한마디로 증오의 사슬을 자신의 대에서 끊어 낸다.</mark></p>\n      <p>중동의 밤은 여전히 붉게 타고 있다. 종교와 이념의 이름으로 서로의 가슴에 총부리를 겨누는 비극은 어제도 있었고 오늘도 계속된다. 《그을린 사랑》은 묻는다. 잿더미가 된 삶 위에서, 피의 복수가 아닌 용서와 진실로 다음 세대의 문을 여는 일은 어떻게 가능한가. 발목에 남은 작은 점 세 개처럼 지워지지 않는 상처를 안고도 끝내 사랑을 선택한 한 여인의 뒷모습이 오랫동안 가슴을 짓누른다.</p>\n\n      <h3 id=\"sources\">출처와 확인</h3>\n      <ul class=\"sources\">\n        <li>KOBIS 영화관입장권통합전산망 — 「그을린 사랑」 작품 정보(코드 20101278) · <a href=\"https://www.kobis.or.kr/kobis/business/mast/mvie/searchMovieDtl.do?code=20101278\" rel=\"nofollow noopener\" target=\"_blank\">kobis.or.kr (code=20101278)</a></li>\n        <li>한국영화데이터베이스(KMDb) — 「그을린 사랑」 · <a href=\"https://www.kmdb.or.kr/db/kor/detail/movie/F/27506\" rel=\"nofollow noopener\" target=\"_blank\">kmdb.or.kr (F/27506)</a></li>\n        <li>씨네21 — 「그을린 사랑」 상세정보 · <a href=\"https://cine21.com/movie/info/?movie_id=29720\" rel=\"nofollow noopener\" target=\"_blank\">cine21.com (movie_id=29720)</a></li>\n        <li>TMDB — Incendies (2010) 포스터·작품 정보 · <a href=\"https://www.themoviedb.org/movie/46738-incendies\" rel=\"nofollow noopener\" target=\"_blank\">themoviedb.org/movie/46738</a></li>\n        <li>JustWatch — 「그을린 사랑」 스트리밍 정보(2026-12-24 23:02 갱신) · <a href=\"https://www.justwatch.com/kr/%EC%98%81%ED%99%94/geueulrin-sarang\" rel=\"nofollow noopener\" target=\"_blank\">justwatch.com/kr</a></li>\n        <li>㈜티캐스트 — 회사 안내(대표메일 tcaster@tcast.tv) · <a href=\"https://www.tcast.tv/guide\" rel=\"nofollow noopener\" target=\"_blank\">tcast.tv/guide</a></li>\n        <li>위키백과 — 〈화염 (희곡)〉 (원작 희곡) · <a href=\"https://ko.wikipedia.org/wiki/%ED%99%94%EC%97%BC_(%ED%9D%AC%EA%B3%A1)\" rel=\"nofollow noopener\" target=\"_blank\">ko.wikipedia.org</a></li>\n        <li>씨네플레이 — 「그을린 사랑」 원작 희곡 〈화염〉과 레바논 내전(2025. 7. 25.) · <a href=\"https://www.cineplay.co.kr/ko-kr/articles/19622\" rel=\"nofollow noopener\" target=\"_blank\">cineplay.co.kr</a></li>\n        <li>뉴스1 — 「그을린 사랑」 6월 25일 4K 리마스터링 재개봉(2025. 5. 28.) · <a href=\"https://www.news1.kr/entertain/movie/5796530\" rel=\"nofollow noopener\" target=\"_blank\">news1.kr/entertain/movie/5796530</a></li>\n      </ul>\n\n      <p class=\"note\">이 기사는 2026년 12월 26일, 영화진흥위원회 KOBIS(영화관입장권통합전산망)와 한국영화데이터베이스(KMDb), 씨네21의 작품 정보를 직접 열어 확인한 내용으로 정리했습니다. 포스터는 KOBIS에 공개된 2025년 4K 리마스터링 재개봉 공식 포스터를 내려받아 썼습니다. 시청 가능 서비스는 JustWatch 2026년 12월 24일 갱신 기준이며, 실제 제공 여부는 서비스 사정에 따라 달라질 수 있습니다.</p>\n\n      <p class=\"sign\">— 발행인 최하진 (편집 정리 AI 지원)</p>\n";

  /* ---------------------------------------------------------
     2026-12-26 정식 발행 — 칼럼 「학교 가기 전, 아이와 펼칠 그림책 열 권」
     미리보기 review-kids-books-20261226 의 검증된 본문·열 권 한눈에 보기 표·
     2026-12-26 오후: 책별 서지 상자 옆에 출판사 공식 표지 10점(assets/book-covers/kids-books-*.jpg)을 넣었습니다.
     --------------------------------------------------------- */
  var KIDS_BOOKS_BODY = "\n      <p>학교에 가기 전날, 아이가 묻는다. “학교는 어떤 곳이에요?” 어른은 대개 “재미있는 곳”이라고 답한다. 하지만 아이가 정말 알고 싶은 것은 재미가 아니다. 낯선 곳에서 처음으로 혼자 서야 한다는 것, 그 사실이 무섭지는 않은지에 대한 답이다.</p>\n\n      <p>그림책은 그 물음에 곧장 답하지 않는다. 대신 다른 아이의 이야기를 빌려온다. 기차에 태워 달라고 사정하는 동물들, 매일 학교에 지각하는 존, 똥에서 피어난 민들레 한 송이. 아이는 그 이야기를 들으며 자기 마음을 스스로 꺼내 보게 된다. 물어보지 않아도 되고, 대답을 재촉하지 않아도 된다.</p>\n\n      <p>이번 겨울 시선마루가 고른 열 권은 편집인 최하진 님이 직접 지정한 세 권에 최근 추천 그림책 일곱 권을 더한 목록이다. 지면에는 목록 순서 그대로 실었다. 기차 한 대로 시작해, 알 속에서 나오는 아이의 이야기로 끝난다.</p>\n\n      <p>몇 가지는 먼저 밝혀 둔다. ①《야, 우리 기차에서 내려!》와 ②《지각대장 존》은 모두 존 버닝햄의 책이다. 《비룡소의 그림동화》 5번과 6번으로 나란히 서 있다. ③《강아지똥》은 1996년 초판 그대로이고, ④번부터 ⑩번까지 일곱 권은 2020년에서 2025년 사이에 나온 책이다. 권장 연령은 출판사가 밝힌 표기를 그대로 적었고, ⑧《학교 가기 전날》처럼 출판사가 연령을 따로 적지 않은 책은 도서관의 분류를 함께 밝혔다.</p>\n\n      <p>정가는 14,000원에서 17,000원 사이이다. 열 권의 책 표지는 각 출판사가 공개한 공식 표지를 책 소개 머리에 그대로 실었고, 글에 맞춰 새로 그린 수채 일러스트 두 점도 함께 넣었다.</p>\n\n      <div class=\"tablewrap\">\n        <table class=\"overview overview--books\">\n          <caption>한눈에 보기 · 학교 가기 전 추천도서 10선 (목록 순서)</caption>\n          <thead>\n            <tr>\n              <th scope=\"col\">#</th>\n              <th scope=\"col\">제목</th>\n              <th scope=\"col\">글·그림 (옮김)</th>\n              <th scope=\"col\">출판사 · 출간</th>\n              <th scope=\"col\">권장 연령</th>\n              <th scope=\"col\">한 줄</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <td>1</td>\n              <th scope=\"row\">야, 우리 기차에서 내려!<span class=\"sub\">상상 · 환경</span></th>\n              <td>존 버닝햄 글·그림<br />박상희 옮김</td>\n              <td>비룡소<span class=\"sub\">1995</span></td>\n              <td class=\"ymin\">3~7세<span class=\"sub\">비룡소</span></td>\n              <td>기차에 타겠다는 동물들</td>\n            </tr>\n            <tr>\n              <td>2</td>\n              <th scope=\"row\">지각대장 존<span class=\"sub\">학교 · 믿음</span></th>\n              <td>존 버닝햄 글·그림<br />박상희 옮김</td>\n              <td>비룡소<span class=\"sub\">1996</span></td>\n              <td class=\"ymin\">6~10세<span class=\"sub\">비룡소</span></td>\n              <td>믿어 주지 않는 선생님</td>\n            </tr>\n            <tr>\n              <td>3</td>\n              <th scope=\"row\">강아지똥<span class=\"sub\">쓸모 · 존재</span></th>\n              <td>권정생 글<br />정승각 그림</td>\n              <td>길벗어린이<span class=\"sub\">1996</span></td>\n              <td class=\"ymin\">초등 1~2학년<span class=\"sub\">길벗어린이 (7~8세)</span></td>\n              <td>거름이 되어 핀 꽃</td>\n            </tr>\n            <tr>\n              <td>4</td>\n              <th scope=\"row\">이파라파냐무냐무<span class=\"sub\">친구 · 환대</span></th>\n              <td>이지은 글·그림</td>\n              <td>사계절<span class=\"sub\">2020</span></td>\n              <td class=\"ymin\">모든 연령<span class=\"sub\">출판유통통합전산망</span></td>\n              <td>큰 검은 털북숭이의 사정</td>\n            </tr>\n            <tr>\n              <td>5</td>\n              <th scope=\"row\">내 마음 ㅅㅅㅎ<span class=\"sub\">감정 표현</span></th>\n              <td>김지영 글·그림</td>\n              <td>사계절<span class=\"sub\">2021</span></td>\n              <td class=\"ymin\">6세·7세<span class=\"sub\">한우리 추천도서</span></td>\n              <td>마음에 이름 붙이기</td>\n            </tr>\n            <tr>\n              <td>6</td>\n              <th scope=\"row\">잠깐만 기다려<span class=\"sub\">기다림 · 상상</span></th>\n              <td>차은실 글·그림</td>\n              <td>향출판사<span class=\"sub\">2022</span></td>\n              <td class=\"ymin\">유아<span class=\"sub\">국립어린이청소년도서관</span></td>\n              <td>빨간 점을 세는 시간</td>\n            </tr>\n            <tr>\n              <td>7</td>\n              <th scope=\"row\">나에게 주는 상<span class=\"sub\">자존감</span></th>\n              <td>이숙현 글<br />안소민 그림</td>\n              <td>호랑이꿈<span class=\"sub\">2024</span></td>\n              <td class=\"ymin\">모든 연령<span class=\"sub\">출판유통통합전산망</span></td>\n              <td>내가 나에게 주는 상</td>\n            </tr>\n            <tr>\n              <td>8</td>\n              <th scope=\"row\">학교 가기 전날<span class=\"sub\">입학 · 설렘</span></th>\n              <td>김여진 글<br />김정진 그림</td>\n              <td>상상아이<span class=\"sub\">2025</span></td>\n              <td class=\"ymin\">표기 없음<span class=\"sub\">도서관 유아 분류</span></td>\n              <td>“학교는 어떤 곳이에요?”</td>\n            </tr>\n            <tr>\n              <td>9</td>\n              <th scope=\"row\">꼬꼬붱<span class=\"sub\">가족 · 다름</span></th>\n              <td>홍홍 글·그림</td>\n              <td>길벗어린이<span class=\"sub\">2025</span></td>\n              <td class=\"ymin\">모든 연령<span class=\"sub\">길벗어린이</span></td>\n              <td>나는 누구일까</td>\n            </tr>\n            <tr>\n              <td>10</td>\n              <th scope=\"row\">싫어요! 나가고 싶지 않아요<span class=\"sub\">용기 · 새 환경</span></th>\n              <td>프란체스카 마스케로니 글<br />엘리사 카발리에레 그림<br />이현경 옮김</td>\n              <td>북멘토<span class=\"sub\">2025</span></td>\n              <td class=\"ymin\">유아<span class=\"sub\">국립어린이청소년도서관</span></td>\n              <td>알에 낸 작은 구멍</td>\n            </tr>\n          </tbody>\n        </table>\n      </div>\n\n      <h3 id=\"book-1\"><span class=\"num\">1</span>야, 우리 기차에서 내려! — 기차에 타 달라는 동물들</h3>\n      <div class=\"book\">\n        <figure class=\"book-cover\">\n          <img src=\"assets/book-covers/kids-books-01-train.jpg\" alt=\"《야, 우리 기차에서 내려!》 공식 표지 — 안개 낀 다리 위로 검은 증기기관차가 달리고, 기관차 앞에 하얀 강아지가 서 있다\" width=\"1000\" height=\"812\" loading=\"lazy\" decoding=\"async\">\n          <figcaption>표지 제공 · 비룡소</figcaption>\n        </figure>\n        <div class=\"spec\">\n          <div class=\"spec__row\"><div class=\"spec__key\">원제</div><div>Hey! Get Off Our Train <span class=\"sub\">원서 1989년 초판</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">글·그림 / 옮김</div><div>존 버닝햄 / 박상희</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">출판사</div><div>비룡소 <span class=\"sub\">비룡소의 그림동화 5</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">출간</div><div>1995년 11월 <span class=\"sub\">비룡소 홈페이지 1995-11-10 · 알라딘·교보문고 1995-11-01</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">ISBN · 분량</div><div>978-89-491-1008-0 · 48쪽 · 295×235mm <span class=\"sub\">교보문고는 50쪽·295×237mm로 표기</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">정가</div><div>14,000원</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">권장 연령</div><div>3~7세 <span class=\"sub\">비룡소 표기</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">수상·추천</div><div>동원 책꾸러기 추천 도서 외 2건 <span class=\"sub\">비룡소 표기 · 동원 책꾸러기 2012년 3월 선정</span></div></div>\n        </div>\n      </div>\n\n      <p>잠옷을 입은 남자아이가 기차놀이를 하다 그대로 잠이 든다. 꿈속에서 그는 잠옷 주머니였던 강아지 인형과 함께 기차를 몰고 달린다. 안개가 자욱한 곳에서 유령 놀이를 하다 돌아보면, 코끼리가 기차에 올라타 있다. 아이는 소리친다. “야, 우리 기차에서 내려!”</p>\n\n      <p>코끼리는 내리지 않는다. 사람들이 자기 상아를 잘라 가려 해서, 이대로면 코끼리는 살아남지 못할 거라고 사정한다. 그다음에는 물개가 오르고, 두루미가 오르고, 호랑이와 북극곰도 오른다. 바다에 물고기가 사라져서, 늪이 말라서, 숲의 나무가 베여서, 누군가 자기 털로 옷을 만들려 해서. 동물들은 저마다 다른 사정을 들고 온다. 아이는 매번 내리라고 말하면서, 결국 모두 기차에 태운다.</p>\n\n      <p>그 뒤로 이 책은 신이 난다. 물놀이를 하고, 연을 날리고, 우산을 받고, 눈싸움을 하다 눈에 갇히면 다 같이 내려 눈을 치운다. 존 버닝햄의 그림은 그 놀이를 맑고 정다운 빛으로 보여 준다. 마지막 아침, 엄마가 아이를 깨우며 집 안에 동물들이 있다고 말하는 대목에서 아이는 웃는다. 꿈이었는지 아닌지 알 수 없는 것이 이 책의 좋은 끝이다.</p>\n\n      <p>이 책은 1989년에 나왔고, 아마존의 열대림을 지키려 애쓴 브라질의 환경 운동가 치코 멘데스에게 바친 책이다. 세 살 아이에게는 동물들과 노는 장면을, 학교에 들어갈 일곱 살에게는 “네가 기차를 모는 기사라면, 이 동물을 태워 줄래?”를 물어보면 좋다. 지구가 누구의 것인지 묻는 이 오래된 질문은 입학을 앞둔 아이에게도 낡지 않는다.</p>\n\n      <h3 id=\"book-2\"><span class=\"num\">2</span>지각대장 존 — “이 동네에서 그런 일이 일어날 수 없다”</h3>\n      <div class=\"book\">\n        <figure class=\"book-cover\">\n          <img src=\"assets/book-covers/kids-books-02-john.jpg\" alt=\"《지각대장 존》 공식 표지 — 검은 옷을 입은 선생님이 책상 너머로 몸을 굽혀 작은 존을 내려다본다\" width=\"1000\" height=\"1044\" loading=\"lazy\" decoding=\"async\">\n          <figcaption>표지 제공 · 비룡소</figcaption>\n        </figure>\n        <div class=\"spec\">\n          <div class=\"spec__row\"><div class=\"spec__key\">원제</div><div>John Patrick Norman McHennessy <span class=\"sub\">The Boy Who Was Always Late</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">글·그림 / 옮김</div><div>존 버닝햄 / 박상희</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">출판사</div><div>비룡소 <span class=\"sub\">비룡소의 그림동화 6</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">출간</div><div>1996년 11월 10일 <span class=\"sub\">비룡소 홈페이지 기준 · 현행 판매본은 2021년 인쇄본</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">ISBN · 분량</div><div>978-89-491-1007-3 · 32쪽 · 250×255mm <span class=\"sub\">교보문고는 50쪽, 알라딘은 250×257mm로 표기</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">정가</div><div>14,000원 <span class=\"sub\">교보·알라딘 · 비룡소 홈페이지 13,000원</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">권장 연령</div><div>6~10세 <span class=\"sub\">비룡소 표기</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">수상·추천</div><div>문화일보 추천 도서 외 4건 <span class=\"sub\">비룡소 표기 · 조선일보 2011년 7월 4주 선정(교보)</span></div></div>\n        </div>\n      </div>\n\n      <p>존은 매일 학교에 간다. 그리고 매일 지각한다. 가는 길에 무슨 일이 생기기 때문이다. 길을 막은 사자, 강 위 다리를 휩쓴 파도 같은 일이 아침마다 존을 붙잡는다. 간신히 학교에 닿아 사정을 말하면 선생님은 고개를 젓는다. “이 동네에서 그런 일이 일어날 수 없다.” 그리고 점점 더 무거운 벌을 내린다.</p>\n\n      <p>그림 속에서 존은 벌을 받을 때마다 조금씩 작아진다. 선생님은 검은 옷을 입고 막대를 들고 점점 커진다. 이야기는 그렇게 흘러가다가 끝에서 뒤집힌다. 선생님에게 정말 위험이 닥쳤을 때, 존은 그 말을 그대로 돌려준다. “이 동네에서 그런 일이 일어날 수 없다고요.” 그리고 다음 날, 존은 다시 공부하러 학교에 간다.</p>\n\n      <p>이 책은 아이에게 주는 책이면서, 동시에 어른에게 주는 책이다. 아이가 “선생님이 내 말을 안 믿어”라고 했을 때 어른이 무엇을 해야 하는지, 그림책은 조용히 묻는다. 학교에 들어가는 아이와 그 아이의 말을 받아 줄 어른이 먼저 함께 읽으면 좋겠다. 읽고 나서는 “존의 말을 믿어 주었다면 어땠을까?” 하고 한 번 물어보자.</p>\n\n      <h3 id=\"book-3\"><span class=\"num\">3</span>강아지똥 — 쓸모없는 것은 없다고 말하기 전에</h3>\n      <div class=\"book\">\n        <figure class=\"book-cover\">\n          <img src=\"assets/book-covers/kids-books-03-doggy-poop.jpg\" alt=\"《강아지똥》 공식 표지 — 돌담 밑 흙바닥에 작은 강아지똥 하나가 놓여 있다\" width=\"1000\" height=\"1059\" loading=\"lazy\" decoding=\"async\">\n          <figcaption>표지 제공 · 길벗어린이</figcaption>\n        </figure>\n        <div class=\"spec\">\n          <div class=\"spec__row\"><div class=\"spec__key\">글 / 그림</div><div>권정생 / 정승각</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">출판사</div><div>길벗어린이 <span class=\"sub\">민들레 그림책 1</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">출간</div><div>1996년 4월 <span class=\"sub\">길벗어린이 1996-04-25 · 알라딘·교보문고 1996-04-01 1쇄</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">ISBN · 분량</div><div>978-89-8662-113-6 · 30~32쪽 · 232×238mm <span class=\"sub\">판매처별 표기가 다름</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">정가</div><div>14,000원</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">권장 연령</div><div>초등 1~2학년(7~8세) <span class=\"sub\">길벗어린이 표기</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">작품 이력</div><div>1969년 월간 『기독교교육』 제1회 기독교아동문학상 당선작 · 권정생 등단작 · 초등 3-1 국어 교과서 수록</div></div>\n        </div>\n      </div>\n\n      <p>시골 담 밑에 강아지똥 하나가 떨어져 있다. 지나가는 참새가 한 번 쳐다보고 가고, 흙도 그 곁을 비껴 흐른다. 아무도 그를 부르지 않는다. 그런 강아지똥 곁에 봄이 되어 민들레가 핀다. 부러운 마음으로 어떻게 그렇게 예쁜 꽃을 피웠느냐고 묻는 강아지똥에게, 민들레는 말한다. 꽃을 피우려면 거름이 있어야 하는데, 그 거름이 바로 너였다고.</p>\n\n      <p>봄비가 오는 날, 강아지똥은 빗물을 받아 몸을 부수고 흙으로 돌아간다. 그 자리에 노란 민들레꽃이 핀다. 아이는 이 마지막 장면을 여러 번 들여다본다. 아무도 필요로 하지 않던 것이 누군가에게 필요한 자리가 되는 순간을, 아이는 자기 이야기처럼 읽는다.</p>\n\n      <p>시선마루 창간호에 이 책을 두고 쓴 칼럼이 있다. 〈아이는 쓸모를 배우고, 어른은 부활을 본다〉다. 유치부 아이는 강아지똥의 쓸모에서 자기 자리를 배우고, 어른은 꽃으로 피어난 부활을 본다는 이야기다. 학교 가기 전 아이에게 “너는 쓸모가 있다”고 말해 주고 싶다면, 먼저 이 책을 펼쳐 주시길. 칼럼은 <a href=\"#/article/column-doggy-poop\">시선마루 칼럼 〈아이는 쓸모를 배우고, 어른은 부활을 본다〉</a>에서 이어 읽을 수 있다.</p>\n\n      <h3 id=\"book-4\"><span class=\"num\">4</span>이파라파냐무냐무 — 처음 만난 큰 검은 털북숭이</h3>\n      <div class=\"book\">\n        <figure class=\"book-cover\">\n          <img src=\"assets/book-covers/kids-books-04-iparapa.jpg\" alt=\"《이파라파냐무냐무》 공식 표지 — 노란 제목 아래 커다란 검은 털북숭이가 하얀 양동이를 들고 있다\" width=\"1000\" height=\"731\" loading=\"lazy\" decoding=\"async\">\n          <figcaption>표지 제공 · 사계절</figcaption>\n        </figure>\n        <div class=\"spec\">\n          <div class=\"spec__row\"><div class=\"spec__key\">글·그림</div><div>이지은</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">출판사</div><div>사계절 <span class=\"sub\">사계절 그림책</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">출간</div><div>2020년 6월 10일</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">ISBN · 분량</div><div>979-11-6094-667-3 · 64쪽 · 293×212mm</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">정가</div><div>16,500원</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">권장 연령</div><div>모든 연령 <span class=\"sub\">출판유통통합전산망 · 교보문고 분류는 유아(0~7세)</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">수상</div><div>2021 볼로냐 라가치상 코믹스-유아 그림책 부문 대상</div></div>\n        </div>\n      </div>\n\n      <p>마시멜로들이 평화롭게 사는 마을 ‘마시멜롱’에 어느 날 천둥 같은 소리가 울린다. “이파라파냐무냐무.” 마을 밖에 산만 한 덩치의 검은 털북숭이가 나타난다. 마시멜로들은 저것이 우리를 잡아먹으려는 게 아닐까, 벌벌 떨며 문을 걸어 잠근다.</p>\n\n      <p>그러나 알고 보면 그 큰 검은 털북숭이의 사정은 마시멜로들이 생각한 것과 전혀 다르다. 선입견과 오해가 환대로 바뀌는 반전이 유쾌하다. 두려움의 대상이라고 단정했던 것이 사실은 오해였다는 것을, 이 책은 웃으며 알려 준다.</p>\n\n      <p>2021년 볼로냐 라가치상에서 코믹스-유아 그림책 부문 대상을 받았다. 교실은 낯선 아이들이 처음으로 마주 서는 곳이다. 먼저 “같이 놀자”라고 손을 내미는 용기를, 이 책은 큰 소리로 대신 말해 준다. 읽고 나서는 “처음 보면 무서웠는데 알고 보니 괜찮았던 경험 있니?”를 물어보면 좋다.</p>\n\n      <h3 id=\"book-5\"><span class=\"num\">5</span>내 마음 ㅅㅅㅎ — 마음에도 이름이 있어야 꺼낼 수 있다</h3>\n      <div class=\"book\">\n        <figure class=\"book-cover\">\n          <img src=\"assets/book-covers/kids-books-05-maeum.jpg\" alt=\"《내 마음 ㅅㅅㅎ》 공식 표지 — 분홍 바탕에 파란 머리칼을 기른 하얀 얼굴이 ‘ㅅㅅㅎ’ 글자를 눈과 입처럼 달고 있다\" width=\"1000\" height=\"1043\" loading=\"lazy\" decoding=\"async\">\n          <figcaption>표지 제공 · 사계절</figcaption>\n        </figure>\n        <div class=\"spec\">\n          <div class=\"spec__row\"><div class=\"spec__key\">글·그림</div><div>김지영</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">출판사</div><div>사계절 <span class=\"sub\">사계절 그림책</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">출간</div><div>2021년 5월 7일</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">ISBN · 분량</div><div>979-11-6094-725-0 · 44쪽 · 225×235mm</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">정가</div><div>15,000원 <span class=\"sub\">교보문고 · 사계절 홈페이지 13,000원</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">권장 연령</div><div>6세·7세 <span class=\"sub\">한우리 추천도서 · 교보문고 분류는 유아(0~7세)</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">수상·추천</div><div>제1회 사계절그림책상 대상 · 2021 문학나눔 선정도서 · 2021년 7월 책나눔위원회 추천도서 · 2022 창원의 책(그림책 부문) · 2024년 개정 초등 2학년 1학기 국어활동 교과 수록</div></div>\n        </div>\n      </div>\n\n      <p>아이스크림도 장난감도 어느 날 갑자기 ‘시시해’진다. ‘속상하’고, ‘심심하’다가, 친구들과 뛰어놀면 ‘생생하’다. ‘ㅅㅅㅎ’으로 시작하는 마음의 낱말들을 초성 퀴즈처럼 보여 주는 그림책이다. 제목부터가 아이들의 놀이이고, 책장을 넘길 때마다 글자가 그림이 된다.</p>\n\n      <p>말로 꺼내기 서툰 아이에게 이 책은 마음의 이름을 준다. 이름이 붙으면 감정은 조금 다루기 쉬워진다. “지금 기분은 어떤 글자로 시작하니?” 하고 물으면, 아이는 책을 따라 ‘ㅅㅅㅎ’을 하나씩 찾으며 자기 마음을 들여다보게 된다.</p>\n\n      <p>제1회 사계절그림책상 대상을 받았고, 2024년 개정 초등 2학년 1학기 국어활동 교과서에도 실렸다. 입학 전에 한 번, 학교에 들어가 친구를 사귀다 서운한 날 한 번. 다시 펼칠 때마다 다른 ‘ㅅㅅㅎ’을 찾게 되는 책이다.</p>\n\n      <h3 id=\"book-6\"><span class=\"num\">6</span>잠깐만 기다려 — 지루한 시간이 상상이 될 때</h3>\n      <div class=\"book\">\n        <figure class=\"book-cover\">\n          <img src=\"assets/book-covers/kids-books-06-jamkkanman.jpg\" alt=\"《잠깐만 기다려》 공식 표지 — 청록색 바탕에 주황색 도형 스무 개가 줄지어 있고, 아래에 제목이 놓여 있다\" width=\"1000\" height=\"719\" loading=\"lazy\" decoding=\"async\">\n          <figcaption>표지 제공 · 향출판사</figcaption>\n        </figure>\n        <div class=\"spec\">\n          <div class=\"spec__row\"><div class=\"spec__key\">글·그림</div><div>차은실 <span class=\"sub\">엮은이 김향수</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">출판사</div><div>향출판사 <span class=\"sub\">그림책향 25</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">출간</div><div>2022년 4월 11일</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">ISBN · 분량</div><div>979-11-91886-09-2 · 60쪽 · 290×202mm <span class=\"sub\">문체부 추천도서 페이지는 48쪽으로 표기</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">정가</div><div>17,000원</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">권장 연령</div><div>유아 <span class=\"sub\">국립어린이청소년도서관 사서추천 분류</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">수상·추천</div><div>2023 볼로냐 라가치상 어메이징 북쉘프 선정 · 국립어린이청소년도서관 2022년 10월 사서추천도서 · 문화체육관광부 추천도서</div></div>\n        </div>\n      </div>\n\n      <p>엄마가 말한다. “열까지만 세며 잠깐만 기다려.” 아이는 방바닥의 빨간 점을 내려다보며 하나, 둘, 셈을 시작한다. 그런데 세는 사이에 상상의 문이 열린다. 비를 기다리는 이, 누군가를 기다리는 이, 길을 나서는 이가 차례로 나타난다.</p>\n\n      <p>기다림은 아이에게 가장 어려운 공부 가운데 하나다. 이 책은 그 지루한 시간이 상상 놀이로 바뀌는 순간을 배경색이 바뀌는 화면으로 보여 준다. 세는 동안 아이의 시선은 방바닥에서 세계로 넓어진다.</p>\n\n      <p>2023년 볼로냐 라가치상 어메이징 북쉘프에 선정됐고, 국립어린이청소년도서관의 2022년 10월 사서추천도서이자 문화체육관광부 추천도서다. “기다려”라는 말을 하루에도 몇 번씩 해야 하는 부모라면, 이 책의 빨간 점을 아이와 함께 내려다보면 좋겠다.</p>\n\n      <h3 id=\"book-7\"><span class=\"num\">7</span>나에게 주는 상 — 남이 주는 상이 아니라</h3>\n      <div class=\"book\">\n        <figure class=\"book-cover\">\n          <img src=\"assets/book-covers/kids-books-07-sang.jpg\" alt=\"《나에게 주는 상》 공식 표지 — 왕관이 그려진 상장 모양 원 안에 제목이 있고, 둘레를 여러 애벌레가 감싸고 있다\" width=\"1000\" height=\"1137\" loading=\"lazy\" decoding=\"async\">\n          <figcaption>표지 제공 · 호랑이꿈</figcaption>\n        </figure>\n        <div class=\"spec\">\n          <div class=\"spec__row\"><div class=\"spec__key\">글 / 그림</div><div>이숙현 / 안소민</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">출판사</div><div>호랑이꿈 <span class=\"sub\">호랑이꿈 그림책 6</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">출간</div><div>2024년 11월 25일</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">ISBN · 분량</div><div>979-11-984247-4-7 · 52쪽 · 220×250mm</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">정가</div><div>16,800원</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">권장 연령</div><div>모든 연령 · 유아/어린이 <span class=\"sub\">출판유통통합전산망</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">수상·추천</div><div>2025 화이트 레이븐스 선정작 · 국립어린이청소년도서관 2025년 4월 사서추천도서 · 광진구립도서관 사서추천도서</div></div>\n        </div>\n      </div>\n\n      <p>작고 여린 애벌레들이 저마다 잘하는 일로 자기에게 상을 준다. “내 마음대로 그려 상”, “오므렸다 폈다 상”, “흔들흔들 줄타기 상”. 남이 주는 상이 아니라 내가 나에게 주는 상이다.</p>\n\n      <p>글을 쓴 이숙현 님은 20년 동안 유치원에서 아이들을 만나며 ‘나에게 주는 상’ 시상식을 해 왔다고 한다. 잘했기 때문에 상을 받는 것이 아니라, 잘하고 있는 것을 스스로 알아보는 시간. 상장을 받으려 애쓰기 전에 자기 안에 있는 것을 먼저 보는 연습이다.</p>\n\n      <p>2025 화이트 레이븐스 선정작이고, 국립어린이청소년도서관의 2025년 4월 사서추천도서다. 입학을 앞둔 아이에게 잘하는 것만이 자랑거리는 아니라고 말해 주고 싶다면 이 책을 권한다. “요즘 너는 너에게 어떤 상을 주고 싶니?” 하고 물어보면 좋겠다.</p>\n\n      <figure class=\"figure figure--inline figure--illus\">\n        <img src=\"assets/kids-books-20261226-school.jpg\" alt=\"겨울 아침 초등학교 교문 앞, 노란 가방을 멘 아이가 돌아보며 손을 흔들고 엄마가 뒤에서 배웅하는 수채 일러스트\" width=\"1344\" height=\"756\" loading=\"lazy\" />\n        <figcaption><span class=\"cap\">첫 등교일 아침, 교문 앞에서 아이가 한 번 돌아보고 손을 흔든다. 《학교 가기 전날》은 그 전날 밤의 질문에서 시작한다.</span> <span class=\"credit\">일러스트 · 시선마루 (AI 생성 이미지)</span></figcaption>\n      </figure>\n\n      <h3 id=\"book-8\"><span class=\"num\">8</span>학교 가기 전날 — “학교는 어떤 곳이에요?”</h3>\n      <div class=\"book\">\n        <figure class=\"book-cover\">\n          <img src=\"assets/book-covers/kids-books-08-school-eve.jpg\" alt=\"《학교 가기 전날》 공식 표지 — 분홍 책가방을 멘 여자아이가 두 팔을 벌리고, 뒤로 학교 건물이 보인다\" width=\"1000\" height=\"1227\" loading=\"lazy\" decoding=\"async\">\n          <figcaption>표지 제공 · 상상아이</figcaption>\n        </figure>\n        <div class=\"spec\">\n          <div class=\"spec__row\"><div class=\"spec__key\">글 / 그림</div><div>김여진 / 김정진 <span class=\"sub\">김여진 · 현직 초등학교 교사</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">출판사</div><div>상상아이 <span class=\"sub\">전날 시리즈 2</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">출간</div><div>2025년 2월 5일</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">ISBN · 분량</div><div>979-11-93379-48-6 · 40쪽 · 190×235mm <span class=\"sub\">독후활동지에는 44쪽으로 표기</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">정가</div><div>16,000원</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">권장 연령</div><div>출판사 표기 없음 <span class=\"sub\">청주시 시립도서관 유아자료실 분류(청구기호 유 813.8-상51ㅎ)</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">추천</div><div>청주시 시립도서관 사서추천도서 · 현직 초등 교사의 첫 그림책</div></div>\n        </div>\n      </div>\n\n      <p>입학 전날, 도도는 아빠와 학용품을 사러 나간다. 그리고 시장에서 만난 어른들에게 묻는다. “학교는 어떤 곳이에요?” 어른들의 대답은 저마다 다르다. “자기 생각을 마음껏 나누는 곳”도 있고, “물건에 발이 달린 곳” 같은 대답도 있다.</p>\n\n      <p>도도는 그 말을 들으며 두려움을 설렘으로 바꾼다. 그러나 마지막 걱정이 하나 남는다. 교실에서 오줌이 마려우면 어떡하지. 이 걱정도 낯선 할아버지의 한마디에 눈 녹듯 풀린다.</p>\n\n      <p>글을 쓴 김여진 님은 현직 초등학교 교사다. 아이들의 걱정을 직접 듣고 쓴 첫 그림책이라고 한다. 청주시 시립도서관의 사서추천도서이고, 알라딘 평점은 10.0이다. 학용품을 사러 가는 날, 이 책을 먼저 읽고 아이에게 같은 질문을 해 보면 좋겠다. “우리 ○○이에게 학교는 어떤 곳이에요?”</p>\n\n      <h3 id=\"book-9\"><span class=\"num\">9</span>꼬꼬붱 — 나는 누구일까</h3>\n      <div class=\"book\">\n        <figure class=\"book-cover\">\n          <img src=\"assets/book-covers/kids-books-09-kkokkobj.jpg\" alt=\"《꼬꼬붱》 공식 표지 — 둥근 상자 안의 커다란 부엉이 얼굴 아래로 노란 병아리 네 마리가 서 있다\" width=\"1000\" height=\"1223\" loading=\"lazy\" decoding=\"async\">\n          <figcaption>표지 제공 · 길벗어린이</figcaption>\n        </figure>\n        <div class=\"spec\">\n          <div class=\"spec__row\"><div class=\"spec__key\">글·그림</div><div>홍홍</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">출판사</div><div>길벗어린이 <span class=\"sub\">두고두고 보고 싶은 그림책 156</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">출간</div><div>2025년 3월 20일</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">ISBN · 분량</div><div>978-89-5582-792-7 · 52쪽 · 205×252mm</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">정가</div><div>15,000원</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">권장 연령</div><div>모든 연령 <span class=\"sub\">길벗어린이 표기 · 국립어린이청소년도서관 사서추천 분류는 유아</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">수상·추천</div><div>국립어린이청소년도서관 2025년 10월 사서추천도서 <span class=\"sub\">알라딘·종로서적 도서명에는 “2025 어린이가 뽑은 그림책상 대상” 표기(수상 기관 1차 공지문 미확인)</span></div></div>\n        </div>\n      </div>\n\n      <p>닭장 막내로 태어난 꼬꼬붱은 생김새도 울음소리도 남다르다. 낮에는 졸고 밤에는 쌩쌩하다. 어느 날 우연히 만난 부엉이 아저씨를 통해, 자신이 병아리가 아니라 부엉이라는 것을 알게 된다.</p>\n\n      <p>그러나 이 이야기의 진짜 질문은 “나는 무엇인가” 다음에 온다. “그래도 나는 우리 가족인가.” 가족의 사랑은 변하지 않는다는 것을 책은 담백하게 보여 준다. 다름은 고칠 것이 아니라 알아봐 줄 것이라는 이야기다.</p>\n\n      <p>국립어린이청소년도서관의 2025년 10월 사서추천도서다. 교실에 들어가면 자기와 다른 친구를 먼저 만나게 된다. “너랑 나랑 다른 점이 뭐가 있을까?” 하고 물어보며 함께 읽으면 좋겠다.</p>\n\n      <h3 id=\"book-10\"><span class=\"num\">10</span>싫어요! 나가고 싶지 않아요 — 알에 낸 작은 구멍</h3>\n      <div class=\"book\">\n        <figure class=\"book-cover\">\n          <img src=\"assets/book-covers/kids-books-10-egg.jpg\" alt=\"《싫어요! 나가고 싶지 않아요》 공식 표지 — 분홍 바탕 한가운데 알 속에서 노란 병아리가 구멍을 내고 밖을 내다본다\" width=\"1000\" height=\"1194\" loading=\"lazy\" decoding=\"async\">\n          <figcaption>표지 제공 · 북멘토</figcaption>\n        </figure>\n        <div class=\"spec\">\n          <div class=\"spec__row\"><div class=\"spec__key\">원제</div><div>Il pulcino e l&#39;uovo</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">글 / 그림 / 옮김</div><div>프란체스카 마스케로니 / 엘리사 카발리에레 / 이현경</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">출판사</div><div>북멘토 <span class=\"sub\">북멘토 그림책 28</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">출간</div><div>2025년 4월 10일</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">ISBN · 분량</div><div>978-89-6319-635-0 · 36쪽 · 230×270mm</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">정가</div><div>16,800원</div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">권장 연령</div><div>유아 <span class=\"sub\">국립어린이청소년도서관 사서추천 분류</span></div></div>\n          <div class=\"spec__row\"><div class=\"spec__key\">수상·추천</div><div>국립어린이청소년도서관 2025년 10월 사서추천도서 <span class=\"sub\">“용기가 필요한 어린이 / 내성적이고 소극적인 어린이에게”</span></div></div>\n        </div>\n      </div>\n\n      <p>알 속이 아늑해서 알 밖으로 나오기 싫은 병아리가 있다. 엄마가 응원해도, 아빠가 으름장을 놓아도 소용없다. 병아리는 “싫어요! 나가고 싶지 않아요” 하고 말한다.</p>\n\n      <p>그런데 병아리는 알에 작은 구멍을 내 세상을 엿본다. 먼저 나온 형제자매들이 노는 모습이 보이고, 귀여운 친구도 보인다. 그리고 스스로 알을 깨고 나온다. 누가 밀어낸 것이 아니라, 자기 힘으로 작은 구멍을 낸 것이다.</p>\n\n      <p>국립어린이청소년도서관의 2025년 10월 사서추천도서다. 추천을 쓴 사서는 “용기가 필요한 어린이, 내성적이고 소극적인 어린이에게”라는 말을 붙였다. 누리과정의 사회관계 영역과 초등 1~2학년 국어·통합교과와도 이어진다. 새로운 환경이 두려운 것은 자연스러운 일이고, 작은 용기 하나면 더 넓은 세상이 기다린다는 이야기. 열 권의 마지막 책으로 알맞다.</p>\n\n      <h3 id=\"howto\">아이와 함께 읽을 때</h3>\n\n      <p>열 권을 꼭 순서대로 읽을 필요는 없다. 아이가 손을 뻗는 책부터 펼치면 된다. 다만 한 권을 읽고 나서 바로 덮지 말고, 한 가지만 물어보시길 권한다. “네가 기차를 모는 기사라면 태워 줄래?”, “존의 말을 믿어 주었으면 어땠을까?”, “오늘 마음은 어떤 글자로 시작하니?” 정답을 원하지 않아도 좋다.</p>\n\n      <p>아이가 대답을 못 해도 괜찮다. 그때는 어른이 먼저 답하지 않는 편이 좋다. 잠깐 기다려 주면, 아이는 대개 책에서 본 장면 하나를 붙잡고 자기 이야기를 꺼낸다. 그 한 마디가 그림책을 두 번 읽게 만든다.</p>\n\n      <p>입학 전날 밤에는 《학교 가기 전날》을, 첫 등교를 마친 날에는 《지각대장 존》을 펼치면 좋겠다. 학교에서 무슨 일이 있었냐고 묻는 대신, 오늘 존은 어떻게 학교에 갔는지 이야기해 보자고 말이다. 열 권의 책은 모두 아이가 자기 마음을 말로 꺼내는 데까지 닿아 있다.</p>\n\n      <h3 id=\"sources\">출처와 확인</h3>\n      <ul class=\"sources\">\n        <li>비룡소 《야, 우리 기차에서 내려!》 — <a href=\"https://bir.co.kr/book/11253/\" rel=\"nofollow noopener\" target=\"_blank\">bir.co.kr/book/11253/</a></li>\n        <li>비룡소 《지각대장 존》 — <a href=\"https://bir.co.kr/book/11252/\" rel=\"nofollow noopener\" target=\"_blank\">bir.co.kr/book/11252/</a></li>\n        <li>비룡소의 그림동화 시리즈 페이지(수상·추천 표기) — <a href=\"https://bir.co.kr/book_series/%eb%b9%84%eb%a3%a1%ec%86%8c%ec%9d%98-%ea%b7%b8%eb%a6%bc%eb%8f%99%ed%99%94/\" rel=\"nofollow noopener\" target=\"_blank\">bir.co.kr/book_series/비룡소의-그림동화</a></li>\n        <li>알라딘 《야, 우리 기차에서 내려!》 — <a href=\"https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=97276\" rel=\"nofollow noopener\" target=\"_blank\">aladin.co.kr (ItemId=97276)</a> · 《지각대장 존》 — <a href=\"https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=137178\" rel=\"nofollow noopener\" target=\"_blank\">aladin.co.kr (ItemId=137178)</a></li>\n        <li>교보문고 《야 우리 기차에서 내려》 — <a href=\"https://product.kyobobook.co.kr/detail/S000000698909\" rel=\"nofollow noopener\" target=\"_blank\">kyobobook.co.kr (S000000698909)</a> · 《지각대장 존》 — <a href=\"https://product.kyobobook.co.kr/detail/S000000698908\" rel=\"nofollow noopener\" target=\"_blank\">kyobobook.co.kr (S000000698908)</a></li>\n        <li>국립중앙도서관 통합검색 《야, 우리 기차에서 내려!》 소장 정보 — <a href=\"https://www.nl.go.kr/NL/contents/search.do?srchTarget=total&amp;kwd=%EC%95%BC%20%EC%9A%B0%EB%A6%AC%20%EA%B8%B0%EC%B0%A8%EC%97%90%EC%84%9C%20%EB%82%B4%EB%A0%A4\" rel=\"nofollow noopener\" target=\"_blank\">nl.go.kr 통합검색</a></li>\n        <li>청주시 시립도서관 《야, 우리 기차에서 내려!》 — <a href=\"https://library.cheongju.go.kr/lib/front/index.php?act=view&amp;bookKey=6075987&amp;g_page=search&amp;m_page=search01&amp;recKey=6075986\" rel=\"nofollow noopener\" target=\"_blank\">library.cheongju.go.kr (bookKey=6075987)</a></li>\n        <li>존 버닝햄 작품 소개 사이트(유족 운영) “Oi! Get off our train” — <a href=\"https://johnburningham.co.uk/climate-change/\" rel=\"nofollow noopener\" target=\"_blank\">johnburningham.co.uk/climate-change/</a></li>\n        <li>Picture Book Museum 《야, 우리 기차에서 내려!》 — <a href=\"https://picturebookmuseum.net/net/picturebook/detail?book_seq=4025\" rel=\"nofollow noopener\" target=\"_blank\">picturebookmuseum.net (book_seq=4025)</a></li>\n        <li>길벗어린이 《강아지똥》 — <a href=\"https://gilbutkid.co.kr/216993336/?idx=641\" rel=\"nofollow noopener\" target=\"_blank\">gilbutkid.co.kr (idx=641)</a> · 《꼬꼬붱》 — <a href=\"https://gilbutkid.co.kr/31/?idx=14\" rel=\"nofollow noopener\" target=\"_blank\">gilbutkid.co.kr (idx=14)</a></li>\n        <li>시선마루 칼럼 〈아이는 쓸모를 배우고, 어른은 부활을 본다〉 — <a href=\"https://siseonmaru.com/article/column-doggy-poop/\">siseonmaru.com/article/column-doggy-poop/</a></li>\n        <li>출판유통통합전산망 《이파라파냐무냐무》 — <a href=\"https://bnk.kpipa.or.kr/home/v3/addition/adiPromoMetaDataView/seq_20211217223505896693\" rel=\"nofollow noopener\" target=\"_blank\">bnk.kpipa.or.kr</a> · 《나에게 주는 상》 — <a href=\"https://bnk.kpipa.or.kr/home/v3/addition/adiPromoMetaDataView/seq_20241118141942297105\" rel=\"nofollow noopener\" target=\"_blank\">bnk.kpipa.or.kr</a></li>\n        <li>국립어린이청소년도서관 사서추천도서 — 2022년 10월(<a href=\"https://nlcy.go.kr/NLCY/contents/C10600000000.do?ext2=1&amp;schBcid=nlcy_normal08&amp;schBdcode=_nlcy_normal0801&amp;schM=list&amp;schOpt2=2022-10&amp;schOpt3=search\" rel=\"nofollow noopener\" target=\"_blank\">《잠깐만 기다려》</a>) · 2025년 4월(<a href=\"https://www.nlcy.go.kr/NLCY/contents/C10600000000.do?ext2=1&amp;schBcid=nlcy_normal08&amp;schBdcode=_nlcy_normal0801&amp;schM=list&amp;schOpt2=2025-04&amp;schOpt3=search\" rel=\"nofollow noopener\" target=\"_blank\">《나에게 주는 상》</a>) · 2025년 10월(<a href=\"https://nlcy.go.kr/NLCY/contents/C10600000000.do?ext2=1&amp;schBcid=nlcy_normal08&amp;schBdcode=_nlcy_normal0801&amp;schM=list&amp;schOpt2=2025-10&amp;schOpt3=search\" rel=\"nofollow noopener\" target=\"_blank\">《꼬꼬붱》·《싫어요! 나가고 싶지 않아요》</a>)</li>\n        <li>문화체육관광부 추천도서 《잠깐만 기다려》 — <a href=\"https://mcst.go.kr/kor/s_culture/book/bookView.jsp?pDetailSeq=1733\" rel=\"nofollow noopener\" target=\"_blank\">mcst.go.kr (pDetailSeq=1733)</a></li>\n        <li>볼로냐 아동도서전 2023 BRAW Amazing Bookshelf PDF — <a href=\"http://www.bolognachildrensbookfair.com/media/libro/2023/premi/braw/BCBF-amazingbookshelf.pdf\" rel=\"nofollow noopener\" target=\"_blank\">bolognachildrensbookfair.com (PDF)</a></li>\n        <li>연합뉴스 「이지은 작가 그림책 '이파라파냐무냐무', 볼로냐 라가치상 수상」(2021. 6. 2.) — <a href=\"https://www.yna.co.kr/view/AKR20210602164200005\" rel=\"nofollow noopener\" target=\"_blank\">yna.co.kr</a></li>\n        <li>상상아카데미 《학교 가기 전날》 — <a href=\"http://sangsangaca.com/book/post/119\" rel=\"nofollow noopener\" target=\"_blank\">sangsangaca.com/book/post/119</a> · 청주시 도서관 사서추천 — <a href=\"https://library.cheongju.go.kr/lib/front/index.php?act=book_view&amp;bkCode=31618&amp;g_page=symp&amp;m_page=symp01&amp;siteCode=ST09\" rel=\"nofollow noopener\" target=\"_blank\">library.cheongju.go.kr (bkCode=31618)</a></li>\n        <li>한우리 추천도서 《내 마음 ㅅㅅㅎ》 — <a href=\"https://www.hanuribook.com/pickbook/book_detail/26767\" rel=\"nofollow noopener\" target=\"_blank\">hanuribook.com (26767)</a> · 창원의 책 — <a href=\"https://lib.changwon.go.kr/cl/libcw/select.html\" rel=\"nofollow noopener\" target=\"_blank\">lib.changwon.go.kr</a></li>\n        <li>교보문고 — 《이파라파냐무냐무》 <a href=\"https://product.kyobobook.co.kr/detail/S000001797014\" rel=\"nofollow noopener\" target=\"_blank\">S000001797014</a> · 《내 마음 ㅅㅅㅎ》 <a href=\"https://product.kyobobook.co.kr/detail/S000001797072\" rel=\"nofollow noopener\" target=\"_blank\">S000001797072</a> · 《잠깐만 기다려》 <a href=\"https://product.kyobobook.co.kr/detail/S000001953720\" rel=\"nofollow noopener\" target=\"_blank\">S000001953720</a> · 《나에게 주는 상》 <a href=\"https://product.kyobobook.co.kr/detail/S000214794365\" rel=\"nofollow noopener\" target=\"_blank\">S000214794365</a> · 《학교 가기 전날》 <a href=\"https://product.kyobobook.co.kr/detail/S000215692287\" rel=\"nofollow noopener\" target=\"_blank\">S000215692287</a> · 《꼬꼬붱》 <a href=\"https://product.kyobobook.co.kr/detail/S000216062906\" rel=\"nofollow noopener\" target=\"_blank\">S000216062906</a> · 《싫어요! 나가고 싶지 않아요》 <a href=\"https://product.kyobobook.co.kr/detail/S000216210306\" rel=\"nofollow noopener\" target=\"_blank\">S000216210306</a></li>\n        <li>알라딘 — 《강아지똥》 <a href=\"https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=4855\" rel=\"nofollow noopener\" target=\"_blank\">ItemId=4855</a> · 《내 마음 ㅅㅅㅎ》 <a href=\"https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=270737197\" rel=\"nofollow noopener\" target=\"_blank\">ItemId=270737197</a> · 《잠깐만 기다려》 <a href=\"https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=291859931\" rel=\"nofollow noopener\" target=\"_blank\">ItemId=291859931</a> · 《나에게 주는 상》 <a href=\"https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=352562859\" rel=\"nofollow noopener\" target=\"_blank\">ItemId=352562859</a> · 《학교 가기 전날》 <a href=\"https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=356435848\" rel=\"nofollow noopener\" target=\"_blank\">ItemId=356435848</a> · 《꼬꼬붱》 <a href=\"https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=360819915\" rel=\"nofollow noopener\" target=\"_blank\">ItemId=360819915</a> · 《싫어요! 나가고 싶지 않아요》 <a href=\"https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=361630361\" rel=\"nofollow noopener\" target=\"_blank\">ItemId=361630361</a></li>\n        <li>교보문고 《강아지똥》 — <a href=\"https://product.kyobobook.co.kr/detail/S000001365196\" rel=\"nofollow noopener\" target=\"_blank\">S000001365196</a> · YES24 — <a href=\"https://www.yes24.com/Product/Goods/15320\" rel=\"nofollow noopener\" target=\"_blank\">yes24.com/Product/Goods/15320</a> · 사계절 《이파라파냐무냐무》 <a href=\"https://www.sakyejul.net/bbs/m/publishing_data_view.php?ep=ep993587793575e55ff04653&amp;gp=all&amp;item=B2022&amp;type=publishing\" rel=\"nofollow noopener\" target=\"_blank\">도서 페이지</a> · 《내 마음 ㅅㅅㅎ》 <a href=\"https://www.sakyejul.net/bbs/m/publishing_data_view.php?ep=ep993587793575e55ff04653&amp;gp=all&amp;item=B2319&amp;type=publishing\" rel=\"nofollow noopener\" target=\"_blank\">도서 페이지</a></li>\n      </ul>\n\n      <p class=\"note\">이 기사는 2026년 12월 26일, 출판사 홈페이지와 알라딘·교보문고·국립중앙도서관·국립어린이청소년도서관·문화체육관광부 추천도서 페이지 등에서 확인한 서지 정보로 썼습니다. 줄거리는 출판사 소개와 도서관 추천 글을 바탕으로 스포일러 없이 다시 썼습니다. 책 표지는 출판사가 공개한 공식 표지이고, 일러스트 두 점은 글에 맞춰 새로 만든 AI 생성 이미지입니다. 표지 게재를 원하지 않으시는 출판사가 있으면 알려 주시는 대로 내리겠습니다. 출간일·쪽수·정가가 판매처마다 조금씩 다른 항목은 책마다 그 차이를 함께 적었습니다.</p>\n\n      <p class=\"sign\">— 글 · 시선마루 편집부 · 2026. 12. 26.</p>";

  var ARTICLES = [

    {
      id: 'column-kids-books-20261226',
      card: 'assets/kids-books-20261226-lead.jpg',
      cat: 'education',
      catLabel: '교육',
      subtag: '겨울방학 특집 · 그림책 10선',
      isColumn: true,   /* 교육 섹션으로 옮겨도 칼럼 요약(형광펜) 모양은 유지 */
      sample: false,
      title: '학교 가기 전, 아이와 펼칠 그림책 열 권',
      dek: '편집인이 고른 열 권 — 기차 한 대에서 시작해, 알 속에서 나오는 아이의 이야기까지',
      reporter: '글 · 시선마루 편집부',
      date: '2026-12-26',
      dateLabel: '2026. 12. 26.',
      readMin: 13,
      summary: [
        '편집인 최하진 님이 고른 열 권이다. ① 《야, 우리 기차에서 내려!》의 기차에서 시작해, ⑩ 《싫어요! 나가고 싶지 않아요》의 알 속 병아리까지. 아이가 학교 문턱에서 만나는 마음들을 차례로 놓았다. 순서는 목록 그대로다.',
        '앞의 세 권은 1990년대에 나왔고, <mark class="hl">뒤의 일곱 권은 2020년부터 2025년 사이</mark>에 나왔다. ①과 ②는 모두 존 버닝햄의 작품으로, 《비룡소의 그림동화》 5번과 6번이다.',
        '정가는 <mark class="hl">14,000원에서 17,000원 사이</mark>. 열 권 모두 출판사 공식 표지를 실었고, 글에 맞춰 그린 수채 일러스트 두 점도 함께 넣었다.'
      ],
      photo: 'assets/kids-books-20261226-lead.jpg',
      ogImage: 'assets/kids-books-20261226-lead.jpg',
      alt: '겨울 아침 창가의 낮은 상에 할머니와 아이가 마주 앉아 그림책을 펼쳐 보는 수채 일러스트',
      caption: '겨울 아침, 창가의 낮은 상에 할머니와 아이가 마주 앉았다. 학교 가기 전의 하루는 이런 한 권에서 시작된다.',
      credit: '일러스트 · 시선마루 (AI 생성 이미지)',
      figureHTML: '<figure class="article__figure"><img src="assets/kids-books-20261226-lead.jpg" alt="겨울 아침 창가의 낮은 상에 할머니와 아이가 마주 앉아 그림책을 펼쳐 보는 수채 일러스트" width="1344" height="756"><figcaption><span class="cap">겨울 아침, 창가의 낮은 상에 할머니와 아이가 마주 앉았다. 학교 가기 전의 하루는 이런 한 권에서 시작된다.</span> <span class="credit">일러스트 · 시선마루 (AI 생성 이미지)</span></figcaption></figure>',
      body: KIDS_BOOKS_BODY
    },

    {
      id: "movie-winter-10-20261226",
      card: "assets/winter-movies-20261226-lead.jpg",
      cat: 'movie',
      catLabel: '영화',
      subtag: "겨울방학 특집 · 편집인이 고른 10편",
      sample: false,
      title: "겨울방학, 아이와 앉아 볼 영화 열 편",
      dek: "편집인이 직접 고른 열 편 — 이스라엘의 아파트, 이란의 국경, 사우디의 교실, 일본의 식탁, 그리고 태평양 한가운데",
      reporter: "글 · 시선마루 편집부",
      date: "2026-12-26",
      dateLabel: "2026. 12. 26.",
      readMin: 11,
      summary: [
        "편집인이 직접 고른 열 편. 일곱 편은 전체관람가, 「아름다운 비행」은 1996년 등급 그대로 연소자관람가(오늘의 전체관람가)다. 15세 이상 관람가는 「4등」과 「꾸뻬씨의 행복여행」 두 편이고, 12세 이상 관람가는 없다.",
        "2010년 전에 만든 영화가 다섯 편이다. 가장 긴 작품은 「아무도 모른다」(140분 40초), 가장 짧은 작품은 「취한 말들을 위한 시간」(80분). 「아무도 모른다」와 「걸어도 걸어도」는 같은 감독 고레에다 히로카즈의 영화다.",
        "관람등급·러닝타임·개봉 연도는 영화진흥위원회 KOBIS와 영상물등급위원회(KMRB)의 등록 정보, 한국영화데이터베이스(KMDb)에서 확인했다. 줄거리는 스포일러 없이 쓰고, 아이와 이야기해 볼 거리를 함께 적었다.",
      ],
      photo: "assets/winter-movies-20261226-lead.jpg",
      ogImage: "assets/winter-movies-20261226-lead.jpg",
      alt: "눈 내리는 겨울 저녁 거실, 할머니와 엄마, 아이가 소파에 나란히 앉아 따뜻한 화면 불빛을 바라보는 수채화 일러스트",
      caption: "눈 내리는 저녁, 할머니와 엄마, 아이가 소파에 나란히 앉았다. 겨울방학의 영화는 이런 저녁에서 시작된다.",
      credit: "일러스트 · 시선마루 (AI 생성 이미지)",
      body: WINTER_MOVIES_BODY
    },

    {
      id: 'movie-incendies-20261226',
      card: 'assets/card-movie-incendies-20261226.jpg',
      cat: 'movie',
      catLabel: '영화',
      subtag: '칼럼',
      isColumn: true,   /* 영화 섹션의 영화 칼럼 — 칼럼 요약(핵심 요약 · 형광펜) 모양 유지 */
      sample: false,
      title: '1 더하기 1이 1이 되는 폐허에서 — 《그을린 사랑》',
      dek: '중동의 비극과 종교 갈등, 그리고 오이디푸스 신화가 한 줄기로 꿰어지는 드니 빌뇌브의 2010년 작 《그을린 사랑》.',
      reporter: '글 · 최하진 발행인 (편집 정리 AI 지원)',
      date: '2026-12-26',
      dateLabel: '2026. 12. 26.',
      readMin: 4,
      summary: [
        '《그을린 사랑》(Incendies, 2010) — 캐나다 · 130분 · 청소년관람불가 · 드니 빌뇌브 감독. 와즈디 무아와드의 희곡 《화염》이 원작이고, 2025년 6월 25일 4K 리마스터링으로 재개봉했다.',
        '죽은 어머니가 남긴 두 통의 편지. 한 통은 죽은 줄 알았던 아버지에게, 다른 한 통은 존재조차 몰랐던 형에게 — 쌍둥이 남매 잔느와 시몽은 어머니의 침묵을 거슬러 중동으로 향한다.',
        '그리스 비극 《오이디푸스 왕》을 닮은 여정 끝에서 남매는 <mark class="hl">1 더하기 1이 1이 되는</mark> 진실과 마주한다. 그러나 나왈은 <mark class="hl">용서로 증오의 사슬을 자신의 대에서 끊어 낸다.</mark>',
        '<strong>결말 스포일러 주의</strong> — 이 글은 영화의 결말과 반전을 밝힙니다.'
      ],
      photo: 'assets/posters/movie-incendies.jpg',
      ogImage: 'assets/movie-incendies-20261226-lead.jpg',
      alt: '영화 《그을린 사랑》 2025년 4K 리마스터링 재개봉 공식 포스터 — 붉은 연기 속에 눈을 감은 여인의 옆얼굴',
      caption: '공식 포스터(2025년 4K 리마스터링 재개봉) — 붉은 연기 속에 눈을 감은 여인의 옆얼굴.',
      credit: '포스터 · 배급·수입 ㈜티캐스트 · 2025년 재개봉 씨네큐브',
      figureHTML: '<figure class="article__figure"><img src="assets/movie-incendies-20261226-lead.jpg" alt="영화 《그을린 사랑》 2025년 4K 리마스터링 재개봉 공식 포스터 윗부분 — 붉은 연기 속에 눈을 감은 여인의 옆얼굴" width="1200" height="675"><figcaption><span class="cap">공식 포스터(2025년 4K 리마스터링 재개봉) — 붉은 연기 속에 눈을 감은 여인의 옆얼굴.</span> <span class="credit">포스터 · 배급·수입 ㈜티캐스트 · 2025년 재개봉 씨네큐브</span></figcaption></figure>',
      body: INCENDIES_BODY
    },

    {
      id: "stage-weekend-2026-12-26",
      card: "assets/weekend-indoor-20261226-lead.jpg",
      cat: 'stage',
      catLabel: '공연·전시',
      subtag: "주말에 뭐하지? · 12.26~31",
      sample: false,
      title: "한파 속, 불을 켜 둔 다섯 개의 방",
      dek: "12월 마지막 주말(26~27일) 서울의 실내 다섯 곳, 그리고 한 해의 마지막 나흘(28~31일)에 오르는 네 개의 무대",
      reporter: "글 · 시선마루 편집부",
      date: "2026-12-26",
      dateLabel: "2026. 12. 26.",
      readMin: 11,
      summary: [
        "12월의 마지막 주말, 서울은 영하 십몇 도까지 내려간다. 토요일 낮 최고 영하 7도, 일요일은 영하 2도에 눈 소식. 실내 다섯 곳으로 추렸다.",
        "일요일에 끝나는 곳이 둘이다. 뚝섬 한강플플의 〈크리스마스 캔디케인〉과 리움미술관 《구정아: 우스모스》. 리움은 무료가 아니라 성인 18,000원이다.",
        "연말 무대는 국립창극단 〈어질더질〉(31일)과 유니버설발레단 〈호두까기인형〉(30일까지)이 가족에게 좋다. 예술의전당 제야음악회는 전석 매진, 야외 카운트다운은 시민 누구나."
      ],
      photo: "assets/weekend-indoor-20261226-lead.jpg",
      ogImage: "assets/weekend-indoor-20261226-lead.jpg",
      alt: "눈이 얇게 내려앉은 한강변, 강을 따라 길게 굽은 유리 건물 안에 따뜻한 불이 켜지고 캔디케인과 작은 트리가 보이는 겨울 저녁의 수채화 일러스트",
      caption: "강물과 유리 사이로 겨울 저녁이 내려앉는다. 이번 주말 문을 연 다섯 곳을 수채 일러스트로 그렸다.",
      credit: "일러스트 · 시선마루 (AI 생성 이미지, 실제 장소와 다릅니다)",
      figureHTML: "<figure class=\"article__figure article__figure--illust\"><img src=\"assets/weekend-indoor-20261226-lead.jpg\" alt=\"눈이 얇게 내려앉은 한강변, 강을 따라 길게 굽은 유리 건물 안에 따뜻한 불이 켜지고 캔디케인과 작은 트리가 보이는 겨울 저녁의 수채화 일러스트\" width=\"1344\" height=\"756\"><figcaption><span class=\"cap\">강물과 유리 사이로 겨울 저녁이 내려앉는다. 이번 주말 문을 연 다섯 곳을 수채 일러스트로 그렸다.</span> <span class=\"credit\">일러스트 · 시선마루 (AI 생성 이미지, 실제 장소와 다릅니다)</span></figcaption></figure>",
      body: WEEKEND_INDOOR_BODY
    },

    {
      id: "place-hidden-adults-20261224",
      card: "assets/illus-adults-rheehall.jpg",
      cat: 'space',
      catLabel: '공간·체험',
      subtag: "숨은 공간 어른 편",
      sample: false,
      title: "[어른 편] 미술관 말고, 시선마루가 아끼는 어른의 공간",
      dek: "걷다 지치면 앉을 곳이 필요하다. 소리를 듣는 방, 레코드가 꽂힌 갤러리, 출판사 사옥 3층의 청음 라운지, 소설가가 살던 한옥의 찻집, 삼청동 골목 지하의 재즈 바. 다섯 곳 모두 2026년 12월과 2027년 1월에도 문을 여는 것을 공식 안내로 확인했다.",
      reporter: "정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수)",
      date: '2026-12-24',
      dateLabel: '2026. 12. 24.',
      readMin: 10,
      summary: [
        "미술관 대신 앉아서 머무는 서울의 다섯 곳 — 대학로 예술가의집 2층 사운드 챔버, 성북동 리홀뮤직갤러리, 서교동 더 콘체르토하우스 서울, 성북동 수연산방, 삼청동 라끌레.",
        "다섯 곳 모두 2026년 12월과 2027년 1월 운영을 공식 누리집·예약 페이지·공지로 확인했다. 대학로의 옛 르네쌍스 자리에는 2026년 5월 사운드 챔버가 문을 열었다.",
        "값은 사운드 챔버 후원금 10,000원, 리홀뮤직갤러리 입장료 10,000원, 더 콘체르토하우스 주중 16,000원·주말 20,000원, 라끌레 관람비 5,000원, 수연산방 쌍화차 13,500원이다.",
        "다섯 곳이 모두 문을 여는 날은 토요일뿐이다. 날짜를 먼저 정하고, 그날 문을 여는 곳을 고르면 헛걸음이 없다."
      ],
      photo: "assets/illus-adults-rheehall.jpg",
      ogImage: "assets/illus-adults-rheehall.jpg",
      alt: "벽면을 가득 채운 LP 레코드와 1930년대 대형 빈티지 혼 스피커, 진공관 앰프의 따뜻한 불빛이 감도는 아늑한 음악감상실 삽화",
      caption: "성북동 리홀뮤직갤러리 풍경 삽화 — 벽면을 가득 채운 LP 레코드, 1930년대 빈티지 혼 스피커, 진공관 앰프의 불빛. 편집부가 상상해 그린 삽화로 실제 공간 사진이 아니다.",
      credit: '삽화 · 시선마루 편집부',
      figureHTML: "<figure class=\"article__figure article__figure--illust\"><img src=\"assets/illus-adults-rheehall.jpg\" alt=\"벽면을 가득 채운 LP 레코드와 1930년대 대형 빈티지 혼 스피커, 진공관 앰프의 따뜻한 불빛이 감도는 아늑한 음악감상실 삽화\" width=\"1152\" height=\"864\"><figcaption><span class=\"cap\">성북동 리홀뮤직갤러리 풍경 삽화 — 벽면을 가득 채운 LP 레코드, 1930년대 빈티지 혼 스피커, 진공관 앰프의 불빛. 편집부가 상상해 그린 삽화로 실제 공간 사진이 아니다.</span> <span class=\"credit\">삽화 · 시선마루 편집부</span></figcaption></figure>",
      body: HIDDEN_ADULTS_BODY
    },

    {
      id: "place-hidden-kids-20261224",
      card: "assets/illus-kids-artbookbogo.jpg",
      cat: 'space',
      catLabel: '공간·체험',
      subtag: "숨은 공간 아이 편",
      sample: false,
      title: "[아이 편] 미술관 말고, 아이의 호기심이 반짝이는 서울·근교 숨은 공간 3곳",
      dek: "야구장 지하의 종이집 마을, 체육관 옥상의 천문대, 하이엔드 스피커가 있는 도서관. 어른이 먼저 “여기가 맞나?” 하고 고개를 갸웃할 세 곳이다. 아이 손을 잡고 가기 전에 알아야 할 주차 불가일, 예약 오픈 시각, 연령 기준부터 챙겼다.",
      reporter: "정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수)",
      date: '2026-12-24',
      dateLabel: '2026. 12. 24.',
      readMin: 8,
      summary: [
        "겨울방학에 아이와 갈 서울·근교 숨은 공간 세 곳 — 서울아트책보고 《책마을, 마을책》, 마포365천문대, 의정부음악도서관.",
        "고척스카이돔 지하 서울아트책보고는 종이집 22채로 만든 마을에서 그림책을 읽고 색칠하는 무료 전시다. 12월 25일·26일은 고척돔 주차가 안 된다.",
        "마포365천문대는 초등학생(만 7세) 이상만 신청할 수 있고, 이용일 7일 전 오전 9시에 서울시 공공서비스예약에서 선착순으로 받는다.",
        "의정부음악도서관 오디오룸은 오전 9시와 오후 3시, 예약 없이 무료로 감상회를 연다. 3층 음악 공간은 오후 6시에 닫고 12월 25일은 휴관이다."
      ],
      photo: "assets/illus-kids-artbookbogo.jpg",
      ogImage: "assets/illus-kids-artbookbogo.jpg",
      alt: "높은 천장의 밝은 실내에 지어진 알록달록하고 따뜻한 종이집 책마을, 그림책이 꽂힌 낮은 서가들과 바닥에 둘러앉아 그림책을 읽는 가족과 아이들 삽화",
      caption: "서울아트책보고 《책마을, 마을책》 전시장 풍경 삽화 — 높은 천장 아래 지어진 종이집 책마을, 그림책이 꽂힌 낮은 서가, 바닥에 둘러앉아 그림책을 읽는 가족과 아이들. 편집부가 상상해 그린 삽화로 실제 공간 사진이 아니다.",
      credit: '삽화 · 시선마루 편집부',
      figureHTML: "<figure class=\"article__figure article__figure--illust\"><img src=\"assets/illus-kids-artbookbogo.jpg\" alt=\"높은 천장의 밝은 실내에 지어진 알록달록하고 따뜻한 종이집 책마을, 그림책이 꽂힌 낮은 서가들과 바닥에 둘러앉아 그림책을 읽는 가족과 아이들 삽화\" width=\"1152\" height=\"864\"><figcaption><span class=\"cap\">서울아트책보고 《책마을, 마을책》 전시장 풍경 삽화 — 높은 천장 아래 지어진 종이집 책마을, 그림책이 꽂힌 낮은 서가, 바닥에 둘러앉아 그림책을 읽는 가족과 아이들. 편집부가 상상해 그린 삽화로 실제 공간 사진이 아니다.</span> <span class=\"credit\">삽화 · 시선마루 편집부</span></figcaption></figure>",
      body: HIDDEN_KIDS_BODY
    },
    {
      id: 'people-komabook-20261223',
      card: 'assets/interview-komabook-05.jpg',
      cat: 'people',
      catLabel: '인물',
      subtag: '책방 꼬마 KOMA',
      corner: '문화예술 현장을 지키는 사람들',
      sample: false,
      title: '“자기 방식으로 책을 만나고, 자신의 목소리로 세상을 바꾸는 동네” — 책방 꼬마 KOMA',
      dek: '홍제동 골목, 40년 넘게 미용실로 쓰였던 8평 남짓한 자리. 어른들이 공간을 다 정하기 열흘 앞두고 장애·비장애 어린이 자문위원 10명이 모였다. 휠체어를 꾸민 ‘휠꾸’, 전국 20개 팀이 보내 온 레고 브릭으로 만든 경사로 ‘경꾸’. 제1회 꼬마그림책축제에 538명이, 사전 교육과 온라인 행진까지 합치면 1,288명이 찾아왔다. 책방지기 나리와 토토를 서면으로 만났다.',
      reporter: '서면 인터뷰 정리 · 시선마루 편집부',
      date: '2026-12-23',
      dateLabel: '2026. 12. 23.',
      readMin: 8,
      summary: [
        '책방 꼬마 KOMA는 홍제동 골목의 그림책방이다. 나리는 그림책 작가, 토토는 아동권리 활동가로 어린이 곁에서 10년을 지냈다.',
        '공간 설계를 열흘 앞두고 장애·비장애 어린이 자문위원 10명이 모였다. 휠체어를 꾸민 ‘휠꾸’, 전국 20개 팀이 보낸 레고 브릭으로 만든 경사로 ‘경꾸’는 그 자리에서 나왔다.',
        '그림책은 생애 처음 맞이하는 매체다. 어린이와 어른이 공동 독자로서 다정하고 근사한 세계를 함께 마주한다.',
        '제1회 꼬마그림책축제에 538명, 온라인 행진까지 합치면 1,288명이 찾아왔다. 토토 책방지기는 “책은 상품이면서 공공재”라며 동네 책방의 어려움도 솔직하게 말했다.',
      ],
      photo: 'assets/interview-komabook-07.jpg',
      ogImage: 'assets/interview-komabook-07.jpg',
      alt: '제1회 꼬마그림책축제 현장에 놓인 낮은 나무 전시대 — 그림책들이 표지를 앞으로 해서 진열되어 있고, 뒤 기둥에는 노란 축제 포스터가 붙어 있다',
      caption: '제1회 꼬마그림책축제 현장의 그림책 진열대. 뒤 기둥에는 노란 축제 포스터가 붙어 있다.',
      credit: '사진 · 책방 꼬마 KOMA 제공',
      figureHTML: '<figure class="article__figure article__figure--ivhero"><div class="ivhero"><div class="ivhero__text"><p class="ivhero__kicker">문화예술 현장을 지키는 사람들 <span aria-hidden="true">—</span> ②</p><span class="ivhero__rule" aria-hidden="true"></span><p class="ivhero__name">책방 꼬마 KOMA</p><p class="ivhero__role">나리·토토 책방지기<span>홍제동 유니버설 그림책방</span></p></div><div class="ivhero__photo"><img src="assets/interview-komabook-07.jpg" alt="제1회 꼬마그림책축제 현장에 놓인 낮은 나무 전시대 — 그림책들이 표지를 앞으로 해서 진열되어 있고, 뒤 기둥에는 노란 축제 포스터가 붙어 있다" width="864" height="1152"></div></div><figcaption><span class="cap">제1회 꼬마그림책축제 현장의 그림책 진열대. 뒤 기둥에는 노란 축제 포스터가 붙어 있다.</span> <span class="credit">사진 · 책방 꼬마 KOMA 제공</span></figcaption></figure>',
      body: INTERVIEW_KOMABOOK_BODY
    },

    {
      id: 'people-anhuijeong-20261218',
      card: "assets/card-interview-anhuijeong.jpg?v=20261218-rot",
      cat: 'people',
      catLabel: '인물',
      subtag: '레드클래식 안희정 대표',
      corner: '문화예술 현장을 지키는 사람들',
      sample: false,
      title: "“익숙한 소재로, 익숙하지 않은 이야기” — 레드클래식 안희정 대표",
      dek: "2026 공연봄날에 지원한 253개 작품 가운데 선정된 〈화이트 라이 크리스마스〉. 레드클래식 측에 따르면 소월아트홀에서 여섯 차례 공연 모두 객석을 가득 채우며 약 3,000명의 관객을 만났다. 그 무대를 기획·제작한 레드클래식의 안희정 대표를 서면으로 만났다.",
      reporter: '정리 · 시선마루 편집부',
      date: '2026-12-18',
      dateLabel: '2026. 12. 18.',
      readMin: 7,
      summary: [
        "2026 공연봄날에 지원한 253개 작품 가운데 선정된 〈화이트 라이 크리스마스〉. 레드클래식 측에 따르면 소월아트홀에서 여섯 차례 공연 모두 객석을 가득 채우며 약 3,000명의 관객을 만났다. 레드클래식은 올해로 네 번째 공연봄날을 함께했다.",
        "레드클래식은 클래식 음악의 정통성을 기반으로 연극·뮤지컬·무용·미디어아트와 장르의 경계를 넘는 공연예술 기획·제작 단체다. 슬로건은 ‘Taste the Arts’다.",
        "안희정 대표는 내년에 어린이 음악극 등 기존 창작 레퍼토리의 완성도를 높이고, 2027년 베토벤 서거 200주년을 맞아 그의 음악과 삶을 조명하는 공연을 구상하고 있다고 말했다.",
      ],
      photo: "assets/interview-anhuijeong-profile.jpg?v=20261218-rot",
      ogImage: "assets/interview-anhuijeong-profile.jpg",
      alt: "짙은 검정 배경 앞에서 검은색 민소매 터틀넥을 입고 환하게 웃고 있는 레드클래식 안희정 대표의 프로필 사진",
      caption: "레드클래식 안희정 대표.",
      credit: "사진 · 레드클래식 제공",
      figureHTML: "<figure class=\"article__figure article__figure--ivhero\"><div class=\"ivhero\"><div class=\"ivhero__text\"><p class=\"ivhero__kicker\">문화예술 현장을 지키는 사람들 <span aria-hidden=\"true\">—</span> ①</p><span class=\"ivhero__rule\" aria-hidden=\"true\"></span><p class=\"ivhero__name\">안희정</p><p class=\"ivhero__role\">레드클래식 대표<span>〈화이트 라이 크리스마스〉 기획·제작</span></p></div><div class=\"ivhero__photo\"><img src=\"assets/interview-anhuijeong-profile.jpg?v=20261218-rot\" alt=\"짙은 검정 배경 앞에서 검은색 민소매 터틀넥을 입고 환하게 웃고 있는 레드클래식 안희정 대표의 프로필 사진\" width=\"1000\" height=\"1500\"></div></div><figcaption><span class=\"cap\">레드클래식 안희정 대표.</span> <span class=\"credit\">사진 · 레드클래식 제공</span></figcaption></figure>",
      body: INTERVIEW_ANHUIJEONG_BODY
    },

    {
      id: 'stage-weekend-2026-12-19',
      card: 'assets/weekend-stage-lead.jpg',
      cat: 'event',
      catLabel: '행사',
      subtag: '주말 공연 · 12.19~20',
      sample: false,
      title: '한 해를 닫는 다섯 개의 무대',
      dek: '이번 주말(12월 19~20일) 서울에서 만나는 공연 다섯 편 — 장엄 미사의 무게부터 50석 살롱 오페라까지. 아이 손을 잡고 갈 국립발레단 〈호두까기인형〉을 한 편 더 붙였습니다.',
      reporter: '글 · 시선마루 편집부',
      date: '2026-12-17',
      dateLabel: '2026. 12. 17.',
      updated: '2026-12-24',
      readMin: 9,
      summary: [
        '12월 셋째 주말 서울은 영하로 내려간다. 토요일 낮 최고 0도, 일요일 3도에 눈발 예보. 서초와 남산, 대학로와 구의동에서 다섯 편이 기다린다.',
        '개막 주간 할인이 붙은 무대가 둘이다. 〈바닷마을 다이어리〉와 〈하트셉수트〉는 프리뷰 40%로 R석이 5만 원대와 4만 원대가 된다.',
        '표가 가장 급한 곳은 국립무용단 〈향연〉(A석만 남음)이고, 살롱오페라 〈사랑의 묘약〉은 이번 주말 두 회차가 이미 매진이다.',
        '아이와 함께라면 국립발레단 〈호두까기인형〉을 한 편 더. 예술의전당 오페라극장에서 19~20일 네 회차, R석 12만 원부터 C석 1만 원까지. 잔여석은 예매처 로그인 뒤에 확인된다.'
      ],
      photo: 'assets/weekend-stage-lead.jpg',
      ogImage: 'assets/weekend-stage-lead.jpg',
      alt: '눈이 내린 겨울 저녁, 불이 켜진 공연장 유리 파사드로 사람들이 계단을 올라 들어가는 수채화 일러스트',
      caption: '해가 진 뒤에 문이 열리는 방들. 이번 주말 서울의 다섯 무대와 아이와 함께 앉을 한 무대를 수채 일러스트로 그렸다.',
      credit: '일러스트 · 시선마루 편집부',
      body: WEEKEND_STAGE_BODY
    },

    {
      id: 'changgan',
      isCover: true,
      cat: 'column',
      catLabel: '칼럼',
      subtag: '창간사',
      sample: false,
      title: '마루 끝에 앉아, 처음 인사를 드립니다',
      dek: '정보가 쏟아지는 시대, 예술 큐레이터로서 한 알의 포도를 손 안으로 배달하고자 합니다. 문화예술정보지 시선마루 발행인이 처음 인사를 드립니다.',
      reporter: '글 · 최하진 발행인',
      date: '2026-12-14',
      dateLabel: '2026. 12. 14.',
      readMin: 3,
      summary: [
        '정보가 쏟아지는 시대, 창작자의 좋은 작품을 선별해 시민 곁으로 전하는 <mark class="hl">예술 큐레이터</mark>가 되고자 합니다.',
        '《문화통신》과 《말뚝이》의 손 배달 시절을 지나 세 번째 걸음 《시선마루》를 휴대폰으로 전합니다.',
        'AI 시대일수록 <mark class="hl">문학과 철학, 그리고 예술</mark>의 좌표를 믿으며, 독자 투고와 함께 <mark class="hl">평평한 마루</mark>를 엽니다.'
      ],
      photo: 'assets/archive-munhwatongsin.jpg',
      alt: '부산에서 창간한 문화예술안내지 《문화통신》 실물 발행본 여러 부',
      caption: '《말뚝이》 발행본 여러 부와 그 아래에 나란히 놓인 부산에서 창간한 《문화통신》 실물.',
      credit: '사진 · 최하진 제공',
      figureHTML: '<figure class="article__figure article__figure--archive">' +
        '<div class="article__pair">' +
          '<div><img src="assets/archive-both.jpg" alt="《말뚝이》 발행본 여러 부와 그 아래에 나란히 놓인 부산에서 창간한 《문화통신》 실물" width="420" height="560"><span>《말뚝이》·《문화통신》</span></div>' +
          '<div><img src="assets/archive-munhwa-inside.jpg" alt="《문화통신》 펼친 내지" width="420" height="560"><span>《문화통신》 내지</span></div>' +
        '</div>' +
        '<figcaption><span class="cap">《말뚝이》 발행본 여러 부와 그 아래에 나란히 놓인 부산에서 창간한 《문화통신》, 그리고 그 안쪽 지면. 지금은 사라진 지면이지만, 시선마루가 서 있는 자리는 이 지면에서 시작되었습니다.</span> <span class="credit">사진 · 최하진 제공</span></figcaption>' +
        '</figure>',
      body: [
        '<p>평생 이 일을 꿈꾼 이유는 문화예술 정보를 관객 가까이에 가져다주고 싶었기 때문입니다. 좋은 공연을 준비하는 창작자들의 예술 작품을 시민들의 곁으로 가져다놓고 싶었습니다. 세월이 변하여 휴대폰만 열면 정보가 쏟아지지만, 이제 <mark class="hl">시선마루는 그 많은 정보 속에서 빛나는 것을 선별해 전하는 예술 큐레이터의 역할을 하려 합니다.</mark></p>',
        '<p>부산에서 문화예술안내지 《문화통신》을, 서울·경기에서 《말뚝이》를 펴내며 예술의전당, 정동소극장, 꾸러기 음악회와 함께 문화예술 체험을 기획하던 기억이 지금도 선명합니다. 예전에는 기사를 작성하고 편집하고 인쇄하여 일일이 손으로 배달해야 했지만, 지금은 휴대폰으로 누구나 받아볼 수 있는 세상이 되었습니다. 시선마루는 이제 그 한 알의 포도를 여러분의 손 안으로 배달하고자 합니다.</p>',
        '<h3>지나온 자리 — 《문화통신》과 《말뚝이》</h3>',
        '<figure class="figure figure--archive">' +
          '<div class="figure__archive">' +
            '<div class="figure__archive-item"><img src="assets/archive-munhwatongsin.jpg" alt="《문화통신》 실물 발행본 여러 부" width="420" height="315"><span class="figure__label">《문화통신》 표지</span></div>' +
            '<div class="figure__archive-item"><img src="assets/archive-munhwa-inside.jpg" alt="《문화통신》 펼친 내지" width="420" height="560"><span class="figure__label">《문화통신》 내지</span></div>' +
            '<div class="figure__archive-item"><img src="assets/archive-malttugi.jpg" alt="《말뚝이》 실물 발행본 여러 부" width="420" height="315"><span class="figure__label">《말뚝이》 표지</span></div>' +
            '<div class="figure__archive-item"><img src="assets/archive-malttugi-inside.jpg" alt="《말뚝이》 펼친 내지 — 빌리 엘리어트, 1일 연극 체험학교" width="420" height="315"><span class="figure__label">《말뚝이》 내지</span></div>' +
          '</div>' +
          '<figcaption><span class="cap">손으로 배달하던 지면이 휴대폰 속으로 옮겨 오기까지, 시선마루는 두 번의 걸음을 지나왔습니다. 《말뚝이》 지면에는 〈빌리 엘리어트〉와 〈1일 연극 체험학교〉 같은 공연·체험 기사가 실려 있습니다.</span> <span class="credit">사진 · 최하진 제공</span></figcaption>' +
        '</figure>',
        '<p><mark class="hl">신발을 벗고 오르면 누구나 같은 높이에 앉는 평평한 마루처럼, 창작자와 관객이 한자리에 모여 시선을 나누는 것이 시선마루가 꿈꾸는 풍경입니다.</mark> 지면에는 화려한 소식보다 한 사람의 작업을 오래 들여다본 글을 싣겠습니다. 이번 겨울에는 아이와 함께 볼 영화와 공연, 아이의 독서를 고민하는 부모를 위한 이야기, 그리고 학교와 도서관 곁을 지켜 온 사람들의 목소리로 시작합니다. 외부 광고 없이, 빠른 요약 대신 끝까지 읽고 싶은 문장을 쓰겠습니다.</p>',
        '<p>시선마루는 처음부터 열린 매거진이고 싶습니다. 그래서 독자 투고와 함께 지면을 엽니다. 나이도 전공도 경력도 묻지 않습니다. 이미 잘 쓰는 사람보다, 먼저 보고 오래 바라보는 사람을 기다립니다. 아이가 다니는 학교의 작은 전시, 동네 도서관의 낯선 프로그램, 그 자리에 있던 사람만 쓸 수 있는 한 문단이면 충분합니다.</p>',
        '<p>새로운 시대를 눈앞에 두고 있습니다. 인공지능이 일상을 바꾸는 시대일수록 저는 문화예술의 힘을 믿으며, 앞으로 그 가치는 더욱 커질 것입니다. 인간에 대한 깊은 이해와 애정을 가져야 할 때이기 때문입니다. <mark class="hl">우리 아이들이, 또 우리 모두가 나아갈 길을 찾을 때 흔들리지 않는 좌표가 되어 줄 것은 결국 문학과 철학, 그리고 예술입니다.</mark> 겨울 저녁, 마루 끝에 앉아 첫 인사를 드립니다. 부디 이 마루에 올라 함께 앉아 주시길 바랍니다.</p>',
        '<p class="sign">— 발행인 최하진</p>'
      ].join('')
    },
    {
      id: 'stage-yearend-light-2026',
      card: 'assets/yearend-light-gwanghwamun.jpg',
      cat: 'stage',
      catLabel: '공연·전시',
      subtag: '연말 빛 축제',
      sample: false,
      title: '한 해를 닫는 네 개의 빛 — 2026 연말 서울 빛 축제',
      dek: '광화문광장의 서울라이트 광화문, 청계천의 서울빛초롱축제, 광화문 마켓, 동대문 DDP의 서울라이트 DDP가 12월 24일 크리스마스 이브에 함께 불을 켠다. 모두 무료이고 예약도 없다. 끝나는 날은 12월 31일부터 1월 31일까지 저마다 다르다.',
      reporter: '정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수)',
      date: '2026-12-24',
      dateLabel: '2026. 12. 24.',
      readMin: 8,
      summary: [
        '서울라이트 광화문은 1월 10일까지 광화문광장 일대에서 매일 18:00~23:00. 광화문 미디어파사드는 1월 3일까지 상영한다.',
        '서울빛초롱축제는 1월 31일까지 청계천 청계광장~삼일교 약 1.2km에서 매일 18:00~23:00. 서울라이트 DDP는 12월 31일까지, 24~25일은 23시까지 연장한다.',
        '광화문 마켓은 1월 10일까지. 일~목 17:30~22:00, 금·토 17:30~22:30, 12월 31일은 다음 날 0시 30분까지 연다.',
        '12월 31일 밤에는 광화문과 DDP에서 새해 카운트다운이 열린다. 네 곳 모두 무료다.',
      ],
      photo: 'assets/yearend-light-gwanghwamun.jpg',
      ogImage: 'assets/yearend-light-gwanghwamun.jpg',
      alt: '광화문 미디어파사드와 빛줄기가 밤하늘로 퍼진 2026 서울라이트 광화문 야경',
      caption: '광화문 미디어파사드와 빛 조형물이 펼쳐진 2026 서울라이트 광화문 야경(2026년 12월 12일 촬영).',
      credit: '사진, 서울시 제공',
      figureHTML: yearendLightFigureHTML(),
      body: yearendLightArticleBody()
    },
    {
      id: 'stage-kid-with-bike',
      card: 'assets/card-stage-kid-with-bike.jpg',
      thumb: 'assets/rail-kid-with-bike.jpg',
      cat: 'movie',
      catLabel: '영화',
      subtag: '칼럼',
      isColumn: true,   /* 영화 섹션으로 옮겨도 칼럼 요약(형광펜) 모양은 유지 */
      sample: false,
      title: '자전거 하나를 끝까지 놓지 않은 아이에게, 어른이 한 일',
      dek: '아빠를 찾아 매일 자전거를 달리는 열한 살 시릴과, 그 아이에게 주말마다 자기 집 문을 열어 준 미용사 사만다의 이야기. 《자전거 탄 소년》은 큰 사건 대신 한 사람이 계속 곁에 있어 주는 일이 아이를 어떻게 지탱하는지를 87분 동안 조용히 보여 줍니다.',
      reporter: '글 · 최하진 발행인 (편집 정리 AI 지원)',
      date: '2026-12-14',
      dateLabel: '2026. 12. 14.',
      readMin: 4,
      summary: [
        '아빠에게 맡겨진 열한 살 시릴은 잃어버린 자전거와 아빠를 찾아 매일 달립니다.',
        '평범한 미용사 사만다는 시릴을 돌보며 함께 자랍니다. <mark class="hl">인간은 누구나 사만다가 될 수 있다</mark>는 믿음입니다.',
        '<mark class="hl">어른은 나이로 계량되는 것이 아니라 무한 책임과 사랑으로 측량</mark>된다는 사실을 87분 동안 조용히 보여 줍니다.'
      ],
      photo: 'assets/bike-still-smile.jpg',
      alt: '영화 《자전거 탄 소년》 스틸컷 — 사만다와 시릴이 마주 보며 웃는 장면',
      caption: '사만다(세실 드 프랑스)와 시릴(토마 도레). 두 사람이 서로를 바라보는 이 장면이 영화의 온도를 보여 준다.',
      credit: '스틸컷 · 영화 《자전거 탄 소년》(2011) 제공',
      body: [
        '<p class="note"><strong>자전거 탄 소년</strong> (Le Gamin au vélo, 2011) · 감독 장 피에르 다르덴·뤽 다르덴 · 출연 토마 도레, 세실 드 프랑스 · 87분 · 12세 이상 관람가 · 칸 영화제 심사위원대상<br>시청 가능: 넷플릭스·왓챠(스트리밍) / 웨이브(대여) ※2026. 12. 12. 확인 기준<br>관람 안내: 주먹다짐, 절도, 자해 장면이 나옵니다. 어린 동생과 함께 본다면 미리 짚어 주세요.</p>',
        '<figure class="figure figure--poster">' +
          '<img src="assets/bike-poster.jpg" alt="영화 《자전거 탄 소년》 한국 개봉 공식 포스터" width="900" height="1289">' +
          '<figcaption><span class="cap">공식 포스터. 낯선 어른과 아이가 나란히 자전거를 타는 장면이 표지가 되었다.</span> <span class="credit">포스터 · 영화 《자전거 탄 소년》 제공</span></figcaption>' +
        '</figure>',
        '<p>영화는 전화 거는 소리로 시작합니다. 보육원에 맡겨진 열한 살 시릴이 아빠에게 전화를 겁니다. 신호는 가지만 아무도 받지 않습니다. 한 달이면 데리러 오겠다는 아빠의 말을, 시릴은 조금도 의심하지 않습니다. 그래서 그는 보육원을 뛰쳐나갑니다. 아빠와 살던 아파트로요.</p>',
        '<p>문은 잠겨 있고, 방은 비어 있습니다. 그를 붙잡으려는 어른들의 손을 뿌리치던 시릴이 그만 옆을 지나가던 여성의 팔을 붙듭니다. 미용실을 하는 사만다입니다. 낯선 아이에게 매달린 사람은 당황하지 않고 이렇게 말합니다. “괜찮아요.”</p>',
        '<p>시릴에게 남은 것은 자전거 하나입니다. 아빠가 사 준 자전거. 그 자전거마저 사라졌을 때, 그는 그것이 도둑에게 없어졌다고 굳게 믿습니다. 누군가 팔아 버렸다는 사실은 아직 받아들일 수 없으니까요.</p>',
        '<h3>자전거를 들고 문 앞에 선 사람</h3>',
        '<p>다음 날, 사만다가 그 자전거를 찾아 들고 나타납니다. 어디서 어떻게 찾았는지는 영화가 길게 설명하지 않습니다. 그냥 들고 옵니다. 시릴은 자전거를 낚아채자마자 페달을 밟아 달아납니다. 한참을 달린 뒤 돌아와, 숨을 몰아쉬며 묻습니다. “주말마다… 저를 봐 주실 수 있어요?”</p>',
        '<p>사만다의 대답은 짧습니다. 좋다고요. 그리고 그 말을 실제로 지킵니다. 크게 선언하지도, 아이에게 무언가를 바라지도 않습니다. 금요일 저녁이면 문을 열어 두고, 밥을 차리고, 자전거를 타고 나간 아이가 어두워질 무렵 돌아올 자리를 만들어 둡니다.</p>',
        '<p>영화는 사만다가 왜 그랬는지 끝까지 설명하지 않습니다. 그 설명이 없는 자리가 오히려 이 사람의 다정함을 크게 만듭니다. 선한 사람은 대개 자기 선함을 설명하지 않으니까요.</p>',
        '<h3>어른의 한 번 내어줌이 하는 일</h3>',
        '<p>시릴은 계속 시험합니다. 사만다를 밀어내고, 거짓말을 하고, 마음에 들지 않는 어른에게 주먹을 씁니다. 사랑을 한 번도 붙잡아 본 적 없는 아이는, 사랑을 확인하고 싶을 때 사랑을 깨는 쪽으로 먼저 달려갑니다. “역시 아무도 나를 두지 않는구나”를 다시 확인받고 싶어서요.</p>',
        '<p>사만다는 그때마다 화를 냅니다. 하지만 문을 닫지 않습니다. 다음 주말에도 같은 시간에 같은 자리에 서 있습니다. 이 영화가 말하는 것은 아마 이것입니다. <mark class="hl">아이를 지탱하는 것은 어른의 완벽함이 아니라, 어긋나고 나서도 다시 돌아오는 일이라고.</mark></p>',
        '<p>카메라는 늘 시릴의 등 뒤에 바짝 붙어 걷고, 음악은 이 영화에서 아주 아껴 쓰입니다. 자전거 바퀴 소리와 운동화 발소리가 이 영화의 리듬입니다. 87분이 짧게 느껴지는 이유도 그래서일 겁니다. 설명할 말을 줄이고, 대신 아이가 달리는 시간을 길게 두었으니까요.</p>',
        '<figure class="figure figure--inline">' +
          '<img src="assets/bike-still-night.jpg" alt="밤, 미용실 앞에서 사만다가 시릴의 얼굴을 감싸 안고 눈을 맞추는 장면" width="1998" height="1080">' +
          '<figcaption><span class="cap">미용실 앞. 사만다가 시릴의 얼굴을 감싸 안고 눈을 맞춘다. 이 영화에서 어른이 아이에게 하는 일은 대개 이렇게 말없이 이루어진다.</span> <span class="credit">스틸컷 · 영화 《자전거 탄 소년》 제공</span></figcaption>' +
        '</figure>',
        '<h3>인간은 누구나 사만다가 될 수 있습니다</h3>',
        '<p>이 영화가 끝내 놓지 않는 믿음은 성선설입니다. <mark class="hl">대단한 영웅이 아니라 평범한 미용사가 낯선 아이의 팔을 잡아 주었듯, 인간은 누구나 사만다가 될 수 있습니다.</mark></p>',
        '<p>사만다가 시릴에게 선을 행할 수 있었던 것은, 그런 기회가 왔을 때 외면하지 않고 잡았기 때문입니다. 그리고 그 선택은 시릴만 도움을 받은 일이 아니었습니다. 사만다 역시 시릴을 돌보며 비로소 자신의 존재감과 어른으로서의 태도와 책임을 느꼈습니다. 아이와 어른이 함께 자라는 동반성장이었습니다.</p>',
        '<p><mark class="hl">어른은 나이로 계량되는 것이 아니라, 무한 책임과 사랑으로 측량되는 것입니다.</mark></p>',
        '<h3>동화이면서, 동화가 아닌</h3>',
        '<p>그렇다고 사만다의 다정함만으로 모든 것이 풀리지는 않습니다. 시릴은 동네에서 만난 나이 많은 소년 베스에게 이끌려 나쁜 일에 손을 대고, 그 일은 실제로 누군가에게 상처를 남깁니다. 영화는 이 장면을 흐리지 않습니다. 아이의 상처가 다른 사람의 상처가 되는 순간을, 담담하게 오래 비춥니다.</p>',
        '<p>그래서 이 영화의 희망은 값싸지 않습니다. 아이는 한 번에 좋은 아이가 되지 않고, 어른도 계속 흔들립니다. 사만다 역시 완벽한 어른이 아니라, 지치고 망설이는 사람입니다. 그런데도 영화는 마지막 몇 분, 아주 조용한 방식으로 아이에게 다시 길을 내줍니다. 다르덴 형제가 이 영화를 두고 “현대의 동화”라고 말한 이유를, 마지막 몇 분이 알려 줍니다.</p>',
        '<h3>부모에게</h3>',
        '<p>아이와 함께 보면 좋은 지점은 분명합니다. 시릴이 왜 그렇게 화가 나 있는지를, 영화가 길게 설명하지 않아도 아이가 먼저 알아챕니다. 그리고 어른은 자기 아이의 짜증 뒤에 무엇이 있는지를, 잠깐 다시 보게 됩니다.</p>',
        '<p>겨울 저녁, 조명을 조금 낮추고 온 가족이 나란히 앉기 좋은 영화입니다. 다 보고 나서 바로 이야기를 시작하지 않아도 괜찮습니다. 다음 날 아침 식탁에서 “어제 그 영화, 시릴이 왜 그랬을까?” 하고 물어보는 편이 더 자연스러울지도 모릅니다.</p>',
        '<h3>영화 보고 아이와 나눠 볼 이야기 3가지</h3>',
        '<div class="qa"><p class="q">1. 시릴은 왜 자전거를 그렇게 아꼈을까?</p><p class="a">자전거는 시릴에게 그냥 탈것이 아닙니다. 아빠가 사 준 것, 그리고 아직 자기 것으로 남아 있는 유일한 증거입니다. 아이에게 “네가 아끼는 물건 하나를 떠올려 봐”라고 물어보세요. 어른도 하나 말해 주세요. 물건 하나에 마음이 담기는 순간에 대한 이야기는 대개 자기 이야기로 이어집니다.</p></div>',
        '<div class="qa"><p class="q">2. 사만다는 모르는 아이에게 왜 주말을 내어 주었을까? 나라면 어땠을까?</p><p class="a">사만다의 선택은 대단한 결심처럼 보이지만, 영화 속에서 그녀는 아주 평범하게 그 일을 합니다. “나였으면 그랬을까?”라고 물으면 아이는 대개 솔직하게 답합니다. “무서울 것 같아요”, “저도 해 보고 싶어요.” 어느 쪽이든 좋습니다. 누군가에게 문을 열어 준다는 것이 무엇인지 가족끼리 생각해 볼 수 있는 질문입니다.</p></div>',
        '<div class="qa"><p class="q">3. 시릴이 크게 잘못했을 때, 사만다는 어떻게 했을까?</p><p class="a">사만다는 그 일을 덮어 주지 않습니다. 함께 경찰서에 갑니다. 대신 아이를 혼자 두지도 않습니다. 벌과 곁에 있어 주는 일, 이 두 가지를 동시에 하는 어른의 모습은 생각보다 쉽게 떠오르지 않습니다. “우리 집에서는 아이가 크게 잘못했을 때 어떤 어른이고 싶을까?” 이 질문은 아이보다 어른에게 오래 남습니다.</p></div>',
        '<p class="sign">— 발행인 최하진 (편집 정리 AI 지원)</p>'
      ].join('')
    },
    {
      id: 'column-ai-reading',
      card: 'assets/card-column-ai-reading.jpg',
      thumb: 'assets/rail-ai-reading.jpg',
      cat: 'education',
      catLabel: '교육',
      subtag: '독서·글쓰기',
      isColumn: true,   /* 교육 섹션으로 옮겨도 칼럼 요약(형광펜) 모양은 유지 */
      sample: false,
      title: '요약은 결론을 주지만, 읽기는 질문을 남깁니다',
      dek: 'AI가 줄거리를 정리해 주는 시대, 아이에게 남겨야 할 것은 요약이 아니라 질문입니다. AI를 읽기의 대신이 아니라 대화 상대로 쓰는 법과 하루 15분 루틴을 정리했습니다.',
      reporter: '글 · 최하진 발행인 (초안 정리 AI 지원)',
      date: '2026-12-14',
      dateLabel: '2026. 12. 14.',
      readMin: 7,
      summary: [
        'AI는 줄거리를 잘 정리해 주지만, 아이가 <mark class="hl">스스로 질문을 만드는 시간</mark>까지 대신 채워 주지는 못합니다.',
        'AI를 읽기의 대신이 아니라 <mark class="hl">‘대화 상대’</mark>로 쓰면, 아이는 자기 생각을 말로 꺼내는 연습을 하게 됩니다.',
        '<mark class="hl">하루 15분 — 소리 내어 읽기 5분, 줄거리 말하기 5분, 어른의 질문 하나 5분</mark>이면 충분합니다.'
      ],
      photo: 'assets/photo-reading.jpg',
      alt: '따뜻한 스탠드 불빛 아래 나무 식탁에 펼쳐진 책과 연습장, 연필',
      caption: '스탠드 불빛 아래 펼쳐 둔 책과 연습장. 하루 15분 독서가 시작되는 자리.',
      credit: '사진 · 시선마루 편집부 (이미지 생성)',
      body: [
        '<h3>요약 세 줄과, 읽지 않은 저녁</h3>',
        '<p>아이가 독서록 숙제를 앞두고 기계에 묻는다. “이 책 요약해 줘.” 몇 초면 줄거리와 주제까지 화면에 뜬다. 아이는 그 문장을 옮겨 적고 숙제를 끝낸다. 그 저녁, 아이의 방에는 책이 한 번도 펼쳐지지 않았다.</p>',
        '<p><mark class="hl">요약은 결론을 주고, 읽기는 질문을 남긴다.</mark> “이 책은 우정에 관한 이야기야”라는 한 줄은 머리에 정보를 더할 뿐이지만, “나는 왜 이 장면에서 화가 났을까”라는 물음은 아이를 한참 그 자리에 붙잡아 둔다. 우리가 아이에게 남겨 주어야 할 것은 후자다.</p>',
        '<h3>어른도 책을 덮은 시대</h3>',
        '<p>2025년 국민 독서실태 조사에서 종이책을 한 권이라도 읽은 성인은 28.8%로 역대 최저를 기록했다. 어른도 책을 덮고 요약에 기대는 시대에 아이에게만 책을 펴라고 다그치기는 어렵다.</p>',
        '<p>뇌과학자 매리언 울프는 《다시, 책으로》에서 “읽는 뇌가 간직한 관조의 차원을 지켜야 공동의 지성과 연민, 지혜가 남는다”고 썼다. 요약본만 훑고 지나가면 타인의 마음에 닿는 힘도, 스스로 따져 묻는 힘도 자라지 않는다. 국어 시험의 서술형 문항도, 친구와 다툰 뒤의 화해도 결국 오래 붙잡고 생각할 줄 아는 아이가 해낸다.</p>',
        '<h3>AI를 곁에 두는 순서</h3>',
        '<p>AI를 못 쓰게 막을 수는 없다. 다만 순서가 바뀌면 안 된다.</p>',
        '<p>아이가 먼저 한 장이라도 읽고, 서툰 말로라도 자기 생각을 먼저 꺼내 놓게 해야 한다. 그다음에야 AI에게 물어본다. “내가 이해한 것과 네가 정리한 것이 어떻게 다를까?” <mark class="hl">그렇게 되면 AI는 정답을 알려 주는 선생이 아니라, 생각을 견주어 볼 상대가 된다.</mark></p>',
        '<p>가끔 AI가 책 속 인물이나 사건을 틀리게 말할 때가 있다. 그럴 때 “기계도 틀리네” 하고 함께 웃어넘기면 아이는 배운다. 기계의 말도 의심하고 확인해야 한다는 것을. 한양대 조병영 교수가 말한 ‘답변을 의심하고 자기 생각과 구분하는 힘’이 바로 거기서 생긴다.</p>',
        '<h3>책 밖으로 이어지는 길</h3>',
        '<p>아이가 책을 멀리하는 이유는 책이 재미없어서가 아니라, 책만 덩그러니 남아 있어서다. 같은 이야기가 무대에 오르고 영화가 되는 것을 보면 책은 다시 열린다.</p>',
        '<p>영화를 먼저 보고 원작의 첫 장을 펼쳐 보거나, 겨울 공연을 예매해 두고 그 동화책을 미리 읽어 두는 것만으로도 충분하다. 도서관에 가서 아이가 직접 사서에게 “이런 이야기 좋아하는데 뭐가 있을까요?” 물어보게 하는 경험은, 어른이 골라 준 열 권보다 오래 남는다.</p>',
        '<h3>하루 15분, 마주 앉는 시간</h3>',
        '<p>거창하게 한 시간을 잡을 필요는 없다. 매일 15분이면 족하다. <mark class="hl">아이가 읽든 어른이 읽어 주든 5분쯤 소리 내어 읽고, 무슨 일이 있었는지 5분쯤 이야기를 나눈 뒤, 이유를 묻는 질문 하나만 던져 보자.</mark> “이 사람은 왜 그랬을까?”, “네가 그 자리에 있었다면 어땠을까?” 정답이 없는 질문이라 아이가 틀릴 일도 없다.</p>',
        '<p class="note">그 15분 동안은 어른의 휴대폰도 뒤집어 두어야 한다. 옥스퍼드대 조지은 교수의 말처럼 교육의 핵심은 기계가 아니라 어른과 아이 사이의 작은 마주 봄에 있다.</p>',
        '<h3>끝까지 읽지 않아도 괜찮다</h3>',
        '<p>아이가 책을 중간에 덮는 일은 흔하다. 재미없으면 덮는 게 자연스럽다. 그만둔 책 대신 다른 책을 건네면 된다. 그림책도, 만화도, 오디오북도 다 읽기다. 이야기를 붙잡고 있으면 그것이 독서다.</p>',
        '<p>이번 겨울 방학, 한 권과 하루 15분, 질문 하나만 정해 보자. 시선마루도 아이와 함께 읽고 본 이야기를 나눌 <strong>독자 투고</strong>의 자리를 열어 두고 기다린다.</p>',
        '<p class="src">자료 · <a href="https://www.mcst.go.kr/site/s_notice/press/pressView.jsp?pSeq=22278" target="_blank" rel="noopener noreferrer">문화체육관광부 「2025년 국민 독서실태 조사 결과 발표」 (2026. 3. 6.)</a> — 성인 종이책 독서율 28.8%(역대 최저) 수치의 출처입니다. 인용한 전문가의 책과 발언은 기사 본문에 이름을 밝혀 적었습니다.</p>',
        '<p class="sign">— 발행인 최하진 (초안 정리 AI 지원)</p>'
      ].join('')
    },
    {
      id: 'column-doggy-poop',
      card: 'assets/card-column-doggy-poop.jpg',
      thumb: 'assets/rail-doggy-poop.jpg',
      cat: 'column',
      catLabel: '칼럼',
      subtag: '책',
      sample: false,
      title: '아이는 쓸모를 배우고, 어른은 부활을 본다',
      dek: '유치부 아이도, 대학 강의실의 어른도 같은 책을 펼칩니다. 책 스스로는 자기 수준을 정하지 않습니다. 읽는 사람의 삶의 깊이와 시선만큼 책이 다가올 뿐입니다. 권정생의 《강아지똥》을 아이의 눈과 어른의 눈으로, 두 번 읽어 봅니다.',
      reporter: '글 · 최하진 발행인 (편집 정리 AI 지원)',
      date: '2026-12-14',
      dateLabel: '2026. 12. 14.',
      readMin: 8,
      summary: [
        '《강아지똥》은 유치부부터 대학 강의실까지 읽히는 책입니다. <mark class="hl">책이 수준을 정하는 것이 아니라, 읽는 사람의 깊이가 책을 정합니다.</mark>',
        '저학년은 강아지똥의 <mark class="hl">‘쓸모’</mark>에서 자기 자리를 배우고, 고학년과 어른은 민들레꽃으로 피어난 <mark class="hl">‘부활’</mark>을 봅니다.',
        '사라짐이 끝이 아니라 다른 생명을 피워 내는 힘이 되는 자리 — 우리 사회의 보이지 않는 헌신을 함께 떠올려 봅니다.'
      ],
      photo: 'assets/photo-dandelion.jpg',
      alt: '오래된 돌담 아래 흙 틈에서 피어난 노란 민들레꽃 한 송이',
      caption: '오래된 돌담 아래, 흙 틈에서 피어난 민들레 한 송이.',
      credit: '사진 · 시선마루 편집부 (이미지 생성)',
      body: [
        '<p class="note"><strong>강아지똥</strong> · 글 권정생 · 그림 정승각 · 길벗어린이(1996년 초판, 민들레 그림책 1) · 초등 3-1 국어 교과서 수록<br>1969년 월간 『기독교교육』 제1회 기독교아동문학상 당선작이자 권정생의 등단작입니다. ※2026. 12. 12. 확인 기준</p>',
        '<h3>돌담 아래, 한 줌의 똥</h3>',
        '<p>시골 담 밑에 강아지똥 하나가 떨어져 있습니다. 돌이네 집 흰둥이가 누고 간, 똥 중에서도 제일 더러운 개똥입니다. 지나가는 참새가 한 번 쳐다보고 갑니다. 흙도 그 곁을 피해 흐릅니다. 아무도 그를 부르지 않고, 아무도 그를 필요로 하지 않습니다.</p>',
        '<p>봄비가 내리는 날, 강아지똥은 곁에 핀 민들레를 봅니다. 부러운 마음으로 묻습니다. 어떻게 그렇게 예쁜 꽃을 피웠느냐고. 민들레의 대답은 강아지똥이 평생 들어 보지 못한 것이었습니다. 꽃을 피우려면 거름이 있어야 하고, 그 거름이 바로 너라는 말이었습니다. 세상에서 가장 쓸모없다고 여겨지던 존재가 처음으로 자기 자리를 알게 된 순간입니다.</p>',
        '<p>빗물을 받아 몸을 부수고, 강아지똥은 흙으로 돌아갑니다. 그 자리에 노란 민들레꽃이 핍니다. 이야기는 여기서 끝나지 않습니다. 이 마지막 장면을 어떻게 읽느냐에 따라, 이 얇은 책은 완전히 다른 책이 됩니다.</p>',
        '<h3>책이 아니라 독자가 수준을 정한다</h3>',
        '<p>《강아지똥》은 유치부 아이부터 대학 강의실의 어른까지 읽는 책입니다. 실제로 그렇습니다. 1969년 월간 『기독교교육』의 기독교아동문학상 당선작이자 권정생 선생의 등단작인 이 이야기는, 1996년 정승각의 그림을 만나 그림책이 되었고, 초등학교 국어 교과서와 중학교 검인정 교과서에도 실렸습니다. 유치원에서 단체로 읽고, 대학에서 아동문학을 공부하는 사람들이 다시 펼칩니다. 한 권의 책이 이렇게 넓은 폭으로 읽히는 일은 흔하지 않습니다.</p>',
        '<p>그런데 여기서 흔한 오해가 하나 생깁니다. “이 책은 아이 책이다.” 어른들이 이 책을 권할 때 자주 하는 말입니다. 그리고 아이가 자라면서 이 책을 다시 펼치지 않는 이유도 여기에 있습니다.</p>',
        '<p><mark class="hl">책 스스로는 자기 수준을 정하지 않습니다. 책은 그저 이야기 하나를 놓아 둘 뿐입니다. 그 이야기가 어디까지 닿는지는 읽는 사람의 삶의 깊이와 시선이 정합니다.</mark> 같은 문장이 어떤 사람에게는 그림이 되고, 어떤 사람에게는 오래 묵힌 질문이 됩니다. 유치부 아이가 이 책에서 가져가는 것과 대학생이 가져가는 것이 다르다는 사실은, 책이 부족해서가 아니라 독자가 다르기 때문입니다. 그래서 이 책은 한 번 읽고 덮을 책이 아니라, 나이가 들 때마다 다시 펼칠 책입니다.</p>',
        '<h3>저학년의 눈: 내가 있어야 할 자리</h3>',
        '<p>아이들은 이 책을 읽으며 강아지똥의 ‘쓸모’에 붙습니다. 강아지똥이 무시당하는 장면에서 오래 머물고, 민들레가 그에게 말을 거는 대목에서 눈이 밝아집니다. 아이는 강아지똥이 얼마나 더러운지보다, 아무도 필요로 하지 않던 존재가 누군가에게 필요해지는 순간을 기억합니다.</p>',
        '<p>그 기억이 아이에게 무엇을 남기는지 생각해 봅니다. <mark class="hl">아이는 이 책에서 “나도 쓸모가 있다”는 것을 배웁니다.</mark> 그 쓸모는 상장이나 점수 같은 것이 아닙니다. 누군가에게 필요한 자리, 내가 있어서 무언가가 피어나는 자리입니다. 어른들은 아이를 평가하며 자주 잊습니다. 쓸모는 대단한 재능에서 나오는 것이 아니라 존재 자체에서 나온다는 것을.</p>',
        '<p>저학년 아이에게 이 깨달음은 자존감이 됩니다. 무엇을 잘해야 사랑받는다고 배워 가는 나이에, 아무것도 잘하지 못해도 이미 필요한 존재라는 이야기를 한 번 들어 두는 일은 오래 남습니다. 아이는 강아지똥이 자기와 닮았다고 말하지 않습니다. 그냥 조용히 그 장면을 여러 번 봅니다. 그런 것이 자존감입니다.</p>',
        '<h3>어른의 눈: 부활</h3>',
        '<p>같은 책을 어른이 읽으면 마지막 장면에서 멈춥니다. 강아지똥은 비를 맞고 녹아 사라진 것일까요. 아닙니다. 강아지똥은 민들레꽃에 의해 부활했습니다. <mark class="hl">사라진 자리에서 다른 생명이 피어났습니다. 강아지똥 자신이 꽃이 된 것이 아니라, 강아지똥이 꽃을 피웠습니다.</mark> 부활이란 그런 것입니다. 내 모습 그대로 돌아오는 것이 아니라, 내가 남긴 것이 다른 형태로 계속되는 일.</p>',
        '<p>이 관점에서 보면 이 이야기는 슬픈 희생담이 아니라 부활의 이야기입니다. 그리고 우리 사회에도 이런 부활의 의미를 깨닫는 일들이 있습니다. 자신을 던지는 의인들, 보이지 않는 헌신으로 새로운 의미를 탄생시키는 사람들이 그렇습니다. 사라짐이 끝이 아니라 다른 생명을 피워 내는 힘이 되는 자리 — 아이들을 가르치다 숨을 고르는 교사, 밤새 병실을 지킨 간호사, 문을 닫은 극장에서 마지막 조명을 정리하는 무대 뒤 사람, 동네 도서관의 사서, 그리고 이름 없이 아이를 키운 부모가 그 자리에 있습니다.</p>',
        '<h3>부활을 이야기할 때 조심할 것</h3>',
        '<p>다만 부활을 말할 때 한 가지는 조심해야 합니다. 사라짐 자체를 아름답게 미화하면, 그 말은 곧 누군가의 희생을 당연하게 만드는 데 쓰입니다. 강아지똥이 꽃이 될 수 있었던 것은 그 곁에 민들레가 있었기 때문입니다. 홀로 버려진 똥은 꽃이 되지 못합니다. 누군가 말을 걸어 주고, 거름이 될 자리를 알려 주고, 그 자리를 지켜 주었기에 부활이 일어났습니다.</p>',
        '<p>그래서 우리가 해야 할 일은 희생을 기다리는 것이 아니라, 희생이 꽃으로 돌아오도록 돌보는 것입니다. 애쓴 사람이 사라진 뒤에야 이야기하지 않고, 그가 아직 곁에 있을 때 자리를 만들어 주는 일. 부활은 저절로 일어나지 않습니다. 누군가의 시선이 있어야 일어납니다. 이 지면의 이름이 ‘시선마루’인 이유도, 그 시선이 향하는 자리가 결국 이러한 자리이기를 바라서일 것입니다.</p>',
        '<h3>한 권을 두 사람이 읽는 법</h3>',
        '<p>이 책의 좋은 점은 아이와 어른이 함께 읽어도 서로의 독서를 방해하지 않는다는 것입니다. 오히려 나란히 앉아 읽을 때 각자 다른 문장을 붙잡고 나와, 한 권이 두 권이 됩니다.</p>',
        '<p><mark class="hl">함께 읽을 때는 순서가 중요합니다. 아이가 먼저 말하게 하세요.</mark> “강아지똥은 왜 기뻤을까?”, “민들레는 왜 강아지똥에게 말을 걸었을까?”, “네가 강아지똥이라면 어땠을 것 같아?” 아이의 대답은 대개 쓸모에 관한 것입니다. 그 대답을 들은 뒤에 어른이 자기 이야기를 보태면 됩니다. “나는 어른이 되어 다시 읽으니, 강아지똥이 꽃이 된 것 같더라.” 어른의 해석이 먼저 나오면 아이의 발견은 그 그늘에 가립니다. 순서만 바꿔도 같은 책이 두 권이 됩니다.</p>',
        '<p>나이에 따라 질문은 이렇게 달라집니다. 유치부에는 읽어 주는 것으로 충분합니다. 마지막 장면에서 “민들레가 왜 기뻐했을까?” 한 번 물어보세요. 저학년에게는 “요즘 네가 도움이 되었다고 느낀 일은 뭐야?”가 알맞습니다. 고학년과 청소년에게는 “사라지는 것이 다 끝일까?”를, 어른끼리는 “우리 곁에서 조용히 꽃을 피운 사람은 누구였나?”를 물어볼 만합니다.</p>',
        '<h3>마지막으로</h3>',
        '<p>한 권의 책을 두 번 읽는 일은 흔치 않습니다. 유치부 때 어른의 무릎에 앉아 읽은 책을 고등학생이 되어 다시 펼치는 아이는 거의 없습니다. 그래서 이 책은 책장에서 버티는 책입니다. 지금은 쓸모를 배우는 책으로, 나중에는 부활을 읽는 책으로, 한 권이 두 번의 나이가 됩니다.</p>',
        '<p>창간호를 준비하며 이 책을 다시 읽었습니다. 아이에게는 “너는 이미 필요한 사람이다”라고 말해 주고 싶었고, 어른에게는 “당신이 조용히 사라진 자리에도 꽃이 피었다”고 말해 주고 싶었습니다. 같은 책을 두고 두 마디가 나오는 것이 이 책의 힘입니다. 겨울 저녁, 아이와 어른이 한 권을 사이에 두고 각자의 문장을 말해 보시길 권합니다.</p>',
        '<h3>함께 읽을 책</h3>',
        '<p>《강아지똥》을 덮은 자리에 두 권을 더 놓아 봅니다. 쓸모와 사라짐, 그 두 마디를 다른 목소리로 이어 받는 책들입니다.</p>',
        '<div class="qa"><p class="q">이원수, 「쑥」 — 《꼬마 옥이》(창작과비평사, 1977)</p><p class="a">이원수 선생(1911~1981)은 1926년 《어린이》에 동요 「고향의 봄」이 뽑히며 문단에 나왔습니다. 그리고 평생 가난하고 이름 없는 아이들의 삶을 외면하지 않은 작가입니다. 《꼬마 옥이》에 실린 「쑥」은 지난봄 아기 쑥들과 헤어진 엄마 쑥의 그리움에서 시작하는 이야기입니다. 엄마는 떠난 아이들이 보고 싶어 슬퍼하지만, 한 아이 쑥은 가난한 집의 쑥국이 되어 허기를 채웠고, 다른 한 아이 쑥은 쑥뜸이 되어 할아버지의 아픈 다리를 낫게 하며 그 몸속에서 함께 살아가고 있었습니다. 두 아이 쑥은 각자 제 쓸모를 찾아, 다른 사람의 몸과 삶 속으로 들어가 이어졌습니다. 강아지똥이 민들레꽃으로 다시 피어났듯, 아기 쑥들도 사라진 것이 아니라 누군가를 살리는 자리에서 살아가고 있었습니다.</p></div>',
        '<div class="qa"><p class="q">윤기현, 《서울로 간 허수아비》 — 산하, 1990년 초판 · 2014년 개정판</p><p class="a">표제작의 주인공은 논일이 끝나 버려진 허수아비입니다. 서울로 가는 승용차에 탄 소년을 따라 도시로 갔지만, 부잣집 정원에서는 더럽다는 말만 듣고 쓰레기통으로 밀려납니다. 그를 주운 것은 가난한 돌이. 허수아비는 돌이네 집에서 저녁밥을 짓는 불쏘시개로 쓰이고, “마음 착한 돌이네를 도울 수 있어서 다행이다” 하고 사라집니다. 강아지똥이 민들레꽃을 피웠다면, 이 허수아비는 남의 저녁밥 한 그릇을 피웠습니다. 작가 스스로 이 작품을 “허수아비로 그려 본 뿌리뽑힌 농민의 삶”이라고 적었습니다. 사라지는 일이 늘 아름다운 것만은 아니라는 사실도, 이 책은 숨기지 않습니다. ※이 책에는 노래 〈개똥벌레〉의 원작 동화 「사랑의 빛」도 함께 실려 있습니다.</p></div>',
        '<p>세 권을 나란히 놓고 보면 같은 질문이 남습니다. 쓸모란 무엇이고, 사라진 뒤에 무엇이 남는가. 답을 정해 두지 않고 아이와 어른이 각자의 자리에서 말해 보기 좋은 질문입니다.</p>',
        '<p class="src">서지 확인 · <a href="https://product.kyobobook.co.kr/detail/S000001365196" target="_blank" rel="noopener noreferrer">교보문고 《강아지똥》 (권정생 글·정승각 그림, 길벗어린이, 1996년 초판)</a> · <a href="https://gilbutkid.co.kr/216993336/?idx=659" target="_blank" rel="noopener noreferrer">길벗어린이 《강아지똥》 소개</a></p>',
        '<p class="sign">— 발행인 최하진 (편집 정리 AI 지원)</p>'
      ].join('')
    },
    {
      id: 'stage-december-2026',
      card: 'assets/card-stage-december-2026.jpg',
      cat: 'event',
      catLabel: '행사',
      sample: false,
      title: '12월 남은 공연예술 행사 — 12월 13일부터 31일까지',
      dek: '크리스마스와 겨울방학을 앞두고 서울에서 실제로 열리는 공연 여덟 편을 골랐습니다. 값이 없는 구립 무대부터 연말 발레와 교향악까지, 아이와 어른이 함께 앉을 자리.',
      reporter: '정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수)',
      date: '2026-12-12',
      dateLabel: '2026. 12. 12.',
      readMin: 10,
      summary: [
        '12월 13일부터 31일까지 서울·수도권에서 실제로 관람할 수 있는 공연 여덟 편을 기관 공식 페이지로 확인해 정리했습니다.',
        '무료 공연(송파구립민속예술단)부터 15,000원 시민연극, 연말 발레와 교향악까지 값의 폭을 넓혔습니다.',
        '관람 연령이 만 4세부터 초등학생까지 달라, 아이와 간다면 연령과 12월 25일 공휴일 회차를 먼저 확인하세요.'
      ],
      photo: 'assets/photo-stage.jpg',
      figureHTML: stagePosterHeroHTML(),
      alt: '막이 오르기 전, 조명이 비치는 빈 콘서트홀 무대의 그랜드 피아노와 객석',
      caption: '막이 오르기 전의 무대. 12월의 남은 스무 날, 서울의 극장들이 이 자리를 채운다.',
      credit: '사진 · 시선마루 편집부 (이미지 생성)',
      body: stageArticleBody()
    },
    {
      id: 'stage-free-benefits',
      cat: 'info',
      catLabel: '정보',
      sample: false,
      title: '지갑 가볍게 즐기는 12월 — 값 없이 열리는 문, 값을 낮춘 자리',
      dek: '12월 14일부터 31일까지 서울에서 값을 내지 않고 앉을 수 있는 자리와, 값을 낮춰 들어가는 문을 모았습니다. 영화관이 1만 원이 되는 날, 밤 9시까지 열리는 박물관, 전석 무료 송년음악회까지. 기관 공식 안내로 확인한 것만 적었습니다.',
      reporter: '정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수)',
      date: '2026-12-14',
      dateLabel: '2026. 12. 14.',
      readMin: 8,
      summary: [
        '12월 30일(수)은 이 달의 마지막 수요일 — CGV·롯데시네마·메가박스가 17~21시 시작 회차를 성인 1만 원, 청소년 8천 원에 엽니다. 23일은 아닙니다.',
        '국립중앙박물관 상설전시와 서울시립미술관 전시는 값이 없고, 국립현대미술관 서울관은 수·토 저녁 6시부터 무료입니다.',
        '국립국악원·돈화문·남산국악당에 전석 무료 공연이, 각 구와 문화원에 전석 무료 송년음악회가 남아 있습니다. 무료라도 예약이 먼저 닫힙니다.'
      ],
      photo: 'assets/thumb-free-benefits.svg',
      ogImage: 'assets/og-free-benefits.jpg',
      alt: '12월 달력과 무료 관람권 두 장을 추상적으로 그린 그림 — 마지막 수요일 자리와 무료로 여는 날 자리가 표시되어 있다',
      caption: '값이 없는 자리는 대개 조용히 열리고 조용히 닫힌다. 12월의 남은 18일, 그 문 앞에 서 볼 수 있는 곳들을 모았다.',
      credit: '그림 · 시선마루 편집부',
      figureHTML: '<figure class="article__figure">' +
        '<img src="assets/thumb-free-benefits.svg" alt="12월 달력과 무료 관람권 두 장을 추상적으로 그린 그림 — 마지막 수요일 자리와 무료로 여는 날 자리가 표시되어 있다" width="1200" height="900">' +
        '<figcaption><span class="cap">값이 없는 자리는 대개 조용히 열리고 조용히 닫힌다. 12월의 남은 18일, 그 문 앞에 서 볼 수 있는 곳들을 모았다.</span> <span class="credit">그림 · 시선마루 편집부</span></figcaption>' +
        '</figure>',
      body: freeBenefitsArticleBody()
    },
    {
      id: 'stage-winter-musicals',
      card: 'assets/card-stage-winter-musicals.jpg',
      cat: 'event',
      catLabel: '행사',
      sample: false,
      title: '겨울방학 어린이·가족 뮤지컬 7선 — 아기상어부터 겨울왕국까지',
      dek: '12월 하순부터 3월 1일까지 서울에서 열리는 겨울방학 어린이·가족 뮤지컬 일곱 편을 공식 예매처로 확인했습니다. 12개월부터 들어갈 수 있는 이동형 참여 관람부터 2시간 15분짜리 〈겨울왕국〉까지, 아이 나이로 먼저 고르는 순서.',
      reporter: '정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수)',
      date: '2026-12-14',
      dateLabel: '2026. 12. 14.',
      updated: '2026-12-24',
      readMin: 11,
      summary: [
        '관람 연령이 12개월부터 8세까지 제각각이라, 좋은 공연보다 아이가 들어갈 수 있는 공연을 먼저 골라야 합니다. 연령대별 네 갈래와 일곱 편의 포스터를 한 지면에 모았습니다.',
        '이번 호 추천은 〈장수탕 선녀님〉. 1월 23~24일 이틀·하루 세 회뿐이고, 티켓은 12월 15일(화) 오전 11시 강동문화재단 선예매, 오후 2시 NOL 티켓 일반 예매로 열립니다.',
        '일곱 편 모두 기간·장소·연령·러닝타임·정가와 지금 확인되는 할인, 공식 예매처 링크를 함께 실었습니다. 〈나는 반딧불〉은 제11회 한국뮤지컬어워즈 ‘어린이가족뮤지컬상’ 노미네이트를 기념한 전 좌석 55% 할인(31,500원)과 원작 그림책 증정 이벤트를 함께 정리했습니다. 잔여석과 매진 여부는 적지 않았습니다.'
      ],
      photo: 'assets/posters/winter-musicals-plate.jpg',
      alt: '이번 겨울 어린이 무대의 양 끝 — 그림책에서 온 〈장수탕 선녀님〉 포스터와 한국 초연 〈겨울왕국〉 포스터를 나란히 놓은 지면',
      caption: '이번 겨울 어린이 무대의 양 끝. 그림책에서 온 〈장수탕 선녀님〉과 한국 초연 〈겨울왕국〉.',
      credit: '포스터 · 할리퀸크리에이션즈㈜ / 에스앤코(주)',
      figureHTML: winterPosterCollageHTML(),
      body: winterArticleBody()
    },
    {
      id: 'guide-subway-culture',
      cat: 'info',
      catLabel: '정보',
      sample: false,
      hideInFeed: true,   /* 1면 상설 코너(지하철 지도) 카드로만 노출 — 섹션 그리드 카드에서는 제외 */
      title: '지하철 1~9호선 타고 만나는 서울의 문화공간',
      dek: '노선마다 세 곳에서 네 곳, 모두 서른두 곳. 미술관과 박물관, 도서관과 공연장, 강 위의 섬까지 지하철 한 장으로 닿는 자리를 모았습니다. 모든 카드에 역과 출구, 도보 거리, 주소, 관람료, 휴관일을 함께 적었습니다.',
      reporter: '정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수)',
      date: '2026-12-14',
      dateLabel: '2026. 12. 14.',
      readMin: 9,
      summary: [
        '1호선부터 9호선까지 노선별 3~4곳, 모두 32곳의 문화공간을 역·출구·주소·관람료·휴관일과 함께 정리했습니다.',
        '관람료가 없는 곳이 서른 곳 가깝습니다. 국립중앙박물관·서울도서관·서울숲·탑골공원처럼 값 없이 하루를 보낼 수 있는 자리를 노선마다 고르게 넣었습니다.',
        '값과 문을 여는 날은 2026년 12월 13일 각 기관 공식 안내와 서울시 안내로 확인했습니다. 상설전시관 휴실·재개관처럼 12월 중 일정이 바뀌는 곳은 카드에 따로 적었습니다.'
      ],
      photo: 'assets/thumb-subway-culture.svg',
      ogImage: 'assets/og-subway-culture.png',
      alt: '9개 노선 색으로 그린 서울 지하철 노선도 — 노선마다 문화공간 역이 점으로 표시되어 있다',
      caption: '아홉 개의 색, 아홉 개의 길. 같은 서울이라도 어느 선을 타느냐에 따라 다른 동네가 열린다.',
      credit: '그림 · 시선마루 편집부',
      figureHTML: '<figure class="article__figure article__figure--subway">' +
        '<img src="assets/thumb-subway-culture.svg" alt="9개 노선 색으로 그린 서울 지하철 노선도 — 노선마다 문화공간 역이 점으로 표시되어 있다" width="1200" height="900">' +
        '<figcaption><span class="cap">아홉 개의 색, 아홉 개의 길. 같은 서울이라도 어느 선을 타느냐에 따라 다른 동네가 열린다.</span> <span class="credit">그림 · 시선마루 편집부</span></figcaption>' +
        '</figure>',
      body: subwayArticleBody()
    },
    {
      id: 'stage-winter-trains',
      card: 'assets/card-stage-winter-trains.jpg',
      cat: 'travel',
      catLabel: '여행',
      sample: false,
      title: '창밖의 겨울을 건너며 발끝부터 데우는 시간 — 족욕 기차여행 1박 2일',
      dek: '서해금빛열차 온돌마루에서 태백산눈축제 유황족욕, 가평 꽃차 족욕, 분천 산타마을까지. 2026년 12월 현재 실제 운행 시각과 예약 가능한 상품, 확인해야 할 점까지 한 지면에 정리했습니다.',
      reporter: '정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수)',
      date: '2026-12-14',
      dateLabel: '2026. 12. 14.',
      readMin: 9,
      summary: [
        '이번 겨울 발을 데우는 기차여행은 기차 안에서 머무는 여행(서해금빛열차 온돌마루 1박 2일)과 내려서 온천에 발을 담그는 여행(태백·가평)으로 나뉩니다.',
        '서해금빛열차 3호차 족욕카페는 2026년 12월 공식 객실정보에서 빠져 있어, 열차 안 족욕이 목적이라면 예매 전 1544-7788 확인이 필요합니다.',
        '태백산눈축제+가곡 유황족욕(2027.1.30, 129,000원)과 가평 베고니아새정원+족욕·꽃차(12.18·19, 64,000원)는 현재 예약이 열려 있습니다.'
      ],
      photo: 'assets/photo-winter-train.jpg',
      alt: '눈 덮인 겨울 들판이 보이는 기차 창가 온돌마루에 앉아 나무 족욕통에 발을 담근 여행자의 뒷모습',
      caption: '창밖은 겨울, 발끝은 봄. 기차를 타고 떠나는 겨울 여행은 아무것도 하지 않아도 풍경이 지나간다.',
      credit: '사진 · 시선마루 편집부 (이미지 생성)',
      figureHTML:
        '<figure class="article__figure">' +
        '<img src="assets/photo-winter-train.jpg" alt="눈 덮인 겨울 들판이 보이는 기차 창가 온돌마루에 앉아 나무 족욕통에 발을 담근 여행자의 뒷모습" width="1400" height="933">' +
        '<figcaption><span class="cap">창밖은 겨울, 발끝은 봄. 기차를 타고 떠나는 겨울 여행은 아무것도 하지 않아도 풍경이 지나간다.</span> <span class="credit">사진 · 시선마루 편집부 (이미지 생성)</span></figcaption>' +
        '</figure>',
      body:
        '<p>기차를 타고 겨울을 건너는 일에는 이상한 위로가 있습니다. 창밖은 계속 차갑고, 안은 조금씩 따뜻해집니다. 눈 덮인 논과 벌거벗은 나무가 유리창을 스쳐 가는 동안, 우리는 아무것도 하지 않아도 여행을 하고 있는 사람이 됩니다.</p>' +
        '<p>그 겨울 여행에 발끝 하나만 더 데우는 방법이 있다면 어떨까요. 이번 겨울, 시선마루는 <strong>족욕을 끼운 기차여행 네 가지</strong>를 골랐습니다. 용산에서, 서울역에서, 청량리에서 출발하는 기차들입니다. 한 코스는 1박 2일이고, 세 코스는 하루로 다녀올 수 있습니다. 준비물은 수건 한 장이면 충분합니다.</p>' +
        '<div class="table-wrap"><table><thead><tr><th>코스</th><th>족욕은 어디서</th><th>언제</th><th>값(1인)</th></tr></thead><tbody>' +
        '<tr><td data-label="코스"><strong>서해금빛열차</strong> (1박 2일)</td><td data-label="족욕">5호차 온돌마루 + 온양온천역 족욕체험장</td><td data-label="언제">목~월, 하루 1왕복</td><td data-label="값">용산→군산 일반실 21,600원 (온돌마루실 1실 4만 원 추가)</td></tr>' +
        '<tr><td data-label="코스"><strong>태백산눈축제 + 가곡 유황족욕</strong></td><td data-label="족욕">가곡유황온천 족욕 30분</td><td data-label="언제">2027. 1. 30.(토)</td><td data-label="값">129,000원 (식사 2회 포함)</td></tr>' +
        '<tr><td data-label="코스"><strong>가평 베고니아새정원 + 족욕·꽃차</strong></td><td data-label="족욕">가평 창업경제타운 족욕 1시간</td><td data-label="언제">2026. 12. 18.(금)·19.(토)</td><td data-label="값">64,000원 (식사 불포함)</td></tr>' +
        '<tr><td data-label="코스"><strong>분천 산타마을</strong> (동해산타·협곡열차)</td><td data-label="족욕">족욕 없음 (난로와 눈)</td><td data-label="언제">산타마을 12. 19.~27.</td><td data-label="값">구간 운임 (동해산타 정가 12,500원 안내)</td></tr>' +
        '</tbody></table></div>' +
        '<h3>1. 서해금빛열차 — 달리는 한옥의 온돌마루에서, 용산↔익산 1박 2일</h3>' +
        '<figure class="figure--inline"><img src="assets/photo-snowy-station.jpg" alt="눈 내리는 겨울 해질녘, 작은 간이역 승강장에 서서 들어오는 기차를 바라보는 여행자의 모습" width="1400" height="931"><figcaption><span class="cap">눈 내리는 작은 간이역의 해질녘. 기차를 기다리는 시간마저 겨울 여행의 한 장면이 됩니다.</span> <span class="credit">사진 · 시선마루 편집부 (이미지 생성)</span></figcaption></figure>' +
        '<p>서해금빛열차는 5호차가 온돌마루실(9실, 3~6인 이용)입니다. 신발을 벗고 오르는 마루에 실마다 온도조절장치가 달려 있어, 창밖 서해 들판을 보며 따뜻하게 갈 수 있습니다. 목·금·토·일·월 하루 한 번 왕복하며 하행(2551)은 용산 08:28 출발해 온양온천(09:56)·대천(11:04)·군산(11:37)·익산(11:55)에 닿고, 상행(2552)은 익산 15:57 출발해 온양온천(18:05)을 거쳐 용산에 19:28 돌아옵니다.</p>' +
        '<p>예전부터 이 열차가 유명했던 3호차 <strong>족욕카페</strong>는 2026년 12월 코레일 공식 객실정보에서 표기가 빠져(카페·이벤트 공간·포토존 안내) 있습니다. 열차 안 족욕이 목적이라면 예매 전 코레일 고객센터(1544-7788)에 그날 운영 여부를 먼저 확인하시기 바랍니다. 온양온천역에 내려 역 앞 족욕체험장이나 온천호텔에서 1박을 묵고, 이튿날 군산 근대문화거리까지 이어 가는 1박 2일 일정이 가장 무난합니다. 온돌마루실은 3인부터 예약할 수 있고, 주말은 일찍 매진되니 미리 잡는 편이 좋습니다.</p>' +
        '<h3>2. 태백산눈축제, 눈밭 끝의 유황족욕 — 2027년 1월 30일</h3>' +
        '<p>오전 7시 9분 서울역을 떠나(청량리·양평 정차) 태백산국립공원 일원의 눈축제를 걷고, 오후 3시 40분부터 가곡유황온천에서 유황족욕(30분)과 천연유황 비누 만들기(30분)를 함께 즐기는 하루 코스입니다. 중식 한정식과 돌아오는 열차 안 도시락까지 식사 2회가 포함돼 129,000원(상품코드 KQ08121174, 최소 20명 출발)이며, 코레일네트웍스 기차여행(korailtravel.com · 1544-7755)에서 예약할 수 있습니다.</p>' +
        '<h3>3. 가평, 가장 가까운 족욕 — 12월 18일과 19일</h3>' +
        '<p>아침 용산역(금 08:50 / 토 08:46)에서 ITX-청춘을 타고 한 시간 만에 가평에 닿아, 오전에는 베고니아새정원을 걷고 오후 1시 40분부터 가평 창업경제타운에서 꽃차를 마시며 1시간 동안 족욕을 즐깁니다. 오후 4시 무렵 용산에 돌아오는 가벼운 일정이라 저녁은 집에서 드실 수 있습니다. 1인 64,000원(식사 불포함, 상품코드 KQ03121489, 최소 20명 출발)입니다.</p>' +
        '<h3>4. 족욕 대신 눈을 담그는 여행 — 분천 산타마을</h3>' +
        '<figure class="figure--inline"><img src="assets/photo-santa-train.jpg" alt="파란 겨울 하늘 아래 커다란 크리스마스 트리가 서 있는 산타마을과 하얀 눈밭 위를 달리는 빨간 관광열차" width="1400" height="933"><figcaption><span class="cap">맑은 겨울 낮, 크리스마스 트리가 서 있는 산타마을 옆으로 하얀 눈 위를 달리는 관광열차.</span> <span class="credit">사진 · 시선마루 편집부 (이미지 생성)</span></figcaption></figure>' +
        '<p>강릉에서 바다를 끼고 백두대간으로 들어가는 동해산타열차(목~일)와, 영주~철암 협곡을 달리는 백두대간협곡열차(목~월, 열차 내 화장실 없음)를 타면 경북 봉화 분천 산타마을에 닿습니다. 산타마을 겨울 축제 기간은 2026년 12월 19일부터 27일까지입니다. 한편 제천 한방족욕(12.25·26 출발)은 현재 회차가 모두 마감되어 다음 편성을 기다려야 합니다.</p>' +
        '<p class="note">이 기사는 2026년 12월 14일 코레일·코레일네트웍스 기차여행·태백산눈축제·봉화축제관광재단의 공식 안내를 확인해 썼습니다. 운행 시각과 상품 구성, 출발 인원 조건은 바뀔 수 있으니 예약 전에 한 번 더 확인하시기 바랍니다.</p>' +
        '<p class="src">확인한 페이지 · <a href="https://www.korailtravel.com/web/goods_view/index.asp?page_nm=goods_day&amp;strApart=K&amp;strBpart=Q&amp;strCpart=08&amp;goodsNum=21174" target="_blank" rel="noopener noreferrer">코레일네트웍스 기차여행 「태백산눈축제+가곡 유황족욕」 (상품코드 KQ08121174)</a> · <a href="https://www.korailtravel.com/web/goods_view/index.asp?page_nm=goods_day&amp;strApart=K&amp;strBpart=Q&amp;strCpart=03&amp;goodsNum=21489" target="_blank" rel="noopener noreferrer">코레일네트웍스 기차여행 「가평 베고니아새정원+족욕·꽃차」 (상품코드 KQ03121489)</a> · <a href="https://www.korail.com/tour/touristIntor/tourBeltIntor/seohae" target="_blank" rel="noopener noreferrer">코레일 관광열차 안내 — 서해금빛열차</a> · <a href="https://www.korail.com/tour/touristIntor/tourBeltIntor/donghae" target="_blank" rel="noopener noreferrer">코레일 관광열차 안내 — 동해산타열차</a> · <a href="https://taebaeksnow.com/" target="_blank" rel="noopener noreferrer">제34회 태백산눈축제 공식 누리집</a> · <a href="https://bhftf.or.kr/bbs/content.php?co_id=bhf3_m1" target="_blank" rel="noopener noreferrer">봉화축제관광재단 축제 소개(분천 산타마을)</a></p>' +
        '<p class="sign">— 정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수)</p>'
    },
    {
      id: 'stage-kids-indoor',
      card: 'assets/card-stage-kids-indoor.jpg',
      cat: 'info',
      catLabel: '정보',
      sample: false,
      title: '추운 날, 아이 손 잡고 들어가기 좋은 방 — 서울 실내 체험관 다섯 곳',
      dek: '36개월부터 열 살까지의 서울상상나라에서, 취학 전만 받는 송파책박물관 북키움까지. 2026년 12월 현재 문을 연 다섯 곳의 나이 기준과 예약이 열리는 시각, 값과 휴관일을 기관 공식 안내로 확인해 정리했습니다.',
      reporter: '정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수)',
      date: '2026-12-14',
      dateLabel: '2026. 12. 14.',
      readMin: 10,
      summary: [
        '겨울에 아이와 갈 실내 체험관 다섯 곳 — 서울상상나라, 국립중앙박물관 어린이박물관, 국립어린이과학관, 서울공예박물관 어린이박물관, 송파책박물관 북키움입니다.',
        '값이 없는 곳이 셋, 어린이·성인 4,000원인 곳이 하나, 어른 2,000원·초등 1,000원인 곳이 하나입니다. 다섯 곳 모두 월요일에 닫습니다.',
        '나이를 세는 방식과 예약이 열리는 시각이 기관마다 달라, 아이의 나이와 방문 날짜를 먼저 정하는 것이 순서입니다.'
      ],
      photo: 'assets/photo-kids-indoor.jpg',
      alt: '겨울 오후의 밝은 창가, 나무 체험 탁자에 무릎을 꿇고 앉아 놀잇감을 만지고 있는 아이의 뒷모습',
      caption: '겨울 오후의 실내 체험관. 아이는 신발을 벗고 들어가 저 높이에서 세상을 만진다.',
      credit: '사진 · 시선마루 편집부 (이미지 생성)',
      figureHTML: kidsHeroHTML(),
      body: kidsIndoorArticleBody()
    }
  ];

  /* =========================================================
     첫 화면 — 히어로 캐러셀 · 섹션 블록
     ========================================================= */
  var HERO = [
    {
      id: 'stage-weekend-2026-12-26',
      href: '#/article/stage-weekend-2026-12-26',
      label: '한파 속, 불을 켜 둔 다섯 개의 방 — 12월 마지막 주말·연말 일정',
      kicker: '주말에 뭐하지? · 12.26~31',
      titleHTML: '한파 속,<br>불을 켜 둔 다섯 개의 방',
      dek: '12월 마지막 주말(26~27일) 서울의 실내 다섯 곳과 한 해의 마지막 나흘(28~31일)에 오르는 네 개의 무대. 일요일에 끝나는 한강플플과 리움, 연말 창극과 발레, 제야음악회까지 한 번에 정리했습니다.',
      by: '2026. 12. 26. · 시선마루 편집부',
      cta: '기사 읽기',
      img: 'assets/weekend-indoor-20261226-lead.jpg',
      alt: "눈이 얇게 내려앉은 한강변, 강을 따라 길게 굽은 유리 건물 안에 따뜻한 불이 켜지고 캔디케인과 작은 트리가 보이는 겨울 저녁의 수채화 일러스트",
      badge: '주말 · 연말',
      bg: '#f6efe6', ink: '#8a4a35'
    },

    {
      id: 'people-komabook-20261223',
      href: '#/article/people-komabook-20261223',
      label: '“자기 방식으로 책을 만나고, 자신의 목소리로 세상을 바꾸는 동네” — 책방 꼬마 KOMA',
      kicker: '인물 · 문화예술 현장을 지키는 사람들',
      titleHTML: '“자기 방식으로 책을 만나고,<br>자신의 목소리로 세상을 바꾸는 동네”',
      dek: '홍제동 골목 8평, 장애·비장애 어린이 자문위원 10명과 레고 브릭 경사로 ‘경꾸’로 문을 연 그림책방. 책방지기 나리와 토토를 서면으로 만났습니다.',
      by: '2026. 12. 23. · 시선마루 편집부',
      cta: '인터뷰 읽기',
      img: 'assets/interview-komabook-05.jpg',
      alt: '책방 꼬마 유리창 앞에 나란히 선 책방지기 나리와 토토',
      badge: '인물 · 책방 꼬마 KOMA',
      bg: '#f2f0e4', ink: '#4a5a2f'
    },

    {
      id: 'stage-weekend-2026-12-19',
      href: '#/article/stage-weekend-2026-12-19',
      label: '한 해를 닫는 다섯 개의 무대 — 이번 주말 서울 공연 5선',
      kicker: '행사 · 주말 공연 12.19~20',
      titleHTML: '한 해를 닫는<br>다섯 개의 무대',
      dek: '장엄 미사의 무게부터 50석 살롱 오페라까지, 이번 주말 서울에서 만나는 공연 다섯 편. 아이 손을 잡고 갈 국립발레단 〈호두까기인형〉을 한 편 더 붙였습니다.',
      by: '2026. 12. 17. · 시선마루 편집부',
      cta: '기사 읽기',
      img: 'assets/weekend-stage-lead.jpg',
      alt: '눈이 내린 겨울 저녁, 불이 켜진 공연장 유리 파사드로 사람들이 계단을 올라 들어가는 수채화 일러스트',
      badge: '주말 공연 · 12.19~20',
      bg: '#f6efe6', ink: '#8a4a35'
    },
    {
      id: 'stage-yearend-light-2026',
      href: '#/article/stage-yearend-light-2026',
      label: '한 해를 닫는 네 개의 빛 — 2026 연말 서울 빛 축제',
      kicker: '행사 · 연말 서울 빛 축제',
      titleHTML: '한 해를 닫는<br>네 개의 빛',
      dek: '광화문광장의 서울라이트 광화문, 청계천의 서울빛초롱축제, 광화문 마켓, 동대문 DDP의 서울라이트 DDP. 모두 무료, 예약도 없습니다. 끝나는 날은 12월 31일부터 1월 31일까지 저마다 다릅니다.',
      by: '2026. 12. 24. · 시선마루 편집부',
      cta: '특집 기사 읽기',
      img: 'assets/yearend-light-gwanghwamun.jpg',
      alt: '광화문 미디어파사드와 빛줄기가 밤하늘로 퍼진 2026 서울라이트 광화문 야경',
      badge: '12. 24 ~ 1. 31 · 무료',
      bg: '#eef4fb', ink: '#1d3d63'
    },
    {
      id: 'changgan',
      href: '#/article/changgan',
      label: '창간사 · 마루 끝에 앉아 처음 인사를 드립니다',
      kicker: '커버 스토리 · 창간사',
      titleHTML: '마루 끝에 앉아,<br>처음 인사를 드립니다',
      dek: '정보가 쏟아지는 시대, 시선마루는 그 많은 정보 속에서 빛나는 것을 골라 전하는 예술 큐레이터가 되려 합니다. 《문화통신》, 《말뚝이》로 걸어 온 세 번째 걸음 — 창작자와 관객이 같은 높이에 앉는 평평한 마루를 이번 겨울 엽니다.',
      by: '최하진 발행인 · 2026. 12. 14.',
      cta: '창간사 전문 읽기',
      img: 'assets/maru-kkachi-cover.jpg',
      alt: '한지 벽과 마루 앞에 앉아 붉은 노트를 펴 든 까치 캐릭터 마루까치 — 둥근 안경을 쓰고 정면을 바라본다',
      badge: '마루까치 커버',
      bg: '#fdf1ec', ink: '#b8432a'
    },
    {
      href: 'museum-map/',
      map: true,
      label: '서울 박물관 지도 — 열 곳을 한 장에',
      kicker: '상설 코너 · 서울 박물관 지도 10곳',
      titleHTML: '서울 박물관 열 곳을<br>한 장의 지도에 담았습니다',
      dek: '관람료와 휴관일, 가는 길과 사진까지 한눈에 보는 사진 지도. 로그인 없이 바로 열리고, 휴대폰에서도 같은 지도입니다.',
      by: '사진 핀 열 곳 · 관람료·휴관일·가는 길',
      cta: '지도 열기',
      img: 'museum-map/photos/01-nmk.jpg',
      alt: '국립중앙박물관 전경 — 넓은 광장과 건물',
      badge: '지도 · 10곳',
      bg: '#eef3fd', ink: '#2b5cb8'
    },
    {
      id: 'stage-winter-musicals',
      href: '#/article/stage-winter-musicals',
      label: '겨울방학 어린이·가족 뮤지컬 7선',
      kicker: '행사 · 겨울방학',
      titleHTML: '겨울방학, 아이와 볼 무대<br>어린이·가족 뮤지컬 7선',
      cta: '기사 읽기',
      img: 'assets/card-stage-winter-musicals.jpg',
      alt: '겨울방학 어린이·가족 뮤지컬 포스터 — 장수탕 선녀님과 겨울왕국',
      badge: '겨울방학',
      bg: '#f3f0ff', ink: '#5b46b8'
    }
  ];

  /* ---------------------------------------------------------
     7개 섹션 배치 — 2026-12-18 개편, 2026-12-26 영화·교육 섹션 추가
     공연·전시 / 영화 / 공간·체험 / 여행·일상 / 인물 / 교육 / 칼럼
     (특집 기사는 1면 상단 특집 배너로 따로 유지합니다)
     --------------------------------------------------------- */
  var SECTION_INFO = [
    { key: 'stage', label: '공연·전시', desc: '이번 주에 볼 무대와 전시' },
    { key: 'movie', label: '영화', desc: '겨울방학에 아이와 앉아 볼 영화 — 특집 열 편과 영화 칼럼' },
    { key: 'space', label: '공간·체험', desc: '머물고 만져 보는 곳 — 체험관·문화공간' },
    { key: 'travel', label: '여행·일상', desc: '기차 타고 떠나는 겨울 여행 — 창밖의 풍경을 따라' },
    { key: 'people', label: '인물', desc: '문화예술 현장을 지키는 사람들' },
    { key: 'education', label: '교육', desc: '아이와 함께 자라는 시간 — 독서·글쓰기·추천도서' },
    { key: 'column', label: '칼럼', desc: '발행인의 시선 — 창간사와 책 이야기' }
  ];

  var SECTION_OF = {
    'movie-winter-10-20261226': 'movie',
    'movie-incendies-20261226': 'movie',
    'stage-weekend-2026-12-26': 'stage',
    'place-hidden-adults-20261224': 'space',
    'place-hidden-kids-20261224': 'space',
    'people-anhuijeong-20261218': 'people',
    'stage-weekend-2026-12-19': 'stage',
    'stage-yearend-light-2026': 'stage',
    'people-komabook-20261223': 'people',
    'stage-december-2026': 'stage',
    'stage-winter-musicals': 'stage',
    'stage-free-benefits': 'stage',
    'stage-kids-indoor': 'space',
    'guide-subway-culture': 'space',
    'stage-winter-trains': 'travel',
    'changgan': 'column',
    'stage-kid-with-bike': 'movie',
    'column-ai-reading': 'education',
    'column-doggy-poop': 'column',
    'column-kids-books-20261226': 'education'
  };

  ARTICLES.forEach(function (a) {
    var sec = SECTION_OF[a.id] || 'stage';
    a.sec = sec;
    a.cat = sec;            /* 탭·필터·주소·배지가 모두 섹션을 씁니다 */
    a.catLabel = CAT_LABEL[sec];
  });

  function sectionCards(key) {
    return ARTICLES.filter(function (a) { return a.sec === key; });
  }

  /* 1면 섹션 그리드 카드 — 상설 코너로 따로 소개하는 기사(hideInFeed)는 뺍니다.
     (지면 목차·검색·목록·상설 코너 링크에는 그대로 남습니다) */
  function feedCards(key) {
    return sectionCards(key).filter(function (a) { return !a.hideInFeed; });
  }

  /* 인물 섹션 — 첫 인터뷰가 들어올 자리 */
  var PEOPLE_SOON = {
    kicker: '이번 호 인물',
    title: '레드클래식 안희정 대표 — 〈화이트 라이 크리스마스〉를 만든 사람',
    desc: '매주 문화예술인 한 분을 만나 작업과 관객, 다음 계획을 묻습니다. 첫 인터뷰 원고를 준비하고 있습니다. 발행되면 이 자리에 그대로 올라갑니다.',
    meta: '인터뷰 · 시선마루 편집부 · 2026. 12. 18. 발행 예정'
  };

  function soonHTML() {
    return '<div class="soon">' +
      '<p class="soon__kicker">' + PEOPLE_SOON.kicker + '</p>' +
      '<h3 class="soon__title">' + PEOPLE_SOON.title + '</h3>' +
      '<p class="soon__desc">' + PEOPLE_SOON.desc + '</p>' +
      '<p class="soon__meta">' + PEOPLE_SOON.meta + '</p>' +
      '</div>';
  }

  function byId(id) {
    return ARTICLES.filter(function (a) { return a.id === id; })[0] || null;
  }

  /* 인물 인터뷰 연재 코너 이름 — 2026-12-24 개편: 「문화예술 현장을 지키는 사람들」 */
  var PEOPLE_CORNER = '문화예술 현장을 지키는 사람들';
  function cornerOf(a) {
    if (a.corner) return a.corner;
    return a.cat === 'people' ? PEOPLE_CORNER : '';
  }

  /* 목록·카드 제목 — 인물 기사는 앞에 ‘인물 — ’을 붙여 시리즈임을 드러냅니다 */
  function listTitle(a) {
    return (a.cat === 'people' ? '인물 — ' : '') + a.title;
  }

  /* 배지 — 칼럼은 세부 분야까지 함께 (칼럼 · 영화) */
  function badgeText(a) {
    var sub = a.subtag || '';
    return a.catLabel + (sub ? ' · ' + sub : '') + (a.sample ? ' · 샘플' : '');
  }

  /* 카드에 짧게 쓰는 필자 이름 — '정리 · 시선마루 편집부 (AI …)' → '시선마루 편집부' */
  function shortBy(a) {
    var t = String(a.reporter || '')
      .replace(/\([^)]*\)/g, ' ')
      .replace(/^[^·]{1,12}·\s*/, '')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/ 발행인$/, '');
    return t || '시선마루 편집부';
  }

  /* ---------------------------------------------------------
     DOM
     --------------------------------------------------------- */
  var homeView = document.getElementById('homeView');
  var listView = document.getElementById('listView');
  var sectionsView = document.getElementById('sectionsView');
  var sectionsIndex = document.getElementById('sectionsIndex');
  var tocBlock = document.getElementById('tocBlock');
  var grid = document.getElementById('articleGrid');
  var stageList = document.getElementById('stageList');
  var heroStage = document.getElementById('heroStage');
  var heroDots = document.getElementById('heroDots');
  var heroPrev = document.getElementById('heroPrev');
  var heroNext = document.getElementById('heroNext');
  var heroStatus = document.getElementById('heroStatus');
  var statusEl = document.getElementById('filterStatus');
  var emptyEl = document.getElementById('emptyState');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var reader = document.getElementById('reader');
  var readerScroll = document.getElementById('readerScroll');
  var readerBody = document.getElementById('readerBody');
  var readerFoot = document.getElementById('readerFoot');
  var readerCat = document.getElementById('readerCat');
  var searchForm = document.getElementById('searchForm');
  var searchInput = document.getElementById('searchInput');
  var searchClear = document.getElementById('searchClear');
  var latestTitle = document.getElementById('latestTitle');
  var readerProgress = document.getElementById('readerProgress');
  var readerClose = document.getElementById('readerClose');
  var copyBtn = document.getElementById('copyLink');
  var copyBtnText = document.getElementById('copyLinkText');
  var toast = document.getElementById('toast');
  var fontBtns = Array.prototype.slice.call(document.querySelectorAll('[data-font-btn]'));
  var applyDialog = document.getElementById('applyDialog');
  var baseTitle = document.title;

  /* 상설 지도로 가는 길 — 웹에서는 museum-map/ 으로, 파일로 바로 열었을 때(file://)는
     폴더 주소가 빈 화면이 되므로 index.html까지 붙입니다. */
  function mapHref(path) {
    return location.protocol === 'file:' ? path + 'index.html' : path;
  }

  Array.prototype.forEach.call(
    document.querySelectorAll('a.mapnav__link, a.maplist__link'),
    function (a) {
      var h = a.getAttribute('href');
      if (h && h.charAt(h.length - 1) === '/') a.setAttribute('href', mapHref(h));
    }
  );

  var state = { filter: 'all', query: '', current: null, sections: false };
  var openedFromPage = false;
  var lastTrackedArticle = null;
  var landedOnArticle = false;

  /* ---------------------------------------------------------
     글자 크기 — 기사 읽기 화면에서만, 선택은 브라우저에 기억
     --------------------------------------------------------- */
  var FONT_KEY = 'siseonmaru-font';
  var FONT_LEVELS = ['normal', 'large', 'xlarge'];

  function setFont(level, save) {
    if (FONT_LEVELS.indexOf(level) < 0) level = 'normal';
    reader.setAttribute('data-font', level);
    fontBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-font-btn') === level ? 'true' : 'false');
    });
    if (save) {
      try { localStorage.setItem(FONT_KEY, level); } catch (err) { /* 저장 못 해도 이번에는 적용 */ }
    }
  }

  var savedFont = 'normal';
  try { savedFont = localStorage.getItem(FONT_KEY) || 'normal'; } catch (err) {}
  setFont(savedFont, false);

  fontBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      setFont(b.getAttribute('data-font-btn'), true);
    });
  });

  /* ---------------------------------------------------------
     기사 링크 복사 — 카톡방·SNS에 바로 붙여 넣을 수 있게
     --------------------------------------------------------- */
  var toastTimer = null;
  var copyTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-on'); }, 2800);
  }

  /* 사이트 주소 — 미리보기(OG) 카드가 붙는 기사별 공유 주소를 만드는 기준 */
  var SHARE_ORIGIN = 'https://siseonmaru.com';

  /*
    기사 공유 주소: https://siseonmaru.com/article/<id>/
    - 카톡·SNS에 붙이면 그 기사의 제목·부제·사진이 미리보기로 뜨는 정적 페이지입니다.
      (article/<id>/index.html — scripts/generate-article-share-pages.py 가 ARTICLES 로 만듭니다)
    - 시선마루 도메인으로 열려 있으면 언제나 siseonmaru.com 기준,
      github.io 미리보기나 file:// 로 열었을 때는 지금 주소 기준으로 만듭니다.
  */
  function shareBase() {
    if (/(^|\.)siseonmaru\.com$/.test(location.hostname)) return SHARE_ORIGIN + '/';
    var here = location.href.split('#')[0].split('?')[0];
    return here.replace(/[^\/]*$/, '');
  }

  function articleURL(id) {
    return shareBase() + 'article/' + id + '/';
  }

  /* file:// 처럼 클립보드 API를 쓸 수 없는 곳을 위한 예비 방법 */
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-1000px;left:0;opacity:0;';
    reader.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    reader.removeChild(ta);
    return ok;
  }

  /* 기사 하단 퍼가기 버튼 — 기사를 열 때마다 새로 그려지므로 열려 있는 버튼을 찾아서 씁니다 */
  function shareBtnOf(kind) {
    return readerBody ? readerBody.querySelector('[data-share="' + kind + '"]') : null;
  }

  function shareLabelOf(btn) {
    return btn ? btn.querySelector('[data-share-label]') : null;
  }

  /* 위 툴바의 '링크 복사'와 기사 본문 아래의 '링크 복사'가 함께 '복사했어요'로 바뀝니다 */
  function copyBtns() {
    var pairs = [];
    if (copyBtn) pairs.push([copyBtn, copyBtnText]);
    var bottom = shareBtnOf('copy');
    if (bottom) pairs.push([bottom, shareLabelOf(bottom)]);
    return pairs;
  }

  function setCopyDone(done) {
    copyBtns().forEach(function (pair) {
      pair[0].classList.toggle('is-done', !!done);
      if (pair[1]) pair[1].textContent = done ? '복사했어요' : '링크 복사';
    });
  }

  function resetCopyBtn() {
    setCopyDone(false);
  }

  function copyTextWithFeedback(url) {
    function done(ok) {
      if (ok) {
        showToast('기사 링크를 복사했어요. 카톡이나 메시지에 붙여 넣으세요.');
        setCopyDone(true);
        clearTimeout(copyTimer);
        copyTimer = setTimeout(resetCopyBtn, 2400);
      } else {
        showToast('링크를 자동으로 복사하지 못했어요. 주소창의 주소를 복사해 주세요.');
      }
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(function () { done(true); }, function () { done(legacyCopy(url)); });
    } else {
      done(legacyCopy(url));
    }
  }

  function copyArticleLink() {
    if (!state.current) return;
    copyTextWithFeedback(articleURL(state.current));
  }

  if (copyBtn) copyBtn.addEventListener('click', copyArticleLink);

  /* ---------------------------------------------------------
     기사 하단 퍼가기 — 다 읽은 자리에서 공유하기 · 링크 복사
     --------------------------------------------------------- */
  function shareHTML(a) {
    var url = articleURL(a.id);
    return [
      '<aside class="sharebar" aria-label="이 기사 퍼가기">',
      '<div class="sharebar__text">',
      '<p class="sharebar__kicker">퍼가기</p>',
      '<p class="sharebar__title">이 기사를 다른 분에게도 전해 주세요</p>',
      '<p class="sharebar__desc">카카오톡·메신저로 보내거나, 아래 기사 주소를 복사해 붙여 넣으세요.</p>',
      '</div>',
      '<div class="sharebar__actions">',
      '<button class="sharebtn sharebtn--primary" type="button" data-share="native">',
      '<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 10.5V2m0 0L4.8 5.2M8 2l3.2 3.2M2.5 9.5v3a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-3" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      '<span data-share-label>공유하기</span>',
      '</button>',
      '<button class="sharebtn" type="button" data-share="copy">',
      '<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M6.5 9.5a3 3 0 0 0 4.2 0l2.3-2.3a3 3 0 0 0-4.2-4.2l-1 1M9.5 6.5a3 3 0 0 0-4.2 0L3 8.8a3 3 0 0 0 4.2 4.2l1-1" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>',
      '<span data-share-label>링크 복사</span>',
      '</button>',
      '</div>',
      '<p class="sharebar__url">기사 주소 <code>', escapeHTML(url), '</code></p>',
      '</aside>'
    ].join('');
  }

  function shareArticle() {
    if (!state.current) return;
    var a = byId(state.current);
    var url = articleURL(state.current);

    /* 모바일 브라우저의 네이티브 공유 창 — 제목·부제·기사 공유 주소를 넘깁니다 */
    if (typeof navigator.share === 'function') {
      var data = { title: ((a && a.title) ? a.title : document.title) + ' · 시선마루', url: url };
      var text = a ? stripTags(a.dek || '').replace(/\s+/g, ' ').trim() : '';
      if (text) data.text = text;
      try {
        navigator.share(data).then(function () {}, function (err) {
          /* 공유 창을 그냥 닫았을 때는 아무것도 하지 않습니다 */
          if (err && (err.name === 'AbortError' || err.code === 20)) return;
          copyTextWithFeedback(url);   /* 공유 창을 못 열면 링크 복사로 */
        });
      } catch (err) {
        copyTextWithFeedback(url);
      }
      return;
    }

    /* 데스크톱처럼 공유 창이 없는 브라우저 — 링크를 복사하고 토스트로 안내 */
    copyTextWithFeedback(url);
  }

  /* ---------------------------------------------------------
     목록 그리기
     --------------------------------------------------------- */
  function catBadgeHTML(a) {
    return '<span class="cat cat--' + a.cat + '">' + badgeText(a) + '</span>';
  }

  /* ---------------------------------------------------------
     검색 — 제목·부제·본문·카테고리·소개 문장을 한꺼번에 훑습니다
     --------------------------------------------------------- */
  var SEARCH_DEBOUNCE = 120;

  function stripTags(html) {
    return String(html || '').replace(/<[^>]*>/g, ' ');
  }

  /* 기사 하나에서 검색에 쓸 글을 미리 한 덩어리로 모아 둡니다. */
  function searchIndex(a) {
    if (a._idx) return a._idx;
    var parts = [listTitle(a), a.dek, a.catLabel, a.alt, a.caption];
    if (a.summary) parts = parts.concat(a.summary);
    parts.push(stripTags(a.body));
    a._idx = parts.join(' ').replace(/\s+/g, ' ').toLowerCase();
    return a._idx;
  }

  function normalizeQuery(q) {
    return String(q || '').replace(/^\s+|\s+$/g, '').toLowerCase();
  }

  /* 검색어를 낱말 단위로 나눠 모두 들어 있는 기사만 남깁니다 (띄어쓰기 = 그리고). */
  function matchArticle(a, terms) {
    var hay = searchIndex(a);
    for (var i = 0; i < terms.length; i++) {
      if (hay.indexOf(terms[i]) < 0) return false;
    }
    return true;
  }

  function escapeRe(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function escapeHTML(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* 결과 카드에서 검색어를 형광 표시 — 처음 나오는 한 곳만 */
  function markHTML(text, terms) {
    if (!terms || !terms.length || !text) return text;
    var lower = text.toLowerCase();
    var hitAt = -1, hitLen = 0;
    for (var i = 0; i < terms.length; i++) {
      var at = lower.indexOf(terms[i]);
      if (at >= 0 && (hitAt < 0 || at < hitAt)) { hitAt = at; hitLen = terms[i].length; }
    }
    if (hitAt < 0) return text;
    return escapeHTML(text.slice(0, hitAt)) + '<mark class="hit">' +
      escapeHTML(text.substr(hitAt, hitLen)) + '</mark>' +
      escapeHTML(text.slice(hitAt + hitLen));
  }

  /* 리드 기사에는 '한눈에 보기'의 앞 두 줄을 함께 걸어 지면을 채웁니다. */
  /* 탭 옆 편수 — 기사 데이터에서 바로 세어 늘 정확하게 */
  function renderCounts() {
    var counts = { all: ARTICLES.length };
    CAT_ORDER.forEach(function (c) { counts[c] = 0; });
    ARTICLES.forEach(function (a) {
      if (counts[a.cat] === undefined) counts[a.cat] = 0;
      counts[a.cat] += 1;
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-count]'), function (el) {
      var c = el.getAttribute('data-count');
      el.textContent = String(counts[c] || 0);
    });
  }

  /* ---------------------------------------------------------
     카드 — 사진 + 배지 + 제목 + 두 줄 요약 + 날짜/작성자
     --------------------------------------------------------- */
  function cardHTML(a, opts) {
    opts = opts || {};
    var terms = opts.terms || [];
    var media = a.card || a.photo || '';
    var flat = /\.svg$/.test(media) ? ' card__media--flat' : '';
    return '<article class="card' + (opts.wide ? ' card--wide' : '') + ' reveal">' +
      '<a class="card__link" href="#/article/' + a.id + '">' +
      '<figure class="card__media' + flat + '">' +
      '<img src="' + media + '" alt="' + a.alt + '" width="720" height="540" loading="lazy" decoding="async">' +
      '</figure>' +
      '<p class="card__cat card__cat--' + a.cat + '">' + badgeText(a) + '</p>' +
      '<h3 class="card__title">' + markHTML(listTitle(a), terms) + '</h3>' +
      '<p class="card__dek">' + markHTML(a.dek, terms) + '</p>' +
      '<p class="card__meta"><span class="card__date">' + a.dateLabel + '</span>' +
      '<span class="card__author">' + shortBy(a) + '</span></p>' +
      '</a></article>';
  }

  /* 큰 대표 카드 — 사진 아래 굵은 제목과 요약, 한눈에 보기 두 줄 */
  function featHTML(a, terms) {
    return '<article class="feat reveal">' +
      '<a class="feat__link" href="#/article/' + a.id + '">' +
      '<figure class="feat__media">' +
      '<img src="' + (a.card || a.photo) + '" alt="' + a.alt + '" width="900" height="675">' +
      (a.isCover ? '<span class="feat__badge">표지 기사</span>' : '') +
      '</figure>' +
      '<p class="feat__cat">' + badgeText(a) + '</p>' +
      '<h3 class="feat__title">' + markHTML(listTitle(a), terms) + '</h3>' +
      '<p class="feat__dek">' + markHTML(a.dek, terms) + '</p>' +
      (a.summary && a.summary.length
        ? '<ul class="feat__points">' + a.summary.slice(0, 2).map(function (t) {
            return '<li>' + t + '</li>';
          }).join('') + '</ul>'
        : '') +
      '<p class="feat__meta"><span>' + a.dateLabel + '</span><span aria-hidden="true">·</span>' +
      '<span>' + shortBy(a) + '</span><span aria-hidden="true">·</span><span>' + a.readMin + '분</span></p>' +
      '</a></article>';
  }

  /* ---------------------------------------------------------
     첫 섹션 — 서울 문화 지도 두 장 + 무료·할인 특집
     --------------------------------------------------------- */
  var SPOTS = [
    {
      type: 'map',
      href: 'museum-map/',
      kicker: '상설 코너 · 서울 산책',
      title: '서울 박물관 지도',
      badge: '10곳',
      desc: '사진 핀 열 곳 — 관람료와 휴관일, 가는 길까지 한 장에 담았습니다.',
      meta: '서울 10곳 · 사진 · 관람료 · 휴관일',
      img: 'museum-map/photos/01-nmk.jpg',
      alt: '국립중앙박물관 전경 — 넓은 광장과 건물',
      cta: '지도 열기'
    },
    {
      type: 'map',
      href: 'subway-map/',
      kicker: '상설 코너 · 지하철',
      title: '서울 지하철 1~9호선 문화공간 지도',
      badge: '1~9호선',
      desc: '노선별 32곳 — 역과 출구, 도보 거리로 찾는 서울 문화공간.',
      meta: '노선별 32곳 · 역 · 출구 · 도보 거리',
      img: 'assets/thumb-subway-culture.svg',
      alt: '아홉 개 노선 색으로 그린 서울 지하철 노선도 — 노선마다 문화공간 역이 점으로 표시되어 있다',
      cta: '지도 열기',
      article: 'guide-subway-culture'
    },
    { type: 'article', id: 'stage-free-benefits', badge: '12월 한정' }
  ];

  function spotHTML(s) {
    if (s.type === 'article') {
      var a = byId(s.id);
      if (!a) return '';
      var media = a.card || a.photo || '';
      var flat = /\.svg$/.test(media) ? ' spot__media--flat' : '';
      return '<article class="spot reveal">' +
        '<figure class="spot__media' + flat + '">' +
        '<img src="' + media + '" alt="' + a.alt + '" width="720" height="540" loading="lazy" decoding="async">' +
        '<span class="spot__badge">' + s.badge + '</span></figure>' +
        '<p class="spot__kicker">' + badgeText(a) + '</p>' +
        '<h3 class="spot__title"><a href="#/article/' + a.id + '">' + a.title + '</a></h3>' +
        '<p class="spot__desc">' + a.dek + '</p>' +
        '<p class="spot__meta">' + a.dateLabel + ' · ' + shortBy(a) + ' · ' + a.readMin + '분</p>' +
        '<div class="spot__ctas"><a class="spot__cta" href="#/article/' + a.id + '">기사 읽기 <span aria-hidden="true">→</span></a></div>' +
        '</article>';
    }
    var href = s.map === false ? s.href : mapHref(s.href);
    var flatMap = /\.svg$/.test(s.img) ? ' spot__media--flat' : '';
    return '<article class="spot reveal">' +
      '<figure class="spot__media' + flatMap + '">' +
      '<img src="' + s.img + '" alt="' + s.alt + '" width="720" height="540" loading="lazy" decoding="async">' +
      '<span class="spot__badge">' + s.badge + '</span></figure>' +
      '<p class="spot__kicker">' + s.kicker + '</p>' +
      '<h3 class="spot__title"><a href="' + href + '">' + s.title + '</a></h3>' +
      '<p class="spot__desc">' + s.desc + '</p>' +
      (s.meta ? '<p class="spot__meta">' + s.meta + '</p>' : '') +
      '<div class="spot__ctas">' +
      '<a class="spot__cta" href="' + href + '">' + s.cta + ' <span aria-hidden="true">↗</span></a>' +
      (s.article ? '<a class="spot__cta spot__cta--ghost" href="#/article/' + s.article + '">기사로 보기</a>' : '') +
      '</div></article>';
  }

  /* 여행 특집 — 큰 사진과 긴 요약의 와이드 카드 */
  function wideHTML(a) {
    return '<article class="wide reveal">' +
      '<a class="wide__link" href="#/article/' + a.id + '">' +
      '<figure class="wide__media"><img src="' + (a.card || a.photo) + '" alt="' + a.alt +
      '" width="720" height="540" loading="lazy" decoding="async"></figure>' +
      '<p class="card__cat card__cat--' + a.cat + '">' + badgeText(a) + '</p>' +
      '<h3 class="wide__title">' + a.title + '</h3>' +
      '<p class="wide__dek">' + a.dek + '</p>' +
      '<p class="card__meta"><span class="card__date">' + a.dateLabel + '</span>' +
      '<span class="card__author">' + shortBy(a) + ' · ' + a.readMin + '분</span></p>' +
      '</a></article>';
  }

  /* 지면을 다 본 자리의 안내 타일 */
  function moreTile(items) {
    return '<div class="moretile">' + items.map(function (it) {
      return '<a class="moretile__link" href="#/category/' + it.cat + '">' +
        '<span class="moretile__label">' + CAT_LABEL[it.cat] + ' 전체</span>' +
        '<span class="moretile__title">' + it.n + '편 모두 보기 <span class="moretile__arrow" aria-hidden="true">→</span></span>' +
        '</a>';
    }).join('') + '</div>';
  }

  function cardsOf(cat) {
    return ARTICLES.filter(function (a) { return a.cat === cat; });
  }

  /* ---------------------------------------------------------
     첫 화면 섹션 블록 — 칼럼 / 행사 / 여행·정보
     --------------------------------------------------------- */
  /* ---------------------------------------------------------
     1면 특집 띠 — 2026 연말 서울 빛 축제 (문화지도·무료혜택 바로 아래)
     --------------------------------------------------------- */
  function renderSpecial() {
    var el = document.getElementById('specialBlock');
    if (!el) return;
    var a = byId('stage-yearend-light-2026');
    if (!a) return;
    var href = '#/article/' + a.id;
    el.innerHTML =
      '<article class="special reveal">' +
        '<div class="special__text">' +
          '<p class="special__kicker">이번 호 특집 <span aria-hidden="true">·</span> 2026 연말 서울 빛 축제</p>' +
          '<h2 class="special__title"><a href="' + href + '">한 해를 닫는 네 개의 빛</a></h2>' +
          '<p class="special__dek">광화문광장의 서울라이트 광화문과 광화문 마켓, 청계천의 서울빛초롱축제, 동대문 DDP의 서울라이트 DDP. 서울 도심 네 곳이 12월 24일 크리스마스 이브에 함께 불을 켭니다. 모두 무료, 예약도 없습니다.</p>' +
          '<p class="special__meta">2026. 12. 24. ~ 2027. 1. 31. · 광화문 · 청계천 · DDP · 네 곳 모두 무료</p>' +
          '<div class="special__actions">' +
            '<a class="special__cta" href="' + href + '">특집 기사 읽기 <span aria-hidden="true">→</span></a>' +
            '<span class="special__tag">네 곳 모두 무료</span>' +
          '</div>' +
        '</div>' +
        '<figure class="special__fig">' +
          '<a href="' + href + '"><img src="assets/yearend-light-gwanghwamun.jpg" alt="광화문 미디어파사드와 빛줄기가 밤하늘로 퍼진 2026 서울라이트 광화문 야경" width="1200" height="675" loading="lazy" decoding="async"></a>' +
          '<figcaption>사진, 서울시 제공</figcaption>' +
        '</figure>' +
      '</article>';
  }

  /* ---------------------------------------------------------
     1면 지면 목차 — 이번 호 전체 기사를 섹션별로 훑고 바로 이동
     --------------------------------------------------------- */
  function tocHTML() {
    var total = ARTICLES.length;
    var cols = SECTION_INFO.map(function (s) {
      var list = sectionCards(s.key);
      var items;
      if (list.length) {
        items = list.map(function (a, i) {
          return '<li><a class="toc__link" href="#/article/' + a.id + '">' +
            '<span class="toc__n">' + (i + 1) + '</span>' +
            '<span class="toc__t">' + listTitle(a) +
            (a.subtag ? ' <span class="toc__sub">' + a.subtag + '</span>' : '') +
            '</span></a></li>';
        }).join('');
      } else {
        items = '<li class="toc__soon"><span class="toc__n">1</span>' +
          '<span class="toc__t">레드클래식 안희정 대표 인터뷰 <span class="toc__badge">준비 중</span></span></li>';
      }
      return '<div class="toc__col toc__col--' + s.key + '">' +
        '<p class="toc__head"><a href="#/category/' + s.key + '">' + s.label +
        '<span class="toc__count">' + (list.length ? list.length + '편' : '준비 중') + '</span></a></p>' +
        '<ul class="toc__list">' + items + '</ul></div>';
    }).join('');

    return '<div class="tocblock">' +
      '<div class="tocblock__head">' +
        '<p class="tocblock__kicker">이번 호 한눈에</p>' +
        '<h2 class="tocblock__title" id="tocTitle">지면 목차</h2>' +
        '<p class="tocblock__sub">' + SECTION_INFO.length + '개 섹션 ' + total + '편 — 제목을 누르면 그 기사로 바로 갑니다.</p>' +
        '<a class="tocblock__all" href="#/sections">섹션별 전체 목록 <span aria-hidden="true">→</span></a>' +
      '</div>' +
      '<div class="toc">' + cols + '</div>' +
      '<p class="tocblock__foot">특집은 1면 위 특집 배너에 따로 모았습니다. ' +
        '<a href="#/article/stage-yearend-light-2026">이번 호 특집 — 한 해를 닫는 네 개의 빛, 2026 연말 서울 빛 축제</a></p>' +
      '</div>';
  }

  /* 섹션 블록 — 목차의 숫자와 같은 차례(latest 먼저)로 깔립니다 */
  function renderSectionBlocks() {
    SECTION_INFO.forEach(function (s) {
      var el = document.getElementById('sec-' + s.key);
      if (!el) return;
      var list = feedCards(s.key);
      if (!list.length) { el.innerHTML = soonHTML(); return; }
      /* 인물 — 창간 기념 연재 「문화예술 현장을 지키는 사람들」: 두 기사를 나란히 */
      if (s.key === 'people' && list.length > 1) {
        el.innerHTML = '<div class="peopleseries">' +
          '<p class="peopleseries__head"><span class="peopleseries__label">창간 기념 인터뷰</span><span class="peopleseries__name">문화예술 현장을 지키는 사람들</span></p>' +
          '<div class="peopleseries__grid">' +
            list.map(function (a) { return cardHTML(a, { wide: true }); }).join('') +
          '</div></div>';
        return;
      }
      var feat = list[0];
      var rest = list.slice(1);
      var mini = rest.map(function (a) { return cardHTML(a, {}); }).join('');
      el.innerHTML = '<div class="layout-column">' + featHTML(feat, []) +
        '<div class="minigrid">' + mini + '</div></div>';
    });
  }

  /* ---------------------------------------------------------
     섹션별 전체 기사 목록 — 상단 내비의 「섹션 전체 목록」
     --------------------------------------------------------- */
  function sectionsIndexHTML() {
    return SECTION_INFO.map(function (s) {
      var list = sectionCards(s.key);
      var rows = list.length
        ? list.map(function (a, i) {
            return '<li class="secindex__item"><a class="secindex__link" href="#/article/' + a.id + '">' +
              '<span class="secindex__n">' + (i + 1) + '</span>' +
              '<span class="secindex__body">' +
                '<span class="secindex__title">' + listTitle(a) + '</span>' +
                '<span class="secindex__dek">' + a.dek + '</span>' +
              '</span>' +
              '<span class="secindex__meta">' +
                (a.subtag ? '<span class="secindex__sub">' + a.subtag + '</span>' : '') +
                '<span>' + a.dateLabel + '</span>' +
                '<span>' + a.readMin + '분</span>' +
              '</span></a></li>';
          }).join('')
        : '<li class="secindex__soon"><strong>' + PEOPLE_SOON.title + '</strong><span>' + PEOPLE_SOON.desc + '</span></li>';
      return '<section class="secindex__sec" id="secindex-' + s.key + '" aria-labelledby="secindex-' + s.key + '-t">' +
        '<header class="secindex__head">' +
          '<h2 class="secindex__name" id="secindex-' + s.key + '-t">' + s.label + '</h2>' +
          '<p class="secindex__desc">' + s.desc + '</p>' +
          '<span class="secindex__count">' + (list.length ? list.length + '편' : '0편 · 준비 중') + '</span>' +
        '</header>' +
        '<ol class="secindex__list">' + rows + '</ol></section>';
    }).join('');
  }

  function showSectionsIndex() {
    state.sections = true;
    state.filter = 'all';
    if (state.query) resetSearchInput();
    if (sectionsIndex) sectionsIndex.innerHTML = sectionsIndexHTML();
    if (homeView) homeView.hidden = true;
    if (listView) listView.hidden = true;
    if (sectionsView) sectionsView.hidden = false;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }

  function renderHome() {
    /* 00 · 1면 특집 배너 — 2026 연말 서울 빛 축제 (특집은 섹션 대신 배너로 유지) */
    renderSpecial();
    /* 01 · 지면 목차 — 이번 호 전체 기사 */
    if (tocBlock) tocBlock.innerHTML = tocHTML();
    /* 02 · 바로 떠나는 문화 지도 · 무료 혜택 */
    var spotEl = document.getElementById('spotBlock');
    if (spotEl) spotEl.innerHTML = SPOTS.map(spotHTML).join('');
    /* 03 · 5개 섹션 지면 */
    renderSectionBlocks();
  }

  /* 화면에 들어오면 카드가 살짝 떠오릅니다 */
  function revealIn(root) {
    if (!root) return;
    var items = root.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(items, function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '140px 0px 140px 0px', threshold: 0.01 });
    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------
     지면 목록 — 전체 보기 · 카테고리 · 검색 결과
     --------------------------------------------------------- */
  function renderList() {
    var q = normalizeQuery(state.query);
    var terms = q ? q.split(/\s+/) : [];

    var list;
    if (terms.length) {
      /* 검색은 지금 보고 있는 탭과 상관없이 전체 지면에서 찾습니다. */
      list = ARTICLES.filter(function (a) { return matchArticle(a, terms); });
    } else {
      list = ARTICLES.filter(function (a) {
        return state.filter === 'all' || a.cat === state.filter;
      });
    }

    if (grid) {
      grid.innerHTML = list.map(function (a) { return cardHTML(a, { terms: terms }); }).join('');
      /* 인물 섹션 — 첫 인터뷰 전에는 빈 화면 대신 들어올 자리를 보여 줍니다 */
      if (!list.length && !terms.length && state.filter === 'people') grid.innerHTML = soonHTML();
      grid.setAttribute('aria-labelledby', 'tab-' + (CAT_LABEL[state.filter] ? state.filter : 'all'));
    }

    if (latestTitle) {
      latestTitle.textContent = terms.length
        ? '검색 결과'
        : (state.filter === 'all' ? '이번 호 지면' : CAT_LABEL[state.filter] + ' 지면');
    }

    if (statusEl) {
      if (terms.length) {
        statusEl.innerHTML = '‘' + escapeHTML(state.query.replace(/^\s+|\s+$/g, '')) +
          '’ 검색 결과 <strong>' + list.length + '</strong>편';
      } else {
        statusEl.textContent = CAT_LABEL[state.filter] + ' ' + list.length + '편';
      }
    }
    if (emptyEl) {
      emptyEl.textContent = terms.length
        ? '‘' + state.query.replace(/^\s+|\s+$/g, '') + '’에 해당하는 기사를 찾지 못했습니다. 다른 낱말로 찾아보세요.'
        : '이 카테고리에 아직 발행된 기사가 없습니다.';
      emptyEl.hidden = list.length !== 0 || (!terms.length && state.filter === 'people');
    }

    /* 검색어가 있거나 카테고리를 고르면 히어로·섹션 대신 목록만 보여 줍니다. */
    state.sections = false;
    var showHome = !terms.length && state.filter === 'all';
    if (homeView) homeView.hidden = !showHome;
    if (listView) listView.hidden = showHome;
    if (sectionsView) sectionsView.hidden = true;
    revealIn(grid);
  }

  /* 검색·지면 목록은 머리 바로 아래에서 시작합니다 — 결과가 첫 화면에 보이도록 맨 위로 */
  function scrollToList() {
    if (!listView || listView.hidden) return;
    var top = listView.getBoundingClientRect().top + window.pageYOffset;
    var head = document.querySelector('.sitehead');
    var headH = head ? head.getBoundingClientRect().height : 0;
    var y = Math.max(0, Math.round(top - headH - 6));
    window.scrollTo({ top: y, left: 0, behavior: 'auto' });
  }

  /* ---------------------------------------------------------
     12월 공연 캘린더 — 포스터 카드
     --------------------------------------------------------- */
  function renderStageList() {
    if (!stageList) return;
    stageList.innerHTML = STAGE_EVENTS.map(function (e) {
      var shot = e.poster
        ? '<span class="poster__media">' +
          '<img src="' + e.poster + '" alt="' + e.posterAlt + '" width="' + e.posterW +
          '" height="' + e.posterH + '" loading="lazy" decoding="async">' +
          (e.pick ? '<span class="poster__badge">추천</span>' : '') +
          '</span>'
        : '<span class="poster__media poster__media--none">' +
          '<span>' + e.dateShort + '<br>' + e.title + '</span></span>';
      return '<li class="poster">' +
        '<a class="poster__link" href="#/article/stage-december-2026">' +
        shot +
        '<span class="poster__body">' +
        '<span class="poster__date">' + e.dateShort + (e.pick ? ' · 추천' : '') + '</span>' +
        '<span class="poster__title">' + e.title + '</span>' +
        '<span class="poster__meta">' + e.venueShort + ' · ' + e.ageShort + '</span>' +
        '<span class="poster__meta">' + e.feeShort + '</span>' +
        '</span></a></li>';
    }).join('');
  }

  /* ---------------------------------------------------------
     히어로 캐러셀 — 좌우 버튼 · 점 · 스와이프 · 키보드
     --------------------------------------------------------- */
  var heroIndex = 0;

  function renderHero() {
    if (!heroStage) return;
    heroStage.innerHTML = HERO.map(function (h, i) {
      var a = byId(h.id);
      var dek = h.dek || (a ? a.dek : '');
      var by = h.by || (a ? a.dateLabel + ' · ' + shortBy(a) : '');
      var title = h.titleHTML || (a ? a.title : '');
      var tag = 'h2';
      return '<article class="hslide' + (i === 0 ? ' is-active' : '') + '" role="group"' +
        ' aria-roledescription="슬라이드" aria-label="' + (i + 1) + ' / ' + HERO.length + '"' +
        ' aria-hidden="' + (i === 0 ? 'false' : 'true') + '"' +
        ' style="--hs-bg:' + h.bg + ';--hs-ink:' + h.ink + '">' +
        '<div class="hslide__inner">' +
        '<div class="hslide__text">' +
        '<p class="hslide__kicker">' + h.kicker + '</p>' +
        '<' + tag + ' class="hslide__title">' + title + '</' + tag + '>' +
        '<p class="hslide__dek">' + dek + '</p>' +
        '<p class="hslide__by">' + by + '</p>' +
        '<div class="hslide__actions">' +
        '<a class="btn btn--primary" href="' + (h.map ? mapHref(h.href) : h.href) + '">' + h.cta + '</a>' +
        (i === 0 ? '<button class="btn btn--soft" type="button" data-open="apply">누구나 투고 안내</button>' : '') +
        '</div></div>' +
        '<figure class="hslide__fig">' +
        '<div class="hslide__shot">' +
        '<img src="' + h.img + '" alt="' + h.alt + '" width="1600" height="1000"' +
        (i === 0 ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">' +
        '<span class="hslide__badge">' + h.badge + '</span>' +
        '</div></figure>' +
        '</div></article>';
    }).join('');

    if (heroDots) {
      heroDots.innerHTML = HERO.map(function (h, i) {
        return '<button class="hero__dot" type="button" data-hero="' + i + '"' +
          ' aria-label="' + (i + 1) + '번째 이야기 — ' + h.label + '"' +
          ' aria-current="' + (i === 0 ? 'true' : 'false') + '"></button>';
      }).join('');
    }
  }

  function goHero(i, announce) {
    var n = HERO.length;
    if (!n || !heroStage) return;
    heroIndex = ((i % n) + n) % n;
    Array.prototype.forEach.call(heroStage.querySelectorAll('.hslide'), function (el, k) {
      var on = k === heroIndex;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
    Array.prototype.forEach.call(heroDots ? heroDots.querySelectorAll('.hero__dot') : [], function (el, k) {
      el.setAttribute('aria-current', k === heroIndex ? 'true' : 'false');
    });
    if (announce && heroStatus) {
      heroStatus.textContent = (heroIndex + 1) + ' / ' + n + ' — ' + HERO[heroIndex].label;
    }
  }

  /* ---------------------------------------------------------
     12월 공연 캘린더 — 포스터 카드
     --------------------------------------------------------- */
  /* 검색창 비우기 — 보던 지면 목록으로 돌아갑니다 */
  function resetSearchInput() {
    state.query = '';
    if (searchInput) searchInput.value = '';
    if (searchClear) searchClear.hidden = true;
  }

  function syncSearchClear() {
    if (!searchClear) return;
    searchClear.hidden = !normalizeQuery(searchInput ? searchInput.value : state.query);
  }

  function setFilter(cat, updateHash, keepScroll) {
    if (!CAT_LABEL[cat]) cat = 'all';
    state.filter = cat;
    if (state.query) resetSearchInput();
    var activeTab = null;
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-cat') === cat;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      if (on) activeTab = t;
    });
    renderList();
    if (!keepScroll) {
      if (listView && listView.hidden) window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      else scrollToList();
    }
    if (activeTab) ensureTabVisible(activeTab);
    if (updateHash) {
      try {
        history.replaceState(null, '', cat === 'all' ? '#/' : '#/category/' + cat);
      } catch (err) { /* file:// 등에서 실패해도 무시 */ }
    }
  }

  /* 좁은 화면에서 탭이 잘려 보이지 않도록 선택한 탭을 가운데로 옮깁니다. */
  function ensureTabVisible(tab) {
    var bar = tab.parentElement.parentElement;
    if (!bar || bar.scrollWidth <= bar.clientWidth + 2) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    tab.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
  }

  /* ---------------------------------------------------------
     기사 읽기
     --------------------------------------------------------- */
  function summaryHTML(a) {
    if (!a.summary || !a.summary.length) return '';
    var isCol = a.cat === 'column' || a.isColumn;
    var isPeople = a.cat === 'people';
    return [
      '<aside class="summary', isCol ? ' summary--highlight' : '', isPeople ? ' summary--interview' : '', '" aria-labelledby="summaryTitle">',
      '<p class="summary__kicker" id="summaryTitle">', isCol ? '핵심 요약 · 형광펜' : '한눈에 보기', '</p>',
      '<ul class="summary__list">',
      a.summary.map(function (line) { return '<li>' + line + '</li>'; }).join(''),
      '</ul>',
      '</aside>'
    ].join('');
  }

  function articleFigureHTML(a) {
    if (a.figureHTML) return a.figureHTML;
    return [
      '<figure class="article__figure">',
      '<img src="', a.photo, '" alt="', a.alt, '" width="1400" height="933">',
      '<figcaption><span class="cap">', a.caption, '</span> <span class="credit">', a.credit, '</span></figcaption>',
      '</figure>'
    ].join('');
  }

  function articleHTML(a) {
    var corner = cornerOf(a);
    return [
      articleFigureHTML(a),
      corner ? '<p class="article__corner">' + corner + '</p>' : '',
      '<p class="article__cat">', catBadgeHTML(a), '</p>',
      '<h1 class="article__title" id="readerTitle">', a.title, '</h1>',
      '<p class="article__dek">', a.dek, '</p>',
      '<div class="article__byline">',
      '<span>', a.reporter, '</span><span class="dot"></span>',
      '<time datetime="', a.date, '">', a.dateLabel, '</time><span class="dot"></span>',
      '<span>읽는 시간 ', a.readMin, '분</span>',
      '</div>',
      summaryHTML(a),
      '<div class="article__body">', a.body, '</div>'
    ].join('');
  }

  /* ---------------------------------------------------------
     기사 내 목차 — 본문 소제목(h3)이 셋 이상인 긴 기사의 상단에 붙습니다
     --------------------------------------------------------- */
  function buildArticleTOC() {
    var body = readerBody.querySelector('.article__body');
    if (!body) return;
    var heads = Array.prototype.slice.call(body.querySelectorAll('h3'));
    if (heads.length < 3) return;

    var items = heads.map(function (h, i) {
      var id = 'art-sec-' + (i + 1);
      h.id = id;
      var subEl = h.querySelector('.h3-sub');
      var subText = subEl ? subEl.textContent.replace(/\s+/g, ' ').trim() : '';
      var clone = h.cloneNode(true);
      var drop = clone.querySelector('.h3-sub');
      if (drop) drop.parentNode.removeChild(drop);
      /* 본문이 소제목 앞에 붙인 번호(.num 또는 '1.')는 목차 번호와 겹치므로 걷아냅니다 */
      var dropNum = clone.querySelector('.num');
      if (dropNum) dropNum.parentNode.removeChild(dropNum);
      var main = clone.textContent.replace(/\s+/g, ' ').trim().replace(/^\d+\s*[.)]\s*/, '');
      return { id: id, main: main, sub: subText };
    });

    var nav = document.createElement('nav');
    var curArt = byId(state.current);
    nav.className = 'arttoc' + (curArt && curArt.cat === 'people' ? ' arttoc--interview' : '');
    nav.setAttribute('aria-label', '이 기사 목차');
    nav.innerHTML =
      '<p class="arttoc__kicker">이 기사 목차 <span class="arttoc__n">' + items.length + '개 대목</span></p>' +
      '<' + (items.length >= 7 ? 'div' : 'ol') + ' class="arttoc__list' + (items.length >= 7 ? ' arttoc__list--two' : '') + '">' +
      items.map(function (it, i) {
        return '<a class="arttoc__item" href="#' + it.id + '" data-toc-jump="' + it.id + '">' +
          '<span class="arttoc__num">' + (i + 1) + '</span>' +
          '<span class="arttoc__text">' + escapeHTML(it.main) +
          (it.sub ? ' <span class="arttoc__sub">' + escapeHTML(it.sub) + '</span>' : '') +
          '</span></a>';
      }).join('') + '</' + (items.length >= 7 ? 'div' : 'ol') + '>';

    var anchor = readerBody.querySelector('.summary');
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(nav, anchor.nextSibling);
    else body.parentNode.insertBefore(nav, body);
  }

  function navHTML(a) {
    var i = ARTICLES.indexOf(a);
    var prev = ARTICLES[i - 1];
    var next = ARTICLES[i + 1];
    return [
      '<button class="navbtn navbtn--prev" type="button" data-goto="', prev ? prev.id : '', '"', prev ? '' : ' disabled', '>',
      '<span class="navbtn__label">이전 기사</span>',
      '<span class="navbtn__title">', prev ? prev.title : '없음', '</span>',
      '</button>',
      '<button class="navbtn navbtn--next" type="button" data-goto="', next ? next.id : '', '"', next ? '' : ' disabled', '>',
      '<span class="navbtn__label">다음 기사</span>',
      '<span class="navbtn__title">', next ? next.title : '없음', '</span>',
      '</button>'
    ].join('');
  }

  /* 독자 한마디 · 제보 — 모든 기사 하단에 붙습니다 */
  function feedbackMailto(a) {
    var subject = '[시선마루 독자 한마디] ' + a.title;
    var body = '※ 아래에 하고 싶은 말씀을 적어 주세요. 오타·잘못된 정보·다녀온 이야기·제보 무엇이든 좋습니다.\n\n\n'
      + '----\n'
      + '기사: ' + a.title + '\n'
      + '주소: ' + articleURL(a.id) + '\n';
    return 'mailto:maru@siseonmaru.com?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  }

  function feedbackHTML(a) {
    return [
      '<aside class="feedback" aria-label="독자 한마디 · 제보">',
      '<p class="feedback__kicker">독자 한마디 · 제보</p>',
      '<p class="feedback__title">이 기사에 하고 싶은 말이 있으신가요?</p>',
      '<p class="feedback__desc">오타나 잘못된 정보, 다녀온 이야기, 취재 제안 모두 편집부가 직접 읽습니다. 보내 주신 글은 지면과 정정에 반영합니다.<br><span style="display:inline-block;margin-top:6px;color:var(--ink-4);font-size:.86em;">※ 일정·요금·운영시간은 기관 사정에 따라 바뀔 수 있으므로, 방문 전 해당 기관 공식 홈페이지나 전화로 한 번 더 확인하시기 바랍니다.</span></p>',
      '<div class="feedback__actions">',
      '<a class="btn btn--primary feedback__btn" href="', feedbackMailto(a), '">독자 한마디 · 제보 보내기</a>',
      '<span class="feedback__tel">전화 문의 <a href="tel:070-4290-5366">070-4290-5366</a></span>',
      '</div>',
      '</aside>'
    ].join('');
  }

  function openArticle(id) {
    var a = ARTICLES.filter(function (x) { return x.id === id; })[0];
    if (!a) return;

    state.current = id;
    readerCat.className = 'reader__cat cat cat--' + a.cat;
    readerCat.textContent = cornerOf(a) || badgeText(a);
    readerBody.innerHTML = articleHTML(a);
    buildArticleTOC();
    readerBody.insertAdjacentHTML('beforeend', shareHTML(a));
    readerBody.insertAdjacentHTML('beforeend', feedbackHTML(a));
    readerFoot.innerHTML = navHTML(a);
    readerScroll.scrollTop = 0;
    updateProgress();
    resetCopyBtn();
    document.title = a.title + ' · 시선마루';

    /* GA4 — 기사별 조회수 집계: 해시 라우팅(#/article/<id>)으로 기사를 열 때
       가상 page_view를 보냅니다. 일반 / 랜딩의 최초 page_view(config)와 겹치지 않고,
       같은 기사가 열려 있는 동안에는 한 번만 보냅니다. */
    if (lastTrackedArticle !== a.id && typeof window.gtag === 'function') {
      lastTrackedArticle = a.id;
      window.gtag('event', 'page_view', {
        page_title: a.title ? a.title + ' · 시선마루' : document.title,
        page_location: window.location.href,
        page_path: '/article/' + a.id + '/'
      });
    }

    if (!reader.open) {
      document.body.classList.add('is-locked');
      if (typeof reader.showModal === 'function') {
        reader.showModal();
      } else {
        reader.setAttribute('open', '');
      }
    }
    readerClose.focus({ preventScroll: true });
  }

  function closeArticle() {
    if (reader.open) {
      if (typeof reader.close === 'function') reader.close();
      else reader.removeAttribute('open');
    }
    document.body.classList.remove('is-locked');
    state.current = null;
    lastTrackedArticle = null;
    document.title = baseTitle;
  }

  function requestClose() {
    if (landedOnArticle) {
      landedOnArticle = false;
      openedFromPage = false;
      try { location.replace(location.pathname + location.search + '#/'); }
      catch (err) { closeArticle(); }
    } else if (openedFromPage) {
      openedFromPage = false;
      history.back();
    } else {
      closeArticle();
      if (location.hash) {
        try { history.replaceState(null, '', location.pathname + location.search + '#/'); } catch (err) {}
      }
    }
  }

  function updateProgress() {
    var max = readerScroll.scrollHeight - readerScroll.clientHeight;
    var p = max > 0 ? (readerScroll.scrollTop / max) * 100 : 0;
    readerProgress.style.width = Math.min(100, Math.max(0, p)) + '%';
  }

  /* ---------------------------------------------------------
     주소(hash) 라우팅 — 기사 주소를 공유·뒤로가기로 쓸 수 있게
     #/article/<id>, #/category/<cat>, #/
     --------------------------------------------------------- */
  function parseHash() {
    var raw = location.hash.replace(/^#\/?/, '');
    var parts = raw.split('/').filter(Boolean);
    return { seg: parts[0] || '', val: parts[1] || '' };
  }

  function route(isInitial) {
    var r = parseHash();

    if (r.seg === 'article') {
      var found = ARTICLES.filter(function (a) { return a.id === r.val; })[0];
      if (found) {
        if (isInitial) landedOnArticle = true;
        else openedFromPage = true;
        openArticle(found.id);
        return;
      }
    }

    if (reader.open) closeArticle();

    /* 섹션별 전체 목록 */
    if (r.seg === 'sections') { showSectionsIndex(); return; }

    var val = LEGACY_CAT[r.val] || r.val;
    var cat = r.seg === 'category' && CAT_LABEL[val] ? val : 'all';
    if (cat !== state.filter) setFilter(cat, false, isInitial);
    if (state.query) { resetSearchInput(); renderList(); }
    if (!isInitial && cat !== 'all') scrollToList();
  }

  /* ---------------------------------------------------------
     이벤트
     --------------------------------------------------------- */
  tabs.forEach(function (tab, idx) {
    tab.addEventListener('click', function () {
      setFilter(tab.getAttribute('data-cat'), true);
    });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) {
        e.preventDefault();
        next.focus();
        setFilter(next.getAttribute('data-cat'), true);
      }
    });
  });

  /* ---------------------------------------------------------
     히어로 캐러셀 조작 — 좌우 버튼 · 점 · 스와이프 · 키보드
     --------------------------------------------------------- */
  if (heroPrev) heroPrev.addEventListener('click', function () { goHero(heroIndex - 1, true); });
  if (heroNext) heroNext.addEventListener('click', function () { goHero(heroIndex + 1, true); });
  if (heroDots) {
    heroDots.addEventListener('click', function (e) {
      var dot = e.target.closest('[data-hero]');
      if (dot) goHero(parseInt(dot.getAttribute('data-hero'), 10) || 0, true);
    });
  }
  if (heroStage) {
    heroStage.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); goHero(heroIndex + 1, true); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); goHero(heroIndex - 1, true); }
    });

    /* 손가락으로 넘기기 */
    var touchX = null, touchY = null, swiped = false;
    heroStage.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      touchX = e.clientX; touchY = e.clientY;
    });
    heroStage.addEventListener('pointerup', function (e) {
      if (touchX === null) return;
      var dx = e.clientX - touchX;
      var dy = e.clientY - touchY;
      touchX = null;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        swiped = true;
        goHero(heroIndex + (dx < 0 ? 1 : -1), true);
      }
    });
    heroStage.addEventListener('pointercancel', function () { touchX = null; });
    heroStage.addEventListener('click', function (e) {
      if (swiped) { e.preventDefault(); swiped = false; }
    }, true);
  }

  /* ---------------------------------------------------------
     검색창 — 입력하는 대로 결과를 바로 갈아 끼웁니다
     --------------------------------------------------------- */
  var searchTimer = null;

  function runSearch() {
    var q = searchInput ? searchInput.value : '';
    state.query = q;
    if (state.filter !== 'all') {
      state.filter = 'all';
      tabs.forEach(function (t) {
        var on = t.getAttribute('data-cat') === 'all';
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
      });
    }
    syncSearchClear();
    renderList();
    /* 검색 결과는 검색창 바로 아래에서 시작합니다 — 스크롤 없이 바로 보이도록 */
    if (normalizeQuery(q)) scrollToList();
  }

  if (searchInput) {
    /* 한글 조합 중이든 아니든, 글자가 들어오는 대로 결과를 갈아 끼웁니다. */
    searchInput.addEventListener('input', function () {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(runSearch, SEARCH_DEBOUNCE);
    });
    /* 조합이 끝나는 순간에는 기다리지 않고 바로 */
    searchInput.addEventListener('compositionend', function () {
      clearTimeout(searchTimer);
      runSearch();
    });
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        /* 한글 조합을 끝내는 Enter라도 검색은 반드시 한 번 더 실행합니다. */
        e.preventDefault();
        clearTimeout(searchTimer);
        runSearch();
        if (searchInput.value) searchInput.blur();
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        clearTimeout(searchTimer);
        resetSearchInput();
        renderList();
      }
    });
    /* 한글 IME가 조합을 마치면 change도 함께 옵니다 */
    searchInput.addEventListener('change', function () {
      clearTimeout(searchTimer);
      runSearch();
    });
  }

  if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearTimeout(searchTimer);
      runSearch();
      if (state.query) scrollToList();
    });
  }

  if (searchClear) {
    searchClear.addEventListener('click', function () {
      clearTimeout(searchTimer);
      resetSearchInput();
      renderList();
      if (searchInput) searchInput.focus();
    });
  }

  readerClose.addEventListener('click', requestClose);

  reader.addEventListener('cancel', function (e) {
    e.preventDefault();
    requestClose();
  });

  reader.addEventListener('click', function (e) {
    if (e.target === reader) { requestClose(); return; }

    /* 기사 내 목차 — 누른 소제목으로 스크롤 */
    var tocJump = e.target.closest('[data-toc-jump]');
    if (tocJump) {
      e.preventDefault();
      var tocTarget = document.getElementById(tocJump.getAttribute('data-toc-jump'));
      if (tocTarget) {
        var reduceToc = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var headEl = readerScroll.querySelector('.reader__head');
        var off = (headEl ? headEl.getBoundingClientRect().height : 0) + 14;
        var top = tocTarget.getBoundingClientRect().top - readerScroll.getBoundingClientRect().top + readerScroll.scrollTop - off;
        readerScroll.scrollTo({ top: Math.max(0, top), behavior: reduceToc ? 'auto' : 'smooth' });
      }
      return;
    }

    /* 지하철 특집 — 노선 점프 버튼과 '맨 위로' */
    var jumpBtn = e.target.closest('[data-subway-jump]');
    if (jumpBtn) {
      var lineNo = jumpBtn.getAttribute('data-subway-jump');
      var target = document.getElementById('subway-line-' + lineNo);
      if (target) {
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      }
      return;
    }
    if (e.target.closest('[data-subway-top]')) {
      var reduceTop = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      readerScroll.scrollTo({ top: 0, behavior: reduceTop ? 'auto' : 'smooth' });
      return;
    }

    /* 기사 하단 퍼가기 — 공유하기 / 링크 복사 */
    var shareBtn = e.target.closest('[data-share]');
    if (shareBtn) {
      if (shareBtn.getAttribute('data-share') === 'native') shareArticle();
      else copyArticleLink();
      return;
    }

    var go = e.target.closest('[data-goto]');
    if (go) {
      var id = go.getAttribute('data-goto');
      if (!id) return;
      /* 이전·다음 기사는 새 기록을 쌓지 않고 주소만 바꿉니다.
         그래야 닫기(Esc)가 기사 사이를 되짚지 않고 한 번에 닫힙니다. */
      try { history.replaceState(null, '', '#/article/' + id); }
      catch (err) { location.hash = '#/article/' + id; }
      openArticle(id);
    }
  });

  readerScroll.addEventListener('scroll', updateProgress, { passive: true });

  reader.addEventListener('close', function () {
    document.body.classList.remove('is-locked');
  });

  window.addEventListener('hashchange', function () { route(false); });

  document.addEventListener('click', function (e) {
    var openApply = e.target.closest ? e.target.closest('[data-open="apply"]') : null;
    if (openApply) {
      if (typeof applyDialog.showModal === 'function') applyDialog.showModal();
      else applyDialog.setAttribute('open', '');
    }
  });

  document.querySelectorAll('[data-close="apply"]').forEach(function (b) {
    b.addEventListener('click', function () { applyDialog.close(); });
  });

  applyDialog.addEventListener('click', function (e) {
    if (e.target === applyDialog) applyDialog.close();
  });

  document.querySelectorAll('[data-scroll]').forEach(function (b) {
    b.addEventListener('click', function () {
      var target = document.querySelector(b.getAttribute('data-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* 좁은 화면에서는 검색창 안내말을 짧게 (입력칸이 잘리지 않도록) */
  var SEARCH_HINT_FULL = '검색어를 입력하세요 — 예: 뮤지컬, 박물관, 전시';
  var SEARCH_HINT_SHORT = '검색어 — 뮤지컬, 박물관, 전시';
  function syncSearchHint() {
    if (!searchInput) return;
    searchInput.setAttribute('placeholder', window.innerWidth <= 560 ? SEARCH_HINT_SHORT : SEARCH_HINT_FULL);
  }
  syncSearchHint();
  window.addEventListener('resize', syncSearchHint);

  /* 시작 */
  renderCounts();
  renderHero();
  renderHome();
  renderStageList();
  renderList();
  revealIn(document.getElementById('homeView'));
  route(true);
})();
