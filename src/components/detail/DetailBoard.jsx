import { useState } from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import { useBoardStore } from '../../store/useBoardStore';
import { useToastStore } from '../../store/useToastStore';
import { useRequireLogin } from '../../hooks/useRequireLogin';
import { reviews as shopReviews } from '../../data/curation';

// 이름 가운데를 가린다: 인디박스 → 인**스
const maskName = (name = '') =>
  name.length <= 1 ? name : name[0] + '*'.repeat(Math.max(1, name.length - 2)) + (name.length > 2 ? name.at(-1) : '');

// ---------- 고객후기 ----------
export const ReviewBoard = ({ productId }) => {
  const user = useAuthStore((state) => state.user);
  const allReviews = useBoardStore((state) => state.reviews);
  const onAddReview = useBoardStore((state) => state.onAddReview);
  const onShowToast = useToastStore((state) => state.onShowToast);
  const requireLogin = useRequireLogin();

  const [writing, setWriting] = useState(false);
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');

  // 이 사이트에서 쓴 후기 + 공식몰 네이버페이 구매평
  const reviews = [
    ...allReviews.filter((r) => r.productId === productId),
    ...shopReviews
      .filter((r) => r.productNo === productId)
      .map((r, i) => ({ id: `shop-${i}`, rating: r.rating, text: r.text, author: '네****', date: r.date, fromShop: true })),
  ];
  const average = reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddReview({ productId, rating, text: text.trim(), author: maskName(user.name) });
    setText('');
    setRating(5);
    setWriting(false);
    onShowToast('후기를 등록했습니다.');
  };

  return (
    <div className="board">
      <div className="board-head">
        <p className="board-score">
          <span>★</span>
          <strong>{average ? average.toFixed(1) : '0.0'}</strong>
          <em>후기 {reviews.length}개</em>
        </p>
        <button className="btn btn-line" onClick={() => requireLogin(() => setWriting(!writing))}>
          {writing ? '작성 취소' : '후기 작성'}
        </button>
      </div>

      {writing && (
        <form className="board-form" onSubmit={handleSubmit}>
          <div className="rating-select" role="radiogroup" aria-label="별점">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                type="button"
                key={n}
                role="radio"
                aria-checked={rating === n}
                className={n <= rating ? 'is-on' : ''}
                onClick={() => setRating(n)}
                aria-label={`${n}점`}
              >
                ★
              </button>
            ))}
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={4}
            placeholder="상품을 받아 보신 느낌을 남겨 주세요. (10자 이상)"
            minLength={10}
            required
          />
          <button type="submit" className="btn btn-dark">등록</button>
        </form>
      )}

      {reviews.length ? (
        <ul className="board-list">
          {reviews.map((r) => (
            <li key={r.id}>
              <p className="board-stars">{'★'.repeat(r.rating)}<span>{'★'.repeat(5 - r.rating)}</span></p>
              <p>{r.text}</p>
              <span className="board-meta">
                {r.author} · {r.date}
                {r.fromShop && ' · 네이버페이 구매평'}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="board-empty">아직 등록된 후기가 없습니다. 첫 후기를 남겨 주세요.</p>
      )}
    </div>
  );
};

// ---------- 상품문의 ----------
const qnaTypes = ['상품 문의', '배송 문의', '교환·반품 문의', '기타'];

export const QnaBoard = ({ productId }) => {
  const user = useAuthStore((state) => state.user);
  const allQnas = useBoardStore((state) => state.qnas);
  const onAddQna = useBoardStore((state) => state.onAddQna);
  const onShowToast = useToastStore((state) => state.onShowToast);
  const requireLogin = useRequireLogin();

  const [writing, setWriting] = useState(false);
  const [openId, setOpenId] = useState(null);
  const [form, setForm] = useState({ type: qnaTypes[0], title: '', content: '', secret: false });

  const qnas = allQnas.filter((q) => q.productId === productId);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddQna({ ...form, productId, author: maskName(user.name), authorId: user.uid });
    setForm({ type: qnaTypes[0], title: '', content: '', secret: false });
    setWriting(false);
    onShowToast('문의를 등록했습니다.');
  };

  return (
    <div className="board">
      <div className="board-head">
        <p className="board-desc">상품, 배송, 교환·반품에 대해 궁금한 점을 남겨 주세요.</p>
        <button className="btn btn-line" onClick={() => requireLogin(() => setWriting(!writing))}>
          {writing ? '작성 취소' : '문의하기'}
        </button>
      </div>

      {writing && (
        <form className="board-form" onSubmit={handleSubmit}>
          <div className="board-form-row">
            <select name="type" value={form.type} onChange={handleChange} aria-label="문의 종류">
              {qnaTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <input name="title" value={form.title} onChange={handleChange} placeholder="제목" required />
          </div>
          <textarea name="content" value={form.content} onChange={handleChange} rows={4} placeholder="문의 내용" required />
          <label className="check">
            <input type="checkbox" name="secret" checked={form.secret} onChange={handleChange} />
            비밀글로 문의하기
          </label>
          <button type="submit" className="btn btn-dark">등록</button>
        </form>
      )}

      {qnas.length ? (
        <ul className="qna-list">
          {qnas.map((q) => {
            // 비밀글은 작성자만 내용을 볼 수 있다
            const canRead = !q.secret || q.authorId === user?.uid;
            return (
              <li key={q.id}>
                <button onClick={() => canRead && setOpenId(openId === q.id ? null : q.id)} aria-expanded={openId === q.id}>
                  <span className="qna-status">답변대기</span>
                  <span className="qna-type">{q.type}</span>
                  <strong>
                    {q.secret && <em className="qna-secret">비밀글</em>}
                    {canRead ? q.title : '작성자만 볼 수 있는 문의입니다.'}
                  </strong>
                  <span className="board-meta">{q.author} · {q.date}</span>
                </button>
                {openId === q.id && <p className="qna-content">{q.content}</p>}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="board-empty">등록된 문의가 없습니다.</p>
      )}
    </div>
  );
};
