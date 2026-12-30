import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FaqSection } from '@/components/sections/FaqSection';
import { PreFooterCta } from '@/components/sections/PreFooterCta';
import { PriceEstimatorSection } from '@/components/sections/PriceEstimatorSection';
import { ServicesGridSection } from '@/components/sections/ServicesGridSection';
import { JsonLd } from '@/components/seo/JsonLd';
import { BookTrigger } from '@/components/ui/ActionTriggers';
import { getHubBySlug, SERVICE_HUBS } from '@/data/hubs';
import { SITE_CONFIG } from '@/data/site';
import { buildBreadcrumbJsonLd, buildLocalBusinessJsonLd, buildPageMetadata } from '@/lib/seo';

interface AreaPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICE_HUBS.map((hub) => ({ slug: hub.slug }));
}

export async function generateMetadata({ params }: AreaPageProps): Promise<Metadata> {
  const { slug } = await params;
  const hub = getHubBySlug(slug);
  if (!hub) return {};

  return buildPageMetadata({
    title: `Car Mechanic in ${hub.name} — ${hub.eta} Doorstep & Roadside Help`,
    description: `${hub.seoIntro} ${hub.mechanics} verified mechanics ready near ${hub.landmarks.slice(0, 3).join(', ')}.`,
    path: `/areas/${hub.slug}`,
    keywords: [
      `car mechanic in ${hub.name}`,
      `doorstep car service ${hub.name}`,
      `roadside assistance ${hub.name}`,
      `luxury car repair ${hub.name}`,
      `battery jump start ${hub.name}`,
    ],
  });
}

export default async function AreaHubPage({ params }: AreaPageProps) {
  const { slug } = await params;
  const hub = getHubBySlug(slug);
  if (!hub) notFound();

  return (
    <>
      <JsonLd
        data={[
          buildLocalBusinessJsonLd(hub),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Service Areas', path: '/#coverage' },
            { name: hub.name, path: `/areas/${hub.slug}` },
          ]),
        ]}
      />

      <section className="page-hero">
        <div className="container">
          <ol className="breadcrumbs" aria-label="Breadcrumb">
            <li><Link href="/">Home</Link></li>
            <li aria-hidden="true">›</li>
            <li><Link href="/#coverage">Delhi NCR Hubs</Link></li>
            <li aria-hidden="true">›</li>
            <li aria-current="page">{hub.name}</li>
          </ol>
          <p className="eyebrow eyebrow-sun">
            {hub.mechanics} VERIFIED MECHANICS · {hub.eta.toUpperCase()}
          </p>
          <h1 className="page-hero-title">
            Car Mechanic in <em>{hub.name}</em>
          </h1>
          <p className="page-hero-desc">{hub.seoIntro}</p>
          <div className="hybrid-banner-actions">
            <BookTrigger className="btn btn-sun btn-lg">
              Book Mechanic in {hub.name} →
            </BookTrigger>
            <a href={`tel:${SITE_CONFIG.phoneNumber}`} className="btn btn-ghost-light btn-lg">
              Call {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
          <ul className="hub-landmarks" aria-label={`Covered localities in ${hub.name}`}>
            {hub.landmarks.map((landmark) => (
              <li key={landmark}>{landmark}</li>
            ))}
          </ul>
        </div>
      </section>

      <ServicesGridSection />
      <PriceEstimatorSection />

      <section className="section section-lavender">
        <div className="container">
          <p className="eyebrow">OTHER DELHI NCR HUBS</p>
          <h2 className="section-title">Explore all nearby service areas</h2>
          <div className="other-hubs-grid">
            {SERVICE_HUBS.map((other) => (
              <Link
                key={other.slug}
                href={`/areas/${other.slug}`}
                className={other.slug === hub.slug ? 'other-hub-link is-current' : 'other-hub-link'}
              >
                {other.name} · {other.etaMinutes}m
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />
      <PreFooterCta />
    </>
  );
}
