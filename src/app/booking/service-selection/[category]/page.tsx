import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ServiceCartBar,
  ServiceCategoryDetailView,
  ServiceCategoryTabs,
} from '@/components/booking/ServiceSelectionShell';
import { PreFooterCta } from '@/components/sections/PreFooterCta';
import { TrustSealsSection } from '@/components/sections/TrustSealsSection';
import { JsonLd } from '@/components/seo/JsonLd';
import { getCatalogBySlug, SERVICE_CATALOG } from '@/data/serviceCatalog';
import { SITE_CONFIG } from '@/data/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return SERVICE_CATALOG.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const data = getCatalogBySlug(category);
  if (!data) return {};

  return buildPageMetadata({
    title: data.seoTitle,
    description: data.seoDescription,
    path: `/booking/service-selection/${data.slug}`,
    keywords: [
      `${data.title} Delhi NCR`,
      `${data.title} Gurugram`,
      `doorstep ${data.title.toLowerCase()}`,
      `DriveMechanic ${data.title.toLowerCase()}`,
    ],
  });
}

export default async function ServiceCategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const data = getCatalogBySlug(category);
  if (!data) notFound();

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${data.title} — ${SITE_CONFIG.brandName}`,
    itemListElement: data.items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Service',
        name: item.name,
        description: item.shortDesc,
        provider: { '@id': `${SITE_CONFIG.siteUrl}/#autorepair` },
        areaServed: 'Delhi NCR',
      },
    })),
  };

  return (
    <>
      <JsonLd
        data={[
          itemListSchema,
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Service Selection', path: '/booking/service-selection' },
            { name: data.title, path: `/booking/service-selection/${data.slug}` },
          ]),
        ]}
      />

      <section className="page-hero">
        <div className="container cat-hero-grid">
          <div>
            <ol className="breadcrumbs" aria-label="Breadcrumb">
              <li><Link href="/">Home</Link></li>
              <li aria-hidden="true">›</li>
              <li><Link href="/booking/service-selection">Service Selection</Link></li>
              <li aria-hidden="true">›</li>
              <li aria-current="page">{data.title}</li>
            </ol>
            <p className="eyebrow eyebrow-sun">{data.eyebrow}</p>
            <h1 className="page-hero-title">
              <em>{data.heroHighlight}</em> Options
            </h1>
            <p className="page-hero-desc">{data.description}</p>
          </div>
          <div className="cat-hero-media">
            <Image
              src={data.heroImage}
              alt={`${data.title} by DriveMechanic`}
              width={640}
              height={480}
              priority
              sizes="(max-width: 64rem) 100vw, 34vw"
            />
          </div>
        </div>
      </section>

      <ServiceCategoryTabs activeSlug={data.slug} />
      <ServiceCategoryDetailView category={data} />
      <TrustSealsSection />
      <PreFooterCta />
      <ServiceCartBar />
    </>
  );
}
