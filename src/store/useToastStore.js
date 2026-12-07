import { create } from 'zustand';

let timer = null;

export const useToastStore = create((set) => ({
  message: '',

  onShowToast: (message) => {
    clearTimeout(timer);
    set({ message });
    timer = setTimeout(() => set({ message: '' }), 2200);
  },
}));
