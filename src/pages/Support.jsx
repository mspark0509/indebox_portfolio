import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PageHead } from '../components/PageHead';

const tabs = [
  { key: 'faq', name: '자주 묻는 질문' },
  { key: 'delivery', name: '배송 안내' },
  { key: 'returns', name: '교환·반품' },
  { key: 'as', name: 'A/S 접수' },
  { key: 'inquiry', name: '견적·1:1 문의' },
];

const faqs = [
  {
    q: '배송비는 얼마인가요?',
    a: '상품 크기와 배송 방식(택배/화물)에 따라 다릅니다. 화물 배송 상품은 지역에 따라 착불 운임이 생길 수 있으니 주문 전 상품 상세의 배송 정보를 확인해 주세요.',
  },
  {
    q: '주문하면 언제 받을 수 있나요?',
    a: '재고 상품과 주문제작 상품의 출고 일정이 다릅니다. 상품별 예상 출고일은 공식몰 상세페이지의 배송 정보를 확인해 주세요.',
  },
  {
    q: '홈바의자 높이를 잘라 주실 수 있나요?',
    a: "상품명에 '절삭가능'이 표시된 상품은 다리 길이를 잘라서 보내 드립니다. 원하는 높이를 주문 메모에 적어 주세요. 절삭한 상품은 단순 변심 반품이 어렵습니다.",
  },
  {
    q: '카페 테이블을 원하는 사이즈로 만들 수 있나요?',
    a: "'주문제작' 상품은 상판 소재와 사이즈를 정해 제작합니다. 수량이 많거나 특수 사이즈라면 견적 문의를 남겨 주세요.",
  },
  {
    q: '교환이나 반품은 어떻게 하나요?',
    a: '상품을 받은 날로부터 7일 안에 신청할 수 있습니다. 사용 흔적이 있거나 주문제작·절삭 상품은 단순 변심으로 인한 교환·반품이 제한됩니다.',
  },
];

const InquiryForm = () => {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="support-done">
        <p>문의 내용을 확인했습니다. 시안 페이지라 실제로 접수되지는 않습니다.</p>
        <button className="btn btn-line" onClick={() => setSent(false)}>다시 작성</button>
      </div>
    );
  }

  return (
    <form className="support-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <label>
        문의 종류
        <select name="type" defaultValue="quote">
          <option value="quote">상업공간 견적</option>
          <option value="custom">주문제작</option>
          <option value="order">주문·배송</option>
          <option value="etc">기타</option>
        </select>
      </label>
      <label>
        이름 / 업체명
        <input name="name" required />
      </label>
      <label>
        연락처 또는 이메일
        <input name="contact" required />
      </label>
      <label>
        문의 내용
        <textarea name="message" rows={6} placeholder="필요한 품목, 수량, 공간 크기 등을 적어 주세요." required />
      </label>
      <button type="submit" className="btn btn-dark">문의 남기기</button>
    </form>
  );
};

export const Support = () => {
  const { tab = 'faq' } = useParams();
  const [openIndex, setOpenIndex] = useState(0);
  const current = tabs.find((t) => t.key === tab) ?? tabs[0];

  return (
    <main className="sub-page inner">
      <PageHead title="고객센터" path={[{ name: '고객센터' }]} />

      <div className="support-layout">
        <nav className="support-nav">
          {tabs.map((t) => (
            <Link key={t.key} to={`/support/${t.key}`} className={t.key === current.key ? 'is-active' : ''}>
              {t.name}
            </Link>
          ))}
        </nav>

        <section className="support-content">
          <h3>{current.name}</h3>

          {current.key === 'faq' && (
            <ul className="faq-list">
              {faqs.map((item, i) => (
                <li key={item.q} className={openIndex === i ? 'is-open' : ''}>
                  <button onClick={() => setOpenIndex(openIndex === i ? -1 : i)} aria-expanded={openIndex === i}>
                    {item.q}
                  </button>
                  {openIndex === i && <p>{item.a}</p>}
                </li>
              ))}
            </ul>
          )}

          {current.key === 'delivery' && (
            <div className="support-text">
              <p>부피가 작은 상품은 택배로, 소파·식탁처럼 큰 상품은 화물로 보내 드립니다. 화물 배송은 받으실 날짜를 미리 조율합니다.</p>
              <p>제주·도서산간 지역과 엘리베이터가 없는 건물은 추가 운임이 생길 수 있습니다. 주문 메모에 건물 정보를 남겨 주시면 미리 안내해 드립니다.</p>
            </div>
          )}

          {current.key === 'returns' && (
            <div className="support-text">
              <p>상품을 받은 날로부터 7일 안에 교환·반품을 신청할 수 있습니다. 단순 변심일 때 왕복 배송비는 고객 부담입니다.</p>
              <p>상품 불량이나 주문과 다른 상품이 온 경우에는 배송비 없이 교환해 드립니다. 받으신 상태 그대로 사진을 찍어 보내 주세요.</p>
              <p>주문제작 상품, 다리를 절삭한 홈바의자, 조립 후 사용한 상품은 교환·반품이 어렵습니다.</p>
            </div>
          )}

          {current.key === 'as' && (
            <div className="support-text">
              <ol className="as-steps">
                <li>주문번호와 상품명을 확인합니다.</li>
                <li>문제가 있는 부위를 사진으로 찍습니다.</li>
                <li>견적·1:1 문의에 사진과 증상을 남깁니다.</li>
                <li>확인 후 수리, 부품 발송, 교환 중 방법을 안내해 드립니다.</li>
              </ol>
            </div>
          )}

          {current.key === 'inquiry' && <InquiryForm />}
        </section>
      </div>
    </main>
  );
};
