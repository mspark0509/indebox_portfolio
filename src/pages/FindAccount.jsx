import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { DEMO_ACCOUNT } from '../store/useAuthStore';

// 아이디 찾기 / 비밀번호 찾기
// 시안이라 체험용 계정 정보로만 결과를 보여준다
export const FindAccount = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get('tab') === 'password' ? 'password' : 'id';

  const [form, setForm] = useState({ name: '', email: '' });
  const [result, setResult] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const changeTab = (next) => {
    setSearchParams(next === 'password' ? { tab: 'password' } : {});
    setForm({ name: '', email: '' });
    setResult(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const matched = form.name.trim() === DEMO_ACCOUNT.name && form.email.trim() === DEMO_ACCOUNT.email;

    if (!matched) {
      setResult({ ok: false, text: '입력하신 정보와 일치하는 회원이 없습니다.' });
    } else if (tab === 'id') {
      setResult({ ok: true, text: `가입하신 아이디(이메일)는 ${DEMO_ACCOUNT.email} 입니다.` });
    } else {
      setResult({ ok: true, text: `${DEMO_ACCOUNT.email}로 임시 비밀번호를 보냈습니다. (시안 안내 문구)` });
    }
  };

  return (
    <main className="member inner">
      <h2>{tab === 'id' ? '아이디 찾기' : '비밀번호 찾기'}</h2>

      <div className="member-tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'id'} onClick={() => changeTab('id')}>아이디 찾기</button>
        <button role="tab" aria-selected={tab === 'password'} onClick={() => changeTab('password')}>비밀번호 찾기</button>
      </div>

      <p className="demo-note">
        체험용 계정은 이름 <strong>{DEMO_ACCOUNT.name}</strong>, 이메일 <strong>{DEMO_ACCOUNT.email}</strong> 입니다.
      </p>

      <form onSubmit={handleSubmit}>
        <label>
          이름
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>
          가입한 이메일
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>
        {result && (
          <p className={result.ok ? 'form-success' : 'form-error'} role="alert">{result.text}</p>
        )}
        <button type="submit" className="btn btn-dark btn-block">
          {tab === 'id' ? '아이디 찾기' : '임시 비밀번호 받기'}
        </button>
      </form>

      <p className="member-link">
        <Link to="/login">로그인으로 돌아가기</Link>
      </p>
    </main>
  );
};
