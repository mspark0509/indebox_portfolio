import { Link } from 'react-router-dom';

export const SectionTitle = ({ title, subTitle, moreLink, moreText = '전체보기' }) => {
  return (
    <div className="section-title">
      <div>
        <h2>{title}</h2>
        {subTitle && <p>{subTitle}</p>}
      </div>
      {moreLink && (
        <Link to={moreLink} className="link-more">
          {moreText}
        </Link>
      )}
    </div>
  );
};
