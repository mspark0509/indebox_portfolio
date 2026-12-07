import { Link } from 'react-router-dom';

// 서브 페이지 상단 제목 영역
export const PageHead = ({ title, desc, path = [] }) => {
  return (
    <div className="page-head">
      <ol className="breadcrumb">
        <li><Link to="/">홈</Link></li>
        {path.map((item) =>
          item.to ? (
            <li key={item.name}><Link to={item.to}>{item.name}</Link></li>
          ) : (
            <li key={item.name}>{item.name}</li>
          )
        )}
      </ol>
      {title && <h2>{title}</h2>}
      {desc && <p>{desc}</p>}
    </div>
  );
};
