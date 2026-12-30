import Link from 'next/link';
import { PhoneIcon, ShieldCheckIcon, TruckIcon } from '@/components/ui/Icons';

const THREE_STEPS = [
  {
    num: '01',
    bg: 'pastel-lilac',
    title: 'Pick Your Car & Services',
    desc: 'Select your model to unlock instant INR estimates — no surprise extras or mandatory phone login.',
    icon: <PhoneIcon className="icon-lg" />,
  },
  {
    num: '02',
    bg: 'pastel-peach',
    title: 'Lock a Time & Spot',
    desc: 'Choose your home driveway, office parking, or our Gurugram workshop bay at an hour that suits your week.',
    icon: <ShieldCheckIcon className="icon-lg" />,
  },
  {
    num: '03',
    bg: 'pastel-mint',
    title: 'Approve, Inspect & Drive',
    desc: 'Watch every step live with photo reports, test-check your vehicle, and pay only once you’re satisfied.',
    icon: <TruckIcon className="icon-lg" />,
  },
] as const;

export function HowItWorksSection() {
  return (
    <section className="section section-lavender" id="how-it-works">
      <div className="container">
        <div className="section-head-center">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2 className="section-title">
            Smooth servicing in <span>three easy moves.</span>
          </h2>
          <p className="section-desc">
            No follow-up calls, no guesswork bills, and no losing an entire weekend to a waiting
            room.
          </p>
        </div>

        <ol className="steps-grid-3">
          {THREE_STEPS.map((step) => (
            <li key={step.num} className="step-card">
              <span className="step-num">{step.num}</span>
              <div className={`step-icon-circle ${step.bg}`} aria-hidden="true">
                {step.icon}
              </div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>

        <div className="center-cta-row">
          <Link href="/how-it-works" className="link-violet">
            See our full 6-step checklist &amp; workshop standards →
          </Link>
        </div>
      </div>
    </section>
  );
}
