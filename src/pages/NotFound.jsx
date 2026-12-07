import { Link } from 'react-router-dom';

export const NotFound = () => {
  return (
    <main className="sub-page inner">
      <div className="empty-box">
        <h2>페이지를 찾을 수 없습니다</h2>
        <p>주소가 바뀌었거나 삭제된 페이지입니다.</p>
        <Link to="/" className="btn btn-dark">홈으로</Link>
      </div>
    </main>
  );
};
