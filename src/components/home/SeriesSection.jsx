import { useState } from 'react';
import { Link } from 'react-router-dom';
import { seriesList } from '../../data/curation';
import { useProductStore } from '../../store/useProductStore';
import { getSeries, imageUrl, won } from '../../utils/product';

export const SeriesSection = () => {
  const products = useProductStore((state) => state.products);
  const [selected, setSelected] = useState(seriesList[0].name);

  const series = seriesList.find((s) => s.name === selected);
  const items = products.filter((p) => getSeries(p) === selected && !p.soldOut);

  return (
    <section className="home-series">
      <div className="inner series-inner">
        <div className="series-text">
          <h2>시리즈로 맞추기</h2>
          <ul className="series-tabs" role="tablist">
            {seriesList.map((s) => (
              <li key={s.name}>
                <button
                  role="tab"
                  aria-selected={s.name === selected}
                  className={s.name === selected ? 'is-active' : ''}
                  onClick={() => setSelected(s.name)}
                >
                  {s.name}
                </button>
              </li>
            ))}
          </ul>
          <p>{series.text}</p>
          <Link to={`/search?q=${selected}`} className="link-line">
            {selected} 상품 {items.length}개 모두 보기
          </Link>
        </div>

        <ul className="series-items">
          {items.slice(0, 4).map((p) => (
            <li key={p.id}>
              <Link to={`/product/${p.id}`}>
                <img src={imageUrl(p)} alt="" loading="lazy" />
                <span>{p.name}</span>
                <strong>{won(p.price)}</strong>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
