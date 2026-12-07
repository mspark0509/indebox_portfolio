import { Link, useNavigate } from 'react-router-dom';
import { useProductStore } from '../store/useProductStore';
import { useCartStore } from '../store/useCartStore';
import { useOrderStore } from '../store/useOrderStore';
import { thumbUrl, won } from '../utils/product';
import { PageHead } from '../components/PageHead';
import { CloseIcon } from '../components/Icons';

export const Cart = () => {
  const navigate = useNavigate();
  const products = useProductStore((state) => state.products);
  const { items, onChangeQty, onRemoveItems, onToggleCheck, onToggleAll } = useCartStore();
  const onSetDraft = useOrderStore((state) => state.onSetDraft);

  // 장바구니 항목에 상품 정보 붙이기
  const rows = items
    .map((item) => ({ ...item, product: products.find((p) => p.id === item.id) }))
    .filter((row) => row.product);

  const checkedRows = rows.filter((row) => row.checked);
  const allChecked = rows.length > 0 && checkedRows.length === rows.length;
  const total = checkedRows.reduce((sum, row) => sum + row.product.price * row.qty, 0);

  // 선택한 상품만 / 전체 상품 주문
  const handleOrder = (targetRows) => {
    onSetDraft(targetRows.map(({ key, id, qty, option }) => ({ key, id, qty, option })), true);
    navigate('/checkout');
  };

  if (!rows.length) {
    return (
      <main className="sub-page inner">
        <PageHead title="장바구니" path={[{ name: '장바구니' }]} />
        <div className="empty-box">
          <p>장바구니가 비어 있습니다.</p>
          <Link to="/" className="btn btn-dark">쇼핑 계속하기</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="sub-page inner">
      <PageHead title="장바구니" path={[{ name: '장바구니' }]} />

      <div className="order-layout">
        <section>
          <div className="cart-toolbar">
            <label className="check">
              <input type="checkbox" checked={allChecked} onChange={() => onToggleAll(!allChecked)} />
              전체 선택 ({checkedRows.length}/{rows.length})
            </label>
            <button
              onClick={() => onRemoveItems(checkedRows.map((row) => row.key))}
              disabled={!checkedRows.length}
            >
              선택 삭제
            </button>
          </div>

          <ul className="cart-list">
            {rows.map(({ key, id, qty, option, checked, product }) => (
              <li key={key} className="cart-item">
                <label className="check">
                  <input type="checkbox" checked={checked} onChange={() => onToggleCheck(key)} />
                  <span className="blind">{product.name} 선택</span>
                </label>
                <Link to={`/product/${id}`} className="cart-thumb">
                  <img src={thumbUrl(product)} alt="" />
                </Link>
                <div className="cart-info">
                  <Link to={`/product/${id}`}>{product.name}</Link>
                  <p>{option && `[옵션: ${option}] · `}{won(product.price)}</p>
                </div>
                <div className="qty">
                  <button onClick={() => onChangeQty(key, qty - 1)} disabled={qty <= 1} aria-label="수량 줄이기">−</button>
                  <span>{qty}</span>
                  <button onClick={() => onChangeQty(key, qty + 1)} aria-label="수량 늘리기">+</button>
                </div>
                <strong className="cart-price">{won(product.price * qty)}</strong>
                <button className="cart-remove" onClick={() => onRemoveItems([key])} aria-label={`${product.name} 삭제`}>
                  <CloseIcon size={18} />
                </button>
              </li>
            ))}
          </ul>
        </section>

        <aside className="order-summary">
          <h3>결제 예정 금액</h3>
          <dl>
            <dt>상품 금액</dt>
            <dd>{won(total)}</dd>
            <dt>배송비</dt>
            <dd>착불 (상품별 별도)</dd>
          </dl>
          <p className="order-total">
            <span>합계</span>
            <strong>{won(total)}</strong>
          </p>
          <div className="order-btns">
            <button className="btn btn-dark btn-block" onClick={() => handleOrder(checkedRows)} disabled={!checkedRows.length}>
              선택상품 주문하기 ({checkedRows.length})
            </button>
            <button className="btn btn-line btn-block" onClick={() => handleOrder(rows)}>
              전체상품 주문하기 ({rows.length})
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
};
