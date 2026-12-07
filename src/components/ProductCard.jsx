import { Link } from 'react-router-dom';
import { useWishStore } from '../store/useWishStore';
import { useToastStore } from '../store/useToastStore';
import { useRequireLogin } from '../hooks/useRequireLogin';
import { discountRate, getSeries, imageUrl, won } from '../utils/product';
import { HeartIcon } from './Icons';

// rank: 베스트 순위 표시 (선택)
export const ProductCard = ({ product, rank }) => {
  const isWished = useWishStore((state) => state.ids.includes(product.id));
  const onToggleWish = useWishStore((state) => state.onToggleWish);
  const onShowToast = useToastStore((state) => state.onShowToast);
  const requireLogin = useRequireLogin();

  const series = getSeries(product);
  const rate = discountRate(product);

  const handleWish = () =>
    requireLogin(() => {
      const added = onToggleWish(product.id);
      onShowToast(added ? '찜한 상품에 담았습니다.' : '찜을 해제했습니다.');
    });

  return (
    <li className="product-card">
      <Link to={`/product/${product.id}`} className="product-thumb">
        <img src={imageUrl(product)} alt={product.name} loading="lazy" />
        {rank && <span className="product-rank">{rank}</span>}
        {product.soldOut && <span className="soldout">품절</span>}
      </Link>

      <button
        className={`product-wish ${isWished ? 'is-on' : ''}`}
        onClick={handleWish}
        aria-label={isWished ? '찜 해제' : '찜하기'}
        aria-pressed={isWished}
      >
        <HeartIcon size={20} filled={isWished} />
      </button>

      <div className="product-info">
        {series && <span className="product-series">{series}</span>}
        <Link to={`/product/${product.id}`} className="product-name">
          {product.name}
        </Link>
        <p className="product-price">
          {rate > 0 && <em>{rate}%</em>}
          <strong>{won(product.price)}</strong>
          {rate > 0 && <del>{won(product.listPrice)}</del>}
        </p>
      </div>
    </li>
  );
};
