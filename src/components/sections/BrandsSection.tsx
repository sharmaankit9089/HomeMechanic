import { CrownIcon } from '@/components/ui/Icons';
import { LuxuryEmblem } from '@/components/ui/LuxuryEmblem';
import { EVERYDAY_BRANDS, LUXURY_BRANDS } from '@/data/cars';

export function BrandsSection() {
  return (
    <section className="section section-lavender" id="brands">
      <div className="container">
        <div className="section-head-center">
          <p className="eyebrow">ALL BRANDS COVERED</p>
          <h2 className="section-title">
            Trusted across <span>40+ car brands.</span>
          </h2>
          <p className="section-desc">
            From German luxury sedans &amp; performance SUVs to everyday Indian commuters —
            dealership-grade OBD-II diagnostics for every badge.
          </p>
        </div>

        <div className="brands-block">
          <p className="brands-sublabel">
            <CrownIcon className="icon-xs" />
            Luxury &amp; European Specialists
          </p>
          <ul className="brand-pills-luxury">
            {LUXURY_BRANDS.map((brand) => (
              <li key={brand} className="luxury-crest-tile">
                <LuxuryEmblem brand={brand} className="crest-svg" />
                <span>{brand}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="brands-block">
          <p className="brands-sublabel">Everyday, SUV &amp; EV Brands</p>
          <ul className="brand-pills-grid">
            {EVERYDAY_BRANDS.map((brand) => (
              <li key={brand}>{brand}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
