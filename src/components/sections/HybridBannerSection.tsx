import Image from 'next/image';
import Link from 'next/link';
import { BookTrigger } from '@/components/ui/ActionTriggers';

export function HybridBannerSection() {
  return (
    <section className="section-tight">
      <div className="container">
        <div className="hybrid-banner">
          <div className="hybrid-banner-copy">
            <p className="eyebrow eyebrow-sun">MOBILE VAN + FULL WORKSHOP BAY</p>
            <h2>Routine care at home. Heavy repairs in our bay.</h2>
            <p>
              Our equipped service vans handle oil changes, batteries, brakes, AC tuning, and OBD
              scans right where you park — while major paintwork, clutch, and suspension jobs go
              straight into our clean Sector 61 Gurugram facility.
            </p>
            <div className="hybrid-banner-actions">
              <Link href="/booking/service-selection" className="btn btn-sun">
                Get Free Quote →
              </Link>
              <BookTrigger
                prefill={{ service: 'Workshop Bay Service', mode: 'workshop' }}
                className="btn btn-ghost-light"
              >
                Reserve Workshop Bay
              </BookTrigger>
            </div>
          </div>
          <div className="hybrid-banner-media">
            <Image
              src="/images/workshop-van.jpg"
              alt="DriveMechanic purple and golden-yellow striped mobile workshop van parked next to a black sedan"
              width={900}
              height={506}
              sizes="(max-width: 64rem) 100vw, 42vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
