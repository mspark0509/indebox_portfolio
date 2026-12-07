import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// 같은 상품이라도 옵션(색상)이 다르면 따로 담는다
// items: [{ key, id, option, qty, checked }]
const toKey = (id, option) => `${id}|${option ?? ''}`;

export const useCartStore = create(
  persist(
    (set) => ({
      items: [],

      onAddItem: (id, qty = 1, option = '') =>
        set((state) => {
          const key = toKey(id, option);
          const found = state.items.find((item) => item.key === key);
          if (found) {
            return {
              items: state.items.map((item) =>
                item.key === key ? { ...item, qty: item.qty + qty, checked: true } : item
              ),
            };
          }
          return { items: [...state.items, { key, id, option, qty, checked: true }] };
        }),

      onChangeQty: (key, qty) =>
        set((state) => ({
          items: state.items.map((item) => (item.key === key ? { ...item, qty: Math.max(1, qty) } : item)),
        })),

      onRemoveItems: (keys) =>
        set((state) => ({ items: state.items.filter((item) => !keys.includes(item.key)) })),

      onToggleCheck: (key) =>
        set((state) => ({
          items: state.items.map((item) => (item.key === key ? { ...item, checked: !item.checked } : item)),
        })),

      onToggleAll: (checked) =>
        set((state) => ({ items: state.items.map((item) => ({ ...item, checked })) })),
    }),
    {
      name: 'indebox-cart',
      version: 2,
      // 예전 형식(key 없음)으로 저장된 장바구니는 비운다
      migrate: () => ({ items: [] }),
    }
  )
);
