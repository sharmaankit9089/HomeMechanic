import Link from 'next/link';
import { BookTrigger } from '@/components/ui/ActionTriggers';
import { ServiceGlyph } from '@/components/ui/Icons';
import { SERVICE_CATEGORIES } from '@/data/services';

export function ServicesGridSection() {
  return (
    <section className="section hm-services-bar" id="services">
      <div className="container hm-services-layout">
        <div className="hm-services-tiles">
          {SERVICE_CATEGORIES.map((service) => (
            <Link
              key={service.id}
              href={`/booking/service-selection/${service.slug}`}
              className={`hm-svc-tile ${service.pastelClass}`}
            >
              <span className="service-icon" aria-hidden="true">
                <ServiceGlyph name={service.icon} />
              </span>
              <span className="hm-svc-title">{service.title}</span>
              <span className="hm-svc-price">Get Quote →</span>
            </Link>
          ))}
        </div>

        <div className="hm-services-ctas">
          <Link href="/booking/service-selection" className="btn btn-sun btn-full">
            Book Doorstep Service →
          </Link>
          <BookTrigger
            prefill={{ service: 'Workshop Bay Service', mode: 'workshop' }}
            className="btn btn-plum btn-full"
          >
            Book Workshop
          </BookTrigger>
          <Link href="/booking/service-selection" className="hm-svc-compare-link">
            Browse all 6 categories (36+ options) →
          </Link>
        </div>
      </div>
    </section>
  );
}
