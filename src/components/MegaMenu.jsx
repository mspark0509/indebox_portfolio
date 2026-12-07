import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProductStore } from '../store/useProductStore';
import { getByCategory, getSeries, imageUrl, won } from '../utils/product';

const VISIBLE = 3; // 한 번에 보이는 사진 수
const INTERVAL = 2500;

// 헤더 카테고리에 마우스를 올렸을 때 나오는 서브메뉴
export const MegaMenu = ({ category, onClose }) => {
  const products = useProductStore((state) => state.products);
  const [index, setIndex] = useState(0);

  const items = getByCategory(products, category.slug).filter((p) => !p.soldOut);
  const picks = items.slice(0, 8);
  const maxIndex = Math.max(0, picks.length - VISIBLE);

  // 시리즈별 상품 수
  const seriesCount = items.reduce((acc, p) => {
    const name = getSeries(p);
    if (name) acc[name] = (acc[name] ?? 0) + 1;
    return acc;
  }, {});
  const series = Object.keys(seriesCount);

  // 카테고리가 바뀌면 처음 사진부터
  const [prevSlug, setPrevSlug] = useState(category.slug);
  if (prevSlug !== category.slug) {
    setPrevSlug(category.slug);
    setIndex(0);
  }

  // 일정 시간마다 사진을 한 장씩 넘긴다
  useEffect(() => {
    if (!maxIndex) return;
    const timer = setInterval(() => setIndex((i) => (i >= maxIndex ? 0 : i + 1)), INTERVAL);
    return () => clearInterval(timer);
  }, [maxIndex, category.slug]);

  const base = `/category/${category.slug}`;

  return (
    <div className="mega">
      <div className="inner mega-inner">
        <div className="mega-title">
          <h3>{category.name}</h3>
          <p>{category.desc}</p>
          <Link to={base} onClick={onClose}>
            상품 {items.length}개 전체보기
          </Link>
        </div>

        <div className="mega-links">
          <strong>{series.length ? '시리즈' : '추천 상품'}</strong>
          <ul>
            {series.length
              ? series.map((name) => (
                  <li key={name}>
                    <Link to={`${base}?series=${encodeURIComponent(name)}`} onClick={onClose}>
                      <span>{name}</span>
                      <em>{seriesCount[name]}</em>
                    </Link>
                  </li>
                ))
              : items.slice(0, 6).map((p) => (
                  <li key={p.id}>
                    <Link to={`/product/${p.id}`} onClick={onClose}>{p.name}</Link>
                  </li>
                ))}
          </ul>
        </div>

        <div className="mega-photos">
          <ul style={{ transform: `translateX(calc(${-index} * (100% + 16px) / ${VISIBLE}))` }}>
            {picks.map((p) => (
              <li key={p.id}>
                <Link to={`/product/${p.id}`} onClick={onClose}>
                  <img src={imageUrl(p)} alt="" loading="lazy" />
                  {/* 상품명은 두 줄 높이로 고정해 가격 줄이 나란히 맞도록 */}
                  <span>{p.name}</span>
                  <strong>{won(p.price)}</strong>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
