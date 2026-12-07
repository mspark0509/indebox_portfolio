import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useCartStore } from './useCartStore';

// 비회원 주문조회 비밀번호는 그대로 저장하지 않고 해시값만 남긴다
export const hashText = async (text) => {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
};

const makeOrderNo = () => {
  const d = new Date();
  const date = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  return `${date}-${String(Date.now()).slice(-7)}`;
};

// 결제는 시연용: 실제 결제 없이 주문 내역만 브라우저에 저장한다
export const useOrderStore = create(
  persist(
    (set, get) => ({
      orders: [],
      // 결제 페이지로 넘길 상품 { items: [{ id, qty, option, key? }], fromCart }
      draft: null,
      // 비회원 구매로 주문서에 들어왔는지
      guest: false,

      onSetDraft: (items, fromCart = false) => set({ draft: { items, fromCart } }),
      onSetGuest: (guest) => set({ guest }),

      // customer: { name, phone, email, address, ... }, guestPassword: 비회원일 때만
      onCompleteOrder: async (customer, payment, guestPassword) => {
        const { draft, guest } = get();
        if (!draft) return null;

        const order = {
          no: makeOrderNo(),
          date: new Date().toLocaleDateString('ko-KR'),
          items: draft.items,
          customer,
          payment,
          guest,
          passwordHash: guest ? await hashText(guestPassword) : null,
        };

        // 장바구니에서 주문한 경우 주문한 상품은 장바구니에서 뺀다
        if (draft.fromCart) {
          useCartStore.getState().onRemoveItems(draft.items.map((item) => item.key));
        }

        set((state) => ({ orders: [order, ...state.orders], draft: null, guest: false }));
        return order;
      },

      // 비회원 주문조회: 주문자명 + 주문번호 + 비밀번호가 모두 맞는 주문
      onFindGuestOrder: async (name, orderNo, password) => {
        const hash = await hashText(password);
        return (
          get().orders.find(
            (o) => o.guest && o.no === orderNo.trim() && o.customer.name === name.trim() && o.passwordHash === hash
          ) ?? null
        );
      },
    }),
    { name: 'indebox-order', partialize: (state) => ({ orders: state.orders }) }
  )
);
