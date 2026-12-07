import { create } from 'zustand';

// public/data : 인디박스 공식몰(indebox.co.kr)에서 가져온 상품 정보
// products.json : 상품 목록 / details.json : 상품별 배송·옵션·추가 사진 (일부 상품)
const PRODUCTS_URL = '/data/products.json';
const DETAILS_URL = '/data/details.json';

export const useProductStore = create((set, get) => ({
  products: [],
  details: {},
  loading: false,
  error: null,

  onFetchProducts: async () => {
    // 이미 불러왔거나 불러오는 중이면 다시 요청하지 않음
    if (get().products.length || get().loading) return;

    set({ loading: true, error: null });
    try {
      const [productRes, detailRes] = await Promise.all([fetch(PRODUCTS_URL), fetch(DETAILS_URL)]);
      if (!productRes.ok) throw new Error('상품 정보를 불러오지 못했습니다.');
      const productData = await productRes.json();
      // 상세 정보는 없어도 상품 목록은 보여준다
      const detailData = detailRes.ok ? await detailRes.json() : {};
      set({ products: productData.products ?? [], details: detailData.details ?? {}, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },
}));
