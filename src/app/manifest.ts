import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/data/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.brandName} — Doorstep Car Care & Roadside Help`,
    short_name: SITE_CONFIG.brandName,
    description:
      'Verified doorstep car mechanic in 15 mins across Delhi NCR. Hybrid mobile vans + legacy workshop.',
    start_url: '/',
    display: 'standalone',
    background_color: '#291744',
    theme_color: '#291744',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
