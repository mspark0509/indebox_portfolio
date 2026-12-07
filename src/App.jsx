import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { useProductStore } from './store/useProductStore';
import { useAuthStore } from './store/useAuthStore';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { ScrollToTop } from './components/ScrollToTop';
import { LoginModal } from './components/LoginModal';
import { AlertModal } from './components/AlertModal';
import { RequireLogin } from './components/RequireLogin';
import { Home } from './pages/Home';
import { Category } from './pages/Category';
import { ProductDetail } from './pages/ProductDetail';
import { Search } from './pages/Search';
import { Wishlist } from './pages/Wishlist';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { OrderComplete } from './pages/OrderComplete';
import { Login } from './pages/Login';
import { Join } from './pages/Join';
import { FindAccount } from './pages/FindAccount';
import { MyPage } from './pages/MyPage';
import { Support } from './pages/Support';
import { BrandAbout } from './pages/brand/BrandAbout';
import { BrandBusiness } from './pages/brand/BrandBusiness';
import { BrandCustom } from './pages/brand/BrandCustom';
import { NotFound } from './pages/NotFound';

function App() {
  const onFetchProducts = useProductStore((state) => state.onFetchProducts);
  const initAuth = useAuthStore((state) => state.initAuth);
  const location = useLocation();

  // 상품 목록과 로그인 상태는 앱 시작 시 한 번만 불러온다
  useEffect(() => {
    onFetchProducts();
    return initAuth();
  }, [onFetchProducts, initAuth]);

  return (
    <>
      <ScrollToTop />
      <Header />
      <Routes>
        {/* 로고 클릭 시 key가 바뀌면서 메인이 처음부터 다시 그려진다 */}
        <Route path="/" element={<Home key={location.state?.reset ?? 'home'} />} />
        <Route path="/category/:slug" element={<Category />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/search" element={<Search />} />

        {/* 로그인해야 들어갈 수 있는 페이지 */}
        <Route path="/wishlist" element={<RequireLogin><Wishlist /></RequireLogin>} />
        <Route path="/cart" element={<RequireLogin><Cart /></RequireLogin>} />
        <Route path="/checkout" element={<RequireLogin allowGuest><Checkout /></RequireLogin>} />
        <Route path="/order-complete" element={<OrderComplete />} />

        <Route path="/login" element={<Login />} />
        <Route path="/join" element={<Join />} />
        <Route path="/find-account" element={<FindAccount />} />
        <Route path="/mypage" element={<MyPage />} />

        <Route path="/brand" element={<BrandAbout />} />
        <Route path="/brand/business" element={<BrandBusiness />} />
        <Route path="/brand/custom" element={<BrandCustom />} />

        <Route path="/support" element={<Support />} />
        <Route path="/support/:tab" element={<Support />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <Toast />
      <LoginModal />
      <AlertModal />
    </>
  );
}

export default App;
