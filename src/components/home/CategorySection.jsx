import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../../data/categories';
import { useProductStore } from '../../store/useProductStore';
import { getByCategory, imageUrl } from '../../utils/product';
import { slideTrack } from '../../utils/slider';
import { SectionTitle } from '../SectionTitle';
import { ChevronIcon } from '../Icons';

export const CategorySection = () => {
  const products = useProductStore((state) => state.products);
  const trackRef = useRef(null);

  return (
    <section className="home-section home-category inner">
      <SectionTitle title="카테고리" subTitle="공간에 필요한 가구를 종류별로 찾아보세요." />

      <div className="slider">
        <ul className="slider-track category-track" ref={trackRef}>
          {categories.slice(1).map((cat) => {
            const items = getByCategory(products, cat.slug);
            // 품절이 아닌 첫 상품을 대표 이미지로 사용
            const cover = items.find((p) => !p.soldOut) ?? items[0];
            return (
              <li key={cat.slug}>
                <Link to={`/category/${cat.slug}`}>
                  <span className="cat-img">{cover && <img src={imageUrl(cover)} alt="" loading="lazy" />}</span>
                  <span className="cat-info">
                    <strong>
                      {cat.name}
                      <em>{items.length}</em>
                    </strong>
                    <span>{cat.desc}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="slider-btns">
          <button onClick={() => slideTrack(trackRef.current, -1)} aria-label="이전 카테고리">
            <ChevronIcon dir="left" />
          </button>
          <button onClick={() => slideTrack(trackRef.current, 1)} aria-label="다음 카테고리">
            <ChevronIcon />
          </button>
        </div>
      </div>
    </section>
  );
};
