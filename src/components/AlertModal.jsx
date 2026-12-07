import { useEffect } from 'react';
import { useAlertStore } from '../store/useAlertStore';

export const AlertModal = () => {
  const { message, onClose } = useAlertStore();

  // ESC, Enter로 닫기
  useEffect(() => {
    if (!message) return;
    const handleKey = (e) => (e.key === 'Escape' || e.key === 'Enter') && onClose();
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="modal-dim" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal modal-alert" role="alertdialog" aria-modal="true" aria-describedby="alert-message">
        <p id="alert-message">{message}</p>
        <button className="btn btn-dark btn-block" onClick={onClose} autoFocus>확인</button>
      </div>
    </div>
  );
};
