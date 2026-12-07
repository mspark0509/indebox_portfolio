import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useWishStore = create(
  persist(
    (set, get) => ({
      ids: [],

      // 찜 추가/해제 후 결과(true: 추가됨)를 돌려준다
      onToggleWish: (id) => {
        const added = !get().ids.includes(id);
        set((state) => ({
          ids: added ? [id, ...state.ids] : state.ids.filter((n) => n !== id),
        }));
        return added;
      },

      onRemoveWishes: (removeIds) =>
        set((state) => ({ ids: state.ids.filter((n) => !removeIds.includes(n)) })),
    }),
    { name: 'indebox-wish' }
  )
);
