import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useProductStore } from '../store/useProductStore';
import { useOrderStore } from '../store/useOrderStore';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';
import { thumbUrl, won } from '../utils/product';
import { openPostcode } from '../utils/postcode';
import { PageHead } from '../components/PageHead';

// 인디박스 공식몰 주문서(비회원 구매 포함) 항목 기준
const TEL_PREFIX = ['02', '031', '032', '033', '041', '042', '043', '044', '051', '052', '053', '054', '055', '061', '062', '063', '064', '070', '010'];
const MOBILE_PREFIX = ['010', '011', '016', '017', '018', '019'];
const MESSAGES = [
  '배송 전에 미리 연락바랍니다.',
  '부재 시 경비실에 맡겨주세요.',
  '부재 시 문 앞에 놓아주세요.',
  '빠른 배송 부탁드립니다.',
  '택배함에 보관해 주세요.',
];
const PAYMENTS = [
  { key: 'card', label: '카드 결제' },
  { key: 'transfer', label: '실시간 계좌이체' },
  { key: 'bank', label: '무통장 입금' },
  { key: 'escrow', label: '에스크로(가상계좌)' },
];
const CARDS = ['현대카드', '롯데카드', 'KB국민카드', '신한카드', '삼성카드', '비씨카드', '우리카드', 'NH카드', '하나카드', '씨티카드', '카카오뱅크', '케이뱅크카드'];
const TERMS = [
  { key: 'pg', label: '결제대행서비스 약관 동의', text: '결제는 결제대행사(PG)를 통해 처리되며, 결제 정보는 결제 승인과 취소에만 사용됩니다.' },
  { key: 'mall', label: '쇼핑몰 이용약관 동의', text: '주문, 결제, 배송, 청약철회와 환불 기준은 인디박스 쇼핑몰 이용약관을 따릅니다.' },
  { key: 'privacy', label: '개인정보 수집 및 이용 동의', text: '수집 항목: 이름, 주소, 전화번호, 이메일 / 목적: 주문 상품 배송과 고객 안내 / 보유 기간: 관련 법령에 따라 5년' },
];

// 펼치고 접을 수 있는 주문서 구역
const Section = ({ title, children, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className={`order-section ${open ? 'is-open' : ''}`}>
      <button type="button" className="order-section-head" onClick={() => setOpen(!open)} aria-expanded={open}>
        {title}
      </button>
      {open && <div className="order-section-body">{children}</div>}
    </section>
  );
};

export const Checkout = () => {
  const navigate = useNavigate();
  const products = useProductStore((state) => state.products);
  const user = useAuthStore((state) => state.user);
  const { draft, guest, onCompleteOrder } = useOrderStore();
  const onShowToast = useToastStore((state) => state.onShowToast);

  const [form, setForm] = useState({
    name: user?.name ?? '',
    zipcode: '',
    address1: '',
    address2: '',
    tel1: '02',
    tel2: '',
    tel3: '',
    mobile1: '010',
    mobile2: '',
    mobile3: '',
    email: user?.email ?? '',
    message: '',
    customMessage: '',
    guestPw: '',
    guestPwCheck: '',
    payment: 'card',
    card: '',
    depositor: '',
  });
  const [terms, setTerms] = useState({ pg: false, mall: false, privacy: false });
  const [openTerm, setOpenTerm] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const rows = (draft?.items ?? [])
    .map((item) => ({ ...item, product: products.find((p) => p.id === item.id) }))
    .filter((row) => row.product);
  const total = rows.reduce((sum, row) => sum + row.product.price * row.qty, 0);
  const allAgreed = Object.values(terms).every(Boolean);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleAddress = async () => {
    try {
      await openPostcode(({ zonecode, address }) => setForm((f) => ({ ...f, zipcode: zonecode, address1: address })));
    } catch (err) {
      onShowToast(err.message);
    }
  };

  // 주문서 검사 → 문제가 있으면 첫 번째 문구를 돌려준다
  const validate = () => {
    if (!form.name.trim()) return '받는 사람을 입력해 주세요.';
    if (!form.zipcode || !form.address1) return '주소를 입력해 주세요.';
    if (!/^\d{3,4}$/.test(form.mobile2) || !/^\d{4}$/.test(form.mobile3)) return '휴대전화 번호를 확인해 주세요.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return '이메일 주소를 확인해 주세요.';
    if (guest) {
      const pw = form.guestPw;
      const kinds = [/[a-zA-Z]/, /\d/, /[^a-zA-Z\d]/].filter((r) => r.test(pw)).length;
      if (pw.length < 10 || pw.length > 16 || kinds < 2) return '비회원 주문조회 비밀번호를 조건에 맞게 입력해 주세요.';
      if (pw !== form.guestPwCheck) return '비회원 주문조회 비밀번호가 일치하지 않습니다.';
    }
    if (form.payment === 'card' && !form.card) return '카드를 선택해 주세요.';
    if (form.payment === 'bank' && !form.depositor.trim()) return '입금자명을 입력해 주세요.';
    if (!allAgreed) return '필수 약관에 모두 동의해 주세요.';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const message = validate();
    setError(message);
    if (message) return;

    setBusy(true);
    const customer = {
      name: form.name.trim(),
      phone: `${form.mobile1}-${form.mobile2}-${form.mobile3}`,
      email: form.email,
      address: `(${form.zipcode}) ${form.address1} ${form.address2}`.trim(),
      message: form.message === '직접 입력' ? form.customMessage : form.message,
    };
    const payment = PAYMENTS.find((p) => p.key === form.payment).label;
    const order = await onCompleteOrder(customer, payment, form.guestPw);
    setBusy(false);
    if (order) navigate('/order-complete', { state: { orderNo: order.no, guest: order.guest } });
  };

  if (!rows.length) {
    return (
      <main className="sub-page inner">
        <PageHead title="주문/결제" path={[{ name: '주문/결제' }]} />
        <div className="empty-box">
          <p>주문할 상품이 없습니다.</p>
          <Link to="/" className="btn btn-dark">쇼핑 계속하기</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="sub-page inner">
      <PageHead title="주문/결제" path={[{ name: '장바구니', to: '/cart' }, { name: '주문/결제' }]} />
      {guest && <p className="guest-badge">비회원으로 주문합니다. 주문조회 비밀번호를 꼭 기억해 주세요.</p>}

      <form className="order-layout" onSubmit={handleSubmit} noValidate>
        <div className="order-form">
          <Section title="배송지">
            <div className="form-grid">
              <label className="form-row">
                <span>받는사람 <i>*</i></span>
                <input name="name" value={form.name} onChange={handleChange} />
              </label>

              <div className="form-row">
                <span>주소 <i>*</i></span>
                <div className="address-box">
                  <div className="zip-row">
                    <input name="zipcode" value={form.zipcode} onChange={handleChange} placeholder="우편번호" aria-label="우편번호" />
                    <button type="button" className="btn btn-line" onClick={handleAddress}>주소검색</button>
                  </div>
                  <input name="address1" value={form.address1} onChange={handleChange} placeholder="기본주소" aria-label="기본주소" />
                  <input name="address2" value={form.address2} onChange={handleChange} placeholder="나머지 주소 (선택 입력 가능)" aria-label="나머지 주소" />
                </div>
              </div>

              <div className="form-row">
                <span>일반전화</span>
                <div className="phone-box">
                  <select name="tel1" value={form.tel1} onChange={handleChange} aria-label="일반전화 앞자리">
                    {TEL_PREFIX.map((n) => <option key={n}>{n}</option>)}
                  </select>
                  <span>-</span>
                  <input name="tel2" value={form.tel2} onChange={handleChange} inputMode="numeric" maxLength={4} aria-label="일반전화 가운데자리" />
                  <span>-</span>
                  <input name="tel3" value={form.tel3} onChange={handleChange} inputMode="numeric" maxLength={4} aria-label="일반전화 끝자리" />
                </div>
              </div>

              <div className="form-row">
                <span>휴대전화 <i>*</i></span>
                <div className="phone-box">
                  <select name="mobile1" value={form.mobile1} onChange={handleChange} aria-label="휴대전화 앞자리">
                    {MOBILE_PREFIX.map((n) => <option key={n}>{n}</option>)}
                  </select>
                  <span>-</span>
                  <input name="mobile2" value={form.mobile2} onChange={handleChange} inputMode="numeric" maxLength={4} aria-label="휴대전화 가운데자리" />
                  <span>-</span>
                  <input name="mobile3" value={form.mobile3} onChange={handleChange} inputMode="numeric" maxLength={4} aria-label="휴대전화 끝자리" />
                </div>
              </div>

              <label className="form-row">
                <span>이메일 <i>*</i></span>
                <input name="email" type="email" value={form.email} onChange={handleChange} />
              </label>

              <div className="form-row">
                <span>배송메시지</span>
                <div className="address-box">
                  <select name="message" value={form.message} onChange={handleChange} aria-label="배송메시지">
                    <option value="">-- 메시지 선택 (선택사항) --</option>
                    {MESSAGES.map((m) => <option key={m}>{m}</option>)}
                    <option>직접 입력</option>
                  </select>
                  {form.message === '직접 입력' && (
                    <textarea name="customMessage" value={form.customMessage} onChange={handleChange} rows={2} maxLength={50} aria-label="배송메시지 직접 입력" />
                  )}
                </div>
              </div>
            </div>
          </Section>

          {guest && (
            <Section title="비회원 주문조회 비밀번호">
              <div className="form-grid">
                <label className="form-row">
                  <span>비밀번호 <i>*</i></span>
                  <span className="field-wrap">
                    <input name="guestPw" type="password" value={form.guestPw} onChange={handleChange} autoComplete="new-password" />
                    <small>영문 대소문자/숫자/특수문자 중 2가지 이상 조합, 10자~16자</small>
                  </span>
                </label>
                <label className="form-row">
                  <span>비밀번호 확인 <i>*</i></span>
                  <input name="guestPwCheck" type="password" value={form.guestPwCheck} onChange={handleChange} autoComplete="new-password" />
                </label>
              </div>
            </Section>
          )}

          <Section title={`주문상품 (${rows.length})`}>
            <ul className="order-items">
              {rows.map(({ id, qty, option, product }, i) => (
                <li key={`${id}-${i}`}>
                  <img src={thumbUrl(product)} alt="" />
                  <div>
                    <Link to={`/product/${id}`}>{product.name}</Link>
                    <p>{option && `[옵션: ${option}] · `}수량: {qty}개</p>
                  </div>
                  <strong>{won(product.price * qty)}</strong>
                </li>
              ))}
            </ul>
            <p className="order-ship">
              <span>배송비</span>
              <span>0원 (착불 배송비 별도)</span>
            </p>
          </Section>

          <Section title="결제수단">
            <div className="pay-methods" role="radiogroup" aria-label="결제수단 선택">
              {PAYMENTS.map((p) => (
                <label key={p.key} className={form.payment === p.key ? 'is-active' : ''}>
                  <input type="radio" name="payment" value={p.key} checked={form.payment === p.key} onChange={handleChange} />
                  {p.label}
                </label>
              ))}
            </div>

            {form.payment === 'card' && (
              <div className="form-grid pay-detail">
                <label className="form-row">
                  <span>카드선택</span>
                  <select name="card" value={form.card} onChange={handleChange}>
                    <option value="">선택해주세요.</option>
                    {CARDS.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </label>
                <div className="form-row">
                  <span>할부기간</span>
                  <span className="field-wrap">
                    <select disabled aria-label="할부기간"><option>일시불</option></select>
                    <small>법인카드는 무이자 할부 적용이 되지 않습니다.</small>
                  </span>
                </div>
              </div>
            )}
            {form.payment === 'bank' && (
              <div className="form-grid pay-detail">
                <div className="form-row">
                  <span>입금은행</span>
                  <p className="pay-text">국민은행 (예금주 인디박스) · 계좌번호는 주문 완료 후 안내</p>
                </div>
                <label className="form-row">
                  <span>입금자명</span>
                  <input name="depositor" value={form.depositor} onChange={handleChange} />
                </label>
              </div>
            )}
            {(form.payment === 'transfer' || form.payment === 'escrow') && (
              <p className="pay-text pay-detail">결제하기를 누르면 결제대행사 창에서 결제를 진행합니다. (시안에서는 바로 주문 완료로 넘어갑니다)</p>
            )}
            <ul className="pay-notes">
              <li>소액 결제의 경우 PG사 정책에 따라 결제 금액 제한이 있을 수 있습니다.</li>
              <li>무이자할부가 적용되지 않는 상품과 함께 구매하면 전체 금액에 무이자할부가 적용되지 않습니다.</li>
              <li>최소 결제 가능 금액은 결제금액에서 배송비를 제외한 금액입니다.</li>
            </ul>
          </Section>
        </div>

        <aside className="order-summary">
          <h3>결제정보</h3>
          <dl>
            <dt>주문상품</dt>
            <dd>{won(total)}</dd>
            <dt>배송비 (착불 상품 포함)</dt>
            <dd>+0원</dd>
            <dt>할인/부가결제</dt>
            <dd>-0원</dd>
          </dl>
          <p className="order-total">
            <span>최종 결제 금액</span>
            <strong>{won(total)}</strong>
          </p>

          <div className="order-terms">
            <label className="agree-all">
              <input
                type="checkbox"
                checked={allAgreed}
                onChange={() => setTerms({ pg: !allAgreed, mall: !allAgreed, privacy: !allAgreed })}
              />
              모든 약관 동의
            </label>
            {TERMS.map((t) => (
              <div key={t.key} className="term-item">
                <label>
                  <input type="checkbox" checked={terms[t.key]} onChange={() => setTerms({ ...terms, [t.key]: !terms[t.key] })} />
                  [필수] {t.label}
                </label>
                <button type="button" onClick={() => setOpenTerm(openTerm === t.key ? null : t.key)}>
                  {openTerm === t.key ? '닫기' : '내용보기'}
                </button>
                {openTerm === t.key && <p>{t.text}</p>}
              </div>
            ))}
          </div>

          {error && <p className="form-error" role="alert">{error}</p>}
          <button type="submit" className="btn btn-dark btn-block" disabled={busy}>
            {won(total)} 결제하기
          </button>
          <p className="form-note">시안용 주문서입니다. 실제 결제는 진행되지 않습니다.</p>
        </aside>
      </form>
    </main>
  );
};
