import { Link } from 'react-router-dom';
import { customTops } from '../../data/brand';
import { customTable } from '../../data/curation';
import { useProductStore } from '../../store/useProductStore';
import { imageUrl, won } from '../../utils/product';
import { BrandTabs } from '../../components/BrandTabs';
import { Reveal } from '../../components/Reveal';

const steps = [
  { title: '상판 고르기', text: '아래 상판 종류 중 원하는 소재와 무늬를 고릅니다.' },
  { title: '사이즈 · 수량 문의', text: '가로·세로 사이즈와 다리 형태, 수량을 견적 문의로 알려 주세요.' },
  { title: '견적 확인 · 주문', text: '사이즈별 금액을 안내받고 주문합니다.' },
  { title: '국내 제작 · 배송', text: '결제 후 국내에서 제작해 보내 드립니다.' },
];

export const BrandCustom = () => {
  const products = useProductStore((state) => state.products);

  return (
    <main className="brand">
      <BrandTabs />

      <section className="inner brand-intro">
        <p className="brand-label">Custom made table</p>
        <h2>테이블 주문제작</h2>
        <p>
          국내에서 제작하는 주문제작 테이블입니다.
          <br />
          상판 소재와 사이즈를 정해 카페, 식당, 사무실처럼 크기가 정해진 공간에 꼭 맞게 만듭니다.
        </p>
      </section>

      <section className="inner">
        <ul className="custom-top-list">
          {customTops.map((top) => {
            const items = top.ids.map((id) => products.find((p) => p.id === id)).filter(Boolean);
            const cover = items[0];
            return (
              <li key={top.name}>
                {cover && (
                  <Link to={`/product/${cover.id}`} className="custom-top-img">
                    <img src={imageUrl(cover)} alt="" loading="lazy" />
                  </Link>
                )}
                <div className="custom-top-text">
                  <h3>{top.name}</h3>
                  <p>{top.text}</p>
                  <ul>
                    {items.map((p) => (
                      <li key={p.id}>
                        <Link to={`/product/${p.id}`}>{p.name}</Link>
                        <strong>{won(p.price)}~</strong>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <Reveal>
        <section className="inner brand-section">
          <h3 className="brand-title">주문 방법</h3>
          <ol className="brand-steps">
            {steps.map((step, i) => (
              <li key={step.title}>
                <em>{String(i + 1).padStart(2, '0')}</em>
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="brand-note">{customTable.delivery}</p>
        </section>
      </Reveal>

      <Reveal>
        <section className="brand-cta">
          <div className="inner">
            <h3>원하는 사이즈로 견적을 받아 보세요</h3>
            <p>상판 종류, 사이즈, 수량을 남겨 주시면 금액을 안내해 드립니다.</p>
            <div className="btn-row">
              <Link to="/support/inquiry" className="btn btn-light">제작 견적 문의</Link>
              <Link to="/category/tables" className="btn btn-outline-light">테이블 전체 보기</Link>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
};
