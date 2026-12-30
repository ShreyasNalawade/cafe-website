import { HeroSection } from '@/components/sections/HeroSection';
import { IntroSection } from '@/components/sections/IntroSection';
import { StorySection } from '@/components/sections/StorySection';
import { FeaturedCoffeeSection } from '@/components/sections/FeaturedCoffeeSection';
import { BeanMotionSection } from '@/components/sections/BeanMotionSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { GallerySection } from '@/components/sections/GallerySection';
import { ReservationSection } from '@/components/sections/ReservationSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <StorySection />
      <FeaturedCoffeeSection />
      <BeanMotionSection />
      <ExperienceSection />
      <GallerySection />
      <ReservationSection />
    </>
  );
}
