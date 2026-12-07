// cateNo: 인디박스 공식몰(cafe24) 카테고리 번호
export const categories = [
  { slug: 'new', name: '신상품', desc: '최근 등록된 상품', cateNo: 135 },
  { slug: 'chairs', name: '의자', desc: '식탁의자, 카페의자, 라운지체어, 벤치', cateNo: 25 },
  { slug: 'bar', name: '홈바의자', desc: '아일랜드 식탁과 바 테이블에 맞는 높은 의자', cateNo: 248 },
  { slug: 'tables', name: '테이블', desc: '식탁, 커피테이블, 사이드테이블, 업소용 상판', cateNo: 27 },
  { slug: 'sofas', name: '소파', desc: '1인부터 3인까지, 패브릭과 가죽 소파', cateNo: 54 },
  { slug: 'outdoor', name: '아웃도어', desc: '야외에서도 쓸 수 있는 알루미늄·사출 가구', cateNo: 139 },
  { slug: 'storage', name: '수납/장식', desc: '책장, 장식장, 콘솔, 철제 박스', cateNo: 28 },
  { slug: 'living', name: '홈리빙', desc: '벽거울, 벽시계, 화병, 벽장식', cateNo: 98 },
];

export const getCategory = (slug) => categories.find((c) => c.slug === slug);
