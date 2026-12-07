const SHOP = 'https://www.indebox.co.kr';

// 이름 앞부분으로 시리즈를 구분한다
const SERIES = ['핸즈', '카스', '블랑', '펠레', '레니', '사드', '네모', '탐스', '유니', '아케인', '센트로까사'];

export const won = (n) => `${n.toLocaleString('ko-KR')}원`;

// medium: 300px 썸네일 / big: 600~1000px 원본
// 날짜 폴더(202507/…) 이미지는 big 파일명이 달라서 imageBig에 따로 저장
export const thumbUrl = (p) => `${SHOP}/web/product/medium/${p.image}`;
export const imageUrl = (p) => {
  if (p.imageBig) return `${SHOP}/web/product/big/${p.imageBig}`;
  if (/^\d{6}\//.test(p.image)) return thumbUrl(p);
  return `${SHOP}/web/product/big/${p.image}`;
};
// 상품 데이터에 없는 공식몰 이미지(납품사진, 후기 상품)용
export const shopImage = (path, size = 'big') => `${SHOP}/web/product/${size}/${path}`;
export const shopUrl = (p) => shopProductUrl(p.id);
export const shopProductUrl = (no) => `${SHOP}/product/detail.html?product_no=${no}`;

export const discountRate = (p) =>
  p.listPrice > p.price ? Math.round((1 - p.price / p.listPrice) * 100) : 0;

export const getSeries = (p) => SERIES.find((s) => p.name.includes(s)) ?? null;

// 카테고리별 상품 (신상품은 최근 등록 16개)
export const getByCategory = (products, slug) => {
  if (slug === 'new') return [...products].sort((a, b) => b.id - a.id).slice(0, 16);
  return products.filter((p) => p.category === slug);
};

export const sortProducts = (list, sort) => {
  const sorted = [...list];
  if (sort === 'low') return sorted.sort((a, b) => a.price - b.price);
  if (sort === 'high') return sorted.sort((a, b) => b.price - a.price);
  return sorted.sort((a, b) => b.id - a.id);
};

export const searchProducts = (products, keyword) => {
  const q = keyword.trim().toLowerCase().replace(/\s+/g, '');
  if (!q) return [];
  return products.filter((p) => p.name.toLowerCase().replace(/\s+/g, '').includes(q));
};
