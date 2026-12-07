import { useToastStore } from '../store/useToastStore';

export const Toast = () => {
  const message = useToastStore((state) => state.message);

  return (
    <div className={`toast ${message ? 'is-show' : ''}`} role="status" aria-live="polite">
      {message}
    </div>
  );
};
