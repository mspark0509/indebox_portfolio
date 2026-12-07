import { useAuthStore } from '../store/useAuthStore';
import { useLoginModalStore } from '../store/useLoginModalStore';

// 로그인한 경우에만 action 실행, 아니면 로그인 안내창을 띄운다
// const requireLogin = useRequireLogin();
// onClick={() => requireLogin(() => onAddItem(id))}
export const useRequireLogin = () => {
  const user = useAuthStore((state) => state.user);
  const onOpen = useLoginModalStore((state) => state.onOpen);

  return (action) => {
    if (!user) {
      onOpen();
      return false;
    }
    action?.();
    return true;
  };
};
