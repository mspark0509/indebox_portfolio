// 인디박스 공식몰 '상업공간 포트폴리오'(납품사진) — cate_no=115
// image: medium(300px) 경로 / big: 큰 이미지 경로 (상세페이지에서 확인한 것만)
// type: 업종 묶음 (필터용)
export const portfolioTypes = ['전체', '카페', '식당·주점', '숙박', '교육·사무'];

export const portfolio = [
  { no: 9596, name: '카페', type: '카페', image: '202506/514fe8c31e131432a4f2402b4e8e2c65.jpg', big: '202506/7588a487448d17aeb372c8f2540be524.jpg' },
  { no: 9603, name: '브런치카페 레스토랑', type: '카페', image: '202506/c24fc236b133be571b14f28c75ce2622.jpg', big: '202506/2876c5623c6c6c12424e2f769f249d2c.jpg' },
  { no: 9606, name: '펍 호프 이자카야', type: '식당·주점', image: '202506/1ed3cad243e0079d20cab669a9572e40.jpg', big: '202506/82220f560adcbc067b657d7b793a06ee.jpg' },
  { no: 9602, name: '호텔', type: '숙박', image: '202506/8389a9ee3b6362c9f1fd4a5fdafe97ba.jpg', big: '202506/6204fe910b6f39bb199fe2b93acc5039.jpg' },
  { no: 9202, name: '펜션', type: '숙박', image: '202506/cde67b3753912c672402b6e27cb1b313.jpg', big: '202506/b347a5712f6f871bcc3a26f707afc372.jpg' },
  { no: 9211, name: '스터디카페', type: '교육·사무', image: '202506/d602c2d4ffa83b8fd19116fda356c3bb.jpg', big: '202506/9b561926a934c1f548b5dbc8bdb8affa.jpg' },
  { no: 9610, name: '학원', type: '교육·사무', image: '202506/90a0e6a904eb714d23b4b3a526a5f2a7.jpg', big: '202506/952bc68903e030c03efb9ff067b7d36d.jpg' },
  { no: 9238, name: '사무실', type: '교육·사무', image: '202403/6df59409075bcb45930668a14bc2436c.jpg', big: '202403/b4e39ebdb74a2a2b5e4614848f4bd9a7.jpg' },
  { no: 9609, name: '식당', type: '식당·주점', image: '202506/95d32331d132a4905c591e877f708ce5.jpg' },
  { no: 9607, name: '식당', type: '식당·주점', image: '202506/04ff5874b62a93439470fcaed0bb08a7.jpg' },
  { no: 9604, name: '고깃집 식당', type: '식당·주점', image: '202506/c53ec275fba45f28c48ef5e0a9c558dd.jpg' },
  { no: 9598, name: '식당', type: '식당·주점', image: '202506/9d7cbc6a17f8b6345ef129884e0992a2.jpg' },
  { no: 9597, name: '펍 호프 이자카야', type: '식당·주점', image: '202506/52639a332259899b469fec57f4253d38.jpg' },
  { no: 9209, name: '카페', type: '카페', image: '202506/db2f0c89bf06eafb479cace116fefe9c.jpg' },
  { no: 9206, name: '카페', type: '카페', image: '202506/adf435d24677b34622b8b0e1518a82f5.jpg' },
  { no: 9205, name: '카페', type: '카페', image: '202506/accdbd5df080994b187dc0d0352a50b7.jpg' },
  { no: 9605, name: '식당', type: '식당·주점', image: '202506/ecddf734a97cac76399ba26b4a833609.jpg' },
  { no: 9601, name: '펍 호프 이자카야', type: '식당·주점', image: '202506/bb183b40f1d1714c5d42a67bbc8b002b.jpg' },
  { no: 9600, name: '식당', type: '식당·주점', image: '202506/91690ff3e9beb65f66f35ee3b34a5826.jpg' },
  { no: 9210, name: '카페', type: '카페', image: '202403/11f49ecd1586ef01dda717adb22c12bf.jpg' },
  { no: 9244, name: '식당', type: '식당·주점', image: '202403/13cbd2c9235b2cf4012e6e9d6430b1fc.jpg' },
  { no: 9243, name: '식당', type: '식당·주점', image: '202403/d49b192acd74d0ccffeab69ec1b144ec.jpg' },
  { no: 9242, name: '카페', type: '카페', image: '202403/4ea7d59db2135a7d00bac81ac682ccf2.jpg' },
  { no: 9241, name: '카페', type: '카페', image: '202403/a46579fffb7de4f5d26dddc3758f1d0b.jpg' },
];

// 큰 이미지가 있는 대표 사례 (메인, 상품 상세에서 사용)
export const featuredPortfolio = portfolio.filter((item) => item.big);
