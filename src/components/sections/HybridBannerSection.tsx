import Image from 'next/image';
import { BookTrigger } from '@/components/ui/ActionTriggers';

export function HybridBannerSection() {
  return (
    <section className="section-tight">
      <div className="container">
        <div className="hybrid-banner">
          <div className="hybrid-banner-copy">
            <p className="eyebrow eyebrow-sun">HYBRID PLATFORM · DOORSTEP + WORKSHOP</p>
            <h2>Apne time pe service — ya hamari Legacy Workshop mein.</h2>
            <p>
              300+ repairs handled right at your driveway by our mobile vans. For major denting,
              paint &amp; luxury overhauls, book a bay at our Sector 61 Gurugram workshop.
            </p>
            <div className="hybrid-banner-actions">
              <BookTrigger
                prefill={{ service: 'Doorstep Periodic Service', mode: 'doorstep' }}
                className="btn btn-sun"
              >
                Book Doorstep Van →
              </BookTrigger>
              <BookTrigger
                prefill={{ service: 'Workshop Bay Service', mode: 'workshop' }}
                className="btn btn-ghost-light"
              >
                Book Workshop Bay
              </BookTrigger>
            </div>
          </div>
          <div className="hybrid-banner-media">
            <Image
              src="/images/workshop-van.jpg"
              alt="HomeMechanic purple and golden-yellow striped mobile workshop van parked outside a modern residence next to a black sedan"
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
