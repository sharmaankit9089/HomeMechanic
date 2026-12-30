# HomeMechanic — Production Next.js Application

Production-ready **Next.js 15 (App Router) + React 19 + TypeScript** website for **HomeMechanic** (`Unibox Motor Tech Private Limited`), combining InstantMechanic's service/roadside UX flow, HomeMechanic's hybrid doorstep + workshop positioning & luxury credentials, and MobileMistri's royal-plum / electric-violet / golden-yellow design system.

## Architecture Overview

```text
src/
├── app/                     # Next.js App Router (SSG + Metadata API)
│   ├── layout.tsx           # Root layout, next/font (Outfit + Figtree), global JSON-LD
│   ├── globals.css          # MobileMistri design tokens & accessible responsive system
│   ├── page.tsx             # Homepage composing modular sections + FAQPage schema
│   ├── services/page.tsx    # Dedicated Services, Prices & Comparison page
│   ├── membership/page.tsx  # Care+ Annual Membership (₹1,499/yr) + Product schema
│   ├── about/page.tsx       # Hybrid platform & engineering/quality standards
│   ├── areas/[slug]/page.tsx# Programmatic SSG Local SEO pages (12 Delhi NCR hubs)
│   ├── opengraph-image.tsx  # Dynamic 1200×630 branded social share preview
│   ├── robots.ts            # Robots.txt linked to sitemap
│   ├── sitemap.ts           # XML sitemap covering all static & hub routes
│   ├── manifest.ts          # PWA web app manifest
│   ├── icon.svg             # Crisp vector favicon
│   ├── not-found.tsx        # Branded 404 page
│   └── error.tsx            # Client error boundary
├── components/
│   ├── ui/                  # Atomic primitives (Icons, BrandLogo, ModalDialog, ActionTriggers)
│   ├── layout/              # SiteHeader, SiteFooter, PersistentBar, SosButton
│   ├── sections/            # Server-first domain sections (only interactive islands use 'use client')
│   ├── modals/              # BookingModal (3-step wizard), CallbackModal, InspectionReportModal, SosModal
│   └── seo/                 # Typed JsonLd renderer
├── context/                 # Lightweight AppContext (activeCity, modal state, live announcer)
├── data/                    # Single-source-of-truth typed data (site, cars, services, hubs, reviews, faqs)
├── lib/                     # Pure pricing calculator & reusable SEO metadata/schema builders
└── types/                   # Strict TypeScript domain interfaces
```

## SEO & Production Readiness

- **Static Generation (SSG)** for `/`, `/services`, `/membership`, `/about`, and all **12 local SEO pages** (`/areas/gurugram`, `/areas/south-delhi`, `/areas/noida`, `/areas/nh48-dnd`, etc.)
- **Metadata API**: Canonical URLs, unique titles/descriptions, keywords, `robots`, `locale: en_IN`, and Google verification hook
- **Open Graph & Twitter Cards**: Auto-generated branded `1200×630` preview via `opengraph-image.tsx`
- **Structured Data (`JSON-LD`)**: `WebSite`, `AutoRepair` (`LocalBusiness` with `aggregateRating` & hub coordinates), `FAQPage`, `ItemList`/`Service`, `Product`, and `BreadcrumbList`
- **Sitemap, Robots & Manifest**: Generated natively by Next.js App Router
- **Security Headers**: Configured in `next.config.ts` (`HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`)
- **Performance**: Self-hosted `Outfit` & `Figtree` via `next/font/google`, `next/image` AVIF/WebP optimization, zero barrel imports, Server Components by default

## Environment Variables

Copy `.env.example` to `.env.local` (or configure in Vercel Project Settings):

```bash
NEXT_PUBLIC_SITE_URL=https://homemechanic.co.in
NEXT_PUBLIC_PHONE_NUMBER=+919650061347
NEXT_PUBLIC_PHONE_DISPLAY=+91 96500 61347
NEXT_PUBLIC_WHATSAPP_NUMBER=919650061347
NEXT_PUBLIC_SUPPORT_EMAIL=info@mobilemistri.com
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=
```

## Commands

```bash
npm install
npm run dev        # Start local dev server (Turbopack)
npm run typecheck  # Strict TypeScript verification
npm run lint       # ESLint check
npm run build      # Production build & SSG pre-rendering
npm run start      # Serve production build
```

## Deployment (Vercel)

1. Push this repository to GitHub / GitLab.
2. Import the repo into Vercel (Next.js auto-detected).
3. Add the environment variables from `.env.example`.
4. Deploy — all routes, sitemap, robots.txt, OG images, and local SEO pages are generated automatically.

## Note on Prototype Forms

Booking, Callback, and CarBuddy diagnosis currently run cleanly client-side with validation, WhatsApp deep links, and instant confirmation references. To wire live persistence/CRM notifications, add Next.js Route Handlers under `src/app/api/bookings/route.ts` and `src/app/api/callbacks/route.ts`.
