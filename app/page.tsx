import dynamic from 'next/dynamic';
import { ScrollSceneController } from '@/components/animations/ScrollSceneController';
import { HeroSection } from '@/components/sections/HeroSection';
import { IntroSection } from '@/components/sections/IntroSection';
import { StorySection } from '@/components/sections/StorySection';

// Dynamically code-split below-the-fold sections while keeping SSR HTML & SEO intact
const PhilosophySection = dynamic(() =>
  import('@/components/sections/PhilosophySection').then(
    (m) => m.PhilosophySection
  )
);
const CraftsmanshipSection = dynamic(() =>
  import('@/components/sections/CraftsmanshipSection').then(
    (m) => m.CraftsmanshipSection
  )
);
const ExperienceSection = dynamic(() =>
  import('@/components/sections/ExperienceSection').then(
    (m) => m.ExperienceSection
  )
);
const BeanMotionSection = dynamic(() =>
  import('@/components/sections/BeanMotionSection').then(
    (m) => m.BeanMotionSection
  )
);
const FeaturedCoffeeSection = dynamic(() =>
  import('@/components/sections/FeaturedCoffeeSection').then(
    (m) => m.FeaturedCoffeeSection
  )
);
const CoffeeMenuSection = dynamic(() =>
  import('@/components/sections/CoffeeMenuSection').then(
    (m) => m.CoffeeMenuSection
  )
);
const SignatureFeatureSection = dynamic(() =>
  import('@/components/sections/SignatureFeatureSection').then(
    (m) => m.SignatureFeatureSection
  )
);
const BrandMomentSection = dynamic(() =>
  import('@/components/sections/BrandMomentSection').then(
    (m) => m.BrandMomentSection
  )
);
const GallerySection = dynamic(() =>
  import('@/components/sections/GallerySection').then(
    (m) => m.GallerySection
  )
);
const SocialGallerySection = dynamic(() =>
  import('@/components/sections/SocialGallerySection').then(
    (m) => m.SocialGallerySection
  )
);
const ReservationSection = dynamic(() =>
  import('@/components/sections/ReservationSection').then(
    (m) => m.ReservationSection
  )
);
const ContactSection = dynamic(() =>
  import('@/components/sections/ContactSection').then(
    (m) => m.ContactSection
  )
);
const LocationSection = dynamic(() =>
  import('@/components/sections/LocationSection').then(
    (m) => m.LocationSection
  )
);
const SocialLinksSection = dynamic(() =>
  import('@/components/sections/SocialLinksSection').then(
    (m) => m.SocialLinksSection
  )
);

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
