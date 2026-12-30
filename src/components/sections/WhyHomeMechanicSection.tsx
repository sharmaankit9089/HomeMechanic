import Image from 'next/image';
import { BookTrigger, DialogTrigger } from '@/components/ui/ActionTriggers';
import { AwardIcon, ShieldCheckIcon, TruckIcon } from '@/components/ui/Icons';

export function WhyHomeMechanicSection() {
  return (
    <section className="section" id="why-drive-mechanic">
      <div className="container">
        <div className="section-head-center">
          <p className="eyebrow">BEST OF BOTH WORLDS</p>
          <h2 className="section-title">
            Built for your driveway, <span>backed by a real workshop.</span>
          </h2>
          <p className="section-desc">
            Most repairs don’t need two days at a garage — and the big ones deserve proper lifts
            and a clean paint booth. We give you both under one roof.
          </p>
        </div>

        <div className="hybrid-matrix">
          <div className="hybrid-col">
            <h3 className="hybrid-col-title">At Your Doorstep</h3>
            <article className="hybrid-feature-card">
              <span className="hybrid-icon" aria-hidden="true">
                <TruckIcon className="icon-md" />
              </span>
              <div>
                <h4>Zero Travel, Zero Waiting</h4>
                <p>
                  Skip the cab rides and garage lounges. A fully stocked service van arrives at your
                  home or office parking right on schedule.
                </p>
              </div>
            </article>
            <article className="hybrid-feature-card">
              <span className="hybrid-icon" aria-hidden="true">
                <ShieldCheckIcon className="icon-md" />
              </span>
              <div>
                <h4>Nothing Hidden From You</h4>
                <p>
                  Watch the work happen in front of you, receive live OBD scan readings, and approve
                  every part price before it goes on your car.
                </p>
              </div>
            </article>
          </div>

          <div className="hybrid-phone-center">
            <div className="hybrid-phone-frame">
              <div className="hybrid-phone-notch" aria-hidden="true" />
              <div className="hybrid-phone-screen">
                <Image
                  src="/images/workshop-van.jpg"
                  alt="Equipped mobile workshop van servicing a black sedan at a residence"
                  width={420}
                  height={560}
                  sizes="(max-width: 64rem) 100vw, 24vw"
                />
                <div className="hybrid-phone-overlay">
                  <span className="hybrid-pill-live">● Doorstep + Workshop Coverage</span>
                  <strong>Photo Updates · Digital GST Bill</strong>
                  <DialogTrigger dialog="report" className="btn btn-sun btn-sm btn-full">
                    Preview Inspection Card
                  </DialogTrigger>
                </div>
              </div>
            </div>
          </div>

          <div className="hybrid-col">
            <h3 className="hybrid-col-title">At Our Service Bay</h3>
            <article className="hybrid-feature-card">
              <span className="hybrid-icon" aria-hidden="true">
                <AwardIcon className="icon-md" />
              </span>
              <div>
                <h4>Luxury &amp; European Fluency</h4>
                <p>
                  Dedicated senior mechanics trained on BMW, Mercedes-Benz, Audi, Porsche, Volvo,
                  and Jaguar platforms — not guesswork.
                </p>
              </div>
            </article>
            <article className="hybrid-feature-card">
              <span className="hybrid-icon" aria-hidden="true">
                <svg className="icon-md" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                </svg>
              </span>
              <div>
                <h4>Heavy Jobs Done Properly</h4>
                <p>
                  Dust-free paint booths, hydraulic lifts, clutch rigs, and final quality checks at
                  our Sector 61 Gurugram facility.
                </p>
              </div>
            </article>
          </div>
        </div>

        <div className="home-answer-bar">
          <div>
            <h3>Wondering if home servicing really works for modern cars?</h3>
            <p>
              <strong>Yes — cleanly and safely.</strong> From synthetic oil changes and brake pads
              to battery swaps, AC top-ups, and ECU scans, we bring spill-free mats and calibrated
              tools directly to your parking spot.
            </p>
          </div>
          <div className="home-answer-actions">
            <BookTrigger
              prefill={{ service: 'Car Service', mode: 'doorstep' }}
              className="btn btn-sun"
            >
              Book Driveway Van
            </BookTrigger>
            <BookTrigger
              prefill={{ service: 'Workshop Bay Service', mode: 'workshop' }}
              className="btn btn-plum"
            >
              Reserve Lift Bay
            </BookTrigger>
          </div>
        </div>
      </div>
    </section>
  );
}
