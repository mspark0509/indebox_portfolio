import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';

// 인디박스 공식몰 회원가입 항목 기준
const SHOP = 'https://www.indebox.co.kr';

const agreements = [
  {
    key: 'terms',
    label: '이용약관 동의',
    required: true,
    link: `${SHOP}/member/mall_agreement.html`,
    summary: [
      '쇼핑몰 이용 조건과 회원·쇼핑몰의 권리, 의무를 정한 약관입니다.',
      '회원가입, 구매 신청, 결제, 배송, 청약철회와 환불 기준이 들어 있습니다.',
      '상품을 받은 날부터 7일 이내에 청약철회를 할 수 있습니다.',
    ],
  },
  {
    key: 'privacy',
    label: '개인정보처리방침 동의',
    required: true,
    link: `${SHOP}/member/privacy.html`,
    summary: [
      '수집 목적: 회원 관리, 상품 주문·배송, 결제와 고객 문의 처리',
      '수집 항목: 이름, 아이디, 비밀번호, 휴대전화, 이메일',
      '보유 기간: 탈퇴 시 파기 (관련 법령에 따라 거래 기록은 5년 보관)',
      '동의를 거부할 수 있으나 거부하면 회원가입이 되지 않습니다.',
    ],
  },
];

const initialForm = {
  userId: '',
  password: '',
  passwordCheck: '',
  name: '',
  phone1: '010',
  phone2: '',
  phone3: '',
  email: '',
};

const initialAgree = { terms: false, privacy: false, sms: false, mail: false };

// 입력값 검사 → 항목별 오류 문구
const validate = (form) => {
  const errors = {};
  if (!/^[a-z0-9]{4,16}$/.test(form.userId)) errors.userId = '영문 소문자와 숫자로 4~16자 입력해 주세요.';
  if (!/^[A-Za-z0-9]{6,16}$/.test(form.password)) errors.password = '영문 대소문자와 숫자로 6~16자 입력해 주세요.';
  if (form.password !== form.passwordCheck) errors.passwordCheck = '비밀번호가 일치하지 않습니다.';
  if (!form.name.trim()) errors.name = '이름을 입력해 주세요.';
  if (!/^\d{3,4}$/.test(form.phone2) || !/^\d{4}$/.test(form.phone3)) errors.phone = '휴대전화 번호를 확인해 주세요.';
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = '이메일 주소를 확인해 주세요.';
  return errors;
};

export const Join = () => {
  const navigate = useNavigate();
  const onJoin = useAuthStore((state) => state.onJoin);

  const [form, setForm] = useState(initialForm);
  const [agree, setAgree] = useState(initialAgree);
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [busy, setBusy] = useState(false);

  const allAgreed = Object.values(agree).every(Boolean);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleAgree = (key) => setAgree({ ...agree, [key]: !agree[key] });
  const handleAllAgree = () => {
    const next = !allAgreed;
    setAgree({ terms: next, privacy: next, sms: next, mail: next });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate(form);
    if (!agree.terms || !agree.privacy) nextErrors.agree = '필수 약관에 동의해 주세요.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setBusy(true);
    setSubmitError('');
    try {
      await onJoin(form.name, form.email, form.password);
      navigate('/');
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="member member-wide inner">
      <h2>회원가입</h2>

      <form onSubmit={handleSubmit} noValidate>
        <h3 className="join-title">기본 정보 <span>* 필수 입력</span></h3>
        <div className="join-table">
          <label className="join-row">
            <span className="join-label">아이디 *</span>
            <span className="join-field">
              <input name="userId" value={form.userId} onChange={handleChange} autoComplete="username" />
              <small>{errors.userId ?? '영문 소문자/숫자, 4~16자'}</small>
            </span>
          </label>

          <label className="join-row">
            <span className="join-label">비밀번호 *</span>
            <span className="join-field">
              <span className="pw-box">
                <input
                  name="password"
                  type={showPw ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                />
                <button type="button" onClick={() => setShowPw(!showPw)}>{showPw ? '숨기기' : '표시'}</button>
              </span>
              <small>{errors.password ?? '영문 대소문자/숫자, 6~16자'}</small>
            </span>
          </label>

          <label className="join-row">
            <span className="join-label">비밀번호 확인 *</span>
            <span className="join-field">
              <input
                name="passwordCheck"
                type={showPw ? 'text' : 'password'}
                value={form.passwordCheck}
                onChange={handleChange}
                autoComplete="new-password"
              />
              {errors.passwordCheck && <small>{errors.passwordCheck}</small>}
            </span>
          </label>

          <label className="join-row">
            <span className="join-label">이름 *</span>
            <span className="join-field">
              <input name="name" value={form.name} onChange={handleChange} autoComplete="name" />
              {errors.name && <small>{errors.name}</small>}
            </span>
          </label>

          <div className="join-row">
            <span className="join-label">휴대전화 *</span>
            <span className="join-field">
              <span className="phone-box">
                <select name="phone1" value={form.phone1} onChange={handleChange} aria-label="휴대전화 앞자리">
                  {['010', '011', '016', '017', '018', '019'].map((n) => (
                    <option key={n}>{n}</option>
                  ))}
                </select>
                <span>-</span>
                <input name="phone2" value={form.phone2} onChange={handleChange} inputMode="numeric" maxLength={4} aria-label="휴대전화 가운데자리" />
                <span>-</span>
                <input name="phone3" value={form.phone3} onChange={handleChange} inputMode="numeric" maxLength={4} aria-label="휴대전화 끝자리" />
              </span>
              {errors.phone && <small>{errors.phone}</small>}
            </span>
          </div>

          <label className="join-row">
            <span className="join-label">이메일 *</span>
            <span className="join-field">
              <input name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" />
              <small>{errors.email ?? '로그인 아이디로도 사용됩니다.'}</small>
            </span>
          </label>
        </div>

        <h3 className="join-title">약관 동의</h3>
        <div className="join-agree">
          <label className="agree-all">
            <input type="checkbox" checked={allAgreed} onChange={handleAllAgree} />
            모든 약관에 동의합니다.
          </label>

          {agreements.map((item) => (
            <div key={item.key} className="agree-item">
              <label>
                <input type="checkbox" checked={agree[item.key]} onChange={() => handleAgree(item.key)} />
                {item.label} <em>(필수)</em>
              </label>
              <ul className="agree-box">
                {item.summary.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <a href={item.link} target="_blank" rel="noreferrer">전문 보기</a>
            </div>
          ))}

          <div className="agree-item">
            <p className="agree-sub">쇼핑정보 수신 동의 <em>(선택)</em></p>
            <div className="agree-options">
              <label>
                <input type="checkbox" checked={agree.sms} onChange={() => handleAgree('sms')} />
                SMS 수신 동의
              </label>
              <label>
                <input type="checkbox" checked={agree.mail} onChange={() => handleAgree('mail')} />
                이메일 수신 동의
              </label>
            </div>
            <p className="agree-desc">
              할인쿠폰, 이벤트, 신상품 소식을 받아보실 수 있습니다. 주문·배송 안내는 수신 동의와 관계없이 발송되며, 가입 후에도 언제든 바꿀 수 있습니다.
            </p>
          </div>

          {errors.agree && <p className="form-error" role="alert">{errors.agree}</p>}
        </div>

        {submitError && <p className="form-error" role="alert">{submitError}</p>}
        <button type="submit" className="btn btn-dark btn-block" disabled={busy}>
          {busy ? '가입 중…' : '가입하기'}
        </button>
      </form>

      <p className="member-link">
        이미 회원이신가요? <Link to="/login">로그인</Link>
      </p>
    </main>
  );
};
