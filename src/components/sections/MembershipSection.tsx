import { BookTrigger } from '@/components/ui/ActionTriggers';
import { CrownIcon } from '@/components/ui/Icons';

export function MembershipSection() {
  return (
    <section className="section-tight" id="membership">
      <div className="container">
        <div className="membership-card">
          <div className="membership-copy">
            <span className="membership-kicker">
              <CrownIcon className="icon-xs" />
              CARE+ MEMBERSHIP
            </span>
            <h2>One pass for worry-free driving all year.</h2>
            <p>
              Keep your car covered for unexpected breakdowns, scheduled checkups, and member-only
              savings across every driveway or workshop visit.
            </p>
            <ul className="membership-perks">
              <li><span aria-hidden="true">✓</span> Unlimited 24×7 Roadside Call-Outs</li>
              <li><span aria-hidden="true">✓</span> Priority Member Discounts on Spares</li>
              <li><span aria-hidden="true">✓</span> 1 Free 40-Point Annual Health Check</li>
              <li><span aria-hidden="true">✓</span> Priority Dispatch &amp; Digital Reports</li>
            </ul>
          </div>

          <div className="membership-price-box">
            <span className="save-badge">ANNUAL CARE PASS</span>
            <p className="price-now quote-display">Get Quote</p>
            <p className="price-sub">Tailored plan for your car model &amp; usage</p>
            <BookTrigger
              prefill={{
                service: 'Care+ Annual Membership',
                packageName: 'Care+ Annual Membership',
                packageTime: '12 Months Coverage',
                startStep: 3,
              }}
              className="btn btn-sun btn-full"
            >
              Get Membership Quote →
            </BookTrigger>
            <p className="price-fine">Transparent terms · Instant activation</p>
          </div>
        </div>
      </div>
    </section>
  );
}
