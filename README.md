# INDEBOX 리뉴얼

인디박스(indebox.co.kr) 가구 쇼핑몰 리뉴얼 시안입니다.
상품명, 가격, 이미지는 실제 공식몰 상품을 사용하고, 상세페이지에서 공식몰 상품으로 바로 이동할 수 있습니다.

## 실행

```bash
npm install
npm run dev
```

`.env`에 Firebase 설정값이 있어야 로그인/회원가입이 동작합니다. 항목은 `.env.example`을 참고하세요.

## 사용 기술

- React 19 + Vite
- react-router-dom (페이지 이동)
- zustand (상품, 장바구니, 찜, 주문, 로그인 상태)
- Firebase Authentication (이메일, Google 로그인)
- 폰트: Pretendard (CDN)

## 폴더 구조

```
public/
  data/products.json      공식몰 상품 데이터 (156개)
  data/details.json       상품별 배송방법·배송비·색상 옵션·추가 사진 (29개 상품)
src/
  components/             공통 컴포넌트 (Header, Footer, ProductCard …)
    home/                 메인 페이지 섹션
  pages/                  라우트별 페이지
  store/                  zustand 스토어 (상품, 장바구니, 찜, 주문, 로그인, 안내창)
  hooks/useRequireLogin.js 로그인 확인 후 실행 (찜·장바구니·구매)
  data/                   카테고리, 메인 노출 상품 설정
  utils/product.js        가격·이미지 URL·정렬·검색 함수
  firebase/firebase.js    Firebase 초기화
  styles/                 영역별 CSS (index.css에서 한 번에 import)
```

## 상품 데이터

`public/data/products.json`은 공식몰 카테고리 목록에서 가져온 데이터입니다. (2026-12-04 기준)

```json
{ "id": 9971, "name": "핸즈 라운드 원목 세라믹 식탁 4인 테이블1400", "category": "tables", "price": 306000, "listPrice": 340000, "image": "cha/hrot001ssum.jpg" }
```

- `id` : 공식몰 상품번호 → `https://www.indebox.co.kr/product/detail.html?product_no={id}`
- `image` : 공식몰 이미지 경로 → `/web/product/medium/` (300px), `/web/product/big/` (600~1000px)
- `imageBig` : 날짜 폴더 이미지(`202507/…`)의 큰 이미지 경로 (big 파일명이 medium과 달라서 따로 저장)
- `soldOut` : 품절 상품만 `true`

가격이 바뀌거나 상품을 추가할 때는 이 파일만 수정하면 됩니다. 앱은 `useProductStore`에서 이 파일을 fetch로 불러옵니다.

## 체험용 계정

로그인 페이지에 아래 계정이 미리 입력되어 있어 로그인 버튼만 누르면 됩니다. (Firebase 없이 동작)

- 이메일: `demo@indebox.co.kr`
- 비밀번호: `indebox1234`

찜하기, 장바구니, 결제는 로그인 후에만 쓸 수 있고, 로그인 전에 누르면 안내창이 뜹니다.

아이디·비밀번호 찾기(`/find-account`)는 체험용 계정 정보(이름 `인디박스`, 이메일 위 주소)로 결과를 확인할 수 있습니다.
비회원 주문조회, 네이버·카카오 로그인은 화면만 만들어 두었습니다.

## 상품 상세

- 상세정보: 공식몰 상품 사진(대표 + 추가 사진)과 상품 정보표. 길면 접혀 있고 '상세정보 펼쳐보기'로 펼칩니다.
- 고객후기 / 상품문의: 로그인 후 작성할 수 있고 브라우저(localStorage)에 저장됩니다.
- 쇼핑가이드: 공식몰 상세페이지의 결제·배송·교환/반품 안내 기준.
- `details.json`에 없는 상품은 대표 사진만 보이고 배송 정보는 '상품별 상이'로 표시됩니다.

## 주문 / 결제

- 공식몰 주문서 항목 기준: 배송지, 배송메시지, 비회원 주문조회 비밀번호, 주문상품, 결제정보, 결제수단(카드·실시간 계좌이체·무통장 입금·에스크로), 약관 동의.
- 주소검색은 카카오(다음) 우편번호 서비스를 사용합니다.
- 로그인하지 않고 '바로 구매'를 누르면 안내창 → 로그인 페이지에서 '비회원 구매'를 선택할 수 있습니다.
- 비회원 주문은 로그인 페이지의 '비회원 주문조회'에서 주문자명 + 주문번호 + 비밀번호로 확인합니다. (비밀번호는 해시값으로만 저장)

## 참고

- 결제는 시연용입니다. 주문 내역은 브라우저(localStorage)에만 저장됩니다.
- 메인 '상업공간 납품' 사진은 공식몰 상업공간 포트폴리오, '구매 후기'는 공식몰 네이버페이 구매평과 해당 상품 사진입니다.
- 색상 · 사이즈 옵션은 공식몰 상세페이지 정보라 이 시안에는 넣지 않았습니다.
"# indebox_portfolio" 
