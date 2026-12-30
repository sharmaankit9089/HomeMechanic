import Link from 'next/link';
import {
  ServiceCartBar,
  ServiceCategoryTabs,
  ServiceSelectionHubView,
} from '@/components/booking/ServiceSelectionShell';
import { PreFooterCta } from '@/components/sections/PreFooterCta';
import { TrustSealsSection } from '@/components/sections/TrustSealsSection';
import { JsonLd } from '@/components/seo/JsonLd';
import { SERVICE_CATALOG } from '@/data/serviceCatalog';
import { SITE_CONFIG } from '@/data/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Select Car Services — 6 Categories & 36+ Options',
  description:
    'Choose from Car Service, AC Service, Denting & Painting, Detailing Services, Battery & Electrical, and Clutch & Suspension with live INR pricing by car model.',
  path: '/booking/service-selection',
  keywords: [
    'book car service Delhi NCR',
    'car service selection',
    'AC service booking',
    'denting painting workshop Gurugram',
    'car battery electrical doorstep',
    'clutch suspension repair Delhi',
  ],
});

export default function ServiceSelectionPage() {
  const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'DriveMechanic Service Selection Categories',
    itemListElement: SERVICE_CATALOG.map((cat, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: cat.title,
      url: `${SITE_CONFIG.siteUrl}/booking/service-selection/${cat.slug}`,
    })),
  };

  return (
    <>
      <JsonLd
        data={[
          listSchema,
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Service Selection', path: '/booking/service-selection' },
          ]),
        ]}
      />

      <section className="page-hero">
        <div className="container">
          <ol className="breadcrumbs" aria-label="Breadcrumb">
            <li><Link href="/">Home</Link></li>
            <li aria-hidden="true">›</li>
            <li aria-current="page">Service Selection</li>
          </ol>
          <p className="eyebrow eyebrow-sun">6 CATEGORIES · 36+ DOORSTEP &amp; WORKSHOP OPTIONS</p>
          <h1 className="page-hero-title">
            Choose the exact care <em>your car needs.</em>
          </h1>
          <p className="page-hero-desc">
            Pick your car below to see live upfront INR rates across all 6 service pages — mix &amp;
            match multiple options in one cart and book a single doorstep or workshop visit.
          </p>
        </div>
      </section>

      <ServiceCategoryTabs activeSlug="all" />
      <ServiceSelectionHubView />
      <TrustSealsSection />
      <PreFooterCta />
      <ServiceCartBar />
    </>
  );
}
