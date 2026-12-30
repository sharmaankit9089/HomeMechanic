import Link from 'next/link';
import { PartnerInquiryForm } from '@/components/sections/PartnerInquiryForm';
import { PreFooterCta } from '@/components/sections/PreFooterCta';
import { TrustSealsSection } from '@/components/sections/TrustSealsSection';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Our Partners — Fleet, RWA & OEM Collaborations',
  description:
    'Partner with DriveMechanic for corporate car fleets, gated residential communities (RWAs), OEM spare supplies, and certified hybrid workshops across Delhi NCR.',
  path: '/partnership',
  keywords: ['DriveMechanic partners', 'corporate fleet car service Delhi NCR', 'RWA doorstep car wash'],
});

const PARTNER_PROGRAMS = [
  {
    title: 'Corporate Fleet Care',
    desc: 'Scheduled preventive maintenance, consolidated GST invoicing, and zero vehicle downtime for executive & commercial fleets.',
  },
  {
    title: 'Gated Societies & RWAs',
    desc: 'Dedicated weekend service camps, eco-friendly low-water car wash bays, and resident-exclusive rates.',
  },
  {
    title: 'OEM & OES Spare Brands',
    desc: 'Direct VIN-matched sourcing partnerships for oils, brakes, filters, tyres, and batteries with full warranty coverage.',
  },
  {
    title: 'Certified Workshop Network',
    desc: 'Co-branded hybrid service bays equipped for major denting, paint booths, and luxury German vehicle overhauls.',
  },
] as const;

export default function PartnershipPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Our Partners', path: '/partnership' },
        ])}
      />

      <section className="page-hero">
        <div className="container">
          <ol className="breadcrumbs" aria-label="Breadcrumb">
            <li><Link href="/">Home</Link></li>
            <li aria-hidden="true">›</li>
            <li aria-current="page">Our Partners</li>
          </ol>
          <p className="eyebrow eyebrow-sun">PARTNERSHIPS &amp; FLEETS</p>
          <h1 className="page-hero-title">
            Partner with a team built for <em>uptime &amp; trust.</em>
          </h1>
          <p className="page-hero-desc">
            We team up with corporate fleet managers, residential societies, authentic spare-part
            brands, and quality-first workshops across Delhi NCR.
          </p>
        </div>
      </section>

      <TrustSealsSection />

      <section className="section section-lavender">
        <div className="container">
          <div className="pillars-grid">
            {PARTNER_PROGRAMS.map((item) => (
              <article key={item.title} className="pillar-card">
                <h2>{item.title}</h2>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>

          <div className="partner-form-wrap">
            <PartnerInquiryForm />
          </div>
        </div>
      </section>

      <PreFooterCta />
    </>
  );
}
