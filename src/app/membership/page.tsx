import Link from 'next/link';
import { FaqSection } from '@/components/sections/FaqSection';
import { MembershipSection } from '@/components/sections/MembershipSection';
import { PreFooterCta } from '@/components/sections/PreFooterCta';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/data/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Care+ Annual Car Membership — Request Quote',
  description:
    'Unlimited 24×7 roadside assistance, member discounts on repairs, 1 free 40-point annual inspection, and priority dispatch. Request a custom annual plan quote.',
  path: '/membership',
  keywords: ['car care membership India', 'roadside assistance annual plan Delhi NCR', 'DriveMechanic Care+'],
});

const BENEFITS = [
  { title: 'Unlimited Roadside Rescue', desc: 'Call our mobile vans 24×7 across Delhi NCR for breakdowns and urgent assistance.' },
  { title: 'Member Savings on Repairs', desc: 'Preferential member rates on labour and genuine OEM/OES replacement spares all year.' },
  { title: 'Free 40-Point Annual Check', desc: 'Comprehensive doorstep OBD2 scan, battery, brake & fluid digital inspection report.' },
  { title: 'Priority Dispatch', desc: 'Dedicated peak-hour slots and tracked WhatsApp updates from dispatch to billing.' },
] as const;

export default function MembershipPage() {
  const offerSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'DriveMechanic Care+ Annual Membership',
    description:
      'Annual roadside assistance and car care membership covering unlimited rescue, member savings, and 1 free 40-point inspection.',
    provider: { '@id': `${SITE_CONFIG.siteUrl}/#autorepair` },
  };

  return (
    <>
      <JsonLd
        data={[
          offerSchema,
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Care+ Membership', path: '/membership' },
          ]),
        ]}
      />

      <section className="page-hero">
        <div className="container">
          <ol className="breadcrumbs" aria-label="Breadcrumb">
            <li><Link href="/">Home</Link></li>
            <li aria-hidden="true">›</li>
            <li aria-current="page">Care+ Membership</li>
          </ol>
          <p className="eyebrow eyebrow-sun">ANNUAL CAR CARE PASS</p>
          <h1 className="page-hero-title">
            Year-round care pass for <em>every drive.</em>
          </h1>
          <p className="page-hero-desc">
            Protect your daily driver or luxury SUV with year-round roadside coverage and priority
            doorstep servicing tailored to your car.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="pillars-grid">
            {BENEFITS.map((b) => (
              <article key={b.title} className="pillar-card">
                <h2>{b.title}</h2>
                <p>{b.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <MembershipSection />
      <FaqSection />
      <PreFooterCta />
    </>
  );
}
