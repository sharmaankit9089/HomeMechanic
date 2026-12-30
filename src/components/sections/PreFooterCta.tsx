import Link from 'next/link';
import { SITE_CONFIG } from '@/data/site';

export function PreFooterCta() {
  return (
    <section className="prefooter-cta">
      <div className="container prefooter-inner">
        <div>
          <h2>
            Ready to skip the <span>service-centre wait?</span>
          </h2>
          <p>
            Upfront quotes, sealed OEM parts, and skilled mechanics across Delhi, Gurugram, Noida
            &amp; Faridabad.
          </p>
        </div>
        <div className="prefooter-actions">
          <Link href="/booking/service-selection" className="btn btn-sun btn-lg">
            Choose Your Services →
          </Link>
          <a href={`tel:${SITE_CONFIG.phoneNumber}`} className="btn btn-ghost-light btn-lg">
            Call {SITE_CONFIG.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
