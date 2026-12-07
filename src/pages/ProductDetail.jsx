import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getCategory } from '../data/categories';
import { reviews as shopReviews } from '../data/curation';
import { useProductStore } from '../store/useProductStore';
import { useCartStore } from '../store/useCartStore';
import { useWishStore } from '../store/useWishStore';
import { useOrderStore } from '../store/useOrderStore';
import { useBoardStore } from '../store/useBoardStore';
import { useToastStore } from '../store/useToastStore';
import { useAlertStore } from '../store/useAlertStore';
import { useRequireLogin } from '../hooks/useRequireLogin';
import { discountRate, getSeries, imageUrl, shopImage, shopUrl, won } from '../utils/product';
import { PageHead } from '../components/PageHead';
import { ProductCard } from '../components/ProductCard';
import { HeartIcon } from '../components/Icons';
import { DetailContent } from '../components/detail/DetailContent';
import { QnaBoard, ReviewBoard } from '../components/detail/DetailBoard';
import { ShopGuide } from '../components/detail/ShopGuide';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, details, loading } = useProductStore();
  const onAddItem = useCartStore((state) => state.onAddItem);
  const onSetDraft = useOrderStore((state) => state.onSetDraft);
  const onShowToast = useToastStore((state) => state.onShowToast);
  const onAlert = useAlertStore((state) => state.onAlert);
  const isWished = useWishStore((state) => state.ids.includes(Number(id)));
  const onToggleWish = useWishStore((state) => state.onToggleWish);
  const reviewCount =
    useBoardStore((state) => state.reviews.filter((r) => r.productId === Number(id)).length) +
    shopReviews.filter((r) => r.productNo === Number(id)).length;
  const qnaCount = useBoardStore((state) => state.qnas.filter((q) => q.productId === Number(id)).length);
  const requireLogin = useRequireLogin();

  const [qty, setQty] = useState(1);
  const [option, setOption] = useState('');
  const [imageIndex, setImageIndex] = useState(0);

  // 다른 상품으로 이동하면 선택값 초기화
  const [prevId, setPrevId] = useState(id);
  if (prevId !== id) {
    setPrevId(id);
    setQty(1);
    setOption('');
    setImageIndex(0);
  }

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <main className="sub-page inner">
        <p className="list-empty">{loading ? '상품을 불러오는 중입니다.' : '상품을 찾을 수 없습니다.'}</p>
      </main>
    );
  }

  const detail = details[product.id];
  const options = detail?.options ?? [];
  const images = [imageUrl(product), ...(detail?.extras ?? []).map((path) => shopImage(path, 'extra/big'))];
  const category = getCategory(product.category);
  const series = getSeries(product);
  const rate = discountRate(product);

  const spec = [
    ['상품명', product.name],
    ['상품번호', product.id],
    ...(series ? [['시리즈', series]] : []),
    ...(options.length ? [['색상', options.join(', ')]] : []),
    ['배송 방법', detail?.ship.method ?? '상품별 상이'],
    ['배송비', detail?.ship.fee ?? '상품별 상이 (주문 전 문의)'],
  ];

  // 같은 시리즈 → 없으면 같은 카테고리 상품
  const related = products
    .filter((p) => p.id !== product.id && !p.soldOut)
    .filter((p) => (series ? getSeries(p) === series : p.category === product.category))
    .slice(0, 4);

  // 옵션이 있는 상품은 색상을 먼저 골라야 한다
  const checkOption = () => {
    if (options.length && !option) {
      onAlert('색상 옵션을 선택해 주세요.');
      return false;
    }
    return true;
  };

  // 찜, 장바구니는 로그인 후에만 가능
  const handleCart = () => {
    if (!checkOption()) return;
    requireLogin(() => {
      onAddItem(product.id, qty, option);
      onShowToast('장바구니에 담았습니다.');
    });
  };

  // 바로 구매: 주문할 상품을 먼저 넣어 두고, 로그인 안 했으면 안내창 → 로그인 페이지에서 비회원 구매 가능
  const handleBuy = () => {
    if (!checkOption()) return;
    onSetDraft([{ id: product.id, qty, option }]);
    requireLogin(() => navigate('/checkout'));
  };

  const handleWish = () =>
    requireLogin(() => {
      const added = onToggleWish(product.id);
      onShowToast(added ? '찜한 상품에 담았습니다.' : '찜을 해제했습니다.');
    });

  const tabs = [
    ['detail-info', '상품상세정보'],
    ['detail-review', `고객후기 (${reviewCount})`],
    ['detail-qna', `상품문의 (${qnaCount})`],
    ['detail-guide', '쇼핑가이드'],
  ];

  return (
    <main className="sub-page detail inner">
      <PageHead path={[{ name: category.name, to: `/category/${category.slug}` }, { name: product.name }]} />

      <div className="detail-layout">
        <div className="detail-gallery">
          <div className="detail-image">
            <img src={images[imageIndex]} alt={product.name} />
          </div>
          {images.length > 1 && (
            <ul className="detail-thumbs">
              {images.map((src, i) => (
                <li key={src}>
                  <button className={i === imageIndex ? 'is-active' : ''} onClick={() => setImageIndex(i)}>
                    <img src={src} alt={`${i + 1}번째 사진`} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="detail-info">
          {series && <p className="detail-series">{series} 시리즈</p>}
          <h2>{product.name}</h2>

          <div className="detail-price">
            {rate > 0 && <del>{won(product.listPrice)}</del>}
            <p>
              {rate > 0 && <em>{rate}%</em>}
              <strong>{won(product.price)}</strong>
            </p>
          </div>

          <dl className="detail-spec">
            <dt>배송 방법</dt>
            <dd>{detail?.ship.method ?? '상품별 상이'}</dd>
            <dt>배송비</dt>
            <dd>{detail?.ship.fee ?? '상품별 상이 (주문 전 문의)'}</dd>
            <dt>상품번호</dt>
            <dd>{product.id}</dd>
          </dl>
          <p className="detail-note">안내된 배송비에서 약간 차이 날 수 있습니다.</p>

          {product.soldOut ? (
            <p className="detail-soldout">현재 품절된 상품입니다.</p>
          ) : (
            <>
              {options.length > 0 && (
                <label className="detail-option">
                  <span>색상</span>
                  <select value={option} onChange={(e) => setOption(e.target.value)}>
                    <option value="">- [필수] 옵션 선택 -</option>
                    {options.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </label>
              )}

              <div className="detail-qty">
                <span>수량</span>
                <div className="qty">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="수량 줄이기">−</button>
                  <span>{qty}</span>
                  <button onClick={() => setQty(qty + 1)} aria-label="수량 늘리기">+</button>
                </div>
              </div>

              <p className="detail-total">
                <span>총 상품금액 {option && <em>({option})</em>}</span>
                <strong>{won(product.price * qty)}</strong>
              </p>

              <div className="detail-btns">
                <button className={`btn-wish ${isWished ? 'is-on' : ''}`} onClick={handleWish} aria-label="찜하기">
                  <HeartIcon filled={isWished} />
                </button>
                <button className="btn btn-line" onClick={handleCart}>장바구니</button>
                <button className="btn btn-dark" onClick={handleBuy}>바로 구매</button>
              </div>
            </>
          )}

          <a className="detail-shop-link" href={shopUrl(product)} target="_blank" rel="noreferrer">
            인디박스 공식몰에서 보기
          </a>
        </div>
      </div>

      {/* 탭 메뉴: 누르면 해당 영역으로 이동 (스크롤해도 상단에 붙어 있음) */}
      <nav className="detail-tabs">
        {tabs.map(([target, label]) => (
          <button key={target} onClick={() => document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' })}>
            {label}
          </button>
        ))}
      </nav>

      <section id="detail-info" className="detail-section">
        <DetailContent product={product} images={images} spec={spec} />
      </section>

      <section id="detail-review" className="detail-section">
        <h3>고객후기</h3>
        <ReviewBoard productId={product.id} />
      </section>

      <section id="detail-qna" className="detail-section">
        <h3>상품문의</h3>
        <QnaBoard productId={product.id} />
      </section>

      <section id="detail-guide" className="detail-section">
        <h3>쇼핑가이드</h3>
        <ShopGuide ship={detail?.ship} />
      </section>

      {related.length > 0 && (
        <section className="detail-related">
          <h3>{series ? `${series} 시리즈 다른 상품` : `${category.name} 다른 상품`}</h3>
          <ul className="product-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </ul>
        </section>
      )}
    </main>
  );
};
