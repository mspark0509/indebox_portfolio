import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useProductStore } from '../store/useProductStore';
import { searchProducts, thumbUrl, won } from '../utils/product';

// 공식몰 인기 검색어
const keywords = ['야외의자', '바체어', '주문제작', '원목의자', '세라믹 식탁', '1인소파'];

export const SearchLayer = ({ onClose }) => {
  const navigate = useNavigate();
  const products = useProductStore((state) => state.products);
  const [keyword, setKeyword] = useState('');

  const results = searchProducts(products, keyword).slice(0, 6);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!keyword.trim()) return;
    navigate(`/search?q=${encodeURIComponent(keyword.trim())}`);
    onClose();
  };

  return (
    <div className="search-layer" onKeyDown={(e) => e.key === 'Escape' && onClose()}>
      <div className="inner">
        <form className="search-form" onSubmit={handleSubmit}>
          <input
            autoFocus
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="상품명으로 검색 (예: 홈바의자, 핸즈)"
            aria-label="검색어"
          />
          <button type="submit">검색</button>
        </form>

        {keyword.trim() ? (
          <ul className="search-preview">
            {results.map((p) => (
              <li key={p.id}>
                <Link to={`/product/${p.id}`} onClick={onClose}>
                  <img src={thumbUrl(p)} alt="" />
                  <span>{p.name}</span>
                  <strong>{won(p.price)}</strong>
                </Link>
              </li>
            ))}
            {results.length === 0 && <li className="search-empty">'{keyword}'에 맞는 상품이 없습니다.</li>}
          </ul>
        ) : (
          <div className="search-keywords">
            <strong>많이 찾는 검색어</strong>
            {keywords.map((word) => (
              <button key={word} onClick={() => setKeyword(word)}>
                {word}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
