import Link from 'next/link';
import { PreFooterCta } from '@/components/sections/PreFooterCta';
import { TrustSealsSection } from '@/components/sections/TrustSealsSection';
import { JsonLd } from '@/components/seo/JsonLd';
import { BookTrigger } from '@/components/ui/ActionTriggers';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'How We Work — 6-Step Doorstep Car Service Process',
  description:
    'Discover DriveMechanic’s 6-step VIN-based doorstep car service workflow and 4 quality, hygiene & eco-friendly safety pillars across Delhi NCR.',
  path: '/how-it-works',
  keywords: ['how DriveMechanic works', 'doorstep car service process', '90 minute car service Delhi NCR'],
});

const SIX_STEPS = [
  { num: '01', title: 'Book Your Service', desc: 'Choose doorstep mobile van or Legacy Workshop bay and pick your preferred slot online or on call.', bg: 'pastel-lilac' },
  { num: '02', title: 'Parts & Tools Prepared (per VIN)', desc: 'OEM/OES spares, filters, synthetic oils & diagnostic kits are matched strictly to your vehicle’s VIN.', bg: 'pastel-sky' },
  { num: '03', title: 'Service Van Dispatched', desc: 'Our equipped mobile workshop van departs for your home or office parking with live WhatsApp updates.', bg: 'pastel-peach' },
  { num: '04', title: 'On-Spot Inspection', desc: 'Technician performs a 40-point inspection & OBD2 scan with photos and upfront cost approval before work.', bg: 'pastel-sage' },
  { num: '05', title: '90-Minute Premium Service', desc: 'Clean, sanitised, dealership-grade maintenance performed right at your driveway with protective covers.', bg: 'pastel-mint' },
  { num: '06', title: 'Digital Job Card & Billing', desc: 'Receive your GST invoice, photo report, and service warranty — pay only once you test and approve.', bg: 'pastel-apricot' },
] as const;

const QUALITY_PILLARS = [
  {
    title: 'Technicians & Expertise',
    desc: 'Luxury-brand trained and background-verified technicians experienced across BMW, Mercedes-Benz, Audi, Porsche, and everyday Indian cars.',
  },
  {
    title: 'Genuine Parts & Advanced Tools',
    desc: 'OEM/OES parts prepared per VIN from Bosch, Castrol, Mobil, Exide & Amaron, paired with dealership-grade OBD2 diagnostic tools.',
  },
  {
    title: 'Hygiene, Safety & Care',
    desc: 'Sanitised tools, protective seat/fender covers, and clean spill-free mats ensure zero mess in your home or apartment parking.',
  },
  {
    title: 'Eco-Friendly Standards & Water Saving',
    desc: 'Low-water premium car wash saving up to 90% water — over 18,000+ litres saved across Delhi NCR — with responsible oil disposal.',
  },
] as const;

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'How We Work', path: '/how-it-works' },
        ])}
      />

      <section className="page-hero">
        <div className="container">
          <ol className="breadcrumbs" aria-label="Breadcrumb">
            <li><Link href="/">Home</Link></li>
            <li aria-hidden="true">›</li>
            <li aria-current="page">How We Work</li>
          </ol>
          <p className="eyebrow eyebrow-sun">6-STEP HYBRID PROCESS</p>
          <h1 className="page-hero-title">
            Six thoughtful steps, <em>zero garage guesswork.</em>
          </h1>
          <p className="page-hero-desc">
            Every booking follows the same disciplined flow — from chassis-matched parts packing to
            your signed digital health report.
          </p>
          <BookTrigger prefill={{ service: 'Car Service', mode: 'doorstep' }} className="btn btn-sun btn-lg">
            Book Doorstep Service →
          </BookTrigger>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ol className="six-steps-grid">
            {SIX_STEPS.map((step) => (
              <li key={step.num} className={`pillar-card ${step.bg}`}>
                <span className="step-num-inline">{step.num}</span>
                <h2>{step.title}</h2>
                <p>{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-lavender">
        <div className="container">
          <div className="section-head-center">
            <p className="eyebrow">QUALITY, SAFETY &amp; RELIABILITY</p>
            <h2 className="section-title">
              4 pillars behind <span>every service.</span>
            </h2>
          </div>
          <div className="pillars-grid">
            {QUALITY_PILLARS.map((pillar) => (
              <article key={pillar.title} className="pillar-card">
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TrustSealsSection />
      <PreFooterCta />
    </>
  );
}
