import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { categories } from '../data/categories';
import { useCartStore } from '../store/useCartStore';
import { useWishStore } from '../store/useWishStore';
import { useAuthStore } from '../store/useAuthStore';
import { useRequireLogin } from '../hooks/useRequireLogin';
import { SearchLayer } from './SearchLayer';
import { MegaMenu } from './MegaMenu';
import { BrandMenu } from './BrandMenu';
import { BagIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon } from './Icons';

export const Header = () => {
  const location = useLocation();
  const cartCount = useCartStore((state) => state.items.length);
  const wishCount = useWishStore((state) => state.ids.length);
  const { user, onLogout } = useAuthStore();
  const navigate = useNavigate();
  const requireLogin = useRequireLogin();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  // 마우스를 올린 카테고리 (서브메뉴)
  const [hovered, setHovered] = useState(null);

  // 페이지가 바뀌면 열려 있던 메뉴와 검색창을 닫는다
  const [prevPath, setPrevPath] = useState(location.pathname);
  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname);
    setMenuOpen(false);
    setSearchOpen(false);
    setHovered(null);
  }

  // 찜, 장바구니는 로그인 전이면 이동 대신 안내창
  const handleGuardedLink = (e) => {
    if (!requireLogin()) e.preventDefault();
  };

  // 메인에서 로고를 누르면 맨 위로 올라가며 메인을 처음 상태로 다시 그린다
  const handleLogo = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0 });
    navigate('/', { state: { reset: Date.now() } });
  };

  const handleLogout = async () => {
    await onLogout();
    navigate('/');
  };

  const hoveredCategory = categories.find((cat) => cat.slug === hovered);

  return (
    <header className="header" onMouseLeave={() => setHovered(null)}>
      <div className="topbar">
        <p className="inner">
          카페·사무실 등 상업공간 대량 구매와 테이블 주문제작은 <Link to="/support/inquiry">견적 문의</Link>로 상담해 드립니다.
        </p>
      </div>

      <div className="header-main inner">
        <button className="header-menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="메뉴 열기">
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>

        <h1 className="logo">
          <Link to="/" onClick={handleLogo}>INDEBOX</Link>
        </h1>

        <nav className={`gnb ${menuOpen ? 'is-open' : ''}`}>
          <ul>
            {categories.map((cat) => (
              <li key={cat.slug} onMouseEnter={() => setHovered(cat.slug)}>
                <NavLink
                  to={`/category/${cat.slug}`}
                  className={hovered === cat.slug ? 'is-hover' : ''}
                  onFocus={() => setHovered(cat.slug)}
                >
                  {cat.name}
                </NavLink>
              </li>
            ))}
            <li className="gnb-brand" onMouseEnter={() => setHovered('brand')}>
              <NavLink to="/brand" className={hovered === 'brand' ? 'is-hover' : ''} onFocus={() => setHovered('brand')}>
                브랜드
              </NavLink>
            </li>
            <li className="gnb-support" onMouseEnter={() => setHovered(null)}>
              <NavLink to="/support">고객센터</NavLink>
            </li>
          </ul>
        </nav>

        <ul className="header-util" onMouseEnter={() => setHovered(null)}>
          <li>
            <button onClick={() => setSearchOpen(!searchOpen)} aria-label="검색">
              <SearchIcon />
            </button>
          </li>
          {/* 아이콘 클릭은 바로 이동, 마우스를 올리면 메뉴가 내려온다 */}
          <li className="hide-mobile user-menu">
            <Link to={user ? '/mypage' : '/login'} aria-label={user ? '마이페이지' : '로그인'}>
              <UserIcon />
            </Link>
            <div className="user-dropdown">
              {user ? (
                <>
                  <p>{user.name}님</p>
                  <Link to="/mypage">마이페이지</Link>
                  <button onClick={handleLogout}>로그아웃</button>
                </>
              ) : (
                <>
                  <Link to="/login">로그인</Link>
                  <Link to="/join">회원가입</Link>
                  <Link to="/login?tab=guest">비회원 주문조회</Link>
                </>
              )}
            </div>
          </li>
          <li className="hide-mobile">
            <Link to="/wishlist" onClick={handleGuardedLink} aria-label="찜한 상품">
              <HeartIcon />
              {user && wishCount > 0 && <span className="count">{wishCount}</span>}
            </Link>
          </li>
          <li>
            <Link to="/cart" onClick={handleGuardedLink} aria-label="장바구니">
              <BagIcon />
              {user && cartCount > 0 && <span className="count">{cartCount}</span>}
            </Link>
          </li>
        </ul>
      </div>

      {hoveredCategory && !searchOpen && <MegaMenu category={hoveredCategory} onClose={() => setHovered(null)} />}
      {hovered === 'brand' && !searchOpen && <BrandMenu onClose={() => setHovered(null)} />}
      {searchOpen && <SearchLayer onClose={() => setSearchOpen(false)} />}
    </header>
  );
};
