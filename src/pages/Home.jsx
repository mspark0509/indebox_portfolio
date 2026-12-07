import { Reveal } from '../components/Reveal';
import { HeroSection } from '../components/home/HeroSection';
import { CategorySection } from '../components/home/CategorySection';
import { NewArrivals } from '../components/home/NewArrivals';
import { SeriesSection } from '../components/home/SeriesSection';
import { BestSection } from '../components/home/BestSection';
import { BestItems } from '../components/home/BestItems';
import { CustomTableSection } from '../components/home/CustomTableSection';
import { BusinessSection } from '../components/home/BusinessSection';
import { ReviewSection } from '../components/home/ReviewSection';
import { ServiceSection } from '../components/home/ServiceSection';

export const Home = () => {
  return (
    <main className="home">
      <HeroSection />

      {/* 배너 아래 섹션은 스크롤하면 아래에서 올라오며 나타난다 */}
      <Reveal><CategorySection /></Reveal>
      <Reveal><NewArrivals /></Reveal>
      <Reveal><SeriesSection /></Reveal>
      <Reveal><BestSection /></Reveal>
      <Reveal><BestItems /></Reveal>
      <Reveal><CustomTableSection /></Reveal>
      <Reveal><BusinessSection /></Reveal>
      <Reveal><ReviewSection /></Reveal>
      <Reveal><ServiceSection /></Reveal>
    </main>
  );
};
