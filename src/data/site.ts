import type { NavItem } from '@/types';

function resolveSiteUrl(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
    'https://drivemechanic.in',
  ];

  for (const raw of candidates) {
    if (!raw) continue;
    const cleaned = raw.trim().replace(/^['"]|['"]$/g, '').replace(/\/+$/, '');
    if (!cleaned || cleaned.includes('<') || cleaned.includes('>')) continue;
    const normalized = /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;
    try {
      const parsed = new URL(normalized);
      return parsed.origin;
    } catch {
      continue;
    }
  }

  return 'https://drivemechanic.in';
}

const siteUrl = resolveSiteUrl();
const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || '+919650061347';
const phoneDisplay = process.env.NEXT_PUBLIC_PHONE_DISPLAY || '+91 96500 61347';
const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919650061347';
const supportEmail = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'info@mobilemistri.com';

export const SITE_CONFIG = {
  brandName: 'DriveMechanic',
  legalName: 'DriveMechanic',
  tagline: 'Garage-grade care, delivered to your driveway',
  siteUrl,
  locale: 'en_IN',
  phoneNumber,
  phoneDisplay,
  whatsappNumber,
  supportEmail,
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  rating: {
    value: '4.9',
    numeric: 4.9,
    reviewCount: 1000,
  },
  heroStats: [
    { label: '25+ Years Behind the Wrench' },
    { label: '25,000+ Cars Cared For' },
    { label: '4.9/5 Owner Rating' },
  ] as const,
  stats: [
    { value: '25,000+', label: 'Vehicles Serviced in Delhi NCR' },
    { value: '25+ Years', label: 'Hands-On Automotive Heritage' },
    { value: '4.9 ★', label: 'Verified Customer Score' },
    { value: '18,000+ Ltr', label: 'Fresh Water Conserved' },
  ] as const,
  hqAddress: {
    label: 'Head Office',
    streetAddress: 'C:197, Greater Kailash-1',
    addressLocality: 'New Delhi',
    addressRegion: 'DL',
    postalCode: '110048',
    addressCountry: 'IN',
  },
  workshopAddress: {
    label: 'Service Hub & Paint Booth',
    streetAddress: 'DriveMechanic Legacy Automotive, Ullahawas, Sector 61',
    addressLocality: 'Gurugram',
    addressRegion: 'HR',
    postalCode: '122098',
    addressCountry: 'IN',
  },
  hoursLabel: 'Mon–Fri: 10AM – 7PM · Sat–Sun: 10AM – 6PM',
  socials: {} as Record<string, string>,
  navItems: [
    { href: '/', label: 'Home' },
    { href: '/how-it-works', label: 'How We Work' },
    { href: '/partnership', label: 'Our Partners' },
    { href: '/services', label: 'Services' },
  ] satisfies readonly NavItem[],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WA_URL = buildWhatsAppUrl(
  'Hi DriveMechanic, I would like a quote for my car.'
);

export const SOS_WA_URL = buildWhatsAppUrl(
  'Urgent roadside help needed — sharing my live location now.'
);
