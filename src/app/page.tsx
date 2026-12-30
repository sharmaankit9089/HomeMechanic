import { BrandsSection } from '@/components/sections/BrandsSection';
import { ComparisonSection } from '@/components/sections/ComparisonSection';
import { CoverageMapSection } from '@/components/sections/CoverageMapSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { HybridBannerSection } from '@/components/sections/HybridBannerSection';
import { LiveDispatchSection } from '@/components/sections/LiveDispatchSection';
import { PreFooterCta } from '@/components/sections/PreFooterCta';
import { PriceEstimatorSection } from '@/components/sections/PriceEstimatorSection';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { ServicesGridSection } from '@/components/sections/ServicesGridSection';
import { TrustSealsSection } from '@/components/sections/TrustSealsSection';
import { WhyHomeMechanicSection } from '@/components/sections/WhyHomeMechanicSection';
import { JsonLd } from '@/components/seo/JsonLd';
import { FAQ_ITEMS } from '@/data/faqs';
import { buildFaqJsonLd } from '@/lib/seo';

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildFaqJsonLd(FAQ_ITEMS)} />
      <HeroSection />
      <ServicesGridSection />
      <HybridBannerSection />
      <BrandsSection />
      <TrustSealsSection />
      <WhyHomeMechanicSection />
      <HowItWorksSection />
      <LiveDispatchSection />
      <PriceEstimatorSection />
      <ComparisonSection />
      <CoverageMapSection />
      <ReviewsSection />
      <FaqSection />
      <PreFooterCta />
    </>
  );
}
