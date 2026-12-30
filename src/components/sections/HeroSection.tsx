import Image from 'next/image';
import Link from 'next/link';
import { BookTrigger, DialogTrigger } from '@/components/ui/ActionTriggers';
import {
  ArrowRightIcon,
  AwardIcon,
  CrownIcon,
  ShieldCheckIcon,
  StarRowIcon,
  TruckIcon,
} from '@/components/ui/Icons';
import { LuxuryEmblem } from '@/components/ui/LuxuryEmblem';
import { SITE_CONFIG } from '@/data/site';

const HERO_MARQUES = [
  'Mercedes',
  'BMW',
  'Audi',
  'Porsche',
  'Jaguar',
  'Volvo',
  'Land Rover',
  'MINI',
] as const;

export function HeroSection() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badges" aria-label="Premium credentials">
            <span className="hero-rating-chip">
              <StarRowIcon />
              <strong>4.9/5</strong> Google
            </span>
            <span className="premium-badge">
              <CrownIcon className="icon-xs" />
              Luxury Specialists
            </span>
            <span className="premium-badge">
              <ShieldCheckIcon className="icon-xs" />
              25+ Yrs Trust
            </span>
            <span className="premium-badge">
              <AwardIcon className="icon-xs" />
              OEM Certified
            </span>
          </div>

          <h1 className="hero-title">
            Showroom-Grade <em>Car Care,</em>
            <br />
            <span className="hero-highlight">Without Leaving Home</span>
          </h1>

          <p className="hero-subtitle">
            Equipped mobile vans handle everyday servicing right in your driveway — backed by a full
            workshop bay in Gurugram whenever your car needs heavy work.
          </p>

          <p className="hero-stat-ribbon" aria-label="Company highlights">
            {SITE_CONFIG.heroStats.map((s, idx) => (
              <span key={s.label}>
                {idx > 0 ? <span className="ribbon-dot" aria-hidden="true">•</span> : null}
                <strong>{s.label}</strong>
              </span>
            ))}
          </p>

          <div className="hero-ctas">
            <Link
              href="/booking/service-selection"
              className="btn btn-sun btn-lg btn-sun-elevated"
            >
              Get Free Quote
              <ArrowRightIcon className="icon-sm" />
            </Link>
            <BookTrigger
              prefill={{ service: 'Workshop Bay Service', mode: 'workshop' }}
              className="btn btn-ghost-light btn-lg"
            >
              Book Workshop
            </BookTrigger>
          </div>

          <div className="hero-premium-strip" aria-label="Premium car brands serviced">
            <span className="hero-premium-label">
              <CrownIcon className="icon-xs" />
              Premium &amp; German Marques Certified
            </span>
            <ul className="hero-brand-emblems">
              {HERO_MARQUES.map((brand) => (
                <li key={brand} className="hero-marque-pill">
                  <LuxuryEmblem brand={brand} />
                  <span>{brand}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-glow" aria-hidden="true" />
          <svg
            className="hero-spark"
            aria-hidden="true"
            viewBox="0 0 72 72"
            fill="none"
            stroke="#FFCF54"
            strokeWidth="6.5"
            strokeLinecap="round"
          >
            <path d="M12 18L22 6" />
            <path d="M30 34L62 12" />
            <path d="M40 56L66 52" />
          </svg>

          <div className="hero-photo-frame">
            <Image
              src="/images/hero-mechanic.jpg"
              alt="DriveMechanic technician reviewing a digital inspection report beside a luxury SUV and mobile workshop van"
              width={800}
              height={600}
              priority
              sizes="(max-width: 64rem) 100vw, 44vw"
            />
          </div>

          <div className="hero-float-badge hero-eta-badge">
            <span className="eta-icon-wrap" aria-hidden="true">
              <TruckIcon className="icon-md" />
            </span>
            <div>
              <strong>15–25 min</strong>
              <span>Avg. arrival time</span>
            </div>
          </div>

          <DialogTrigger dialog="report" className="hero-float-badge hero-report-chip">
            <ShieldCheckIcon className="icon-xs" />
            <span>40-Pt Digital Job Card</span>
          </DialogTrigger>
        </div>
      </div>
    </section>
  );
}
