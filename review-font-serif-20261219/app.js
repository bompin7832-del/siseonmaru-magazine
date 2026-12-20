/* =========================================================
   시선마루 · 문화예술정보지
   기사 데이터 + 화면 동작
   - 카테고리 필터, 기사 읽기(주소 공유·글자 크기·링크 복사·한눈에 보기), 독자 투고 안내
   ========================================================= */

(function () {
  'use strict';

  /* 5개 섹션 체계 (2026-12-18 개편) */
  var CAT_LABEL = {
    all: '전체',
    stage: '공연·전시',
    space: '공간·체험',
    travel: '여행·일상',
    people: '인물',
    column: '칼럼'
  };

  /* 지면 순서 — 탭과 같은 차례를 씁니다 */
  var CAT_ORDER = ['stage', 'space', 'travel', 'people', 'column'];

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
      poster: '../assets/posters/poster-01-carol.jpg',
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
      poster: '../assets/posters/poster-02-nutcracker-sac.jpg',
      posterW: 750,
      posterH: 1000,
      posterAlt: '국립발레단 〈호두까기 인형〉 공식 포스터 — 초록 바탕에 붉은 필기체 The Nutcracker, 가운데 작은 호두까기 인형',
      posterCredit: '포스터 · 예술의전당·국립발레단 제공',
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
      poster: '../assets/posters/poster-03-nutcracker-universal.jpg',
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
      poster: '../assets/posters/poster-04-seoulphil-ode.jpg',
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
      poster: '../assets/posters/poster-05-dajeonghi.jpg',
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
      poster: '../assets/posters/poster-06-songpa-voyage.jpg',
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
      poster: '../assets/posters/poster-07-citizen-lesmis.jpg',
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
      poster: '../assets/posters/poster-08-onevoice.jpg',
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
      poster: '../assets/posters/winter-shark.jpg',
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
      poster: '../assets/posters/winter-hachuping.jpg',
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
      desc: '싱어송라이터 정중식의 노래 〈나는 반딧불〉에서 출발한 그림책을 무대로 옮긴 창작 뮤지컬입니다. “나는 내가 빛나는 별인 줄 알았어요 … 그래도 괜찮아 난 눈부시니까”라는 노랫말이 작품의 뼈대입니다. 아빠를 떠나보낸 뒤 어둠을 두려워하게 된 서윤이가 여름방학에 아빠 고향 무주로 내려가 반딧불의 전설을 듣고, 작은 빛을 따라 숲으로 들어갑니다. 지난 9월 9일부터 10월 5일까지 예림당아트홀에서 38회 초연했고, 그때 NOL 아동·가족극 부문 일간 1위에 올랐던 작품이 두 달 만에 앙코르로 돌아옵니다. 연출 배석준, 작가 이환, 음악감독 박신애. 이별을 처음 겪은 아이, 밤을 무서워하는 아이와 앉기 좋습니다.',
      discount: '얼리버드 55%(31,500원)는 12월 13일까지 예매분이라, 발행일(12월 14일) 기준으로는 이미 끝났습니다. 지금 예매한다면 아래 권종이 기준입니다. 가족 할인 25%(둘, 52,500원)·45%(셋 이상, 38,500원), 강북구 주민 50%(35,000원), 서포터즈 40%, 재관람·복지 50%. 같은 값을 내고도 몇 명이 함께 가느냐로 값이 크게 갈리는 드문 구조라, 가족 단위라면 3인 이상 권종을 먼저 살펴볼 만합니다.',
      poster: '../assets/posters/winter-firefly.jpg',
      posterW: 750,
      posterH: 1059,
      posterAlt: '어린이 가족 뮤지컬 〈나는 반딧불〉 공식 포스터 — 밤 숲에서 반딧불을 손으로 받는, 기타를 멘 아이',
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
      poster: '../assets/posters/winter-numberblocks.jpg',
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
      poster: '../assets/posters/winter-jangsutang.jpg',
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
      poster: '../assets/posters/winter-ghostmom.jpg',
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
      poster: '../assets/posters/winter-frozen.jpg',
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
      { date: '1. 6 ~ 2. 9', title: '어린이 가족 뮤지컬 〈나는 반딧불〉', place: '꿈의숲 아트센터', age: '24개월 이상', note: '그림책 원작 · 3인 가족 38,500원' },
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
      '<li><strong>나는 반딧불</strong> — 31,500원 (얼리버드 55%, 12월 13일 마감). 3인 이상이면 38,500원</li>' +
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
    parts.push('<p class="note">이 기사는 2026년 12월 13일, 일곱 작품의 공식 예매처(NOL 티켓) 상품 페이지와 공연장·제작사 안내 페이지를 직접 열어 확인한 내용입니다. 2026년 12월 17일에는 〈아기상어 쿵짝쿵짝 뮤지컬 in 영등포〉를 더핑크퐁컴퍼니가 보내 온 자료(공식 보도자료·할인 안내)와 NOL 티켓·티켓링크 상품 페이지로 다시 대조해 할인·관람 연령 안내·크레딧을 고쳤습니다. 2026년 12월 18일에는 〈나는 반딧불〉의 주최·제작사인 뉴스1의 요청에 따라 포스터 출처를 ‘뉴스1 제공’으로, 문의처를 뉴스1 02-737-7026으로 고치고, 뉴스1이 보내 준 고해상도 포스터 원본으로 다시 저장해 실었습니다. 요금은 할인 전 정가를 먼저 적고, 그 아래에 지금 확인되는 할인을 적었습니다. 잔여석과 매진 여부는 적지 않았습니다. 포스터는 각 작품의 공식 예매처 상품 페이지에서 받았고, 〈겨울왕국〉 포스터는 에스앤코(주)가, 〈장수탕 선녀님〉 포스터는 할리퀸크리에이션즈㈜가, 〈나는 반딧불〉 포스터는 뉴스1이 보내 준 원본을 웹에 맞게 다시 저장해 실었습니다. 이미지의 권리는 각 제작·주최 기관에 있습니다.</p>');

    parts.push('<p class="sign">— 정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수) · 2026. 12. 14. · 〈아기상어〉·〈겨울왕국〉 2026. 12. 17. 고침, 〈장수탕〉 포스터·출처 2026. 12. 17. 교체, 〈나는 반딧불〉 포스터·출처·문의처 2026. 12. 18. 고침</p>');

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
     겨울철 국내 온천 다섯 곳 (2026년 12월)
     ※ 2026-12-14 각 시설 공식 누리집과 지자체 안내(충주시·부산시·
       동래구·이천시)를 직접 확인한 자료입니다. 요금은 할인 전 정가,
       이동 시간은 2026-12-15 오전 출발 기준 지도 경로 조회 값입니다.
     --------------------------------------------------------- */
  var HOT_SPRINGS = [
    {
      name: '파라다이스 스파 도고',
      sub: '충남 아산 · 유황온천',
      short: '충남 아산',
      trip: '차 2시간 / 대중교통 3시간 30분',
      water: '유황온천, 국민보양온천',
      price: '스파 45,000~59,000원 · 대욕장만 13,000원',
      photo: '../assets/hotsprings/dogo.jpg',
      photoAlt: '밤에 불을 밝힌 파라다이스 스파 도고의 야외 아웃도어 스파 — 나무로 두른 탕에 두 사람이 앉아 있고 그 너머로 파이어 플레이스가 타고 있다',
      photoW: 1200,
      photoH: 800,
      photoCap: '야외 아웃도어 스파의 저녁. 불을 밝힌 인피니티 스파와 파이어 플레이스 옆으로 히노끼탕과 썬베드가 놓여 있다.',
      photoCredit: '사진 · 파라다이스 스파 도고',
      lead: '<p>충남 아산의 도고온천은 1970년대부터 이름이 알려진 오래된 온천지입니다. 지금 자리에는 2008년 문을 연 대형 스파 시설이 서 있고, 이곳의 물은 <strong>유황온천</strong>입니다. 황화수소가 물 1리터에 0.28mg 들어 있고 규산과 중탄산, 칼슘도 고르게 섞여 있습니다. 충청도에서 처음으로 국민보양온천으로 지정된 곳이기도 합니다.</p>' +
        '<p>아이와 함께라면 다섯 곳 가운데 가장 수월합니다. 대욕장 옆으로 실내 바데풀과 파도풀, 실외 유수풀이 이어져 있어 한 사람은 물놀이를 하고 다른 사람은 온천을 하는 식으로 시간을 나눌 수 있습니다. 다만 12월 18일부터 성수기 요금과 시간이 바뀝니다. 같은 주말 스파가 53,000원에서 59,000원이 되고, 주말 대욕장 마감도 오후 10시에서 9시로 당겨집니다.</p>',
      spec: [
        ['주소', '충청남도 아산시 도고면 도고온천로 176 · 041-537-7100'],
        ['찾아가는 길', '서울 반포에서 자가용 약 2시간(110km). 대중교통은 서울고속버스터미널→천안→신창→430번 버스로 약 3시간 30분'],
        ['물', '유황온천(황화수소 0.277mg/l · 규산 40.9mg/l · 중탄산 187.0mg/l). 실내외 모든 용수가 100% 천연 온천수'],
        ['운영', '연중무휴. 온천대욕장 08:00~20:00(월~목) / 08:00~22:00(금·토·일·공휴일, 12월 18일부터 주말은 21:00까지) · 스파(실내외풀) 09:00~19:00 / 09:00~21:00. 입장권은 대욕장 마감 1시간 전까지'],
        ['요금', '스파 1인 — 12월 17일까지 주중 45,000원·주말 53,000원 / 12월 18일~2027년 3월 1일 주중 51,000원·주말 59,000원. 온천대욕장만 이용하면 주중·주말 13,000원. 오후 3시부터 발권하는 선셋스파 30,000원(성수기 34,000원), 지정일 나이트스파 23,000원(성수기 25,000원). 36개월 미만은 증빙 지참 시 무료'],
        ['곁에 들를 곳', '<strong>온양민속박물관</strong> (충남 아산시 충무로 123 · 차로 30분, 13.7km). 생활문화 유물을 전시한 본관과 야외전시장. 10:00~17:30(매표 마감 16:30), 매주 월요일 휴관, 성인 8,000원·아산시민 3,000원·경로(만 65세 이상) 3,000원']
      ],
      src: [
        { u: 'https://www.paradisespa.co.kr/Guidance/ServiceTime.do', t: '파라다이스 스파 도고 이용시간·요금' },
        { u: 'https://www.paradisespa.co.kr/SpaDogo/SpaStory.do?MM=508', t: '온천수 성분 안내' }
      ],
      memo: '12월 3일 자 공지에 “시설 보수 작업으로 인해 금일 인피니티풀 이용이 불가합니다”가 올라와 있었으나, 이는 그날 하루에 대한 안내였습니다. 방문 전 공지사항의 최신 글은 한 번 확인하는 편이 좋습니다.'
    },
    {
      name: '테르메덴',
      sub: '경기 이천 · 나트륨 중탄산천',
      short: '경기 이천',
      trip: '차 1시간 10분 / 대중교통 2시간 50분',
      water: 'pH 9.02 나트륨·중탄산천 40℃',
      price: '종일권 55,000원 · 대욕장권 18,000원',
      photo: '../assets/hotsprings/termeden.jpg',
      photoAlt: '테르메덴 테르메존의 야외 탕 — 나무 정자 아래 정자탕과 보랏빛·초록빛 입욕제를 넣은 이벤트탕이 나란히 있고 뒤로 숲이 이어진다',
      photoW: 1400,
      photoH: 856,
      photoCap: '테르메존의 야외 탕. 한국적 정자 아래 정자탕과, 계절에 따라 입욕제를 바꿔 넣는 이벤트탕이 숲을 등지고 나란히 있다.',
      photoCredit: '사진 · 테르메덴',
      lead: '<p>이천 테르메덴의 물은 지하 800~1200m 암반에서 올라온 <strong>pH 9.02의 나트륨·중탄산천</strong>입니다. 원탕 온도는 40℃. 자극이 강한 유황천이나 산성천과 달리 여러 성분이 고르게 섞여 있어 오래 몸을 담그고 있어도 부담이 적습니다. 독일의 바데하우스를 본떠 만든 지름 30m의 바데풀에서는 물의 수압으로 어깨와 허리를 풀 수 있습니다.</p>' +
        '<p>겨울에도 실외 시설의 절반은 문을 엽니다. 실외 1층 온천풀과 이벤트스파, 2층 파이어배스탕과 인피니티풀, 마운틴슬라이드가 운영되고 여름용 워터플레이존과 키즈 슬라이드는 쉽니다. 눈 내리는 날 야외 온천에 어깨까지 담그고 있으면, 그것으로 이 여행의 목적은 다한 셈입니다.</p>',
      spec: [
        ['주소', '경기도 이천시 모가면 사실로 984 · 031-645-2000'],
        ['찾아가는 길', '서울 반포에서 자가용 약 1시간 10분(70km). 대중교통은 신분당선→판교에서 경강선→이천역, 이천역에서 8203번 버스로 약 2시간 50분'],
        ['물', '지하 800~1200m, pH 9.02 나트륨·중탄산천, 원탕 40℃. 실내외 모든 용수 100% 천연 온천수'],
        ['운영', '정기 휴장 기간 외 매일. 12월 1일~2027년 3월 1일 성수기 기준 — 풀&스파 실내 09:00~19:00(월~목)·09:00~21:00(금~일·공휴일), 실외 09:00~18:00·09:00~20:00, 온천 대욕장 09:00~20:00·09:00~22:00, 찜질스파 11:00~19:00·10:00~21:00. 12월 24일과 28~31일은 평일이어도 주말·공휴일 시간으로 운영'],
        ['요금', '성수기 기준 풀앤스파 종일권 대인 55,000원·소인(초등학생까지) 45,000원, 오후권(14시 이후) 29,000원, 야간권(17시 이후) 25,000원, 온천 대욕장권 18,000원. 찜질복 대여 5,000원. 만 65세 이상·장애인은 종일권 50%(본인과 동반 1인), 이천시민은 40% 할인'],
        ['곁에 들를 곳', '<strong>이천시립월전미술관</strong> (경기 이천시 경충대로2709번길 185 · 차로 25분, 12.1km). 월전 장우성 화백의 기증 작품을 바탕으로 한 시립미술관. 10:00~18:00(입장 마감 17:30), 매주 월요일·1월 1일·설·추석 당일 휴관, 어른 2,000원·이천시민 1,000원, 만 65세 이상과 만 6세 이하 무료']
      ],
      src: [
        { u: 'https://termeden.com/poolspa_infomation_use.html', t: '테르메덴 이용시간·요금' },
        { u: 'https://termeden.com/poolspa_explain.html', t: '시설 소개' },
        { u: 'https://hotspring.or.kr/info/hotspring_pop.php?nmno=209', t: '온천수 정보(한국온천정보)' },
        { u: 'https://www.iwoljeon.co.kr/intro/intro.php?sp=view', t: '이천시립월전미술관 관람안내' }
      ]
    },
    {
      name: '수안보온천',
      sub: '충북 충주 · 53℃ 약알칼리성 (수안보파크호텔)',
      short: '충북 충주',
      trip: '차 2시간 5분 / 대중교통 3시간 30분',
      water: '53℃ · pH 8.3 약알칼리성',
      price: '26,000원 (호텔 안내 기준)',
      photo: '../assets/hotsprings/suanbo.jpg',
      photoAlt: '돌담과 바위로 두른 수안보의 야외 노천탕 — 둥근 탕에서 김이 오르고 뒤로 산줄기가 보인다',
      photoW: 665,
      photoH: 443,
      photoCap: '수안보의 노천탕. 53℃로 솟는 물을 식혀서 내놓는다. 물 밖의 공기가 차가울수록 물속은 오래 따뜻하다.',
      photoCredit: '사진 · 충주시 문화관광',
      lead: '<p>수안보의 물은 우리나라에서 처음으로 자연 용출한 온천수입니다. 시추로 뚫어 올린 물이 아니라 땅에서 저절로 솟은 물이라, 지하 250m에서 올라오는 원액의 온도가 <strong>53℃</strong>, pH는 <strong>8.3</strong>입니다. 칼슘과 나트륨, 불소, 마그네슘, 리튬이 고르게 들어 있고 물이 무색무취라 목욕탕 특유의 냄새를 싫어하는 사람에게도 편합니다.</p>' +
        '<p>이 마을의 특별한 점은 수질 관리 방식입니다. 충주시가 온천수를 한곳에서 관리해 호텔과 대중탕에 똑같이 공급합니다. 값싼 대중탕이든 산중턱 호텔이든 물은 같다는 뜻입니다. 그래서 여기서는 어떤 물을 고르느냐가 아니라 <strong>어떤 탕을 고르느냐</strong>가 선택의 기준이 됩니다. 이 지면은 그중 숲을 바라보는 노천탕을 갖춘 수안보파크호텔의 값과 시간만 확인해 적었습니다.</p>',
      spec: [
        ['주소', '충청북도 충주시 수안보면 탑골1길 36 · 043-846-2331 (수안보온천관광협의회 043-846-3605)'],
        ['찾아가는 길', '서울 반포에서 자가용 약 2시간 5분(144km). 대중교통은 동서울종합터미널→수안보 시외버스로 2시간 40분, 하차 후 도보 약 20분(1km)'],
        ['물', '지하 250m, 53℃, pH 8.3 약알칼리성. 리튬·칼슘·나트륨·불소·마그네슘 함유. 충주시가 온천수 전체를 중앙 관리'],
        ['운영', '일~목 06:30~22:00, 금·토 06:30~23:00. 매월 넷째 주 화요일은 노천온천·사우나 정기 휴무. 남녀가 나뉜 노천탕과 실내 사우나로 운영하며 가족탕은 없음'],
        ['요금', '성인 26,000원, 소인(3~12세) 7,000원 — 호텔이 게시한 안내 기준. 호텔 공식 요금표가 따로 없어 방문 전 전화로 확인하는 편이 안전. 투숙객은 상품에 따라 온천이 포함되거나 할인'],
        ['곁에 들를 곳', '<strong>충주 미륵대원지</strong> (충북 충주시 수안보면 미륵리사지길 150 · 차로 20분, 11.6km). 하늘재 초입에 자리한 고려 시대 석굴 사원 터(사적)로, 보물로 지정된 석조여래입상과 오층석탑이 남아 있습니다. 상시 개방·연중무휴·입장료 무료, 주차 가능. 충주시 관광과 043-850-6723']
      ],
      src: [
        { u: 'https://www.chungju.go.kr/tour/contents.do?key=2758', t: '충주시 문화관광 「수안보온천」' },
        { u: 'https://www.chungju.go.kr/tour/contents.do?key=1169', t: '「충주 미륵대원지」' },
        { u: 'https://www.suanbopark.co.kr', t: '수안보파크호텔' }
      ],
      memo: '충주시 안내로는 수안보 물탕공원 족욕탕의 무료 운영이 4월부터 10월 말까지입니다. 겨울에 족욕을 생각했다면 이 일정은 세우지 않는 편이 좋습니다. 온천지구 안에는 1만 원 안팎의 대중탕도 여럿 있으니, 짧게 몸만 데우고 싶다면 그것으로 충분합니다.'
    },
    {
      name: '호텔덕구온천',
      sub: '경북 울진 · 자연용출 42.4℃',
      short: '경북 울진',
      trip: '차 4시간 / 대중교통 5시간 40분',
      water: '자연용출 42.4℃',
      price: '대온천장 11,000원 · 스파월드 26,000~38,000원',
      photo: '../assets/hotsprings/deokgu.jpg',
      photoAlt: '덕구온천 스파월드의 실내 온천풀 — 물마사지가 나오는 탕과 야자수가 놓인 넓은 홀, 창밖은 겨울 계곡이다',
      photoW: 1400,
      photoH: 954,
      photoCap: '스파월드의 실내 온천풀. 42.4℃로 솟는 물을 데우지도 식히지도 않고 그대로 받아 쓴다.',
      photoCredit: '사진 · 호텔덕구온천',
      lead: '<p>경북 울진 덕구온천의 물은 응봉산 중턱에서 저절로 솟습니다. <strong>42.4℃</strong>의 물을 데우지도, 식히지도 않고 그대로 씁니다. 국내에서 이런 방식으로 온천을 운영하는 곳은 이곳뿐이고, 하루 2,000톤이 넘는 물이 쉼 없이 올라옵니다. 물은 보온 처리된 송수관을 타고 계곡을 따라 4km를 내려와 대욕장과 객실, 스파월드로 들어갑니다.</p>' +
        '<p>이곳의 진짜 값은 목욕탕 밖에 있습니다. 호텔 뒤편 계곡길을 따라 걸으면 물이 실제로 솟는 <strong>원탕</strong>이 나옵니다. 왕복 8km, 두 시간 반. 길에는 세계의 유명 다리를 본뜬 12개의 작은 다리가 놓여 있고 중간에 용소폭포와 선녀탕이 있습니다. 겨울에는 아래쪽 계곡이 얼어도 위로 오를수록 물이 풀리는 진풍경이 벌어집니다.</p>',
      spec: [
        ['주소', '경상북도 울진군 북면 덕구온천로 924 · 054-782-0677(호텔·온천) / 054-783-0811(콘도)'],
        ['찾아가는 길', '서울 반포에서 자가용 약 4시간(310km). 대중교통은 동서울종합터미널→부구터미널 3시간 40분, 부구에서 농어촌버스로 50분, 모두 약 5시간 40분. 차가 없으면 하루를 비워야 합니다'],
        ['물', '자연용출 42.4℃, 가열·냉각 없이 100% 사용. 하루 2,000톤 이상 용출. 경북 1호 보양온천'],
        ['운영', '연중무휴. 대온천장 06:00~22:00, 스파월드 주중 10:00~19:00·주말·휴일 10:00~20:00(수영복과 수영모 필수), 프라이빗 스파룸 08:00~18:00'],
        ['요금', '대온천장 일반 11,000원·소인 8,000원·단체(20명 이상) 9,500원·숙박객 6,500원. 스파월드 일반 비수기 주중 26,000원·주말 32,000원, 성수기(12월 중순~2027년 3월 초) 38,000원. 성수기 시작일이 12월 중순으로만 안내되므로 방문 전 전화 확인이 필요'],
        ['곁에 들를 곳', '<strong>덕구계곡 원탕 산책로</strong> (호텔 뒤 계곡길, 왕복 약 8km·2시간 30분). 12개의 다리와 용소폭포, 원탕 족욕탕. 계곡은 동해안 국가지질공원으로 등록된 지형입니다']
      ],
      src: [
        { u: 'https://www.dukgu.com/spa/room', t: '덕구온천 대온천장' },
        { u: 'https://www.dukgu.com/spa/facilities', t: '스파월드 시설·요금' },
        { u: 'https://www.dukgu.com/spa', t: '온천&스파 안내' }
      ]
    },
    {
      name: '허심청',
      sub: '부산 동래 · 알칼리성 약식염천',
      short: '부산 동래',
      trip: '차 4시간 40분 / KTX 포함 3시간 50분',
      water: '알칼리성 약식염천 45~56℃',
      price: '평일 15,000원 · 주말 18,000원',
      photo: '../assets/hotsprings/heosimcheong.jpg',
      photoAlt: '허심청 대온천장 — 유리 돔 천장 아래 넓은 탕과 조형 분수가 있고 가장자리로 긴 의자가 늘어서 있다',
      photoW: 1200,
      photoH: 545,
      photoCap: '허심청 대온천장. 유리 천장으로 자연광이 쏟아지는 4,300㎡의 홀에 40여 종의 탕이 모여 있다.',
      photoCredit: '사진 · 부산시 비짓부산',
      lead: '<p>부산 동래온천은 신라 때부터 사람이 몸을 담가 온 물입니다. 다리를 다친 학이 온천물에 발을 담그고 나아 날아갔다는 전설이 전하고, 조선 시대에는 왕족이 목욕을 즐겼다는 기록이 남아 있습니다. 1991년 동래의 재개발과 함께 문을 연 허심청은 그 물을 쓰는 가장 큰 목욕탕입니다. 4,300㎡ 규모에 남녀 3천 명이 동시에 들어갈 수 있고, 장수탕·화목탕·청자탕·동굴탕·노천탕 등 40여 종의 탕이 있습니다.</p>' +
        '<p>물은 <strong>알칼리성 약식염천</strong>으로 45~56℃. 무색무취에 가깝고 국내 온천 가운데 마그네슘 함량이 가장 많은 축에 듭니다. 새벽 5시 30분에 문을 열기 때문에, 부산에 아침 기차로 도착해 하루를 시작하는 일정에도 끼워 넣을 수 있습니다.</p>',
      spec: [
        ['주소', '부산광역시 동래구 온천장로107번길 32 · 051-550-2200'],
        ['찾아가는 길', '서울역에서 KTX로 부산역까지 2시간 16분, 부산 1호선 온천장역까지 26분, 모두 약 3시간 50분. 온천장역 1번 출구에서 도보 5~9분. 자가용은 약 4시간 40분(390km)'],
        ['물', '알칼리성 약식염천, 45~56℃, 마그네슘 함량이 많은 온천. 40여 종의 탕'],
        ['운영', '연중무휴. 온천 05:30~22:00(입장 마감 21:30), 찜질시설 06:30~21:00'],
        ['요금', '성인(중학생 이상) 평일 15,000원·토·일·공휴일 18,000원, 초등학생 11,000원·12,000원, 미취학(12개월~) 7,000원. 찜질시설은 가운 대여 4,000원 별도. 기본 이용 시간(온천만 4시간, 찜질 함께 6시간)이 있고 넘으면 시간당 2,000원 추가. 계산은 나올 때 4층 안내데스크에서 후불'],
        ['곁에 들를 곳', '<strong>복천박물관</strong> (부산 동래구 복천로 63 · 차로 15분, 3.4km). 복천동 고분군에서 나온 가야 유물을 모은 박물관. 09:00~18:00(입장 마감 17:00), 매주 월요일과 1월 1일 휴관, 관람료 무료. 토요일은 밤 9시까지']
      ],
      src: [
        { u: 'https://www.visitbusan.net/index.do?lang_cd=ko&menuCd=DOM_000000202002001000&uc_seq=1754', t: '부산시 VisitBusan 「허심청」' },
        { u: 'https://www.dongnae.go.kr/index.dongnae?menuCd=DOM_000000401001007000', t: '동래구 문화관광 「허심청」' },
        { u: 'https://www.dongnae.go.kr/index.dongnae?menuCd=DOM_000000401001008000', t: '「복천박물관」' }
      ]
    }
  ];

  function hotSpringSrcHTML(e) {
    return '<p class="src">확인한 페이지 · ' + e.src.map(function (s) {
      return '<a href="' + s.u + '" target="_blank" rel="noopener noreferrer">' + s.t + '</a>';
    }).join(' · ') + '</p>';
  }

  function hotSpringTableHTML() {
    var rows = HOT_SPRINGS.map(function (e) {
      return '<tr><td data-label="온천"><strong>' + e.name + '</strong></td>' +
        '<td data-label="지역">' + e.short + '</td>' +
        '<td data-label="서울에서 편도">' + e.trip + '</td>' +
        '<td data-label="물">' + e.water + '</td>' +
        '<td data-label="요금">' + e.price + '</td></tr>';
    }).join('');
    return '<div class="table-wrap"><table>' +
      '<thead><tr><th scope="col">온천</th><th scope="col">지역</th><th scope="col">서울에서 편도</th><th scope="col">물</th><th scope="col">겨울 요금</th></tr></thead>' +
      '<tbody>' + rows + '</tbody></table></div>';
  }

  function hotSpringHeroHTML() {
    return '<figure class="article__figure">' +
      '<img src="../assets/photo-hotspring.jpg" alt="눈 내린 겨울 저녁, 따뜻한 등불이 비치는 노천 온천탕과 그 너머로 이어지는 눈 덮인 산" width="1400" height="1120">' +
      '<figcaption><span class="cap">겨울 저녁의 노천탕. 물 밖의 공기가 차가울수록 몸에 닿는 물의 온도는 오래 남는다.</span> <span class="credit">사진 · 시선마루 편집부 (이미지 생성)</span></figcaption>' +
      '</figure>';
  }

  function hotSpringArticleBody() {
    var parts = [];

    parts.push('<p>겨울이 깊어지면 몸이 먼저 앓습니다. 어깨가 굳고 발끝이 시리고, 밤에 한 번 더 이불을 당깁니다. 그때 사람들은 온천을 떠올립니다. 물이 무엇을 낫게 하는지 정확히 설명하기는 어려워도, 나오는 길에 걸음이 한결 가벼워진다는 것은 압니다.</p>');

    parts.push('<p>온천은 오래 사랑받아 온 만큼 저마다 사연이 있습니다. 왕이 피부병을 고치러 찾았다는 물, 멧돼지가 상처를 씻고 사라진 계곡에서 발견되었다는 물, 도시 한복판에서 3천 명이 함께 들어갈 수 있는 물. 같은 온천 여행이라도 물의 성질과 하루의 쓰임은 전혀 다릅니다. 어떤 곳은 오전에 들렀다 점심을 먹고 돌아오는 곳이고, 어떤 곳은 하루를 통째로 내어 주어야 하는 곳입니다. 아래 다섯 곳의 값과 시간을 그렇게 나누어 적었습니다.</p>');

    parts.push('<h3>한눈에 보기</h3>');
    parts.push(hotSpringTableHTML());
    parts.push('<p>다섯 곳은 값도 거리도 제각각입니다. 반나절에 다녀오는 수도권의 문턱 낮은 온천에서, 하루를 비워야 닿는 동해안의 원탕까지. 이 지면은 어디가 제일 좋은가가 아니라, 이번 겨울에 내가 무엇을 하러 물에 들어갈 것인가로 고르도록 다섯 개의 서로 다른 물을 골랐습니다.</p>');

    HOT_SPRINGS.forEach(function (e) {
      parts.push('<section class="evblock">');
      parts.push('<h3>' + e.name + ' <span class="h3-sub">' + e.sub + '</span></h3>');
      parts.push('<div class="evblock__info">');
      parts.push(e.lead);
      if (e.photo) {
        parts.push('<figure class="figure figure--inline">' +
          '<img src="' + e.photo + '" alt="' + e.photoAlt + '" width="' + e.photoW + '" height="' + e.photoH + '" loading="lazy">' +
          '<figcaption><span class="cap">' + e.photoCap + '</span> <span class="credit">' + e.photoCredit + '</span></figcaption>' +
          '</figure>');
      }
      parts.push(stageSpecHTML(e.spec));
      if (e.memo) parts.push('<p class="note">' + e.memo + '</p>');
      parts.push(hotSpringSrcHTML(e));
      parts.push('</div></section>');
    });

    parts.push('<h3>고를 때 확인할 것</h3>');
    parts.push('<ul>' +
      '<li><strong>요금은 날짜로 갈립니다</strong> — 도고는 12월 18일, 테르메덴은 12월 1일, 덕구온천의 스파월드는 12월 중순에 요금이 오릅니다. 겨울방학 첫 주말은 대개 성수기 값입니다.</li>' +
      '<li><strong>휴무일이 따로 있습니다</strong> — 수안보파크호텔 노천탕은 매월 넷째 주 화요일에 쉽니다. 이번 달로 치면 12월 22일입니다. 박물관과 미술관은 대부분 월요일에 닫습니다.</li>' +
      '<li><strong>준비물이 다릅니다</strong> — 테르메덴과 덕구온천 스파월드는 수영복이 있어야 들어갈 수 있고(덕구는 수영모까지), 나머지 대욕장은 목욕 도구만 있으면 됩니다. 수건과 가운 대여료가 따로 붙는 곳도 있습니다.</li>' +
      '<li><strong>몸이 불편한 사람과 간다면</strong> — 물이 뜨거운 곳(수안보 53℃, 허심청 45~56℃)은 오래 있기 어렵습니다. 반대로 테르메덴과 도고는 35~40℃의 풀이 넓어, 어르신과 아이가 번갈아 쉬기에 낫습니다.</li>' +
      '<li><strong>겨울 산책은 해를 보고 정하십시오</strong> — 덕구계곡 원탕은 왕복 두 시간 반입니다. 오후 늦게 오르면 내려오는 길이 어두워집니다.</li>' +
      '</ul>');

    parts.push('<h3>마루 끝에서</h3>');
    parts.push('<p>온천에 다녀온 사람들이 자주 하는 말이 있습니다. 물이 좋았다보다 거기서 걸었던 길이 좋았다는 말을 더 많이 합니다. 아마 온천 여행의 절반은 물 밖에 있는지도 모릅니다. 박물관 마당을 걷고, 계곡 다리를 건너고, 저녁에 몸에서 나는 유황 냄새를 맡으며 잠드는 일. 이번 겨울에는 물 하나를 정하고, 그 곁의 길 하나를 같이 정해 보시길 권합니다.</p>');

    parts.push('<p>값과 시간은 바뀌고, 사람의 사정도 바뀝니다. 출발 전에 시설의 공식 안내를 한 번 더 열어 보시고, 확인되지 않은 것은 전화로 물어보시길. 시선마루는 그렇게 확인한 것만 지면에 싣습니다.</p>');

    parts.push('<p class="note">이 기사는 2026년 12월 14일, 다섯 곳의 공식 누리집과 지방자치단체(충주시·부산시·동래구·이천시) 안내를 직접 열어 확인한 내용입니다. 요금은 할인 전 정가이고, 이동 시간은 12월 15일 오전 출발 기준으로 지도 경로를 조회한 값입니다. 확인되지 않은 값과 휴업·공사 중인 시설은 넣지 않았습니다. 시설 사진은 각 시설과 지자체가 공개한 안내 사진을 받아 실었습니다.</p>');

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
      photo: '../assets/kids/seoul-childrens-museum.jpg',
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
      photo: '../assets/kids/nmk-childrens-museum.jpg',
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
      photo: '../assets/kids/national-childrens-science-museum.jpg',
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
      photo: '../assets/kids/semoca-childrens-museum.png',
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
      photo: '../assets/kids/bookmuseum-bookium.jpg',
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
      '<img src="../assets/photo-kids-indoor.jpg" alt="겨울 오후의 밝은 창가, 나무 체험 탁자에 무릎을 꿇고 앉아 놀잇감을 만지고 있는 아이의 뒷모습" width="1400" height="933">' +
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
     2026 서초 송년음악회 〈크리스마스 in 서초〉 (12.19)
     ※ 2026-12-15 서초구청 보도자료(12. 3.)·행사예약 안내·서초구
       누리집 금요음악회 안내, 공식 포스터·프로그램지로 확인했습니다.
       확인되지 않은 값과 일정은 적지 않았습니다.
     --------------------------------------------------------- */
  function seochoChristmasFigureHTML() {
    return '<figure class="article__figure article__figure--posterhero">' +
      '<div class="posterhero">' +
        '<div class="posterhero__shot">' +
          '<img src="../assets/seocho-christmas-poster.jpg" alt="2026 서초 송년음악회 뮤지컬 갈라 〈크리스마스 in 서초〉 공식 포스터 — 눈 내린 겨울 마을의 크리스마스 트리와 선물 상자, 캐럴을 부르는 사람들, 가운데에 Christmas in Seocho" width="1000" height="1414">' +
        '</div>' +
        '<div class="posterhero__text">' +
          '<span class="posterhero__badge">12월 특집</span>' +
          '<p class="posterhero__label">2026 서초 송년음악회</p>' +
          '<p class="posterhero__title">뮤지컬 갈라<br>〈크리스마스 in 서초〉</p>' +
          '<p class="posterhero__note">1994년 신춘음악회로 시작해 1,300회를 넘긴 서초금요음악회의 연말 무대. 코원필하모닉 오케스트라의 성탄 연주 위에 다섯 뮤지컬 배우의 갈라와 캐럴이 얹힙니다.</p>' +
          '<p class="posterhero__meta">2026. 12. 19(토) 16:00 · 서초문화예술회관 아트홀<br>전체 관람가 · 전석 5,000원(서초구민 2,500원) · 645석 전석 매진</p>' +
        '</div>' +
      '</div>' +
      '<figcaption><span class="cap">표는 이미 다 나갔습니다. 12월 19일 아트홀의 645석은 서초구 행사예약 안내에서 매진으로 닫혀 있습니다.</span> <span class="credit">사진 · 서초구청 제공</span></figcaption>' +
    '</figure>';
  }

  function seochoChristmasArticleBody() {
    var parts = [];

    parts.push('<p>12월 19일 토요일 오후 네 시, 서초문화예술회관 아트홀. 645석이 이미 다 나갔습니다. 서초구 행사예약 안내에는 “전석 매진으로 인해 현장 예매는 진행되지 않습니다”라는 한 줄이 붙어 있습니다. 표를 구할 수 없는 공연을 지면에 올리는 이유는, 이 무대가 한 해의 마지막 행사가 아니라 32년째 이어진 자리의 연말이기 때문입니다.</p>');

    parts.push('<h3>1994년 3월의 금요일, 그리고 관객들</h3>');
    parts.push('<p>서초금요음악회는 1994년 3월 신춘음악회로 처음 문을 열었습니다. 오랜 세월 누구나 무료로 문턱 없이 드나들던 열린 음악회였습니다. 최근 노쇼를 방지하고 최소한의 질서를 지키기 위해 5,000원(서초구민 2,500원)의 작은 입장료를 받기 시작했지만, 이 무대를 32년 동안 살려온 진짜 힘은 요금표에 있지 않습니다.</p>');
    parts.push('<p>비가 오나 눈이 오나 매주 금요일 저녁이면 서초문화예술회관 아트홀 645석을 가득 채워 준 서초구민들과 관객들의 발걸음이 있었습니다. 2026년 9월 제1,300회를 넘기기까지, 무대 위 예술가들을 부르고 박수를 보낸 것은 언제나 그 객석이었습니다. 12월 19일의 무대는 그 32년의 시간과 1,300회의 금요일을 함께 만든 관객들을 위한 송년 자리입니다.</p>');

    parts.push('<h3>1부, 겨울 저녁의 오케스트라</h3>');
    parts.push('<p>1부는 코원필하모닉 오케스트라가 맡습니다. 차이콥스키의 〈잠자는 숲속의 미녀〉 왈츠와 “사탕요정의 춤”, 르로이 앤더슨의 “타자기”·“썰매 타기”·“크리스마스 페스티벌”, 영화 〈나 홀로 집에〉의 “Somewhere in My Memory”가 겨울 저녁의 문을 엽니다.</p>');
    parts.push('<p>2020년 젊은 연주자들이 모여 창단한 단체로, 작곡가의 나라를 따라가는 “음악여행 프로젝트”와 자연을 주제로 한 기획 연주 “THE NATURE”를 무대에 올려 왔습니다. 지휘는 빈 국립음대에서 학사와 예술석사를 마치고 비엔나 챔버오케스트라 등을 지휘한 최현이가 맡습니다.</p>');

    parts.push('<h3>2부, 오케스트라와 함께 서는 뮤지컬</h3>');
    parts.push('<p>2부는 뮤지컬 갈라입니다. 마이클 리, 백형훈, 임정모, 윤형렬, 박혜민이 오케스트라와 한 무대에 섭니다. 〈지킬앤하이드〉의 “This is the moment”로 시작해 〈엘리자벳〉 “나는 나만의 것”, 〈웃는 남자〉 “모두의 세상”, 〈프랑켄슈타인〉 “너의 꿈 속에서”, 〈드라큘라〉 “Loving you keeps me alive”, 〈오페라의 유령〉 “Till I hear you sing”, 〈라스트키스〉 “내일로 가는 계단”이 이어집니다.</p>');
    parts.push('<p>잠깐 숨을 고른 뒤에는 〈위대한 쇼맨〉 “The greatest show”, 〈위키드〉 “Defying Gravity”, 〈데스노트〉 “키라”, 〈노트르담 드 파리〉 “Belle”, 〈아이다〉 “My strongest Suit”, 〈킹키부츠〉 “Land of Lola”, 〈렌트〉 “Seasons of love”가 무대를 채우고, “Must have love”와 “O holy night”로 닫습니다. 갈라의 끝이 캐럴인 것은 이 밤이 한 해를 보내는 자리이기 때문입니다.</p>');

    parts.push('<p>다섯 배우가 서는 자리는 각자의 이력이 겹치는 지점입니다. 마이클 리는 〈에비타〉와 〈지저스 크라이스트 수퍼스타〉, 〈노트르담 드 파리〉를 오갔고, 백형훈은 〈두도시이야기〉와 〈킹키부츠〉, 〈명성황후〉에서 무대를 지켰습니다. 임정모는 〈레베카〉·〈데스노트〉·〈드라큘라〉에서, 윤형렬은 〈안나 카레니나〉·〈에비타〉·〈원스〉에서, 박혜민은 〈브람스〉·〈싯다르타〉에서 중심 역을 맡아 왔습니다. 32년 동안 구민들이 아껴온 무대에 국내 정상급 배우들이 기꺼이 화답하는 자리입니다.</p>');

    parts.push('<figure class="figure figure--pair">' +
      '<div class="figure__pair">' +
        '<div><img src="../assets/seocho-christmas-cast.jpg" alt="출연진 소개 — 코원필하모닉 오케스트라와 지휘자 최현이, 마이클 리·백형훈·임정모·윤형렬·박혜민의 프로필 사진과 주요 출연작" width="1100" height="1100" loading="lazy"><span class="figure__label">출연진</span></div>' +
        '<div><img src="../assets/seocho-christmas-program.jpg" alt="전체 프로그램 — 1부 오케스트라 여섯 곡, 2부 뮤지컬 갈라와 캐럴 열여섯 곡" width="1100" height="1100" loading="lazy"><span class="figure__label">프로그램</span></div>' +
      '</div>' +
      '<figcaption><span class="cap">왼쪽은 무대에 서는 사람들, 오른쪽은 1부와 2부의 전체 프로그램. 프로그램은 당일 사정에 따라 바뀔 수 있습니다.</span> <span class="credit">사진 · 서초구청 제공</span></figcaption>' +
    '</figure>');

    parts.push('<h3>1,300회를 함께한 사람들</h3>');
    parts.push('<p>무대 밖에도 두 가지가 마련되어 있습니다. 공연 말미에는 좌석번호 추첨으로 선물을 나눕니다. 그리고 1,300회를 기념해 지난 9월부터 11월까지 이어진 “서초금요음악회와의 소중한 추억” 사연 공모의 당첨자 20명이 이날 객석에 초대됩니다. 32년 사이 이 음악회에서 무엇을 보았는지 적어 낸 사람들이, 마지막 밤에 자기 자리를 받는 셈입니다.</p>');
    parts.push('<p>전성수 서초구청장은 이 공연이 “가족과 함께 특별한 추억을 만드는 시간”이 되기를 바란다면서 “일상 속에서 문화예술을 가까이 누릴 수 있는 문화도시 서초를 만들어 나가겠다”고 말했습니다. 한 번의 화려한 축제보다 어려운 것은, 주민들이 비가 오나 눈이 오나 찾을 수 있도록 32년 동안 자리를 지켜온 일입니다. 그리고 645석 전석 매진은 그 세월 동안 이 무대를 자기 삶의 일부로 여겨온 관객들이 보낸 가장 뜨거운 화답입니다.</p>');

    parts.push('<h3>표가 없어도 남는 것</h3>');
    parts.push('<p>연말의 문화행사는 화려함으로 기억되기 쉽습니다. 조명이 많고, 초대하는 이름이 크고, 한 번 열리고 닫힙니다. 서초금요음악회가 32년 동안 남긴 것은 그 반대입니다. 눈이 오나 비가 오나 객석을 채워 온 주민들이 있었기에, 다음 금요일에도 같은 시간에 문을 열 수 있다는 약속. 표가 다 나간 이번 무대에서도 독자가 마음에 담아갈 것은 32년 동안 이 무대를 지켜낸 관객들의 발걸음입니다.</p>');

    parts.push('<p>공연은 전체 관람가입니다. 선예매로 잡은 자리는 당일 예매자와 동반자 모두 서초구민임을 확인하는 신분증을 지참해야 하고, 국가유공자·수급자·차상위계층·장애인·저소득 한부모가족 할인을 받은 관객도 증빙 서류를 함께 챙기셔야 합니다. 표는 전석 매진으로 현장 판매가 없습니다. 문의는 서초구 문화관광과(02-2155-6208)나 서초구청 누리집으로 하시면 됩니다.</p>');

    parts.push('<p class="note">이 기사는 2026년 12월 15일 서초구청 보도자료(12. 3.)와 행사예약 안내, 서초구 누리집의 금요음악회 안내, 공식 포스터와 프로그램지로 확인해 썼습니다. 프로그램은 당일 사정에 따라 바뀔 수 있습니다. 요금은 전석 5,000원, 서초구민 2,500원 등이며, 표는 이미 매진되어 현장에서 팔지 않습니다.</p>');

    parts.push('<p class="src">확인한 페이지 · <a href="https://www.seocho.go.kr/site/seocho/ex/bbs/View.do?bcIdx=413033&amp;cbIdx=61" target="_blank" rel="noopener noreferrer">서초구청 보도자료 「크리스마스 in 서초 개최」 (2026. 12. 3.)</a> · <a href="https://www.seocho.go.kr/site/seocho/ex/reservation/re00403.do?riIdx=04021600" target="_blank" rel="noopener noreferrer">서초구 행사예약 「2026 서초 송년음악회: 크리스마스 in 서초」 (전석 매진 안내)</a></p>');

    parts.push('<p class="sign">— 시선마루 편집부 (AI 자료 지원 · 최하진 감수) · 2026. 12. 15.</p>');

    return parts.join('');
  }

  /* ---------------------------------------------------------
     특집 · 비 오는 날이 예쁜 서울 카페 다섯 곳 (2026년 12월)
     ※ 2026-12-16 확인한 조사 노트(영업시간·값·교통)를 바탕으로 정리했습니다.
       그림은 실제 촬영 사진이 아니라 각 공간의 분위기를 살려 새로 만든 이미지입니다.
     --------------------------------------------------------- */
  var RAINY_CAFES = [
    {
      name: '수연산방',
      sub: '성북동 · 한옥 마루에 내리는 빗소리',
      photo: '../assets/photo-rainy-cafe-01-suyeonsanbang.jpg',
      photoAlt: '비 오는 한옥 찻집의 마루 — 처마 끝에서 빗방울이 떨어지고, 마른 장독과 나무가 있는 돌 깔린 마당 너머로 기와집이 보인다. 마루 위 낮은 상에는 전통차와 노란 단호박 범벅이 놓여 있다',
      photoCap: '처마 끝에서 떨어지는 빗방울, 젖은 마당, 마루 위의 차 한 잔. 비 오는 날 이 집은 마루에 앉는 자리부터가 다르다.',
      lead: '<p>성북동 골목 안쪽, 소설가 상허 이태준이 살던 한옥이다. 1998년부터 외종손녀가 이 집을 찻집으로 열어 오늘에 이르렀다. 아메리카노는 없다. 전통차와 죽, 계절 빙수가 메뉴의 거의 전부다.</p>' +
        '<p>비 오는 날이면 마루에 앉고 싶어지는 곳이다. 처마 끝에서 떨어지는 빗방울을 정면으로 마주하고 있으면 마당의 나무와 기와지붕이 한 폭의 그림처럼 젖어 든다. 마당에는 돌이 깔려 있어 비가 와도 신발이 젖을 일이 적다. 본채의 사랑방과 안방, 마루, 마당의 정자, 별관 북카페 ‘구인회’까지 자리가 나뉘어 있다.</p>',
      spec: [
        ['주소', '서울 성북구 성북로26길 8 (상허 이태준 가옥) · 02-764-1736'],
        ['영업시간·휴무', '수~금 11:30~17:50 / 토·일 11:30~19:50 (라스트오더 약 17:00·19:00) · 월·화 휴무'],
        ['찾아가는 길', '4호선 한성대입구역 6번 출구에서 지선버스 1111(성북동 방면) 2정거장, 동방문화대학원대 하차 약 8분. 도보로는 약 24분(1.4km). 1112·2112번도 이용할 수 있다.'],
        ['대표 메뉴·값', '단호박 빙수 16,000원 / 단호박 범벅 16,500원 / 대추쌍화차 15,500원 / 쌍화차 13,500원 / 국산 수제 단팥죽 15,500원 (1인 1메뉴)'],
        ['알아 둘 것', '웨이팅은 현장에 이름을 적고 전화 안내를 받는 방식. 만석 시 이용 시간은 2시간으로 제한된다. 주차 공간은 적다.']
      ],
      src: [
        { u: 'https://korean.visitseoul.net/restaurants/%EC%88%98%EC%97%B0%EC%82%B0%EB%B0%A9/KOP000979', t: '서울시 관광 안내' },
        { u: 'https://www.instagram.com/sooyeonsanbang/', t: '수연산방 인스타그램' },
        { u: 'http://place.map.kakao.com/7940056', t: '카카오맵' }
      ]
    },
    {
      name: '산모퉁이',
      sub: '부암동 · 안개 낀 인왕산을 담는 삼면 통창',
      photo: '../assets/photo-rainy-cafe-02-sanmotungi.jpg',
      photoAlt: '산모퉁이의 2층 삼면 통창 — 창밖으로 안개에 반쯤 숨은 인왕산과 동네 지붕들이 보이고, 창가 나무 테이블에는 김이 오르는 커피와 케이크 한 조각이 놓여 있다',
      photoCap: '비 오는 날의 삼면 통창. 안개에 반쯤 숨은 인왕산이 창을 가득 채운다.',
      lead: '<p>인왕산 자락 높은 곳, 백석동길의 가파른 오르막을 지나 만나는 카페다. 2층의 삼면 통창과 정원, 테라스가 산을 향해 열려 있다. 맑은 날에는 서울의 지붕들이, 비나 눈이 오는 날에는 안개에 반쯤 숨은 인왕산이 창을 가득 채운다.</p>' +
        '<p>영업시간은 서울시 관광 안내 기준으로 매일 11:00~18:50(라스트오더 18:20)이지만, 지도 서비스에는 19:50까지로 적힌 곳도 있다. 늦은 오후에 찾을 계획이라면 전화로 한 번 확인하는 편이 안전하다. 드라마 「커피프린스 1호점」의 촬영지로도 알려져 있다.</p>',
      spec: [
        ['주소', '서울 종로구 백석동길 153 · 02-391-4737'],
        ['영업시간·휴무', '매일 11:00~18:50 (라스트오더 18:20) — 서울시 관광 안내 기준. 지도에는 19:50까지로 적힌 곳도 있어 늦은 방문 전 전화 확인 권장 · 명절 당일 휴무'],
        ['찾아가는 길', '3호선 경복궁역 3번 출구에서 지선버스 1020번(정릉 방면) 5정거장, 자하문고개(시인 윤동주 언덕) 하차 후 도보 6분(352m), 약 16분. 가파른 오르막이라 택시를 타는 사람도 많다. 주차 공터에 10대 정도.'],
        ['대표 메뉴·값', '아메리카노 8,000원 / 카페라떼·카푸치노 9,000원 / 오설록 세작·캐모마일 10,000원 / 케이크 8,000원'],
        ['알아 둘 것', '2층 삼면 통창과 정원·테라스. 비·눈 오는 날 안개 낀 산이 창을 가득 채운다.']
      ],
      src: [
        { u: 'https://korean.visitseoul.net/restaurants/%EC%82%B0%EB%AA%A8%ED%89%81%EC%9D%B4/KOP011529', t: '서울시 관광 안내' },
        { u: 'http://place.map.kakao.com/7912367', t: '카카오맵' }
      ]
    },
    {
      name: '대림창고 갤러리',
      sub: '성수동 · 박공 유리지붕에 떨어지는 빗방울',
      photo: '../assets/photo-rainy-cafe-03-daelimchanggo.jpg',
      photoAlt: '성수동 대림창고 갤러리의 넓은 홀 — 콘크리트 벽과 철제 골조 위로 박공 모양의 유리지붕이 높이 솟아 있고, 젖은 듯 빛나는 바닥과 나무 테이블, 큰 화분들이 놓여 있다',
      photoCap: '높이 솟은 박공 유리지붕과 콘크리트 홀. 비가 오면 지붕에 부딪히는 빗소리가 홀 전체에 퍼진다.',
      lead: '<p>1970년대 정미소를 거쳐 1990년대 창고로 쓰이던 건물을 2011년 갤러리 카페로 고친 곳이다. 철제 골조와 박공 모양의 유리지붕이 그대로 남아 있다. 그래서 비 오는 날 이곳의 소리는 또렷하다. 유리지붕에 빗방울이 부딪히는 소리가 넓은 홀 전체를 채운다.</p>' +
        '<p>성수역에서 걸어 4분이면 닿는다. 커피와 빵의 종류가 많고 늦은 밤까지 문을 열어, 비 오는 저녁의 마지막 코스로 들르기에도 좋다. 예약은 받지 않고 주차장도 없으며, 주말에는 자리가 일찍 차는 편이다.</p>',
      spec: [
        ['주소', '서울 성동구 성수이로 78 · 0507-1390-9669'],
        ['영업시간·휴무', '매일 11:00~22:00 (라스트오더 21:30) · 연중무휴'],
        ['찾아가는 길', '2호선 성수역 3번 출구에서 도보 4분(320m)'],
        ['대표 메뉴·값', '아메리카노 6,500원 / 카페라떼 7,200원 / 아인슈페너 7,500원 / 유기농 딸기우유 9,500원 / 소금빵 4,000원 / 딸기 생크림 크루아상 9,900원 / 티라미수·바스크치즈케이크 9,900원'],
        ['알아 둘 것', '예약 불가, 주차 불가. 주말에는 만석이 잦다.']
      ],
      src: [
        { u: 'https://m.place.naver.com/restaurant/37910590/home', t: '네이버 플레이스' },
        { u: 'https://www.instagram.com/daelimchanggo_gallery', t: '대림창고 갤러리 인스타그램' },
        { u: 'http://place.map.kakao.com/1128989913', t: '카카오맵' }
      ]
    },
    {
      name: '코리코 카페 연남점',
      sub: '연남동 · 비 젖은 정원을 마주한 창가',
      photo: '../assets/photo-rainy-cafe-04-koriko-yeonnam.jpg',
      photoAlt: '우드 톤의 카페 안 — 큰 창 너머로 비에 젖은 정원이 보이고, 창가에는 화분들과 천장에서 내려온 랜턴 조명이 있으며, 나무 테이블 위에는 라떼 한 잔과 쿠키 머그 타르트가 놓여 있다',
      photoCap: '천장에서 내려온 랜턴과 창가의 화분들. 창밖의 젖은 정원은 비 오는 날에 가장 가까워진다.',
      lead: '<p>스튜디오 지브리 애니메이션 「마녀배달부 키키」를 테마로 꾸민 카페다. 우드 톤의 실내에 큰 창과 매달린 랜턴, 화분이 놓여 있고 창 밖으로는 작은 정원이 이어진다. 비가 오면 정원의 잎과 돌길이 젖고, 실내의 불빛은 한층 따뜻해 보인다.</p>' +
        '<p>홍대입구역에서 걸어 18분쯤 들어가야 하는 곳이라, 비 오는 날 산책 삼아 걷기 좋다. 대기가 있으면 이용 시간이 1시간 30분으로 제한되고, 두 사람이 앉기 좋은 자리가 많다. 주차는 할 수 없다.</p>',
      spec: [
        ['주소', '서울 마포구 성미산로 165-7 (대원미디어 연남점 1층) · 02-338-8865'],
        ['영업시간·휴무', '매일 10:00~19:00 (라스트오더 18:30, 더치베이비·퐁당쇼콜라·미트파이 18:00 마감) · 휴무 없음(임시휴무 공지 확인)'],
        ['찾아가는 길', '2호선·공항철도·경의중앙선 홍대입구역 3번 출구에서 도보 약 18분(1.2km)'],
        ['대표 메뉴·값', '아이스 아메리카노 6,000~7,000원(자료마다 차이) / 아이스 바닐라라떼 7,000원 / 쿠키 머그 타르트 8,900원 / 더치베이비 14,800~15,800원 / 브런치 파이 세트 19,800원 (1인 1음료)'],
        ['알아 둘 것', '대기 시 이용 시간 1시간 30분 제한. 2인석 위주이고 주차는 없다.']
      ],
      src: [
        { u: 'https://www.instagram.com/cafe_koriko', t: '코리코 카페 인스타그램' },
        { u: 'http://place.map.kakao.com/1752364878', t: '카카오맵' }
      ]
    },
    {
      name: '바이닐 한강',
      sub: '자양동 · 한강과 다리를 보는 3층 창가',
      photo: '../assets/photo-rainy-cafe-05-vinyl-hangang.jpg',
      photoAlt: '한강 위 건물 3층의 카페 — 큰 통창으로 비에 젖은 한강과 다리가 안개 너머로 보이고, 나무 테이블 위에는 턴테이블과 LP 재킷, 헤드폰, 차 한 잔이 놓여 있다',
      photoCap: '턴테이블과 헤드폰, 그리고 창밖의 한강. 음악과 풍경을 함께 고르는 자리다.',
      lead: '<p>뚝섬한강공원, 물 위에 떠 있는 건물의 3층에 있다. 통창으로 한강과 청담대교가 정면으로 들어온다. 비 오는 날에는 강과 다리가 안개 속에 가라앉아 창의 풍경이 한층 깊어진다.</p>' +
        '<p>자리마다 턴테이블과 헤드폰이 놓여 있다. 약 5,000장의 LP 가운데 한 사람당 한 장, 한 번에 세 장까지 직접 골라 들을 수 있다. 이용료 1인 18,900원에는 기본 음료 한 잔이 포함된다. 만석이면 이용 시간이 2시간으로 제한되고, 캐치테이블로 원격 줄서기를 할 수 있다.</p>',
      spec: [
        ['주소', '서울 광진구 강변북로 2216 3층 (한강버스 뚝섬선착장·아리랑 하우스) · 0507-1472-8231'],
        ['영업시간·휴무', '월~목 10:00~22:00 (라스트오더 21:00) / 금~일 10:00~23:00 (라스트오더 22:00) · 별도 휴무 표기 없음'],
        ['찾아가는 길', '7호선 자양역 2번 출구에서 293m, 도보 4~5분. 한강버스 뚝섬선착장으로도 올 수 있다. 뚝섬한강공원 공영주차장(30분 1,000원, 이후 10분당 200원)'],
        ['이용료·음료', '1인 18,900원 (기본 음료 1잔 포함). 추가 음료 3,500원 / 맥주 8,000원 / 하우스 와인 7,000원 / 위스키·코냑 10,000원'],
        ['알아 둘 것', '만석 시 이용 시간 2시간 제한. 캐치테이블 원격 웨이팅을 운영한다.']
      ],
      src: [
        { u: 'https://www.instagram.com/vinyl_hanriver/', t: '바이닐 한강 인스타그램' },
        { u: 'http://place.map.kakao.com/1846062551', t: '카카오맵' }
      ]
    }
  ];

  function rainyCafeSrcHTML(e) {
    return '<p class="src">확인한 페이지 · ' + e.src.map(function (s) {
      return '<a href="' + s.u + '" target="_blank" rel="noopener noreferrer">' + s.t + '</a>';
    }).join(' · ') + '</p>';
  }

  function rainyCafeHeroHTML() {
    return '<figure class="article__figure">' +
      '<img src="../assets/hero-rainy-cafe-seoul.jpg" alt="비 오는 서울의 한옥 기와지붕과 안개 낀 산을 카페 창가에 기대어 바라보는 수채화 — 창턱에는 김이 오르는 차 한 잔과 화분이 놓여 있다" width="1600" height="1000">' +
      '<figcaption><span class="cap">창밖에는 기와지붕과 안개 낀 산, 창 안에는 김이 오르는 차 한 잔. 비 오는 날의 서울은 이렇게 창가에서 천천히 흐른다.</span> <span class="credit">그림 · 시선마루 편집부 (이미지 생성)</span></figcaption>' +
      '</figure>';
  }

  function rainyCafeTableHTML() {
    var rows = RAINY_CAFES.map(function (e, i) {
      var rows2 = [
        ['수연산방', '성북동', '한옥 마루와 처마의 빗소리', '수~금 11:30~17:50 / 토·일 11:30~19:50 (월·화 휴무)', '단호박 범벅 16,500원 · 쌍화차 13,500원'],
        ['산모퉁이', '부암동', '안개 낀 인왕산을 담은 삼면 통창', '매일 11:00~18:50 (라스트오더 18:20)', '아메리카노 8,000원 · 카페라떼 9,000원'],
        ['대림창고 갤러리', '성수동', '박공 유리지붕에 떨어지는 빗방울', '매일 11:00~22:00 (휴무 없음)', '아메리카노 6,500원 · 아인슈페너 7,500원'],
        ['코리코 카페 연남점', '연남동', '비 젖은 정원을 마주한 창가와 랜턴', '매일 10:00~19:00', '아이스 아메리카노 6,000~7,000원 · 쿠키 머그 타르트 8,900원'],
        ['바이닐 한강', '자양동', '한강과 다리를 보는 3층 통창, 자리마다 턴테이블', '월~목 10:00~22:00 / 금~일 10:00~23:00', '1인 18,900원 (기본 음료 1잔 포함)']
      ][i];
      return '<tr><td data-label="카페"><strong>' + rows2[0] + '</strong></td>' +
        '<td data-label="동네">' + rows2[1] + '</td>' +
        '<td data-label="비 오는 날의 자리">' + rows2[2] + '</td>' +
        '<td data-label="영업시간">' + rows2[3] + '</td>' +
        '<td data-label="한 잔·값">' + rows2[4] + '</td></tr>';
    }).join('');
    return '<div class="table-wrap"><table>' +
      '<thead><tr><th scope="col">카페</th><th scope="col">동네</th><th scope="col">비 오는 날의 자리</th><th scope="col">영업시간</th><th scope="col">한 잔·값</th></tr></thead>' +
      '<tbody>' + rows + '</tbody></table></div>';
  }

  function rainyCafeArticleBody() {
    var parts = [];

    parts.push('<p>비 오는 날 서울은 조금 다르게 보인다. 우산을 접고 창가에 앉으면, 평소에는 그냥 지나치던 기와지붕과 나무와 산이 젖은 윤기를 내며 가까워진다. 빗소리는 말수를 줄인다. 그리고 창밖을 이리저리 옮겨 보는 것만으로도 한두 시간이 지난다.</p>');

    parts.push('<p>다섯 곳을 골랐다. 성북동 한옥의 마루, 부암동 산자락의 삼면 통창, 성수동 창고의 유리지붕, 연남동 정원을 마주한 창가, 자양동 한강 위의 턴테이블. 모두 겨울에도 문을 열고, 비 오는 날이면 다른 날보다 한 번 더 가고 싶어지는 자리들이다. 값과 시간은 2026년 12월 16일 확인한 기준이며, 자료마다 다르게 적힌 항목은 그 사실을 밝혀 두었다.</p>');

    parts.push('<h3>한눈에 보기</h3>');
    parts.push(rainyCafeTableHTML());
    parts.push('<p>다섯 곳의 성격은 꽤 다르다. 차 한 잔의 시간이 중심인 곳이 있고, 커피와 빵이 중심인 곳이 있으며, 음악을 고르는 일까지 온전히 손님의 몫인 곳이 있다. 오늘의 기분에 따라 고르면 되겠다.</p>');

    RAINY_CAFES.forEach(function (e) {
      parts.push('<section class="evblock">');
      parts.push('<h3>' + e.name + ' <span class="h3-sub">' + e.sub + '</span></h3>');
      parts.push('<div class="evblock__info">');
      parts.push(e.lead);
      parts.push('<figure class="figure figure--inline">' +
        '<img src="' + e.photo + '" alt="' + e.photoAlt + '" width="1400" height="933" loading="lazy">' +
        '<figcaption><span class="cap">' + e.photoCap + '</span> <span class="credit">그림 · 시선마루 편집부 (이미지 생성)</span></figcaption>' +
        '</figure>');
      parts.push(stageSpecHTML(e.spec));
      parts.push(rainyCafeSrcHTML(e));
      parts.push('</div></section>');
    });

    parts.push('<h3>마루 끝에서</h3>');
    parts.push('<p>비 오는 날 카페에 간다는 것은, 사실 풍경을 보러 가는 일에 가깝다. 창 하나가 그날의 자리를 정하고, 빗소리가 대화의 속도를 늦춘다. 다섯 곳 모두 겨울에 문을 열지만 연휴와 임시휴무, 계절 메뉴는 달라질 수 있다. 출발 전에 한 번 더 확인하시길.</p>');

    parts.push('<p class="note">이 기사는 2026년 12월 16일 각 카페의 공식 채널과 지도·관광 안내를 대조해 정리했습니다. 영업시간과 값은 카페 사정에 따라 바뀔 수 있습니다. 이 기사의 그림은 각 공간을 직접 촬영한 사진이 아니라, 분위기를 살려 새로 만든 이미지입니다. 실제 공간의 모습과는 다를 수 있습니다.</p>');

    parts.push('<p class="sign">— 정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수) · 2026. 12. 16.</p>');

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
  var WEEKEND_STAGE_BODY = "<p>12월 셋째 주말, 서울은 영하로 내려간다. 토요일 낮 최고 0도, 일요일은 3도에 눈발이 섞인다는 예보다. 바깥에 오래 서 있기 어려운 날, 문을 여는 방들이 있다. 서초 예술의전당의 콘서트홀과 오페라극장, 남산 자락의 해오름극장, 대학로 소극장, 구의동 골목의 50석 살롱. 이번 주말 무대 다섯 편을 골랐고, 아이 손을 잡고 갈 발레 한 편을 더 붙였다. 값과 남은 자리까지 12월 17일 오후에 다시 확인했다.</p>\n<span class=\"wxcredit\"><a href=\"https://developer.apple.com/weatherkit/data-source-attribution/\" rel=\"nofollow noopener\">&#xF8FF; Weather</a></span>\n\n<p>표는 하루 사이에도 움직인다. 확인한 시각을 함께 적어 두었으니 예매 직전에 한 번 더 보시길.</p>\n\n<div class=\"tablewrap\">\n  <table class=\"overview\">\n    <caption>한눈에 보기 · 12월 19~20일</caption>\n    <thead>\n      <tr>\n        <th scope=\"col\">공연</th>\n        <th scope=\"col\">회차</th>\n        <th scope=\"col\">값</th>\n        <th scope=\"col\">예매 현황 (12/17 오후)</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <th scope=\"row\">예술의전당 토요콘서트 〈프리뷰 베토벤 — 장엄 미사〉</th>\n        <td>19일 17:00</td>\n        <td>40,000 / 20,000</td>\n        <td>예매 진행 중, 좌석 수는 로그인 후 확인</td>\n      </tr>\n      <tr>\n        <th scope=\"row\">연극 〈바닷마을 다이어리〉</th>\n        <td>19일 15:00·19:30<br />20일 14:00·18:30</td>\n        <td>R 88,000 / S 77,000 / A 55,000<br />프리뷰 40% → R 52,800 · A 33,000</td>\n        <td>19일 19:30 R110·S20·A2<br />20일 14:00 R15·S19·A3</td>\n      </tr>\n      <tr>\n        <th scope=\"row\">뮤지컬 〈하트셉수트〉</th>\n        <td>19일 19:00(개막)<br />20일 18:00</td>\n        <td>R 70,000 / S 50,000<br />프리뷰 40% → R 42,000 · S 30,000</td>\n        <td>19일 R15·S13<br />20일 R32·S16</td>\n      </tr>\n      <tr>\n        <th scope=\"row\">국립무용단 〈향연〉</th>\n        <td>19일·20일 15:00</td>\n        <td>VIP 70,000 / R 50,000 / S 30,000 / A 20,000</td>\n        <td>19일 A석 12석<br />20일 A석 29석</td>\n      </tr>\n      <tr>\n        <th scope=\"row\">살롱오페라 〈사랑의 묘약〉</th>\n        <td>19일 19:30<br />20일 17:30(폐막)</td>\n        <td>전석 30,000</td>\n        <td>두 회차 매진<br />(18일 19:30 · 14석)</td>\n      </tr>\n      <tr>\n        <th scope=\"row\">국립발레단 〈호두까기인형〉</th>\n        <td>19일 14:00·18:30<br />20일 14:00·18:30</td>\n        <td>R 120,000 / S 100,000 / A 60,000<br />B 30,000 / C 10,000<br />48개월~만 12세 30%(C석 제외)</td>\n        <td>예매 진행 중, 좌석 수는 로그인 후 확인</td>\n      </tr>\n    </tbody>\n  </table>\n</div>\n\n<h3>베토벤, 한 해의 끝에서</h3>\n<figure class=\"figure figure--inline figure--stage\" data-stage=\"beethoven\">\n  <img src=\"../assets/weekend-stage-beethoven.jpg\" alt=\"따뜻한 조명 아래 오케스트라와 대규모 합창단이 함께 선 콘서트홀 무대를 객석 뒤에서 바라본 수채화 일러스트\" width=\"1344\" height=\"756\" loading=\"lazy\">\n  <figcaption><span class=\"cap\">합창과 오케스트라가 한자리에 서는 밤. 3층석 2만 원의 자리에서도 무대 전체가 한눈에 들어온다.</span> <span class=\"credit\">일러스트 · 시선마루 편집부</span></figcaption>\n</figure>\n\n<div class=\"spec\">\n  <div class=\"spec__row\"><div class=\"spec__key\">일시</div><div>12월 19일(토) 오후 5시 · 90분</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">장소</div><div>예술의전당 콘서트홀 — 서울 서초구 남부순환로 2406</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>일반석 40,000원 · 3층석 20,000원 (관람석 2,505석)</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">출연</div><div>지휘·해설 장윤성 · 소프라노 박재은 · 메조소프라노 신성희 · 테너 김정훈 · 베이스 송일도 · 노이오페라코러스 · 경기필하모닉오케스트라</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">프로그램</div><div>베토벤 〈장엄 미사〉 D장조 Op.123</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매·문의</div><div>예술의전당 홈페이지(sac.or.kr) · 1668-1352 · NOL 티켓. 좌석 잔여는 예매 화면에서 확인(로그인 필요)</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">관람</div><div>초등학생 이상 · 지연 관객은 중간 입장 없음</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">가는 길</div><div>3호선 남부터미널(예술의전당)역 5번 출구에서 걸어 5~10분, 또는 마을버스 서초22</div></div>\n</div>\n\n<p>2월부터 이어온 ‘2026 프리뷰 베토벤’의 마지막 무대다. 2027년 서거 200주년을 앞두고 교향곡과 협주곡을 차례로 세워 온 여정을, 독창 네 사람과 대규모 합창으로 닫는다. 지휘자 장윤성이 해설을 곁들이니 이 곡을 처음 듣는 사람도 흐름을 놓치지 않는다. 『장엄 미사』는 베토벤이 삶의 후반기에 완성한 작품이다. 신앙의 언어로 쓰였지만, 끝까지 남는 것은 인간을 향한 간절함이다.</p>\n\n<p>올해부터 토요콘서트는 오전 11시에서 오후 5시로 시간을 옮겼다. 해가 진 뒤 시작하는 음악회라 귀가 시간을 생각해야 하고, 늦으면 중간에 들여보내 주지 않는다. 넉넉히 20분은 일찍 도착하는 편이 좋다. 3층석이 2만 원이니, 서초에서 한 해를 정리하는 마음으로 앉아 있기 좋은 값이다.</p>\n\n<h3>바다가 보이는 집, 세 번째 겨울</h3>\n<figure class=\"figure figure--inline figure--stage\" data-stage=\"seaside\">\n  <img src=\"../assets/weekend-stage-seaside.jpg\" alt=\"눈 내리는 겨울 바닷가의 목조 주택, 창문마다 따뜻한 불이 켜지고 그 안에 네 여인이 둘러앉은 수채화 일러스트\" width=\"1344\" height=\"756\" loading=\"lazy\">\n  <figcaption><span class=\"cap\">바다가 보이는 집, 그 안에 모인 네 자매. 눈 내리는 저녁 창문마다 불이 켜진다.</span> <span class=\"credit\">일러스트 · 시선마루 편집부</span></figcaption>\n</figure>\n\n<div class=\"spec\">\n  <div class=\"spec__row\"><div class=\"spec__key\">일시</div><div>12월 19일(토) 15:00·19:30 / 12월 20일(일) 14:00·18:30 · 110분, 인터미션 없음</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">장소</div><div>예술의전당 자유소극장 (같은 캠퍼스 안)</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>R석 88,000원 · S석 77,000원(2층 발코니 시야제한석, ‘시야제한 50%’ 권종 38,500원) · A석 55,000원</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">할인</div><div>프리뷰 40% — R석 52,800원 · A석 33,000원 (1인 4매). 같은 40%의 타임세일도 12월 20일까지 예매분에 적용</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">출연</div><div>사치 역 박효주·장희진·전소민 / 요시노 역 김재경·서예화·김려은 / 치카 역 류이재·소주연·이사계 / 스즈 역 유나·임하윤·김소율 · 연출 이준우 · 각색 황정은</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매 가능 좌석</div><div>12/17 오후 NOL 기준 — 19일 15:00 R48·S20·A1 / 19:30 R110·S20·A2 · 20일 14:00 R15·S19·A3 / 18:30 R125·S20·A8</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매·문의</div><div>NOL 티켓 1644-2620 · 예술의전당</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">관람</div><div>초등학생 이상</div></div>\n</div>\n\n<p>12월 17일 개막한 세 번째 시즌이다. 2023년 초연, 2025년 재연을 거쳐 다시 올린 무대에 황정은이 각색으로, 이준우가 연출로 이름을 얹었다. 바다가 보이는 가마쿠라 집에 네 자매가 살고, 막내가 들어오면서 생기는 일을 담담하게 따라간다. 사건을 크게 만들지 않고 사람 사이의 온도로 가는 작품이라, 문장의 결을 보는 사람에게 오래 남는다.</p>\n\n<p>이번 주말에 개막 할인이 붙는다. 예매 화면에서 프리뷰할인 40%를 고르면 R석이 5만2,800원, A석이 3만3,000원이 된다. 2층 발코니 S석은 시야제한 50% 권종을 고를 때 3만8,500원이다. 일요일 오후 2시가 가장 빠듯하니 그 회차를 노린다면 서둘러야 한다. 반대로 일요일 저녁 6시 30분은 아직 백 석 넘게 남아 있다.</p>\n\n<h3>왕좌를 둘러싼 두 여자</h3>\n<figure class=\"figure figure--inline figure--stage\" data-stage=\"hatshepsut\">\n  <img src=\"../assets/weekend-stage-hatshepsut.jpg\" alt=\"황금빛 햇살이 쏟아지는 고대 이집트 신전, 왕좌 앞에 선 여자와 기둥 그늘 뒤에서 지켜보는 여자를 그린 수채화 일러스트\" width=\"1344\" height=\"756\" loading=\"lazy\">\n  <figcaption><span class=\"cap\">왕좌 앞에 선 여자와, 기둥 그늘에서 지켜보는 여자. 두 사람 사이의 거리가 이 작품의 긴장이다.</span> <span class=\"credit\">일러스트 · 시선마루 편집부</span></figcaption>\n</figure>\n\n<div class=\"spec\">\n  <div class=\"spec__row\"><div class=\"spec__key\">일시</div><div>12월 19일(토) 19:00 개막 / 12월 20일(일) 18:00 — 개막 주말은 정규 시간표(토 15시·19시, 일 14시·18시)와 다르다</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">장소</div><div>예스24아트원 2관 — 서울 종로구 대학로12길 83</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>R석 70,000원 · S석 50,000원 · 프리뷰 40%(12월 19~23일 공연 예매 시) → R 42,000원 · S 30,000원</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">출연</div><div>19일 신의정(하트셉수트)·최수현(아문) / 20일 전성민·박소은</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매 가능 좌석</div><div>12/17 오후 티켓링크 기준 — 19일 R15·S13 / 20일 R32·S16</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매·문의</div><div>티켓링크(ticketlink.co.kr/product/67091) · 클립서비스 1577-3363</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">관람</div><div>90분, 인터미션 없음, 만 14세 이상</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">가는 길</div><div>4호선 혜화역 2번 출구에서 286m, 걸어 5분. 건물 주차 없음</div></div>\n</div>\n\n<p>고대 이집트의 여성 파라오 하트셉수트와, 복수를 꿈꾸는 여인을 맞세운 창작뮤지컬이 12월 19일 개막한다. 2025년 초연에 이은 두 번째 시즌이다. 왕좌를 둘러싼 두 여자의 자리 다툼은, 권한과 이름을 오래 다뤄 온 사람에게 곱씹을 대목을 남긴다.</p>\n\n<p>90분이면 저녁 7시에 앉아 9시 전에 나올 수 있다. 개막 주간에는 40% 할인이 붙어 S석이 3만 원, R석이 4만2,000원이 된다. 남은 자리는 많지 않다. 19일은 R석 15석, S석 13석뿐이다.</p>\n\n<h3>사계절로 풀어낸 한국춤</h3>\n<figure class=\"figure figure--inline figure--stage\" data-stage=\"hyangyeon\">\n  <img src=\"../assets/weekend-stage-hyangyeon.jpg\" alt=\"봄여름가을겨울 네 계절로 나뉜 무대 위에서 붉고 푸른 한복 소매를 휘날리는 한국춤과 북춤을 그린 수채화 일러스트\" width=\"1344\" height=\"756\" loading=\"lazy\">\n  <figcaption><span class=\"cap\">봄여름가을겨울, 한 해를 춤으로 풀어낸 무대. 50여 명의 무용수가 사계절을 잇는다.</span> <span class=\"credit\">일러스트 · 시선마루 편집부</span></figcaption>\n</figure>\n\n<div class=\"spec\">\n  <div class=\"spec__row\"><div class=\"spec__key\">일시</div><div>12월 19일(토)·20일(일) 오후 3시 · 100분, 휴식 없음</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">장소</div><div>국립극장 해오름극장 — 서울 중구 장충단로 59</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>VIP 70,000 / R 50,000 / S 30,000 / A 20,000원</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">연출</div><div>총예술감독 조흥동 · 연출·시노그라피 정구호 · 안무 이매방·조흥동·김영숙·양성옥</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매 가능 좌석</div><div>12/17 오후 국립극장 기준 — 19일 A석 12석 / 20일 A석 29석. VIP·R·S는 매진</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매·문의</div><div>국립극장 홈페이지(ntok.go.kr) · 02-2280-4114 · NOL 티켓</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">관람</div><div>초등학생 이상(2019년 12월 31일 이전 출생)</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">가는 길</div><div>3호선 동대입구역 6번 출구에서 걸어 10~15분(오르막). 공연 1시간 전부터 20분 전까지 역 앞에서 셔틀버스</div></div>\n</div>\n\n<p>2015년 초연 뒤 연일 매진으로 ‘한국춤 신드롬’을 일으킨 작품이 개막 주말을 맞는다. 종묘제례의 궁중무용과 바라춤 같은 의식무, 장구춤을 봄여름가을겨울로 풀어내고, 50여 명의 무용수가 무대에 오른다. 무용을 잘 모르더라도 사계절이라는 뼈대가 있어 따라가기 쉽다.</p>\n\n<p>다만 개막 회차라 좋은 자리는 이미 나갔다. 19일은 A석 12석, 20일도 A석 29석이 남은 전부다. A석 2만 원으로도 괜찮다면 20일 오후 3시가 19일보다 여유가 있다. 남산 오르막이 부담스러우면 역 앞에서 서는 셔틀을 타면 된다.</p>\n\n<h3>50석 방에서 울리는 사랑의 묘약</h3>\n<figure class=\"figure figure--inline figure--stage\" data-stage=\"salon\">\n  <img src=\"../assets/weekend-stage-salon.jpg\" alt=\"따뜻한 조명 아래 그랜드피아노와 나무 의자 몇 개가 놓인 작은 살롱 음악방, 창밖은 눈 내리는 겨울 저녁인 수채화 일러스트\" width=\"1152\" height=\"864\" loading=\"lazy\">\n  <figcaption><span class=\"cap\">50석 방을 객석으로 바꾼 살롱 오페라. 무대와 객석 사이의 거리가 몇 걸음도 되지 않는다.</span> <span class=\"credit\">일러스트 · 시선마루 편집부</span></figcaption>\n</figure>\n\n<div class=\"spec\">\n  <div class=\"spec__row\"><div class=\"spec__key\">일시</div><div>12월 19일(토) 19:30(A팀) / 12월 20일(일) 17:30(B팀·폐막) · 90분</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">장소</div><div>자양스테이션(파리뮤직포럼) — 서울 광진구 자양로11길 18, 지하 1층</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>전석 30,000원 (객석 50석)</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">출연</div><div>아디나 박은영·정예진 / 네모리노 김은교·오광석 / 벨꼬레 김대은·홍승범 / 돌까마라 백진호·박범 / 잔넷타 최윤서·정민승 · 음악감독 김은교 · 음악코치 홍성미·윤여진</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매 현황</div><div>12/17 오후 네이버 예약 기준 — 19일·20일 모두 매진. 12월 18일(금) 19:30 회차에 14석</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매·문의</div><div>네이버 예약(booking.naver.com/booking/5/bizes/1750713) · 02-458-4840</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">관람</div><div>만 7세 이상</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">가는 길</div><div>2호선 구의역 4번 출구에서 404m. 주차 불가</div></div>\n</div>\n\n<p>대극장에서는 들을 수 없는 가수의 떨림과 숨결까지 들리는 살롱 오페라다. 2024 시즌 〈카르멘 튜즈데이〉에 이은 2026 시즌 작품으로, 순박한 시골 청년 네모리노와 지주 아디나, 약장수 둘까마라가 엮는 도니체티의 희극오페라를 피아노 반주로 올린다. 50석 방에서는 무대와 객석 사이가 몇 걸음도 되지 않는다.</p>\n\n<p>문제는 표다. 12월 17일 오후 네이버 예약 화면에서 이번 주말 두 회차는 이미 매진으로 잠겨 있었다. 일요일 5시 30분은 이 공연의 마지막 무대다. 취소표를 기다리거나, 하루 앞선 18일(금) 저녁 7시 30분 회차로 날을 옮기는 수밖에 없다. 3만 원, 90분, 지하철로 닿는 거리니 금요일 저녁을 내줄 수 있다면 이 편이 낫다.</p>\n\n<h3>아이 손을 잡고 앉을 한 편 더</h3>\n<figure class=\"figure figure--inline figure--stage\" data-stage=\"nutcracker\">\n  <img src=\"../assets/weekend-stage-nutcracker.jpg\" alt=\"크리스마스트리와 눈이 내리는 무대 위에서 토슈즈로 선 발레리나와 호두까기 병정, 양옆에서 지켜보는 아이들을 그린 수채화 일러스트\" width=\"1344\" height=\"756\" loading=\"lazy\">\n  <figcaption><span class=\"cap\">크리스마스 이브의 나무와 사탕 요정. 아이 손을 잡고 앉을 자리다.</span> <span class=\"credit\">일러스트 · 시선마루 편집부</span></figcaption>\n</figure>\n\n<div class=\"spec\">\n  <div class=\"spec__row\"><div class=\"spec__key\">일시</div><div>12월 19일(토)·20일(일) 오후 2시·6시 30분 · 120분(1막 50분·휴식 20분·2막 50분)</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">장소</div><div>예술의전당 오페라극장 — 서울 서초구 남부순환로 2406 (관람석 2,270석)</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>R 120,000 / S 100,000 / A 60,000 / B 30,000 / C 10,000원. 48개월~만 12세 어린이는 R~B석 30%(R 84,000·S 70,000·A 42,000·B 21,000원), C석은 할인 없음</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">출연</div><div>지휘 필립 엘리스 · 국립심포니오케스트라 / 안무 유리 그리고로비치 · 무대·의상 시몬 비르살라제 · 단장 겸 예술감독 김주원</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">캐스팅</div><div>주말 네 회차 ‘마리’·‘왕자’ — 19일 14:00 엄나윤·나대한 / 19일 18:30 박예은·김윤 / 20일 14:00 한나래·곽동현 / 20일 18:30 박슬기·허서명</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">공지</div><div>19일 18:30 회차는 당초 ‘마리’ 역이 안수연이었으나 무용수 부상으로 박예은으로 바뀌었다. 이 회차를 예매한 관객은 공연 전날까지 수수료 없이 환불받을 수 있다(예매처 고객센터로 연락)</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매·문의</div><div>예술의전당(sac.or.kr) 1668-1352 · NOL 티켓 1544-1555 · 예스24 1544-6399</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">예매 현황</div><div>12/17 오후 — 주말 네 회차 모두 예매 진행 중. 남은 좌석 수는 예매처 로그인 없이 확인할 수 없어 적지 않았다. 12월 11·12·15일은 전관 대관으로 판매가 닫혔다</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">관람</div><div>48개월 이상 · 미취학 어린이는 성인 보호자와 함께, 1인 1티켓. 나이를 확인할 서류(의료보험증 등)를 지참하지 않으면 보호자가 함께 있어도 입장할 수 없다</div></div>\n  <div class=\"spec__row\"><div class=\"spec__key\">가는 길</div><div>3호선 남부터미널(예술의전당)역 5번 출구에서 걸어 5~10분. 공연장 주차는 혼잡하다</div></div>\n</div>\n\n<p>2000년부터 예술의전당과 국립발레단이 매년 겨울 함께 올려 온 무대다. 볼쇼이발레단을 33년 이끈 유리 그리고로비치의 안무로, 마리가 호두까기인형을 선물받는 크리스마스 이브에서 시작해 사탕 요정과 꽃의 왈츠로 끝난다. 음악은 차이콥스키, 지휘는 필립 엘리스, 연주는 국립심포니오케스트라가 맡는다.</p>\n\n<p>이번 주말 네 회차 모두 예매가 열려 있다. R석 12만 원은 가족 단위에 부담이지만, 어린이 할인 30%를 쓰면 B석이 2만 1,000원이고 C석은 1만 원이다. 다만 C석에는 어떤 할인도 붙지 않는다. 48개월이 되지 않으면 표가 있어도 들어갈 수 없으니 아이 나이를 먼저 확인하는 편이 좋다. 19일 저녁 6시 30분 회차는 ‘마리’ 역이 안수연에서 박예은으로 바뀌었다. 무용수 부상에 따른 변경이고, 이 회차를 예약한 관객은 공연 전날까지 수수료 없이 표를 되돌릴 수 있다.</p>\n\n<p>전석이 다 나간 회차에만 시야제한석이 풀린다. 남은 자리는 예매처 화면에서 회차를 고른 뒤에 보이니, 좌석 수는 예매처에서 직접 확인하시길.</p>\n\n<h3>이번 주말, 어떻게 앉을까</h3>\n<p>토요일 하루에 두 편을 보려면 예술의전당이 편하다. 오후 5시 토요콘서트가 90분 만에 끝나고, 같은 캠퍼스 자유소극장에서 7시 30분에 연극이 시작한다. 두 건물 사이는 걸어 5분, 저녁을 먹을 시간이 한 시간 남는다. 다만 연극 3시 회차와 콘서트는 10분 차이라 겹친다. 아이와 함께라면 토요일 오후가 좋다. 오페라극장 발레가 2시에 시작해 4시에 끝나고, 같은 캠퍼스 콘서트홀에서 5시에 토요콘서트가 열린다. 한 시간이면 저녁을 먹고 건물을 옮겨 앉을 수 있다.</p>\n\n<p>일요일은 2시 연극으로 문을 열고, 4시 무렵 나와 늦은 점심을 먹은 뒤 저녁을 고르면 된다. 대학로 6시 〈하트셉수트〉나 구의동 5시 30분 〈사랑의 묘약〉. 후자는 표가 있을 때의 이야기다.</p>\n\n<p>표가 남은 순서대로 잡는 게 먼저다. 〈향연〉은 A석뿐이고, 〈하트셉수트〉도 19일은 서른 석을 넘지 않는다. 서초와 대학로는 지하철로 이어지지만 이동에 시간이 걸리니, 같은 날 두 편을 볼 때는 사이를 넉넉히 두는 편이 좋다.</p>\n\n<h3>출처와 확인</h3>\n<ul class=\"sources\">\n  <li>예술의전당 토요콘서트 – 프리뷰 베토벤(12월) 상세 · <a href=\"https://www.sac.or.kr/site/main/show/show_view?SN=80174\" rel=\"nofollow noopener\" target=\"_blank\">sac.or.kr/site/main/show/show_view?SN=80174</a></li>\n  <li>예술의전당 보도자료 「베토벤의 명작을 만나는 시간, 예술의전당 토요콘서트」(2026. 11. 11.) · <a href=\"https://www.sac.or.kr/site/main/board/pressrelease/319465\" rel=\"nofollow noopener\" target=\"_blank\">sac.or.kr/site/main/board/pressrelease/319465</a></li>\n  <li>예술의전당 오시는 길 · <a href=\"https://app.sac.or.kr/my/cs/directions\" rel=\"nofollow noopener\" target=\"_blank\">app.sac.or.kr/my/cs/directions</a></li>\n  <li>NOL 티켓 연극 〈바닷마을 다이어리〉 · <a href=\"https://nol.yanolja.com/ticket/products/26017001\" rel=\"nofollow noopener\" target=\"_blank\">nol.yanolja.com/ticket/products/26017001</a></li>\n  <li>티켓링크 뮤지컬 〈하트셉수트〉 · <a href=\"https://www.ticketlink.co.kr/product/67091\" rel=\"nofollow noopener\" target=\"_blank\">ticketlink.co.kr/product/67091</a></li>\n  <li>국립극장 국립무용단 〈향연〉 공연안내 · <a href=\"https://www.ntok.go.kr/dance/pm/prfmng/performanceDetail.do?mi=21205&amp;perfId=267178\" rel=\"nofollow noopener\" target=\"_blank\">ntok.go.kr (perfId=267178)</a></li>\n  <li>국립극장 오시는 길 · <a href=\"https://www.ntok.go.kr/ntok/lm/location/locationMapView.do?mi=21040\" rel=\"nofollow noopener\" target=\"_blank\">ntok.go.kr/ntok/lm/location/locationMapView.do?mi=21040</a></li>\n  <li>네이버 예약 〈도니제티의 사랑의 묘약〉 · <a href=\"https://booking.naver.com/booking/5/bizes/1750713\" rel=\"nofollow noopener\" target=\"_blank\">booking.naver.com/booking/5/bizes/1750713</a></li>\n  <li>서울문화포털 예스24아트원 공연장 안내(교통) · <a href=\"https://culture.seoul.go.kr/culture/culture/cultureSpace/view.do?facCode=102381&amp;menuNo=200119\" rel=\"nofollow noopener\" target=\"_blank\">culture.seoul.go.kr (facCode=102381)</a></li>\n  <li>공연예술통합전산망(KOPIS) 공연·공연장 정보(자양스테이션 객석 50석) · <a href=\"https://kopis.or.kr/por/db/pblprfr/pblprfrView.do?menuId=MNU_00020&amp;mt20Id=PF303103\" rel=\"nofollow noopener\" target=\"_blank\">kopis.or.kr (PF303103)</a></li>\n  <li>예술의전당 국립발레단 〈호두까기인형〉 상세·캐스팅 변경 안내 · <a href=\"https://www.sac.or.kr/site/main/show/show_view?SN=86292\" rel=\"nofollow noopener\" target=\"_blank\">sac.or.kr/site/main/show/show_view?SN=86292</a></li>\n  <li>NOL 티켓 국립발레단 〈호두까기인형〉(가격·할인·공지) · <a href=\"https://nol.yanolja.com/ticket/products/26015601\" rel=\"nofollow noopener\" target=\"_blank\">nol.yanolja.com/ticket/products/26015601</a></li>\n  <li>국립발레단 홈페이지(회차별 배역표·공지) · <a href=\"https://www.korean-national-ballet.kr/\" rel=\"nofollow noopener\" target=\"_blank\">korean-national-ballet.kr</a></li>\n</ul>\n\n<p class=\"note\">이 기사는 2026년 12월 17일 오후 각 공연장과 예매처의 공식 페이지에서 확인한 내용으로 썼습니다. 회차·가격·남은 좌석은 하루 사이에도 달라지니 예매 전에 한 번 더 확인하시기 바랍니다. 〈호두까기인형〉의 회차별 남은 좌석과 토요콘서트 좌석은 예매처 로그인 없이 볼 수 없어 좌석 수를 적지 않았습니다. 대표 이미지와 본문 일러스트 여섯 장은 이 기사를 위해 새로 그린 것이며, 공연 포스터는 쓰지 않았습니다.</p>\n\n<p class=\"sign\">— 글 · 시선마루 편집부 · 2026. 12. 17.</p>\n";

  /* ---------------------------------------------------------
     서울근교 펜션 7곳 (2026. 12. 18.)
     ※ 2026-12-18 새벽, 일곱 숙소의 실시간 예약 화면(NOL·네이버 예약·오늘밤엔)에
       12/19~20, 1/9~10, 1/16~17을 넣어 요금·남은 자리를 확인한 내용입니다.
       이동 시간은 TMAP 자동차 경로(신논현역 출발, 12/19 09시 예측) 기준.
       숙소 사진은 쓰지 않고 수채 일러스트 여섯 장을 새로 그렸습니다.
       강화 가온재는 사진 사용 거절(2026-12-18 전화) → 해당 섹션에 대체 이미지 공지 문구를 넣었습니다.
       미리보기: review-pension-family-20261218/  (검토·발행 후에도 비공개)
     --------------------------------------------------------- */
  var PENSION_FAMILY_BODY = "<p>겨울에 가족이 펜션을 찾는 이유는 넓은 실내다. 방이 둘, 셋, 혹은 일곱 개인 독채라면 세대가 여럿 모여도 한 지붕 아래에서 함께 머물 수 있다. 이번에는 신논현역에서 티맵 기준 예상 소요 시간이 두 시간 안쪽이고, 여섯 명에서 열 명 넘게 묵을 수 있는 독채 일곱 곳을 골랐다.</p>\n\n      <p>기준은 이렇게 잡았다. 서울에서 티맵 기준 예상 소요 시간이 두 시간 안쪽이고, 세대가 여럿 모여도 여섯 명에서 열 명 넘게 묵을 수 있는 독채나 단독 객실이 있는 곳. 겨울에 쓸 수 있는 시설(온수풀·화목난로·노래방·세미나실 등)은 숙소마다 달라, 아래 표에는 확인된 것만 적었다. 가평·양평·파주·포천·강화·용인·춘천에 하나씩 흩어 놓았다. 12월 18일 새벽, 예약 화면에 12월 19일과 1월 9일을 넣고 값과 남은 자리를 하나씩 확인했다.</p>\n\n      <p>먼저 알아야 할 것이 있다. 12월 19일과 1월 9일, 두 토요일 모두 예약이 마감으로 표시된 곳은 일곱 곳 가운데 세 곳(미라몬티·소라지·펜션더락)이다. 12월 19일에는 다섯 곳, 1월 9일에는 네 곳이 마감이었다. 값을 보려면 날짜를 넓혀야 한다. 아래 표의 요금은 모두 토요일 1박, 기준 인원으로 잡은 값이다.</p>\n\n      <div class=\"tablewrap\">\n        <table class=\"overview overview--pension\">\n          <caption>일곱 곳, 한눈에 · 2026. 12. 18. 확인</caption>\n          <thead>\n            <tr>\n              <th scope=\"col\">숙소</th>\n              <th scope=\"col\">지역</th>\n              <th scope=\"col\">기준 / 최대</th>\n              <th scope=\"col\">토요일 1박</th>\n              <th scope=\"col\">예약 (12/19 · 1/9)</th>\n              <th scope=\"col\">겨울의 무기</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr>\n              <th scope=\"row\">미라몬티 대저택독채A</th>\n              <td data-label=\"지역\">가평 북면</td>\n              <td data-label=\"기준 / 최대\">10인 / 30인</td>\n              <td data-label=\"토요일 1박\">1,880,000원</td>\n              <td data-label=\"예약 (12/19 · 1/9)\">마감 · 마감<br />(1/16 가능)</td>\n              <td data-label=\"겨울의 무기\">300평 한 동, 야외 온수풀</td>\n            </tr>\n            <tr>\n              <th scope=\"row\">펜션솔 백송</th>\n              <td data-label=\"지역\">양평 용문</td>\n              <td data-label=\"기준 / 최대\">10인 / 12인</td>\n              <td data-label=\"토요일 1박\">275,000원</td>\n              <td data-label=\"예약 (12/19 · 1/9)\">가능 · 가능</td>\n              <td data-label=\"겨울의 무기\">사계절 바비큐장, 세미나실</td>\n            </tr>\n            <tr>\n              <th scope=\"row\">소라지</th>\n              <td data-label=\"지역\">파주</td>\n              <td data-label=\"기준 / 최대\">12인 / 15인</td>\n              <td data-label=\"토요일 1박\">490,000원</td>\n              <td data-label=\"예약 (12/19 · 1/9)\">마감 · 마감</td>\n              <td data-label=\"겨울의 무기\">화목난로, 소나무 마당</td>\n            </tr>\n            <tr>\n              <th scope=\"row\">토담 더포천101동</th>\n              <td data-label=\"지역\">포천 이동</td>\n              <td data-label=\"기준 / 최대\">4인 / 12인</td>\n              <td data-label=\"토요일 1박\">699,000원</td>\n              <td data-label=\"예약 (12/19 · 1/9)\">마감 · 가능</td>\n              <td data-label=\"겨울의 무기\">개별 실내 온수풀, 키즈놀이터</td>\n            </tr>\n            <tr>\n              <th scope=\"row\">가온재 독채</th>\n              <td data-label=\"지역\">강화 석모도</td>\n              <td data-label=\"기준 / 최대\">4인 / 10인</td>\n              <td data-label=\"토요일 1박\">590,000원</td>\n              <td data-label=\"예약 (12/19 · 1/9)\">가능 · 마감</td>\n              <td data-label=\"겨울의 무기\">바다 보이는 독채, 미온수풀</td>\n            </tr>\n            <tr>\n              <th scope=\"row\">펜션더락</th>\n              <td data-label=\"지역\">용인 양지</td>\n              <td data-label=\"기준 / 최대\">10인 / 20인</td>\n              <td data-label=\"토요일 1박\">650,000원</td>\n              <td data-label=\"예약 (12/19 · 1/9)\">마감 · 마감</td>\n              <td data-label=\"겨울의 무기\">노래방·족구장, 에버랜드 20분</td>\n            </tr>\n            <tr>\n              <th scope=\"row\">파쎄 PS추억</th>\n              <td data-label=\"지역\">춘천</td>\n              <td data-label=\"기준 / 최대\">6인 / 10인</td>\n              <td data-label=\"토요일 1박\">1,079,000원</td>\n              <td data-label=\"예약 (12/19 · 1/9)\">마감 · 가능</td>\n              <td data-label=\"겨울의 무기\">7m 프라이빗 수영장</td>\n            </tr>\n          </tbody>\n        </table>\n      </div>\n<p class=\"src\">값은 기준 인원으로 잡은 1박 요금이고, 온수·바비큐·인원 추가는 현장 결제로 따로 붙는다. 마감인 곳의 값은 예약 화면에 표시된 판매가다.</p>\n\n      <h3>가평 · 미라몬티 — 한 지붕에 서른 명</h3>\n      <figure class=\"figure--inline\">\n        <img src=\"../assets/pension-family-miramonti.jpg\" alt=\"눈 내린 겨울 저녁, 눈 덮인 넓은 마당 너머로 3층 대저택의 창마다 불이 켜지고, 마당 오른쪽 야외 온수풀에서 김이 피어오르는 수채화 일러스트 — 가족이 짐을 들고 현관으로 걸어 들어간다\" width=\"1344\" height=\"756\" loading=\"lazy\" />\n        <figcaption><span class=\"cap\">300평 복층 대저택과 야외 온수풀을 그린 수채 일러스트. 한 동에 서른 명까지 묵을 수 있다.</span> <span class=\"credit\">일러스트 · 시선마루 (AI 생성 이미지로 실제 숙소와 다를 수 있습니다)</span></figcaption>\n      </figure>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">주소</div><div>경기 가평군 북면 가화로 1364-59</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">인원</div><div>기준 10인 / 최대 30인 · 300평 복층, 방 7개, 침대 13개</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>토요일 1,880,000원 — 12/19·1/9 마감, 1/16(토) 예약 가능</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">따로 내는 돈</div><div>야외 온수풀 1박 150,000원(사전 예약 필수) · 노래방 1박 50,000원 · 숯그릴 10인 이하 70,000원, 20인 이하 140,000원 · 인원 추가 1인 20,000원</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">이동</div><div>티맵 기준 예상 소요 시간 107분, 82.9km (12/19 09시 출발 기준)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">예약·문의</div><div>네이버 예약(010-6436-0741) · NOL 1644-1346</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">가는 길</div><div>서울양양고속도로 → 마석IC → 경춘북로 → 가평읍 → 북면. 마트 픽업은 조은마트에서 2만 원 이상 구매 시</div></div>\n      </div>\n\n      <p>대저택동은 300평 복층에 방이 일곱, 침대가 열셋이며 스파가 두 개다. 기준 인원은 10명, 최대 30명이다. 서른 명이 한 채에 들어간다는 표현이 과장이 아닌 규모다.</p>\n\n      <p>야외 온수풀이 있어 1박에 15만 원을 더 내고 미리 예약해야 한다(사계절 운영). 확인한 토요일 가운데 12월 19일과 1월 9일은 마감이었고, 1월 16일은 1,880,000원에 예약할 수 있었다.</p>\n\n      <h3>양평 · 펜션솔 — 세미나실이 있는 가족 모임</h3>\n      <figure class=\"figure--inline\">\n        <img src=\"../assets/pension-family-yard.jpg\" alt=\"눈이 살짝 덮인 겨울 아침 펜션 마당, 데크 테이블과 작은 족구 골대, 뒤로 소나무 숲이 보이는 수채화 일러스트\" width=\"1344\" height=\"768\" loading=\"lazy\" />\n        <figcaption><span class=\"cap\">눈이 살짝 덮인 마당과 데크 테이블, 족구 골대를 그린 수채 일러스트.</span> <span class=\"credit\">일러스트 · 시선마루 (AI 생성 이미지로 실제 숙소와 다를 수 있습니다)</span></figcaption>\n      </figure>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">주소</div><div>경기 양평군 용문면 화전로266번길 46</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">인원</div><div>백송 30평 기준 10인 / 최대 12인 · 적송 40평 12/17인 · 금솔·청솔 50평 15/20인</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>백송 275,000원 — 12/19·1/9 모두 예약 가능 · 적송 330,000원, 금솔·청솔 385,000원</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">따로 내는 돈</div><div>바비큐 5인 10,000원 / 10인 20,000원 / 15인 30,000원 · 석식 바비큐 1인 25,000원(사전 주문)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">이동</div><div>티맵 기준 예상 소요 시간 81분, 69.6km (12/19 09시 출발 기준)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">예약·문의</div><div>NOL 3006330 · 1644-1346</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">가는 길</div><div>미사대로 → 팔당대교 → 경강로 → 용문</div></div>\n      </div>\n\n      <p>80명에서 100명까지 앉는 세미나실(빔프로젝터)과 별도 노래방, 족구장, 테라스·정원이 있다. 사계절 바비큐장을 갖춰 모임형 숙소로 쓰기 좋다. 백송·적송·금솔·청솔 네 채로 나뉘어 있다.</p>\n\n      <p>표에 적은 백송(30평, 기준 10인) 요금은 275,000원으로 이 일곱 곳 가운데 가장 낮다. 열 명이 나눠 내면 한 사람에 2만 7,500원꼴이다. 다만 실내 수영장은 겨울 운영 여부가 예약 화면에 적혀 있지 않다. 대신 세미나실·노래방·족구장 등 모임용 시설이 갖춰져 있다.</p>\n\n      <h3>파주 · 소라지 — 화목난로가 있는 전원주택</h3>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">주소</div><div>경기 파주시 소라지로177번길 12</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">인원</div><div>기준 12인 / 최대 15인 · 전원주택 한 채 단독 사용</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>토요일 490,000원 — 12/19·1/9·1/16 모두 마감 · 평일(12/22) 450,000원</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">따로 내는 돈</div><div>숯+그릴 5kg 10,000원 · 장작 10kg 10,000원 (현장 결제)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">이동</div><div>티맵 기준 예상 소요 시간 49분, 47.4km (12/19 09시 출발 기준)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">예약·문의</div><div>NOL 10056602 · 1644-1346</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">가는 길</div><div>강변북로 → 자유로 → 문발IC. 헤이리와 가깝고 마당에 차를 세운다</div></div>\n      </div>\n\n      <figure class=\"figure--inline\">\n        <img src=\"../assets/pension-family-fireplace.jpg\" alt=\"화목난로에 불이 타는 겨울밤 거실, 긴 나무 식탁에 가족이 둘러앉아 저녁을 먹는 수채화 일러스트\" width=\"1344\" height=\"768\" loading=\"lazy\" />\n        <figcaption><span class=\"cap\">화목난로에 불이 타는 거실과 긴 식탁을 그린 수채 일러스트.</span> <span class=\"credit\">일러스트 · 시선마루 (AI 생성 이미지로 실제 숙소와 다를 수 있습니다)</span></figcaption>\n      </figure>\n\n      <p>소나무가 있는 마당, 주방 설비를 갖춘 실내 바비큐장, 화목난로, 노래방이 이 집의 특징이다. 장작은 10kg에 10,000원, 숯+그릴은 5kg에 10,000원으로 현장 결제다. 반려동물 동반이 가능하다.</p>\n\n      <p>신논현역에서 티맵 기준 예상 소요 시간은 49분으로, 일곱 곳 가운데 두 번째로 짧다. 한 채뿐인 독채다. 확인한 토요일(12/19·1/9·1/16·1/23)은 모두 마감으로 표시됐다. 1박 490,000원이고, 최대 15명이 묵으면 한 사람에 약 3만 3,000원꼴이다.</p>\n\n      <h3>포천 · 토담 — 방마다 온수풀이 있는 집</h3>\n      <figure class=\"figure--inline\">\n        <img src=\"../assets/pension-family-pool.jpg\" alt=\"눈 내리는 숲이 창밖으로 보이는 실내 온수풀에서 아이들과 부모, 조부모가 함께 물놀이하는 수채화 일러스트\" width=\"1344\" height=\"768\" loading=\"lazy\" />\n        <figcaption><span class=\"cap\">눈 내리는 숲이 창밖으로 보이는 실내 온수풀을 그린 수채 일러스트.</span> <span class=\"credit\">일러스트 · 시선마루 (AI 생성 이미지로 실제 숙소와 다를 수 있습니다)</span></figcaption>\n      </figure>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">주소</div><div>경기 포천시 이동면 새낭로 465-302</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">인원</div><div>더포천101동 60평 복층(객실 3+거실+욕실 2) 기준 4인 / 최대 12인 · 토담S·K·I동 4/10인 · 단체실 15/40인</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>더포천101동 699,000원 — 12/19 마감, 1/9 가능 · 토담S·K·I동 1/9 499,000원 · 12/19 토담I동 399,000원</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">따로 내는 돈</div><div>개별 실내수영장 미온수 1박 70,000원(필수·현장 결제, 수심 80cm) · 인원 추가 1인 20,000원(12개월 미만 무료) · 스파·키즈놀이터 무료</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">이동</div><div>티맵 기준 예상 소요 시간 88분, 81.8km (12/19 09시 출발 기준)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">예약·문의</div><div>NOL 10051842 · 1644-1346</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">가는 길</div><div>수도권제1순환 → 47번 국도 → 이동면</div></div>\n      </div>\n\n      <p>이 집의 무기는 객실마다 따로 있는 실내 수영장이다. 미온수 운영이 1박에 70,000원으로 필수이며 현장 결제다. 수영장 수심은 80cm이며, 영유아와 어린이는 반드시 보호자의 감독 아래 이용해야 한다. 키즈놀이터와 스파는 따로 돈을 받지 않는다.</p>\n\n      <p>방이 여러 동으로 나뉘어 있어 인원에 맞춰 고르기 좋다. 열 명 남짓이면 60평 복층 한 동(최대 12명), 스무 명이 넘으면 단체실(최대 40명)을 잡으면 된다. 다만 더포천101동의 기준 인원은 4인이라 열 명이 묵으면 여섯 명분, 1인당 20,000원이 더 붙는다. 12월 19일은 마감이고 1월 9일은 아직 자리가 있다.</p>\n\n      <h3>강화 · 가온재 — 바다를 보는 독채</h3>\n      <figure class=\"figure--inline\">\n        <img src=\"../assets/pension-family-sea.jpg\" alt=\"겨울 바다가 내려다보이는 언덕 위 붉은 벽돌 독채, 데크의 노천탕에서 김이 오르는 수채화 일러스트\" width=\"1344\" height=\"768\" loading=\"lazy\" />\n        <figcaption><span class=\"cap\">바다가 내려다보이는 독채와 데크의 수영장을 그린 수채 일러스트.</span> <span class=\"credit\">일러스트 · 시선마루 (AI 생성 이미지로 실제 숙소와 다를 수 있습니다)</span></figcaption>\n      </figure>\n      <p class=\"note\">강화 가온재 독채 풀빌라는 해당 업소가 사진 사용을 허락하지 않아, 이해를 돕기 위한 대체 이미지(AI 생성)를 게재했습니다.</p>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">주소</div><div>인천 강화군 삼산면 삼산북로263번길 47-14 (석모도)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">인원</div><div>기준 4인 / 최대 10인 · 독채 한 동</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>12/19 590,000원 예약 가능 · 1/9 마감</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">따로 내는 돈</div><div>미온수 개별수영장 1박 70,000원(필수, 입실~22시) · 숯+그릴 1박 50,000원(최대 10인) · 장작 1망 20,000원 · 인원 추가 성인 30,000원, 미취학 20,000원</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">이동</div><div>티맵 기준 예상 소요 시간 113분, 75.6km (12/19 09시 출발 기준)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">예약·문의</div><div>오늘밤엔 예약 페이지(숙소 128585) · 1661-4946</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">가는 길</div><div>올림픽대로 → 김포대로 → 강화 → 외포항 → 석모대교. 다리로 들어간다</div></div>\n      </div>\n\n      <p>일곱 곳 가운데 유일하게 오션뷰를 내건 독채다. 인천 강화군 삼산면(석모도)에 있는 독채 한 동으로, 개별 테라스와 개별 수영장, 실내 바비큐장이 있다.</p>\n\n      <p>값은 590,000원이고, 최대 10명이 묵으면 한 사람에 5만 9,000원꼴이다. 미온수 개별 수영장은 1박 70,000원으로 필수다. 숯+그릴은 1박 50,000원(최대 10인)이다. 같은 날 일행이 두 객실을 예약할 수는 없다고 예약 페이지에 안내되어 있다. 신논현역에서 티맵 기준 예상 소요 시간은 113분(1시간 53분)으로 일곱 곳 가운데 가장 길다.</p>\n\n      <h3>용인 · 펜션더락 — 에버랜드 옆에서 자는 집</h3>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">주소</div><div>경기 용인시 처인구 양지면 송주로 183</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">인원</div><div>기준 10인 / 최대 20인 · 60평 복층(숙소 소개에는 65평으로도 적혀 있다)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>650,000원 — 12/19·1/9·1/16 모두 온라인 예약 마감(판매가 기준)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">따로 내는 돈</div><div>숯+그릴 8인까지 40,000원 / 12인까지 50,000원 / 12인 이상 60,000원</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">이동</div><div>티맵 기준 예상 소요 시간 47분, 44.6km (12/19 09시 출발 기준) · 에버랜드까지 차로 20분</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">예약·문의</div><div>NOL 10050550 · 1644-1346</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">가는 길</div><div>경부고속도로 → 신갈JC → 영동고속도로 → 용인IC. 픽업은 용인터미널·에버랜드에서 사전 예약</div></div>\n      </div>\n\n      <p>에버랜드까지 차로 20분 거리다. 60평 복층에 노래방과 족구장, 빔프로젝터가 있고, 용인터미널과 에버랜드에서 픽업을 해 준다(사전 예약 필수).</p>\n\n      <p>다만 확인한 세 토요일(12/19·1/9·1/16) 모두 온라인 예약이 마감으로 표시됐다. 평일에도 마감 표시가 그대로여서, 자리가 정말 없는 것인지 전화로만 받는 것인지는 예약 화면만으로 알 수 없었다. 이 집을 노린다면 전화로 물어보는 편이 빠르다.</p>\n\n      <h3>춘천 · 파쎄 — 방마다 7미터 수영장</h3>\n      <div class=\"spec\">\n        <div class=\"spec__row\"><div class=\"spec__key\">주소</div><div>강원특별자치도 춘천시 선들길 24-15</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">인원</div><div>PS 추억 기준 6인 / 최대 10인 · 복층, 천장까지 트인 구조</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">값</div><div>1,079,000원 — 1/9 예약 가능 · 12/19 마감 · 평일(12/22) 879,000원</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">따로 내는 돈</div><div>개별 수영장 미온수(28~30도) 70,000원 · 바비큐 그릴 30,000원 · 에탄올 불멍 20,000원 (모두 현장 결제)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">이동</div><div>티맵 기준 예상 소요 시간 92분, 94.7km (12/19 09시 출발 기준)</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">예약·문의</div><div>NOL 10058639 · 1644-1346</div></div>\n        <div class=\"spec__row\"><div class=\"spec__key\">가는 길</div><div>서울양양고속도로 → 남춘천IC → 김유정로. 남이섬과 강촌이 가깝다</div></div>\n      </div>\n\n      <p>전 객실이 천장까지 트인 복층 구조이고, 객실마다 7m×4m×수심 1.2m의 프라이빗 수영장이 있다. 웰컴 와인과 카페 파쎄 1회 무료 이용권이 함께 온다.</p>\n\n      <p>값은 이 일곱 곳 가운데 두 번째로 높다. 가장 높은 곳은 가평 미라몬티(1,880,000원)이고, 파쎄는 1,079,000원이다. 기준 인원 6명으로 나누면 한 사람에 약 179,833원꼴이다. 12월 19일은 마감이고, 1월 9일은 예약할 수 있었다. 평일 12월 22일은 879,000원이다.</p>\n\n      <h3>겨울에 가족과 떠날 때, 값보다 먼저 볼 것</h3>\n\n      <p>기준 인원의 함정이 있다. 이 일곱 곳의 기준 인원은 4인이 두 곳(토담·가온재), 6인이 한 곳(파쎄), 10인이 세 곳(미라몬티·펜션솔 백송·펜션더락), 12인이 한 곳(소라지)이다. 기준 인원을 넘으면 1인당 추가 요금이 붙는다. 확인된 곳은 미라몬티 1인 20,000원, 토담 1인 20,000원, 가온재 성인 30,000원·미취학 20,000원이다. 소라지는 인원 추가 요금이 발생할 수 있다고만 안내되어 금액은 확인하지 못했다. 표에 적힌 값은 기준 인원으로 잡은 값이라는 것을 기억해야 한다.</p>\n\n      <p>온수풀이 있는 네 곳은 모두 요금을 따로 낸다. 미라몬티 야외 온수풀 1박 150,000원(사전 예약 필수), 토담·가온재·파쎄는 1박 70,000원이다. 가온재는 입실 때부터 밤 10시까지 쓸 수 있다. 펜션솔의 실내 수영장은 겨울 운영 여부가 예약 화면에 적혀 있지 않다.</p>\n\n      <p>날짜를 넓히는 것이 자리를 얻는 가장 빠른 길이다. 확인한 세 토요일(2026년 12월 19일, 2027년 1월 9일, 1월 16일) 가운데 미라몬티는 1월 16일에만 예약할 수 있었다. 소라지와 펜션더락은 1월 16일도 마감이었다. 반대로 평일을 낼 수 있다면 값이 다소 내려간다. 파쎄는 토요일 1,079,000원에서 평일 879,000원으로 18.5%(200,000원), 소라지는 490,000원에서 450,000원으로 8.2%(40,000원) 내렸다.</p>\n\n      <p>바비큐 값도 미리 계산해야 한다. 열 명을 기준으로 보면 미라몬티가 70,000원, 가온재와 펜션더락이 50,000원, 파쎄가 30,000원, 양평 펜션솔은 20,000원, 파주 소라지는 10,000원이다. 숯과 그릴을 빌리는 값이고 고깃값은 따로다. 장작과 불멍 세트가 붙는 집도 있다.</p>\n\n      <p>마지막으로, 이 글의 값과 예약 상황은 모두 2026년 12월 18일 새벽에 확인한 것이다. 겨울은 성수기라 하루 사이에도 자리와 값이 움직인다. 이동 시간은 티맵 기준 예상 소요 시간(2026년 12월 19일 09시 출발 기준)이다. 예약 전에 날짜를 넣고 한 번 더 보시길.</p>\n\n      <h3>출처와 확인</h3>\n      <ul class=\"sources\">\n        <li>NOL(야놀자) 가평 미라몬티 독채 단체 풀빌라 · <a href=\"https://nol.yanolja.com/stay/domestic/10061015\" rel=\"nofollow noopener\" target=\"_blank\">nol.yanolja.com/stay/domestic/10061015</a></li>\n        <li>네이버 예약 가평 미라몬티 · <a href=\"https://booking.naver.com/booking/3/bizes/834819\" rel=\"nofollow noopener\" target=\"_blank\">booking.naver.com/booking/3/bizes/834819</a></li>\n        <li>NOL(야놀자) 양평 펜션솔 · <a href=\"https://nol.yanolja.com/stay/domestic/3006330\" rel=\"nofollow noopener\" target=\"_blank\">nol.yanolja.com/stay/domestic/3006330</a></li>\n        <li>NOL(야놀자) 파주 소라지 · <a href=\"https://nol.yanolja.com/stay/domestic/10056602\" rel=\"nofollow noopener\" target=\"_blank\">nol.yanolja.com/stay/domestic/10056602</a></li>\n        <li>NOL(야놀자) 포천 토담풀빌라 · <a href=\"https://nol.yanolja.com/stay/domestic/10051842\" rel=\"nofollow noopener\" target=\"_blank\">nol.yanolja.com/stay/domestic/10051842</a></li>\n        <li>오늘밤엔 강화 가온재 독채 풀빌라 · <a href=\"https://oneulbamn.com/service/list_detail?p_id=TPORT_128585\" rel=\"nofollow noopener\" target=\"_blank\">oneulbamn.com (숙소 128585)</a></li>\n        <li>NOL(야놀자) 용인 펜션더락 · <a href=\"https://nol.yanolja.com/stay/domestic/10050550\" rel=\"nofollow noopener\" target=\"_blank\">nol.yanolja.com/stay/domestic/10050550</a></li>\n        <li>NOL(야놀자) 춘천 파쎄풀빌라 · <a href=\"https://nol.yanolja.com/stay/domestic/10058639\" rel=\"nofollow noopener\" target=\"_blank\">nol.yanolja.com/stay/domestic/10058639</a></li>\n        <li>이동 시간 — 티맵(TMAP) 기준 예상 소요 시간(신논현역 → 각 숙소, 2026년 12월 19일 09시 출발). 요금·인원 — 각 예약 페이지에 2026-12-19~20, 2027-01-09~10, 2027-01-16~17을 넣어 확인한 값</li>\n      </ul>\n\n      <p class=\"note\">이 기사는 2026년 12월 18일 새벽, 각 숙소의 실시간 예약 페이지에 날짜와 인원을 넣어 확인한 내용으로 썼습니다. 요금·남은 자리·온수 운영은 하루 사이에도 달라지니 예약 전에 한 번 더 확인하시기 바랍니다. 본문의 그림은 숙소 사진을 쓰지 않고 기사용으로 새로 만든 AI 생성 이미지 여섯 장이며, 실제 숙소와 다를 수 있습니다.</p>\n\n      <p class=\"sign\">— 글 · 시선마루 편집부 · 2026. 12. 18.</p>";

  /* ---------------------------------------------------------
     겨울에 부모님과 가기 좋은 국내 온천 4곳 (2026. 12. 18.)
     ※ 미리보기 review-hotspring-parents-20261218/ 의 본문과 수채 일러스트 다섯 장
       (hero·seoul·dogo·termeden·heosimcheong)을 그대로 살려 정식 기사로 냈습니다.
       추천은 미스터멘션 미멘레터(2026. 12. 11.) / 값·시간·가는 길은 12. 18. 각 시설 공식 안내 확인.
       미리보기의 검토용 배너·편집인 메모는 뺐습니다.
     --------------------------------------------------------- */
  var HOTSPRING_PARENTS_HERO = '<figure class="article__figure article__figure--illust">' +
    '<img src="../assets/hotspring-parents-hero.jpg" alt="눈이 내리는 겨울 저녁, 김이 오르는 야외 온천탕에 나란히 앉은 노부부의 뒷모습을 그린 수채 일러스트. 탕 옆 나무 덱에 등불이 켜져 있다" width="1344" height="756">' +
    '<figcaption><span class="cap">눈이 내리는 겨울 저녁, 야외 온천탕에 나란히 앉은 노부부의 뒷모습을 그린 수채 일러스트.</span> <span class="credit">일러스트 · 시선마루 (AI 생성 이미지로 실제 장소와 다를 수 있습니다)</span></figcaption>' +
    '</figure>';
  var HOTSPRING_PARENTS_BODY = "<p>겨울에 부모님을 모시고 나서려면 고르기가 어렵다. 바깥에 오래 걷게 하기도, 하루 종일 방에 두기도 그렇다. 온천은 그 사이다. 물에 몸을 담그고, 곁에서 밥 한 끼 먹고, 해가 지기 전에 돌아오는 일.</p>\n<p>이 지면의 네 곳은 미스터멘션이 12월 11일 미멘레터에서 부모님과 가기 좋은 겨울 온천으로 소개한 곳이다. <strong>추천은 그쪽의 것</strong>이고, 값과 시간과 가는 길은 시선마루가 각 시설의 공식 안내로 다시 확인했다. 지면에 없던 요금을 채웠고, 사진 대신 AI로 생성한 수채 일러스트를 넣었다. 확인한 날은 12월 18일이다.</p>\n<div class=\"tablewrap tablewrap--stack\">\n<table class=\"overview\">\n<caption>네 곳을 한 표로 · 2026년 12월 18일 확인</caption>\n<thead>\n<tr>\n<th scope=\"col\">온천</th>\n<th scope=\"col\">지역</th>\n<th scope=\"col\">서울에서 편도<br />(예상 소요 시간)</th>\n<th scope=\"col\">물</th>\n<th scope=\"col\">겨울 값 (성인)</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td data-label=\"온천\"><strong>우리유황온천</strong></td>\n<td data-label=\"지역\">서울 광진</td>\n<td data-label=\"서울에서 편도\">지하철 35분<br />(반포역 기준)</td>\n<td data-label=\"물\">pH 9.41 중탄산나트륨·유황</td>\n<td data-label=\"겨울 값\">평일 13,000 / 주말·공휴일 15,000<br />만 65세 이상 평일 11,000 / 주말·공휴일 13,000</td>\n</tr>\n<tr>\n<td data-label=\"온천\"><strong>파라다이스 스파 도고</strong></td>\n<td data-label=\"지역\">충남 아산</td>\n<td data-label=\"서울에서 편도\">차 2시간<br />대중교통 3시간 30분</td>\n<td data-label=\"물\">유황온천 · 국민보양온천</td>\n<td data-label=\"겨울 값\">스파 51,000 / 59,000<br />대욕장만 13,000</td>\n</tr>\n<tr>\n<td data-label=\"온천\"><strong>테르메덴</strong></td>\n<td data-label=\"지역\">경기 이천</td>\n<td data-label=\"서울에서 편도\">차 1시간 10분<br />대중교통 2시간 50분</td>\n<td data-label=\"물\">pH 9.02 나트륨·중탄산천(원탕 40℃)</td>\n<td data-label=\"겨울 값\">종일권 55,000<br />만 65세 이상 27,500(본인·동반 1인 적용) · 대욕장 18,000</td>\n</tr>\n<tr>\n<td data-label=\"온천\"><strong>허심청</strong></td>\n<td data-label=\"지역\">부산 동래</td>\n<td data-label=\"서울에서 편도\">KTX 포함 3시간 50분<br />차 4시간 50분</td>\n<td data-label=\"물\">알칼리성 약식염천(원수 45~56℃)</td>\n<td data-label=\"겨울 값\">평일 15,000 / 주말 18,000<br />경로 할인 없음</td>\n</tr>\n</tbody>\n</table>\n</div>\n<h3><span class=\"num\">1</span>우리유황온천 — 구의역에서 걸어 십삼 분, 서울 안의 유황탕</h3>\n<figure class=\"figure figure--inline figure--stage\">\n<img src=\"../assets/hotspring-parents-seoul.jpg\" alt=\"서울 동네 건물 사이에 자리한 실내 온천탕을 그린 수채 일러스트. 타일 벽과 커다란 탕, 김이 오르고 창밖으로 낮은 건물들이 보인다\" width=\"1152\" height=\"864\" loading=\"lazy\" />\n<figcaption><span class=\"cap\">서울 동네 건물 사이에 자리한 실내 온천탕을 그린 수채 일러스트.</span> <span class=\"credit\">일러스트 · 시선마루 (AI 생성 이미지로 실제 장소와 다를 수 있습니다)</span></figcaption>\n</figure>\n<div class=\"spec\">\n<div class=\"spec__row\"><div class=\"spec__key\">주소</div><div>서울 광진구 자양로5길 33, YM프라젠스파 지하 2층 (자양동 663-21) · 02-3436-0005</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">가는 길</div><div>2호선 구의역 4번 출구에서 840m, 걸어 13분. 반포역에서 7호선으로 건대입구까지 12분, 2호선으로 한 정거장 — 도보까지 35분</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">물</div><div>지하 1,040m, 온천공 2공(평균 굴착 910m). 중탄산나트륨천에 유황이 든 알칼리성수, 평균 pH 9.41, 원수 최고 33.6℃, 하루 542톤</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">운영</div><div>매일 05:30~21:00, 연중무휴</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">요금</div><div>성인 평일 13,000원·주말·공휴일 15,000원. 만 65세 이상 경로 평일 11,000원·주말·공휴일 13,000원, 08시 이전 아침 온천 11,000·13,000원, 어린이(2~7세) 9,000원. 소금방은 여탕에서만 2,000원 추가</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">탕</div><div>남탕 — 대온천탕·열탕·냉탕·급냉탕·안마탕·히노끼탕·건식·습식 사우나. 여탕 — 대온천탕·열탕·냉탕·이벤트탕·안마탕·건식사우나·토굴방 6칸·소금방. 별도의 찜질방은 없음</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">주차</div><div>건물 지하 3층, 온천 이용객 3시간 무료(카운터에 차량번호 등록). 지하 4층은 아파트 전용</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">곁에</div><div>자양전통시장 걸어 12분(0.7km) · 뚝섬한강공원 걸어 27분(1.8km) · 아차산 생태공원, 건대입구 커먼그라운드</div></div>\n</div>\n<p>2005년에 문을 연 광진구 첫 온천이다. 지하 1,040m에서 두 개의 온천공으로 물을 올린다. 나트륨과 중탄산이 주성분이고 유황이 섞여 있어 유황 특유의 냄새가 난다. 평균 pH 9.41의 알칼리성수다.</p>\n<p>원수의 온도는 최고 33.6℃다. 몸을 담그는 탕의 온도는 탕마다 다르게 잡는다.</p>\n<p>온천 대욕장은 남탕과 여탕으로 나뉘어 있어 부부가 함께 들어갈 수 없다. 소금방과 토굴방은 여탕에만 있다. 어머니는 2,000원을 더 내고 소금방에 들어가실 수 있지만, 아버지는 같은 방을 쓸 수 없다. 남탕에는 대신 히노끼탕과 습식사우나가 있다. 나올 시간을 미리 정해 두는 편이 낫다.</p>\n<p>성인 요금은 평일 13,000원, 주말·공휴일 15,000원이다. 만 65세 이상은 평일 11,000원, 주말·공휴일 13,000원이고, 아침 8시 이전에 들어가도 같은 값이다. 제로페이와 문화누리카드를 쓸 수 있고, 건물 지하 3층 주차는 세 시간 무료다. 온천은 지하 2층이라 엘리베이터로 내려가는데, 2026년 가을에 엘리베이터 교체 공사 안내가 있었으니 방문 전에 전화로 동선을 한 번 확인하시길.</p>\n<p>온천을 마치면 자양전통시장이 걸어 십이 분이다. 반찬거리와 저녁거리를 사서 돌아오는 코스가 자연스럽다. 뚝섬한강공원은 걸어 이십칠 분이라 겨울에는 멀다. 해가 진 뒤에 한강을 걷는 일은 이 계획에서 빼는 편이 좋다.</p>\n<h3><span class=\"num\">2</span>파라다이스 스파 도고 — 오늘부터 성수기, 대욕장만 쓰면 13,000원</h3>\n<figure class=\"figure figure--inline figure--stage\">\n<img src=\"../assets/hotspring-parents-dogo.jpg\" alt=\"눈 쌓인 야외 온천 단지를 그린 수채 일러스트. 나무 정자 아래 김이 오르는 탕과 눈 덮인 썬베드, 뒤로 겨울 산이 보인다\" width=\"1344\" height=\"756\" loading=\"lazy\" />\n<figcaption><span class=\"cap\">눈 쌓인 야외 온천 단지와 정자 아래 탕을 그린 수채 일러스트.</span> <span class=\"credit\">일러스트 · 시선마루 (AI 생성 이미지로 실제 장소와 다를 수 있습니다)</span></figcaption>\n</figure>\n<div class=\"spec\">\n<div class=\"spec__row\"><div class=\"spec__key\">주소</div><div>충청남도 아산시 도고면 도고온천로 176 · 041-537-7100</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">가는 길</div><div>반포에서 차 약 2시간(106km). 대중교통은 서울고속버스터미널→천안→신창→430번 버스로 3시간 30분</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">물</div><div>유황온천. 황화수소 0.277mg/l · 규산 40.9 · 중탄산 187.0 · 칼슘 55.3. 하루 3,000톤. 충청도 1호 국민보양온천. 대욕장과 테마탕 40℃ 안팎, 실내외 온천풀 35℃ 안팎</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">운영</div><div>성수기(2026.12.18~2027.3.1) — 온천대욕장 08:00~20:00(월~목)·08:00~21:00(금~일·공휴일). 실내바데풀 09:00~19:00·09:00~20:00, 실외유수풀 10:00~19:00·10:00~20:00, 파도풀 11:00~17:00·10:00~19:50. 매표는 대욕장 마감 한 시간 전까지</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">요금</div><div>성수기 스파 주중 51,000원·주말 59,000원(온천대욕장과 실내외풀 포함). 선셋스파 34,000원(15시부터 발권, 다른 할인 불가), 나이트스파 25,000원(금·토·일·공휴일 17시부터). <strong>대욕장만 쓰면 주중·주말 모두 13,000원.</strong> 36개월 미만은 증빙을 지참하면 무료</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">곁에</div><div>외암민속마을 차 23분(17.1km) · 온양전통시장 차 26분(13.2km) · 온양민속박물관 차 30분(13.7km)</div></div>\n</div>\n<p>오늘부터 도고의 값이 성수기로 바뀐다. 성수기 주말 스파 값은 59,000원이고, 온천대욕장은 주말·공휴일 오전 8시부터 오후 9시까지 운영한다. 성수기 첫날이 금요일이라, 이번 주말부터 새 값과 새 시간으로 맞게 된다.</p>\n<p>부모님과 간다면 요금표에서 먼저 볼 것은 스파가 아니라 온천대욕장 값(13,000원)이다. 물놀이 시설을 쓰지 않고 온천대욕장만 이용하면 주중도 주말도 13,000원이다. 성수기 주말에도 값이 같다. 40℃ 안팎의 대욕장과 테마탕, 35℃ 안팎의 실내외 온천풀이 스파 요금에 들어 있지만, 파도풀과 슬라이드까지 가지 않아도 된다면 굳이 59,000원을 낼 이유가 없다. 다만 사우나는 주말에 현장 사정에 따라 입장이 일부 제한될 수 있다고 안내되어 있다.</p>\n<p>온천 뒤의 하루는 외암민속마을 쪽으로 잡는 편이 낫다. 차로 이십삼 분, 동절기에는 오전 9시부터 오후 5시까지 연다. 어른 2,000원이고 만 65세 이상은 무료다. 주차도 무료다. 다만 매주 월요일에는 민속관 같은 일부 시설이 쉰다. 돌아오는 길에 온양전통시장에 들러 반찬을 사면 저녁까지 해결된다.</p>\n<h3><span class=\"num\">3</span>테르메덴 — 만 65세 이상이면 종일권이 절반이 되는 곳</h3>\n<figure class=\"figure figure--inline figure--stage\">\n<img src=\"../assets/hotspring-parents-termeden.jpg\" alt=\"눈 내리는 숲속의 유리 돔 온천 홀을 그린 수채 일러스트. 둥근 바데풀에서 물줄기가 솟고 창밖은 눈 덮인 소나무숲이다\" width=\"1344\" height=\"756\" loading=\"lazy\" />\n<figcaption><span class=\"cap\">숲속 유리 돔 온천 홀과 바데풀을 그린 수채 일러스트.</span> <span class=\"credit\">일러스트 · 시선마루 (AI 생성 이미지로 실제 장소와 다를 수 있습니다)</span></figcaption>\n</figure>\n<div class=\"spec\">\n<div class=\"spec__row\"><div class=\"spec__key\">주소</div><div>경기도 이천시 모가면 사실로 984 · 031-645-2000</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">가는 길</div><div>반포에서 차 1시간 10분(70km). 신분당선→판교에서 경강선→이천역, 이천역에서 8203번 버스로 2시간 50분. 이천역에서 차로 15분</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">물</div><div>지하 800~1,200m, pH 9.02 나트륨·중탄산천. 원탕(용출) 온도 40℃이며 실제 수영장·바데풀 수온과는 다르다. 실내외 모든 용수가 천연 온천수</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">운영</div><div>성수기(2026.12.1~2027.3.1) — 온천대욕장 09:00~20:00(월~목)·09:00~22:00(금~일·공휴일), 풀&amp;스파 실내 09:00~19:00·09:00~21:00, 실외 09:00~18:00·09:00~20:00, 찜질스파 11:00~19:00·10:00~21:00. 12월 24일과 28~31일은 평일이어도 주말 시간으로 운영</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">요금</div><div>종일권 대인 55,000원·소인 45,000원, 오후권(14시 이후) 29,000원, 야간권(17시 이후) 25,000원, 온천대욕장권 18,000원. 찜질복 대여 5,000원</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">할인</div><div><strong>만 65세 이상·장애인은 종일권 50%(27,500원), 대욕장 20%(14,400원)</strong> — 본인과 동반 1인, 신분증 지참. 오후권·야간권은 제외. 이천시민은 종일권 40%</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">겨울 실외</div><div>실외 1층 온천풀·이벤트스파, 2층 파이어배스탕·인피니티풀, 마운틴슬라이드 운영. 워터플레이존과 키즈 슬라이드는 시즌 종료로 쉼</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">곁에</div><div>설봉공원 차 19분(12km) · 이천세라피아(경기도자미술관) 차 22분(11.6km)</div></div>\n</div>\n<p>네 곳 가운데 부모님의 나이가 값을 가장 크게 바꾸는 곳이다. 두 분 가운데 한 분만 만 65세 이상이어도 본인과 동반 1인까지 할인되어, 어른 두 사람 종일권이 55,000원이 된다. 한 사람 값으로 두 사람이 들어가는 셈이다. 두 분 모두 만 65세 이상이면 각각 본인과 동반 1인까지 할인을 받을 수 있다. 온천대욕장만 쓰겠다면 18,000원이 14,400원이 된다. 신분증만 챙기면 된다.</p>\n<p>다만 할인이 붙는 권종을 골라야 한다. 오후 두 시 이후에 가서 오후권을 사면 29,000원 그대로다. 두 시간 일찍 나서서 종일권을 사는 편이 오히려 싸다. 겨울에는 해가 짧으니 그 두 시간이 아깝지도 않다.</p>\n<p>겨울에도 실외 1층 온천풀과 이벤트스파, 2층 파이어배스탕과 인피니티풀, 마운틴슬라이드는 운영한다. 워터플레이존과 키즈 슬라이드는 시즌 종료로 쉰다. 파이어배스의 불 연출은 토·일요일과 연휴 오후 5시에 하루 한 번, 10분 동안 켠다.</p>\n<p>온천 뒤에는 이천 쌀밥 정식으로 한 끼를 먹고, 세라피아에 들르면 된다. 경기도자미술관이 함께 있는 자리로, 성인 3,000원이고 만 65세 이상은 무료다. 오전 열 시부터 오후 여섯 시까지 열고 입장은 다섯 시에 마감하며, 월요일은 쉰다. 날이 덜 추우면 설봉공원 산책을 더해도 좋다.</p>\n<h3><span class=\"num\">4</span>허심청 — 새벽 다섯 시 반에 문을 여는 도심 온천</h3>\n<figure class=\"figure figure--inline figure--stage\">\n<img src=\"../assets/hotspring-parents-heosimcheong.jpg\" alt=\"유리 돔 천장 아래 넓은 온천탕과 분수가 있는 대형 온천 홀을 그린 수채 일러스트. 가장자리로 긴 나무 의자가 늘어서 있다\" width=\"1344\" height=\"756\" loading=\"lazy\" />\n<figcaption><span class=\"cap\">유리 돔 천장 아래 대형 온천장을 그린 수채 일러스트.</span> <span class=\"credit\">일러스트 · 시선마루 (AI 생성 이미지로 실제 장소와 다를 수 있습니다)</span></figcaption>\n</figure>\n<div class=\"spec\">\n<div class=\"spec__row\"><div class=\"spec__key\">주소</div><div>부산광역시 동래구 온천장로107번길 32, 4·5층 (호텔농심과 이어짐) · 051-550-2200</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">가는 길</div><div>서울역에서 KTX로 부산역까지 2시간 16분, 1호선 온천장역까지 26분 — 모두 3시간 50분. 온천장역 1번 출구에서 걸어 9분. 차로는 4시간 50분(390km)</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">물</div><div>알칼리성 약식염천. 원수(용출) 온도 45~56℃이며 실제 입욕하는 탕의 온도는 다르다. 마그네슘 함량이 많은 온천. 4,300㎡에 남녀 3,000명, 40여 종의 탕</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">운영</div><div>매일 05:30~22:00(입장은 21:30까지), 찜질시설 06:30~21:00, 연중무휴</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">요금</div><div>중학생 이상 평일 15,000원·토·일·공휴일 18,000원, 초등학생 11,000·12,000원, 12개월~미취학 7,000원, 20인 이상 단체 12,000·15,000원. 찜질은 가운 대여 4,000원 별도</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">이용</div><div>들어갈 때 내지 않고, 나올 때 4층 안내데스크에서 계산하는 후불제</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">주차</div><div>건물 주차장. 온천만 이용하면 4시간 무료</div></div>\n<div class=\"spec__row\"><div class=\"spec__key\">곁에</div><div>온천천 산책로(온천장역 앞) · 동래시장 걸어 42분(2.6km) · 온천장 카페거리</div></div>\n</div>\n<p>동래온천은 신라 때부터 사람이 몸을 담가 온 물이다. 다리를 다친 학이 날아오른 자리에서 뜨거운 물이 솟았다는 이야기가 전한다. 1991년 동래의 재개발과 함께 문을 연 허심청은 그 물을 쓰는 대형 온천 시설이다. 유리 돔 아래 4,300㎡의 홀에 장수탕·화목탕·청자탕·동굴탕·노천탕까지 마흔 가지가 넘는 탕이 모여 있다.</p>\n<p>이곳의 값어치는 새벽 다섯 시 반에 문을 연다는 데 있다. 부산에 아침 기차로 닿아 하루를 여기서 시작할 수 있다. 안내된 원수(용출) 온도는 45~56℃이며, 실제로 몸을 담그는 탕의 온도는 이와 다르다. 나올 때 계산하는 후불제라 지갑을 들고 다닐 일이 없고, 찜질까지 하려면 가운 4,000원을 따로 낸다.</p>\n<p>이곳은 나이로 값을 깎지 않는다. 경로 할인은 따로 없다. 대신 평일 15,000원, 주말 18,000원으로 값 자체가 낮고, 주차 네 시간이 무료다. 온천을 마치고 온천천을 따라 걸으면 카페거리가 이어지고, 조금 더 걷겠다면 동래시장까지 사십 분 남짓이다. 다만 겨울 저녁에 그 거리를 걸을 계획이라면 낮으로 옮기는 편이 좋다.</p>\n<h3>부모님과 갈 때 미리 정해 둘 것</h3>\n<p><strong>어느 문으로 들어가 어디서 내리는지.</strong> 우리유황온천은 건물 지하 2층, 허심청은 4·5층이다. 엘리베이터가 있지만 어느 출입구에서 타는지에 따라 걷는 거리가 달라진다. 우리유황온천은 2026년 가을에 엘리베이터 교체 공사 안내가 있었으니 전화로 동선을 확인하는 편이 안전하다. 온천장역에서 허심청까지는 걸어 구 분이고, 구의역에서 우리유황온천까지는 십삼 분이다. 지팡이를 짚으신다면 그 시간을 두 배로 잡는다.</p>\n<p><strong>온천과 찜질은 다른 방이다.</strong> 우리유황온천에는 별도의 찜질방이 없고, 소금방과 토굴방은 여탕에만 있다. 테르메덴의 찜질스파는 찜질복을 빌려야 들어갈 수 있고(5,000원), 허심청의 찜질은 가운 대여료(4,000원)를 따로 낸다. 도고의 사우나는 주말에 입장이 제한될 수 있다. 대욕장과 사우나는 남녀가 나뉘어 있어 부부가 함께 이용할 수 없다. 두 분이 같은 공간에서 시간을 보내고 싶다면, 수영복을 입고 함께 들어가는 도고 스파의 실내외 풀장이나 테르메덴의 풀&amp;스파 쪽으로 계획을 세우는 편이 낫다.</p>\n<p><strong>물의 온도.</strong> 허심청은 원수(용출) 온도가 45~56℃로 안내되어 있으나 실제 입욕하는 탕의 온도와는 다르다. 도고의 대욕장과 테마탕은 40℃ 안팎, 테르메덴은 원탕 온도 40℃, 우리유황온천은 원수 최고 33.6℃로 안내되어 있다. 고령자는 지나치게 뜨거운 탕이나 급격한 냉온욕을 피하고, 무리하지 않는 범위에서 온천을 즐기는 것이 좋다. 입욕 전후 충분히 수분을 섭취하고, 심혈관질환이나 혈압 관련 질환이 있다면 의료진과 상담한 뒤 이용하는 것이 안전하다. 물에서 나온 뒤에 앉을 자리가 어디인지도 미리 봐 두면 좋다.</p>\n<p><strong>해가 지는 시각.</strong> 12월의 해는 다섯 시를 넘기면 진다. 온천이 끝나는 시간보다 바깥이 먼저 어두워지므로, 시장이나 산책은 온천 앞에 두고, 온천을 마지막에 두는 편이 낫다. 문 닫는 시간은 곳마다 다르다. 허심청은 밤 10시(입장 9시 30분까지), 테르메덴 대욕장은 금~일·공휴일 밤 10시(월~목 오후 8시), 도고는 주말 오후 9시, 우리유황온천은 오후 9시다.</p>\n<p><strong>신분증.</strong> 만 65세 이상이면 테르메덴 종일권이 27,500원(본인과 동반 1인), 우리유황온천은 평일 11,000원(주말·공휴일 13,000원)이 되고, 외암민속마을과 세라피아는 입장이 무료다. 할인을 받는 곳에서는 현장에서 나이를 확인하므로 신분증이 있어야 한다. 두 분이 함께 가신다면 지갑 한 곳에 모아 두는 편이 좋다.</p>\n<h3>출처와 확인</h3>\n<ul class=\"sources\">\n<li>추천 — 미스터멘션 미멘레터 「부모님과 가기 좋은 겨울 온천 4곳」, 2026년 12월 11일자</li>\n<li>우리유황온천 이용요금 · <a href=\"https://wooriyuhwangspa.com/visit-prices.html\" rel=\"nofollow noopener\" target=\"_blank\">wooriyuhwangspa.com/visit-prices.html</a></li>\n<li>우리유황온천 오시는 길 · <a href=\"https://wooriyuhwangspa.com/visit-directions.html\" rel=\"nofollow noopener\" target=\"_blank\">wooriyuhwangspa.com/visit-directions.html</a></li>\n<li>우리유황온천 온천수 이야기 · <a href=\"https://wooriyuhwangspa.com/about-water.html\" rel=\"nofollow noopener\" target=\"_blank\">wooriyuhwangspa.com/about-water.html</a></li>\n<li>우리유황온천 시설 둘러보기(탕·사우나) · <a href=\"https://wooriyuhwangspa.com/facilities-baths.html\" rel=\"nofollow noopener\" target=\"_blank\">wooriyuhwangspa.com/facilities-baths.html</a></li>\n<li>우리유황온천 고객센터(운영시간·주차·찜질방 안내) · <a href=\"https://wooriyuhwangspa.com/support-faq.html\" rel=\"nofollow noopener\" target=\"_blank\">support-faq.html</a> · <a href=\"https://wooriyuhwangspa.com/support-news.html\" rel=\"nofollow noopener\" target=\"_blank\">support-news.html</a></li>\n<li>파라다이스 스파 도고 이용시간·요금 · <a href=\"https://www.paradisespa.co.kr/Guidance/ServiceTime.do\" rel=\"nofollow noopener\" target=\"_blank\">paradisespa.co.kr/Guidance/ServiceTime.do</a></li>\n<li>파라다이스 스파 도고 온천 이야기(성분·보양온천) · <a href=\"https://www.paradisespa.co.kr/SpaDogo/SpaStory.do?MM=508\" rel=\"nofollow noopener\" target=\"_blank\">paradisespa.co.kr/SpaDogo/SpaStory.do?MM=508</a></li>\n<li>테르메덴 이용시간·요금·할인 · <a href=\"https://termeden.com/poolspa_infomation_use.html\" rel=\"nofollow noopener\" target=\"_blank\">termeden.com/poolspa_infomation_use.html</a></li>\n<li>부산시 VisitBusan 「허심청」 · <a href=\"https://www.visitbusan.net/index.do?lang_cd=ko&amp;menuCd=DOM_000000202002001000&amp;uc_seq=1754\" rel=\"nofollow noopener\" target=\"_blank\">visitbusan.net (uc_seq=1754)</a></li>\n<li>동래구 문화관광 「허심청」 · <a href=\"https://www.dongnae.go.kr/index.dongnae?menuCd=DOM_000000401001007000\" rel=\"nofollow noopener\" target=\"_blank\">dongnae.go.kr (허심청)</a></li>\n<li>외암민속마을 이용안내(관람시간·입장료·면제) · <a href=\"https://oeam.co.kr/main/index.php?m_id=31\" rel=\"nofollow noopener\" target=\"_blank\">oeam.co.kr/main/index.php?m_id=31</a></li>\n<li>한국도자재단 경기도자미술관(이천세라피아) 관람안내 · <a href=\"https://www.kocef.org/html/?menuid=kcf010102\" rel=\"nofollow noopener\" target=\"_blank\">kocef.org (경기도자미술관)</a></li>\n<li>이동 시간 — 지도 경로 조회 기준 예상 소요 시간(2026년 12월 19일(토) 오전 10시 출발). 도보 거리는 카카오 지도 기준</li>\n</ul>\n<p class=\"note\">이 원고는 2026년 12월 18일 오전에 각 시설의 공식 안내와 지방자치단체 안내를 직접 열어 확인한 내용으로 썼습니다. 값과 운영시간은 시설 사정으로 바뀔 수 있으니 출발 전에 한 번 더 확인하시기 바랍니다. 미멘레터의 사진은 쓰지 않았고, 대표 그림을 포함한 일러스트 5장은 AI로 생성한 이미지이며 실제 장소와 다를 수 있습니다.</p>\n<p class=\"sign\">— 추천 · 미스터멘션(미멘레터) / 정리 · 시선마루 편집부 · 2026. 12. 18.</p>";

  /* 2026-12-18 인물 인터뷰 — 레드클래식 안희정 대표 (review-interview-anhuijeong-20261218) */
  var INTERVIEW_ANHUIJEONG_BODY = "<p class=\"lede\">“익숙한 소재로 익숙하지 않은 이야기를 하고 싶었습니다.” 〈화이트 라이 크리스마스〉를 처음 구상하게 된 계기를 묻자 안희정 대표가 한 말이다.</p>\n\n<figure class=\"figure figure--shorts\">\n  <video src=\"../assets/siseonmaru-anhuijeong-shorts-20261220.mp4\" poster=\"../assets/interview-anhuijeong-profile.jpg\" width=\"1080\" height=\"1920\" controls playsinline preload=\"metadata\" aria-label=\"시선마루 쇼츠로 보는 안희정 대표 인터뷰 (41초)\"></video>\n  <figcaption>▶ 시선마루 쇼츠로 보는 안희정 대표 인터뷰 (41초)<span class=\"shorts__credit\"> · 사진 레드클래식 제공</span></figcaption>\n</figure>\n\n<p>안 대표는 클래식 피아니스트로 활동하며 음악이 지닌 아름다움과 감동을 더 많은 사람과 나누고 싶었다고 한다. 클래식 음악을 어렵게 느끼는 이들도 조금 더 쉽고 친근하게 클래식을 경험할 수 있도록 한 것이 공연 기획의 출발점이었다. 안 대표가 이끄는 레드클래식은 클래식 음악의 정통성을 기반으로 연극·뮤지컬·무용·미디어아트 등 장르의 경계를 넘어 새로운 예술적 경험을 만들어가는 공연예술 기획·제작 단체다. 슬로건은 ‘Taste the Arts’다.</p>\n\n<p>〈화이트 라이 크리스마스〉는 작곡가가 이전에 피노키오와 한 소녀를 소재로 만들었던 짧은 리딩 공연에서 시작됐다. 새로운 작품을 구상하던 중 그 공연에서 가능성을 발견한 안 대표는 창작진과 함께 이야기의 구조와 인물의 관계를 넓혀 갔고, 소녀에게는 성냥팔이 소녀라는 또 다른 고전 인물의 서사를 부여했다. 진짜 사람이 되기를 꿈꾸는 피노키오와 인간다운 삶의 온기를 바라는 성냥팔이 소녀. 서로 다른 결핍과 소망을 가진 두 인물이 클래식 선율과 노래, 연기가 어우러지는 한 무대에서 만난다. 이 무대를 기획·제작한 레드클래식의 안희정 대표를 서면으로 만났다.</p>\n\n<figure class=\"figure figure--inline figure--stage\">\n  <img src=\"../assets/interview-anhuijeong-stage.jpg?v=20261218-rot\" alt=\"소월아트홀 무대 위 〈화이트 라이 크리스마스〉 화면 앞으로 피아노와 의자, 크리스마스트리와 곰인형 소품이 놓여 있고 객석이 관객으로 가득 찬 공연 현장\" width=\"1344\" height=\"1344\" loading=\"lazy\" decoding=\"async\">\n  <figcaption><span class=\"cap\">소월아트홀에서 진행된 〈화이트 라이 크리스마스〉 공연 현장. 레드클래식에 따르면 여섯 차례 공연 모두 객석을 가득 채웠다.</span> <span class=\"credit\">사진 · 레드클래식 제공</span></figcaption>\n</figure>\n\n<h3>여섯 번의 무대, 레드클래식이 밝힌 약 3,000명의 관객</h3>\n<div class=\"qa\">\n<p class=\"q\">Q. 2026 공연봄날에 지원한 253개 작품 가운데 선정되어 소월아트홀에서 〈화이트 라이 크리스마스〉를 선보이셨습니다. 실제 공연에서 관객들의 반응은 어땠나요?</p>\n<div class=\"a\">\n<p>이번 〈화이트 라이 크리스마스〉는 소월아트홀에서 진행된 여섯 차례의 공연 모두 객석을 가득 채우며 약 3,000명의 관객과 만날 수 있었습니다.</p><p>레드클래식은 올해로 네 번째 공연봄날을 함께하고 있습니다. 그동안 클래식 음악과 프로젝션 맵핑을 활용한 〈클래식x미디어아트 인생그림책〉으로 학생 관객들에게 많은 사랑을 받았는데, 올해는 클래식과 뮤지컬을 융합한 창작 음악극으로 또 한 번 좋은 반응을 얻을 수 있어 뜻깊었습니다.</p><p>공연 이후 관객분들이 남겨주신 후기를 읽으면서 특히 인상적이었던 것은 작품을 감상하는 관점이 다양했다는 점입니다. 클래식 피아노 선율과 배우들의 노래, 연기가 어우러지는 무대에 대한 호평도 있었고, 작품 속 인물의 선택과 행동에 대해 자신의 생각을 풀어낸 후기도 있었습니다.</p><p>클래식 음악을 기반으로 다양한 형태의 창작 작품을 선보이고 있는데, 이번 공연에서도 관객들이 음악과 이야기를 함께 즐기고 작품이 던지는 질문에 공감해 주셨다는 점이 제작자로서 무엇보다 기뻤습니다.</p>\n</div>\n</div>\n\n<blockquote class=\"pullquote\"><p>관객들이 음악과 이야기를 함께 즐기고 작품이 던지는 질문에 공감해 주셨다는 점이 제작자로서 무엇보다 기뻤습니다.</p><cite>— 안희정 레드클래식 대표</cite></blockquote>\n\n<h3>‘Taste the Arts’ — 클래식의 정통성 위에서</h3>\n<div class=\"qa\">\n<p class=\"q\">Q. 제작자로서의 감동이 더욱 컸겠습니다. 레드클래식은 어떤 회사인가요?</p>\n<div class=\"a\">\n<p>레드클래식은 클래식 음악의 정통성을 기반으로 장르의 경계를 넘어 새로운 예술적 경험을 만들어가는 공연예술 기획, 제작 단체입니다.</p><p>클래식 피아니스트로 활동하면서 음악이 지닌 아름다움과 감동을 더 많은 사람과 나누고 싶었습니다. 클래식 음악을 어렵게 느끼는 분들이 조금 더 쉽고 친근하게 클래식 음악을 경험할 수 있도록 하고자 시작한 것이 공연 기획의 출발점이었습니다. 누구나 자신의 감각과 경험을 통해 예술을 향유할 수 있기를 바라는 마음은 레드클래식의 슬로건인 ‘Taste the Arts’에도 담겨 있습니다.</p><p>이러한 생각은 클래식 음악을 연극, 뮤지컬, 무용, 미디어아트 등 다양한 예술 장르와 결합하는 창작 작업으로 이어졌습니다. 각 장르의 고유한 예술성과 전문성을 존중하면서 서로의 표현 가능성을 확장하는 작품을 만들어가고 있습니다. 저희에게 장르의 융합은 이야기를 전달하는 하나의 방법이며, 그 이야기의 중심에는 언제나 사람이 있습니다.</p>\n</div>\n</div>\n\n<blockquote class=\"pullquote\"><p>장르의 융합은 이야기를 전달하는 하나의 방법이며, 그 이야기의 중심에는 언제나 사람이 있습니다.</p><cite>— 안희정 레드클래식 대표</cite></blockquote>\n\n<h3>익숙한 소재로, 익숙하지 않은 이야기</h3>\n<div class=\"qa\">\n<p class=\"q\">Q. 〈화이트 라이 크리스마스〉를 처음 구상하시게 된 계기가 궁금합니다.</p>\n<div class=\"a\">\n<p>익숙한 소재로 익숙하지 않은 이야기를 하고 싶었습니다.</p><p>새로운 작품을 구상하던 중 작곡가가 이전에 피노키오와 한 소녀를 소재로 제작했던 짧은 리딩 공연을 접하게 되었습니다. 그 안에서 새로운 작품으로 발전시킬 수 있는 가능성을 발견했고, 창작진과 함께 이야기의 구조와 인물의 관계를 확장해 나가기 시작했습니다.</p><p>그 과정에서 소녀에게 성냥팔이 소녀라는 또 다른 고전 속 인물의 서사를 부여하고, 제페토와 다양한 인형 캐릭터를 등장시키며 작품의 세계를 더욱 풍성하게 만들었습니다.</p><p>진짜 사람이 되기를 꿈꾸는 피노키오와 인간다운 삶의 온기를 바라는 성냥팔이 소녀. 서로 다른 결핍과 소망을 가진 두 인물의 만남을 통해 관객들이 익숙하게 알고 있던 고전 속에서 새로운 이야기와 질문을 발견할 수 있기를 바랐습니다.</p>\n</div>\n</div>\n\n<h3>선의의 거짓말, 그 선택에 담긴 마음</h3>\n<div class=\"qa\">\n<p class=\"q\">Q. 제목의 ‘화이트 라이(선의의 거짓말)’가 이 작품에서는 어떤 의미로 다가오는지, 관객들에게 가장 전하고 싶었던 메시지는 무엇인가요?</p>\n<div class=\"a\">\n<p>진짜 사람이 되기 위해 거짓말을 해서는 안 되는 피노키오가 누군가를 위해 거짓말을 해야 한다면 어떤 선택을 할까요?</p><p>〈화이트 라이 크리스마스〉는 이러한 역설적인 상황을 통해 무엇이 우리를 진정으로 인간답게 만드는지 질문하는 작품입니다. 거짓말이라는 행위 자체의 옳고 그름을 넘어, 그 선택에 담긴 마음을 들여다보고 싶었습니다.</p><p>기술의 발전으로 세상은 빠르게 변화하고 있지만, 사랑받고 싶은 마음, 누군가와 연결되고 싶은 마음, 타인의 아픔에 공감하는 마음은 시대가 변해도 달라지지 않는다고 생각합니다. 실제로 공연 이후 선의의 거짓말이 과연 옳은 선택인지 고민하며 자신의 생각을 풀어낸 관객 후기도 있었습니다. 작품이 던진 질문이 공연이 끝난 이후에도 이어지고 있다는 점이 인상적이었습니다.</p><p>결국 이 작품을 통해 이야기하고 싶었던 것은 거짓말 자체보다는 사람을 향한 마음입니다. 하나의 정답을 제시하기보다는 관객들이 각자의 삶 속에서 소중한 사람과 관계를 돌아보고, 진정한 인간다움의 의미를 생각해 볼 수 있기를 바랐습니다.</p>\n</div>\n</div>\n\n<blockquote class=\"pullquote\"><p>결국 이 작품을 통해 이야기하고 싶었던 것은 거짓말 자체보다는 사람을 향한 마음입니다.</p><cite>— 안희정 레드클래식 대표</cite></blockquote>\n\n<h3>클래식과 극, 경계를 넘는 무대</h3>\n<div class=\"qa\">\n<p class=\"q\">Q. 레드클래식은 평소 살롱 콘서트나 클래식 전통을 넘나드는 무대를 꾸준히 만들어 오셨는데, 이번 작품에서도 클래식 피아노 선율과 배우들의 노래·연기가 어우러진 점이 인상적이었습니다. 음악과 극을 결합할 때 가장 신경 쓰신 부분은 무엇인가요?</p>\n<div class=\"a\">\n<p>가장 중요하게 생각한 것은 뮤지컬의 극적 전달력을 살리면서도 클래식 음악이 지닌 고유의 깊이와 울림을 잃지 않는 것이었습니다.</p><p>이번 작품에서는 뮤지컬 작가와 작곡가의 창작 역량에 레드클래식의 클래식 음악적 전문성을 결합했습니다. 기존 클래식 음악이 단순한 배경음악에 머무르지 않고 인물의 감정과 극의 흐름을 이끌어갈 수 있도록 음악과 장면의 관계를 중요하게 고려했습니다. 특히 작곡가는 기존 클래식 작품과 편곡, 새롭게 창작한 음악을 유기적으로 연결해 작품 전체에 음악적 통일성을 더해주었습니다.</p><p>로시니의 오페라 〈세비야의 이발사〉 중 ‘Zitti, zitti, piano, piano’를 활용한 장면이 대표적인 예입니다. 원곡이 지닌 위트와 리듬감은 극적 재미를 더하고, 관객은 이야기에 몰입하는 과정에서 자연스럽게 오페라 음악의 매력을 경험하게 됩니다.</p><p>클래식 음악을 통해 극의 표현력을 확장하고, 극을 통해 클래식 음악을 새로운 방식으로 경험하게 하는 것. 그것이 레드클래식이 추구하는 장르 융합의 방향입니다.</p>\n</div>\n</div>\n\n<h3>객석 안의 아이와 어른</h3>\n<div class=\"qa\">\n<p class=\"q\">Q. 이번 공연이 청소년과 가족 관객이 함께 보는 무대였는데, 객석에서 특별히 기억에 남는 반응이나 에피소드가 있었나요? 아이들과 어른들이 느끼는 포인트가 달랐을 것 같은데요.</p>\n<div class=\"a\">\n<p>공연봄날은 학생들이 직접 공연장을 찾아 수준 높은 공연예술을 경험할 수 있도록 마련된 사업인데, 올해는 처음으로 가족과 함께 관람할 수 있는 기회도 마련되었습니다. 덕분에 초등학생부터 고등학생, 어린아이부터 부모님까지 폭넓은 연령층의 관객을 만날 수 있었습니다.</p><p>피노키오를 응원하는 아이들의 목소리와 이야기에 몰입해 눈물을 흘리는 아이들과 부모님들의 모습이 기억에 남습니다. 특히 가족 관람 회차에서 다음에 펼쳐질 장면을 미리 이야기하는 아이들이 있었는데, 이미 공연을 관람한 아이들이 다시 찾아온 것 같아 무척 반갑고 기뻤습니다.</p><p>아이들이 인물과 이야기에 몰입하며 즉각적인 반응을 보여주었다면, 어른들은 작품 속 관계와 선택의 의미를 자신의 삶에 비추어 감상하기도 했습니다. 아이를 위해 공연을 보러 왔지만 어른인 자신에게도 많은 생각할 거리를 남겨준 작품이었다는 후기도 기억에 남습니다.</p><p>저는 좋은 가족 공연이란 모든 세대가 같은 감동을 느끼는 공연이 아니라, 하나의 작품 안에서 각자의 감동을 발견할 수 있는 공연이라고 생각합니다. 이번 공연을 통해 그러한 가능성을 다시 한번 확인할 수 있었습니다.</p>\n</div>\n</div>\n\n<figure class=\"figure figure--inline figure--stage\">\n  <img src=\"../assets/interview-anhuijeong-shoot.jpg?v=20261218-rot\" alt=\"소월아트홀 무대 위에 카메라와 조명을 세우고 촬영이 진행 중인 현장 — 분홍색 정장을 입은 안희정 대표가 의자에 앉아 있고 앞쪽 객석에 스태프들이 보인다\" width=\"1344\" height=\"1008\" loading=\"lazy\" decoding=\"async\">\n  <figcaption><span class=\"cap\">무대 위에서 진행된 인터뷰 촬영 현장.</span> <span class=\"credit\">사진 · 레드클래식 제공</span></figcaption>\n</figure>\n\n<blockquote class=\"pullquote\"><p>좋은 가족 공연이란 모든 세대가 같은 감동을 느끼는 공연이 아니라, 하나의 작품 안에서 각자의 감동을 발견할 수 있는 공연이라고 생각합니다.</p><cite>— 안희정 레드클래식 대표</cite></blockquote>\n\n<h3>내년, 그리고 베토벤 서거 200주년</h3>\n<div class=\"qa\">\n<p class=\"q\">Q. 연말을 지나 내년에는 레드클래식에서 어떤 새로운 무대나 프로젝트를 준비하고 계신지 살짝 들려주실 수 있을까요?</p>\n<div class=\"a\">\n<p>내년에는 그동안 제작해 온 어린이 음악극을 비롯한 기존 창작 레퍼토리의 완성도를 높이고, 보다 다양한 무대에서 관객들과 만날 수 있도록 준비하고 있습니다. 한 번의 공연으로 끝나는 것이 아니라 지속적으로 발전하고 사랑받을 수 있는 레퍼토리를 구축하는 것 역시 레드클래식의 중요한 과제입니다.</p><p>또한 2027년 베토벤 서거 200주년을 맞아 그의 음악과 삶을 조명하는 공연도 구상하고 있습니다. 위대한 작곡가로서의 베토벤뿐만 아니라 한 인간으로서 그가 겪었던 고뇌와 삶에 대한 의지를 이야기하고 싶습니다.</p><p>지금은 수많은 자극과 콘텐츠가 넘쳐나지만, 충분히 느끼고 생각하기도 전에 모든 것이 빠르게 소비되고 잊히는 시대인 것 같습니다. 그런 시대를 살아가면서 수백 년이 지나도 변함없이 사랑받고, 다시 마주할 때마다 새로운 감동을 주는 고전의 힘을 더욱 깊이 느끼게 됩니다.</p><p>저는 클래식 음악이 지닌 그 힘을 믿습니다. 앞으로도 클래식의 본질을 지키면서 사람의 마음에 닿는 작품을 만들어가고 싶습니다. 더 강렬한 자극보다는 더 깊은 울림을 주고, 관객이 잠시 머물러 느끼고 생각할 수 있는 공연, 그리고 무대의 막이 내린 이후에도 오래도록 여운이 남는 작품을 준비해 나가겠습니다.</p>\n</div>\n</div>\n\n<h3>독자에게 — 자신만의 방식으로 예술을 즐기길</h3>\n<div class=\"qa\">\n<p class=\"q\">Q. 마지막으로 문화예술정보지 《시선마루》 독자분들과 공연을 사랑하는 분들께 따뜻한 인사 한마디 부탁드립니다.</p>\n<div class=\"a\">\n<p>레드클래식의 슬로건인 ‘Taste the Arts’처럼 예술은 누군가의 해석이나 정해진 기준이 아니라 자신의 감각과 경험으로 즐길 때 더욱 특별해진다고 생각합니다.</p><p>《시선마루》 독자 여러분께서도 일상 속에서 자신만의 방식으로 예술을 즐기는 순간이 많아지기를 바랍니다.</p><p>올 한 해 공연장에서 함께해 주신 모든 분께 감사드리며, 새해에도 좋은 작품으로 찾아뵙겠습니다. 따뜻하고 행복한 연말 보내시기를 바랍니다.</p>\n</div>\n</div>\n\n<blockquote class=\"pullquote\"><p>‘Taste the Arts’처럼 예술은 누군가의 해석이나 정해진 기준이 아니라 자신의 감각과 경험으로 즐길 때 더욱 특별해진다고 생각합니다.</p><cite>— 안희정 레드클래식 대표</cite></blockquote>\n\n<p class=\"note\">이 인터뷰는 서면으로 진행했습니다. 안희정 대표가 2026년 12월 18일 보내 주신 답변을 바탕으로 정리했고, 사진은 레드클래식에서 제공했습니다.</p>\n\n<p class=\"sign\">— 정리 · 시선마루 편집부 · 2026. 12. 18.</p>";

  var ARTICLES = [
    {
      id: 'people-anhuijeong-20261218',
      card: "../assets/card-interview-anhuijeong.jpg?v=20261218-rot",
      cat: 'people',
      catLabel: '인물',
      subtag: '레드클래식 안희정 대표',
      corner: '시선마루 — 문화예술인을 만나다',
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
      photo: "../assets/interview-anhuijeong-profile.jpg?v=20261218-rot",
      ogImage: "../assets/interview-anhuijeong-profile.jpg",
      alt: "짙은 검정 배경 앞에서 검은색 민소매 터틀넥을 입고 환하게 웃고 있는 레드클래식 안희정 대표의 프로필 사진",
      caption: "레드클래식 안희정 대표.",
      credit: "사진 · 레드클래식 제공",
      figureHTML: "<figure class=\"article__figure article__figure--ivhero\"><div class=\"ivhero\"><div class=\"ivhero__text\"><p class=\"ivhero__kicker\">시선마루 <span aria-hidden=\"true\">—</span> 문화예술인을 만나다</p><span class=\"ivhero__rule\" aria-hidden=\"true\"></span><p class=\"ivhero__name\">안희정</p><p class=\"ivhero__role\">레드클래식 대표<span>〈화이트 라이 크리스마스〉 기획·제작</span></p></div><div class=\"ivhero__photo\"><img src=\"../assets/interview-anhuijeong-profile.jpg?v=20261218-rot\" alt=\"짙은 검정 배경 앞에서 검은색 민소매 터틀넥을 입고 환하게 웃고 있는 레드클래식 안희정 대표의 프로필 사진\" width=\"1000\" height=\"1500\"></div></div><figcaption><span class=\"cap\">레드클래식 안희정 대표.</span> <span class=\"credit\">사진 · 레드클래식 제공</span></figcaption></figure>",
      body: INTERVIEW_ANHUIJEONG_BODY
    },

    {
      id: 'travel-hotspring-parents-2026-12-18',
      card: '../assets/card-hotspring-parents.jpg',
      cat: 'travel',
      catLabel: '여행',
      subtag: '겨울 온천',
      sample: false,
      title: "겨울에 부모님과 가기 좋은 국내 온천 4곳",
      dek: "서울 광진의 유황탕에서 아산 도고, 이천 테르메덴, 부산 동래 허심청까지 — 추천은 미스터멘션(미멘레터), 값과 시간은 각 시설 공식 안내로 다시 확인했습니다",
      reporter: '정리 · 시선마루 편집부 (추천 · 미스터멘션 미멘레터)',
      date: '2026-12-18',
      dateLabel: '2026. 12. 18.',
      readMin: 8,
      summary: [
        "미멘레터가 부모님과 가기 좋은 겨울 온천으로 꼽은 네 곳입니다. 서울 안에 한 곳, 차로 두 시간 안에 둘, 하루를 내어야 하는 곳이 하나.",
        "값이 바뀐 곳이 둘입니다. 아산 도고는 오늘(12월 18일)부터, 이천 테르메덴은 12월 1일부터 성수기 요금입니다.",
        "테르메덴은 한 분만 만 65세 이상이어도 본인과 동반 1인까지 종일권이 27,500원이 됩니다. 우리유황온천은 만 65세 이상 평일 11,000원(주말·공휴일 13,000원)이고, 외암민속마을과 이천세라피아는 만 65세 이상 무료입니다."
      ],
      photo: '../assets/hotspring-parents-hero.jpg',
      ogImage: '../assets/hotspring-parents-hero.jpg',
      alt: "눈이 내리는 겨울 저녁, 김이 오르는 야외 온천탕에 나란히 앉은 노부부의 뒷모습을 그린 수채 일러스트. 탕 옆 나무 덱에 등불이 켜져 있다",
      caption: "눈이 내리는 겨울 저녁, 야외 온천탕에 나란히 앉은 노부부의 뒷모습을 그린 수채 일러스트.",
      credit: "일러스트 · 시선마루 (AI 생성 이미지로 실제 장소와 다를 수 있습니다)",
      figureHTML: HOTSPRING_PARENTS_HERO,
      body: HOTSPRING_PARENTS_BODY
    },

    {
      id: 'travel-pension-family-2026-12-18',
      card: '../assets/card-pension-family.jpg',
      cat: 'travel',
      catLabel: '여행',
      subtag: '서울근교 펜션',
      sample: false,
      title: '온 가족이 머물고 싶은 서울근교 펜션 7곳',
      dek: '겨울에 문을 닫지 않는 집들 — 신논현역에서 티맵 기준 예상 소요 시간 47분부터 1시간 53분까지',
      reporter: '글 · 시선마루 편집부',
      date: '2026-12-18',
      dateLabel: '2026. 12. 18.',
      readMin: 9,
      summary: [
        '신논현역에서 티맵 기준 예상 소요 시간이 가장 짧은 곳은 용인 양지(47분), 가장 긴 곳은 강화 석모도(1시간 53분)다. 일곱 곳 모두 예상 소요 시간이 두 시간 안쪽이다.',
        '12월 19일과 1월 9일, 두 토요일 모두 예약이 마감된 곳은 일곱 곳 가운데 세 곳(미라몬티·소라지·펜션더락)이다. 미라몬티는 1월 16일에 예약할 수 있었다.',
        '온수풀이 있는 네 곳은 모두 요금을 따로 낸다. 1박에 7만 원에서 15만 원이고, 미라몬티 야외 온수풀은 사전 예약이 필수다.'
      ],
      photo: '../assets/pension-family-lead.jpg',
      ogImage: '../assets/pension-family-lead.jpg',
      alt: '눈이 쌓인 겨울 저녁, 창문마다 불이 켜진 산속 펜션으로 가족이 짐을 들고 걸어 들어가는 수채화 일러스트',
      caption: '눈이 쌓인 겨울 저녁, 창문마다 불이 켜진 산속 펜션으로 가족이 짐을 들고 걸어 들어가는 모습을 그린 수채 일러스트.',
      credit: '일러스트 · 시선마루 (AI 생성 이미지로 실제 숙소와 다를 수 있습니다)',
      figureHTML: "<figure class=\"article__figure\"><img src=\"../assets/pension-family-lead.jpg\" alt=\"눈이 쌓인 겨울 저녁, 창문마다 불이 켜진 산속 펜션으로 가족이 짐을 들고 걸어 들어가는 수채화 일러스트\" width=\"1344\" height=\"756\"><figcaption><span class=\"cap\">눈이 쌓인 겨울 저녁, 창문마다 불이 켜진 산속 펜션으로 가족이 짐을 들고 걸어 들어가는 모습을 그린 수채 일러스트.</span> <span class=\"credit\">일러스트 · 시선마루 (AI 생성 이미지로 실제 숙소와 다를 수 있습니다)</span></figcaption></figure>",
      body: PENSION_FAMILY_BODY
    },

    {
      id: 'stage-weekend-2026-12-19',
      card: '../assets/weekend-stage-lead.jpg',
      cat: 'event',
      catLabel: '행사',
      subtag: '주말 공연 · 12.19~20',
      sample: false,
      title: '한 해를 닫는 다섯 개의 무대',
      dek: '이번 주말(12월 19~20일) 서울에서 만나는 공연 다섯 편 — 장엄 미사의 무게부터 50석 살롱 오페라까지. 아이 손을 잡고 갈 국립발레단 〈호두까기인형〉을 한 편 더 붙였습니다.',
      reporter: '글 · 시선마루 편집부',
      date: '2026-12-17',
      dateLabel: '2026. 12. 17.',
      readMin: 9,
      summary: [
        '12월 셋째 주말 서울은 영하로 내려간다. 토요일 낮 최고 0도, 일요일 3도에 눈발 예보. 서초와 남산, 대학로와 구의동에서 다섯 편이 기다린다.',
        '개막 주간 할인이 붙은 무대가 둘이다. 〈바닷마을 다이어리〉와 〈하트셉수트〉는 프리뷰 40%로 R석이 5만 원대와 4만 원대가 된다.',
        '표가 가장 급한 곳은 국립무용단 〈향연〉(A석만 남음)이고, 살롱오페라 〈사랑의 묘약〉은 이번 주말 두 회차가 이미 매진이다.',
        '아이와 함께라면 국립발레단 〈호두까기인형〉을 한 편 더. 예술의전당 오페라극장에서 19~20일 네 회차, R석 12만 원부터 C석 1만 원까지. 잔여석은 예매처 로그인 뒤에 확인된다.'
      ],
      photo: '../assets/weekend-stage-lead.jpg',
      ogImage: '../assets/weekend-stage-lead.jpg',
      alt: '눈이 내린 겨울 저녁, 불이 켜진 공연장 유리 파사드로 사람들이 계단을 올라 들어가는 수채화 일러스트',
      caption: '해가 진 뒤에 문이 열리는 방들. 이번 주말 서울의 다섯 무대와 아이와 함께 앉을 한 무대를 수채 일러스트로 그렸다.',
      credit: '일러스트 · 시선마루 편집부',
      body: WEEKEND_STAGE_BODY
    },

    {
      id: 'travel-rainy-cafe-seoul',
      card: '../assets/card-rainy-cafe-seoul.jpg',
      cat: 'travel',
      catLabel: '여행',
      subtag: '비 오는 날 카페',
      sample: false,
      title: '비 오는 날, 서울의 창가에 앉을 다섯 곳',
      dek: '성북동 한옥 마루의 처마 빗소리, 부암동 안개 낀 인왕산, 성수동 유리지붕 아래 떨어지는 빗방울, 연남동 젖은 정원, 자양동 한강 위 턴테이블. 비 오는 날 더 오래 앉고 싶은 서울 카페 다섯 곳의 자리와 값, 가는 길을 정리했습니다.',
      reporter: '정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수)',
      date: '2026-12-16',
      dateLabel: '2026. 12. 16.',
      readMin: 11,
      summary: [
        '성북동 수연산방·부암동 산모퉁이·성수동 대림창고·연남동 코리코·자양동 바이닐 한강 — 비 오는 날의 자리가 저마다 다른 다섯 곳입니다.',
        '처마 밑 한옥 마루, 안개 낀 산을 담은 삼면 통창, 박공 유리지붕, 젖은 정원을 보는 창가, 한강과 다리를 마주한 턴테이블.',
        '영업시간과 값은 2026년 12월 16일 확인 기준입니다. 산모퉁이 마감 시간처럼 자료마다 다르게 적힌 항목은 방문 전 전화로 확인하시기 바랍니다.'
      ],
      photo: '../assets/hero-rainy-cafe-seoul.jpg',
      alt: '비 오는 서울의 한옥 기와지붕과 안개 낀 산을 카페 창가에 기대어 바라보는 수채화 — 창턱에는 김이 오르는 차 한 잔과 화분이 놓여 있다',
      caption: '창밖에는 기와지붕과 안개 낀 산, 창 안에는 김이 오르는 차 한 잔. 비 오는 날의 서울은 이렇게 창가에서 천천히 흐른다.',
      credit: '그림 · 시선마루 편집부 (이미지 생성)',
      figureHTML: rainyCafeHeroHTML(),
      body: rainyCafeArticleBody()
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
        '1987년 《문화통신》, 2020년 《말뚝이》의 손 배달 시절을 지나 세 번째 걸음 《시선마루》를 휴대폰으로 전합니다.',
        'AI 시대일수록 <mark class="hl">문학과 철학, 그리고 예술</mark>의 좌표를 믿으며, 독자 투고와 함께 <mark class="hl">평평한 마루</mark>를 엽니다.'
      ],
      photo: '../assets/archive-munhwatongsin.jpg',
      alt: '1987년 부산에서 창간한 문화예술안내지 《문화통신》 실물 발행본 여러 부',
      caption: '《말뚝이》 발행본 여러 부와 그 아래에 나란히 놓인 1987년 창간 《문화통신》 실물.',
      credit: '사진 · 최하진 제공',
      figureHTML: '<figure class="article__figure article__figure--archive">' +
        '<div class="article__pair">' +
          '<div><img src="../assets/archive-both.jpg" alt="《말뚝이》 발행본 여러 부와 그 아래에 나란히 놓인 1987년 창간 《문화통신》 실물" width="420" height="560"><span>《말뚝이》·《문화통신》</span></div>' +
          '<div><img src="../assets/archive-munhwa-inside.jpg" alt="《문화통신》 펼친 내지" width="420" height="560"><span>《문화통신》 내지</span></div>' +
        '</div>' +
        '<figcaption><span class="cap">《말뚝이》 발행본 여러 부와 그 아래에 나란히 놓인 1987년 창간 《문화통신》, 그리고 그 안쪽 지면. 지금은 사라진 지면이지만, 시선마루가 서 있는 자리는 이 지면에서 시작되었습니다.</span> <span class="credit">사진 · 최하진 제공</span></figcaption>' +
        '</figure>',
      body: [
        '<p>평생 이 일을 꿈꾼 이유는 문화예술 정보를 관객 가까이에 가져다주고 싶었기 때문입니다. 좋은 공연을 준비하는 창작자들의 예술 작품을 시민들의 곁으로 가져다놓고 싶었습니다. 세월이 변하여 휴대폰만 열면 정보가 쏟아지지만, 이제 <mark class="hl">시선마루는 그 많은 정보 속에서 빛나는 것을 선별해 전하는 예술 큐레이터의 역할을 하려 합니다.</mark></p>',
        '<p>1987년 부산에서 문화예술안내지 《문화통신》을, 2020년 서울·경기에서 《말뚝이》를 펴내며 예술의전당, 정동소극장, 꾸러기 음악회와 함께 문화예술 체험을 기획하던 기억이 지금도 선명합니다. 예전에는 기사를 작성하고 편집하고 인쇄하여 일일이 손으로 배달해야 했지만, 지금은 휴대폰으로 누구나 받아볼 수 있는 세상이 되었습니다. 시선마루는 이제 그 한 알의 포도를 여러분의 손 안으로 배달하고자 합니다.</p>',
        '<h3>지나온 자리 — 《문화통신》과 《말뚝이》</h3>',
        '<figure class="figure figure--archive">' +
          '<div class="figure__archive">' +
            '<div class="figure__archive-item"><img src="../assets/archive-munhwatongsin.jpg" alt="《문화통신》 실물 발행본 여러 부" width="420" height="315"><span class="figure__label">《문화통신》 표지</span></div>' +
            '<div class="figure__archive-item"><img src="../assets/archive-munhwa-inside.jpg" alt="《문화통신》 펼친 내지" width="420" height="560"><span class="figure__label">《문화통신》 내지</span></div>' +
            '<div class="figure__archive-item"><img src="../assets/archive-malttugi.jpg" alt="《말뚝이》 실물 발행본 여러 부" width="420" height="315"><span class="figure__label">《말뚝이》 표지</span></div>' +
            '<div class="figure__archive-item"><img src="../assets/archive-malttugi-inside.jpg" alt="《말뚝이》 펼친 내지 — 빌리 엘리어트, 1일 연극 체험학교" width="420" height="315"><span class="figure__label">《말뚝이》 내지</span></div>' +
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
      id: 'stage-seocho-christmas',
      card: '../assets/card-seocho-christmas.jpg',
      cat: 'event',
      catLabel: '행사',
      subtag: '송년음악회',
      sample: false,
      title: '비가 오나 눈이 오나 객석을 채운 32년 — 서초 송년음악회 〈크리스마스 in 서초〉',
      dek: '1994년 신춘음악회로 시작해 1,300회를 넘긴 서초금요음악회가 여는 연말 무대. 12월 19일 오후 4시 서초문화예술회관 아트홀 645석은 이미 다 나갔습니다. 남은 것은 무대와, 눈이 오나 비가 오나 그 자리를 32년 동안 지켜온 관객들의 이야기입니다.',
      reporter: '정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수)',
      date: '2026-12-15',
      dateLabel: '2026. 12. 15.',
      readMin: 5,
      summary: [
        '12월 19일(토) 오후 4시 서초문화예술회관 아트홀. 645석 전석 매진으로 현장 판매는 없습니다.',
        '1994년 3월 문을 연 서초금요음악회는 눈이 오나 비가 오나 객석을 채워 준 구민들의 발걸음으로 32년간 1,300회를 넘겼습니다.',
        '1부는 코원필하모닉 오케스트라의 성탄 연주, 2부는 마이클 리·백형훈·임정모·윤형렬·박혜민의 뮤지컬 갈라와 캐럴입니다.'
      ],
      photo: '../assets/seocho-christmas-poster.jpg',
      alt: '2026 서초 송년음악회 〈크리스마스 in 서초〉 공식 포스터 — 눈 내린 마을의 크리스마스 트리와 선물 상자, 캐럴을 부르는 사람들',
      caption: '표는 이미 다 나갔습니다. 12월 19일 아트홀의 645석은 서초구 행사예약 안내에서 매진으로 닫혀 있습니다.',
      credit: '사진 · 서초구청 제공',
      figureHTML: seochoChristmasFigureHTML(),
      body: seochoChristmasArticleBody()
    },
    {
      id: 'stage-kid-with-bike',
      card: '../assets/card-stage-kid-with-bike.jpg',
      thumb: '../assets/rail-kid-with-bike.jpg',
      cat: 'column',
      catLabel: '칼럼',
      subtag: '영화',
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
      photo: '../assets/bike-still-smile.jpg',
      alt: '영화 《자전거 탄 소년》 스틸컷 — 사만다와 시릴이 마주 보며 웃는 장면',
      caption: '사만다(세실 드 프랑스)와 시릴(토마 도레). 두 사람이 서로를 바라보는 이 장면이 영화의 온도를 보여 준다.',
      credit: '스틸컷 · 영화 《자전거 탄 소년》(2011) 제공',
      body: [
        '<p class="note"><strong>자전거 탄 소년</strong> (Le Gamin au vélo, 2011) · 감독 장 피에르 다르덴·뤽 다르덴 · 출연 토마 도레, 세실 드 프랑스 · 87분 · 12세 이상 관람가 · 칸 영화제 심사위원대상<br>시청 가능: 넷플릭스·왓챠(스트리밍) / 웨이브(대여) ※2026. 12. 12. 확인 기준<br>관람 안내: 주먹다짐, 절도, 자해 장면이 나옵니다. 어린 동생과 함께 본다면 미리 짚어 주세요.</p>',
        '<figure class="figure figure--poster">' +
          '<img src="../assets/bike-poster.jpg" alt="영화 《자전거 탄 소년》 한국 개봉 공식 포스터" width="900" height="1289">' +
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
          '<img src="../assets/bike-still-night.jpg" alt="밤, 미용실 앞에서 사만다가 시릴의 얼굴을 감싸 안고 눈을 맞추는 장면" width="1998" height="1080">' +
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
      card: '../assets/card-column-ai-reading.jpg',
      thumb: '../assets/rail-ai-reading.jpg',
      cat: 'column',
      catLabel: '칼럼',
      subtag: '독서·글쓰기',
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
      photo: '../assets/photo-reading.jpg',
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
      card: '../assets/card-column-doggy-poop.jpg',
      thumb: '../assets/rail-doggy-poop.jpg',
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
      photo: '../assets/photo-dandelion.jpg',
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
      card: '../assets/card-stage-december-2026.jpg',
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
      photo: '../assets/photo-stage.jpg',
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
      photo: '../assets/thumb-free-benefits.svg',
      ogImage: '../assets/og-free-benefits.jpg',
      alt: '12월 달력과 무료 관람권 두 장을 추상적으로 그린 그림 — 마지막 수요일 자리와 무료로 여는 날 자리가 표시되어 있다',
      caption: '값이 없는 자리는 대개 조용히 열리고 조용히 닫힌다. 12월의 남은 18일, 그 문 앞에 서 볼 수 있는 곳들을 모았다.',
      credit: '그림 · 시선마루 편집부',
      figureHTML: '<figure class="article__figure">' +
        '<img src="../assets/thumb-free-benefits.svg" alt="12월 달력과 무료 관람권 두 장을 추상적으로 그린 그림 — 마지막 수요일 자리와 무료로 여는 날 자리가 표시되어 있다" width="1200" height="900">' +
        '<figcaption><span class="cap">값이 없는 자리는 대개 조용히 열리고 조용히 닫힌다. 12월의 남은 18일, 그 문 앞에 서 볼 수 있는 곳들을 모았다.</span> <span class="credit">그림 · 시선마루 편집부</span></figcaption>' +
        '</figure>',
      body: freeBenefitsArticleBody()
    },
    {
      id: 'stage-winter-musicals',
      card: '../assets/card-stage-winter-musicals.jpg',
      cat: 'event',
      catLabel: '행사',
      sample: false,
      title: '겨울방학 어린이·가족 뮤지컬 7선 — 아기상어부터 겨울왕국까지',
      dek: '12월 하순부터 3월 1일까지 서울에서 열리는 겨울방학 어린이·가족 뮤지컬 일곱 편을 공식 예매처로 확인했습니다. 12개월부터 들어갈 수 있는 이동형 참여 관람부터 2시간 15분짜리 〈겨울왕국〉까지, 아이 나이로 먼저 고르는 순서.',
      reporter: '정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수)',
      date: '2026-12-14',
      dateLabel: '2026. 12. 14.',
      updated: '2026-12-18',
      readMin: 11,
      summary: [
        '관람 연령이 12개월부터 8세까지 제각각이라, 좋은 공연보다 아이가 들어갈 수 있는 공연을 먼저 골라야 합니다. 연령대별 네 갈래와 일곱 편의 포스터를 한 지면에 모았습니다.',
        '이번 호 추천은 〈장수탕 선녀님〉. 1월 23~24일 이틀·하루 세 회뿐이고, 티켓은 12월 15일(화) 오전 11시 강동문화재단 선예매, 오후 2시 NOL 티켓 일반 예매로 열립니다.',
        '일곱 편 모두 기간·장소·연령·러닝타임·정가와 지금 확인되는 할인, 공식 예매처 링크를 함께 실었습니다. 잔여석과 매진 여부는 적지 않았습니다.'
      ],
      photo: '../assets/posters/winter-musicals-plate.jpg',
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
      title: '지하철 1~9호선 타고 만나는 서울의 문화공간',
      dek: '노선마다 세 곳에서 네 곳, 모두 서른두 곳. 미술관과 박물관, 도서관과 공연장, 강 위의 섬까지 지하철 한 장으로 닿는 자리를 모았습니다. 모든 카드에 역과 출구, 도보 거리, 주소, 관람료, 휴관일을 함께 적었습니다.',
      reporter: '정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수)',
      date: '2026-12-14',
      dateLabel: '2026. 12. 14.',
      readMin: 9,
      summary: [
        '1호선부터 9호선까지 노선별 3~4곳, 모두 32곳의 문화공간을 역·츌구·주소·관람료·휴관일과 함께 정리했습니다.',
        '관람료가 없는 곳이 서른 곳 가깝습니다. 국립중앙박물관·서울도서관·서울숲·탑골공원처럼 값 없이 하루를 보낼 수 있는 자리를 노선마다 고르게 넣었습니다.',
        '값과 문을 여는 날은 2026년 12월 13일 각 기관 공식 안내와 서울시 안내로 확인했습니다. 상설전시관 휴실·재개관처럼 12월 중 일정이 바뀌는 곳은 카드에 따로 적었습니다.'
      ],
      photo: '../assets/thumb-subway-culture.svg',
      ogImage: '../assets/og-subway-culture.png',
      alt: '9개 노선 색으로 그린 서울 지하철 노선도 — 노선마다 문화공간 역이 점으로 표시되어 있다',
      caption: '아홉 개의 색, 아홉 개의 길. 같은 서울이라도 어느 선을 타느냐에 따라 다른 동네가 열린다.',
      credit: '그림 · 시선마루 편집부',
      figureHTML: '<figure class="article__figure article__figure--subway">' +
        '<img src="../assets/thumb-subway-culture.svg" alt="9개 노선 색으로 그린 서울 지하철 노선도 — 노선마다 문화공간 역이 점으로 표시되어 있다" width="1200" height="900">' +
        '<figcaption><span class="cap">아홉 개의 색, 아홉 개의 길. 같은 서울이라도 어느 선을 타느냐에 따라 다른 동네가 열린다.</span> <span class="credit">그림 · 시선마루 편집부</span></figcaption>' +
        '</figure>',
      body: subwayArticleBody()
    },
    {
      id: 'stage-winter-hotsprings',
      card: '../assets/card-stage-winter-hotsprings.jpg',
      cat: 'travel',
      catLabel: '여행',
      sample: false,
      title: '몸을 데우고 마음을 식히는 겨울 — 지금 가볼 만한 국내 온천 다섯 곳',
      dek: '아산 도고의 유황온천에서 울진 덕구의 원탕, 부산 동래의 도심 온천까지. 2026년 12월 현재 실제로 문을 연 다섯 곳의 물과 값, 운영시간, 그리고 그 곁에 걸어 볼 만한 문화공간 한 곳씩을 공식 안내로 확인해 정리했습니다.',
      reporter: '정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수)',
      date: '2026-12-14',
      dateLabel: '2026. 12. 14.',
      readMin: 11,
      summary: [
        '수도권은 테르메덴(차 1시간 10분)과 아산 도고(차 2시간), 충주 수안보(2시간 5분), 울진 덕구(4시간), 부산 동래(3시간 50분)까지 — 값과 거리가 제각각입니다.',
        '요금은 날짜로 갈립니다. 도고는 12월 18일, 테르메덴은 12월 1일부터 성수기 값이고, 수안보 노천탕은 매월 넷째 주 화요일에 쉽니다.',
        '다섯 곳 모두 곁에 걸어 볼 만한 곳을 하나씩 붙였습니다 — 온양민속박물관, 월전미술관, 미륵대원지, 덕구계곡 원탕, 복천박물관.'
      ],
      photo: '../assets/photo-hotspring.jpg',
      alt: '눈 내린 겨울 저녁, 따뜻한 등불이 비치는 노천 온천탕과 그 너머로 이어지는 눈 덮인 산',
      caption: '겨울 저녁의 노천탕. 물 밖의 공기가 차가울수록 몸에 닿는 물의 온도는 오래 남는다.',
      credit: '사진 · 시선마루 편집부 (이미지 생성)',
      figureHTML: hotSpringHeroHTML(),
      body: hotSpringArticleBody()
    },
    {
      id: 'stage-winter-trains',
      card: '../assets/card-stage-winter-trains.jpg',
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
      photo: '../assets/photo-winter-train.jpg',
      alt: '눈 덮인 겨울 들판이 보이는 기차 창가 온돌마루에 앉아 나무 족욕통에 발을 담근 여행자의 뒷모습',
      caption: '창밖은 겨울, 발끝은 봄. 기차를 타고 떠나는 겨울 여행은 아무것도 하지 않아도 풍경이 지나간다.',
      credit: '사진 · 시선마루 편집부 (이미지 생성)',
      figureHTML:
        '<figure class="article__figure">' +
        '<img src="../assets/photo-winter-train.jpg" alt="눈 덮인 겨울 들판이 보이는 기차 창가 온돌마루에 앉아 나무 족욕통에 발을 담근 여행자의 뒷모습" width="1400" height="933">' +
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
        '<figure class="figure--inline"><img src="../assets/photo-snowy-station.jpg" alt="눈 내리는 겨울 해질녘, 작은 간이역 승강장에 서서 들어오는 기차를 바라보는 여행자의 모습" width="1400" height="931"><figcaption><span class="cap">눈 내리는 작은 간이역의 해질녘. 기차를 기다리는 시간마저 겨울 여행의 한 장면이 됩니다.</span> <span class="credit">사진 · 시선마루 편집부 (이미지 생성)</span></figcaption></figure>' +
        '<p>서해금빛열차는 5호차가 온돌마루실(9실, 3~6인 이용)입니다. 신발을 벗고 오르는 마루에 실마다 온도조절장치가 달려 있어, 창밖 서해 들판을 보며 따뜻하게 갈 수 있습니다. 목·금·토·일·월 하루 한 번 왕복하며 하행(2551)은 용산 08:28 출발해 온양온천(09:56)·대천(11:04)·군산(11:37)·익산(11:55)에 닿고, 상행(2552)은 익산 15:57 출발해 온양온천(18:05)을 거쳐 용산에 19:28 돌아옵니다.</p>' +
        '<p>예전부터 이 열차가 유명했던 3호차 <strong>족욕카페</strong>는 2026년 12월 코레일 공식 객실정보에서 표기가 빠져(카페·이벤트 공간·포토존 안내) 있습니다. 열차 안 족욕이 목적이라면 예매 전 코레일 고객센터(1544-7788)에 그날 운영 여부를 먼저 확인하시기 바랍니다. 온양온천역에 내려 역 앞 족욕체험장이나 온천호텔에서 1박을 묵고, 이튿날 군산 근대문화거리까지 이어 가는 1박 2일 일정이 가장 무난합니다. 온돌마루실은 3인부터 예약할 수 있고, 주말은 일찍 매진되니 미리 잡는 편이 좋습니다.</p>' +
        '<h3>2. 태백산눈축제, 눈밭 끝의 유황족욕 — 2027년 1월 30일</h3>' +
        '<p>오전 7시 9분 서울역을 떠나(청량리·양평 정차) 태백산국립공원 일원의 눈축제를 걷고, 오후 3시 40분부터 가곡유황온천에서 유황족욕(30분)과 천연유황 비누 만들기(30분)를 함께 즐기는 하루 코스입니다. 중식 한정식과 돌아오는 열차 안 도시락까지 식사 2회가 포함돼 129,000원(상품코드 KQ08121174, 최소 20명 출발)이며, 코레일네트웍스 기차여행(korailtravel.com · 1544-7755)에서 예약할 수 있습니다.</p>' +
        '<h3>3. 가평, 가장 가까운 족욕 — 12월 18일과 19일</h3>' +
        '<p>아침 용산역(금 08:50 / 토 08:46)에서 ITX-청춘을 타고 한 시간 만에 가평에 닿아, 오전에는 베고니아새정원을 걷고 오후 1시 40분부터 가평 창업경제타운에서 꽃차를 마시며 1시간 동안 족욕을 즐깁니다. 오후 4시 무렵 용산에 돌아오는 가벼운 일정이라 저녁은 집에서 드실 수 있습니다. 1인 64,000원(식사 불포함, 상품코드 KQ03121489, 최소 20명 출발)입니다.</p>' +
        '<h3>4. 족욕 대신 눈을 담그는 여행 — 분천 산타마을</h3>' +
        '<figure class="figure--inline"><img src="../assets/photo-santa-train.jpg" alt="파란 겨울 하늘 아래 커다란 크리스마스 트리가 서 있는 산타마을과 하얀 눈밭 위를 달리는 빨간 관광열차" width="1400" height="933"><figcaption><span class="cap">맑은 겨울 낮, 크리스마스 트리가 서 있는 산타마을 옆으로 하얀 눈 위를 달리는 관광열차.</span> <span class="credit">사진 · 시선마루 편집부 (이미지 생성)</span></figcaption></figure>' +
        '<p>강릉에서 바다를 끼고 백두대간으로 들어가는 동해산타열차(목~일)와, 영주~철암 협곡을 달리는 백두대간협곡열차(목~월, 열차 내 화장실 없음)를 타면 경북 봉화 분천 산타마을에 닿습니다. 산타마을 겨울 축제 기간은 2026년 12월 19일부터 27일까지입니다. 한편 제천 한방족욕(12.25·26 출발)은 현재 회차가 모두 마감되어 다음 편성을 기다려야 합니다.</p>' +
        '<p class="note">이 기사는 2026년 12월 14일 코레일·코레일네트웍스 기차여행·태백산눈축제·봉화축제관광재단의 공식 안내를 확인해 썼습니다. 운행 시각과 상품 구성, 출발 인원 조건은 바뀔 수 있으니 예약 전에 한 번 더 확인하시기 바랍니다.</p>' +
        '<p class="src">확인한 페이지 · <a href="https://www.korailtravel.com/web/goods_view/index.asp?page_nm=goods_day&amp;strApart=K&amp;strBpart=Q&amp;strCpart=08&amp;goodsNum=21174" target="_blank" rel="noopener noreferrer">코레일네트웍스 기차여행 「태백산눈축제+가곡 유황족욕」 (상품코드 KQ08121174)</a> · <a href="https://www.korailtravel.com/web/goods_view/index.asp?page_nm=goods_day&amp;strApart=K&amp;strBpart=Q&amp;strCpart=03&amp;goodsNum=21489" target="_blank" rel="noopener noreferrer">코레일네트웍스 기차여행 「가평 베고니아새정원+족욕·꽃차」 (상품코드 KQ03121489)</a> · <a href="https://www.korail.com/tour/touristIntor/tourBeltIntor/seohae" target="_blank" rel="noopener noreferrer">코레일 관광열차 안내 — 서해금빛열차</a> · <a href="https://www.korail.com/tour/touristIntor/tourBeltIntor/donghae" target="_blank" rel="noopener noreferrer">코레일 관광열차 안내 — 동해산타열차</a> · <a href="https://taebaeksnow.com/" target="_blank" rel="noopener noreferrer">제34회 태백산눈축제 공식 누리집</a> · <a href="https://bhftf.or.kr/bbs/content.php?co_id=bhf3_m1" target="_blank" rel="noopener noreferrer">봉화축제관광재단 축제 소개(분천 산타마을)</a></p>' +
        '<p class="sign">— 정리 · 시선마루 편집부 (AI 자료 지원 · 최하진 감수)</p>'
    },
    {
      id: 'stage-kids-indoor',
      card: '../assets/card-stage-kids-indoor.jpg',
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
      photo: '../assets/photo-kids-indoor.jpg',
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
      id: 'travel-pension-family-2026-12-18',
      href: '#/article/travel-pension-family-2026-12-18',
      label: '온 가족이 머물고 싶은 서울근교 펜션 7곳',
      kicker: '여행 · 서울근교 펜션 7곳',
      titleHTML: '온 가족이 머물고 싶은<br>서울근교 펜션 7곳',
      dek: '겨울에 문을 닫지 않는 집들 — 가평·양평·파주·포천·강화·용인·춘천의 독채 일곱 곳. 신논현역에서 티맵 기준 예상 소요 시간 47분부터 1시간 53분까지, 12월 18일 새벽 예약 화면에서 값과 남은 자리까지 확인했습니다.',
      by: '2026. 12. 18. · 시선마루 편집부',
      cta: '기사 읽기',
      img: '../assets/pension-family-miramonti.jpg',
      alt: '눈 내린 겨울 저녁, 눈 덮인 넓은 마당 너머로 3층 대저택의 창마다 불이 켜지고, 마당 오른쪽 야외 온수풀에서 김이 피어오르는 수채화 일러스트 — 가족이 짐을 들고 현관으로 걸어 들어간다',
      badge: '여행 · 겨울 숙소',
      bg: '#eef1f5', ink: '#33455c'
    },

    {
      id: 'people-anhuijeong-20261218',
      href: '#/article/people-anhuijeong-20261218',
      label: '“익숙한 소재로, 익숙하지 않은 이야기” — 레드클래식 안희정 대표',
      kicker: '인물 · 시선마루 — 문화예술인을 만나다',
      titleHTML: '“익숙한 소재로,<br>익숙하지 않은 이야기”',
      dek: '2026 공연봄날에 지원한 253개 작품 가운데 선정된 〈화이트 라이 크리스마스〉. 레드클래식 측에 따르면 소월아트홀에서 여섯 차례 공연 모두 객석을 가득 채우며 약 3,000명의 관객을 만났다. 그 무대를 기획·제작한 레드클래식의 안희정 대표를 서면으로 만났다.',
      by: '2026. 12. 18. · 시선마루 편집부',
      cta: '인터뷰 읽기',
      img: '../assets/card-interview-anhuijeong.jpg?v=20261218-rot',
      alt: '짙은 검정 배경 앞에서 검은색 민소매 터틀넥을 입고 환하게 웃고 있는 레드클래식 안희정 대표의 프로필 사진',
      badge: '인물 · 안희정 대표',
      bg: '#f3ece7', ink: '#6b3b2a'
    },

    {
      id: 'travel-hotspring-parents-2026-12-18',
      href: '#/article/travel-hotspring-parents-2026-12-18',
      label: '겨울에 부모님과 가기 좋은 국내 온천 4곳',
      kicker: '여행 · 부모님과 가는 겨울 온천 4곳',
      titleHTML: '겨울에 부모님과 가기 좋은<br>국내 온천 4곳',
      dek: '서울 광진의 유황탕에서 아산 도고, 이천 테르메덴, 부산 동래 허심청까지. 추천은 미스터멘션 미멘레터, 값과 시간은 각 시설 공식 안내로 다시 확인하고 수채 일러스트로 그렸습니다.',
      by: '2026. 12. 18. · 시선마루 편집부',
      cta: '기사 읽기',
      img: '../assets/hotspring-parents-hero.jpg',
      alt: "눈이 내리는 겨울 저녁, 김이 오르는 야외 온천탕에 나란히 앉은 노부부의 뒷모습을 그린 수채 일러스트. 탕 옆 나무 덱에 등불이 켜져 있다",
      badge: '여행 · 겨울 온천',
      bg: '#eef4f7', ink: '#2f5a6b'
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
      img: '../assets/weekend-stage-lead.jpg',
      alt: '눈이 내린 겨울 저녁, 불이 켜진 공연장 유리 파사드로 사람들이 계단을 올라 들어가는 수채화 일러스트',
      badge: '주말 공연 · 12.19~20',
      bg: '#f6efe6', ink: '#8a4a35'
    },
    {
      id: 'travel-rainy-cafe-seoul',
      href: '#/article/travel-rainy-cafe-seoul',
      label: '비 오는 날이 예쁜 서울 카페 다섯 곳',
      kicker: '여행 · 비 오는 날 서울 카페 5곳',
      titleHTML: '비 오는 날 서울,<br>창가에 앉을 다섯 곳',
      dek: '성북동 한옥 마루의 처마 빗소리에서 자양동 한강 위 턴테이블까지. 비 오는 날 더 오래 앉고 싶어지는 서울 카페 다섯 곳의 자리와 값, 가는 길을 담았습니다.',
      by: '2026. 12. 16. · 시선마루 편집부',
      cta: '기사 읽기',
      img: '../assets/hero-rainy-cafe-seoul.jpg',
      alt: '비 오는 서울의 한옥 기와지붕과 안개 낀 산을 카페 창가에 기대어 바라보는 수채화 — 창턱에는 김이 오르는 차 한 잔과 화분이 놓여 있다',
      badge: '여행 · 비 오는 날 특집',
      bg: '#e9eef4', ink: '#2f4a63'
    },
    {
      id: 'stage-seocho-christmas',
      href: '#/article/stage-seocho-christmas',
      label: '서초 송년음악회 〈크리스마스 in 서초〉 — 비가 오나 눈이 오나 객석을 채운 32년',
      kicker: '행사 · 12월 19일 송년음악회',
      titleHTML: '비가 오나 눈이 오나<br>객석을 채운 32년',
      dek: '1994년 신춘음악회로 시작해 1,300회를 넘긴 서초금요음악회. 비가 오나 눈이 오나 객석을 지켜온 구민들의 발걸음이 만든 32년의 무대. 12월 19일 오후 4시, 아트홀 645석은 이미 다 나갔습니다.',
      by: '2026. 12. 15. · 시선마루 편집부',
      cta: '특집 기사 읽기',
      img: '../assets/hero-seocho-christmas.jpg',
      alt: '눈 내린 겨울 풍경 속 크리스마스 트리와 선물 상자, 캐럴을 부르는 여섯 사람 — 2026 서초 송년음악회 포스터의 한 장면',
      badge: '12. 19 · 전석 매진',
      bg: '#eef3fb', ink: '#22406e'
    },
    {
      id: 'changgan',
      href: '#/article/changgan',
      label: '창간사 · 마루 끝에 앉아 처음 인사를 드립니다',
      kicker: '커버 스토리 · 창간사',
      titleHTML: '마루 끝에 앉아,<br>처음 인사를 드립니다',
      dek: '정보가 쏟아지는 시대, 시선마루는 그 많은 정보 속에서 빛나는 것을 골라 전하는 예술 큐레이터가 되려 합니다. 1987년 《문화통신》, 2020년 《말뚝이》로 걸어 온 세 번째 걸음 — 창작자와 관객이 같은 높이에 앉는 평평한 마루를 이번 겨울 엽니다.',
      by: '최하진 발행인 · 2026. 12. 14.',
      cta: '창간사 전문 읽기',
      img: '../assets/maru-kkachi-cover.jpg',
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
      id: 'stage-winter-hotsprings',
      href: '#/article/stage-winter-hotsprings',
      label: '겨울 국내 온천 다섯 곳',
      kicker: '여행 · 겨울 온천 5선',
      titleHTML: '몸을 데우고 마음을 식히는 겨울 — 지금 가볼 만한 국내 온천 다섯 곳',
      cta: '기사 읽기',
      img: '../assets/card-stage-winter-hotsprings.jpg',
      alt: '눈 덮인 겨울 온천 — 김이 피어오르는 노천탕과 설경',
      badge: '겨울 특집',
      bg: '#ecf7f1', ink: '#2c7a5a'
    },
    {
      id: 'stage-winter-musicals',
      href: '#/article/stage-winter-musicals',
      label: '겨울방학 어린이·가족 뮤지컬 7선',
      kicker: '행사 · 겨울방학',
      titleHTML: '겨울방학, 아이와 볼 무대<br>어린이·가족 뮤지컬 7선',
      cta: '기사 읽기',
      img: '../assets/card-stage-winter-musicals.jpg',
      alt: '겨울방학 어린이·가족 뮤지컬 포스터 — 장수탕 선녀님과 겨울왕국',
      badge: '겨울방학',
      bg: '#f3f0ff', ink: '#5b46b8'
    }
  ];

  /* ---------------------------------------------------------
     5개 섹션 배치 — 2026-12-18 개편
     공연·전시 / 공간·체험 / 여행·일상 / 인물 / 칼럼
     (특집 기사는 1면 상단 특집 배너로 따로 유지합니다)
     --------------------------------------------------------- */
  var SECTION_INFO = [
    { key: 'stage', label: '공연·전시', desc: '이번 주에 볼 무대와 전시' },
    { key: 'space', label: '공간·체험', desc: '머물고 만져 보는 곳 — 체험관·문화공간' },
    { key: 'travel', label: '여행·일상', desc: '서울 밖으로, 비 오는 날 창가까지 — 온천·숙소·기차여행·카페' },
    { key: 'people', label: '인물', desc: '시선마루 — 문화예술인을 만나다' },
    { key: 'column', label: '칼럼', desc: '발행인의 시선 — 창간사와 책·영화 이야기' }
  ];

  var SECTION_OF = {
    'people-anhuijeong-20261218': 'people',
    'stage-weekend-2026-12-19': 'stage',
    'stage-seocho-christmas': 'stage',
    'stage-december-2026': 'stage',
    'stage-winter-musicals': 'stage',
    'stage-free-benefits': 'stage',
    'stage-kids-indoor': 'space',
    'guide-subway-culture': 'space',
    'travel-rainy-cafe-seoul': 'travel',
    'travel-hotspring-parents-2026-12-18': 'travel',
    'travel-pension-family-2026-12-18': 'travel',
    'stage-winter-hotsprings': 'travel',
    'stage-winter-trains': 'travel',
    'changgan': 'column',
    'stage-kid-with-bike': 'column',
    'column-ai-reading': 'column',
    'column-doggy-poop': 'column'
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

  /* 인물 인터뷰 연재 코너 이름 — 2026-12-18 확정 (기사 상단·히어로 키커·인물 섹션에 함께 씁니다) */
  var PEOPLE_CORNER = '시선마루 — 문화예술인을 만나다';
  function cornerOf(a) {
    if (a.corner) return a.corner;
    return a.cat === 'people' ? PEOPLE_CORNER : '';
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

  /* 상설 지도로 가는 길 — 웹에서는 ../museum-map/ 으로, 파일로 바로 열었을 때(file://)는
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
    /* 2026-12-19 명조체 미리보기: 검토 폴더에서는 이 미리보기 안의 기사 주소를 복사한다
       (라이브 /article/<id>/는 '창간 준비 중' 안내 페이지로 바뀌어 있음) */
    if (location.pathname.indexOf('/review-font-serif-20261219/') !== -1) {
      return location.origin + location.pathname + '#/article/' + id;
    }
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

  function resetCopyBtn() {
    if (!copyBtn) return;
    copyBtn.classList.remove('is-done');
    copyBtnText.textContent = '링크 복사';
  }

  function copyArticleLink() {
    if (!state.current) return;
    var url = articleURL(state.current);

    function done(ok) {
      if (ok) {
        showToast('기사 링크를 복사했어요. 카톡이나 메시지에 붙여 넣으세요.');
        copyBtnText.textContent = '복사했어요';
        copyBtn.classList.add('is-done');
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

  if (copyBtn) copyBtn.addEventListener('click', copyArticleLink);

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
    var parts = [a.title, a.dek, a.catLabel, a.alt, a.caption];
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
      '<h3 class="card__title">' + markHTML(a.title, terms) + '</h3>' +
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
      '<h3 class="feat__title">' + markHTML(a.title, terms) + '</h3>' +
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
      img: '../assets/thumb-subway-culture.svg',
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
     1면 특집 띠 — 2026 서초 송년음악회 (문화지도·무료혜택 바로 아래)
     --------------------------------------------------------- */
  function renderSpecial() {
    var el = document.getElementById('specialBlock');
    if (!el) return;
    var a = byId('stage-seocho-christmas');
    if (!a) return;
    var href = '#/article/' + a.id;
    el.innerHTML =
      '<article class="special reveal">' +
        '<div class="special__text">' +
          '<p class="special__kicker">이번 호 특집 <span aria-hidden="true">·</span> 12월 19일 송년음악회</p>' +
          '<h2 class="special__title"><a href="' + href + '">비가 오나 눈이 오나 객석을 채운 32년</a></h2>' +
          '<p class="special__dek">1994년 신춘음악회로 시작해 1,300회를 넘긴 서초금요음악회. 비가 오나 눈이 오나 객석을 지켜온 구민들의 발걸음이 만든 32년의 무대. 12월 19일 오후 4시, 아트홀 645석은 이미 다 나갔습니다.</p>' +
          '<p class="special__meta">2026. 12. 19(토) 16:00 · 서초문화예술회관 아트홀 · 전석 5,000원(서초구민 2,500원)</p>' +
          '<div class="special__actions">' +
            '<a class="special__cta" href="' + href + '">특집 기사 읽기 <span aria-hidden="true">→</span></a>' +
            '<span class="special__tag">645석 전석 매진</span>' +
          '</div>' +
        '</div>' +
        '<figure class="special__fig">' +
          '<a href="' + href + '"><img src="../assets/hero-seocho-christmas.jpg" alt="눈 내린 겨울 풍경 속 크리스마스 트리와 선물 상자, 캐럴을 부르는 여섯 사람 — 2026 서초 송년음악회 포스터의 한 장면" width="1600" height="1100" loading="lazy" decoding="async"></a>' +
          '<figcaption>사진 · 서초구청 제공</figcaption>' +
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
            '<span class="toc__t">' + a.title +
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
        '<p class="tocblock__sub">5개 섹션 ' + total + '편 — 제목을 누르면 그 기사로 바로 갑니다.</p>' +
        '<a class="tocblock__all" href="#/sections">섹션별 전체 목록 <span aria-hidden="true">→</span></a>' +
      '</div>' +
      '<div class="toc">' + cols + '</div>' +
      '<p class="tocblock__foot">특집은 1면 위 특집 배너에 따로 모았습니다. ' +
        '<a href="#/article/stage-seocho-christmas">이번 호 특집 — 서초 송년음악회 〈크리스마스 in 서초〉</a></p>' +
      '</div>';
  }

  /* 섹션 블록 — 목차의 숫자와 같은 차례(latest 먼저)로 깔립니다 */
  function renderSectionBlocks() {
    SECTION_INFO.forEach(function (s) {
      var el = document.getElementById('sec-' + s.key);
      if (!el) return;
      var list = sectionCards(s.key);
      if (!list.length) { el.innerHTML = soonHTML(); return; }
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
                '<span class="secindex__title">' + a.title + '</span>' +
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
    /* 00 · 1면 특집 배너 — 2026 서초 송년음악회 (특집은 섹션 대신 배너로 유지) */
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
      var tag = i === 0 ? 'h1' : 'h2';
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
    var isCol = a.cat === 'column';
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
    return 'mailto:bompin@naver.com?subject=' + encodeURIComponent(subject) +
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
    readerBody.insertAdjacentHTML('beforeend', feedbackHTML(a));
    readerFoot.innerHTML = navHTML(a);
    readerScroll.scrollTop = 0;
    updateProgress();
    resetCopyBtn();
    document.title = a.title + ' · 시선마루';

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
  var SEARCH_HINT_FULL = '검색어를 입력하세요 — 예: 온천, 뮤지컬, 박물관';
  var SEARCH_HINT_SHORT = '검색어 — 온천, 뮤지컬, 박물관';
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
