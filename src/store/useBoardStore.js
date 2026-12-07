import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// 상품 상세의 고객후기 / 상품문의 (시연용: 브라우저에만 저장)
const today = () => new Date().toLocaleDateString('ko-KR');

export const useBoardStore = create(
  persist(
    (set) => ({
      reviews: [], // { id, productId, rating, text, author, date }
      qnas: [], // { id, productId, type, title, content, secret, author, date }

      onAddReview: (review) =>
        set((state) => ({ reviews: [{ ...review, id: Date.now(), date: today() }, ...state.reviews] })),

      onAddQna: (qna) =>
        set((state) => ({ qnas: [{ ...qna, id: Date.now(), date: today() }, ...state.qnas] })),
    }),
    { name: 'indebox-board' }
  )
);
