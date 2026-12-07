import { Link } from 'react-router-dom';
import { brandMenus } from '../data/brand';
import { portfolio } from '../data/portfolio';
import { useProductStore } from '../store/useProductStore';
import { imageUrl, shopImage } from '../utils/product';

// 헤더 '브랜드'에 마우스를 올렸을 때 나오는 서브메뉴
export const BrandMenu = ({ onClose }) => {
  const products = useProductStore((state) => state.products);

  const coverOf = (menu) => {
    if (menu.portfolioNo) {
      const item = portfolio.find((p) => p.no === menu.portfolioNo);
      return item && shopImage(item.big);
    }
    const product = products.find((p) => p.id === menu.productId);
    return product && imageUrl(product);
  };

  return (
    <div className="mega">
      <ul className="inner brand-menu">
        {brandMenus.map((menu) => (
          <li key={menu.to}>
            <Link to={menu.to} onClick={onClose}>
              <span className="brand-menu-img">
                <img src={coverOf(menu)} alt="" loading="lazy" />
              </span>
              <strong>{menu.name}</strong>
              <span>{menu.desc}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
