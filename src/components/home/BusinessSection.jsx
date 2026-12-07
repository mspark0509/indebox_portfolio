import { featuredPortfolio as portfolio } from '../../data/portfolio';
import { shopImage, shopProductUrl } from '../../utils/product';
import { SectionTitle } from '../SectionTitle';

export const BusinessSection = () => {
  return (
    <section className="home-section home-business inner">
      <SectionTitle
        title="상업공간 납품"
        subTitle="가정용부터 프랜차이즈까지, 방송국·카페·레스토랑·숙박업소·병원·학교에 가구를 납품하고 있습니다."
        moreLink="/brand/business"
        moreText="납품 사례 더 보기"
      />

      <ul className="business-list">
        {portfolio.map((item) => (
          <li key={item.no}>
            <a href={shopProductUrl(item.no)} target="_blank" rel="noreferrer">
              <img src={shopImage(item.big)} alt={`${item.name} 납품 사진`} loading="lazy" />
              <span>{item.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};
