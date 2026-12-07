import { useEffect } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { useLoginModalStore } from '../store/useLoginModalStore';
import { useOrderStore } from '../store/useOrderStore';

// 로그인한 사용자만 볼 수 있는 페이지 (찜, 장바구니, 주문서)
// allowGuest: 주문서처럼 '비회원 구매'로 들어온 경우 허용
export const RequireLogin = ({ children, allowGuest = false }) => {
  const { user, ready } = useAuthStore();
  const guest = useOrderStore((state) => state.guest);
  const onOpen = useLoginModalStore((state) => state.onOpen);

  const passed = user || (allowGuest && guest);
  const blocked = ready && !passed;

  // 로그인 안 했으면 안내창을 띄우고, 취소하면 메인으로
  useEffect(() => {
    if (blocked) onOpen('/');
  }, [blocked, onOpen]);

  if (!passed) return <main className="sub-page inner" />;
  return children;
};
