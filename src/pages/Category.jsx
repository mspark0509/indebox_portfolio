import { useParams, useSearchParams } from 'react-router-dom';
import { getCategory } from '../data/categories';
import { useProductStore } from '../store/useProductStore';
import { getByCategory, getSeries } from '../utils/product';
import { PageHead } from '../components/PageHead';
import { ProductList } from '../components/ProductList';
import { NotFound } from './NotFound';

export const Category = () => {
  const { slug } = useParams();
  const { products, loading } = useProductStore();
  // 시리즈 필터는 주소(?series=)로 관리 → 헤더 서브메뉴에서 바로 연결
  const [searchParams, setSearchParams] = useSearchParams();
  const series = searchParams.get('series') ?? '전체';
  const setSeries = (name) => setSearchParams(name === '전체' ? {} : { series: name });

  const category = getCategory(slug);
  if (!category) return <NotFound />;

  const items = getByCategory(products, slug);

  // 이 카테고리에 2개 이상 있는 시리즈만 필터로 노출
  const seriesCount = items.reduce((acc, p) => {
    const name = getSeries(p);
    if (name) acc[name] = (acc[name] ?? 0) + 1;
    return acc;
  }, {});
  const seriesFilters = Object.keys(seriesCount).filter((name) => seriesCount[name] > 1);

  const filtered = series === '전체' ? items : items.filter((p) => getSeries(p) === series);

  return (
    <main className="sub-page inner">
      <PageHead title={category.name} desc={category.desc} path={[{ name: category.name }]} />

      {seriesFilters.length > 0 && (
        <ul className="filter-chips">
          {['전체', ...seriesFilters].map((name) => (
            <li key={name}>
              <button className={series === name ? 'is-active' : ''} onClick={() => setSeries(name)}>
                {name}
                {name !== '전체' && <span>{seriesCount[name]}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}

      {loading ? <p className="list-empty">상품을 불러오는 중입니다.</p> : <ProductList key={slug + series} items={filtered} />}
    </main>
  );
};
