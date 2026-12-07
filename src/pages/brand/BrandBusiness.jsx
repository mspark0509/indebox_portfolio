import { useState } from 'react';
import { Link } from 'react-router-dom';
import { businessSteps } from '../../data/brand';
import { portfolio, portfolioTypes } from '../../data/portfolio';
import { useProductStore } from '../../store/useProductStore';
import { shopImage, shopProductUrl } from '../../utils/product';
import { BrandTabs } from '../../components/BrandTabs';
import { ProductCard } from '../../components/ProductCard';
import { Reveal } from '../../components/Reveal';

// 상품명으로 업소용 가구를 고른다
const BUSINESS_WORDS = ['업소용', '카페', '상담실', '호텔', '로비', '스태킹', '펍'];

export const BrandBusiness = () => {
  const products = useProductStore((state) => state.products);
  const [type, setType] = useState('전체');

  const filtered = type === '전체' ? portfolio : portfolio.filter((item) => item.type === type);
  const businessProducts = products
    .filter((p) => !p.soldOut && BUSINESS_WORDS.some((word) => p.name.includes(word)))
    .slice(0, 8);

  return (
    <main className="brand">
      <BrandTabs />

      <section className="inner brand-intro">
        <p className="brand-label">Business</p>
        <h2>상업공간 납품</h2>
        <p>
          가정용부터 각종 프랜차이즈까지, 방송국·카페·레스토랑·숙박업소·병원·학교에 가구를 납품하고 있습니다.
          <br />
          아래는 공식몰 상업공간 포트폴리오에 올라온 실제 납품 사례입니다.
        </p>
      </section>

      <section className="inner">
        <ul className="filter-chips">
          {portfolioTypes.map((name) => (
            <li key={name}>
              <button className={type === name ? 'is-active' : ''} onClick={() => setType(name)}>
                {name}
                {name !== '전체' && <span>{portfolio.filter((item) => item.type === name).length}</span>}
              </button>
            </li>
          ))}
        </ul>

        {/* key: 필터를 바꾸면 사진이 다시 차례로 올라온다 */}
        <ul className="portfolio-grid" key={type}>
          {filtered.map((item) => (
            <li key={item.no}>
              <a href={shopProductUrl(item.no)} target="_blank" rel="noreferrer">
                <img src={shopImage(item.big ?? item.image, item.big ? 'big' : 'medium')} alt={`${item.name} 납품 사진`} loading="lazy" />
                <span>{item.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <Reveal>
        <section className="inner brand-section">
          <h3 className="brand-title">납품 진행 순서</h3>
          <ol className="brand-steps">
            {businessSteps.map((step, i) => (
              <li key={step.title}>
                <em>{String(i + 1).padStart(2, '0')}</em>
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>
      </Reveal>

      <Reveal>
        <section className="inner brand-section">
          <div className="section-title">
            <div>
              <h2>상업공간에 많이 쓰는 가구</h2>
              <p>카페, 상담실, 호텔 로비, 업소용 테이블</p>
            </div>
          </div>
          <ul className="product-grid">
            {businessProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </ul>
        </section>
      </Reveal>

      <Reveal>
        <section className="brand-cta">
          <div className="inner">
            <h3>공간 크기와 필요한 수량을 알려 주세요</h3>
            <p>업종에 맞는 가구 구성과 수량별 견적을 안내해 드립니다.</p>
            <div className="btn-row">
              <Link to="/support/inquiry" className="btn btn-light">납품 견적 문의</Link>
              <a href="tel:031-341-9111" className="btn btn-outline-light">031-341-9111</a>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
};
