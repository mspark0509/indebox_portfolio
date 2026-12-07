import { Link } from 'react-router-dom';
import { customTable } from '../../data/curation';
import { useProductStore } from '../../store/useProductStore';
import { imageUrl, won } from '../../utils/product';

export const CustomTableSection = () => {
  const products = useProductStore((state) => state.products);

  const items = customTable.ids.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  const [main, ...rest] = items;
  if (!main) return null;

  return (
    <section className="home-custom">
      <div className="inner custom-inner">
        <Link to={`/product/${main.id}`} className="custom-visual">
          <img src={imageUrl(main)} alt={main.name} loading="lazy" />
        </Link>

        <div className="custom-text">
          <p className="custom-label">Custom made table</p>
          <h2>
            상판과 사이즈를 골라
            <br />
            주문제작하는 테이블
          </h2>
          <p>카페, 식당, 사무실처럼 공간 크기가 정해진 곳에 맞춰 국내에서 제작합니다.</p>

          <ul className="custom-tops">
            {customTable.tops.map((top) => (
              <li key={top}>{top}</li>
            ))}
          </ul>

          <ul className="custom-items">
            {rest.map((p) => (
              <li key={p.id}>
                <Link to={`/product/${p.id}`}>
                  <img src={imageUrl(p)} alt="" loading="lazy" />
                  <span>{p.name}</span>
                  <strong>{won(p.price)}~</strong>
                </Link>
              </li>
            ))}
          </ul>

          <p className="custom-note">{customTable.delivery}</p>
          <Link to="/support/inquiry" className="btn btn-dark">제작 견적 문의</Link>
        </div>
      </div>
    </section>
  );
};
