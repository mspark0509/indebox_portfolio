import { useSearchParams } from 'react-router-dom';
import { useProductStore } from '../store/useProductStore';
import { searchProducts } from '../utils/product';
import { PageHead } from '../components/PageHead';
import { ProductList } from '../components/ProductList';

export const Search = () => {
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get('q') ?? '';
  const products = useProductStore((state) => state.products);

  const results = searchProducts(products, keyword);

  return (
    <main className="sub-page inner">
      <PageHead title={`'${keyword}' 검색 결과`} path={[{ name: '검색' }]} />
      <ProductList key={keyword} items={results} emptyText="검색어와 맞는 상품이 없습니다. 다른 단어로 찾아보세요." />
    </main>
  );
};
