import { Link } from 'react-router-dom';
import { categories } from '../data/categories';

// 사업자 정보: 인디박스 공식몰 하단 기준
const company = [
  ['상호', '인디박스'],
  ['대표', '김우중'],
  ['사업자등록번호', '273-01-00167'],
  ['통신판매업신고', '2025-용인기흥-0453'],
  ['주소', '16898 경기 용인시 기흥구 보정로 115 우영프라자 505-15'],
  ['이메일', 'indebox@naver.com'],
];

const SHOP = 'https://www.indebox.co.kr';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="inner footer-top">
        <div className="footer-cs">
          <strong className="footer-logo">INDEBOX</strong>
          <p className="footer-tel">031-341-9111</p>
          <dl>
            <dt>평일</dt>
            <dd>10:00 – 18:00</dd>
            <dt>점심</dt>
            <dd>12:00 – 13:00</dd>
            <dt>휴무</dt>
            <dd>토 · 일 · 공휴일</dd>
          </dl>
        </div>

        <nav className="footer-menu">
          <div>
            <h3>쇼핑</h3>
            <ul className="col-2">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link to={`/category/${cat.slug}`}>{cat.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>고객센터</h3>
            <ul>
              <li><Link to="/support/faq">자주 묻는 질문</Link></li>
              <li><Link to="/support/delivery">배송 안내</Link></li>
              <li><Link to="/support/returns">교환·반품</Link></li>
              <li><Link to="/support/as">A/S 접수</Link></li>
              <li><Link to="/support/inquiry">견적·1:1 문의</Link></li>
            </ul>
          </div>
          <div>
            <h3>인디박스</h3>
            <ul>
              <li><Link to="/brand">브랜드 소개</Link></li>
              <li><Link to="/brand/business">상업공간 납품</Link></li>
              <li><Link to="/brand/custom">테이블 주문제작</Link></li>
              <li><a href="https://blog.naver.com/indebox" target="_blank" rel="noreferrer">블로그</a></li>
              <li><a href="https://www.instagram.com/indebox.co.kr/" target="_blank" rel="noreferrer">인스타그램</a></li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="inner footer-bottom">
        <ul className="footer-policy">
          <li><a href={`${SHOP}/member/mall_agreement.html`} target="_blank" rel="noreferrer">이용약관</a></li>
          <li><a href={`${SHOP}/member/privacy.html`} target="_blank" rel="noreferrer"><strong>개인정보처리방침</strong></a></li>
          <li><a href={`${SHOP}/shopinfo/guide.html`} target="_blank" rel="noreferrer">이용안내</a></li>
        </ul>

        <dl className="footer-company">
          {company.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <p className="footer-copy">
          © INDEBOX. 이 사이트는 리뉴얼 시안으로 실제 결제가 이루어지지 않습니다.
        </p>
      </div>
    </footer>
  );
};
