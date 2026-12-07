import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLoginModalStore } from '../store/useLoginModalStore';

export const LoginModal = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { open, cancelTo, onClose } = useLoginModalStore();

  const handleCancel = () => {
    if (cancelTo) navigate(cancelTo);
    onClose();
  };

  const handleLogin = () => {
    onClose();
    // 로그인 후 원래 보던 페이지로 돌아오도록 현재 주소를 넘긴다
    navigate('/login', { state: { from: location.pathname + location.search } });
  };

  // ESC로 닫기
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => e.key === 'Escape' && handleCancel();
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  if (!open) return null;

  return (
    <div className="modal-dim" onClick={(e) => e.target === e.currentTarget && handleCancel()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="login-modal-title">
        <h2 id="login-modal-title">로그인이 필요합니다</h2>
        <p>찜하기, 장바구니, 결제는 로그인 후 이용할 수 있습니다.</p>
        <div className="modal-btns">
          <button className="btn btn-line" onClick={handleCancel}>취소</button>
          <button className="btn btn-dark" onClick={handleLogin} autoFocus>로그인</button>
        </div>
      </div>
    </div>
  );
};
