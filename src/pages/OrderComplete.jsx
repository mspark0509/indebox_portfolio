import { Link, useLocation } from 'react-router-dom';
import { useOrderStore } from '../store/useOrderStore';
import { thumbUrl, won } from '../utils/product';
import { useProductStore } from '../store/useProductStore';

export const OrderComplete = () => {
  const { state } = useLocation();
  const orders = useOrderStore((s) => s.orders);
  const products = useProductStore((s) => s.products);

  const order = orders.find((o) => o.no === state?.orderNo);

  if (!order) {
    return (
      <main className="sub-page inner">
        <div className="empty-box">
          <h2>주문 정보를 찾을 수 없습니다</h2>
          <Link to="/" className="btn btn-dark">홈으로</Link>
        </div>
      </main>
    );
  }

  const total = order.items.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);

  return (
    <main className="sub-page inner">
      <div className="complete-box">
        <h2>{state?.lookup ? '비회원 주문 내역' : '주문이 접수되었습니다'}</h2>
        <p className="order-no">주문번호 {order.no}</p>
        {order.guest && !state?.lookup && (
          <p className="complete-note">비회원 주문은 로그인 페이지의 '비회원 주문조회'에서 주문번호와 비밀번호로 확인할 수 있습니다.</p>
        )}

        <dl className="complete-info">
          <dt>주문일</dt>
          <dd>{order.date}</dd>
          <dt>받는 분</dt>
          <dd>{order.customer.name} · {order.customer.phone}</dd>
          <dt>배송지</dt>
          <dd>{order.customer.address}</dd>
          <dt>결제수단</dt>
          <dd>{order.payment}</dd>
          <dt>결제금액</dt>
          <dd><strong>{won(total)}</strong> (착불 배송비 별도)</dd>
        </dl>

        <ul className="order-items">
          {order.items.map(({ id, qty, option }, i) => {
            const product = products.find((p) => p.id === id);
            if (!product) return null;
            return (
              <li key={`${id}-${i}`}>
                <img src={thumbUrl(product)} alt="" />
                <div>
                  <Link to={`/product/${id}`}>{product.name}</Link>
                  <p>{option && `[옵션: ${option}] · `}수량: {qty}개</p>
                </div>
                <strong>{won(product.price * qty)}</strong>
              </li>
            );
          })}
        </ul>

        <p className="form-note">시안용 주문이라 실제 결제와 배송은 진행되지 않습니다.</p>
        <div className="btn-row">
          {!order.guest && <Link to="/mypage" className="btn btn-line">주문 내역 보기</Link>}
          <Link to="/" className="btn btn-dark">쇼핑 계속하기</Link>
        </div>
      </div>
    </main>
  );
};
