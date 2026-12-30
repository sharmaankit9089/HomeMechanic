import type { Metadata, Viewport } from 'next';
import { Figtree, Outfit } from 'next/font/google';
import type { ReactNode } from 'react';
import { PersistentBar } from '@/components/layout/PersistentBar';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SosButton } from '@/components/layout/SosButton';
import { ModalHost } from '@/components/modals/ModalHost';
import { JsonLd } from '@/components/seo/JsonLd';
import { AppProvider } from '@/context/AppContext';
import { SITE_CONFIG } from '@/data/site';
import { buildLocalBusinessJsonLd, buildWebSiteJsonLd } from '@/lib/seo';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-figtree',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#291744',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: 'DriveMechanic | Driveway Car Care & Luxury Service in Delhi NCR',
    template: '%s | DriveMechanic',
  },
  description:
    'Book skilled mechanics at your doorstep or reserve a lift bay at our Gurugram workshop. Genuine OEM spares, photo updates on WhatsApp, upfront INR pricing & written warranty.',
  applicationName: SITE_CONFIG.brandName,
  authors: [{ name: SITE_CONFIG.legalName, url: SITE_CONFIG.siteUrl }],
  creator: SITE_CONFIG.brandName,
  publisher: SITE_CONFIG.legalName,
  category: 'Automotive',
  keywords: [
    'doorstep car mechanic Delhi NCR',
    'car repair at home Gurugram',
    'roadside assistance Noida',
    'luxury car service Delhi',
    'BMW Mercedes Audi mechanic at home',
    'battery jump start Delhi NCR',
    '24x7 emergency car mechanic',
    'DriveMechanic',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: SITE_CONFIG.locale,
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    title: 'DriveMechanic | Driveway Car Care & Luxury Service in Delhi NCR',
    description:
      'Skilled mobile vans for everyday servicing plus a dust-free Gurugram workshop for major jobs. Honest pricing, genuine spares, 4.9/5 rated.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DriveMechanic | Skilled Car Care at Your Doorstep',
    description:
      'Skip the garage lounge. Transparent INR pricing, live photo job cards & written warranty across Delhi NCR.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: SITE_CONFIG.googleVerification
    ? { google: SITE_CONFIG.googleVerification }
    : undefined,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${figtree.variable}`}>
      <body>
        <JsonLd data={[buildWebSiteJsonLd(), buildLocalBusinessJsonLd()]} />
        <AppProvider>
          <a href="#main-content" className="skip-link visually-hidden">
            Skip to main content
          </a>
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
          <PersistentBar />
          <SosButton />
          <ModalHost />
        </AppProvider>
      </body>
    </html>
  );
}
