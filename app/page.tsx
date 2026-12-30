import { ScrollSceneController } from '@/components/animations/ScrollSceneController';
import { HeroSection } from '@/components/sections/HeroSection';
import { IntroSection } from '@/components/sections/IntroSection';
import { StorySection } from '@/components/sections/StorySection';
import { PhilosophySection } from '@/components/sections/PhilosophySection';
import { CraftsmanshipSection } from '@/components/sections/CraftsmanshipSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { BeanMotionSection } from '@/components/sections/BeanMotionSection';
import { FeaturedCoffeeSection } from '@/components/sections/FeaturedCoffeeSection';
import { CoffeeMenuSection } from '@/components/sections/CoffeeMenuSection';
import { SignatureFeatureSection } from '@/components/sections/SignatureFeatureSection';
import { BrandMomentSection } from '@/components/sections/BrandMomentSection';
import { GallerySection } from '@/components/sections/GallerySection';
import { SocialGallerySection } from '@/components/sections/SocialGallerySection';
import { ReservationSection } from '@/components/sections/ReservationSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { LocationSection } from '@/components/sections/LocationSection';
import { SocialLinksSection } from '@/components/sections/SocialLinksSection';

export default function Home() {
  return (
    <>
      <ScrollSceneController />
      <HeroSection />
      <IntroSection />
      <StorySection />
      <PhilosophySection />
      <CraftsmanshipSection />
      <ExperienceSection />
      <BeanMotionSection />
      <FeaturedCoffeeSection />
      <CoffeeMenuSection />
      <SignatureFeatureSection />
      <BrandMomentSection />
      <GallerySection />
      <SocialGallerySection />
      <ReservationSection />
      <ContactSection />
      <LocationSection />
      <SocialLinksSection />
    </>
  );
}
