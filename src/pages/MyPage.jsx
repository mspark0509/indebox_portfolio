import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { useOrderStore } from '../store/useOrderStore';
import { useProductStore } from '../store/useProductStore';
import { useWishStore } from '../store/useWishStore';
import { useCartStore } from '../store/useCartStore';
import { thumbUrl, won } from '../utils/product';
import { PageHead } from '../components/PageHead';

export const MyPage = () => {
  const navigate = useNavigate();
  const { user, ready, onLogout } = useAuthStore();
  const allOrders = useOrderStore((state) => state.orders);
  const products = useProductStore((state) => state.products);
  const wishCount = useWishStore((state) => state.ids.length);
  const cartCount = useCartStore((state) => state.items.length);

  // 비회원 주문은 마이페이지에 보이지 않는다
  const orders = allOrders.filter((o) => !o.guest);

  if (!ready) return <main className="sub-page inner" />;
  if (!user) return <Navigate to="/login" replace />;

  const handleLogout = async () => {
    await onLogout();
    navigate('/');
  };

  return (
    <main className="sub-page inner">
      <PageHead title="마이페이지" path={[{ name: '마이페이지' }]} />

      <div className="mypage-profile">
        <div>
          <strong>{user.name}님</strong>
          <span>{user.email}</span>
        </div>
        <button className="btn btn-line" onClick={handleLogout}>로그아웃</button>
      </div>

      <ul className="mypage-stats">
        <li>
          <span>주문</span>
          <strong>{orders.length}</strong>
        </li>
        <li>
          <Link to="/wishlist">
            <span>찜한 상품</span>
            <strong>{wishCount}</strong>
          </Link>
        </li>
        <li>
          <Link to="/cart">
            <span>장바구니</span>
            <strong>{cartCount}</strong>
          </Link>
        </li>
      </ul>

      <section className="mypage-orders">
        <h3>주문 내역</h3>
        {orders.length === 0 && <p className="list-empty">아직 주문한 상품이 없습니다.</p>}
        {orders.map((order) => (
          <article key={order.no} className="order-card">
            <header>
              <strong>{order.date}</strong>
              <span>주문번호 {order.no}</span>
            </header>
            <ul>
              {order.items.map(({ id, qty, option }, i) => {
                const product = products.find((p) => p.id === id);
                if (!product) return null;
                return (
                  <li key={`${id}-${i}`}>
                    <Link to={`/product/${id}`}>
                      <img src={thumbUrl(product)} alt="" />
                      <span>{product.name}</span>
                    </Link>
                    <em>{option && `${option} · `}{qty}개 · {won(product.price * qty)}</em>
                  </li>
                );
              })}
            </ul>
          </article>
        ))}
      </section>
    </main>
  );
};
