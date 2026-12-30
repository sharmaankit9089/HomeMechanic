'use client';

import { PhoneIcon } from '@/components/ui/Icons';
import { useApp } from '@/context/AppContext';

export function SosButton() {
  const { openDialog } = useApp();

  return (
    <button
      type="button"
      className="sos-fab expert-fab"
      onClick={() => openDialog('callback')}
      aria-label="Talk to a Service Expert — Request a callback"
    >
      <PhoneIcon className="icon-sm" />
      <span>Expert</span>
    </button>
  );
}
