import { deliveryGuide, paymentGuide, returnGuide } from '../../data/shopGuide';

// 쇼핑가이드: 결제 / 배송 / 교환·반품 (배송 방법·비용은 상품별)
export const ShopGuide = ({ ship }) => {
  return (
    <div className="guide">
      <section>
        <h4>상품 결제 정보</h4>
        <ul>
          {paymentGuide.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      </section>

      <section>
        <h4>배송 정보</h4>
        <dl className="guide-ship">
          <dt>배송 방법</dt>
          <dd>{ship?.method ?? '상품별 상이'}</dd>
          <dt>배송 비용</dt>
          <dd>{ship?.fee ?? '상품별 상이 (주문 전 문의)'}</dd>
          {ship?.period && (
            <>
              <dt>배송 기간</dt>
              <dd>{ship.period}</dd>
            </>
          )}
        </dl>
        <ul>
          {deliveryGuide.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      </section>

      <section>
        <h4>교환 및 반품 정보</h4>
        <p className="guide-sub">교환·반품이 가능한 경우</p>
        <ul>
          {returnGuide.possible.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
        <p className="guide-sub">교환·반품이 불가능한 경우</p>
        <ul>
          {returnGuide.impossible.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
        <ul className="guide-notes">
          {returnGuide.notes.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      </section>
    </div>
  );
};
