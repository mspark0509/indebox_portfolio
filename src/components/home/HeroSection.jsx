import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { heroSlides } from '../../data/curation';
import { useProductStore } from '../../store/useProductStore';
import { imageUrl, thumbUrl, won } from '../../utils/product';

const INTERVAL = 6000;

export const HeroSection = () => {
  const products = useProductStore((state) => state.products);
  const [current, setCurrent] = useState(0);

  // 슬라이드에 연결된 상품 정보 붙이기
  const slides = heroSlides
    .map((slide) => ({ ...slide, product: products.find((p) => p.id === slide.id) }))
    .filter((slide) => slide.product);

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = setTimeout(() => setCurrent((current + 1) % slides.length), INTERVAL);
    return () => clearTimeout(timer);
  }, [current, slides.length]);

  if (!slides.length) return <section className="hero" />;

  const active = slides[current];

  return (
    <section className="hero">
      {/* 배경: 같은 사진을 흐리게 깔아 가로 폭을 채운다 (원본이 1000px라 늘리면 깨짐) */}
      {slides.map((slide, i) => (
        <img
          key={slide.id}
          className={`hero-bg ${i === current ? 'is-active' : ''}`}
          src={imageUrl(slide.product)}
          alt=""
        />
      ))}
      {/* 글씨 쪽만 좁게 어둡게 */}
      <div className="hero-shade" />

      <div className="inner hero-inner">
        <div className="hero-content">
          <div className="hero-text" key={active.id}>
            <p className="hero-label">이번 주 추천</p>
            <h2>{active.title}</h2>
            <p className="hero-desc">{active.text}</p>
            <Link to={`/product/${active.id}`} className="btn btn-light">
              {won(active.product.price)} · 상품 보기
            </Link>
          </div>

          <ol className="hero-thumbs">
            {slides.map((slide, i) => (
              <li key={slide.id}>
                <button className={i === current ? 'is-active' : ''} onClick={() => setCurrent(i)}>
                  <img src={thumbUrl(slide.product)} alt="" />
                  <span>{slide.product.name}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        {/* 선명한 원본 사진은 원본 크기를 넘지 않게 오른쪽에 */}
        <Link to={`/product/${active.id}`} className="hero-photo">
          {slides.map((slide, i) => (
            <img
              key={slide.id}
              className={i === current ? 'is-active' : ''}
              src={imageUrl(slide.product)}
              alt={i === current ? slide.product.name : ''}
            />
          ))}
        </Link>
      </div>
    </section>
  );
};
