import { useState } from 'react';
import { sortProducts } from '../utils/product';
import { ProductCard } from './ProductCard';

const PAGE_SIZE = 20;

// 정렬 + 더보기가 있는 상품 목록
export const ProductList = ({ items, emptyText = '상품이 없습니다.' }) => {
  const [sort, setSort] = useState('new');
  const [count, setCount] = useState(PAGE_SIZE);

  const sorted = sortProducts(items, sort);

  if (!items.length) return <p className="list-empty">{emptyText}</p>;

  return (
    <>
      <div className="list-toolbar">
        <p>
          상품 <strong>{items.length}</strong>개
        </p>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="정렬">
          <option value="new">신상품순</option>
          <option value="low">낮은 가격순</option>
          <option value="high">높은 가격순</option>
        </select>
      </div>

      <ul className="product-grid">
        {sorted.slice(0, count).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </ul>

      {count < sorted.length && (
        <button className="btn-more" onClick={() => setCount(count + PAGE_SIZE)}>
          더 보기 <span>{count} / {sorted.length}</span>
        </button>
      )}
    </>
  );
};
