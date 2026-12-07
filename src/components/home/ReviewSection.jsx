import { Link } from 'react-router-dom';
import { reviews } from '../../data/curation';
import { useProductStore } from '../../store/useProductStore';
import { imageUrl } from '../../utils/product';
import { SectionTitle } from '../SectionTitle';

export const ReviewSection = () => {
  const products = useProductStore((state) => state.products);

  return (
    <section className="home-section home-review inner">
      <SectionTitle title="구매 후기" subTitle="공식몰에 남겨진 네이버페이 구매평입니다." />

      <ul className="review-list">
        {reviews.map((review, i) => {
          const product = products.find((p) => p.id === review.productNo);
          if (!product) return null;
          return (
            <li key={i}>
              {/* 누르면 이 사이트의 상품 상세페이지로 */}
              <Link to={`/product/${product.id}`} className="review-img">
                <img src={imageUrl(product)} alt={product.name} loading="lazy" />
              </Link>
              <div className="review-body">
                <div className="review-head">
                  <Link to={`/product/${product.id}`}>{product.name}</Link>
                  <span className="review-score" aria-label={`별점 ${review.rating}점`}>
                    <i>★</i>
                    {review.rating.toFixed(1)}
                  </span>
                </div>
                <p className="review-text">{review.text}</p>
                <span className="review-meta">네**** · {review.date}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
