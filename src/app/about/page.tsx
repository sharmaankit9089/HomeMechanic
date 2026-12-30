import Link from 'next/link';
import { BrandsSection } from '@/components/sections/BrandsSection';
import { PreFooterCta } from '@/components/sections/PreFooterCta';
import { StatsPromiseSection } from '@/components/sections/StatsPromiseSection';
import { TrustSealsSection } from '@/components/sections/TrustSealsSection';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/data/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'About HomeMechanic — India’s Hybrid Car Service Platform',
  description:
    'Learn how HomeMechanic (Unibox Motor Tech Pvt. Ltd.) combines tech-enabled doorstep mobile workshop vans with our Sector 61 Gurugram luxury automotive facility.',
  path: '/about',
});

const PILLARS = [
  {
    title: 'Verified & Luxury-Trained Technicians',
    desc: 'Every technician passes a 4-step background and technical verification, with dedicated certification for BMW, Mercedes-Benz, Audi, Porsche, and everyday Indian cars.',
  },
  {
    title: '100% Genuine OEM/OES Spares',
    desc: 'Parts are prepared per VIN prior to dispatch — sourcing Bosch, Exide, Amaron, Castrol, and Mobil with full manufacturer warranty.',
  },
  {
    title: 'Upfront Digital Estimates',
    desc: 'Every vehicle receives a photo-backed digital inspection report before any replacement begins. You approve every rupee — zero surprise bills.',
  },
  {
    title: 'Eco-Friendly & Water-Saving Care',
    desc: 'Low-water detailing and responsible oil/battery recycling have helped our Delhi NCR customers save over 18,000 litres of water.',
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ])}
      />

      <section className="page-hero">
        <div className="container">
          <ol className="breadcrumbs" aria-label="Breadcrumb">
            <li><Link href="/">Home</Link></li>
            <li aria-hidden="true">›</li>
            <li aria-current="page">About Us</li>
          </ol>
          <p className="eyebrow eyebrow-sun">{SITE_CONFIG.legalName}</p>
          <h1 className="page-hero-title">
            Built for owners who value <em>time &amp; craft.</em>
          </h1>
          <p className="page-hero-desc">
            Backed by more than two decades of real workshop experience, we pair cleanly stocked
            mobile vans with our full-scale paint booth and lift bays in Sector 61, Gurugram.
          </p>
        </div>
      </section>

      <StatsPromiseSection />
      <TrustSealsSection />

      <section className="section">
        <div className="container">
          <div className="section-head-center">
            <p className="eyebrow">OUR STANDARDS</p>
            <h2 className="section-title">
              Built on trust, tools &amp; <span>transparency.</span>
            </h2>
          </div>
          <div className="pillars-grid">
            {PILLARS.map((pillar) => (
              <article key={pillar.title} className="pillar-card">
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <BrandsSection />
      <PreFooterCta />
    </>
  );
}
