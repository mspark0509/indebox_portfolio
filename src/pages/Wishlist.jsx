import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProductStore } from '../store/useProductStore';
import { useWishStore } from '../store/useWishStore';
import { useCartStore } from '../store/useCartStore';
import { useToastStore } from '../store/useToastStore';
import { useAlertStore } from '../store/useAlertStore';
import { imageUrl, won } from '../utils/product';
import { PageHead } from '../components/PageHead';
import { CloseIcon } from '../components/Icons';

export const Wishlist = () => {
  const { products, details } = useProductStore();
  const { ids, onRemoveWishes } = useWishStore();
  const onAddItem = useCartStore((state) => state.onAddItem);
  const onShowToast = useToastStore((state) => state.onShowToast);
  const onAlert = useAlertStore((state) => state.onAlert);

  const [checked, setChecked] = useState([]);
  // 상품별로 고른 색상 { [id]: '네추럴' }
  const [options, setOptions] = useState({});

  // 찜한 순서대로 보여준다
  const items = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  const allChecked = items.length > 0 && checked.length === items.length;

  const toggleCheck = (id) =>
    setChecked(checked.includes(id) ? checked.filter((n) => n !== id) : [...checked, id]);

  const removeItems = (removeIds) => {
    onRemoveWishes(removeIds);
    setChecked(checked.filter((n) => !removeIds.includes(n)));
  };

  // 장바구니 담기: 품절 상품은 빼고, 색상 옵션을 안 고른 상품이 있으면 팝업으로 알림
  const addToCart = (targets) => {
    if (!targets.length) {
      onAlert('장바구니에 담을 상품을 선택해 주세요.');
      return;
    }
    const available = targets.filter((p) => !p.soldOut);
    const missing = available.filter((p) => details[p.id]?.options?.length && !options[p.id]);
    if (missing.length) {
      onAlert(`색상 옵션을 선택해 주세요.\n${missing.map((p) => `· ${p.name}`).join('\n')}`);
      return;
    }
    available.forEach((p) => onAddItem(p.id, 1, options[p.id] ?? ''));
    const skipped = targets.length - available.length;
    onShowToast(`${available.length}개 상품을 장바구니에 담았습니다.${skipped ? ` (품절 ${skipped}개 제외)` : ''}`);
  };

  if (!items.length) {
    return (
      <main className="sub-page inner">
        <PageHead title="찜한 상품" path={[{ name: '찜한 상품' }]} />
        <p className="list-empty">찜한 상품이 없습니다. 상품 사진의 하트를 눌러 담아 보세요.</p>
      </main>
    );
  }

  return (
    <main className="sub-page inner">
      <PageHead title="찜한 상품" path={[{ name: '찜한 상품' }]} />

      <div className="cart-toolbar">
        <label className="check">
          <input type="checkbox" checked={allChecked} onChange={() => setChecked(allChecked ? [] : items.map((p) => p.id))} />
          전체 선택 ({checked.length}/{items.length})
        </label>
        <button onClick={() => removeItems(checked)} disabled={!checked.length}>선택 삭제</button>
      </div>

      <ul className="wish-list">
        {items.map((p) => {
          const productOptions = details[p.id]?.options ?? [];
          return (
            <li key={p.id} className="cart-item wish-item">
              <label className="check">
                <input type="checkbox" checked={checked.includes(p.id)} onChange={() => toggleCheck(p.id)} />
                <span className="blind">{p.name} 선택</span>
              </label>
              <Link to={`/product/${p.id}`} className="cart-thumb">
                <img src={imageUrl(p)} alt="" />
              </Link>
              <div className="cart-info">
                <Link to={`/product/${p.id}`}>{p.name}</Link>
                <p>{p.soldOut ? '품절' : won(p.price)}</p>
              </div>
              <div className="wish-option">
                {productOptions.length > 0 && !p.soldOut && (
                  <select
                    value={options[p.id] ?? ''}
                    onChange={(e) => setOptions({ ...options, [p.id]: e.target.value })}
                    aria-label={`${p.name} 색상`}
                  >
                    <option value="">색상 선택</option>
                    {productOptions.map((o) => <option key={o}>{o}</option>)}
                  </select>
                )}
              </div>
              <button className="btn btn-line wish-cart" onClick={() => addToCart([p])} disabled={p.soldOut}>
                장바구니
              </button>
              <button className="cart-remove" onClick={() => removeItems([p.id])} aria-label={`${p.name} 찜 해제`}>
                <CloseIcon size={18} />
              </button>
            </li>
          );
        })}
      </ul>

      <div className="wish-btns">
        <button className="btn btn-line" onClick={() => addToCart(items.filter((p) => checked.includes(p.id)))}>
          선택 장바구니 담기
        </button>
        <button className="btn btn-dark" onClick={() => addToCart(items)}>
          전체 장바구니 담기
        </button>
      </div>
    </main>
  );
};
