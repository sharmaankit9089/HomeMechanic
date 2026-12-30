import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/data/site';
import { SERVICE_HUBS } from '@/data/hubs';
import type { FaqItem, ServiceHub } from '@/types';

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  keywords?: readonly string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
}: PageMetaOptions): Metadata {
  const canonicalUrl = `${SITE_CONFIG.siteUrl}${path === '/' ? '' : path}`;

  return {
    title,
    description,
    keywords: keywords ? [...keywords] : undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.brandName,
      locale: SITE_CONFIG.locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export function buildLocalBusinessJsonLd(hub?: ServiceHub) {
  const address = hub
    ? {
        '@type': 'PostalAddress',
        streetAddress: hub.landmarks[0] ?? SITE_CONFIG.hqAddress.streetAddress,
        addressLocality: hub.name,
        addressRegion: hub.postalCode.startsWith('12') ? 'HR' : hub.postalCode.startsWith('20') ? 'UP' : 'DL',
        postalCode: hub.postalCode,
        addressCountry: 'IN',
      }
    : {
        '@type': 'PostalAddress',
        streetAddress: SITE_CONFIG.hqAddress.streetAddress,
        addressLocality: SITE_CONFIG.hqAddress.addressLocality,
        addressRegion: SITE_CONFIG.hqAddress.addressRegion,
        postalCode: SITE_CONFIG.hqAddress.postalCode,
        addressCountry: SITE_CONFIG.hqAddress.addressCountry,
      };

  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    '@id': `${SITE_CONFIG.siteUrl}/#autorepair`,
    name: hub ? `${SITE_CONFIG.brandName} — ${hub.name}` : SITE_CONFIG.brandName,
    legalName: SITE_CONFIG.legalName,
    description: hub
      ? hub.seoIntro
      : 'Hybrid doorstep car service vans and luxury automotive workshop in Delhi NCR. 15-min roadside assistance, genuine OEM/OES spares (Bosch, Castrol, Mobil, Exide, Amaron), upfront pricing, 30-day warranty.',
    url: hub ? `${SITE_CONFIG.siteUrl}/areas/${hub.slug}` : SITE_CONFIG.siteUrl,
    telephone: SITE_CONFIG.phoneNumber,
    email: SITE_CONFIG.supportEmail,
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, UPI, Credit Card, Debit Card, No-Cost EMI',
    image: `${SITE_CONFIG.siteUrl}/images/hero-mechanic.jpg`,
    address,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: hub ? hub.lat : 28.5494,
      longitude: hub ? hub.lng : 77.2342,
    },
    areaServed: hub
      ? [{ '@type': 'City', name: hub.name }]
      : SERVICE_HUBS.map((h) => ({ '@type': 'City', name: h.name })),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '09:00',
        closes: '21:00',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: SITE_CONFIG.rating.numeric,
      reviewCount: SITE_CONFIG.rating.reviewCount,
      bestRating: 5,
      worstRating: 1,
    },
    sameAs: Object.values(SITE_CONFIG.socials).length > 0 ? Object.values(SITE_CONFIG.socials) : undefined,
  };
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.siteUrl}/#website`,
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.siteUrl,
    inLanguage: 'en-IN',
    publisher: {
      '@id': `${SITE_CONFIG.siteUrl}/#autorepair`,
    },
  };
}

export function buildFaqJsonLd(items: readonly FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(crumbs: ReadonlyArray<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: `${SITE_CONFIG.siteUrl}${crumb.path === '/' ? '' : crumb.path}`,
    })),
  };
}
