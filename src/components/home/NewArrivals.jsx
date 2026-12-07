import { useEffect, useRef, useState } from 'react';
import { useProductStore } from '../../store/useProductStore';
import { getByCategory } from '../../utils/product';
import { SectionTitle } from '../SectionTitle';
import { ProductCard } from '../ProductCard';
import { ChevronIcon } from '../Icons';

const INTERVAL = 3500;
const SPEED = 600; // 이동 시간(ms), CSS transition과 같게

// 무한 루프 슬라이드
// 상품 목록을 두 번 이어 붙이고, 원본 끝까지 가면 애니메이션 없이 같은 위치(복제본 시작)로 되돌린다
export const NewArrivals = () => {
  const products = useProductStore((state) => state.products);
  const items = getByCategory(products, 'new').slice(0, 10);
  const count = items.length;

  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const pausedRef = useRef(false);
  const movingRef = useRef(false);

  const move = (dir) => {
    if (movingRef.current || !count) return;
    movingRef.current = true;

    if (dir < 0 && index === 0) {
      // 처음에서 이전으로: 복제본 같은 위치로 순간 이동 후 한 칸 이동
      setAnimate(false);
      setIndex(count);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          setAnimate(true);
          setIndex(count - 1);
        })
      );
    } else {
      setAnimate(true);
      setIndex((i) => i + dir);
    }
    setTimeout(() => (movingRef.current = false), SPEED);
  };

  // 복제본 시작 위치에 도착하면 원본 시작 위치로 몰래 되돌린다
  useEffect(() => {
    if (index < count || !count) return;
    const timer = setTimeout(() => {
      setAnimate(false);
      setIndex(index - count);
    }, SPEED);
    return () => clearTimeout(timer);
  }, [index, count]);

  // 자동 재생 (마우스를 올리면 멈춤)
  const moveRef = useRef(move);
  useEffect(() => {
    moveRef.current = move;
  });
  useEffect(() => {
    const timer = setInterval(() => {
      if (!pausedRef.current && !document.hidden) moveRef.current(1);
    }, INTERVAL);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="home-section inner"
      onMouseEnter={() => (pausedRef.current = true)}
      onMouseLeave={() => (pausedRef.current = false)}
    >
      <SectionTitle title="새로 들어온 상품" subTitle="최근 공식몰에 등록된 순서입니다." moreLink="/category/new" />

      <div className="loop-slider">
        <ul
          className="loop-track"
          style={{ '--index': index, transition: animate ? undefined : 'none' }}
        >
          {[...items, ...items].map((p, i) => (
            <ProductCard key={`${p.id}-${i}`} product={p} />
          ))}
        </ul>
      </div>

      <div className="slider-btns">
        <button onClick={() => move(-1)} aria-label="이전 상품">
          <ChevronIcon dir="left" />
        </button>
        <button onClick={() => move(1)} aria-label="다음 상품">
          <ChevronIcon />
        </button>
      </div>
    </section>
  );
};
