import { create } from 'zustand';

// 화면 가운데 확인 팝업 (옵션 미선택 등)
export const useAlertStore = create((set) => ({
  message: '',

  onAlert: (message) => set({ message }),
  onClose: () => set({ message: '' }),
}));
