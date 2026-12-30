'use client';

import { ModalDialog } from '@/components/ui/ModalDialog';
import { useApp } from '@/context/AppContext';
import { SITE_CONFIG, SOS_WA_URL } from '@/data/site';

export function SosModal() {
  const { activeDialog, closeDialog, openBooking } = useApp();

  return (
    <ModalDialog
      open={activeDialog === 'sos'}
      onClose={closeDialog}
      titleId="sos-title"
      size="sm"
    >
      <div className="modal-head">
        <div>
          <p className="eyebrow eyebrow-sos">24×7 EMERGENCY DISPATCH</p>
          <h2 id="sos-title">Stranded right now?</h2>
        </div>
        <button
          type="button"
          className="modal-close"
          onClick={closeDialog}
          aria-label="Close SOS dialog"
        >
          ×
        </button>
      </div>
      <p className="sos-desc">
        Nearest verified roadside van will be alerted immediately. Average arrival across Delhi NCR,
        NH48 &amp; DND Flyway is <strong>15–25 minutes</strong>.
      </p>
      <div className="sos-actions">
        <a href={`tel:${SITE_CONFIG.phoneNumber}`} className="btn btn-sos btn-full">
          Emergency Call · {SITE_CONFIG.phoneDisplay}
        </a>
        <a
          href={SOS_WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-emerald btn-full"
        >
          Send Live GPS on WhatsApp
        </a>
        <button
          type="button"
          className="btn btn-outline-plum btn-full"
          onClick={() => openBooking({ service: 'Emergency Roadside Rescue' })}
        >
          Quick Dispatch Form
        </button>
      </div>
    </ModalDialog>
  );
}
