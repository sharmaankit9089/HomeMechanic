import type { MetadataRoute } from 'next';
import { SERVICE_HUBS } from '@/data/hubs';
import { SERVICE_CATALOG } from '@/data/serviceCatalog';
import { SITE_CONFIG } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_CONFIG.siteUrl, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_CONFIG.siteUrl}/booking/service-selection`, lastModified, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${SITE_CONFIG.siteUrl}/services`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_CONFIG.siteUrl}/how-it-works`, lastModified, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_CONFIG.siteUrl}/partnership`, lastModified, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${SITE_CONFIG.siteUrl}/about`, lastModified, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${SITE_CONFIG.siteUrl}/membership`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = SERVICE_CATALOG.map((cat) => ({
    url: `${SITE_CONFIG.siteUrl}/booking/service-selection/${cat.slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const areaRoutes: MetadataRoute.Sitemap = SERVICE_HUBS.map((hub) => ({
    url: `${SITE_CONFIG.siteUrl}/areas/${hub.slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  return [...staticRoutes, ...categoryRoutes, ...areaRoutes];
}
