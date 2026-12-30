import Link from 'next/link';
import { ComparisonSection } from '@/components/sections/ComparisonSection';
import { PreFooterCta } from '@/components/sections/PreFooterCta';
import { PriceEstimatorSection } from '@/components/sections/PriceEstimatorSection';
import { TrustSealsSection } from '@/components/sections/TrustSealsSection';
import { JsonLd } from '@/components/seo/JsonLd';
import { BookTrigger } from '@/components/ui/ActionTriggers';
import { ServiceGlyph } from '@/components/ui/Icons';
import { SERVICE_CATEGORIES } from '@/data/services';
import { SITE_CONFIG } from '@/data/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Doorstep Car Repair & Service Options in Delhi NCR',
  description:
    'Explore car service, AC service, denting & painting, detailing, battery & electrical, and clutch & suspension across Delhi NCR. Request a free quote.',
  path: '/services',
  keywords: [
    'car service Delhi NCR',
    'doorstep car repair quote',
    'AC gas refill Noida',
    'brake pad replacement at home',
  ],
});

export default function ServicesPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Home Mechanic Services',
    itemListElement: SERVICE_CATEGORIES.map((svc, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Service',
        name: svc.title,
        description: svc.shortDesc,
        provider: { '@id': `${SITE_CONFIG.siteUrl}/#autorepair` },
        areaServed: 'Delhi NCR',
      },
    })),
  };

  return (
    <>
      <JsonLd
        data={[
          serviceSchema,
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
        ]}
      />

      <section className="page-hero">
        <div className="container">
          <ol className="breadcrumbs" aria-label="Breadcrumb">
            <li><Link href="/">Home</Link></li>
            <li aria-hidden="true">›</li>
            <li aria-current="page">Services</li>
          </ol>
          <p className="eyebrow eyebrow-sun">DOORSTEP + WORKSHOP SERVICES</p>
          <h1 className="page-hero-title">
            Car repair, made <em>transparent.</em>
          </h1>
          <p className="page-hero-desc">
            From quick battery help to German luxury maintenance — pick your services, request an
            itemized quote, and approve only what your car needs.
          </p>
          <BookTrigger className="btn btn-sun btn-lg">Get a Free Quote →</BookTrigger>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="service-detail-grid">
            {SERVICE_CATEGORIES.map((svc) => (
              <article key={svc.id} className={`service-detail-card ${svc.pastelClass}`}>
                <div>
                  <div className="pastel-card-top">
                    <span className="service-icon" aria-hidden="true">
                      <ServiceGlyph name={svc.icon} />
                    </span>
                    <span className="mini-price">{svc.etaMinutes} · Get Quote</span>
                  </div>
                  <h2>{svc.title}</h2>
                  <p>{svc.shortDesc}</p>
                  <ul className="pkg-list">
                    {svc.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={`/booking/service-selection/${svc.slug}`}
                  className="btn btn-plum btn-full"
                >
                  View {svc.title} Options →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TrustSealsSection />
      <PriceEstimatorSection />
      <ComparisonSection />
      <PreFooterCta />
    </>
  );
}
