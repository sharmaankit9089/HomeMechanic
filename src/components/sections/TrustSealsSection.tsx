import { AwardIcon, ShieldCheckIcon } from '@/components/ui/Icons';
import { OEM_PARTNERS } from '@/data/services';

const TRUST_SEALS = [
  {
    title: 'ISO-Grade Process',
    subtitle: '4-Step Verified Technicians',
    icon: <AwardIcon className="icon-md" />,
  },
  {
    title: '30-Day / 1,000-km',
    subtitle: 'Written Service Warranty',
    icon: <ShieldCheckIcon className="icon-md" />,
  },
  {
    title: 'GST Invoice & OBD',
    subtitle: 'Photo-Backed Digital Report',
    icon: (
      <svg className="icon-md" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M9 15l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Pay After Service',
    subtitle: 'UPI · Cards · No-Cost EMI',
    icon: (
      <svg className="icon-md" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2.5" />
        <path d="M2 10h20M7 15h4" />
      </svg>
    ),
  },
] as const;

export function TrustSealsSection() {
  return (
    <section className="oem-seals-section" aria-label="Genuine OEM partners and assurance seals">
      <div className="container">
        <div className="oem-partners-row">
          <div className="oem-label">
            <span className="eyebrow">GENUINE OEM / OES SPARES</span>
            <p>VIN-matched parts sourced directly from authorized brands</p>
          </div>
          <ul className="oem-logos-list" aria-label="Authorized spare part brands">
            {OEM_PARTNERS.map((partner) => (
              <li key={partner.name} className="oem-wordmark">
                <span className="oem-name">{partner.name}</span>
                <span className="oem-cat">{partner.category}</span>
              </li>
            ))}
          </ul>
        </div>

        <ul className="assurance-seals-grid">
          {TRUST_SEALS.map((seal) => (
            <li key={seal.title} className="assurance-seal">
              <span className="seal-medallion" aria-hidden="true">
                {seal.icon}
              </span>
              <div>
                <strong>{seal.title}</strong>
                <span>{seal.subtitle}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
