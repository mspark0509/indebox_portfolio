import { NavLink } from 'react-router-dom';
import { brandMenus } from '../data/brand';

// 브랜드 페이지 상단 탭
export const BrandTabs = () => {
  return (
    <nav className="brand-tabs inner">
      {brandMenus.map((menu) => (
        <NavLink key={menu.to} to={menu.to} end>
          {menu.name}
        </NavLink>
      ))}
    </nav>
  );
};
