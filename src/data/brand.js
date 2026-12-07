// 브랜드 메뉴 (헤더 서브메뉴 + 브랜드 페이지 상단 탭)
// image: 대표 사진으로 쓸 상품번호 또는 포트폴리오 번호
export const brandMenus = [
  { to: '/brand', name: '브랜드 소개', desc: '인테리어부터 가구까지, 인디박스 이야기', productId: 9971 },
  { to: '/brand/business', name: '상업공간 납품', desc: '카페·식당·숙박·교육 공간 납품 사례', portfolioNo: 9603 },
  { to: '/brand/custom', name: '테이블 주문제작', desc: '상판 소재와 사이즈를 골라 국내 제작', productId: 6056 },
];

// 공식몰 메인 배너에 소개된 취급 브랜드·라인
export const brandLines = [
  {
    name: '센트로까사',
    en: 'Centrocasa Furniture',
    text: '공간의 가치와 더 나은 라이프스타일을 추구하는 가구 브랜드. 책장, 데스크, 사이드테이블을 함께 소개합니다.',
    link: '/search?q=센트로까사',
  },
  {
    name: '모노 테이블 시리즈',
    en: 'Mono Table Series',
    text: '상판과 다리를 공간에 맞춰 고르는 라운드 테이블 시리즈입니다.',
    link: '/search?q=모노',
  },
  {
    name: '시에스타 익스클루시브',
    en: 'Siesta Exclusive',
    text: '테라스와 야외 공간에서 쓰는 플라스틱 체어와 테이블입니다.',
    href: 'https://www.indebox.co.kr/product/list.html?cate_no=229',
  },
  {
    name: '라탄',
    en: 'Ratan',
    text: '자연 소재의 따뜻한 분위기를 주는 라탄 체어 라인입니다.',
    href: 'https://www.indebox.co.kr/product/list.html?cate_no=216',
  },
];

// 상업공간 납품 진행 순서
export const businessSteps = [
  { title: '문의 남기기', text: '업종, 공간 크기, 필요한 품목과 수량을 견적 문의나 전화(031-341-9111)로 알려 주세요.' },
  { title: '상담 · 견적', text: '공간에 맞는 가구 구성과 수량별 견적을 안내해 드립니다. 주문제작 테이블은 사이즈와 상판을 함께 정합니다.' },
  { title: '주문 · 결제', text: '확정된 구성으로 주문합니다. 주문제작 상품은 결제 후 제작을 시작합니다.' },
  { title: '배송', text: '상품에 따라 택배, 화물, 직접배송으로 보내 드립니다. 지역과 수량에 따라 배송비가 달라집니다.' },
];

// 주문제작 테이블 상판 종류 (공식몰 주문제작 상품 기준)
export const customTops = [
  { name: 'LPM 멜라민', text: '대리석·우드 패턴의 업소용 상판. 카페와 식당에서 많이 씁니다.', ids: [6056, 6043, 6042] },
  { name: 'HPM', text: '표면이 단단한 고압 멜라민 상판. 목재 무늬를 고를 수 있습니다.', ids: [8023] },
  { name: '강화 HPM', text: '대리석, 월넛, 애쉬 무늬의 강화 상판입니다.', ids: [8022] },
  { name: '소프트클린 팬톤컬러', text: '팬톤 컬러로 고르는 무광 상판입니다.', ids: [8021] },
];
