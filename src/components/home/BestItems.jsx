import { bestItemIds } from '../../data/curation';
import { useProductStore } from '../../store/useProductStore';
import { SectionTitle } from '../SectionTitle';
import { ProductCard } from '../ProductCard';

export const BestItems = () => {
  const products = useProductStore((state) => state.products);

  const items = bestItemIds.map((id) => products.find((p) => p.id === id)).filter(Boolean);

  return (
    <section className="home-section inner">
      <SectionTitle title="베스트 상품" subTitle="공식몰에서 많이 팔린 순서입니다." />
      <ul className="product-grid">
        {items.map((p, i) => (
          <ProductCard key={p.id} product={p} rank={i + 1} />
        ))}
      </ul>
    </section>
  );
};
