import Image from 'next/image';
import { DialogTrigger } from '@/components/ui/ActionTriggers';
import { ShieldCheckIcon } from '@/components/ui/Icons';
import { FAQ_ITEMS } from '@/data/faqs';
import { DEFAULT_WA_URL } from '@/data/site';

export function FaqSection() {
  return (
    <section className="section" id="faq">
      <div className="container faq-grid">
        <div className="faq-left">
          <p className="eyebrow">AAPKE SAWAAL, HAMARE JAWAAB</p>
          <h2 className="section-title">
            Questions? <span>We’ve got you covered.</span>
          </h2>

          <div className="accordion">
            {FAQ_ITEMS.map((faq, index) => (
              <details key={faq.id} name="faq-item" open={index === 0}>
                <summary>{faq.question}</summary>
                <div className="details-body">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>

        <aside className="faq-support-card" aria-label="Customer support">
          <div className="support-photo-wrap">
            <Image
              src="/images/service-diagnostics.jpg"
              alt="DriveMechanic certified technician holding a diagnostic tablet"
              width={600}
              height={450}
              sizes="(max-width: 64rem) 100vw, 30vw"
            />
            <span className="support-network-badge">
              <ShieldCheckIcon className="icon-xs" />
              Verified Mechanics Network
            </span>
          </div>
          <div className="support-card-body">
            <h3>Still have questions?</h3>
            <p>
              Speak directly with a senior service advisor — no bots, just practical answers for
              your car.
            </p>
            <div className="support-card-actions">
              <DialogTrigger dialog="callback" className="btn btn-plum btn-full">
                Talk to a Service Expert
              </DialogTrigger>
              <a
                href={DEFAULT_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-emerald btn-full"
              >
                WhatsApp Dispatch
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
