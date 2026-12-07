import { useState } from 'react';
import { bestGroups } from '../../data/curation';
import { useProductStore } from '../../store/useProductStore';
import { ProductCard } from '../ProductCard';

export const BestSection = () => {
  const products = useProductStore((state) => state.products);
  const [tab, setTab] = useState(0);

  const items = bestGroups[tab].ids
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <section className="home-section home-best inner">
      <div className="best-side">
        <h2>많이 찾는 상품</h2>
        <p>공식몰 인기 검색어 기준</p>
        <ul>
          {bestGroups.map((group, i) => (
            <li key={group.title}>
              <button className={i === tab ? 'is-active' : ''} onClick={() => setTab(i)}>
                <i aria-hidden="true" />
                {group.title}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* key가 바뀌면 목록이 새로 그려지면서 카드가 차례로 밀려 들어온다 */}
      <ul className="product-grid best-grid" key={tab}>
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </ul>
    </section>
  );
};
