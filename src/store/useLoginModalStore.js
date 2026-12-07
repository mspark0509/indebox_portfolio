import { create } from 'zustand';

// 로그인이 필요한 기능을 눌렀을 때 띄우는 안내창
// cancelTo: 취소했을 때 이동할 주소 (로그인 전용 페이지에서 사용)
export const useLoginModalStore = create((set) => ({
  open: false,
  cancelTo: null,

  onOpen: (cancelTo = null) => set({ open: true, cancelTo }),
  onClose: () => set({ open: false, cancelTo: null }),
}));
