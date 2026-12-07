import { Link } from 'react-router-dom';
import { categories } from '../../data/categories';
import { brandLines } from '../../data/brand';
import { featuredPortfolio } from '../../data/portfolio';
import { useProductStore } from '../../store/useProductStore';
import { getByCategory, imageUrl, shopImage } from '../../utils/product';
import { BrandTabs } from '../../components/BrandTabs';
import { Reveal } from '../../components/Reveal';

const services = [
  { title: '가구 판매', text: '의자, 홈바의자, 테이블, 소파, 아웃도어, 수납/장식, 홈리빙까지 공간에 필요한 가구를 한곳에서 고를 수 있습니다.', link: '/category/new', linkText: '신상품 보기' },
  { title: '테이블 주문제작', text: '상판 소재와 사이즈를 정해 국내에서 제작합니다. 정해진 공간에 꼭 맞는 테이블이 필요할 때 맞춰 드립니다.', link: '/brand/custom', linkText: '주문제작 안내' },
  { title: '상업공간 납품', text: '가정용부터 프랜차이즈까지, 방송국·카페·레스토랑·숙박업소·병원·학교에 가구를 납품하고 있습니다.', link: '/brand/business', linkText: '납품 사례 보기' },
];

export const BrandAbout = () => {
  const products = useProductStore((state) => state.products);
  const heroProduct = products.find((p) => p.id === 9971);

  return (
    <main className="brand">
      <BrandTabs />

      <section className="brand-hero">
        {heroProduct && <img src={imageUrl(heroProduct)} alt="" className="brand-hero-bg" />}
        <div className="inner brand-hero-inner">
          <p className="brand-label">About INDEBOX</p>
          <h2>
            인테리어부터 가구까지
            <br />
            한 번에 맞추는 곳
          </h2>
          <p>
            인디박스는 인테리어 디자인 가구 전문 쇼핑몰입니다.
            <br />
            집 안의 의자 하나부터 카페 한 층을 채우는 가구까지 함께 고릅니다.
          </p>
        </div>
      </section>

      <Reveal>
        <section className="inner brand-section">
          <div className="brand-studio">
            <div>
              <p className="brand-label">All in One Interior</p>
              <h3>인디스튜디오 × 인디박스</h3>
              <p>
                인디스튜디오와 인디박스가 함께 인테리어부터 가구까지 한 번에 진행합니다. 공간을 꾸미는 일과 가구를 채우는
                일을 따로 알아보지 않아도 됩니다.
              </p>
              <Link to="/brand/business" className="link-more">상업공간 납품 사례</Link>
            </div>
            <ul>
              {featuredPortfolio.slice(0, 4).map((item) => (
                <li key={item.no}>
                  <img src={shopImage(item.big)} alt={`${item.name} 납품 사진`} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="inner brand-section">
          <h3 className="brand-title">인디박스가 하는 일</h3>
          <ol className="brand-services">
            {services.map((item) => (
              <li key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
                <Link to={item.link}>{item.linkText}</Link>
              </li>
            ))}
          </ol>
        </section>
      </Reveal>

      <Reveal>
        <section className="inner brand-section">
          <h3 className="brand-title">함께 소개하는 브랜드</h3>
          <ul className="brand-lines">
            {brandLines.map((line) => {
              const content = (
                <>
                  <span>{line.en}</span>
                  <h4>{line.name}</h4>
                  <p>{line.text}</p>
                </>
              );
              return (
                <li key={line.name}>
                  {line.link ? (
                    <Link to={line.link}>{content}</Link>
                  ) : (
                    <a href={line.href} target="_blank" rel="noreferrer">{content}</a>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      </Reveal>

      <Reveal>
        <section className="inner brand-section">
          <h3 className="brand-title">카테고리</h3>
          <ul className="brand-categories">
            {categories.slice(1).map((cat) => (
              <li key={cat.slug}>
                <Link to={`/category/${cat.slug}`}>
                  <strong>{cat.name}</strong>
                  <span>{getByCategory(products, cat.slug).length}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      <Reveal>
        <section className="brand-contact">
          <div className="inner">
            <div>
              <h3>인디박스</h3>
              <p>16898 경기 용인시 기흥구 보정로 115 우영프라자 505-15</p>
            </div>
            <dl>
              <dt>전화</dt>
              <dd>031-341-9111</dd>
              <dt>운영</dt>
              <dd>평일 10:00 – 18:00 (점심 12:00 – 13:00)</dd>
              <dt>휴무</dt>
              <dd>토 · 일 · 공휴일</dd>
            </dl>
            <div className="brand-sns">
              <a href="https://blog.naver.com/indebox" target="_blank" rel="noreferrer">네이버 블로그</a>
              <a href="https://www.instagram.com/indebox.co.kr/" target="_blank" rel="noreferrer">인스타그램</a>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
};
