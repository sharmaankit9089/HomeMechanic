import Image from 'next/image';
import { DialogTrigger } from '@/components/ui/ActionTriggers';
import { CheckIcon } from '@/components/ui/Icons';

const TRACKING_FEATURES = [
  'Photo-verified 40-point health checklist',
  'Before & after snaps shared straight to WhatsApp',
  'Line-by-line approval before replacing parts',
  'Digital GST invoice & warranty certificate',
] as const;

export function LiveDispatchSection() {
  return (
    <section className="section live-tracking-band">
      <div className="container dispatch-grid">
        <div className="dispatch-copy">
          <p className="eyebrow eyebrow-sun">FULL VISIBILITY</p>
          <h2 className="live-tracking-title">Every wrench turn, documented.</h2>
          <p className="live-tracking-desc">
            No vague workshop updates or surprise add-ons at pickup. Follow your car’s inspection
            and repair progress right from your phone.
          </p>

          <ul className="live-tracking-list">
            {TRACKING_FEATURES.map((feat) => (
              <li key={feat}>
                <span className="tracking-check" aria-hidden="true">
                  <CheckIcon className="icon-xs" />
                </span>
                {feat}
              </li>
            ))}
          </ul>

          <div className="dispatch-actions">
            <DialogTrigger dialog="report" className="btn btn-sun btn-lg">
              Open Sample Job Card →
            </DialogTrigger>
          </div>
        </div>

        <div className="dispatch-visual">
          <Image
            src="/images/service-diagnostics.jpg"
            alt="Technician capturing digital OBD diagnostics for a live customer report"
            width={800}
            height={450}
            sizes="(max-width: 64rem) 100vw, 48vw"
          />
          <div className="dispatch-overlay-pill">
            <span className="pulse-dot" aria-hidden="true" />
            <span>JOB CARD · #HM-8841</span>
          </div>
          <div className="dispatch-tech-card">
            <span className="tech-avatar" aria-hidden="true">RK</span>
            <div>
              <strong>Inspection Report Ready</strong>
              <span>6 photos attached · Waiting for owner approval</span>
            </div>
            <span className="tech-rating">34/40</span>
          </div>
        </div>
      </div>
    </section>
  );
}
