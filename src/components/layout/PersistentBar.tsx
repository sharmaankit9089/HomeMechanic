import { PhoneIcon, WhatsAppIcon } from '@/components/ui/Icons';
import { DEFAULT_WA_URL, SITE_CONFIG } from '@/data/site';

export function PersistentBar() {
  return (
    <div className="sticky-bottom-bar" role="region" aria-label="Quick contact bar">
      <a
        href={DEFAULT_WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="bar-half bar-wa"
      >
        <WhatsAppIcon className="icon-sm" />
        WhatsApp Us
      </a>
      <a href={`tel:${SITE_CONFIG.phoneNumber}`} className="bar-half bar-call">
        <PhoneIcon className="icon-sm" />
        Call {SITE_CONFIG.phoneDisplay}
      </a>
    </div>
  );
}
