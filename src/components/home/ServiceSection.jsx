import { Link } from 'react-router-dom';

const services = [
  {
    title: '테이블 주문제작',
    text: 'LPM·HPM 상판 소재와 사이즈를 골라 공간에 맞는 크기로 제작합니다.',
    link: '/brand/custom',
    linkText: '주문제작 안내',
  },
  {
    title: '상업공간 대량 구매',
    text: '카페, 사무실, 병원, 상담실에 들어갈 가구를 수량에 맞춰 견적 내 드립니다.',
    link: '/brand/business',
    linkText: '납품 사례',
  },
  {
    title: '배송 안내',
    text: '상품 크기에 따라 택배 또는 화물로 보내 드립니다. 상품마다 일정이 다릅니다.',
    link: '/support/delivery',
    linkText: '배송 안내',
  },
  {
    title: 'A/S 접수',
    text: '문제 부위 사진과 주문 정보를 보내 주시면 확인 후 연락드립니다.',
    link: '/support/as',
    linkText: 'A/S 안내',
  },
];

export const ServiceSection = () => {
  return (
    <section className="home-service">
      <ul className="inner">
        {services.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <Link to={item.link}>{item.linkText}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
