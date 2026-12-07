import { useEffect, useRef, useState } from 'react';
import { featuredPortfolio as portfolio } from '../../data/portfolio';
import { shopImage, shopProductUrl } from '../../utils/product';
import { ChevronIcon } from '../Icons';

const FOLD_HEIGHT = 1400; // 이 높이를 넘으면 접어 둔다

// 상품상세정보: 공식몰 상품 사진을 크게 이어 붙이고, 길면 접기/펼치기
export const DetailContent = ({ product, images, spec }) => {
  const bodyRef = useRef(null);
  const [foldable, setFoldable] = useState(false);
  const [open, setOpen] = useState(false);

  // 사진이 다 그려진 뒤 실제 높이를 재서 접을지 결정
  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    const check = () => setFoldable(el.scrollHeight > FOLD_HEIGHT + 200);
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [product.id]);

  const handleToggle = () => {
    // 접을 때는 상세정보 시작 위치로 돌아간다
    if (open) bodyRef.current?.scrollIntoView({ block: 'start' });
    setOpen(!open);
  };

  return (
    <div className="detail-content">
      <div
        ref={bodyRef}
        className={`detail-body ${foldable && !open ? 'is-folded' : ''}`}
        style={{ '--fold': `${FOLD_HEIGHT}px` }}
      >
        {/* 공식몰 상세 상단의 '납품 사례' 안내 */}
        <section className="detail-portfolio">
          <p>다양한 업종에 적용된</p>
          <h4>인디박스 인테리어 납품 사례</h4>
          <ul>
            {portfolio.slice(0, 4).map((item) => (
              <li key={item.no}>
                <a href={shopProductUrl(item.no)} target="_blank" rel="noreferrer">
                  <img src={shopImage(item.big)} alt={`${item.name} 납품 사진`} loading="lazy" />
                  <span>{item.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <h4 className="detail-name">{product.name}</h4>

        <div className="detail-images">
          {images.map((src, i) => (
            <img key={src} src={src} alt={`${product.name} 상세 사진 ${i + 1}`} loading="lazy" />
          ))}
        </div>

        <table className="detail-spec-table">
          <caption>상품 정보</caption>
          <tbody>
            {spec.map(([label, value]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {foldable && (
        <button className="btn-fold" onClick={handleToggle} aria-expanded={open}>
          {open ? '상세정보 접기' : '상세정보 펼쳐보기'}
          <ChevronIcon size={18} dir="right" style={{ transform: `rotate(${open ? -90 : 90}deg)` }} />
        </button>
      )}
    </div>
  );
};
