import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { DEMO_ACCOUNT, useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';
import { useOrderStore } from '../store/useOrderStore';

// 비회원 주문조회: 주문자명 + 주문번호 + 주문 시 정한 비밀번호
const GuestOrder = () => {
  const navigate = useNavigate();
  const onFindGuestOrder = useOrderStore((state) => state.onFindGuestOrder);
  const [form, setForm] = useState({ name: '', orderNo: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const order = await onFindGuestOrder(form.name, form.orderNo, form.password);
    if (order) navigate('/order-complete', { state: { orderNo: order.no, lookup: true } });
    else setError('입력하신 정보와 일치하는 주문이 없습니다. 주문번호와 비밀번호를 다시 확인해 주세요.');
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        주문자명
        <input name="name" value={form.name} onChange={handleChange} required />
      </label>
      <label>
        주문번호
        <input name="orderNo" value={form.orderNo} onChange={handleChange} placeholder="예) 20261204-1234567" required />
      </label>
      <label>
        비회원 주문조회 비밀번호
        <input name="password" type="password" value={form.password} onChange={handleChange} required />
      </label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" className="btn btn-dark btn-block">주문 조회</button>
      <p className="form-note">주문번호는 주문 완료 화면에서 확인할 수 있습니다.</p>
    </form>
  );
};

export const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, onLogin, onGoogleLogin } = useAuthStore();
  const onShowToast = useToastStore((state) => state.onShowToast);
  const draft = useOrderStore((state) => state.draft);
  const onSetGuest = useOrderStore((state) => state.onSetGuest);

  // 시연용 계정을 미리 채워 둔다
  const [email, setEmail] = useState(DEMO_ACCOUNT.email);
  const [password, setPassword] = useState(DEMO_ACCOUNT.password);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const tab = searchParams.get('tab') === 'guest' ? 'guest' : 'member';
  // 로그인 후 돌아갈 페이지 (안내창에서 넘어온 경우)
  const from = location.state?.from ?? '/';

  if (user) return <Navigate to={draft && from.startsWith('/product') ? '/checkout' : from} replace />;

  // 바로 구매하다 넘어온 경우: 회원가입 없이 비회원으로 주문서 작성
  const handleGuestBuy = () => {
    onSetGuest(true);
    navigate('/checkout');
  };

  // 로그인 방식(이메일/구글)만 다르고 처리 흐름은 같다
  const run = async (loginFn) => {
    setBusy(true);
    setError('');
    try {
      await loginFn();
      // 상품 페이지에서 '바로 구매'를 누르고 왔다면 주문서로
      navigate(draft && from.startsWith('/product') ? '/checkout' : from, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    run(() => onLogin(email, password));
  };

  return (
    <main className="member inner">
      <h2>로그인</h2>

      <div className="member-tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'member'} onClick={() => setSearchParams({})}>
          회원 로그인
        </button>
        <button role="tab" aria-selected={tab === 'guest'} onClick={() => setSearchParams({ tab: 'guest' })}>
          비회원 주문조회
        </button>
      </div>

      {tab === 'guest' ? (
        <GuestOrder />
      ) : (
        <>
          <p className="demo-note">
            체험용 계정이 입력되어 있습니다. <strong>로그인</strong> 버튼을 누르면 바로 로그인됩니다.
          </p>

          <form onSubmit={handleSubmit}>
            <label>
              이메일
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
            </label>
            <label>
              비밀번호
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                minLength={6}
                required
              />
            </label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button type="submit" className="btn btn-dark btn-block" disabled={busy}>
              {busy ? '확인 중…' : '로그인'}
            </button>
          </form>

          {draft && (
            <button className="btn btn-line btn-block btn-guest" onClick={handleGuestBuy}>
              비회원 구매
            </button>
          )}

          <ul className="member-find">
            <li><Link to="/find-account">아이디 찾기</Link></li>
            <li><Link to="/find-account?tab=password">비밀번호 찾기</Link></li>
            <li><Link to="/join">회원가입</Link></li>
          </ul>

          <div className="social-login">
            <p>간편 로그인</p>
            <button className="btn btn-line btn-block" onClick={() => run(onGoogleLogin)} disabled={busy}>
              Google 계정으로 로그인
            </button>
            <button className="btn btn-block btn-naver" onClick={() => onShowToast('네이버 로그인은 시안에서 연결되어 있지 않습니다.')}>
              네이버로 로그인
            </button>
            <button className="btn btn-block btn-kakao" onClick={() => onShowToast('카카오 로그인은 시안에서 연결되어 있지 않습니다.')}>
              카카오로 로그인
            </button>
          </div>
        </>
      )}
    </main>
  );
};
