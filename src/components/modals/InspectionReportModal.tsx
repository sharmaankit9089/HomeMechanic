'use client';

import { ModalDialog } from '@/components/ui/ModalDialog';
import { useApp } from '@/context/AppContext';

const REPORT_ITEMS = [
  { label: 'OBD2 ECU Fault Scan', badge: '✓ Healthy', ok: true },
  { label: 'Engine Oil & Filter (Castrol Edge 5W-30)', badge: '✓ Replaced', ok: true },
  { label: 'Front Brake Pads (4.2 mm remaining)', badge: '! Replace soon', ok: false },
  { label: 'Battery Voltage (12.6V static / 14.1V load)', badge: '✓ 94% Health', ok: true },
  { label: 'AC Cabin Cooling Output (6.8°C at vent)', badge: '✓ Optimal', ok: true },
  { label: 'Wiper Blades (Minor streaking)', badge: '! Optional', ok: false },
] as const;

export function InspectionReportModal() {
  const { activeDialog, closeDialog, openBooking } = useApp();

  return (
    <ModalDialog
      open={activeDialog === 'report'}
      onClose={closeDialog}
      titleId="report-title"
    >
      <div className="modal-head">
        <div>
          <p className="eyebrow">DIGITAL JOB CARD · SAMPLE</p>
          <h2 id="report-title">40-Point Car Health Inspection</h2>
        </div>
        <button
          type="button"
          className="modal-close"
          onClick={closeDialog}
          aria-label="Close sample report"
        >
          ×
        </button>
      </div>

      <div className="report-meta">
        <div><span>Vehicle</span><strong>BMW X3 xDrive20d (DL-03-CH-4821)</strong></div>
        <div><span>Job ID</span><strong>#DM-2026-8841</strong></div>
        <div><span>Technician</span><strong>Rajesh Kumar · Verified</strong></div>
        <div><span>Score</span><strong className="score-good">34 / 40 Passed</strong></div>
      </div>

      <ul className="report-checklist">
        {REPORT_ITEMS.map((item) => (
          <li key={item.label}>
            <span>{item.label}</span>
            <span className={item.ok ? 'rep-badge badge-pass' : 'rep-badge badge-warn'}>
              {item.badge}
            </span>
          </li>
        ))}
      </ul>

      <div className="report-assurance">
        <span>✓ Genuine OEM/OES Parts</span>
        <span>✓ Written GST Invoice</span>
        <span>✓ 30-Day / 1,000-km Warranty</span>
      </div>

      <div className="report-footer">
        <div>
          <span className="report-total-label">Final Quote (Incl. GST)</span>
          <strong className="report-total">Shared After Approval</strong>
        </div>
        <button
          type="button"
          className="btn btn-sun"
          onClick={() => openBooking({ service: 'Doorstep Periodic Service' })}
        >
          Book Your Inspection →
        </button>
      </div>
    </ModalDialog>
  );
}
